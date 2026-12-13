import { supabase } from './supabase';

export class NotConnectedError extends Error {
  constructor(feature) {
    super(`${feature} isn't available yet. We're putting the finishing touches on it.`);
    this.name = 'NotConnectedError';
  }
}

function requireBackend(feature) {
  if (!supabase) throw new NotConnectedError(feature);
  return supabase;
}

function friendly(error) {
  const msg = (error?.message || '').toLowerCase();
  if (msg.includes('invalid login credentials')) return new Error("That email and password don't match. Try again, or reset your password.");
  if (msg.includes('email not confirmed')) return new Error('Please confirm your email first. Check your inbox for the link we sent.');
  if (msg.includes('already registered') || msg.includes('already been registered')) return new Error('An account with this email already exists. Try logging in instead.');
  if (msg.includes('provider is not enabled')) return new Error("Google sign-in isn't switched on yet. Please use your email and password for now.");
  if (msg.includes('password should be') || msg.includes('weak password')) return new Error('Please choose a stronger password (at least 8 characters).');
  if (msg.includes('rate limit') || msg.includes('too many')) return new Error('Too many attempts. Please wait a minute and try again.');
  if (msg.includes('same password')) return new Error('Your new password must be different from your old one.');
  if (msg.includes('failed to fetch') || msg.includes('network')) return new Error("We couldn't reach the server. Check your internet connection and try again.");
  return new Error(error?.message || 'Something went wrong. Please try again.');
}

const site = () => window.location.origin;

export async function signUp({ name, email, password }) {
  const sb = requireBackend('Account sign-up');
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { data: { full_name: name }, emailRedirectTo: `${site()}/app` },
  });
  if (error) throw friendly(error);
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    throw new Error('An account with this email already exists. Try logging in instead.');
  }
  return { needsConfirmation: !data.session };
}

export async function logIn({ email, password }) {
  const sb = requireBackend('Log in');
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw friendly(error);
}

export async function logInWithGoogle({ next = '/app' } = {}) {
  const sb = requireBackend('Google sign-in');
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${site()}${next}` },
  });
  if (error) throw friendly(error);
}

export async function requestPasswordReset({ email }) {
  const sb = requireBackend('Password reset');
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${site()}/reset-password` });
  if (error) throw friendly(error);
}

export async function updatePassword(password) {
  const sb = requireBackend('Password reset');
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw friendly(error);
}

export async function logOut() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function sendContactMessage({ name, email, message }) {
  const sb = requireBackend('The contact form');
  const { error } = await sb.from('contact_messages').insert({ name, email, message });
  if (error) throw friendly(error);
}

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
export const MIN_PASSWORD_LENGTH = 8;

export function safeNext(next, fallback = '/app') {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : fallback;
}