import { createContext, useContext } from 'react';

export const AuthContext = createContext({ session: null, user: null, loading: false, recovering: false });

/** Who is signed in: { session, user, loading, recovering }. */
export function useAuth() {
  return useContext(AuthContext);
}