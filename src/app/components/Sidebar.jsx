import { Link, NavLink } from 'react-router-dom';
import Logo from '../../components/Logo';
import { useAppStore } from '../store/context';
import { navSections } from '../data/navigation';

export default function Sidebar({ open, onClose }) {
  const { ideas, plan } = useAppStore();
  const badges = { ideas: ideas.length || null };

  return (
    <>
      <div className={`sidebar-overlay${open ? ' open' : ''}`} onClick={onClose} aria-hidden="true"></div>
      <aside id="app-sidebar" className={`sidebar${open ? ' open' : ''}`} aria-label="App navigation">
        <div className="sidebar-brand">
          <Link to="/app" onClick={onClose} aria-label="Indigo home" style={{ textDecoration: 'none' }}>
            <Logo fontSize={22} showTagline layout="beside" />
          </Link>
          <button type="button" className="icon-only sidebar-close" onClick={onClose} aria-label="Close menu">
            <i className="ti ti-x" aria-hidden="true"></i>
          </button>
        </div>

        {navSections.map((section) => (
          <nav key={section.title} aria-label={section.title}>
            <div className="sidebar-section">{section.title}</div>
            <ul className="sidebar-nav">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
                  >
                    <i className={`ti ${item.icon}`} aria-hidden="true"></i>
                    <span>{item.label}</span>
                    {item.badge && badges[item.badge] && (
                      <span className="sidebar-badge" aria-label={`${badges[item.badge]} saved`}>
                        {badges[item.badge]}
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="sidebar-spacer"></div>

        {plan === 'free' && (
          <div className="sidebar-upgrade">
            <div style={{ color: '#fff', fontSize: '13.5px', fontWeight: 600, marginBottom: 4 }}>Go further with Starter</div>
            <div style={{ color: '#c9c5db', fontSize: '12px', lineHeight: 1.5, marginBottom: 12 }}>
              Unlimited ideas, roadmaps and cost estimates.
            </div>
            <Link to="/app/billing" onClick={onClose} className="btn btn-primary btn-sm btn-block">
              Upgrade
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}