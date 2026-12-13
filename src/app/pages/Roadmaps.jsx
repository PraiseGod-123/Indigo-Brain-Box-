import { Link } from 'react-router-dom';
import { useAppStore } from '../store/context';
import { buildRoadmap } from '../data/roadmapTemplate';
import useSelectedIdea from '../components/useSelectedIdea';
import { IdeaPicker, NeedAnIdea, PageHead, Progress } from '../components/ui';

export default function Roadmaps() {
  const { ideas, roadmap, toggleStep, setIdeaStatus } = useAppStore();
  const [selectedId, select, idea] = useSelectedIdea(ideas);

  if (!ideas.length) {
    return (
      <>
        <PageHead title="Roadmaps" subtitle="A step-by-step launch plan for each of your ideas." />
        <NeedAnIdea tool="Roadmaps" />
      </>
    );
  }

  const phases = buildRoadmap(idea);
  const done = roadmap[selectedId] || {};
  const allSteps = phases.flatMap((p) => p.steps);
  const completed = allSteps.filter((s) => done[s.id]).length;
  const finished = completed === allSteps.length;

  return (
    <>
      <PageHead
        title="Roadmaps"
        subtitle="Work through these steps one at a time. Ticking off your first step moves the idea to “In progress”."
        actions={<IdeaPicker ideas={ideas} value={selectedId} onChange={select} />}
      />

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div className="card-title">{idea.title}</div>
            <div className="card-sub">{completed} of {allSteps.length} steps done</div>
          </div>
          <div className="row">
            <Link to={`/app/estimate?idea=${idea.id}`} className="btn btn-secondary btn-sm"><i className="ti ti-calculator" aria-hidden="true"></i> Estimate</Link>
            <Link to={`/app/business-plan?idea=${idea.id}`} className="btn btn-secondary btn-sm"><i className="ti ti-file-text" aria-hidden="true"></i> Plan</Link>
          </div>
        </div>
        <Progress value={completed / allSteps.length} label="Roadmap progress" />
        {finished && idea.status !== 'used' && (
          <div className="form-alert form-alert-success" style={{ marginTop: 14, marginBottom: 0 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span>Every step is done. Congratulations on launching! 🎉</span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setIdeaStatus(idea.id, 'used')}>
                Mark idea as used
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid-2">
        {phases.map((phase, pi) => {
          const phaseDone = phase.steps.filter((s) => done[s.id]).length;
          return (
            <section key={phase.id} className="card">
              <div className="row" style={{ marginBottom: 8, flexWrap: 'nowrap' }}>
                <div className="idea-icon" style={{ width: 34, height: 34, fontSize: 17 }}><i className={`ti ${phase.icon}`} aria-hidden="true"></i></div>
                <div style={{ flex: 1 }}>
                  <div className="card-sub">Step {pi + 1}</div>
                  <h2 className="card-title" style={{ margin: 0 }}>{phase.title}</h2>
                </div>
                <span className="badge">{phaseDone}/{phase.steps.length}</span>
              </div>
              <div>
                {phase.steps.map((step) => {
                  const checked = Boolean(done[step.id]);
                  return (
                    <div key={step.id} className={`check-item${checked ? ' done' : ''}`}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        aria-label={step.title}
                        className="check-box"
                        onClick={() => toggleStep(idea.id, step.id)}
                      >
                        {checked && <i className="ti ti-check" aria-hidden="true"></i>}
                      </button>
                      <div>
                        <div className="check-title">{step.title}</div>
                        <div className="check-detail">{step.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}