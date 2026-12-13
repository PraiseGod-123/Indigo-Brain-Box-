import { createClient } from '@supabase/supabase-js';

// These come from the .env.local file in the project folder (see supabase/SETUP.md).
// If they're missing or wrong, the site still runs in "preview mode": the app works,
// but nothing is saved to the backend and sign-up / login are switched off.
const url = (import.meta.env.VITE_SUPABASE_URL || '').trim();
// The "publishable" key (sb_publishable_…). Older projects call it the "anon" key; either works.
const anonKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

// keepalive lets the last saves finish even if the user closes or refreshes the page.
const keepaliveFetch = (input, init = {}) => fetch(input, { ...init, keepalive: init.method && init.method !== 'GET' });

function connect() {
  if (!url && !anonKey) return null;

  const problems = [];
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) {
    problems.push(`VITE_SUPABASE_URL should look like https://abcdefgh.supabase.co (got "${url || 'nothing'}")`);
  }
  if (!anonKey) problems.push('VITE_SUPABASE_PUBLISHABLE_KEY is empty');
  else if (anonKey.startsWith('sb_secret_')) problems.push('that is the SECRET key. Use the publishable key (sb_publishable_…) instead');

  if (problems.length) {
    console.error(`[Indigo] Supabase is not connected: ${problems.join('; ')}. Check .env.local, then restart with npm run dev. Running in preview mode for now.`);
    return null;
  }

  try {
    return createClient(url.replace(/\/$/, ''), anonKey, { global: { fetch: keepaliveFetch } });
  } catch (err) {
    console.error('[Indigo] Supabase could not start. Check .env.local. Running in preview mode for now.', err);
    return null;
  }
}

export const supabase = connect();

/** True when the website is connected to Supabase. */
export const isBackendConnected = Boolean(supabase);