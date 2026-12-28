import { Link } from 'react-router-dom';
import Mascot from '../../components/brand/Mascot';

export function PageHead({ title, subtitle, actions }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div className="row">{actions}</div>}
    </div>
  );
}

export function EmptyState({ icon = 'ti-bulb', scene, title, text, action }) {
  return (
    <div className="empty">
      {scene ? <Mascot scene={scene} size={150} style={{ margin: '0 auto 8px' }} /> : <i className={`ti ${icon}`} aria-hidden="true"></i>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}

export function NeedAnIdea({ tool }) {
  return (
    <EmptyState
      scene="think"
      title="Save an idea first"
      text={`${tool} works on ideas from your Idea Box. Chat with Indigo to find one you like, then save it.`}
      action={
        <Link to="/app/chat" className="btn btn-primary">
          <i className="ti ti-message-chatbot" aria-hidden="true"></i> Chat with Indigo
        </Link>
      }
    />
  );
}

export function Progress({ value, label }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <span style={{ width: `${pct}%` }}></span>
    </div>
  );
}

/** Dropdown for choosing which saved idea a tool works on. */
export function IdeaPicker({ ideas, value, onChange, label = 'Idea', allowGeneral = false }) {
  return (
    <div className="field" style={{ marginBottom: 0, minWidth: 240 }}>
      <label htmlFor="idea-picker" className="field-label">{label}</label>
      <select id="idea-picker" className="field-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {allowGeneral && <option value="general">General (no specific idea)</option>}
        {ideas.map((idea) => (
          <option key={idea.id} value={idea.id}>{idea.title}</option>
        ))}
      </select>
    </div>
  );
}