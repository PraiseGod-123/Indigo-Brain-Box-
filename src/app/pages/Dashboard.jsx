import { Link } from 'react-router-dom';
import { useAppStore, PLAN_LIMITS, IDEA_LIMIT_RESETS_MONTHLY } from '../store/context';
import { buildRoadmap } from '../data/roadmapTemplate';
import IdeaCard from '../components/IdeaCard';
import { PageHead, Progress } from '../components/ui';

const quickActions = [
  { to: '/app/chat', icon: 'ti-message-chatbot', title: 'Find an idea', text: 'Tell Indigo what you enjoy' },
  { to: '/app/validate', icon: 'ti-shield-check', title: 'Validate an idea', text: 'Check it before you spend' },
  { to: '/app/estimate', icon: 'ti-calculator', title: 'Estimate costs', text: 'Startup costs & break-even' },
  { to: '/app/business-plan', icon: 'ti-file-text', title: 'Write a plan', text: 'A business plan you can share' },
];

function roadmapProgress(idea, done = {}) {
  const steps = buildRoadmap(idea).flatMap((p) => p.steps);
  const completed = steps.filter((s) => done[s.id]).length;
  return { completed, total: steps.length };
}

export default function Dashboard() {
  const { profile, ideas, roadmap, usage, plan } = useAppStore();
  const firstName = profile.name.trim().split(/\s+/)[0];

  const counts = {
    saved: ideas.filter((i) => i.status === 'saved').length,
    in_progress: ideas.filter((i) => i.status === 'in_progress').length,
    used: ideas.filter((i) => i.status === 'used').length,
  };
  const stepsDone = Object.values(roadmap).reduce((n, steps) => n + Object.values(steps).filter(Boolean).length, 0);

  const active = ideas.find((i) => i.status === 'in_progress');
  const activeProgress = active && roadmapProgress(active, roadmap[active.id]);
  const limit = PLAN_LIMITS[plan].ideas;

  return (
    <>
      <PageHead
        title={firstName ? `Welcome back, ${firstName}` : 'Welcome to Indigo'}
        subtitle="Here's where your business ideas stand. Pick up where you left off, or find something new."
      />

      {profile.interests.length === 0 && (
        <div className="card" style={{ marginBottom: 16, borderColor: 'rgba(139,127,240,0.4)' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <div className="idea-icon"><i className="ti ti-user-heart" aria-hidden="true"></i></div>
              <div>
                <div className="card-title">Tell Indigo about yourself</div>
                <div className="card-sub">Add your interests, skills and budget so every idea is matched to you.</div>
              </div>
            </div>
            <Link to="/app/profile" className="btn btn-primary btn-sm">Set up profile</Link>
          </div>
        </div>
      )}

      <div className="grid-4" style={{ marginBottom: 16 }}>
        <div className="stat"><div className="stat-label"><i className="ti ti-bookmark" aria-hidden="true"></i> Saved ideas</div><div className="stat-value">{counts.saved}</div></div>
        <div className="stat"><div className="stat-label"><i className="ti ti-progress" aria-hidden="true"></i> In progress</div><div className="stat-value">{counts.in_progress}</div></div>
        <div className="stat"><div className="stat-label"><i className="ti ti-circle-check" aria-hidden="true"></i> Used</div><div className="stat-value">{counts.used}</div></div>
        <div className="stat"><div className="stat-label"><i className="ti ti-list-check" aria-hidden="true"></i> Steps done</div><div className="stat-value">{stepsDone}</div></div>
      </div>

      <div className="split" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="card-title">Continue where you left off</div>
          {active ? (
            <>
              <div className="card-sub" style={{ marginBottom: 14 }}>Your roadmap for <strong style={{ color: '#fff' }}>{active.title}</strong></div>
              <Progress value={activeProgress.completed / activeProgress.total} label="Roadmap progress" />
              <div className="row" style={{ justifyContent: 'space-between', marginTop: 12 }}>
                <span className="card-sub">{activeProgress.completed} of {activeProgress.total} steps done</span>
                <Link to={`/app/roadmaps?idea=${active.id}`} className="btn btn-primary btn-sm">Open roadmap</Link>
              </div>
            </>
          ) : (
            <>
              <div className="card-sub" style={{ marginBottom: 14 }}>
                {ideas.length ? 'Open a roadmap for one of your saved ideas to start building it.' : 'Nothing in progress yet. Start by finding an idea you love.'}
              </div>
              <Link to={ideas.length ? '/app/roadmaps' : '/app/chat'} className="btn btn-secondary btn-sm">
                {ideas.length ? 'Start a roadmap' : 'Chat with Indigo'}
              </Link>
            </>
          )}
        </div>

        <div className="card">
          <div className="card-title">{IDEA_LIMIT_RESETS_MONTHLY ? 'Ideas this month' : 'Your ideas'}</div>
          <div className="card-sub" style={{ marginBottom: 14 }}>
            {limit === Infinity
              ? `${usage.ideas} ideas received (unlimited on ${PLAN_LIMITS[plan].name})`
              : `${Math.min(usage.ideas, limit)} of ${limit} free ideas received. Chatting with Indigo is always unlimited.`}
          </div>
          {limit !== Infinity && <Progress value={usage.ideas / limit} label="Free ideas used" />}
          <div style={{ marginTop: 12 }}>
            <Link to="/app/billing" className="link-accent" style={{ fontSize: 13 }}>See plans</Link>
          </div>
        </div>
      </div>

      <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600, margin: '28px 0 12px' }}>Quick actions</h2>
      <div className="grid-4">
        {quickActions.map((a) => (
          <Link key={a.to} to={a.to} className="card" style={{ textDecoration: 'none', display: 'block' }}>
            <div className="idea-icon" style={{ marginBottom: 12 }}><i className={`ti ${a.icon}`} aria-hidden="true"></i></div>
            <div className="card-title">{a.title}</div>
            <div className="card-sub">{a.text}</div>
          </Link>
        ))}
      </div>

      <div className="row" style={{ justifyContent: 'space-between', margin: '28px 0 12px' }}>
        <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>Recent ideas</h2>
        {ideas.length > 0 && <Link to="/app/ideas" className="link-accent" style={{ fontSize: 13 }}>Open Idea Box</Link>}
      </div>
      {ideas.length ? (
        <div className="grid-3">
          {ideas.slice(0, 3).map((idea) => (
            <IdeaCard key={idea.id} idea={idea} status={idea.status} compact />
          ))}
        </div>
      ) : (
        <div className="card card-sub">Ideas you save from the chat will show up here.</div>
      )}
    </>
  );
}