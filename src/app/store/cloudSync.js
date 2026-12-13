import { supabase } from '../../lib/supabase';
import { IDEA_LIMIT_RESETS_MONTHLY } from './context';

const DEBOUNCE_MS = 500; // how long to wait after typing stops before saving
const currentMonth = () => new Date().toISOString().slice(0, 7);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Store profile field  ->  database column
const PROFILE_COLUMNS = {
  name: 'full_name',
  location: 'location',
  interests: 'interests',
  skills: 'skills',
  budget: 'budget',
  goal: 'goal',
  currency: 'currency',
  notifyInvestors: 'notify_investors',
  notifications: 'notifications',
};

const IDEA_META = ['status', 'notes', 'savedAt'];
const ideaBody = (idea) => Object.fromEntries(Object.entries(idea).filter(([k]) => !IDEA_META.includes(k)));

async function check(promise) {
  const { data, error } = await promise;
  if (error) throw error;
  return data;
}

/** Reads all of a user's data and returns it in the store's shape. */
export async function loadUserData(userId) {
  const sb = supabase;
  const [profile, ideas, steps, estimates, validations, plans, chat] = await Promise.all([
    check(sb.from('profiles').select('*').eq('id', userId).maybeSingle()),
    check(sb.from('saved_ideas').select('*').eq('user_id', userId).order('saved_at', { ascending: false })),
    check(sb.from('roadmap_steps').select('idea_key, step_id, done').eq('user_id', userId)),
    check(sb.from('estimates').select('idea_key, data').eq('user_id', userId)),
    check(sb.from('validations').select('idea_key, answers').eq('user_id', userId)),
    check(sb.from('business_plans').select('idea_key, sections').eq('user_id', userId)),
    check(sb.from('chat_messages').select('*').eq('user_id', userId).order('created_at', { ascending: true })),
  ]);

  const p = profile || {};
  let usage = { ideas: p.ideas_received ?? 0, month: p.usage_month || currentMonth() };
  if (IDEA_LIMIT_RESETS_MONTHLY && usage.month !== currentMonth()) {
    usage = { ideas: 0, month: currentMonth() };
    // Start the new month's count straight away.
    sb.from('profiles').update({ ideas_received: 0, usage_month: usage.month }).eq('id', userId).then(() => {});
  }

  const roadmap = {};
  for (const s of steps) {
    roadmap[s.idea_key] = { ...(roadmap[s.idea_key] || {}), [s.step_id]: s.done };
  }
  const byKey = (rows, field) => Object.fromEntries(rows.map((r) => [r.idea_key, r[field]]));

  const chatMessages = chat.map((m) => ({
    id: m.id,
    role: m.role,
    text: m.text,
    ...(m.ideas ? { ideas: m.ideas } : {}),
    ...(m.query ? { query: m.query } : {}),
    ...(m.limit_reached ? { limitReached: true } : {}),
  }));
  const lastQuery = [...chatMessages].reverse().find((m) => m.query)?.query || '';

  return {
    profile: {
      name: p.full_name || '',
      email: p.email || '',
      location: p.location || '',
      interests: p.interests || [],
      skills: p.skills || '',
      budget: p.budget || '',
      goal: p.goal || '',
      currency: p.currency || 'NGN',
      notifyInvestors: Boolean(p.notify_investors),
      notifications: p.notifications || { weekly: true, reminders: true, news: false },
    },
    plan: p.plan || 'free',
    usage,
    ideas: ideas.map((r) => ({ ...r.idea, id: r.idea_key, status: r.status, notes: r.notes, savedAt: r.saved_at })),
    roadmap,
    estimates: byKey(estimates, 'data'),
    validations: byKey(validations, 'answers'),
    plans: byKey(plans, 'sections'),
    chat: chatMessages,
    chatMeta: { shownIds: chatMessages.flatMap((m) => (m.ideas || []).map((i) => i.id)), lastQuery },
  };
}

