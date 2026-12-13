import { useState } from 'react';
import { PageHead } from '../components/ui';

const guides = [
  {
    topic: 'Getting started',
    icon: 'ti-bulb',
    title: 'Too many interests? How to pick one idea',
    points: [
      'Write down 3 ideas you keep coming back to.',
      'Score each from 1–5 on: how much you enjoy it, how much it costs to start, and how many people need it.',
      'Pick the highest score and commit to testing it for 30 days. You can always switch later.',
    ],
  },
  {
    topic: 'Getting started',
    icon: 'ti-target-arrow',
    title: 'Does your idea have a real market?',
    points: [
      'Real demand means people already spend money on the problem, not just that they like your idea.',
      'Ask 10 potential customers what they use today and what they would change.',
      'Try a pre-sale: if people pay before it exists, you have a market.',
    ],
  },
  {
    topic: 'Money',
    icon: 'ti-calculator',
    title: 'Your real first 90-day costs',
    points: [
      'List one-time costs (equipment, registration, branding) separately from monthly costs.',
      'Keep at least one month of running costs as a buffer. Most new businesses start slower than planned.',
      'Use Estimate to see your break-even point before you spend anything.',
    ],
  },
  {
    topic: 'Money',
    icon: 'ti-tag',
    title: 'How to price what you sell',
    points: [
      'Start with your cost per sale, then add your profit. Never price below cost to win customers.',
      'Check what 3 competitors charge and decide if you are the cheaper, middle or premium option.',
      'Raise prices as demand grows and reviews come in.',
    ],
  },
  {
    topic: 'Marketing',
    icon: 'ti-users',
    title: 'Finding your first 100 customers',
    points: [
      'Your first 10 customers usually come from people you already know. Ask them personally.',
      'Turn every happy customer into a review, a photo and a referral.',
      'Show up every week in the places your customers already gather, online and offline.',
    ],
  },
  {
    topic: 'Legal',
    icon: 'ti-license',
    title: 'Registering your business',
    points: [
      'Registering makes it easier to open a business bank account, get loans and work with bigger clients.',
      'Check your country’s official business registry for the current steps and fees.',
      'Keep personal and business money in separate accounts from day one.',
    ],
  },
];

const topics = ['All', ...new Set(guides.map((g) => g.topic))];

export default function Learn() {
  const [topic, setTopic] = useState('All');
  const shown = guides.filter((g) => topic === 'All' || g.topic === topic);

  return (
    <>
      <PageHead title="Learn" subtitle="Short, practical guides for every stage, from choosing an idea to your first 100 customers." />

      <div className="row" style={{ marginBottom: 18 }} role="group" aria-label="Filter guides">
        {topics.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>

      <div className="grid-2">
        {shown.map((g) => (
          <details key={g.title} className="card">
            <summary style={{ cursor: 'pointer', listStyle: 'none' }}>
              <div className="row" style={{ flexWrap: 'nowrap' }}>
                <div className="idea-icon"><i className={`ti ${g.icon}`} aria-hidden="true"></i></div>
                <div style={{ flex: 1 }}>
                  <div className="card-sub">{g.topic}</div>
                  <div className="card-title" style={{ margin: 0 }}>{g.title}</div>
                </div>
                <i className="ti ti-chevron-down" aria-hidden="true" style={{ color: 'var(--color-text-faint)' }}></i>
              </div>
            </summary>
            <ul style={{ margin: '14px 0 0 18px', color: '#c9c5db', fontSize: 13.5, lineHeight: 1.7 }}>
              {g.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </details>
        ))}
      </div>

      <p className="card-sub" style={{ marginTop: 20 }}>More in-depth guides and templates are on the way.</p>
    </>
  );
}