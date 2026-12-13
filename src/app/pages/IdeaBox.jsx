import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore, IDEA_STATUSES } from '../store/context';
import IdeaCard from '../components/IdeaCard';
import { EmptyState, PageHead } from '../components/ui';

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'saved', label: 'Saved' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'used', label: 'Used' },
];

export default function IdeaBox() {
  const { ideas, setIdeaStatus, removeIdea, updateIdeaNotes } = useAppStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  const count = (id) => (id === 'all' ? ideas.length : ideas.filter((i) => i.status === id).length);
  const q = query.trim().toLowerCase();
  const shown = ideas.filter(
    (i) => (tab === 'all' || i.status === tab) && (!q || i.title.toLowerCase().includes(q) || i.sector.toLowerCase().includes(q))
  );

  if (!ideas.length) {
    return (
      <>
        <PageHead title="Idea Box" subtitle="Every idea you save lands here. Keep it for later, start building it, or mark it as used." />
        <EmptyState
          icon="ti-bulb"
          title="Your Idea Box is empty"
          text="Chat with Indigo about what you enjoy, then tap “Save idea” on anything you like."
          action={<Link to="/app/chat" className="btn btn-primary"><i className="ti ti-message-chatbot" aria-hidden="true"></i> Chat with Indigo</Link>}
        />
      </>
    );
  }

  return (
    <>
      <PageHead
        title="Idea Box"
        subtitle="Every idea you save lands here. Keep it for later, start building it, or mark it as used."
        actions={<Link to="/app/chat" className="btn btn-primary btn-sm"><i className="ti ti-plus" aria-hidden="true"></i> Find more ideas</Link>}
      />

      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
        <div className="tabs" role="tablist" aria-label="Filter ideas">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" className="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label} <span style={{ opacity: 0.6 }}>{count(t.id)}</span>
            </button>
          ))}
        </div>
        <div style={{ position: 'relative', width: 260, maxWidth: '100%' }}>
          <label htmlFor="idea-search" className="sr-only">Search your ideas</label>
          <i className="ti ti-search" aria-hidden="true" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-faint)' }}></i>
          <input id="idea-search" type="search" className="field-input" placeholder="Search your ideas" value={query} onChange={(e) => setQuery(e.target.value)} style={{ paddingLeft: 36 }} />
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="card card-sub">No ideas here yet.</div>
      ) : (
        <div className="grid-3">
          {shown.map((idea) => {
            const open = openId === idea.id;
            return (
              <div key={idea.id} className="stack" style={{ gap: 0 }}>
                <IdeaCard
                  idea={idea}
                  status={idea.status}
                  actions={
                    <>
                      <Link to={`/app/roadmaps?idea=${idea.id}`} className="btn btn-primary btn-sm">
                        <i className="ti ti-route" aria-hidden="true"></i> Roadmap
                      </Link>
                      <label className="sr-only" htmlFor={`status-${idea.id}`}>Status for {idea.title}</label>
                      <select
                        id={`status-${idea.id}`}
                        className="field-input"
                        style={{ width: 'auto', padding: '7px 34px 7px 12px', fontSize: 13 }}
                        value={idea.status}
                        onChange={(e) => setIdeaStatus(idea.id, e.target.value)}
                      >
                        {Object.entries(IDEA_STATUSES).map(([id, s]) => (
                          <option key={id} value={id}>{s.label}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="icon-only"
                        aria-expanded={open}
                        aria-label={open ? 'Hide details' : 'Show details'}
                        onClick={() => setOpenId(open ? null : idea.id)}
                        style={{ height: 34, marginLeft: 'auto' }}
                      >
                        <i className={`ti ${open ? 'ti-chevron-up' : 'ti-dots'}`} aria-hidden="true"></i>
                      </button>
                    </>
                  }
                />
                {open && (
                  <div className="card" style={{ marginTop: 8 }}>
                    <label htmlFor={`notes-${idea.id}`} className="field-label">Your notes</label>
                    <textarea
                      id={`notes-${idea.id}`}
                      className="field-input"
                      style={{ minHeight: 80 }}
                      placeholder="Thoughts, contacts, prices you found…"
                      value={idea.notes}
                      onChange={(e) => updateIdeaNotes(idea.id, e.target.value)}
                    />
                    <div className="row" style={{ marginTop: 12 }}>
                      <Link to={`/app/validate?idea=${idea.id}`} className="chip" style={{ textDecoration: 'none' }}>Validate</Link>
                      <Link to={`/app/estimate?idea=${idea.id}`} className="chip" style={{ textDecoration: 'none' }}>Estimate</Link>
                      <Link to={`/app/business-plan?idea=${idea.id}`} className="chip" style={{ textDecoration: 'none' }}>Business plan</Link>
                      <Link to={`/app/marketing?idea=${idea.id}`} className="chip" style={{ textDecoration: 'none' }}>Marketing</Link>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: 14, color: 'var(--color-error)' }}
                      onClick={() => removeIdea(idea.id)}
                    >
                      <i className="ti ti-trash" aria-hidden="true"></i> Remove from Idea Box
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}