/**
 * Returns { push(prev, next), flush() }.
 * push() works out what changed and schedules the saves; flush() saves anything still waiting.
 */
export function createSyncer(userId, onError) {
  const sb = supabase;
  const timers = new Map(); // key -> { timer, fn, run }: saves waiting for typing to stop
  const chains = new Map(); // key -> promise: saves to the same row run in order; different rows run side by side
  let inFlight = 0;

  const run = (fn, key = 'misc') => {
    inFlight += 1;
    const next = (chains.get(key) || Promise.resolve())
      .then(fn)
      .catch((err) => onError?.(err))
      .finally(() => {
        inFlight -= 1;
        if (chains.get(key) === next) chains.delete(key);
      });
    chains.set(key, next);
    return next;
  };

  // Schedule a save. A newer save with the same key replaces an older one that hasn't run yet.
  const later = (key, fn, delay = DEBOUNCE_MS) => {
    const existing = timers.get(key);
    if (existing) clearTimeout(existing.timer);
    const entry = {
      fn,
      run: () => {
        timers.delete(key);
        return run(fn, key);
      },
    };
    entry.timer = setTimeout(entry.run, delay);
    timers.set(key, entry);
  };
  const now = (fn, key) => run(fn, key || `now:${Math.random()}`);

  const track = (event, props = {}) =>
    now(() => check(sb.from('activity_events').insert({ user_id: userId, event, props })));

  const upsert = (table, row, onConflict) => check(sb.from(table).upsert(row, { onConflict }));
  const del = (table, filters) => {
    let q = sb.from(table).delete().eq('user_id', userId);
    for (const [k, v] of Object.entries(filters)) q = q.eq(k, v);
    return check(q);
  };

  // Profile fields change as people type, so they're grouped into one save.
  let pendingProfile = {};
  const saveProfile = (changes) => {
    pendingProfile = { ...pendingProfile, ...changes };
    later('profile', () => {
      const update = pendingProfile;
      pendingProfile = {};
      return check(sb.from('profiles').update(update).eq('id', userId));
    });
  };

  function syncKeyed(prevMap, nextMap, table, column, prefix) {
    const keys = new Set([...Object.keys(prevMap), ...Object.keys(nextMap)]);
    for (const key of keys) {
      if (same(prevMap[key], nextMap[key])) continue;
      if (nextMap[key] === undefined) {
        now(() => del(table, { idea_key: key }), `${prefix}:${key}`);
      } else {
        const value = nextMap[key];
        later(`${prefix}:${key}`, () => upsert(table, { user_id: userId, idea_key: key, [column]: value }, 'user_id,idea_key'));
      }
    }
  }

  function push(prev, next) {
    // ---- Profile + monthly idea count ----
    if (prev.profile !== next.profile) {
      const changes = {};
      for (const [field, column] of Object.entries(PROFILE_COLUMNS)) {
        if (!same(prev.profile[field], next.profile[field])) changes[column] = next.profile[field] ?? '';
      }
      if (Object.keys(changes).length) saveProfile(changes);
    }
    if (!same(prev.usage, next.usage)) {
      saveProfile({ ideas_received: next.usage.ideas, usage_month: next.usage.month });
    }

    // ---- Idea Box ----
    if (prev.ideas !== next.ideas) {
      const before = new Map(prev.ideas.map((i) => [i.id, i]));
      const after = new Map(next.ideas.map((i) => [i.id, i]));
      for (const [id, idea] of after) {
        const old = before.get(id);
        if (old && same(old, idea)) continue;
        const row = {
          user_id: userId,
          idea_key: id,
          idea: ideaBody(idea),
          status: idea.status,
          notes: idea.notes || '',
          saved_at: idea.savedAt || new Date().toISOString(),
        };
        if (!old) {
          now(() => upsert('saved_ideas', row, 'user_id,idea_key'), `idea:${id}`);
          track('idea_saved', { idea: id, sector: idea.sector });
        } else {
          if (old.notes !== idea.notes) later(`idea:${id}`, () => upsert('saved_ideas', row, 'user_id,idea_key'));
          else now(() => upsert('saved_ideas', row, 'user_id,idea_key'), `idea:${id}`);
          if (old.status !== idea.status) track('idea_status_changed', { idea: id, from: old.status, to: idea.status });
        }
      }
      for (const id of before.keys()) {
        if (!after.has(id)) {
          now(() => del('saved_ideas', { idea_key: id }), `idea:${id}`);
          track('idea_removed', { idea: id });
        }
      }
    }

    // ---- Roadmap & checklist ticks ----
    if (prev.roadmap !== next.roadmap) {
      const ideaKeys = new Set([...Object.keys(prev.roadmap), ...Object.keys(next.roadmap)]);
      for (const ideaKey of ideaKeys) {
        const a = prev.roadmap[ideaKey] || {};
        const b = next.roadmap[ideaKey];
        if (b === undefined) {
          now(() => del('roadmap_steps', { idea_key: ideaKey }), `steps:${ideaKey}`);
          continue;
        }
        for (const stepId of new Set([...Object.keys(a), ...Object.keys(b)])) {
          if (Boolean(a[stepId]) === Boolean(b[stepId])) continue;
          const done = Boolean(b[stepId]);
          now(() => upsert('roadmap_steps', { user_id: userId, idea_key: ideaKey, step_id: stepId, done }, 'user_id,idea_key,step_id'), `steps:${ideaKey}`);
          if (done) track('roadmap_step_done', { idea: ideaKey, step: stepId });
        }
      }
    }

    // ---- Tools ----
    if (prev.estimates !== next.estimates) {
      for (const k of Object.keys(next.estimates)) if (!prev.estimates[k]) track('estimate_started', { idea: k });
      syncKeyed(prev.estimates, next.estimates, 'estimates', 'data', 'est');
    }
    if (prev.validations !== next.validations) {
      syncKeyed(prev.validations, next.validations, 'validations', 'answers', 'val');
      for (const [k, answers] of Object.entries(next.validations)) {
        const before = Object.keys(prev.validations[k] || {}).length;
        if (Object.keys(answers).length === 8 && before < 8) track('validation_completed', { idea: k });
      }
    }
    if (prev.plans !== next.plans) syncKeyed(prev.plans, next.plans, 'business_plans', 'sections', 'plan');

    // ---- Chat ----
    if (prev.chat !== next.chat) {
      if (next.chat.length === 0 && prev.chat.length > 0) {
        now(() => check(sb.from('chat_messages').delete().eq('user_id', userId)), 'chat');
        track('chat_cleared');
      } else {
        const known = new Set(prev.chat.map((m) => m.id));
        for (const m of next.chat) {
          if (known.has(m.id)) continue;
          const row = {
            id: m.id,
            user_id: userId,
            role: m.role,
            text: m.text,
            ideas: m.ideas || null,
            query: m.query || null,
            limit_reached: Boolean(m.limitReached),
          };
          now(() => check(sb.from('chat_messages').insert(row)), 'chat');
          if (m.role === 'user') track('chat_message_sent');
          if (m.ideas?.length) track('ideas_received', { count: m.ideas.length });
          if (m.limitReached) track('idea_limit_reached');
        }
      }
    }

    if (prev.plan !== next.plan) track('plan_viewed', { plan: next.plan });
  }

  /** Save everything that's still waiting, right now (used when leaving the page). */
  function flush() {
    const waiting = [...timers.entries()];
    timers.clear();
    for (const [key, entry] of waiting) {
      clearTimeout(entry.timer);
      // Start now instead of waiting for the timer, so it goes out before the page closes.
      run(entry.fn, key);
    }
    return Promise.all([...chains.values()]);
  }

  /** True while anything is waiting to be saved or still on its way. */
  const hasPending = () => timers.size > 0 || inFlight > 0;

  return { push, flush, track, hasPending };
}