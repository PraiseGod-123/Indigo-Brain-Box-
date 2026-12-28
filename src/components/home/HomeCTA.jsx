import { Link } from 'react-router-dom';

export default function HomeCTA({
  title = 'Your business is waiting.',
  text = 'Free to start, with unlimited chat with Indigo. Upgrade only when you need more.',
  secondary = { to: '/pricing', label: 'See pricing' },
}) {
  return (
    <section className="hm-final">
      <h2 className="hm-final-title">{title}</h2>
      <p className="hm-final-sub">{text}</p>
      <div className="hm-final-actions">
        <Link to="/signup" className="hm-btn-white hm-btn-lg">Get started free</Link>
        <Link to={secondary.to} className="hm-btn-ghost hm-btn-lg">{secondary.label}</Link>
      </div>
    </section>
  );
}