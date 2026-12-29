import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BrainScene from './BrainScene';
import './seedHero.css';

// The artwork is drawn on a 1440 × 900 stage. These are the points we frame it by.
const STAGE_W = 1440;
const FLOWER_X = 1030;
const CROP_TOP = 110;
const CROP_H = 700;
const WIDE = 1100;

export default function HomeHero() {
  const heroRef = useRef(null);
  const [frame, setFrame] = useState(null);

  // Scale and place the stage so the flower sits on the right on wide screens,
  // and centred above the text on narrow ones.
  useLayoutEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    const fit = () => {
      const w = el.clientWidth;
      if (w >= WIDE) {
        const h = el.clientHeight;
        const k = h / 900;
        setFrame({ wide: true, k, x: w * 0.7 - FLOWER_X * k, y: 0, h: null });
      } else {
        const k = Math.min(w / 640, 0.9);
        setFrame({ wide: false, k, x: w / 2 - FLOWER_X * k, y: -CROP_TOP * k, h: CROP_H * k });
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={heroRef} className={frame && !frame.wide ? 'sh-hero is-stacked' : 'sh-hero'}>
      <div className="sh-stage-box" style={frame && !frame.wide ? { height: frame.h } : undefined} aria-hidden="true">
        {frame && (
          <div
            className="sh-stage"
            style={{ width: STAGE_W, transform: `translate(${frame.x}px, ${frame.y}px) scale(${frame.k})` }}
          >
            <BrainScene />
          </div>
        )}
      </div>

      <div className="sh-copy">
        <p className="hm-kicker">The future of business, today</p>
        <h1 className="sh-title">
          Find &amp; create the <span className="hm-accent-text">business</span> you were meant to start
        </h1>
        <p className="sh-lead">
          Tell Indigo what you love, what you're good at and what you can spend. Get business ideas made for you,
          then everything you need to launch one.
        </p>
        <div className="sh-actions">
          <a href="#get-an-idea" className="sh-btn-primary">Get an idea</a>
          <Link to="/how-it-works" className="sh-btn-ghost">See how it works</Link>
        </div>
      </div>
    </section>
  );
}