import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore, PLAN_LIMITS, IDEA_LIMIT_RESETS_MONTHLY } from '../store/context';
import { askIndigo, starterPrompts } from '../data/indigo';
import IdeaCard from '../components/IdeaCard';
import Mascot from '../../components/brand/Mascot';

export default function Chat() {
  const { chat, chatMeta, profile, ideas, usage, plan, addChatMessage, saveIdea, clearChat } = useAppStore();
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);
  const timerRef = useRef(null);
  const savedIds = new Set(ideas.map((i) => i.id));
  const limit = PLAN_LIMITS[plan].ideas;
  const remaining = Math.max(0, limit - usage.ideas);
  const period = IDEA_LIMIT_RESETS_MONTHLY ? ' this month' : '';

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [chat.length, thinking]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const send = (text) => {
    const message = text.trim();
    if (!message || thinking) return;
    addChatMessage({ role: 'user', text: message });
    setInput('');
    setThinking(true);

    // Small delay so the reply feels conversational. Step 7 replaces this with a real AI call.
    timerRef.current = setTimeout(() => {
      // Chatting is unlimited; only the number of ideas handed out is capped on the Free plan.
      if (remaining <= 0) {
        addChatMessage({
          role: 'indigo',
          text: `You've received all ${limit} free ideas${period}. Upgrade to Starter for unlimited ideas. Meanwhile, I'm still here to talk through the ideas already in your Idea Box: validating them, costing them or planning your launch.`,
          limitReached: true,
        });
        setThinking(false);
        return;
      }
      const reply = askIndigo(message, profile, chatMeta.shownIds, chatMeta.lastQuery);
      let { text, ideas: found } = reply;
      if (found.length > remaining) {
        found = found.slice(0, remaining);
        text = `${text} (Showing ${found.length} because you've reached your ${limit} free ideas${period}.)`;
      }
      const left = remaining - found.length;
      addChatMessage({ role: 'indigo', text, ideas: found, query: reply.query, limitReached: left === 0 && limit !== Infinity });
      setThinking(false);
    }, 700);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="chat">
      <div className="chat-scroll" aria-live="polite">
        <div className="chat-inner">
          <div className="msg msg-indigo">
            <div className="avatar" aria-hidden="true"><i className="ti ti-sparkles"></i></div>
            <div className="msg-bubble">
              Hi{profile.name ? ` ${profile.name.split(' ')[0]}` : ''}! I'm <strong>Indigo</strong>. Tell me what you enjoy, what
              you're good at, or a problem you've noticed, and I'll suggest business ideas that fit you.
              {profile.interests.length === 0 && (
                <> Tip: add your interests in your <Link to="/app/profile" className="link-accent">profile</Link> for better matches.</>
              )}
            </div>
          </div>

          {chat.length === 0 && (
            <div className="row" style={{ paddingLeft: 46 }}>
              {starterPrompts.map((p) => (
                <button key={p} type="button" className="chip" onClick={() => send(p)}>{p}</button>
              ))}
            </div>
          )}

          {chat.map((m) =>
            m.role === 'user' ? (
              <div key={m.id} className="msg msg-user">
                <div className="msg-bubble">{m.text}</div>
              </div>
            ) : (
              <div key={m.id} className="msg msg-indigo">
                <div className="avatar" aria-hidden="true"><i className="ti ti-sparkles"></i></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="msg-bubble" style={{ display: 'inline-block' }}>{m.text}</div>
                  {m.limitReached && (
                    <div className="card" style={{ marginTop: 12, borderColor: 'rgba(139,127,240,0.4)' }}>
                      <div className="row" style={{ justifyContent: 'space-between' }}>
                        <div>
                          <div className="card-title">Get unlimited ideas</div>
                          <div className="card-sub">Starter and Pro remove the {limit}-idea limit.</div>
                        </div>
                        <Link to="/app/billing" className="btn btn-primary btn-sm">See plans</Link>
                      </div>
                    </div>
                  )}
                  {m.ideas?.length > 0 && (
                    <>
                      <div className="msg-ideas">
                        {m.ideas.map((idea) => {
                          const saved = savedIds.has(idea.id);
                          return (
                            <IdeaCard
                              key={idea.id}
                              idea={idea}
                              actions={
                                saved ? (
                                  <Link to="/app/ideas" className="btn btn-secondary btn-sm">
                                    <i className="ti ti-check" aria-hidden="true"></i> Saved to Idea Box
                                  </Link>
                                ) : (
                                  <button type="button" className="btn btn-primary btn-sm" onClick={() => saveIdea(idea)}>
                                    <i className="ti ti-bookmark-plus" aria-hidden="true"></i> Save idea
                                  </button>
                                )
                              }
                            />
                          );
                        })}
                      </div>
                      <div className="row" style={{ marginTop: 10, display: remaining > 0 ? undefined : 'none' }}>
                        <button type="button" className="chip" onClick={() => send('Show me more')}>Show me more</button>
                        <button type="button" className="chip" onClick={() => send('Something with a low budget')}>Lower budget</button>
                        <button type="button" className="chip" onClick={() => send('Something I can do online')}>Online only</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )
          )}

          {thinking && (
            <div className="msg msg-indigo">
              <Mascot scene="think" size={44} style={{ flex: 'none' }} />
              <div className="msg-bubble typing" aria-label="Indigo is thinking"><span></span><span></span><span></span></div>
            </div>
          )}
          <div ref={endRef}></div>
        </div>
      </div>

      <div className="chat-compose">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <label htmlFor="chat-input" className="sr-only">Message Indigo</label>
          <textarea
            id="chat-input"
            className="field-input"
            rows={1}
            placeholder="e.g. I love fashion and have a small budget…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button type="submit" className="btn btn-primary" disabled={!input.trim() || thinking} aria-label="Send" style={{ height: 48 }}>
            <i className="ti ti-send" aria-hidden="true"></i>
          </button>
        </form>
        <div className="row" style={{ maxWidth: 820, margin: '8px auto 0', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--color-text-faint)' }}>
          <span>
            {limit === Infinity
              ? 'Unlimited chat and ideas'
              : `Unlimited chat · ${Math.min(usage.ideas, limit)} of ${limit} free ideas used${period}`}
          </span>
          {chat.length > 0 && (
            <button type="button" onClick={clearChat} className="link-muted" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11.5, color: 'var(--color-text-faint)' }}>
              <i className="ti ti-refresh" aria-hidden="true"></i> New chat
            </button>
          )}
        </div>
      </div>
    </div>
  );
}