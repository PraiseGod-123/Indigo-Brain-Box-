import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { floatingIdeas, sampleIdeas, stepIcons } from './homeData';

const rnd = (i, k) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const stars = Array.from({ length: 70 }, (_, i) => ({
  left: `${(rnd(i, 1) * 100).toFixed(2)}%`,
  top: `${(rnd(i, 2) * 100).toFixed(2)}%`,
  size: [1, 1, 1.5, 2, 2.5][i % 5],
  duration: `${(2 + rnd(i, 3) * 4).toFixed(1)}s`,
  delay: `${(rnd(i, 4) * 5).toFixed(1)}s`,
}));

const pollen = Array.from({ length: 16 }, (_, i) => ({
  left: `${(8 + rnd(i, 5) * 84).toFixed(1)}%`,
  size: [3, 4, 5][i % 3],
  duration: `${(9 + rnd(i, 6) * 8).toFixed(1)}s`,
  delay: `${(rnd(i, 7) * -12).toFixed(1)}s`,
}));

const petals = [
  [10, 3.2, 2.9],
  [14.3, 6.2, 2.9],
  [12.8, 10.9, 2.9],
  [7.2, 10.9, 2.9],
  [5.7, 6.2, 2.9],
  [10, 7.5, 3.1],
];

const interests = Object.keys(sampleIdeas);

export default function HomeHero() {
  const [interest, setInterest] = useState('Food');
  const [count, setCount] = useState(0);
  const [shown, setShown] = useState(false);

  const list = sampleIdeas[interest];
  const idea = list[count % list.length];

  const pick = (name) => {
    setInterest(name);
    setShown(false);
  };

  const getIdea = () => {
    if (shown) setCount((c) => c + 1);
    setShown(true);
  };

  return (
    <section className="hm-hero">
      <div className="hm-sky" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="hm-star"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDuration: s.duration, animationDelay: s.delay }}
          />
        ))}
        <div className="hm-sky-glow" />
        {pollen.map((p, i) => (
          <span
            key={i}
            className="hm-pollen"
            style={{ left: p.left, width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay }}
          />
        ))}
      </div>

      <div className="hm-flower-wrap">
        <div className="hm-flower-glow" aria-hidden="true" />
        <div className="hm-ground" aria-hidden="true" />
        <svg viewBox="0 0 400 440" className="hm-flower" role="img" aria-label="A seed growing into the Indigo flower">
          <ellipse cx="200" cy="420" rx="9" ry="6" fill="#9fe1cb" className="hm-seed" />
          <g className="hm-sway">
            <g transform="translate(60 84) scale(14)">
              <path d="M10 24 L10 9" pathLength="1" stroke="#fff" strokeWidth="0.24" className="hm-draw" style={{ animationDelay: '0.5s', animationDuration: '1.4s' }} />
              <path d="M10 17 Q5 17 3 13.5" pathLength="1" stroke="#9fe1cb" strokeWidth="0.2" className="hm-draw" style={{ animationDelay: '1.4s' }} />
              <path d="M10 20 Q15 20 17 16.5" pathLength="1" stroke="#9fe1cb" strokeWidth="0.2" className="hm-draw" style={{ animationDelay: '1.1s' }} />
              {petals.map(([cx, cy, r], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={i === 5 ? '#ece9ff' : '#c3bcf5'}
                  className="hm-petal"
                  style={{ animationDelay: `${(2.1 + i * 0.16).toFixed(2)}s` }}
                />
              ))}
            </g>
          </g>
        </svg>
        {floatingIdeas.map((f) => (
          <div key={f.text} className={f.className} aria-hidden="true">
            {f.text}
          </div>
        ))}
      </div>

      <p className="hm-kicker hm-rel" style={{ marginTop: 26 }}>The future of business, today</p>
      <h1 className="hm-title">
        Find &amp; create the <span className="hm-accent-text">business</span> you were meant to start
      </h1>
      <p className="hm-lead">
        Tell Indigo what you love, what you're good at and what you can spend. Get business ideas made for you,
        then everything you need to launch one.
      </p>

      <div className="hm-picker">
        <div className="hm-picker-head">
          <span className="hm-picker-title">What are you into?</span>
          <span className="hm-muted">Pick one and see what Indigo suggests</span>
        </div>
        <div className="hm-chips">
          {interests.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={interest === name}
              className={`hm-chip${interest === name ? ' is-on' : ''}`}
              onClick={() => pick(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="hm-picker-actions">
          <button type="button" className="hm-cta-btn" onClick={getIdea}>
            <Icon paths={stepIcons.find} size={20} strokeWidth={2} />
            {shown ? 'Show me another' : 'Get an idea'}
          </button>
          <span className="hm-muted">Free to start. Unlimited chat with Indigo.</span>
        </div>
        <div aria-live="polite">
          {shown && (
            <div key={idea.name} className="hm-idea">
              <div className="hm-idea-tag">An idea for you · {interest}</div>
              <div className="hm-idea-name">{idea.name}</div>
              <p className="hm-idea-line">{idea.line}</p>
              <p className="hm-idea-why">
                <b>Why it fits you:</b> {idea.why}
              </p>
              <div className="hm-idea-actions">
                <Link to="/signup" className="hm-btn-white">Keep it in my Idea Box</Link>
                                <Link to="/how-it-works" className="hm-btn-ghost">See the next steps</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}