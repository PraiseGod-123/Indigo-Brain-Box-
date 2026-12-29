import { useEffect, useRef } from 'react';
import { startBrainScene } from './heroScene';
import './brainScene.css';

// The hero's opening scene: seed, brain of roots, indigo rose and the orbit of ideas.
export default function BrainScene() {
  const ref = useRef(null);
  useEffect(() => startBrainScene(ref.current), []);
  return <div ref={ref} style={{ position: 'absolute', inset: 0 }} />;
}