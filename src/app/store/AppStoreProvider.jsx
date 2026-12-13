import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppStoreContext, IDEA_LIMIT_RESETS_MONTHLY } from './context';
import { useAuth } from '../../lib/auth/context';
import { isBackendConnected } from '../../lib/supabase';
import { createSyncer, loadUserData } from './cloudSync';

// Where the app's data lives:
//  • Connected (Supabase keys set + logged in): loaded from and saved to the backend (see cloudSync.js).
//  • Preview mode (no keys): kept in this browser's localStorage, like before.
// Screens use the same actions either way.
const STORAGE_KEY = 'indigo:app:v1';

const initialState = {
  profile: {
    name: '',
    email: '',
    interests: [],
    skills: '',
    budget: '',
    location: '',
    currency: 'NGN',
    goal: '',
  },
  plan: 'free',
  ideas: [], // saved ideas: { ...idea, status, savedAt, notes }
  roadmap: {}, // { [ideaId]: { [stepId]: true } }
  estimates: {}, // { [ideaId | 'general']: {...} }
  validations: {}, // { [ideaId]: { [questionId]: score } }
  plans: {}, // business plans: { [ideaId]: { [sectionId]: text } }
  chat: [], // { id, role: 'user' | 'indigo', text, ideas? }
  chatMeta: { shownIds: [], lastQuery: '' },
  usage: { ideas: 0, month: new Date().toISOString().slice(0, 7) }, // ideas received from Indigo
};

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const saved = JSON.parse(raw);
    const state = { ...initialState, ...saved, profile: { ...initialState.profile, ...saved.profile } };
    // Reset the idea count at the start of a new month (if the limit is monthly).
    const month = new Date().toISOString().slice(0, 7);
    if (!state.usage || typeof state.usage.ideas !== 'number') state.usage = { ideas: 0, month };
    if (IDEA_LIMIT_RESETS_MONTHLY && state.usage.month !== month) state.usage = { ideas: 0, month };
    return state;
  } catch {
    return initialState;
  }
}

const newId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const friendlySyncError = (err) =>
  String(err?.message || '').toLowerCase().includes('fetch')
    ? "You seem to be offline. Your latest changes haven't been saved yet."
    : "Some changes couldn't be saved. Please refresh the page.";

