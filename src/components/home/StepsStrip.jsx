import { Link } from 'react-router-dom';
import Icon from './Icon';
import { steps, stepIcons } from './homeData';

const arrow = ['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6'];

export default function StepsStrip() {
  return (
    <section className="hm-section hm-narrow hm-strip-wrap">
      <div className="hm-strip">
        <ol className="hm-strip-steps" aria-label="The six steps">
          {steps.map((s) => (
            <li key={s.id}>
              <span className="hm-strip-icon">
                <Icon paths={stepIcons[s.id]} size={18} color="#c3bcf5" strokeWidth={1.8} />
              </span>
              {s.title}
            </li>
          ))}
        </ol>
        <Link to="/how-it-works" className="hm-link">
          See how it works <Icon paths={arrow} size={18} strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}