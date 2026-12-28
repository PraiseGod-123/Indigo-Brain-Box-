import { useState } from 'react';
import Icon from './Icon';
import IndigoIcon from '../brand/IndigoIcon';
import {
  steps,
  ideaBoxPreview,
  validationPreview,
  demoCurrencies,
  estimatePreview,
  roadmapPreview,
  growPreview,
} from './homeData';

// The 3D icon for each step.
const STEP_ICON = { find: 'sprout', keep: 'ideabox', test: 'validate', count: 'estimate', plan: 'roadmap', grow: 'bloom' };

const arrow = ['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6'];

function FindPreview() {
  return (
    <div className="hm-preview-stack">
      <div className="hm-bubble hm-bubble-me">I love cooking, I have a small budget, and I live in Lagos.</div>
      <div className="hm-bubble hm-bubble-indigo">Here are three ideas that fit you. Each one starts small and can grow.</div>
      <div className="hm-preview-list">
        <div className="hm-row hm-row-best">
          Home-cooked lunch deliveries <span>Best fit</span>
        </div>
        <div className="hm-row">Small-chops for parties and events</div>
        <div className="hm-row">Weekend cooking classes</div>
      </div>
    </div>
  );
}

function KeepPreview() {
  return (
    <div className="hm-box-grid">
      {ideaBoxPreview.map((col) => (
        <div key={col.name} className="hm-preview-list">
          <div className="hm-box-head">
            <span className="hm-dot" style={{ background: col.dot, boxShadow: `0 0 10px ${col.dot}` }} />
            {col.name}
          </div>
          {col.items.map((item) => (
            <div key={item} className="hm-box-card">{item}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

function TestPreview() {
  return (
    <div className="hm-preview-stack" style={{ gap: 16 }}>
      <div className="hm-preview-title">Home-cooked lunch deliveries</div>
      {validationPreview.map((c) => (
        <div key={c.label}>
          <div className="hm-bar-label">
            <span>{c.label}</span>
            <span style={{ color: c.color, fontWeight: 600 }}>{c.verdict}</span>
          </div>
          <div className="hm-bar">
            <div className="hm-bar-fill" style={{ width: `${c.width}%`, background: `linear-gradient(90deg, #6c5fd6, ${c.color})` }} />
          </div>
        </div>
      ))}
      <div className="hm-note">Worth testing. Start with ten office workers near you for two weeks.</div>
    </div>
  );
}

function CountPreview() {
  const [code, setCode] = useState('NGN');
  const { symbol, rate } = demoCurrencies[code];
  const format = (usd) => symbol + Math.round(usd * rate).toLocaleString('en-US');

  return (
    <div>
      <div className="hm-count-head">
        <span className="hm-preview-title">Sample estimate</span>
        <span className="hm-currency-row">
          {Object.keys(demoCurrencies).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === code}
              className={`hm-currency${c === code ? ' is-on' : ''}`}
              onClick={() => setCode(c)}
            >
              {c}
            </button>
          ))}
        </span>
      </div>
      <div className="hm-money-grid">
        {estimatePreview.map((m) => (
          <div key={m.label} className="hm-money">
            <div className="hm-muted">{m.label}</div>
            <div className="hm-money-value">{m.text ?? format(m.usd)}</div>
          </div>
        ))}
      </div>
      <p className="hm-muted" style={{ marginTop: 14 }}>
        Figures here are for illustration. Yours are worked out for your idea, your city and your currency.
      </p>
    </div>
  );
}

function PlanPreview() {
  const done = roadmapPreview.filter((r) => r.done).length;
  return (
    <div className="hm-preview-stack" style={{ gap: 10 }}>
      <div className="hm-bar-label">
        <span className="hm-preview-title">Your roadmap</span>
        <span>{done} of {roadmapPreview.length} done</span>
      </div>
      <div className="hm-bar">
        <div className="hm-bar-fill" style={{ width: `${(done / roadmapPreview.length) * 100}%`, background: 'linear-gradient(90deg, #6c5fd6, #9fe1cb)' }} />
      </div>
      {roadmapPreview.map((r, i) => (
        <div key={r.text} className={`hm-road${r.done ? ' is-done' : ''}`}>
          <span className="hm-road-mark">{r.done ? '✓' : i + 1}</span>
          {r.text}
        </div>
      ))}
    </div>
  );
}

function GrowPreview() {
  return (
    <div className="hm-grow-grid">
      {growPreview.map((g) => (
        <div key={g.title} className="hm-money">
          <IndigoIcon name={g.title.toLowerCase()} size={56} />
          <div className="hm-preview-title" style={{ marginTop: 12 }}>{g.title}</div>
          <p className="hm-grow-text">{g.text}</p>
        </div>
      ))}
    </div>
  );
}

const previews = {
  find: FindPreview,
  keep: KeepPreview,
  test: TestPreview,
  count: CountPreview,
  plan: PlanPreview,
  grow: GrowPreview,
};

export default function Journey({ showHeading = true }) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Preview = previews[step.id];
  const isLast = active === steps.length - 1;

  return (
    <section id="how-it-works" className={showHeading ? 'hm-section' : 'hm-section hm-section-tight'}>
      {showHeading && (
        <>
          <p className="hm-kicker hm-center">How it works</p>
          <h2 className="hm-h2 hm-center">From first idea to opening day</h2>
          <p className="hm-sub hm-center">Six steps, from "I don't know what to start" to "I'm ready". Click a step to see it.</p>
        </>
      )}

      <div className="hm-beam" aria-hidden="true" />
      <div role="tablist" aria-label="The six steps" className="hm-tabs">
        {steps.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`hm-tab-${s.id}`}
            aria-selected={i === active}
            aria-controls="hm-step-panel"
            className={`hm-tab${i === active ? ' is-on' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="hm-tab-icon">
              <IndigoIcon name={STEP_ICON[s.id]} size={46} />
            </span>
            <span className="hm-tab-step">Step {i + 1}</span>
            <span className="hm-tab-title">{s.title}</span>
          </button>
        ))}
      </div>

      <div id="hm-step-panel" role="tabpanel" aria-labelledby={`hm-tab-${step.id}`} className="hm-panel">
        <div className="hm-panel-text">
          <div className="hm-panel-kicker">Step {active + 1} · {step.kicker}</div>
          <h3 className="hm-h3">{step.heading}</h3>
          <p className="hm-panel-copy">{step.text}</p>
          <button type="button" className="hm-next" onClick={() => setActive((a) => (a + 1) % steps.length)}>
            {isLast ? 'Back to the start' : `Next: ${steps[active + 1].title}`}
            <Icon paths={arrow} size={18} strokeWidth={2} />
          </button>
        </div>
        <div className="hm-screen">
          <div key={step.id} className="hm-pop">
            <Preview />
          </div>
        </div>
      </div>
    </section>
  );
}