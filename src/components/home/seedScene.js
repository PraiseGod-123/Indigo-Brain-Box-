// ---- Layout of the stage ----
const CX = 1030; // flower x
const G = 700; // ground y
const TOP = 616; // top of the soil hill
const HY = 360; // centre of the flower head
const RX = 340; // orbit width (radius)
const RY = 92; // orbit height (radius)
const PHI = -9; // orbit tilt, in degrees
const LAP = 60; // seconds for one lap of the orbit
const PACE = 1.35; // stretches the opening; bigger is slower

const t = (s) => (s * PACE).toFixed(2); // scale a time in seconds

// A seeded random number generator, so the scene looks the same on every visit.
function makeRandom(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let r = Math.imul(a ^ (a >>> 15), 1 | a);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = makeRandom(31);
const between = (lo, hi) => lo + (hi - lo) * rand();
const pick = (list) => list[Math.floor(rand() * list.length)];

// ---- The orbit ----
function orbitPoint(deg) {
  const a = (deg * Math.PI) / 180;
  const p = (PHI * Math.PI) / 180;
  return [
    CX + RX * Math.cos(a) * Math.cos(p) - RY * Math.sin(a) * Math.sin(p),
    HY + RX * Math.cos(a) * Math.sin(p) + RY * Math.sin(a) * Math.cos(p),
  ];
}
const f = (n) => n.toFixed(1);
const [bx, by] = orbitPoint(90);
const [tx, ty] = orbitPoint(-90);
const [rx2, ry2] = orbitPoint(0);
const [lx, ly] = orbitPoint(180);
const ORBIT = `M ${f(bx)} ${f(by)} A ${RX} ${RY} ${PHI} 1 0 ${f(tx)} ${f(ty)} A ${RX} ${RY} ${PHI} 1 0 ${f(bx)} ${f(by)}`;
const BACK_ARC = `M ${f(lx)} ${f(ly)} A ${RX} ${RY} ${PHI} 0 1 ${f(rx2)} ${f(ry2)}`;
const FRONT_ARC = `M ${f(rx2)} ${f(ry2)} A ${RX} ${RY} ${PHI} 0 1 ${f(lx)} ${f(ly)}`;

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

// ---- Stars ----
const STARS = Array.from({ length: 70 }, () => ({
  left: `${(rand() * 100).toFixed(1)}%`,
  top: `${(rand() * 80).toFixed(1)}%`,
  size: pick([1, 1, 1.5, 2]),
  anim: `sh-tw ${between(2, 6).toFixed(1)}s ease-in-out ${between(0, 5).toFixed(1)}s infinite`,
}));

// ---- The soil hill, cut into chunks that fall apart from the centre outwards ----
const H = G - TOP;
const yTop = (x) => G - H * Math.pow(1 - Math.min(1, Math.abs(x - CX) / 172) ** 2, 0.85);
const yMid = (x) => yTop(x) + 0.47 * (G - yTop(x));
function boundary(x) {
  const yt = yTop(x);
  const ym = yMid(x);
  return [[x, yt], [x + between(-6, 6), (yt + ym) / 2], [x + between(-3, 3), ym], [x + between(-6, 6), (ym + G) / 2], [x, G]];
}
const CRACK = [[CX, TOP], [CX - 7, TOP + 18], [CX + 6, yMid(CX)], [CX - 5, TOP + 62], [CX, G]];
const OFFSETS = [0, 44, 90, 134, 172];
const FALL_TOP = [[30, 12, 12], [40, 20, 17], [48, 24, 22], [30, 12, 13]]; // [sideways, down, tilt]
const FALL_LOW = [[16, 2, 5], [12, 2, 4], [9, 1, 3], [6, 0, 2]];
const SOIL_COLOURS = ['#5e4634', '#6f5643', '#4a372a', '#7a6553'];

function buildChunks() {
  const chunks = [];
  for (const side of [-1, 1]) {
    const bounds = [CRACK, ...OFFSETS.slice(1, 4).map((d) => boundary(CX + side * d)), Array(5).fill([CX + side * 172, G])];
    const mids = [0, 1, 2, 3].map((j) => {
      const x0 = bounds[j][2][0];
      const x1 = bounds[j + 1][2][0];
      const pts = [bounds[j][2]];
      for (let k = 1; k < 3; k++) {
        const xx = x0 + ((x1 - x0) * k) / 3;
        pts.push([xx, yMid(xx) + between(-4, 4)]);
      }
      pts.push(bounds[j + 1][2]);
      return pts;
    });
    for (let j = 0; j < 4; j++) {
      const x0 = bounds[j][0][0];
      const x1 = bounds[j + 1][0][0];
      const topEdge = Array.from({ length: 7 }, (_, k) => {
        const xx = x0 + ((x1 - x0) * k) / 6;
        return [xx, yTop(xx)];
      });
      const upper = [...topEdge, bounds[j + 1][1], bounds[j + 1][2], ...[...mids[j]].reverse(), bounds[j][1]];
      const lower = [...mids[j], bounds[j + 1][3], bounds[j + 1][4], bounds[j][4], bounds[j][3]];
      for (const [poly, fall, layer] of [[upper, FALL_TOP[j], 'up'], [lower, FALL_LOW[j], 'low']]) {
        const pivot = layer === 'up' ? bounds[j + 1][2] : bounds[j + 1][4];
        const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length;
        const cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
        const pebbles = Array.from({ length: layer === 'up' ? 2 : 3 }, () => ({
          x: cx + between(-12, 12),
          y: cy + between(-6, 6),
          rx: between(2.5, 5.5),
          ry: between(2, 3.6),
          rot: Math.round(between(-40, 40)),
          fill: pick(SOIL_COLOURS),
        }));
        chunks.push({
          d: 'M' + poly.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z',
          pivot: `${Math.round(pivot[0])}px ${Math.round(pivot[1])}px`,
          move: `translate(${side * fall[0]}px, ${fall[1]}px) rotate(${side * fall[2]}deg)`,
          delay: 1.95 + j * 0.2 + (layer === 'low' ? 0.12 : 0),
          pebbles,
        });
      }
    }
  }
  return chunks;
}
const CHUNKS = buildChunks();

const CRUMBS = Array.from({ length: 26 }, () => ({
  x: CX + between(-10, 10),
  y: TOP + between(6, 30),
  r: pick([1.5, 2, 2.5, 3]),
  fill: pick(['#6f5643', '#5e4634', '#8a7058']),
  anim: `sh-crumb${Math.floor(rand() * 4)} ${t(between(0.9, 1.3))}s cubic-bezier(.2,.6,.4,1) ${t(1.85 + between(0, 0.2))}s both`,
}));

const DUST = [[-60, 70], [60, 70], [-120, 55], [120, 55], [0, 90]];

// ---- The flower head ----
function Petal({ angle, off, rx, ry, fill, delay, veins }) {
  return (
    <g transform={`rotate(${angle} 200 200)`}>
      <g style={{ transformOrigin: '200px 200px', animation: `sh-bloom ${t(0.9)}s cubic-bezier(.25,1.5,.5,1) ${t(delay)}s both` }}>
        <ellipse cx="200" cy={200 - off} rx={rx} ry={ry} fill={fill} filter="url(#sh-soft)" />
        {veins && (
          <>
            <path d={`M200 ${200 - off + ry - 8} Q 196 ${200 - off} 200 ${200 - off - ry + 14}`} stroke="#fff" strokeOpacity="0.35" strokeWidth="1.3" fill="none" />
            <path d={`M200 ${200 - off + ry - 20} Q ${200 - rx * 0.5} ${200 - off} ${200 - rx * 0.35} ${200 - off - ry + 28}`} stroke="#fff" strokeOpacity="0.18" fill="none" />
            <path d={`M200 ${200 - off + ry - 20} Q ${200 + rx * 0.5} ${200 - off} ${200 + rx * 0.35} ${200 - off - ry + 28}`} stroke="#fff" strokeOpacity="0.18" fill="none" />
          </>
        )}
      </g>
    </g>
  );
}

function FlowerHead() {
  return (
    <div className="sh-head" style={{ left: CX - 200, top: HY - 200, animation: `sh-head3d 9s ease-in-out ${t(4.5)}s infinite` }}>
      <svg viewBox="0 0 400 400" width="400" height="400" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="sh-pf" cx="35%" cy="25%" r="85%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#d9d4fb" />
            <stop offset="75%" stopColor="#9d92ef" />
            <stop offset="100%" stopColor="#5a4bc4" />
          </radialGradient>
          <radialGradient id="sh-pb" cx="40%" cy="30%" r="85%">
            <stop offset="0%" stopColor="#b9b0f5" />
            <stop offset="60%" stopColor="#6c5fd6" />
            <stop offset="100%" stopColor="#2f2580" />
          </radialGradient>
          <radialGradient id="sh-pc" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="45%" stopColor="#f1e2b8" />
            <stop offset="100%" stopColor="#b48bd6" />
          </radialGradient>
          <filter id="sh-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0a0820" floodOpacity="0.55" />
          </filter>
        </defs>
        {[0, 1, 2, 3, 4].map((k) => (
          <Petal key={`b${k}`} angle={36 + 72 * k} off={72} rx={44} ry={78} fill="url(#sh-pb)" delay={3.25 + k * 0.07} />
        ))}
        {[0, 1, 2, 3, 4].map((k) => (
          <Petal key={`f${k}`} angle={72 * k} off={66} rx={52} ry={80} fill="url(#sh-pf)" delay={3.5 + k * 0.08} veins />
        ))}
        <g style={{ transformOrigin: '200px 200px', animation: `sh-bloom ${t(0.8)}s cubic-bezier(.25,1.6,.5,1) ${t(3.95)}s both` }}>
          <circle cx="200" cy="200" r="36" fill="url(#sh-pc)" filter="url(#sh-soft)" />
          {Array.from({ length: 14 }, (_, k) => (
            <circle key={k} cx={200 + 22 * Math.cos((2 * Math.PI * k) / 14)} cy={200 + 22 * Math.sin((2 * Math.PI * k) / 14)} r="2.6" fill="#fff7e6" fillOpacity="0.9" />
          ))}
          <circle cx="190" cy="190" r="9" fill="#fff" fillOpacity="0.55" />
        </g>
      </svg>
    </div>
  );
}

// ---- Ground, soil, stem and leaves ----
function Ground() {
  const crackLine = 'M' + CRACK.slice(0, -1).map(([x, y]) => `${x} ${y.toFixed(0)}`).join(' L') + ` L ${CX} ${G - 8}`;
  const leaves = [[CX - 2, TOP - 60, 2.75, -1], [CX + 2, TOP - 112, 2.95, 1]];
  return (
    <svg className="sh-layer" viewBox="0 0 1440 900" width="1440" height="900" style={{ zIndex: 2 }}>
      <defs>
        <radialGradient id="sh-soil" gradientUnits="userSpaceOnUse" cx={CX} cy={TOP} r="190">
          <stop offset="0%" stopColor="#6b4a33" />
          <stop offset="35%" stopColor="#4a3222" />
          <stop offset="75%" stopColor="#2a1c13" />
          <stop offset="100%" stopColor="#140d09" />
        </radialGradient>
        <linearGradient id="sh-rim" gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={G}>
          <stop offset="0%" stopColor="#c3bcf5" stopOpacity="0.45" />
          <stop offset="35%" stopColor="#c3bcf5" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sh-seam" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2d6" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#f0c98a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#c3bcf5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sh-spread" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#3a281b" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#22170f" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#22170f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sh-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9f5e4" />
          <stop offset="100%" stopColor="#3f9c80" />
        </linearGradient>
        <linearGradient id="sh-stem" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5bb396" />
          <stop offset="50%" stopColor="#d9fbee" />
          <stop offset="100%" stopColor="#3f9c80" />
        </linearGradient>
        <filter id="sh-rough" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="sh-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="9" result="t" />
          <feColorMatrix in="t" type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.47  0 0 0 0 0.36  0 0 0 0.9 -0.5" result="c" />
          <feComposite in="c" in2="SourceGraphic" operator="in" result="d" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="d" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx={CX} cy={G + 6} rx="260" ry="26" fill="url(#sh-spread)" filter="url(#sh-rough)" style={{ animation: `sh-fade ${t(0.6)}s ease-out ${t(1)}s both` }} />
      <line x1={CX - 560} y1={G + 8} x2={CX + 560} y2={G + 8} stroke="#c3bcf5" strokeOpacity="0.14" pathLength="1" strokeDasharray="1" strokeDashoffset="0" style={{ animation: `sh-draw ${t(1.2)}s ease-out ${t(0.9)}s both` }} />
      <ellipse cx={CX} cy={TOP + 34} rx="150" ry="84" fill="url(#sh-seam)" style={{ animation: `sh-fade ${t(1.2)}s ease-out ${t(1.85)}s both` }} />

      {/* the hill rises, then each chunk tips and slides away */}
      <g style={{ transformOrigin: `${CX}px ${G}px`, animation: `sh-mound ${t(0.75)}s cubic-bezier(.2,1.35,.4,1) ${t(0.95)}s both` }}>
        <g filter="url(#sh-rough)">
          {CHUNKS.map((c, i) => (
            <g key={i} style={{ transformOrigin: c.pivot, transform: c.move, animation: `sh-split ${t(1.1)}s cubic-bezier(.45,.05,.55,1.25) ${t(c.delay)}s both` }}>
              <path d={c.d} fill="url(#sh-soil)" filter="url(#sh-grain)" />
              <path d={c.d} fill="url(#sh-rim)" />
              {c.pebbles.map((p, k) => (
                <g key={k}>
                  <ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={p.fill} transform={`rotate(${p.rot} ${p.x} ${p.y})`} />
                  <ellipse cx={p.x - p.rx * 0.3} cy={p.y - p.ry * 0.4} rx={p.rx * 0.45} ry={p.ry * 0.35} fill="#b49a82" fillOpacity="0.35" />
                </g>
              ))}
            </g>
          ))}
        </g>
      </g>

      {DUST.map(([dx, size], i) => (
        <ellipse key={i} cx={CX + dx} cy={G - 14} rx={size} ry={size * 0.35} fill="#6f5643" opacity="0" style={{ transformBox: 'fill-box', transformOrigin: 'center', filter: 'blur(10px)', animation: `sh-dust ${t(1.6)}s ease-out ${t(2.05 + i * 0.12)}s both` }} />
      ))}

      <path d={crackLine} stroke="#ffe7b8" strokeWidth="2.2" fill="none" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="0" opacity="0" style={{ animation: `sh-crackln ${t(1.3)}s ease-out ${t(1.6)}s both` }} />

      {CRUMBS.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={c.fill} opacity="0" style={{ animation: c.anim }} />
      ))}

      <path d={`M${CX} ${TOP + 12} C ${CX - 8} ${TOP - 80}, ${CX + 10} ${HY + 150}, ${CX} ${HY + 40}`} stroke="url(#sh-stem)" strokeWidth="7" strokeLinecap="round" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset="0" style={{ animation: `sh-draw ${t(1.1)}s cubic-bezier(.4,0,.2,1) ${t(2.1)}s both` }} />
      {leaves.map(([sx, y, delay, s]) => {
        const grow = { transformOrigin: `${CX}px ${y}px`, animation: `sh-unfurl ${t(0.8)}s cubic-bezier(.3,1.5,.5,1) ${t(delay)}s both` };
        return (
          <g key={y} style={grow}>
            <path d={`M${sx} ${y} C ${sx + s * 40} ${y - 6}, ${sx + s * 90} ${y - 30}, ${sx + s * 112} ${y - 62} C ${sx + s * 70} ${y - 66}, ${sx + s * 24} ${y - 40}, ${sx} ${y} Z`} fill="url(#sh-leaf)" fillOpacity="0.92" />
            <path d={`M${sx} ${y} C ${sx + s * 40} ${y - 12}, ${sx + s * 80} ${y - 34}, ${sx + s * 108} ${y - 60}`} stroke="#e9fff7" strokeOpacity="0.5" strokeWidth="1.2" fill="none" />
          </g>
        );
      })}
    </svg>
  );
}

