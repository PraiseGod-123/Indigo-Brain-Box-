import { Link } from 'react-router-dom';
import { useAppStore } from '../store/context';
import useSelectedIdea from '../components/useSelectedIdea';
import { IdeaPicker, NeedAnIdea, PageHead, Progress } from '../components/ui';

const questions = [
  {
    id: 'talked',
    q: 'Have you spoken to potential customers about this idea?',
    options: ['Not yet', 'A few people', '10 or more people'],
    tip: 'Talk to at least 10 people who would buy this. Ask what they use today and what they would pay.',
  },
  {
    id: 'paying',
    q: 'Do people already pay for something similar?',
    options: ["I'm not sure", 'Some do', 'Yes, clearly'],
    tip: 'Look for competitors or alternatives. If nobody pays for anything similar, demand may be weak.',
  },
  {
    id: 'reach',
    q: 'Can you reach your first 10 customers easily?',
    options: ['Not really', 'With some effort', 'Yes, I know where they are'],
    tip: 'List exactly where your first customers are: groups, estates, offices, online communities.',
  },
  {
    id: 'skills',
    q: 'Do you (or a partner) have the skills to deliver it?',
    options: ['Not yet', 'Partly', 'Yes'],
    tip: 'Identify the skills gap and decide: learn it, partner with someone, or hire.',
  },
  {
    id: 'afford',
    q: 'Can you afford the startup costs?',
    options: ['No', 'With help or a loan', 'Yes'],
    tip: 'Use Estimate to find the real number, then see Funding for ways to cover it.',
    link: { to: '/app/estimate', label: 'Open Estimate' },
  },
  {
    id: 'margin',
    q: 'Is there a healthy profit on each sale?',
    options: ["I don't know yet", 'Small profit', 'Good profit'],
    tip: 'Work out your profit per sale in Estimate. Thin margins make growth hard.',
    link: { to: '/app/estimate', label: 'Open Estimate' },
  },
  {
    id: 'competition',
    q: 'How crowded is the market where you are?',
    options: ['Very crowded', 'Some competition', 'Few competitors'],
    tip: 'In a crowded market, decide what makes you different: speed, quality, price, or a specific niche.',
  },
  {
    id: 'time',
    q: 'How much time can you give it each week?',
    options: ['Under 5 hours', '5–15 hours', 'Over 15 hours'],
    tip: 'Start with a smaller version of the idea that fits the time you actually have.',
  },
];

function verdict(pct) {
  if (pct >= 75) return { label: 'Strong idea. Go build it!', color: '#9fe1cb', icon: 'ti-rocket' };
  if (pct >= 50) return { label: 'Promising. Fix the gaps below first.', color: '#fac775', icon: 'ti-tool' };
  return { label: 'Needs more research before you spend money.', color: '#f4a3a3', icon: 'ti-search' };
}

export default function Validate() {
  const { ideas, validations, saveValidation } = useAppStore();
  const [selectedId, select, idea] = useSelectedIdea(ideas);

  if (!ideas.length) {
    return (
      <>
        <PageHead title="Validate" subtitle="Check whether an idea is worth pursuing before you spend money on it." />
        <NeedAnIdea tool="Validate" />
      </>
    );
  }

  const answers = validations[selectedId] || {};
  const answered = questions.filter((q) => answers[q.id] !== undefined);
  const score = answered.reduce((s, q) => s + answers[q.id], 0);
  const pct = answered.length === questions.length ? Math.round((score / (questions.length * 2)) * 100) : null;
  const v = pct !== null && verdict(pct);
  const weak = questions.filter((q) => answers[q.id] !== undefined && answers[q.id] < 2);

  return (
    <>
      <PageHead
        title="Validate"
        subtitle="Answer 8 quick questions honestly. You'll get a readiness score and the gaps to fix before you spend money."
        actions={<IdeaPicker ideas={ideas} value={selectedId} onChange={select} />}
      />

      <div className="split">
        <div className="stack">
          {questions.map((q, i) => (
            <fieldset key={q.id} className="card" style={{ border: '1px solid var(--line)' }}>
              <legend className="sr-only">{q.q}</legend>
              <div className="card-sub">Question {i + 1} of {questions.length}</div>
              <div className="card-title" style={{ marginBottom: 12 }} aria-hidden="true">{q.q}</div>
              <div className="row">
                {q.options.map((opt, score) => (
                  <button
                    key={opt}
                    type="button"
                    className="chip"
                    aria-pressed={answers[q.id] === score}
                    onClick={() => saveValidation(selectedId, { ...answers, [q.id]: score })}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <aside className="card" style={{ position: 'sticky', top: 80 }} aria-live="polite">
          <div className="card-title">{idea.title}</div>
          <div className="card-sub" style={{ marginBottom: 14 }}>
            {answered.length} of {questions.length} answered
          </div>
          {pct === null ? (
            <>
              <Progress value={answered.length / questions.length} label="Questions answered" />
              <p className="card-sub" style={{ marginTop: 14 }}>Answer every question to see your readiness score.</p>
            </>
          ) : (
            <>
              <div style={{ fontSize: 44, fontWeight: 600, color: v.color, lineHeight: 1 }}>{pct}%</div>
              <div className="row" style={{ color: v.color, fontSize: 14, margin: '10px 0 14px' }}>
                <i className={`ti ${v.icon}`} aria-hidden="true"></i> {v.label}
              </div>
              <Progress value={pct / 100} label="Readiness score" />
            </>
          )}

          {weak.length > 0 && (
            <>
              <div className="card-title" style={{ marginTop: 20, fontSize: 14 }}>What to work on</div>
              {weak.map((q) => (
                <div key={q.id} className="check-item">
                  <i className="ti ti-arrow-right" aria-hidden="true" style={{ color: 'var(--color-accent-light)', marginTop: 2 }}></i>
                  <div>
                    <div className="check-detail" style={{ color: '#c9c5db', marginTop: 0 }}>{q.tip}</div>
                    {q.link && <Link to={`${q.link.to}?idea=${selectedId}`} className="link-accent" style={{ fontSize: 12.5 }}>{q.link.label}</Link>}
                  </div>
                </div>
              ))}
            </>
          )}

          {pct !== null && pct >= 50 && (
            <Link to={`/app/roadmaps?idea=${selectedId}`} className="btn btn-primary btn-block" style={{ marginTop: 16 }}>
              Start the roadmap
            </Link>
          )}
        </aside>
      </div>
    </>
  );
}