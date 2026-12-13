import { useState } from 'react';
import { useAppStore } from '../store/context';
import useSelectedIdea from '../components/useSelectedIdea';
import { IdeaPicker, NeedAnIdea, PageHead } from '../components/ui';

const PREFIXES = ['Bright', 'Golden', 'Urban', 'Prime', 'True', 'Fresh', 'Bold', 'Royal', 'Blue', 'Swift', 'Kind', 'Happy'];
const SUFFIXES = ['Hub', 'Co.', 'Studio', 'Lab', 'House', 'Works', 'Collective', 'Express', '& Co', 'Place', 'Club', 'Spot'];
const STOP = new Set(['and', 'for', 'the', 'of', 'a', 'to', 'service', 'business', 'small', 'home', 'online', 'mobile', 'local', 'same', 'day']);

function nameIdeas(idea, seed) {
  const words = idea.title.split(/[\s&,-]+/).map((w) => w.replace(/[^a-zA-Z]/g, '')).filter((w) => w.length > 2 && !STOP.has(w.toLowerCase()));
  const core = words.length ? words : [idea.sector];
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  const names = new Set();
  for (let i = 0; names.size < 8 && i < 40; i++) {
    const w = cap(core[(i + seed) % core.length]);
    const pick = (arr, k) => arr[(seed * 7 + i * k) % arr.length];
    const pattern = (i + seed) % 4;
    if (pattern === 0) names.add(`${pick(PREFIXES, 3)} ${w}`);
    else if (pattern === 1) names.add(`${w} ${pick(SUFFIXES, 5)}`);
    else if (pattern === 2) names.add(`The ${w} ${pick(SUFFIXES, 3)}`);
    else names.add(`${pick(PREFIXES, 5)}${w.toLowerCase()}`);
  }
  return [...names];
}

const posts = (idea) => [
  { label: 'Launch announcement', text: `🎉 We're officially open! Introducing our ${idea.title.toLowerCase()}. ${idea.summary} Send us a DM to book or order. Our first 10 customers get 15% off!` },
  { label: 'Behind the scenes', text: `Ever wondered what goes into our work? Here's a peek behind the scenes at our ${idea.sector.toLowerCase()} business. 👀 Ask us anything in the comments!` },
  { label: 'Customer review', text: `"[Paste your customer's words here]" ⭐⭐⭐⭐⭐\n\nThank you for trusting us! Ready to experience it yourself? Tap the link in our bio.` },
  { label: 'Limited offer', text: `This week only: [your offer]. Spots are limited, so message us today to secure yours. 📩` },
];

const launchSteps = [
  { id: 'mkt-handles', title: 'Claim your name on Instagram, TikTok and WhatsApp Business' },
  { id: 'mkt-logo', title: 'Create a simple logo and use the same colours everywhere' },
  { id: 'mkt-posts', title: 'Prepare 9 posts before launch day so your page looks active' },
  { id: 'mkt-offer', title: 'Decide your launch offer (discount, free gift or bonus)' },
  { id: 'mkt-list', title: 'Write a list of 50 people to tell personally' },
  { id: 'mkt-reviews', title: 'Ask every early customer for a review or photo' },
];

const customerTips = [
  ['Start with who you know', 'Message friends, family, colleagues and church or school groups personally, not just a broadcast.'],
  ['Make it easy to say yes', 'A launch discount, a free trial or a money-back promise removes the risk of trying you.'],
  ['Go where they already are', 'Join the WhatsApp groups, Facebook groups, estates and markets where your customers spend time.'],
  ['Partner up', 'Team up with businesses that serve the same customers. A salon and a lash artist, a gym and a juice bar.'],
  ['Turn customers into marketers', 'Offer a reward for every friend they refer, and share their reviews.'],
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" className="btn btn-secondary btn-sm" onClick={copy}>
      <i className={`ti ${copied ? 'ti-check' : 'ti-copy'}`} aria-hidden="true"></i> {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function Marketing() {
  const { ideas, roadmap, toggleStep } = useAppStore();
  const [selectedId, select, idea] = useSelectedIdea(ideas);
  const [tab, setTab] = useState('names');
  const [seed, setSeed] = useState(0);

  if (!ideas.length) {
    return (
      <>
        <PageHead title="Marketing" subtitle="Names, posts and a launch plan to win your first customers." />
        <NeedAnIdea tool="Marketing" />
      </>
    );
  }

  const done = roadmap[selectedId] || {};
  const tabs = [
    ['names', 'Name ideas', 'ti-signature'],
    ['posts', 'Social posts', 'ti-brand-instagram'],
    ['launch', 'Launch checklist', 'ti-rocket'],
    ['customers', 'First 100 customers', 'ti-users'],
  ];

  return (
    <>
      <PageHead
        title="Marketing"
        subtitle="Names, ready-to-post content and a launch plan to win your first customers."
        actions={<IdeaPicker ideas={ideas} value={selectedId} onChange={select} />}
      />

      <div className="tabs" role="tablist" aria-label="Marketing tools" style={{ marginBottom: 18 }}>
        {tabs.map(([id, label, icon]) => (
          <button key={id} type="button" role="tab" className="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            <i className={`ti ${icon}`} aria-hidden="true"></i> {label}
          </button>
        ))}
      </div>

      {tab === 'names' && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div className="card-title">Name ideas for {idea.title.toLowerCase()}</div>
              <div className="card-sub">Check that a name is free on social media and with your business registry before you commit.</div>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setSeed((s) => s + 1)}>
              <i className="ti ti-refresh" aria-hidden="true"></i> More names
            </button>
          </div>
          <div className="grid-4">
            {nameIdeas(idea, seed).map((n) => (
              <div key={n} className="stat" style={{ fontSize: 15, color: '#fff', fontFamily: 'var(--font-serif)' }}>{n}</div>
            ))}
          </div>
        </div>
      )}

      {tab === 'posts' && (
        <div className="grid-2">
          {posts(idea).map((p) => (
            <div key={p.label} className="card">
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <div className="card-title" style={{ margin: 0 }}>{p.label}</div>
                <CopyButton text={p.text} />
              </div>
              <p style={{ color: '#c9c5db', fontSize: 13.5, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{p.text}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'launch' && (
        <div className="card">
          <div className="card-title">Launch checklist</div>
          <div className="card-sub" style={{ marginBottom: 6 }}>Tick these off in the weeks before you open.</div>
          {launchSteps.map((s) => {
            const checked = Boolean(done[s.id]);
            return (
              <div key={s.id} className={`check-item${checked ? ' done' : ''}`}>
                <button type="button" role="checkbox" aria-checked={checked} aria-label={s.title} className="check-box" onClick={() => toggleStep(selectedId, s.id)}>
                  {checked && <i className="ti ti-check" aria-hidden="true"></i>}
                </button>
                <div className="check-title">{s.title}</div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'customers' && (
        <div className="grid-2">
          {customerTips.map(([title, text], i) => (
            <div key={title} className="card">
              <div className="badge" style={{ marginBottom: 10 }}>{i + 1}</div>
              <div className="card-title">{title}</div>
              <div className="card-sub" style={{ fontSize: 13.5 }}>{text}</div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}