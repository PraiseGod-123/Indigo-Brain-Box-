import SvgArt from './SvgArt';

const DEFS = `
<radialGradient id="body" cx="36%" cy="28%" r="78%"><stop offset="0" stop-color="#f4f2ff"/><stop offset=".3" stop-color="#c3bcf5"/><stop offset=".7" stop-color="#7b6ee6"/><stop offset="1" stop-color="#3d3199"/></radialGradient>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset=".55" stop-color="#9fe1cb" stop-opacity="0"/><stop offset="1" stop-color="#9fe1cb" stop-opacity=".35"/></linearGradient>
<radialGradient id="limb" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#d9d4fb"/><stop offset="1" stop-color="#5a4bc4"/></radialGradient>
<linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6f8ea"/><stop offset=".5" stop-color="#7fcfb0"/><stop offset="1" stop-color="#2f8a6e"/></linearGradient>
<radialGradient id="eye" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#4a3f73"/><stop offset="1" stop-color="#140f2a"/></radialGradient>
<radialGradient id="cream" cx="36%" cy="28%" r="78%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".4" stop-color="#f8ecce"/><stop offset="1" stop-color="#c79f63"/></radialGradient>
<radialGradient id="shadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1c1645" stop-opacity=".38"/><stop offset="1" stop-color="#1c1645" stop-opacity="0"/></radialGradient>
<filter id="blur4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="drop" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1c1645" flood-opacity=".28"/></filter>
<linearGradient id="ind" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#b3aafa"/><stop offset=".55" stop-color="#7b6ee6"/><stop offset="1" stop-color="#4536b0"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#7b6ee6"/><stop offset="1" stop-color="#2f2580"/></linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2ddfb"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeec9"/><stop offset="1" stop-color="#d9ab5e"/></linearGradient>
<linearGradient id="mint" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#c9f5e4"/><stop offset="1" stop-color="#3f9c80"/></linearGradient>
<radialGradient id="globe" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#c9c2fb"/><stop offset=".6" stop-color="#6c5fd6"/><stop offset="1" stop-color="#2f2580"/></radialGradient>`;

const BODY = 'M0 -44 C 34 -44 43 -8 41 14 C 39 37 22 45 0 45 C -22 45 -39 37 -41 14 C -43 -8 -34 -44 0 -44 Z';

