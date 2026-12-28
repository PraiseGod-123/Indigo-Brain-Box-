import SvgArt from './SvgArt';

// Indigo's 3D website icons: soft clay shapes lit from the top left, with the
// cream seed and mint leaf from the brand. Use: <IndigoIcon name="validate" size={96} />
// Names: chat, ideabox, sprout, roadmap, validate, estimate, plan, marketing,
// funding, learn, bloom, globe.

const DEFS = `
<linearGradient id="ind" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#a99ff8"/><stop offset="1" stop-color="#6a5cdc"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#7b6ee6"/><stop offset="1" stop-color="#4536b0"/></linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcd7fb"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9c2"/><stop offset="1" stop-color="#e0b874"/></linearGradient>
<radialGradient id="seed" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".55" stop-color="#f3e3bb"/><stop offset="1" stop-color="#c79f63"/></radialGradient>
<linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9f5e4"/><stop offset="1" stop-color="#3f9c80"/></linearGradient>
<radialGradient id="petal" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#d9d4fb"/><stop offset="1" stop-color="#8a7ef0"/></radialGradient>
<radialGradient id="globe" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#b9b0f5"/><stop offset=".6" stop-color="#6c5fd6"/><stop offset="1" stop-color="#3a2e94"/></radialGradient>
<radialGradient id="shadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;

const SIDE = { ind: '#3d3199', deep: '#2a2072', paper: '#a59cec', gold: '#a8823f' };

// A flat shape given depth: copies of it stepped down-right in a darker colour.
function solid(d, fill, depth = 7) {
  let out = '';
  for (let i = depth; i > 0; i -= 1) {
    out += `<path d="${d}" transform="translate(${(i * 0.55).toFixed(2)} ${(i * 0.85).toFixed(2)})" fill="${SIDE[fill]}"/>`;
  }
  return `${out}<path d="${d}" fill="url(#${fill})"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" transform="translate(-.4 -.6)"/>`;
}
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="8" fill="url(#shadow)"/>`;
const seed = (cx, cy, r) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#seed)"/><ellipse cx="${cx - r * 0.33}" cy="${cy - r * 0.38}" rx="${r * 0.32}" ry="${r * 0.22}" fill="#fff" fill-opacity=".85"/>`;
const rounded = (x, y, w, h, r) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
const leaves = (y) =>
  `<path d="M80 ${y + 12} C66 ${y + 12} 56 ${y + 4} 52 ${y - 8} C66 ${y - 10} 77 ${y - 2} 80 ${y + 10} Z" fill="url(#leaf)"/><path d="M80 ${y + 4} C94 ${y + 4} 104 ${y - 4} 108 ${y - 16} C94 ${y - 18} 83 ${y - 10} 80 ${y + 2} Z" fill="url(#leaf)"/>`;

function coin(cx, cy) {
  return `<path d="M${cx - 34} ${cy} V${cy + 12} A34 11 0 0 0 ${cx + 34} ${cy + 12} V${cy} Z" fill="#a8823f"/><ellipse cx="${cx}" cy="${cy}" rx="34" ry="11" fill="url(#gold)"/><ellipse cx="${cx}" cy="${cy}" rx="26" ry="7.5" fill="none" stroke="#c49650" stroke-width="2"/>`;
}

