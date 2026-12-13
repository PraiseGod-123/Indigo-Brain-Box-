import { Link } from 'react-router-dom';
import { useAppStore, BUDGET_OPTIONS } from '../store/context';
import { interestOptions } from '../data/ideaLibrary';
import { PageHead } from '../components/ui';

const goals = ['Side income', 'Full-time business', 'Just exploring'];

export default function Profile() {
  const { profile, updateProfile, mode } = useAppStore();

  const toggleInterest = (interest) => {
    const has = profile.interests.includes(interest);
    updateProfile({ interests: has ? profile.interests.filter((i) => i !== interest) : [...profile.interests, interest] });
  };

  const text = (field, label, props = {}) => (
    <div className="field">
      <label htmlFor={`profile-${field}`} className="field-label">{label}</label>
      <input id={`profile-${field}`} className="field-input" value={profile[field]} onChange={(e) => updateProfile({ [field]: e.target.value })} {...props} />
    </div>
  );

  return (
    <>
      <PageHead
        title="Profile"
        subtitle="The more Indigo knows about you, the better your ideas. Changes save automatically."
        actions={<Link to="/app/chat" className="btn btn-primary btn-sm"><i className="ti ti-sparkles" aria-hidden="true"></i> Get matched ideas</Link>}
      />

      <div className="split">
        <div className="stack">
          <section className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>About you</div>
            <div className="grid-2">
              {text('name', 'Full name', { autoComplete: 'name' })}
              {text('email', 'Email', mode === 'connected'
                ? { type: 'email', readOnly: true, title: 'This is the email you log in with' }
                : { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
            </div>
            {text('location', 'City / country', { placeholder: 'e.g. Lagos, Nigeria' })}
          </section>

          <section className="card">
            <div className="card-title">Your interests</div>
            <div className="card-sub" style={{ marginBottom: 14 }}>Pick everything you enjoy. Indigo uses these to match ideas.</div>
            <div className="row" role="group" aria-label="Interests">
              {interestOptions.map((i) => (
                <button key={i} type="button" className="chip" aria-pressed={profile.interests.includes(i)} onClick={() => toggleInterest(i)}>
                  {i}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="field">
              <label htmlFor="profile-skills" className="field-label">Skills & experience</label>
              <textarea
                id="profile-skills"
                className="field-input"
                style={{ minHeight: 90 }}
                placeholder="e.g. I studied computer science, I'm good at baking, I've sold clothes online before…"
                value={profile.skills}
                onChange={(e) => updateProfile({ skills: e.target.value })}
              />
            </div>
          </section>
        </div>

        <aside className="stack">
          <section className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>Starting budget</div>
            <div className="stack" style={{ gap: 8 }} role="radiogroup" aria-label="Starting budget">
              {BUDGET_OPTIONS.map((b) => (
                <button key={b} type="button" role="radio" aria-checked={profile.budget === b} className="chip" onClick={() => updateProfile({ budget: b })} style={{ textAlign: 'left' }}>
                  {b}
                </button>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>What are you looking for?</div>
            <div className="stack" style={{ gap: 8 }} role="radiogroup" aria-label="Goal">
              {goals.map((g) => (
                <button key={g} type="button" role="radio" aria-checked={profile.goal === g} className="chip" onClick={() => updateProfile({ goal: g })} style={{ textAlign: 'left' }}>
                  {g}
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}