export default function AppStoreProvider({ children }) {
  const { user } = useAuth();
  const cloudUserId = isBackendConnected && user ? user.id : null;

  const [state, setState] = useState(() =>
    cloudUserId ? { ...initialState, profile: { ...initialState.profile, email: user.email || '' } } : loadLocal()
  );
  const [status, setStatus] = useState(cloudUserId ? 'loading' : 'ready'); // loading | ready | error
  const [syncError, setSyncError] = useState('');
  const syncerRef = useRef(null);
  const savedRef = useRef(null); // the last state we loaded or saved, to compare against

  // ---- Connected: load the user's data, and save anything left over when leaving ----
  useEffect(() => {
    if (!cloudUserId) return;
    let active = true;
    const syncer = createSyncer(cloudUserId, (err) => {
      console.error('Indigo save failed:', err);
      setSyncError(friendlySyncError(err));
    });
    syncerRef.current = syncer;

    loadUserData(cloudUserId)
      .then((data) => {
        if (!active) return;
        const loaded = { ...initialState, ...data };
        savedRef.current = loaded;
        setState(loaded);
        setStatus('ready');
        syncer.track('app_opened');
      })
      .catch((err) => {
        if (!active) return;
        console.error('Indigo load failed:', err);
        setStatus('error');
      });

    // If someone refreshes or closes the tab while typing is still being saved,
    // start saving now and let the browser ask "Leave site? Changes may not be saved".
    const onBeforeUnload = (e) => {
      if (!syncer.hasPending()) return;
      syncer.flush();
      e.preventDefault();
      e.returnValue = '';
    };
    const onVisibility = () => document.visibilityState === 'hidden' && syncer.flush();
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('visibilitychange', onVisibility);
      syncer.flush();
    };
  }, [cloudUserId]);

  // ---- Save changes ----
  useEffect(() => {
    if (!cloudUserId) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Storage full or blocked: the app keeps working for this visit.
      }
      return;
    }
    if (status !== 'ready' || !savedRef.current || !syncerRef.current) return;
    if (savedRef.current !== state) {
      syncerRef.current.push(savedRef.current, state);
      savedRef.current = state;
    }
  }, [state, status, cloudUserId]);

  const patch = useCallback((fn) => setState((s) => ({ ...s, ...fn(s) })), []);

  const actions = useMemo(
    () => ({
      updateProfile: (changes) => patch((s) => ({ profile: { ...s.profile, ...changes } })),
      // Plans are changed by the payment system once it's connected; only preview mode can switch freely.
      setPlan: (plan) => {
        if (!cloudUserId) patch(() => ({ plan }));
      },

      // ----- Idea Box -----
      saveIdea: (idea) =>
        patch((s) =>
          s.ideas.some((i) => i.id === idea.id)
            ? {}
            : { ideas: [{ ...idea, status: 'saved', savedAt: new Date().toISOString(), notes: '' }, ...s.ideas] }
        ),
      removeIdea: (id) => patch((s) => ({ ideas: s.ideas.filter((i) => i.id !== id) })),
      setIdeaStatus: (id, status) =>
        patch((s) => ({ ideas: s.ideas.map((i) => (i.id === id ? { ...i, status } : i)) })),
      updateIdeaNotes: (id, notes) =>
        patch((s) => ({ ideas: s.ideas.map((i) => (i.id === id ? { ...i, notes } : i)) })),

      // ----- Roadmaps -----
      toggleStep: (ideaId, stepId) =>
        patch((s) => {
          const current = s.roadmap[ideaId] || {};
          const next = { ...current, [stepId]: !current[stepId] };
          // Starting a roadmap moves a saved idea to "In progress".
          const ideas = s.ideas.map((i) => (i.id === ideaId && i.status === 'saved' ? { ...i, status: 'in_progress' } : i));
          return { roadmap: { ...s.roadmap, [ideaId]: next }, ideas };
        }),

      // ----- Tools -----
      saveEstimate: (key, data) => patch((s) => ({ estimates: { ...s.estimates, [key]: data } })),
      saveValidation: (ideaId, answers) => patch((s) => ({ validations: { ...s.validations, [ideaId]: answers } })),
      savePlanSection: (ideaId, sectionId, text) =>
        patch((s) => {
          const sections = { ...(s.plans[ideaId] || {}) };
          if (text === undefined) delete sections[sectionId];
          else sections[sectionId] = text;
          return { plans: { ...s.plans, [ideaId]: sections } };
        }),

      // ----- Chat -----
      addChatMessage: (message) => {
        const msg = { id: newId(), ...message };
        patch((s) => {
          const shownIds = msg.ideas ? [...s.chatMeta.shownIds, ...msg.ideas.map((i) => i.id)] : s.chatMeta.shownIds;
          const usage = msg.ideas?.length ? { ...s.usage, ideas: s.usage.ideas + msg.ideas.length } : s.usage;
          return {
            chat: [...s.chat, msg],
            chatMeta: { shownIds, lastQuery: msg.query ?? s.chatMeta.lastQuery },
            usage,
          };
        });
      },
      clearChat: () => patch(() => ({ chat: [], chatMeta: { shownIds: [], lastQuery: '' } })),

      // Deletes ideas, plans, chats and profile details. Keeps the account, email, plan and monthly count.
      resetAll: () =>
        setState((s) => ({
          ...initialState,
          plan: s.plan,
          usage: s.usage,
          profile: { ...initialState.profile, email: s.profile.email },
        })),

      clearSyncError: () => setSyncError(''),
    }),
    [patch, cloudUserId]
  );

  const value = useMemo(
    () => ({ ...state, ...actions, mode: cloudUserId ? 'connected' : 'preview', status, syncError }),
    [state, actions, cloudUserId, status, syncError]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}