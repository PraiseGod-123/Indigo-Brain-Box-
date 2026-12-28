import Icon from './Icon';
import { withoutIndigo, withIndigo } from './homeData';

const cross = ['M18 6l-12 12', 'M6 6l12 12'];
const check = ['M5 12l5 5l10 -10'];

export default function Difference() {
  return (
    <section className="hm-section hm-narrow">
      <h2 className="hm-h2 hm-center">The difference Indigo makes</h2>
      <div className="hm-compare">
        <div className="hm-compare-card">
          <div className="hm-compare-label">On your own</div>
          <ul className="hm-compare-list">
            {withoutIndigo.map((t) => (
              <li key={t}>
                <Icon paths={cross} size={20} color="#8f8aab" strokeWidth={2} style={{ flex: 'none', marginTop: 2 }} />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="hm-compare-card is-indigo">
          <div className="hm-compare-label">With Indigo</div>
          <ul className="hm-compare-list">
            {withIndigo.map((t) => (
              <li key={t}>
                <Icon paths={check} size={20} color="#9fe1cb" strokeWidth={2} style={{ flex: 'none', marginTop: 2 }} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}