const NS = 'http://www.w3.org/2000/svg';

// ---- Layout of the stage ----
const CX = 1030; // the flower's x
const GY = 470; // the ground line
const SEED_REST = GY + 20; // where the seed settles in the soil
const BX = CX; // centre of the brain
const BY = 594;
const BS = 0.68; // brain size (1 = the size it is drawn at below)
const STEM_TOP = 300; // where the rose sits on its stem
const ROSE_W = 560; // the rose's 3D frame
const ROSE_H = 700;
const ROSE_BASE = 444; // where the rose's base is inside that frame

// ---- Timing, in seconds ----
const AT = {
  seed: 0.2,
  ripple: 1.35,
  firstRoot: 2.0,
  outline: 2.4,
  brain: 2.6,
  brainstem: 3.8,
  glow: 4.8,
  sparks: 5.0,
  shoot: 5.6,
  leaves: 6.1,
  rose: 6.2,
  bloom: 6.4,
  bloomFor: 2.2,
  orbit: 8.0,
  chips: 8.5,
};

// ---- The orbit around the rose ----
const OY = 236; // centre of the ring
const RX = 330;
const RY = 86;
const TILT = (-8 * Math.PI) / 180;
const LAP = 60; // seconds for one lap

const IDEAS = [
  ['Kids coding club', '#9fe1cb'],
  ['Solar kiosks', '#c3bcf5'],
  ['Plant-based catering', '#9fe1cb'],
  ['Mobile physio', '#c3bcf5'],
  ['Pet grooming van', '#9fe1cb'],
  ['Exam prep pods', '#c3bcf5'],
  ['Shea skincare', '#9fe1cb'],
  ['Bike repair pop-ups', '#c3bcf5'],
];

// ---- The brain, drawn facing left, centred on (0, 0) ----
// The outline's two halves start at the top, just under the seed, and meet at the brainstem.
const RIGHT = 'M0,-125 C70,-128 140,-108 178,-62 C205,-28 204,18 186,46 C172,66 150,74 128,72 C150,92 140,122 108,124 C84,126 66,112 60,96 C52,92 46,92 40,94';
const LEFT = 'M0,-125 C-50,-128 -112,-126 -150,-100 C-190,-70 -204,-20 -190,22 C-176,60 -140,86 -96,96 C-60,104 -30,96 0,92 C14,90 28,92 40,94';
const BRAINSTEM = 'M40,94 C44,120 50,150 48,190 C47,215 42,238 46,262';
const OUTLINE = 'M0,-125 C70,-128 140,-108 178,-62 C205,-28 204,18 186,46 C172,66 150,74 128,72 C150,92 140,122 108,124 C84,126 66,112 60,96 C52,92 46,92 40,94 C28,92 14,90 0,92 C-30,96 -60,104 -96,96 C-140,86 -176,60 -190,22 C-204,-20 -190,-70 -150,-100 C-112,-126 -50,-128 0,-125 Z';
const CEREBELLUM = { cx: 102, cy: 101, rx: 44, ry: 24 };

// ---- Small helpers ----
function svgEl(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

function makeRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

// Smooth random noise, used to grow the folds of the brain.
function makeNoise(seed) {
  const r = makeRandom(seed);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i -= 1) {
    const j = Math.floor(r() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i += 1) perm[i] = p[i & 255];
  const grad = (h, x, y) => (h & 1 ? -x : x) + (h & 2 ? -y : y);
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, y) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const fx = x - Math.floor(x);
    const fy = y - Math.floor(y);
    const u = fade(fx);
    const v = fade(fy);
    const A = perm[X] + Y;
    const B = perm[X + 1] + Y;
    const l1 = grad(perm[A], fx, fy) + u * (grad(perm[B], fx - 1, fy) - grad(perm[A], fx, fy));
    const l2 = grad(perm[A + 1], fx, fy - 1) + u * (grad(perm[B + 1], fx - 1, fy - 1) - grad(perm[A + 1], fx, fy - 1));
    return l1 + v * (l2 - l1);
  };
}

