import { IDEA_STATUSES } from '../store/context';

const costColor = { Low: '#9fe1cb', Medium: '#fac775', High: '#f4a3a3' };

/** One idea, used in Chat results, the Idea Box and the dashboard. */
export default function IdeaCard({ idea, status, actions, compact = false }) {
  const st = status && IDEA_STATUSES[status];
  return (
    <article className="idea-card">
      <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
        <div className="idea-icon">
          <i className={`ti ${idea.icon}`} aria-hidden="true"></i>
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h3 className="idea-title">{idea.title}</h3>
          <div style={{ color: 'var(--color-text-faint)', fontSize: 12, marginTop: 2 }}>{idea.sector}</div>
        </div>
        {st && (
          <span className="badge" style={{ color: st.color }}>
            <i className={`ti ${st.icon}`} aria-hidden="true"></i> {st.label}
          </span>
        )}
      </div>

      {!compact && <p className="idea-summary">{idea.summary}</p>}

      {idea.why && !compact && (
        <div className="idea-why">
          <i className="ti ti-sparkles" aria-hidden="true" style={{ marginTop: 2 }}></i>
          <span>{idea.why}</span>
        </div>
      )}

      <div className="idea-meta">
        <span className="badge" style={{ color: costColor[idea.costLevel] }}>
          <i className="ti ti-coin" aria-hidden="true"></i> {idea.costLevel} cost
        </span>
        <span className="badge"><i className="ti ti-clock" aria-hidden="true"></i> {idea.launch}</span>
        <span className="badge"><i className="ti ti-map-pin" aria-hidden="true"></i> {idea.mode}</span>
      </div>

      {actions && <div className="idea-actions">{actions}</div>}
    </article>
  );
}