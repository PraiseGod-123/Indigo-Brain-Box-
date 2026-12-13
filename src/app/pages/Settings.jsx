import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logOut } from '../../lib/api';
import { useAppStore } from '../store/context';
import { PageHead } from '../components/ui';

const notificationOptions = [
  { id: 'weekly', label: 'Weekly progress summary', hint: 'A short email with your roadmap progress.' },
  { id: 'reminders', label: 'Roadmap reminders', hint: "A nudge when you haven't worked on an idea for a while." },
  { id: 'news', label: 'Product news & new features', hint: 'Occasional updates from the Indigo team.' },
];

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        width: 42,
        height: 24,
        borderRadius: 999,
        border: 'none',
        padding: 3,
        cursor: 'pointer',
        background: checked ? 'var(--color-accent)' : 'rgba(255,255,255,0.15)',
        transition: 'background 0.2s ease',
        flexShrink: 0,
      }}
    >
      <span style={{ display: 'block', width: 18, height: 18, borderRadius: '50%', background: '#fff', transform: checked ? 'translateX(18px)' : 'none', transition: 'transform 0.2s ease' }}></span>
    </button>
  );
}

export default function Settings() {
  const store = useAppStore();
  const { profile, updateProfile, resetAll, mode } = store;
  const navigate = useNavigate();
  const handleLogOut = async () => {
    navigate('/', { replace: true }); // leave the app first, so it doesn't bounce to the login page
    await logOut();
  };
  const notify = profile.notifications || { weekly: true, reminders: true, news: false };
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);

  const exportData = () => {
    const { profile: p, plan, ideas, roadmap, estimates, validations, plans, chat } = store;
    const blob = new Blob([JSON.stringify({ profile: p, plan, ideas, roadmap, estimates, validations, plans, chat }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indigo-my-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageHead title="Settings" subtitle="Notifications, your data, and your account." />

      <div className="stack" style={{ maxWidth: 760 }}>
        <section className="card">
          <div className="card-title" style={{ marginBottom: 6 }}>Notifications</div>
          {notificationOptions.map((n) => (
            <div key={n.id} className="check-item" style={{ alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <div className="check-title">{n.label}</div>
                <div className="check-detail">{n.hint}</div>
              </div>
              <Toggle label={n.label} checked={Boolean(notify[n.id])} onChange={(v) => updateProfile({ notifications: { ...notify, [n.id]: v } })} />
            </div>
          ))}
        </section>

        <section className="card">
          <div className="card-title">Your data</div>
          <div className="card-sub" style={{ marginBottom: 14 }}>Download everything you've saved, or start fresh.</div>
          <div className="row">
            <button type="button" className="btn btn-secondary btn-sm" onClick={exportData}>
              <i className="ti ti-download" aria-hidden="true"></i> Download my data
            </button>
            {!confirming ? (
              <button type="button" className="btn btn-secondary btn-sm" style={{ color: 'var(--color-error)' }} onClick={() => setConfirming(true)}>
                <i className="ti ti-trash" aria-hidden="true"></i> Delete all my data
              </button>
            ) : (
              <>
                <span className="card-sub" style={{ color: 'var(--color-error)' }}>This removes every saved idea, plan and chat{mode === 'connected' ? ' from your account' : ''}. Are you sure?</span>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: '#b4413f', color: '#fff' }}
                  onClick={() => {
                    resetAll();
                    setConfirming(false);
                    setCleared(true);
                  }}
                >
                  Yes, delete everything
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirming(false)}>Cancel</button>
              </>
            )}
          </div>
          {cleared && <div className="form-alert form-alert-success" role="status" style={{ marginTop: 14, marginBottom: 0 }}>All your data has been deleted.</div>}
        </section>

        <section className="card">
          <div className="card-title">Account</div>
          <div className="card-sub" style={{ marginBottom: 14 }}>
            {mode === 'connected'
              ? <>Signed in as <strong style={{ color: '#e2e0ef' }}>{profile.email}</strong>. To change your password, log out and use “Forgot?” on the login page. To close your account, contact us.</>
              : 'Password, sign-in methods and account deletion will be available once accounts are connected.'}
          </div>
          <div className="row">
            <Link to="/app/profile" className="btn btn-secondary btn-sm"><i className="ti ti-user" aria-hidden="true"></i> Edit profile</Link>
            <Link to="/contact" className="btn btn-secondary btn-sm"><i className="ti ti-help" aria-hidden="true"></i> Help & support</Link>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogOut}><i className="ti ti-logout" aria-hidden="true"></i> Log out</button>
          </div>
        </section>
      </div>
    </>
  );
}