// The brain's folds: centre-lines of the ridges, where a warped noise field
// crosses zero. Drawn as thick shaded tubes, they pack together like a real brain.
function ridgeLines() {
  const n1 = makeNoise(11);
  const n2 = makeNoise(23);
  const field = (x, y) => {
    const wx = x + 26 * n2(x / 70, y / 70);
    const wy = y + 26 * n2(x / 70 + 9, y / 70 + 3);
    return n1(wx / 30, (wy / 30) * 1.25);
  };
  const step = 3;
  const x0 = -212;
  const y0 = -134;
  const cols = Math.ceil(424 / step);
  const rows = Math.ceil(266 / step);
  const v = [];
  for (let j = 0; j <= rows; j += 1) {
    v.push([]);
    for (let i = 0; i <= cols; i += 1) v[j].push(field(x0 + i * step, y0 + j * step));
  }
  const inCerebellum = (x, y) => ((x - CEREBELLUM.cx) / (CEREBELLUM.rx + 4)) ** 2 + ((y - CEREBELLUM.cy) / (CEREBELLUM.ry + 4)) ** 2 < 1;
  const cut = (a, b) => {
    const t = a[2] / (a[2] - b[2]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  let d = '';
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i < cols; i += 1) {
      const x = x0 + i * step;
      const y = y0 + j * step;
      if (inCerebellum(x, y)) continue;
      const c = [[x, y, v[j][i]], [x + step, y, v[j][i + 1]], [x + step, y + step, v[j + 1][i + 1]], [x, y + step, v[j + 1][i]]];
      const pts = [];
      for (let k = 0; k < 4; k += 1) {
        const a = c[k];
        const b = c[(k + 1) % 4];
        if (a[2] > 0 !== b[2] > 0) pts.push(cut(a, b));
      }
      for (let k = 0; k + 1 < pts.length; k += 2) {
        d += `M${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}L${pts[k + 1][0].toFixed(1)} ${pts[k + 1][1].toFixed(1)}`;
      }
    }
  }
  return d;
}

// A line through `points`, pushed sideways along a gentle wave, then smoothed.
function wavy(points, amp, waves) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    segs.push([a, b, l]);
    total += l;
  }
  const out = [];
  const n = 48;
  for (let k = 0; k <= n; k += 1) {
    let d = (k / n) * total;
    let j = 0;
    while (j < segs.length - 1 && d > segs[j][2]) {
      d -= segs[j][2];
      j += 1;
    }
    const [a, b, l] = segs[j];
    const f = Math.min(1, d / l);
    const x = a[0] + (b[0] - a[0]) * f;
    const y = a[1] + (b[1] - a[1]) * f;
    const nx = -(b[1] - a[1]) / l;
    const ny = (b[0] - a[0]) / l;
    const w = Math.sin((k / n) * Math.PI * 2 * waves) * amp * Math.sin((k / n) * Math.PI);
    out.push([x + nx * w, y + ny * w]);
  }
  let d = `M${out[0][0].toFixed(1)},${out[0][1].toFixed(1)}`;
  for (let i = 1; i < out.length - 1; i += 1) {
    const mx = (out[i][0] + out[i + 1][0]) / 2;
    const my = (out[i][1] + out[i + 1][1]) / 2;
    d += ` Q${out[i][0].toFixed(1)},${out[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  return d;
}

// A point on the orbit at angle a (radians). sin(a) > 0 is the near side.
function orbitAt(a) {
  return [
    CX + RX * Math.cos(a) * Math.cos(TILT) - RY * Math.sin(a) * Math.sin(TILT),
    OY + RX * Math.cos(a) * Math.sin(TILT) + RY * Math.sin(a) * Math.cos(TILT),
  ];
}
function orbitArc(from, to) {
  let d = '';
  for (let i = 0; i <= 80; i += 1) {
    const [x, y] = orbitAt(from + ((to - from) * i) / 80);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

// The stem's centre line: from the seed, gently curving, straight at the top
// where it meets the rose's own stem.
const P0 = [CX, SEED_REST - 4];
const P1 = [CX - 16, GY - 70];
const P2 = [CX + 4, STEM_TOP + 110];
const P3 = [CX, STEM_TOP + 2];
function stemAt(t) {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * P0[k] + 3 * u * u * t * P1[k] + 3 * u * t * t * P2[k] + t * t * t * P3[k]);
}
const stemWidth = (t) => 6.2 - 2.0 * t;

// A rose leaflet with a toothed edge, pointing along +x from (x, y).
function leaflet(x, y, angle, size) {
  const L = size;
  const W = size * 0.52;
  let top = '';
  let bottom = '';
  for (let k = 1; k <= 7; k += 1) {
    const f = k / 8;
    const half = W * Math.sin(Math.PI * Math.pow(f, 0.85)) * 0.5;
    top += ` L${(L * f - 2).toFixed(1)} ${(-half - 1.6).toFixed(1)} L${(L * f + 2).toFixed(1)} ${(-half + 0.4).toFixed(1)}`;
    bottom = ` L${(L * f + 2).toFixed(1)} ${(half - 0.4).toFixed(1)} L${(L * f - 2).toFixed(1)} ${(half + 1.6).toFixed(1)}${bottom}`;
  }
  const veins = [0.3, 0.55].map((f) => `<path d="M${L * f} 0 L${L * f + 8} -6 M${L * f} 0 L${L * f + 8} 6" stroke="#9fd6bd" stroke-opacity=".25" stroke-width=".8"/>`).join('');
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle})"><path d="M0 0${top} L${L} 0${bottom} Z" fill="url(#bs-leaf)"/><path d="M0 0 L${L - 2} 0" stroke="#9fd6bd" stroke-opacity=".45" stroke-width="1"/>${veins}</g>`;
}

