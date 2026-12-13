import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth/context';
import { isBackendConnected } from '../lib/supabase';

// Wraps the main app: people who aren't logged in are sent to the login page,
// then brought back to where they were going. In preview mode (no backend) the app stays open.
export default function RequireAuth({ children }) {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (!isBackendConnected) return children;
  if (loading) return <div style={{ minHeight: '100vh', background: '#07060f' }} aria-busy="true"></div>;
  if (!session) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }
  return children;
}