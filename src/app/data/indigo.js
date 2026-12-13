// Indigo's "brain" for now: matches what the user says to ideas in the sample library.
// In Step 7 this file is swapped for a real AI call; the chat screen won't need to change.

import { ideaLibrary } from './ideaLibrary';

const BATCH = 4;
const MORE_RE = /\b(more|another|others|else|different|next)\b/;
const LOW_BUDGET_RE = /\b(low|small|tiny|little|limited|no)\s+(budget|money|capital|cash)\b|\bcheap\b|\baffordable\b|\bbroke\b/;
const ONLINE_RE = /\bonline\b|\bremote\b|\bfrom home\b|\binternet\b|\bdigital\b|\blaptop\b/;

function tokenize(text) {
  return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
}

function scoreIdea(idea, words, phrase) {
  let score = 0;
  for (const tag of idea.tags) {
    if (tag.includes(' ') ? phrase.includes(tag) : words.includes(tag)) score += 3;
    else if (words.some((w) => w.length > 3 && (tag.startsWith(w) || w.startsWith(tag)))) score += 1;
  }
  if (words.includes(idea.sector.toLowerCase())) score += 2;
  return score;
}

function whyItFits(idea, matched, filters) {
  const reasons = [];
  if (matched.length) reasons.push(`matches your interest in ${matched.slice(0, 2).join(' and ')}`);
  if (filters.lowBudget) reasons.push('low startup cost');
  if (filters.online && idea.mode !== 'Local') reasons.push(idea.mode === 'Online' ? 'runs fully online' : 'can run partly online');
  if (!reasons.length) return `${idea.costLevel} startup cost and you could launch in ${idea.launch}.`;
  const text = reasons.join(', ');
  return text.charAt(0).toUpperCase() + text.slice(1) + '.';
}

/**
 * @param {string} message      what the user typed
 * @param {object} profile      { interests, budget, ... }
 * @param {string[]} shownIds   ideas already shown in this chat
 * @param {string} lastQuery    the previous topic, used for follow-ups like "more" or "lower budget"
 * @returns {{ text: string, ideas: object[], query: string }}
 */
export function askIndigo(message, profile, shownIds = [], lastQuery = '') {
  const lower = message.toLowerCase();
  const filters = {
    lowBudget: LOW_BUDGET_RE.test(lower) || profile.budget === 'Under ₦500k',
    online: ONLINE_RE.test(lower),
  };
  const asksMore = MORE_RE.test(lower);

  // Does the message itself name a topic?
  const msgWords = tokenize(message);
  const msgHasTopic = ideaLibrary.some((idea) => scoreIdea(idea, msgWords, lower) >= 3);

  // Follow-ups ("more", "lower budget", "online only") keep the previous topic.
  const query = !msgHasTopic && lastQuery ? lastQuery : message;
  const isFollowUp = query !== message;

  const interestText = (profile.interests || []).join(' ');
  const qWords = tokenize(query);
  const allWords = [...qWords, ...tokenize(interestText)];
  const phrase = `${query} ${interestText}`.toLowerCase();

  let candidates = ideaLibrary.filter((idea) => !shownIds.includes(idea.id));
  if (filters.lowBudget) {
    const low = candidates.filter((i) => i.costLevel === 'Low');
    if (low.length) candidates = low;
  }
  if (filters.online) {
    const online = candidates.filter((i) => i.mode !== 'Local');
    if (online.length) candidates = online;
  }

  const ranked = candidates
    .map((idea) => {
      const qScore = scoreIdea(idea, qWords, query.toLowerCase());
      const pScore = scoreIdea(idea, allWords, phrase) - qScore;
      const matched = idea.tags.filter((t) => phrase.includes(t));
      return { idea, score: qScore * 2 + pScore, matched };
    })
    .sort((a, b) => b.score - a.score);

  const relevant = ranked.filter((r) => r.score > 0);
  const pick = (relevant.length ? relevant : ranked).slice(0, BATCH);

  if (!pick.length) {
    return {
      text: "I've shown you every idea I have for that. Tell me about another interest, a skill you have, or a problem you've noticed around you. Or start a new chat to see them all again.",
      ideas: [],
      query,
    };
  }

  const ideas = pick.map(({ idea, matched }) => ({ ...idea, why: whyItFits(idea, matched, filters) }));

  let text;
  if (!relevant.length && (isFollowUp || asksMore) && !filters.lowBudget && !filters.online) {
    text = "I've shown you all my ideas on that topic, so here are some other popular, easy-to-start ideas. Or tell me about another interest.";
  } else if (!relevant.length && !filters.lowBudget && !filters.online) {
    text = "I couldn't match that to a specific interest yet, so here are some popular, easy-to-start ideas. Tell me more about what you enjoy, your skills or your budget and I'll get more specific.";
  } else if (!relevant.length) {
    const bits = [filters.lowBudget && 'cheap to start', filters.online && 'can run online'].filter(Boolean).join(' and ');
    text = `I don't have more ideas on that topic that are ${bits}, so I widened the search. Here are other ideas that are ${bits}:`;
  } else if (isFollowUp || asksMore) {
    const bits = [filters.lowBudget && 'cheaper to start', filters.online && 'you can run online'].filter(Boolean);
    text = bits.length ? `Here are ideas along the same lines that are ${bits.join(' and ')}:` : 'Here are a few more along the same lines:';
  } else {
    text =
      ideas.length === 1
        ? 'Here is an idea that fits what you told me. Save it to your Idea Box if you like it, or tell me more about what you enjoy.'
        : `Here are ${ideas.length} ideas that fit what you told me. Save the ones you like to your Idea Box, or ask for more.`;
  }

  return { text, ideas, query };
}

export const starterPrompts = [
  'I love cooking and want something I can start from home',
  'I know tech and coding. What can I build?',
  'I have a small budget. What can I start this month?',
  'I enjoy fashion and design',
];