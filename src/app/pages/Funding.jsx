import { Link } from 'react-router-dom';
import { useAppStore } from '../store/context';
import useSelectedIdea from '../components/useSelectedIdea';
import { IdeaPicker, PageHead } from '../components/ui';
import { calcEstimate, emptyEstimate, formatMoney } from '../data/money';

const options = [
  {
    icon: 'ti-pig-money',
    title: 'Personal savings',
    good: 'Small, low-cost ideas you can start this month.',
    need: 'A clear budget so you only spend what you planned.',
    tone: '#9fe1cb',
  },
  {
    icon: 'ti-users-group',
    title: 'Friends & family',
    good: 'Early money from people who already trust you.',
    need: 'Written terms (loan or share), even if informal, to protect the relationship.',
    tone: '#9fe1cb',
  },
  {
    icon: 'ti-building-bank',
    title: 'Microfinance & bank loans',
    good: 'Businesses with steady sales that can make monthly repayments.',
    need: 'Business registration, bank statements, and a plan showing how you will repay.',
    tone: '#fac775',
  },
  {
    icon: 'ti-trophy',
    title: 'Grants & competitions',
    good: 'Free money you don’t repay, often aimed at young or first-time founders.',
    need: 'A strong application, a business plan and patience: they are competitive.',
    tone: '#fac775',
  },
  {
    icon: 'ti-user-dollar',
    title: 'Angel investors',
    good: 'Ideas with big growth potential that need more than savings can cover.',
    need: 'A pitch, a business plan, early proof customers want it, and willingness to share ownership.',
    tone: '#c3bcf5',
  },
  {
    icon: 'ti-world-heart',
    title: 'Pre-orders & crowdfunding',
    good: 'Products people will pay for before they exist.',
    need: 'A compelling story, photos or samples, and an audience to share it with.',
    tone: '#c3bcf5',
  },
];

const readiness = [
  { label: 'You know exactly how much you need', to: '/app/estimate' },
  { label: 'You have validated the idea with real customers', to: '/app/validate' },
  { label: 'You have a written business plan', to: '/app/business-plan' },
  { label: 'You have a step-by-step roadmap', to: '/app/roadmaps' },
];

export default function Funding() {
  const { ideas, estimates, profile, updateProfile } = useAppStore();
  const [key, select, idea] = useSelectedIdea(ideas, { allowGeneral: true });
  const currency = profile.currency || 'NGN';
  const r = calcEstimate({ ...emptyEstimate, ...(estimates[key] || {}) });
  const needed = r.startup + r.monthlyFixed;

  return (
    <>
      <PageHead
        title="Funding"
        subtitle="Work out how much you need, compare ways to fund it, and get ready to approach lenders or investors."
        actions={<IdeaPicker ideas={ideas} value={key} onChange={select} allowGeneral label="Funding for" />}
      />

      <div className="split" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="card-sub">{idea ? idea.title : 'Your business'}</div>
          <div className="card-title" style={{ fontSize: 14 }}>Estimated money needed to start</div>
          {needed > 0 ? (
            <>
              <div style={{ fontSize: 34, fontWeight: 600, color: '#fff', margin: '8px 0 4px' }}>{formatMoney(needed, currency)}</div>
              <div className="card-sub">Startup costs plus one month of running costs, from Estimate.</div>
            </>
          ) : (
            <p className="card-sub" style={{ margin: '8px 0 12px' }}>Add your costs in Estimate to see how much funding you need.</p>
          )}
          <Link to={`/app/estimate${idea ? `?idea=${idea.id}` : ''}`} className="btn btn-secondary btn-sm" style={{ marginTop: 12 }}>
            <i className="ti ti-calculator" aria-hidden="true"></i> {needed > 0 ? 'Adjust in Estimate' : 'Open Estimate'}
          </Link>
        </div>

        <div className="card">
          <div className="card-title">Before you ask anyone for money</div>
          <div className="card-sub" style={{ marginBottom: 6 }}>Lenders and investors will expect these.</div>
          {readiness.map((item) => (
            <div key={item.label} className="check-item">
              <i className="ti ti-circle-check" aria-hidden="true" style={{ color: 'var(--color-accent-light)', marginTop: 1 }}></i>
              <div style={{ flex: 1 }} className="check-detail">
                <span style={{ color: '#e2e0ef' }}>{item.label}</span>
              </div>
              <Link to={item.to} className="link-accent" style={{ fontSize: 12.5 }}>Open</Link>
            </div>
          ))}
        </div>
      </div>

      <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600, margin: '28px 0 12px' }}>Ways to fund your business</h2>
      <div className="grid-3" style={{ marginBottom: 16 }}>
        {options.map((o) => (
          <div key={o.title} className="card">
            <div className="idea-icon" style={{ marginBottom: 12, background: 'rgba(255,255,255,0.08)', color: o.tone }}>
              <i className={`ti ${o.icon}`} aria-hidden="true"></i>
            </div>
            <div className="card-title">{o.title}</div>
            <div className="card-sub" style={{ marginTop: 8 }}><strong style={{ color: '#c9c5db' }}>Best for:</strong> {o.good}</div>
            <div className="card-sub" style={{ marginTop: 6 }}><strong style={{ color: '#c9c5db' }}>You'll need:</strong> {o.need}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ borderColor: 'rgba(139,127,240,0.4)', background: 'linear-gradient(160deg, rgba(43,37,96,0.6), rgba(18,16,43,0.6))' }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <div className="idea-icon"><i className="ti ti-network" aria-hidden="true"></i></div>
            <div>
              <div className="row" style={{ gap: 8 }}>
                <div className="card-title" style={{ margin: 0 }}>Indigo Investor Network</div>
                <span className="badge">Coming soon</span>
              </div>
              <div className="card-sub" style={{ marginTop: 4 }}>
                We're partnering with investors and grant programmes so you can apply directly from your Indigo business plan.
              </div>
            </div>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${profile.notifyInvestors ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => updateProfile({ notifyInvestors: !profile.notifyInvestors })}
            aria-pressed={Boolean(profile.notifyInvestors)}
          >
            <i className={`ti ${profile.notifyInvestors ? 'ti-bell-check' : 'ti-bell'}`} aria-hidden="true"></i>
            {profile.notifyInvestors ? "We'll let you know" : 'Notify me'}
          </button>
        </div>
      </div>
    </>
  );
}