// ---- The scene ----
export function startBrainScene(stage, { loadRose = () => import('./roseScene') } = {}) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = makeRandom(31);
  const t0 = performance.now();
  const anims = [];
  let stopped = false;
  let visible = true;
  let rose = null;

  // run a Web Animation, or jump to its end when motion is reduced
  const play = (node, frames, start, dur, easing = 'ease-out') => {
    if (calm) return;
    anims.push(node.animate(frames, { duration: dur * 1000, delay: start * 1000, fill: 'both', easing }));
  };

  stage.innerHTML = `
    <div class="bs-stars"></div>
    <svg class="bs-layer" style="z-index:1" viewBox="0 0 1440 900" width="1440" height="900" aria-hidden="true">
      <defs>
        <linearGradient id="bs-soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1438"/><stop offset=".25" stop-color="#110c26"/><stop offset="1" stop-color="#07050f"/></linearGradient>
        <linearGradient id="bs-fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".458" stop-color="#fff" stop-opacity="0"/><stop offset=".54" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
        <mask id="bs-side"><rect x="-720" width="2880" height="900" fill="url(#bs-fade)"/></mask>
        <filter id="bs-grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .75  0 0 0 0 .72  0 0 0 0 .95  0 0 0 .22 -.08"/><feComposite in2="SourceGraphic" operator="in"/></filter>
        <filter id="bs-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter>
        <filter id="bs-soft1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>
        <filter id="bs-soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter>
        <filter id="bs-soft6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
        <radialGradient id="bs-brainglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a99ff8" stop-opacity=".55"/><stop offset=".6" stop-color="#6c5fd6" stop-opacity=".18"/><stop offset="1" stop-color="#6c5fd6" stop-opacity="0"/></radialGradient>
        <linearGradient id="bs-root" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ead0"/><stop offset=".4" stop-color="#d8cdf0"/><stop offset="1" stop-color="#a59bdc"/></linearGradient>
        <radialGradient id="bs-flesh" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#3a2b86"/><stop offset="1" stop-color="#150e3e"/></radialGradient>
        <radialGradient id="bs-cb" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#c9b2e6"/><stop offset="1" stop-color="#3a2b86"/></radialGradient>
        <radialGradient id="bs-shade" cx="34%" cy="24%" r="85%"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#0b0624" stop-opacity=".25"/><stop offset="1" stop-color="#0b0624" stop-opacity=".6"/></radialGradient>
        <clipPath id="bs-clip"><path d="${OUTLINE}"/></clipPath>
        <mask id="bs-spread"><circle class="bs-spread" cx="0" cy="-125" r="${calm ? 420 : 0}" fill="#fff"/></mask>
      </defs>
      <g mask="url(#bs-side)" class="bs-soil">
        <rect x="-720" y="${GY}" width="2880" height="${900 - GY}" fill="url(#bs-soil)"/>
        <rect x="-720" y="${GY}" width="2880" height="${900 - GY}" fill="#fff" filter="url(#bs-grain)" opacity=".5"/>
        <path d="M-720 ${GY + 66} Q 720 ${GY + 56} 2160 ${GY + 78}" stroke="#2a2152" stroke-width="1.2" fill="none" opacity=".6"/>
        <path d="M-720 ${GY + 186} Q 720 ${GY + 174} 2160 ${GY + 198}" stroke="#221a45" stroke-width="1.2" fill="none" opacity=".5"/>
        <line x1="-720" y1="${GY}" x2="2160" y2="${GY}" stroke="#c3bcf5" stroke-opacity=".35" stroke-width="1.4"/>
        <rect x="-720" y="${GY - 2}" width="2880" height="5" fill="#c3bcf5" opacity=".12" filter="url(#bs-glow)"/>
      </g>
      <ellipse class="bs-brainglow" cx="${BX}" cy="${BY}" rx="210" ry="150" fill="url(#bs-brainglow)" opacity="${calm ? 1 : 0}"/>
      <g transform="translate(${BX} ${BY}) scale(${BS})" mask="url(#bs-spread)">
        <g clip-path="url(#bs-clip)">
          <path d="${OUTLINE}" fill="url(#bs-flesh)"/>
          <g class="bs-folds"></g>
          <ellipse cx="${CEREBELLUM.cx}" cy="${CEREBELLUM.cy}" rx="${CEREBELLUM.rx}" ry="${CEREBELLUM.ry}" fill="url(#bs-cb)"/>
          <g class="bs-folia"></g>
          <path d="M-160,46 C-104,22 -40,12 46,-14" stroke="#0e0828" stroke-width="9" fill="none" stroke-linecap="round" filter="url(#bs-soft2)" opacity=".9"/>
          <path d="M4,-126 C-8,-84 10,-44 -6,4" stroke="#0e0828" stroke-width="6" fill="none" stroke-linecap="round" filter="url(#bs-soft2)" opacity=".75"/>
          <path d="${OUTLINE}" fill="url(#bs-shade)"/>
          <path d="${OUTLINE}" fill="none" stroke="#0e0828" stroke-width="34" opacity=".6" filter="url(#bs-soft6)"/>
        </g>
      </g>
      <g class="bs-roots"></g>
      <g class="bs-sparks"></g>
      <ellipse class="bs-ripple" cx="${CX}" cy="${GY}" rx="10" ry="3" fill="none" stroke="#fff2d6" stroke-width="2" opacity="0"/>
    </svg>
    <svg class="bs-layer" style="z-index:2" viewBox="0 0 1440 900" width="1440" height="900" aria-hidden="true">
      <path class="bs-ring" d="${orbitArc(Math.PI, Math.PI * 2)}" fill="none" stroke="#c3bcf5" stroke-opacity=".18" stroke-width="1.2" opacity="${calm ? 1 : 0}"/>
    </svg>
    <canvas class="bs-rose" width="${ROSE_W}" height="${ROSE_H}" aria-hidden="true"
      style="left:${CX - ROSE_W / 2}px;top:${STEM_TOP - ROSE_BASE}px;width:${ROSE_W}px;height:${ROSE_H}px;transform-origin:${ROSE_W / 2}px ${ROSE_BASE}px;opacity:${calm ? 1 : 0}"></canvas>
    <svg class="bs-layer" style="z-index:6" viewBox="0 0 1440 900" width="1440" height="900" aria-hidden="true">
      <defs>
        <linearGradient id="bs-stem" gradientUnits="userSpaceOnUse" x1="${CX - 9}" y1="0" x2="${CX + 9}" y2="0"><stop offset="0" stop-color="#0d2219"/><stop offset=".35" stop-color="#3f7a60"/><stop offset=".5" stop-color="#7fb89b"/><stop offset=".7" stop-color="#2b5a45"/><stop offset="1" stop-color="#0b1c15"/></linearGradient>
        <linearGradient id="bs-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c9c80"/><stop offset=".55" stop-color="#245041"/><stop offset="1" stop-color="#0e261e"/></linearGradient>
        <clipPath id="bs-grow"><rect class="bs-grow" x="${CX - 200}" y="${STEM_TOP - 40}" width="400" height="${SEED_REST - STEM_TOP + 46}"/></clipPath>
      </defs>
      <g class="bs-plant" clip-path="url(#bs-grow)"></g>
    </svg>
    <svg class="bs-layer" style="z-index:7" viewBox="0 0 1440 900" width="1440" height="900" aria-hidden="true">
      <path class="bs-ring" d="${orbitArc(0, Math.PI)}" fill="none" stroke="#c3bcf5" stroke-opacity=".42" stroke-width="1.4" opacity="${calm ? 1 : 0}"/>
    </svg>
    <div class="bs-orbiters"></div>
    <div class="bs-seed" style="left:${CX}px;top:${SEED_REST}px"></div>`;

  const q = (sel) => stage.querySelector(sel);

  // ---- Stars, only in the sky ----
  const stars = q('.bs-stars');
  for (let i = 0; i < 140; i += 1) {
    const s = document.createElement('span');
    const size = [1, 1, 1.5, 2][Math.floor(rnd() * 4)];
    Object.assign(s.style, { left: `${rnd() * 2880 - 720}px`, top: `${rnd() * (GY - 20)}px`, width: `${size}px`, height: `${size}px`, animationDelay: `${(rnd() * 4).toFixed(1)}s` });
    stars.appendChild(s);
  }

  // ---- Stones in the soil ----
  const soil = q('.bs-soil');
  for (let i = 0; i < 26; i += 1) {
    const x = 700 + rnd() * 1100;
    const y = GY + 20 + rnd() * 400;
    if (Math.hypot(x - BX, (y - BY) * 1.4) < 210) continue;
    svgEl('ellipse', { cx: x, cy: y, rx: 3 + rnd() * 7, ry: 2 + rnd() * 4, fill: ['#241c48', '#2d2458', '#1d1638'][i % 3], transform: `rotate(${(rnd() * 60 - 30).toFixed(0)} ${x} ${y})` }, soil);
  }

  // ---- The brain's surface: rounded ridges, lit from the top left ----
  const ridges = ridgeLines();
  const folds = q('.bs-folds');
  [['#1b1250', 30, 1, ''], ['#4f3b9c', 22, 1, ''], ['#8f76d2', 16, 1, 'url(#bs-soft1)'], ['#c9b5ec', 8, 0.85, 'url(#bs-soft2)'], ['#f4ecff', 3, 0.7, 'url(#bs-soft1)']].forEach(([colour, w, op, filter], i) => {
    const attrs = { d: ridges, stroke: colour, 'stroke-width': w, 'stroke-opacity': op, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    if (i >= 2) attrs.transform = `translate(${-(i - 1) * 1.1} ${-(i - 1) * 1.5})`;
    if (filter) attrs.filter = filter;
    svgEl('path', attrs, folds);
  });
  const folia = q('.bs-folia');
  for (let k = -4; k <= 4; k += 1) {
    const y = CEREBELLUM.cy + k * 5;
    const w = CEREBELLUM.rx * Math.sqrt(Math.max(0, 1 - ((k * 5) / CEREBELLUM.ry) ** 2));
    const d = `M${CEREBELLUM.cx - w} ${y + 2} Q${CEREBELLUM.cx} ${y - 3} ${CEREBELLUM.cx + w} ${y + 2}`;
    svgEl('path', { d, stroke: '#1b1250', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, folia);
    svgEl('path', { d, stroke: '#7d66c6', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, folia);
    svgEl('path', { d, transform: 'translate(-.5 -1)', stroke: '#d8c8f2', 'stroke-opacity': 0.8, 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' }, folia);
  }
  // the surface spreads out from the top as the roots wrap round
  const spread = q('.bs-spread');
  if (!calm) {
    spread.setAttribute('r', 0);
    anims.push(spread.animate([{ r: '0px' }, { r: '420px' }], { duration: 2400, delay: AT.brain * 1000, fill: 'forwards', easing: 'cubic-bezier(.4,0,.3,1)' }));
  }
  play(q('.bs-brainglow'), [{ opacity: 0 }, { opacity: 1 }], AT.glow, 1.2);

  // ---- The roots ----
  const roots = q('.bs-roots');
  const rootPaths = [];
  const root = (d, width, start, dur, op = 1) => {
    const g = svgEl('g', { transform: `translate(${BX} ${BY}) scale(${BS})` }, roots);
    const w = width / BS;
    const glow = svgEl('path', { d, stroke: '#b3a9f6', 'stroke-width': w * 2.2, fill: 'none', 'stroke-linecap': 'round', filter: 'url(#bs-glow)', opacity: 0.22 * op }, g);
    const core = svgEl('path', { d, stroke: 'url(#bs-root)', 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', opacity: op }, g);
    const len = core.getTotalLength();
    for (const p of [glow, core]) {
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = calm ? 0 : len;
      play(p, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], start, dur, 'cubic-bezier(.45,.1,.3,1)');
    }
    rootPaths.push({ path: core, len });
    return core;
  };
  root(`M0,${(SEED_REST - BY) / BS} C -4,${(SEED_REST - BY) / BS + 14} 4,-140 0,-125`, 3.4, AT.firstRoot, 0.4);
  const halves = [root(LEFT, 2.2, AT.outline, 1.6), root(RIGHT, 2.2, AT.outline, 1.6)];
  // twisting side strands and fine root hairs, so the outline reads as grown, not drawn
  halves.forEach((half, h) => {
    const L = half.getTotalLength();
    const pts = [];
    for (let d = 0; d <= L; d += 22) {
      const p = half.getPointAtLength(d);
      pts.push([p.x, p.y]);
    }
    root(wavy(pts.map(([x, y]) => [x * 0.985, y * 0.985 + 1]), 3.2, 9), 1.1, AT.outline + 0.15 + h * 0.05, 1.6, 0.55);
    root(wavy(pts.map(([x, y]) => [x * 1.012, y * 1.01]), 2.6, 12), 0.9, AT.outline + 0.3 + h * 0.05, 1.6, 0.45);
    pts.forEach(([x, y], i) => {
      if (i < 2 || i % 2 || rnd() < 0.25) return;
      const n = Math.hypot(x, y) || 1;
      const len = 8 + rnd() * 20;
      const bend = (rnd() - 0.5) * 10;
      const ex = x + (x / n) * len + bend;
      const ey = y + (y / n) * len * 0.8;
      root(`M${x.toFixed(1)},${y.toFixed(1)} Q${((x + ex) / 2 - bend).toFixed(1)},${((y + ey) / 2).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`, 0.8, AT.outline + 0.8 + i * 0.03, 0.5, 0.5);
    });
  });
  root(BRAINSTEM, 3.2, AT.brainstem, 0.9);
  [[[-190, 22], [-222, 40]], [[-150, -100], [-176, -128]], [[178, -62], [206, -86]], [[186, 46], [220, 60]], [[108, 124], [118, 156]], [[-96, 96], [-108, 130]], [[46, 262], [30, 300]], [[46, 262], [66, 296]], [[48, 190], [70, 206]], [[48, 170], [28, 190]]]
    .forEach(([a, b], i) => root(wavy([a, b], 2, 1), 1, AT.brainstem + 0.6 + i * 0.05, 0.6, 0.6));

  // ---- The seed and the ripple where it lands ----
  play(q('.bs-seed'), [
    { transform: 'translateY(-520px)', opacity: 0, offset: 0 },
    { opacity: 1, offset: 0.1 },
    { transform: `translateY(${GY - SEED_REST}px)`, offset: 0.6, easing: 'ease-in' },
    { transform: `translateY(${GY - SEED_REST - 6}px)`, offset: 0.68 },
    { transform: 'translateY(0)', offset: 1 },
  ], AT.seed, 1.9, 'cubic-bezier(.55,0,.9,.5)');
  play(q('.bs-ripple'), [{ rx: '8px', ry: '2px', opacity: 0.9 }, { rx: '90px', ry: '14px', opacity: 0 }], AT.ripple, 0.9);

  // ---- The stem, thorns and leaves ----
  const plant = q('.bs-plant');
  const sides = [[], []];
  for (let i = 0; i <= 40; i += 1) {
    const t = i / 40;
    const [x, y] = stemAt(t);
    const [xa, ya] = stemAt(Math.max(0, t - 0.01));
    const [xb, yb] = stemAt(Math.min(1, t + 0.01));
    const l = Math.hypot(xb - xa, yb - ya) || 1;
    const nx = -(yb - ya) / l;
    const ny = (xb - xa) / l;
    const w = stemWidth(t);
    sides[0].push([x + nx * w, y + ny * w]);
    sides[1].push([x - nx * w, y - ny * w]);
  }
  const pts = (list) => list.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  svgEl('path', { d: `M${pts(sides[0])} L${pts(sides[1].reverse())} Z`, fill: 'url(#bs-stem)' }, plant);
  [[0.16, 1], [0.3, -1], [0.47, 1], [0.64, -1]].forEach(([t, side]) => {
    const [x, y] = stemAt(t);
    const w = stemWidth(t);
    svgEl('path', { d: `M${x + side * (w - 1)} ${y + 5} Q${x + side * (w + 6)} ${y + 1} ${x + side * (w + 11)} ${y - 7} Q${x + side * (w + 4)} ${y - 2} ${x + side * (w - 1)} ${y - 3} Z`, fill: '#1d3a2e' }, plant);
  });
  [[0.24, -1, AT.leaves], [0.5, 1, AT.leaves + 0.25]].forEach(([t, side, delay]) => {
    const [x, y] = stemAt(t);
    const dir = side < 0 ? 180 : 0;
    const ex = x + side * 34;
    const ey = y - 14;
    plant.insertAdjacentHTML('beforeend', `<g><path d="M${x} ${y} Q${x + side * 18} ${y - 2} ${ex} ${ey}" stroke="#2b5a45" stroke-width="2.4" fill="none" stroke-linecap="round"/>${leaflet(x + side * 14, y - 3, dir + side * -38, 26)}${leaflet(x + side * 22, y - 8, dir + side * 34, 26)}${leaflet(ex, ey, dir + side * -14, 34)}</g>`);
    const leaf = plant.lastElementChild;
    leaf.style.transformOrigin = `${x}px ${y}px`;
    play(leaf, [{ transform: 'scale(0) rotate(-25deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], delay, 0.9, 'cubic-bezier(.3,1.4,.5,1)');
  });
  // the stem grows up out of the seed
  const grow = q('.bs-grow');
  grow.style.transformBox = 'fill-box';
  grow.style.transformOrigin = '50% 100%';
  play(grow, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], AT.shoot, 1.2, 'cubic-bezier(.3,.1,.2,1)');

  // ---- The orbit: back half behind the rose, front half in front ----
  stage.querySelectorAll('.bs-ring').forEach((ring) => play(ring, [{ opacity: 0 }, { opacity: 1 }], AT.orbit, 1.2));
  const orbiters = q('.bs-orbiters');
  const movers = [];
  IDEAS.forEach(([text, colour], i) => {
    const wrap = document.createElement('div');
    wrap.className = 'bs-orbiter';
    wrap.innerHTML = `<div class="bs-chip"><i style="background:${colour};box-shadow:0 0 8px ${colour}"></i>${text}</div>`;
    orbiters.appendChild(wrap);
    if (calm) wrap.firstChild.style.opacity = 1;
    else play(wrap.firstChild, [{ opacity: 0 }, { opacity: 1 }], AT.chips + i * 0.15, 0.6);
    movers.push({ wrap, share: i / IDEAS.length, chip: true });
  });
  for (let i = 0; i < 12; i += 1) {
    const wrap = document.createElement('div');
    wrap.className = 'bs-orbiter';
    wrap.innerHTML = '<span class="bs-moon"></span>';
    orbiters.appendChild(wrap);
    if (!calm) play(wrap.firstChild, [{ opacity: 0 }, { opacity: 1 }], AT.orbit + 0.4, 1);
    movers.push({ wrap, share: (i + 0.5) / 12, chip: false });
  }
  // a bright comet draws the ring once, as the orbit appears
  const comet = document.createElement('div');
  comet.className = 'bs-orbiter';
  comet.innerHTML = '<span class="bs-comet"></span>';
  orbiters.appendChild(comet);
  const placeOnOrbit = (wrap, a, chip) => {
    const [x, y] = orbitAt(a);
    const depth = (Math.sin(a) + 1) / 2; // 0 far, 1 near
    const k = chip ? 0.74 + 0.32 * depth : 0.6 + 0.6 * depth;
    wrap.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${k.toFixed(3)})`;
    wrap.style.zIndex = (Math.sin(a) > 0 ? 8 : 3) - (chip ? 0 : 1);
    wrap.style.opacity = (0.45 + 0.55 * depth).toFixed(2);
  };

  // ---- Sparks of thought running along the roots ----
  const sparkLayer = q('.bs-sparks');
  const sparks = Array.from({ length: 14 }, () => ({
    dot: svgEl('circle', { r: 2.6, fill: '#fff6dc', opacity: 0 }, sparkLayer),
    halo: svgEl('circle', { r: 7, fill: '#d9d0ff', opacity: 0, filter: 'url(#bs-glow)' }, sparkLayer),
    on: null,
    t: 0,
    speed: 0,
  }));

  // ---- The rose ----
  const canvas = q('.bs-rose');
  if (!calm) {
    anims.push(canvas.animate([{ opacity: 0, transform: 'scale(.15)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: AT.rose * 1000, fill: 'both', easing: 'cubic-bezier(.3,1.3,.5,1)' }));
  }
  loadRose().then(async ({ createRoseScene }) => {
    const made = await createRoseScene(canvas, {
      width: ROSE_W,
      height: ROSE_H,
      // a rose model file brings its own stem, so hide the drawn one
      onModel: () => {
        plant.style.display = 'none';
      },
    });
    if (stopped) made.dispose();
    else rose = made;
  });

  // ---- Every frame ----
  let frame = 0;
  let lastBloom = -1;
  const tick = (now) => {
    if (stopped) return;
    const secs = calm ? 1000 : (now - t0) / 1000;
    if (visible) {
      for (const m of movers) placeOnOrbit(m.wrap, (m.share + secs / LAP) * Math.PI * 2, m.chip);
      // the comet's one lap
      const c = calm ? 1 : (secs - AT.orbit + 0.3) / 1.6;
      comet.style.display = c > 0 && c < 1 ? 'block' : 'none';
      if (c > 0 && c < 1) placeOnOrbit(comet, Math.PI / 2 + c * Math.PI * 2, false);
      if (!calm && secs > AT.sparks) {
        for (const s of sparks) {
          if (!s.on) {
            if (Math.random() < 0.03) {
              s.on = rootPaths[1 + Math.floor(Math.random() * (rootPaths.length - 1))];
              s.t = 1;
              s.speed = 0.35 + Math.random() * 0.4;
            }
            continue;
          }
          s.t -= s.speed * 0.032 * (300 / s.on.len);
          if (s.t <= 0) {
            s.on = null;
            s.dot.setAttribute('opacity', 0);
            s.halo.setAttribute('opacity', 0);
            continue;
          }
          const p = s.on.path.getPointAtLength(s.t * s.on.len);
          const fade = Math.min(1, s.t * 4, (1 - s.t) * 4);
          for (const e of [s.dot, s.halo]) {
            e.setAttribute('cx', (BX + p.x * BS).toFixed(1));
            e.setAttribute('cy', (BY + p.y * BS).toFixed(1));
          }
          s.dot.setAttribute('opacity', fade.toFixed(2));
          s.halo.setAttribute('opacity', (fade * 0.7).toFixed(2));
        }
      }
      if (rose) {
        const bloom = calm ? 1 : Math.min(1, Math.max(0, (secs - AT.bloom) / AT.bloomFor));
        if (bloom !== lastBloom) {
          rose.setBloom(bloom);
          lastBloom = bloom;
        }
        rose.group.rotation.y = 0.4 + (calm ? 0 : Math.sin(secs * 0.35) * 0.35);
        rose.render();
        if (calm) return; // one still picture is enough
      }
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  // stop drawing while the hero is scrolled out of view
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(stage);

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    io.disconnect();
    anims.forEach((a) => a.cancel());
    rose?.dispose();
    stage.innerHTML = '';
  };
}