import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import AppStoreProvider from './store/AppStoreProvider';
import { useAuth } from '../lib/auth/context';
import { useAppStore } from './store/context';
import Sidebar from './components/Sidebar';
import { allNavItems } from './data/navigation';
import './app.css';

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'You';
  return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

function Shell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { profile, mode, status, syncError, clearSyncError } = useAppStore();

  const current =
    [...allNavItems].sort((a, b) => b.to.length - a.to.length).find((i) => pathname === i.to || pathname.startsWith(i.to + '/')) ||
    allNavItems[0];

  useEffect(() => {
    document.title = `${current.label} · Indigo Brain Box`;
  }, [current.label]);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isChat = pathname === '/app/chat';

  if (status === 'loading') {
    return (
      <div className="app-loading" aria-busy="true">
        <div className="typing" aria-label="Loading your workspace"><span></span><span></span><span></span></div>
      </div>
    );
  }
  if (status === 'error') {
    return (
      <div className="app-loading">
        <div className="card" style={{ maxWidth: 420, textAlign: 'center' }}>
          <i className="ti ti-cloud-off" aria-hidden="true" style={{ fontSize: 32, color: 'var(--color-accent-light)' }}></i>
          <h1 className="card-title" style={{ fontSize: 18, margin: '10px 0 6px' }}>We couldn't load your workspace</h1>
          <p className="card-sub" style={{ marginBottom: 16 }}>Check your internet connection and try again.</p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Try again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="app-main">
        <header className="app-topbar">
          <button
            type="button"
            className="icon-only app-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="app-sidebar"
          >
            <i className="ti ti-menu-2" aria-hidden="true"></i>
          </button>
          <div className="app-topbar-title">{current.label}</div>
          <div style={{ marginLeft: 'auto' }} className="row">
            <Link to="/app/chat" className="btn btn-primary btn-sm" style={{ display: isChat ? 'none' : undefined }}>
              <i className="ti ti-sparkles" aria-hidden="true"></i>
              <span>Ask Indigo</span>
            </Link>
            <Link to="/app/profile" className="avatar" aria-label="Your profile" title={profile.name || 'Your profile'}>
              {initials(profile.name)}
            </Link>
          </div>
        </header>

        {mode === 'preview' && !isChat && (
          <div className="preview-banner" role="note">
            <i className="ti ti-info-circle" aria-hidden="true"></i>
            <span>Preview mode: your data is saved in this browser only until accounts are connected.</span>
          </div>
        )}
        {syncError && (
          <div className="preview-banner" role="alert" style={{ color: '#f4a3a3', borderColor: 'rgba(244,163,163,0.35)', background: 'rgba(244,163,163,0.08)' }}>
            <i className="ti ti-alert-triangle" aria-hidden="true"></i>
            <span style={{ flex: 1 }}>{syncError}</span>
            <button type="button" className="icon-only" style={{ height: 28, width: 28 }} aria-label="Dismiss" onClick={clearSyncError}>
              <i className="ti ti-x" aria-hidden="true"></i>
            </button>
          </div>
        )}

        <main id="main" className={isChat ? '' : 'app-content'}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function AppLayout() {
  const { user } = useAuth();
  // A fresh store per user, so switching accounts never mixes data.
  return (
    <AppStoreProvider key={user?.id || 'preview'}>
      <Shell />
    </AppStoreProvider>
  );
}