function OrbitLine({ d, z, opacity }) {
  return (
    <svg className="sh-layer" viewBox="0 0 1440 900" width="1440" height="900" style={{ zIndex: z }}>
      <path d={d} fill="none" stroke="#c3bcf5" strokeOpacity={opacity} strokeWidth="1.2" style={{ animation: `sh-fade ${t(1)}s ease-out ${t(4.6)}s both` }} />
    </svg>
  );
}

// Something that travels along the orbit: an idea chip or a small light.
const onOrbit = (share, extra) => ({
  offsetPath: `path('${ORBIT}')`,
  offsetRotate: '0deg',
  offsetDistance: `${(share * 100).toFixed(1)}%`,
  animation: `sh-orb ${LAP}s linear ${(-LAP * share).toFixed(2)}s infinite${extra ? `, ${extra}` : ''}`,
});

export default function SeedScene() {
  return (
    <>
      {STARS.map((s, i) => (
        <span key={i} className="sh-star" style={{ left: s.left, top: s.top, width: s.size, height: s.size, animation: s.anim }} />
      ))}
      <div className="sh-halo" style={{ left: CX - 280, top: HY - 280, animation: `sh-fade ${t(1.5)}s ease-out ${t(3.3)}s both, sh-glow 6s ease-in-out ${t(5)}s infinite` }} />
      <OrbitLine d={BACK_ARC} z={1} opacity={0.2} />
      <Ground />
      <span className="sh-seed" style={{ left: CX - 8, top: TOP - 8, animation: `sh-dropdot ${t(1.15)}s cubic-bezier(.55,0,.9,.5) ${t(0.1)}s both` }} />
      <span className="sh-ripple" style={{ left: CX - 40, top: TOP - 40, animation: `sh-flash ${t(0.8)}s ease-out ${t(0.9)}s both` }} />
      <FlowerHead />
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="sh-moon" style={onOrbit((i + 0.5) / 10, `sh-fade ${t(1)}s ease-out ${t(4.8)}s both`)} />
      ))}
      {IDEAS.map(([text, colour], i) => (
        <div key={text} className="sh-orbiter" style={onOrbit(i / IDEAS.length)}>
          <div className="sh-chip" style={{ animation: `sh-fade ${t(0.6)}s ease-out ${t(5.2 + i * 0.15)}s both` }}>
            <span style={{ background: colour, boxShadow: `0 0 8px ${colour}` }} />
            {text}
          </div>
        </div>
      ))}
      <span className="sh-comet" style={{ offsetPath: `path('${ORBIT}')`, offsetRotate: '0deg', animation: `sh-cometrun ${t(1.5)}s cubic-bezier(.45,0,.55,1) ${t(4.25)}s both` }} />
      <OrbitLine d={FRONT_ARC} z={5} opacity={0.32} />
    </>
  );
}