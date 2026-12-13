import { createContext, useContext } from 'react';

export const AppStoreContext = createContext(null);

/** Access the logged-in app's data and actions from any app screen. */
export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used inside <AppStoreProvider>');
  return ctx;
}

export const IDEA_STATUSES = {
  saved: { label: 'Saved', icon: 'ti-bookmark', color: '#c3bcf5' },
  in_progress: { label: 'In progress', icon: 'ti-progress', color: '#fac775' },
  used: { label: 'Used', icon: 'ti-circle-check', color: '#9fe1cb' },
};

// Chatting with Indigo is unlimited on every plan.
// What's limited is how many business ideas Indigo hands out on the Free plan.
export const FREE_IDEA_LIMIT = 25;
export const IDEA_LIMIT_RESETS_MONTHLY = true; // set to false to make 25 a one-time total

export const PLAN_LIMITS = {
  free: { name: 'Free', ideas: FREE_IDEA_LIMIT },
  starter: { name: 'Starter', ideas: Infinity },
  pro: { name: 'Pro', ideas: Infinity },
};

export const BUDGET_OPTIONS = ['Under ₦500k', '₦500k – ₦2m', '₦2m – ₦10m', 'Above ₦10m'];