// A short, rounded arm or leg from (x1, y1) towards (x2, y2).
function limb(x1, y1, tx, ty, width = 9) {
  const x2 = (x1 + (tx - x1) * 0.62).toFixed(1);
  const y2 = (y1 + (ty - y1) * 0.62).toFixed(1);
  const w = width + 3;
  return (
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#2f2580" stroke-width="${w + 2}" stroke-linecap="round" opacity=".5"/>` +
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="url(#limb)" stroke-width="${w}" stroke-linecap="round"/>` +
    `<circle cx="${(x2 - 1.5).toFixed(1)}" cy="${(y2 - 2).toFixed(1)}" r="${(w * 0.2).toFixed(1)}" fill="#fff" fill-opacity=".5"/>`
  );
}

const ARMS = {
  down: [[-36, 6, -50, 24], [36, 6, 50, 24]],
  up: [[-34, 0, -52, -26], [34, 0, 52, -26]],
  wave: [[-36, 6, -50, 24], [34, 0, 54, -22]],
  hold: [[-34, 10, -22, 26], [34, 10, 22, 26]],
  chin: [[-36, 6, -50, 24], [32, 10, 12, 26]],
  point: [[-36, 6, -50, 24], [34, 4, 60, -4]],
  none: [],
};

function face(mood) {
  let g = '';
  if (mood === 'sleep') {
    g += '<path d="M-19 4 Q -13 9 -7 4" stroke="#2a2340" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M7 4 Q 13 9 19 4" stroke="#2a2340" stroke-width="3" stroke-linecap="round" fill="none"/>';
  } else if (mood === 'joy') {
    g += '<path d="M-19 6 Q -13 -2 -7 6" stroke="#2a2340" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M7 6 Q 13 -2 19 6" stroke="#2a2340" stroke-width="3.2" stroke-linecap="round" fill="none"/>';
  } else {
    const [ox, oy] = { think: [2, -3], look: [4, 0] }[mood] || [0, 0];
    for (const ex of [-13, 13]) {
      g += `<ellipse cx="${ex + ox}" cy="${3 + oy}" rx="5.4" ry="7" fill="url(#eye)"/>`;
      g += `<circle cx="${ex + ox - 1.8}" cy="${oy}" r="2.2" fill="#fff"/><circle cx="${ex + ox + 1.8}" cy="${6 + oy}" r="1" fill="#fff" fill-opacity=".8"/>`;
    }
  }
  g += '<ellipse cx="-24" cy="16" rx="7" ry="4.2" fill="#f49fb6" fill-opacity=".55" filter="url(#blur2)"/><ellipse cx="24" cy="16" rx="7" ry="4.2" fill="#f49fb6" fill-opacity=".55" filter="url(#blur2)"/>';
  const mouths = {
    wow: '<ellipse cx="0" cy="19" rx="4.6" ry="5.6" fill="#3a2440"/><ellipse cx="0" cy="21.5" rx="2.6" ry="2" fill="#e07a92"/>',
    sleep: '<path d="M-3 19 Q 0 21 3 19" stroke="#3a2440" stroke-width="2.4" stroke-linecap="round" fill="none"/>',
    think: '<path d="M-4 20 Q 1 18 5 20" stroke="#3a2440" stroke-width="2.6" stroke-linecap="round" fill="none"/>',
  };
  return g + (mouths[mood] || '<path d="M-7 15 Q 0 24 7 15 Q 0 19 -7 15 Z" fill="#3a2440" stroke="#3a2440" stroke-width="2" stroke-linejoin="round"/><path d="M-3.5 19 Q 0 21.5 3.5 19" stroke="#e07a92" stroke-width="2" stroke-linecap="round" fill="none"/>');
}

const SPROUT =
  '<path d="M0 -42 C -1 -50 1 -56 2 -62" stroke="#3f9c80" stroke-width="3.6" stroke-linecap="round" fill="none"/>' +
  '<path d="M2 -60 C -6 -68 -20 -68 -26 -60 C -18 -54 -6 -54 2 -60 Z" fill="url(#leaf)"/>' +
  '<path d="M2 -60 C 8 -72 22 -76 30 -70 C 24 -60 12 -56 2 -60 Z" fill="url(#leaf)"/>' +
  '<path d="M2 -60 C 10 -66 18 -69 26 -70" stroke="#ecfff7" stroke-opacity=".6" stroke-width="1" fill="none"/>';

// The seed itself, centred on its body and scaled by s.
function buddy(x, y, s = 1, mood = 'happy', arms = 'down', legs = true, tilt = 0) {
  const limbs = ARMS[arms].map((a) => limb(...a)).join('');
  const armsInFront = arms === 'hold' || arms === 'chin';
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  g += '<ellipse cx="0" cy="54" rx="40" ry="7" fill="url(#shadow)"/>';
  if (legs) g += limb(-14, 36, -16, 50, 11) + limb(14, 36, 16, 50, 11);
  g += `<g transform="rotate(${tilt})">`;
  if (!armsInFront) g += limbs;
  g += SPROUT;
  g += `<path d="${BODY}" fill="url(#body)"/><path d="${BODY}" fill="url(#rim)"/>`;
  g += '<ellipse cx="-14" cy="-26" rx="13" ry="8" transform="rotate(-24 -14 -26)" fill="#fff" fill-opacity=".75" filter="url(#blur4)"/>';
  g += '<ellipse cx="-16" cy="-28" rx="5" ry="3" transform="rotate(-24 -16 -28)" fill="#fff" fill-opacity=".9"/>';
  g += face(mood);
  if (armsInFront) g += limbs;
  return `${g}</g></g>`;
}

const disc = (colour) => `<circle cx="100" cy="98" r="74" fill="${colour}"/>`;
const seedlet = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cream)"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.3}" fill="#fff" fill-opacity=".85"/>`;
const spark = (x, y, s = 1, c = '#f3d68a') =>
  `<path d="M${x} ${y - 6 * s} L${x + 1.6 * s} ${y - 1.6 * s} L${x + 6 * s} ${y} L${x + 1.6 * s} ${y + 1.6 * s} L${x} ${y + 6 * s} L${x - 1.6 * s} ${y + 1.6 * s} L${x - 6 * s} ${y} L${x - 1.6 * s} ${y - 1.6 * s} Z" fill="${c}"/>`;
const coin = (cx, cy) =>
  `<path d="M${cx - 26} ${cy} V${cy + 9} A26 8 0 0 0 ${cx + 26} ${cy + 9} V${cy} Z" fill="#b58a42"/><ellipse cx="${cx}" cy="${cy}" rx="26" ry="8" fill="url(#gold)"/><ellipse cx="${cx}" cy="${cy}" rx="19" ry="5.4" fill="none" stroke="#c99a50" stroke-width="1.6"/>`;

const SCENES = {
  hello: () => disc('#e9e6fb') + buddy(100, 104, 1, 'happy', 'wave') + spark(150, 52) + spark(44, 70, 0.7, '#c3bcf5'),

  chat: () =>
    disc('#e3f4ee') +
    '<g filter="url(#drop)"><path d="M120 34 H170 Q182 34 182 46 V68 Q182 80 170 80 H146 L134 92 L136 80 H120 Q108 80 108 68 V46 Q108 34 120 34 Z" fill="url(#ind)"/></g>' +
    '<circle cx="130" cy="57" r="4.5" fill="#fff"/><circle cx="145" cy="57" r="4.5" fill="#fff"/>' + seedlet(160, 57, 5) +
    buddy(86, 116, 0.95, 'look', 'point'),

  think: () =>
    disc('#fbf1da') +
    '<circle cx="150" cy="58" r="20" fill="#fff" filter="url(#drop)"/><circle cx="128" cy="84" r="7" fill="#fff"/><circle cx="118" cy="98" r="4" fill="#fff"/>' +
    seedlet(150, 58, 8) + '<path d="M150 50 C 149 44 151 40 152 36" stroke="#3f9c80" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
    buddy(88, 116, 0.95, 'think', 'chin'),

  ideabox: () =>
    disc('#e9e6fb') + buddy(100, 92, 0.9, 'joy', 'up', false) +
    '<g filter="url(#drop)"><path d="M48 128 H152 V170 Q152 178 144 178 H56 Q48 178 48 170 Z" fill="url(#ind)"/></g>' +
    '<path d="M48 128 L34 112 H72 L82 128 Z" fill="url(#deep)"/><path d="M152 128 L166 112 H128 L118 128 Z" fill="url(#deep)"/>' +
    '<rect x="48" y="128" width="104" height="8" fill="#2f2580" fill-opacity=".35"/>' +
    spark(56, 64) + spark(150, 56, 0.8) + spark(160, 92, 0.6, '#c3bcf5'),

  roadmap: () =>
    disc('#e3f4ee') + buddy(76, 112, 0.9, 'happy', 'point') +
    '<g transform="rotate(-8 140 120)"><g filter="url(#drop)"><path d="M112 92 L136 84 L160 92 L184 84 V150 L160 158 L136 150 L112 158 Z" fill="url(#paper)"/></g>' +
    '<path d="M118 140 C 132 136 128 116 144 114 S 164 100 172 96" stroke="#7b6ee6" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>' +
    '<path d="M172 96 V78" stroke="#4536b0" stroke-width="2.6" stroke-linecap="round"/><path d="M172 78 L186 83 L172 88 Z" fill="url(#mint)"/></g>',

  validate: () =>
    disc('#e9e6fb') + buddy(74, 114, 0.9, 'joy', 'point') +
    '<g filter="url(#drop)"><path d="M146 58 L180 70 V96 Q180 122 146 136 Q112 122 112 96 V70 Z" fill="url(#ind)"/></g>' +
    '<path d="M131 97 L142 108 L162 86" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',

  funding: () =>
    disc('#fbf1da') + coin(146, 166) + coin(146, 154) + coin(146, 142) + coin(146, 130) +
    buddy(74, 114, 0.9, 'wow', 'hold') + seedlet(90, 136, 7) + spark(160, 98) + spark(124, 104, 0.6),

  learn: () =>
    disc('#e3f4ee') + buddy(100, 96, 0.85, 'look', 'none', false) +
    '<g filter="url(#drop)"><path d="M62 128 Q82 118 100 128 Q118 118 138 128 V160 Q118 150 100 160 Q82 150 62 160 Z" fill="url(#deep)"/></g>' +
    '<path d="M66 126 Q84 118 99 126 V154 Q84 146 66 152 Z" fill="url(#paper)"/><path d="M101 126 Q116 118 134 126 V152 Q116 146 101 154 Z" fill="#ece9ff"/>' +
    '<path d="M74 134 Q84 130 94 134 M74 142 Q84 138 94 142 M106 134 Q116 130 126 134" stroke="#8a7ef0" stroke-opacity=".6" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '<path d="M66 136 L56 130 M134 136 L144 130" stroke="url(#limb)" stroke-width="12" stroke-linecap="round"/>',

  launch: () => {
    const confetti = [[40, 48, '#8a7ef0', 20], [66, 34, '#9fe1cb', -30], [118, 40, '#f3d68a', 40], [170, 54, '#f49fb6', -10], [30, 90, '#f3d68a', 60], [178, 92, '#8a7ef0', 30]]
      .map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="6" height="3" rx="1" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('');
    const iris =
      '<path d="M150 170 C 149 150 151 130 150 112" stroke="#3f9c80" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<g transform="translate(150 104)"><path d="M0 0 C 10 -8 14 -26 0 -42 C -14 -26 -10 -8 0 0 Z" fill="url(#ind)"/>' +
      '<path d="M0 0 C 14 2 30 10 32 24 C 18 28 6 16 0 0 Z" fill="url(#deep)"/><path d="M0 0 C -14 2 -30 10 -32 24 C -18 28 -6 16 0 0 Z" fill="url(#deep)"/>' +
      `<path d="M2 2 L18 16 M-2 2 L-18 16" stroke="#f3d68a" stroke-width="3" stroke-linecap="round"/>${seedlet(0, 0, 5)}</g>`;
    return disc('#fbe9ef') + confetti + iris + buddy(80, 112, 0.9, 'joy', 'up');
  },

  sleep: () =>
    '<circle cx="100" cy="98" r="74" fill="#2a2460"/>' +
    '<path d="M162 30 A16 16 0 1 0 176 54 A12 12 0 1 1 162 30 Z" fill="#f3d68a"/>' + spark(48, 50, 0.5, '#e2dff3') + spark(70, 34, 0.35, '#e2dff3') +
    '<g filter="url(#drop)"><rect x="40" y="140" width="120" height="26" rx="13" fill="url(#paper)"/></g>' +
    buddy(100, 112, 0.9, 'sleep', 'none', false, -8) +
    '<text x="132" y="70" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#8a7ef0">z</text><text x="148" y="52" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#b3aafa">z</text>',

  globe: () =>
    disc('#e3f4ee') +
    '<g filter="url(#drop)"><circle cx="100" cy="124" r="42" fill="url(#globe)"/></g>' +
    '<g fill="none" stroke="#e2dff3" stroke-opacity=".45" stroke-width="1.6"><ellipse cx="100" cy="124" rx="16" ry="42"/><path d="M58 124 H142"/><path d="M64 104 Q100 112 136 104"/><path d="M64 144 Q100 136 136 144"/></g>' +
    buddy(100, 52, 0.7, 'joy', 'wave') + spark(156, 74) + spark(42, 94, 0.7, '#c3bcf5'),

  lost: () =>
    disc('#e9e6fb') +
    '<text x="144" y="74" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#8a7ef0">?</text>' +
    buddy(94, 112, 0.95, 'wow', 'down'),
};

const ART = Object.fromEntries(Object.entries(SCENES).map(([name, draw]) => [name, draw()]));

export default function Mascot({ scene = 'hello', size = 160, label, className, style }) {
  const art = ART[scene];
  if (!art) return null;
  return <SvgArt defs={DEFS} art={art} size={size} label={label} viewBox="0 0 200 200" className={className} style={style} />;
}