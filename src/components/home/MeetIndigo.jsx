import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { meetPoints, sampleChat } from './homeData';

const check = ['M5 12l5 5l10 -10'];
const replay = ['M19.95 11a8 8 0 1 0 -.5 4m.5 5v-5h-5'];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function MeetIndigo() {
  const chatRef = useRef(null);
  const [run, setRun] = useState(0);

  // Play the chat from the start the first time it scrolls into view.
  useEffect(() => {
    const el = chatRef.current;
    if (!el || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setRun((r) => r + 1);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hm-section hm-meet">
      <div className="hm-meet-text">
        <p className="hm-kicker">Meet Indigo</p>
        <h2 className="hm-h2">Like talking to a friend who knows business</h2>
        <p className="hm-sub hm-left">
          No forms, no jargon. Tell Indigo about your life in your own words, and it asks the right questions back.
        </p>
        <ul className="hm-ticks">
          {meetPoints.map((p) => (
            <li key={p}>
              <Icon paths={check} size={20} color="#9fe1cb" strokeWidth={2} style={{ flex: 'none', marginTop: 2 }} />
              {p}
            </li>
          ))}
        </ul>
        <button type="button" className="hm-next" onClick={() => setRun((r) => r + 1)}>
          <Icon paths={replay} size={18} strokeWidth={2} />
          Play the chat again
        </button>
      </div>

      <div ref={chatRef} className="hm-chat">
        <div className="hm-chat-head">
          <span className="hm-chat-avatar" aria-hidden="true">
            <svg width="18" height="22" viewBox="0 0 20 24">
              <path d="M10 24 L10 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
              <g fill="#c3bcf5">
                <circle cx="10" cy="3.2" r="2.9" />
                <circle cx="14.3" cy="6.2" r="2.9" />
                <circle cx="12.8" cy="10.9" r="2.9" />
                <circle cx="7.2" cy="10.9" r="2.9" />
                <circle cx="5.7" cy="6.2" r="2.9" />
                <circle cx="10" cy="7.5" r="3.1" />
              </g>
            </svg>
          </span>
          <div>
            <div className="hm-chat-name">Indigo</div>
            <div className="hm-chat-status">Online</div>
          </div>
        </div>
        <div key={run} className="hm-chat-body">
          {sampleChat.map((m, i) =>
            m.from === 'ideas' ? (
              <div key={i} className="hm-chat-ideas hm-chat-in" style={{ animationDelay: `${m.delay}s` }}>
                {m.items.map((item, j) => (
                  <div key={item} className={j === 0 ? 'hm-row hm-row-best' : 'hm-row'}>
                    {item}
                    {j === 0 && <span>Best fit</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div
                key={i}
                className={`hm-bubble ${m.from === 'me' ? 'hm-bubble-me' : 'hm-bubble-indigo'} hm-chat-in`}
                style={{ animationDelay: `${m.delay}s` }}
              >
                {m.text}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}