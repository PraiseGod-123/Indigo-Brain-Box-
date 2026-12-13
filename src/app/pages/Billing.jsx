import { useState } from 'react';
import { useAppStore, PLAN_LIMITS, FREE_IDEA_LIMIT, IDEA_LIMIT_RESETS_MONTHLY } from '../store/context';
import { PageHead, Progress } from '../components/ui';

// Same plans as the public Pricing page. Payments get connected in a later step.
const plans = [
  { id: 'free', name: 'Free', price: '$0', period: 'forever', features: ['Unlimited chat with Indigo', `${FREE_IDEA_LIMIT} business ideas${IDEA_LIMIT_RESETS_MONTHLY ? ' a month' : ''}`, 'Basic sector filters', '1 roadmap per month'] },
  { id: 'starter', name: 'Starter', price: '$9', period: '/month', features: ['Unlimited chat with Indigo', 'Unlimited business ideas', 'All sector filters', 'Unlimited roadmaps', 'Cost estimates'], highlighted: true },
  { id: 'pro', name: 'Pro', price: '$24', period: '/month', features: ['Everything in Starter', 'Marketing plan generator', 'Priority support', 'Export to PDF'] },
];

export default function Billing() {
  const { plan, setPlan, usage, mode } = useAppStore();
  const [notice, setNotice] = useState('');
  const choose = (id) => {
    if (mode === 'connected') {
      setNotice('Paid plans are almost ready. Card payments are being set up and will open very soon.');
    } else {
      setPlan(id);
    }
  };
  const limit = PLAN_LIMITS[plan].ideas;

  return (
    <>
      <PageHead title="Plan & Billing" subtitle="See your plan and usage, and upgrade when you're ready to go further." />

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-sub">Current plan</div>
          <div style={{ fontSize: 26, fontWeight: 600, color: '#fff', margin: '4px 0 6px' }}>{PLAN_LIMITS[plan].name}</div>
          <div className="card-sub">{plan === 'free' ? 'No card on file.' : 'Renews monthly. Cancel anytime.'}</div>
        </div>
        <div className="card">
          <div className="card-sub">Ideas received{IDEA_LIMIT_RESETS_MONTHLY ? ' this month' : ''}</div>
          <div style={{ fontSize: 26, fontWeight: 600, color: '#fff', margin: '4px 0 10px' }}>
            {limit === Infinity ? usage.ideas : `${Math.min(usage.ideas, limit)} / ${limit}`}
          </div>
          {limit === Infinity ? <div className="card-sub">Unlimited on your plan.</div> : <Progress value={usage.ideas / limit} label="Free ideas used" />}
        </div>
      </div>

      <div className="grid-3">
        {plans.map((p) => {
          const current = p.id === plan;
          return (
            <div key={p.id} className="card" style={p.highlighted ? { borderColor: 'rgba(129,140,248,0.45)', background: 'linear-gradient(160deg,#232066,#12102b)' } : undefined}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div className="card-title" style={{ margin: 0 }}>{p.name}</div>
                {current && <span className="badge" style={{ color: '#9fe1cb' }}>Current</span>}
              </div>
              <div style={{ margin: '10px 0 16px' }}>
                <span style={{ fontSize: 30, fontWeight: 600, color: '#fff', fontFamily: 'var(--font-serif)' }}>{p.price}</span>
                <span className="card-sub"> {p.period}</span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {p.features.map((f) => (
                  <li key={f} className="row" style={{ color: '#c9c5db', fontSize: 13, flexWrap: 'nowrap' }}>
                    <i className="ti ti-check" aria-hidden="true" style={{ color: '#9fe1cb' }}></i> {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn btn-block ${current ? 'btn-secondary' : p.highlighted ? 'btn-primary' : 'btn-secondary'}`}
                disabled={current}
                onClick={() => choose(p.id)}
              >
                {current ? 'Your plan' : mode === 'connected' && p.id !== 'free' ? `Upgrade to ${p.name}` : `Switch to ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {notice && <div className="form-alert form-alert-success" role="status" style={{ marginTop: 16 }}>{notice}</div>}
      {mode === 'preview' && (
        <p className="card-sub" style={{ marginTop: 16 }}>
          <i className="ti ti-info-circle" aria-hidden="true"></i> Preview: switching plans here doesn't charge you. Payments will be connected before launch.
        </p>
      )}
    </>
  );
}