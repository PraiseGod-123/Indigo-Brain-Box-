import { Link } from 'react-router-dom';
import { useAppStore } from '../store/context';
import useSelectedIdea from '../components/useSelectedIdea';
import { IdeaPicker, NeedAnIdea, PageHead } from '../components/ui';
import { calcEstimate, emptyEstimate, formatMoney } from '../data/money';

// Each section starts with a draft based on the idea. The user edits it; edits are saved.
// In Step 7 the AI writes these drafts instead.
const sections = [
  {
    id: 'summary',
    title: 'Executive summary',
    draft: (idea, p) =>
      `${p.name || 'I'} ${p.name ? 'is' : 'am'} starting a ${idea.title.toLowerCase()} in ${p.location || 'my city'}. ${idea.summary} The business will start small, prove demand with the first customers, and grow from there.`,
  },
  {
    id: 'problem',
    title: 'Problem & solution',
    draft: (idea) =>
      `The problem: [describe the frustration your customers have today].\n\nOur solution: ${idea.summary}`,
  },
  {
    id: 'customers',
    title: 'Target customers',
    draft: () => 'Who they are: [age, location, income, lifestyle].\nWhere to find them: [groups, estates, offices, online communities].\nWhy they will choose us: [speed, quality, price, convenience].',
  },
  {
    id: 'offer',
    title: 'Products, services & pricing',
    draft: (idea, p, r, money) =>
      `Main offer: [describe what you sell].\nPrice: ${r.price ? money(r.price) + ' per sale' : '[set your price in Estimate]'}.\nHow customers buy: ${idea.mode === 'Online' ? 'online orders and WhatsApp' : idea.mode === 'Local' ? 'in person, by phone and WhatsApp' : 'online and in person'}.`,
  },
  {
    id: 'marketing',
    title: 'Marketing & sales',
    draft: () => '1. Launch to friends, family and colleagues with an opening discount in exchange for reviews.\n2. Post consistently on Instagram, TikTok and WhatsApp Status.\n3. Partner with 2–3 related local businesses for referrals.',
  },
  {
    id: 'operations',
    title: 'Operations',
    draft: (idea) => `Where we work: ${idea.mode === 'Online' ? 'remotely' : '[location]'}.\nKey suppliers: [list].\nWho does what: [founder, helpers, freelancers].\nExpected time to launch: ${idea.launch}.`,
  },
  {
    id: 'next',
    title: 'Milestones & next steps',
    draft: () => 'Month 1: talk to 10 customers and finalise the offer.\nMonth 2: launch and get the first 10 paying customers.\nMonth 3: reach break-even.\nMonth 6: [your growth goal].',
  },
];

export default function BusinessPlan() {
  const { ideas, plans, savePlanSection, estimates, profile } = useAppStore();
  const [selectedId, select, idea] = useSelectedIdea(ideas);

  if (!ideas.length) {
    return (
      <>
        <PageHead title="Business Plan" subtitle="Turn an idea into a plan you can share with partners, banks or investors." />
        <NeedAnIdea tool="Business Plan" />
      </>
    );
  }

  const currency = profile.currency || 'NGN';
  const money = (v) => formatMoney(v, currency);
  const r = calcEstimate({ ...emptyEstimate, ...(estimates[selectedId] || {}) });
  const saved = plans[selectedId] || {};

  return (
    <>
      <PageHead
        title="Business Plan"
        subtitle="We've drafted each section from your idea and numbers. Edit anything; it saves as you type."
        actions={
          <>
            <IdeaPicker ideas={ideas} value={selectedId} onChange={select} />
            <button type="button" className="btn btn-secondary no-print" onClick={() => window.print()} style={{ alignSelf: 'flex-end' }}>
              <i className="ti ti-printer" aria-hidden="true"></i> Print / Save as PDF
            </button>
          </>
        }
      />

      <div className="stack print-doc">
        <div className="card">
          <div className="card-sub">Business plan</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 26, color: '#fff', margin: '4px 0' }}>{idea.title}</h2>
          <div className="card-sub">{idea.sector} · {profile.name || 'Founder'} · {new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</div>
        </div>

        {sections.map((s) => {
          const value = saved[s.id] ?? s.draft(idea, profile, r, money);
          return (
            <section key={s.id} className="card">
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <label htmlFor={`plan-${s.id}`} className="card-title" style={{ margin: 0 }}>{s.title}</label>
                {saved[s.id] !== undefined && (
                  <button type="button" className="link-muted no-print" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'var(--color-text-faint)' }} onClick={() => savePlanSection(selectedId, s.id, undefined)}>
                    Reset to draft
                  </button>
                )}
              </div>
              <textarea
                id={`plan-${s.id}`}
                className="field-input"
                style={{ minHeight: 110, lineHeight: 1.6 }}
                value={value}
                onChange={(e) => savePlanSection(selectedId, s.id, e.target.value)}
              />
            </section>
          );
        })}

        <section className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <div className="card-title">Financials</div>
            <Link to={`/app/estimate?idea=${selectedId}`} className="link-accent no-print" style={{ fontSize: 12.5 }}>Edit in Estimate</Link>
          </div>
          {r.startup || r.monthlyFixed || r.price ? (
            <>
              <div className="result-row"><span>Startup costs</span><strong>{money(r.startup)}</strong></div>
              <div className="result-row"><span>Monthly running costs</span><strong>{money(r.monthlyFixed)}</strong></div>
              <div className="result-row"><span>Expected monthly revenue</span><strong>{money(r.revenue)}</strong></div>
              <div className="result-row"><span>Expected monthly profit</span><strong>{money(r.profit)}</strong></div>
              <div className="result-row"><span>Break-even</span><strong>{r.breakEvenSales === null ? '–' : `${r.breakEvenSales} sales / month`}</strong></div>
            </>
          ) : (
            <p className="card-sub">Add your numbers in Estimate and they'll appear here automatically.</p>
          )}
        </section>
      </div>
    </>
  );
}