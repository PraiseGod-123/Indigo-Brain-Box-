import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { sampleIdeas, stepIcons } from './homeData';

const interests = Object.keys(sampleIdeas);

export default function IdeaPicker() {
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
    <section id="get-an-idea" className="hm-picker-section">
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