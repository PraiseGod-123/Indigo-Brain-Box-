import { Link } from 'react-router-dom';
import Icon from './Icon';
import { worldIdeas } from './homeData';

const arrow = ['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6'];
const rowA = [...worldIdeas, ...worldIdeas];
const shifted = [...worldIdeas.slice(6), ...worldIdeas.slice(0, 6)];
const rowB = [...shifted, ...shifted];

function IdeaRow({ items, className, accent }) {
  return (
    <div className={`hm-marquee-row ${className}`}>
      {items.map((idea, i) => (
        <div key={i} className="hm-world-card">
          <div className="hm-world-city" style={{ color: accent }}>
            <span style={{ background: accent }} />
            {idea.city}
          </div>
          <div className="hm-world-name">{idea.name}</div>
          <div className="hm-world-tag">{idea.tag}</div>
        </div>
      ))}
    </div>
  );
}

export default function WorldIdeas() {
  return (
    <section className="hm-trending">
      <div className="hm-center" style={{ padding: '0 24px' }}>
        <p className="hm-kicker">Ideas from around the world</p>
        <h2 className="hm-h2">A taste of what's waiting for you</h2>
        <p className="hm-sub">Every one of these started with someone telling Indigo what they love.</p>
      </div>

      <div className="hm-marquee" aria-hidden="true">
        <IdeaRow items={rowA} className="hm-marquee-left" accent="#9fe1cb" />
        <IdeaRow items={rowB} className="hm-marquee-right" accent="#c3bcf5" />
      </div>
      <ul className="hm-sr-only">
        {worldIdeas.map((idea) => (
          <li key={idea.name}>{idea.name}, {idea.city}</li>
        ))}
      </ul>

      <div className="hm-center" style={{ marginTop: 36 }}>
        <Link to="/explore" className="hm-link">
          Explore more ideas <Icon paths={arrow} size={18} strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}