const ICONS = {
  chat: () =>
    shadow(82, 140, 48) +
    solid('M50 36 H112 Q132 36 132 56 V84 Q132 104 112 104 H66 L44 122 L48 104 Q30 102 30 84 V56 Q30 36 50 36 Z', 'ind', 8) +
    '<circle cx="58" cy="70" r="7" fill="#efeaff"/><circle cx="81" cy="70" r="7" fill="#efeaff"/>' +
    seed(104, 70, 8),

  ideabox: () => {
    let g = shadow(80, 140, 52);
    for (const [ang, cx] of [[-38, 50], [-12, 68], [12, 92], [38, 110]]) {
      g += `<ellipse cx="${cx}" cy="62" rx="13" ry="26" transform="rotate(${ang} ${cx} 86)" fill="#3d3199"/>`;
      g += `<ellipse cx="${cx}" cy="60" rx="12" ry="25" transform="rotate(${ang} ${cx} 86)" fill="url(#petal)"/>`;
    }
    g += '<ellipse cx="80" cy="82" rx="38" ry="7" fill="#1c1645"/>' + seed(80, 72, 14);
    g += solid('M34 82 H126 V122 Q126 130 118 130 H42 Q34 130 34 122 Z', 'ind', 8);
    return g + '<rect x="34" y="82" width="92" height="7" fill="#2a2072" fill-opacity=".45"/>';
  },

  sprout: () =>
    shadow(80, 140, 50) +
    solid('M34 128 Q38 98 80 96 Q122 98 126 128 Z', 'deep', 6) +
    '<path d="M80 98 C78 80 82 66 80 50" stroke="#5bb396" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<path d="M80 84 C64 84 50 74 44 58 C62 56 76 66 80 82 Z" fill="url(#leaf)"/><path d="M80 74 C96 74 110 64 116 48 C98 46 84 56 80 72 Z" fill="url(#leaf)"/>' +
    seed(80, 38, 14),

  roadmap: () =>
    shadow(82, 142, 56) +
    solid(rounded(24, 44, 112, 86, 18), 'deep', 8) +
    '<path d="M40 114 C62 114 58 88 80 88 S100 62 120 62" stroke="#efeaff" stroke-width="9" stroke-linecap="round" fill="none"/>' +
    '<path d="M40 114 C62 114 58 88 80 88 S100 62 120 62" stroke="#6c5fd6" stroke-width="2" stroke-dasharray="4 6" stroke-linecap="round" fill="none"/>' +
    seed(40, 114, 7) +
    '<path d="M120 62 V26" stroke="#e2dff3" stroke-width="3.5" stroke-linecap="round"/><path d="M121 26 L142 33 L121 41 Z" fill="url(#leaf)"/>',

  validate: () =>
    shadow(82, 142, 44) +
    solid('M80 22 L126 38 V74 Q126 110 80 130 Q34 110 34 74 V38 Z', 'ind', 8) +
    '<path d="M60 76 L75 91 L102 62" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',

  estimate: () => {
    let g = shadow(82, 142, 44) + solid(rounded(40, 22, 80, 110, 16), 'ind', 8);
    g += `<path d="${rounded(50, 32, 60, 24, 6)}" fill="#1c1645"/><rect x="74" y="40" width="28" height="8" rx="3" fill="#f3e3bb"/>`;
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const colour = r === 2 && c === 2 ? '#9fe1cb' : '#efeaff';
        g += `<rect x="${51 + c * 21}" y="${65 + r * 20}" width="16" height="14" rx="4" fill="${colour}"/>`;
      }
    }
    return g;
  },

  plan: () =>
    shadow(84, 142, 46) +
    `<g transform="rotate(-8 70 80)">${solid(rounded(36, 28, 70, 96, 10), 'deep', 6)}</g>` +
    solid('M58 34 H104 L124 54 V124 Q124 132 116 132 H58 Q50 132 50 124 V42 Q50 34 58 34 Z', 'paper', 6) +
    '<path d="M104 34 V50 Q104 54 108 54 H124 Z" fill="#b7aefa"/>' +
    [[64, 40], [76, 48], [88, 30]].map(([y, w]) => `<rect x="62" y="${y}" width="${w}" height="5" rx="2.5" fill="#8a7ef0" fill-opacity=".55"/>`).join('') +
    '<rect x="64" y="108" width="9" height="14" rx="2" fill="#9fe1cb"/><rect x="78" y="100" width="9" height="22" rx="2" fill="#7b6ee6"/><rect x="92" y="94" width="9" height="28" rx="2" fill="#f0c98a"/>',

  marketing: () =>
    shadow(78, 142, 46) +
    solid('M40 66 L96 38 V120 L40 92 Z', 'ind', 8) +
    solid(rounded(26, 64, 18, 30, 6), 'deep', 6) +
    '<path d="M50 94 L56 122 Q57 126 61 126 H68 L64 98 Z" fill="#4536b0"/>' +
    '<ellipse cx="96" cy="79" rx="8" ry="41" fill="#efeaff"/>' +
    '<path d="M114 62 Q122 79 114 96" stroke="#f3e3bb" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M126 52 Q140 79 126 106" stroke="#f3e3bb" stroke-opacity=".7" stroke-width="5" stroke-linecap="round" fill="none"/>',

  funding: () =>
    shadow(80, 140, 50) +
    coin(80, 118) + coin(80, 102) + coin(80, 86) +
    '<path d="M80 86 C79 74 81 64 80 54" stroke="#5bb396" stroke-width="6" stroke-linecap="round" fill="none"/>' +
    leaves(60) +
    seed(80, 44, 10),

  learn: () =>
    shadow(80, 142, 56) +
    solid('M18 52 Q50 40 80 54 Q110 40 142 52 V122 Q110 110 80 124 Q50 110 18 122 Z', 'deep', 7) +
    '<path d="M26 50 Q52 40 78 52 V116 Q52 104 26 114 Z" fill="url(#paper)"/><path d="M82 52 Q108 40 134 50 V114 Q108 104 82 116 Z" fill="#e6e2fd"/>' +
    [66, 78, 90].map((y) => `<path d="M34 ${y} Q52 ${y - 6} 70 ${y + 2}" stroke="#8a7ef0" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('') +
    [66, 78].map((y) => `<path d="M90 ${y + 2} Q108 ${y - 6} 126 ${y}" stroke="#8a7ef0" stroke-opacity=".4" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('') +
    '<path d="M112 44 V76 L118 70 L124 76 V42 Z" fill="url(#leaf)"/>',

  bloom: () => {
    let g = shadow(80, 142, 40);
    g += '<path d="M80 138 C78 116 82 100 80 84" stroke="#5bb396" stroke-width="6" stroke-linecap="round" fill="none"/>';
    g += '<path d="M80 122 C96 122 108 112 114 98 C98 96 84 106 80 120 Z" fill="url(#leaf)"/>';
    // a small iris: two standards up, three falls down
    g += '<g transform="translate(80 70)">';
    for (const a of [-24, 24]) g += `<path d="M0 0 C11 -8 16 -30 0 -50 C-16 -30 -11 -8 0 0 Z" transform="rotate(${a})" fill="#4536b0"/>`;
    for (const a of [128, -128, 180]) g += `<path d="M0 0 C14 -6 30 -26 20 -46 Q10 -56 0 -48 Q-10 -56 -20 -46 C-30 -26 -14 -6 0 0 Z" transform="rotate(${a})" fill="url(#deep)"/>`;
    for (const a of [128, -128, 180]) g += `<path d="M0 -4 L0 -26" transform="rotate(${a})" stroke="#f3d68a" stroke-width="4" stroke-linecap="round"/>`;
    g += '<path d="M0 0 C12 -8 17 -32 0 -54 C-17 -32 -12 -8 0 0 Z" fill="url(#petal)"/>';
    return `${g}${seed(0, 0, 8)}</g>`;
  },

  globe: () =>
    shadow(80, 142, 46) +
    '<path d="M12 80 A68 18 0 0 1 148 80" transform="rotate(-14 80 80)" fill="none" stroke="#c9a96a" stroke-width="3.5"/>' +
    '<circle cx="80" cy="78" r="46" fill="url(#globe)"/>' +
    '<g fill="none" stroke="#e2dff3" stroke-opacity=".45" stroke-width="2"><ellipse cx="80" cy="78" rx="18" ry="46"/><path d="M34 78 H126"/><path d="M40 56 Q80 66 120 56"/><path d="M40 100 Q80 90 120 100"/></g>' +
    '<path d="M34 78 A46 46 0 0 0 126 78" fill="#1c1645" fill-opacity=".18"/>' +
    '<path d="M148 80 A68 18 0 0 1 12 80" transform="rotate(-14 80 80)" fill="none" stroke="#f3e3bb" stroke-width="3.5"/>' +
    seed(22, 106, 8),
};

const ART = Object.fromEntries(Object.entries(ICONS).map(([name, draw]) => [name, draw()]));

export default function IndigoIcon({ name, size = 64, label, className, style }) {
  const art = ART[name];
  if (!art) return null;
  return <SvgArt defs={DEFS} art={art} size={size} label={label} viewBox="0 0 160 160" className={className} style={style} />;
}