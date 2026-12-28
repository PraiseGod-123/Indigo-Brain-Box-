import Icon from './Icon';
import { personas } from './homeData';

export default function WhoItsFor() {
  return (
    <section className="hm-section">
      <p className="hm-kicker hm-center">Who it's for</p>
      <h2 className="hm-h2 hm-center">Made for people who want more</h2>
      <div className="hm-personas">
        {personas.map((p) => (
          <div key={p.title} className="hm-persona">
            <div className="hm-persona-glow" style={{ background: `radial-gradient(circle, ${p.glow} 0%, rgba(5, 4, 13, 0) 70%)` }} aria-hidden="true" />
            <span className="hm-persona-icon">
              <Icon paths={p.icon} size={26} color={p.color} />
            </span>
            <h3 className="hm-persona-title">{p.title}</h3>
            <p className="hm-persona-text">{p.text}</p>
            <p className="hm-persona-hint" style={{ color: p.color }}>{p.hint}</p>
          </div>
        ))}
      </div>
    </section>
  );
}