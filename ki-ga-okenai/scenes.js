// みぢかなことば図鑑 動画エンジン（共通ヘッダ）
// show(sceneIndex, t) で、その場面の t 秒目の絵を描く（毎フレーム描き直す、決まった絵になる）。

// ---------- 色（みぢかなことば図鑑：和モダン配色） ----------
const C = {
  paper: '#fffaf0', paperSoft: '#f6efe0', ink: '#1e1d19', muted: '#69685f', line: '#e4dccb',
  accent: '#2e8b6e', accentSoft: '#d9eee6', greenUi: '#2e8b6e', greenSoft: '#d9eee6',
  gold: '#e5a42a', goldSoft: '#faecd0',
  blueUi: '#4f9dc7', blueSoft: '#dceef7',
  redUi: '#d95d39', redSoft: '#f9dfd6', ochre: '#9a7438', ochreSoft: '#f1e5c8',
  night: '#1b2536', night2: '#25324a',
  red: '#d95d39', yellow: '#e5a42a', sig: '#00a896', green: '#2e8b6e', blue: '#4f9dc7',
  white: '#fffbea', housing: '#2b2f33', off: '#454b51',
};

// ---------- 時間の道具 ----------
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t, s, d) => clamp((t - s) / d);
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const back = x => { const c1 = 1.9, c3 = c1 + 1; return x <= 0 ? 0 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const win = (t, s, e, f = 0.35) => Math.min(prog(t, s, f), 1 - prog(t, e - f, f));
const mix = (c1, c2, k) => {
  const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const a = h(c1), b = h(c2);
  return '#' + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, '0')).join('');
};

// ---------- 絵の道具 ----------
const g = (inner, { x = 0, y = 0, s = 1, o = 1, r = 0 } = {}) =>
  o <= 0.001 ? '' : `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${clamp(o)}">${inner}</g>`;
// pop: 出てくるときに少し大きくはねる
const pop = (inner, t, start, x, y, { d = 0.55, end = 1e9, s = 1 } = {}) => {
  const k = back(prog(t, start, d));
  const o = Math.min(prog(t, start, 0.2), 1 - prog(t, end - 0.3, 0.3));
  return g(inner, { x, y, s: s * Math.max(k, 0.001), o });
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (x, y, str, { size = 48, w = 700, fill = C.ink, anchor = 'middle', ls = 0.04, extra = '' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}em" dominant-baseline="middle" ${extra}>${esc(str)}</text>`;

// 文字の幅を実際にはかる（中央ぞろえのため）
function tw(str, size, w = 700, ls = 0.04) {
  const m = document.getElementById('measure');
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  el.setAttribute('font-size', size); el.setAttribute('font-weight', w); el.setAttribute('letter-spacing', ls + 'em');
  el.textContent = str; m.appendChild(el);
  const v = el.getComputedTextLength(); m.removeChild(el);
  return v;
}
// 字間は最後の文字のあとにもつくので、その半分だけ右へずらすと見た目の中央になる
const ctext = (x, y, str, o = {}) => { const size = o.size || 48, ls = o.ls ?? 0.04; return text(x + size * ls / 2, y, str, { ...o, anchor: 'middle' }); };

const DEFS = `<defs>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#3d311f" flood-opacity="0.14"/></filter>
  <radialGradient id="lampshine" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>`;

const bubble = (w, h, str, { size = 44, tail = 'left', fill = '#fff', color = C.ink } = {}) => {
  const tl = tail === 'left' ? `M ${-w / 2 + 40} ${h / 2 - 4} L ${-w / 2 + 6} ${h / 2 + 40} L ${-w / 2 + 92} ${h / 2 - 4} Z`
    : `M ${w / 2 - 40} ${h / 2 - 4} L ${w / 2 - 6} ${h / 2 + 40} L ${w / 2 - 92} ${h / 2 - 4} Z`;
  return `<g filter="url(#shadow)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="${fill}"/><path d="${tl}" fill="${fill}"/></g>` +
    text(0, 2, str, { size, fill: color });
};

const badge = (str, { fill = C.ink, color = '#fff', size = 40, pad = 34 } = {}) => {
  const w = tw(str, size, 700, 0.04) + pad * 2;
  return `<rect x="${-w / 2}" y="${-size * 0.85}" width="${w}" height="${size * 1.7}" rx="${size * 0.85}" fill="${fill}"/>` + ctext(0, 2, str, { size, fill: color });
};

const card = (w, h, { fill = '#fff', stroke = 'none', sw = 0, rx = 28 } = {}) =>
  `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" filter="url(#shadow)"/>`;

const stars = (seed = 7, n = 70) => {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) out += `<circle cx="${rnd() * 1920}" cy="${rnd() * 560}" r="${1.5 + rnd() * 2.5}" fill="#fff" opacity="${0.25 + rnd() * 0.5}"/>`;
  return out;
};
// この動画の題（左上のバッジと、キャラクターの出かたを決める乱数のもとになる）
const TOPIC = '気が置けない';
const EPISODE_NO = 'No.021';
const topBadge = (night = false) => {
  const str = 'みぢかなことば図鑑 ｜ ' + TOPIC, size = 28, ls = 0.05, w = tw(str, size, 700, ls) + 60;
  return `<g transform="translate(70 70)"><rect x="0" y="-34" width="${w}" height="68" rx="34" fill="${night ? 'rgba(255,250,240,0.14)' : 'rgba(255,250,240,0.88)'}" stroke="${night ? 'rgba(255,250,240,0.22)' : C.line}" stroke-width="2"/>
   ${ctext(w / 2, 2, str, { size, w: 700, fill: night ? '#f4efe2' : C.accent, ls })}</g>`;
};

// ---------- 基本図形・アイコン ----------
const rnd = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const cross = (x, y, s = 1, col = C.red) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke="${col}" stroke-width="22" stroke-linecap="round"/></g>`;
const checkMark = (x, y, s = 1, col = C.green) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -52 6 L -14 44 L 58 -42" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const storyBookIcon = () => `<g filter="url(#shadow)">
  <rect x="-82" y="-58" width="164" height="116" rx="18" fill="${C.accent}" stroke="#4a3529" stroke-width="5"/>
  <path d="M -70 -46 Q -34 -56 0 -42 L 0 46 Q -34 34 -70 46 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  <path d="M 70 -46 Q 34 -56 0 -42 L 0 46 Q 34 34 70 46 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  <path d="M -54 -18 H -16 M -54 0 H -16 M -54 18 H -24 M 16 -18 H 54 M 16 0 H 54 M 16 18 H 44" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 28 -47 L 28 -10 L 38 -20 L 48 -10 L 48 -47 Z" fill="${C.redUi}"/>
</g>`;
const cloud = (x, y, s, col = '#fff', o = 0.95) =>
  `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="0" rx="120" ry="44" fill="${col}"/><circle cx="-46" cy="-24" r="46" fill="${col}"/><circle cx="20" cy="-40" r="58" fill="${col}"/><circle cx="72" cy="-14" r="38" fill="${col}"/></g>`;
const house = (x, y, s, wall = '#f4ead8', roof = '#c0624c') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-80" width="120" height="80" fill="${wall}"/><path d="M -78 -76 L 0 -140 L 78 -76 Z" fill="${roof}"/><rect x="-16" y="-44" width="32" height="44" fill="${mix(roof, '#000', 0.25)}"/><rect x="26" y="-64" width="22" height="20" fill="#bfe0f2"/></g>`;
const tree = (x, y, s, col = '#3f8f4a') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-60" width="18" height="60" fill="#7a5a3a"/><circle cx="0" cy="-92" r="52" fill="${col}"/><circle cx="-32" cy="-70" r="34" fill="${col}"/><circle cx="32" cy="-70" r="34" fill="${col}"/></g>`;

// ---------- コード図解の道具（みぢかなことば図鑑用） ----------

// ふりがな（ルビ）つきテキスト（小学生にも読みやすく、大人にも自然）
function rubyText(x, y, base, ruby, { size = 56, rubySize = 24, fill = C.ink, rubyFill = C.muted, w = 900, ls = 0.04 } = {}) {
  return text(x, y, base, { size, w, fill, ls }) +
    (ruby ? text(x, y - size * 0.76, ruby, { size: rubySize, w: 700, fill: rubyFill, ls: 0.08 }) : '');
}

// 伸びる矢印（ベクトル・因果関係・ルート移動など）
//   curve: 0 で直線、正負で二次ベジェのふくらみ量（垂直方向）
function arrow(x1, y1, x2, y2, { color = C.accent, width = 12, head = 28, progress = 1, dashed = '', curve = 0, o = 1 } = {}) {
  const p = clamp(progress);
  if (p <= 0.001 || o <= 0.001) return '';
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const cx = (x1 + x2) / 2 + nx * curve, cy = (y1 + y2) / 2 + ny * curve;
  // パスの現在位置と接線（二次ベジェを progress で打ち切る）
  const q = (a, b, c, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c;
  const ex = q(x1, cx, x2, p), ey = q(y1, cy, y2, p);
  const c1x = lerp(x1, cx, p), c1y = lerp(y1, cy, p);
  const tx = ex - c1x, ty = ey - c1y, ang = Math.atan2(ty, tx) * 180 / Math.PI;
  const dashAttr = dashed ? `stroke-dasharray="${dashed}"` : '';
  const body = `<path d="M ${x1} ${y1} Q ${c1x} ${c1y} ${ex} ${ey}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dashAttr}/>`;
  const hScale = clamp(p * 3);
  const tip = head > 0 ? `<g transform="translate(${ex} ${ey}) rotate(${ang}) scale(${hScale})"><path d="M ${-head} ${-head * 0.58} L 4 0 L ${-head} ${head * 0.58}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/></g>` : '';
  return `<g opacity="${clamp(o)}">${body}${tip}</g>`;
}

// 巡り戻るループ図（「情けは人の為ならず」などの循環・因果ループ）
function loopArrow(cx, cy, rx, ry, { progress = 1, color = C.accent, width = 12, segments = 3, gapDeg = 22, cw = true, o = 1 } = {}) {
  const p = clamp(progress);
  if (p <= 0.001 || o <= 0.001) return '';
  const dir = cw ? 1 : -1;
  const segSpan = (360 / segments) - gapDeg;
  let out = '';
  for (let i = 0; i < segments; i++) {
    const sp = clamp(p * segments - i);
    if (sp <= 0.001) continue;
    const a0 = (-90 + i * (360 / segments) * dir) * Math.PI / 180;
    const a1 = a0 + (segSpan * sp * dir) * Math.PI / 180;
    const steps = 24;
    const pts = [];
    for (let s = 0; s <= steps; s++) {
      const a = lerp(a0, a1, s / steps);
      pts.push(`${(cx + Math.cos(a) * rx).toFixed(1)} ${(cy + Math.sin(a) * ry).toFixed(1)}`);
    }
    const ex = cx + Math.cos(a1) * rx, ey = cy + Math.sin(a1) * ry;
    const tx = -Math.sin(a1) * rx * dir, ty = Math.cos(a1) * ry * dir;
    const ang = Math.atan2(ty, tx) * 180 / Math.PI;
    out += `<path d="M ${pts.join(' L ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
    out += `<g transform="translate(${ex} ${ey}) rotate(${ang}) scale(${clamp(sp * 3)})"><path d="M -22 -14 L 4 0 L -22 14" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return `<g opacity="${clamp(o)}">${out}</g>`;
}

// 折れ線ルート図（複数の通過点をつなぎ、progress に応じて先頭マーカーが進む）
function routeLine(points, progress = 1, { color = C.accent, width = 12, dashed = '', dot = true, dotR = 16, o = 1 } = {}) {
  const p = clamp(progress);
  if (points.length < 2 || p <= 0.001 || o <= 0.001) return '';
  const segs = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const d = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
    segs.push(d); total += d;
  }
  let remain = total * p;
  const drawn = [points[0]];
  let head = points[0];
  for (let i = 0; i < segs.length; i++) {
    if (remain >= segs[i]) {
      drawn.push(points[i + 1]); head = points[i + 1]; remain -= segs[i];
    } else {
      const u = segs[i] > 0 ? remain / segs[i] : 0;
      head = [lerp(points[i][0], points[i + 1][0], u), lerp(points[i][1], points[i + 1][1], u)];
      drawn.push(head); break;
    }
  }
  const d = 'M ' + drawn.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
  const dashAttr = dashed ? `stroke-dasharray="${dashed}"` : '';
  let out = `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${dashAttr}/>`;
  if (dot) out += `<circle cx="${head[0]}" cy="${head[1]}" r="${dotR}" fill="#fff" stroke="${color}" stroke-width="${Math.max(6, width * 0.6)}"/>`;
  return `<g opacity="${clamp(o)}">${out}</g>`;
}

// 天秤（つり合い・大小の比較：「役不足」「損得」など）
//   tilt: -1（左が重い）〜 0（水平）〜 +1（右が重い）
function scaleBalance(cx, cy, tilt = 0, { width = 440, leftLabel = '', rightLabel = '', leftColor = C.accent, rightColor = C.redUi } = {}) {
  const ang = clamp(tilt, -1, 1) * 16;
  const rad = ang * Math.PI / 180;
  const half = width / 2;
  const lx = -Math.cos(rad) * half, ly = -Math.sin(rad) * half;
  const rx = Math.cos(rad) * half, ry = Math.sin(rad) * half;
  const pan = (px, py, label, col) =>
    `<line x1="${px}" y1="${py}" x2="${px - 56}" y2="${py + 108}" stroke="${C.muted}" stroke-width="5"/>` +
    `<line x1="${px}" y1="${py}" x2="${px + 56}" y2="${py + 108}" stroke="${C.muted}" stroke-width="5"/>` +
    `<path d="M ${px - 74} ${py + 108} Q ${px} ${py + 136} ${px + 74} ${py + 108} Z" fill="${col}"/>` +
    (label ? text(px, py + 162, label, { size: 36, w: 900, fill: col }) : '');
  return `<g transform="translate(${cx} ${cy})">
    <path d="M -86 190 L 86 190 L 18 -10 L -18 -10 Z" fill="${C.ochre}"/>
    <rect x="-108" y="182" width="216" height="24" rx="12" fill="${C.ink}"/>
    <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    ${pan(lx, ly, leftLabel, leftColor)}
    ${pan(rx, ry, rightLabel, rightColor)}
  </g>`;
}

// 対比カード（誤用 vs 本来、A案 vs B案 などを並べて見せる）
function compareCard(w, h, { tag = '', tagColor = C.accent, title = '', sub = '', fill = '#fff', border = '' } = {}) {
  let out = card(w, h, { fill, stroke: border || 'none', sw: border ? 6 : 0 });
  if (tag) out += g(badge(tag, { fill: tagColor, size: 32, pad: 26 }), { x: 0, y: -h / 2 + 52 });
  if (title) out += text(0, sub ? -12 : 18, title, { size: 46, w: 900, fill: C.ink });
  if (sub) out += text(0, 56, sub, { size: 34, w: 700, fill: C.muted });
  return out;
}

// クイズのカウントダウンバー（remain: 1→0）
function countdownBar(cx, cy, w, h, remain = 1, { color = C.gold, bg = C.line } = {}) {
  const r = clamp(remain);
  return `<g transform="translate(${cx - w / 2} ${cy - h / 2})">
    <rect x="0" y="0" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}"/>
    <rect x="0" y="0" width="${(w * r).toFixed(1)}" height="${h}" rx="${h / 2}" fill="${color}"/>
  </g>`;
}

// ゲージ比較（例：近道の速さ・リスク vs 回り道の確実さ）
//   items: [{ label, value (0..1), color, note }]
function gaugeCompare(x, y, w, items, progress = 1, { rowH = 88, barH = 26 } = {}) {
  const p = clamp(progress);
  let out = '';
  items.forEach((it, i) => {
    const yy = y + i * rowH;
    out += text(x, yy, it.label, { size: 32, w: 900, anchor: 'start', fill: C.ink });
    if (it.note) out += text(x + w, yy, it.note, { size: 28, w: 700, anchor: 'end', fill: it.color || C.muted });
    out += `<rect x="${x}" y="${yy + 24}" width="${w}" height="${barH}" rx="${barH / 2}" fill="${C.line}"/>`;
    out += `<rect x="${x}" y="${yy + 24}" width="${(w * clamp(it.value) * p).toFixed(1)}" height="${barH}" rx="${barH / 2}" fill="${it.color || C.accent}"/>`;
  });
  return out;
}

// 視野角・ライトの扇形コーン（「井の中の蛙」の視野角など）
function fovCone(ox, oy, angleDeg, spreadDeg, len, { color = C.gold, o = 0.28, stroke = true } = {}) {
  const a1 = (angleDeg - spreadDeg / 2) * Math.PI / 180;
  const a2 = (angleDeg + spreadDeg / 2) * Math.PI / 180;
  const x1 = ox + Math.cos(a1) * len, y1 = oy + Math.sin(a1) * len;
  const x2 = ox + Math.cos(a2) * len, y2 = oy + Math.sin(a2) * len;
  let out = `<path d="M ${ox} ${oy} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${color}" opacity="${clamp(o)}"/>`;
  if (stroke) {
    out += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ox} ${oy} L ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="6" stroke-dasharray="14 10" opacity="${clamp(o * 2.5)}"/>`;
  }
  return out;
}

// ---------- セリフ（timeline.js の時刻） ----------
let NOW = { i: 0, t: 0 };
const SL = () => (window.TL ? TL.scenes[NOW.i].lines : []);
const cue = k => (SL()[k] ? SL()[k].start : 1e9);
const cueE = k => (SL()[k] ? SL()[k].end : 1e9);
function lineOf(who, hold = 0) { return SL().find(l => l.who === who && NOW.t >= l.start - 0.1 && NOW.t < l.end + hold) || null; }
const talking = who => { const L = lineOf(who); return L && NOW.t < L.end ? 1 : 0; };
// いま読んでいる行の番号（なければ -1）
const curLine = () => SL().findIndex(l => NOW.t >= l.start - 0.1 && NOW.t < l.end + 0.15);
function sayBubble(who, x, y, { tail = 'left', size = 46, fill = '#fff', color = C.ink } = {}) {
  const L = lineOf(who); if (!L) return '';
  const k = back(clamp((NOW.t - L.start + 0.1) / 0.35));
  const o = Math.min(clamp((NOW.t - L.start + 0.1) / 0.15), clamp((L.end - NOW.t) / 0.25));
  const w = tw(L.text, size, 700, 0.04) + 70;
  return g(bubble(w, size * 2.3, L.text, { size, tail, fill, color }), { x, y, s: Math.max(k, 0.001), o });
}

// ---------- キャラクターの出かた（動画ごとに変わる） ----------
// VSEED は TOPIC から決まる。同じ動画なら何度書き出しても同じ、動画がちがえば出かた・動きが変わる。
const VSEED = (() => { let h = 7; for (const c of TOPIC) h = (h * 31 + c.charCodeAt(0)) % 100003; return h; })();
const vpick = (arr, key) => arr[Math.floor(rnd(VSEED * 0.013 + key * 1.7, 3.1) * arr.length) % arr.length];
const KID_ENTER = ['pop', 'slideL', 'slideR', 'rise', 'drop', 'hop', 'spin', 'stretch'];
const KID_ACT = ['bounce', 'jump', 'wave', 'sway', 'nod', 'cheer', 'look', 'shrug', 'point', 'pointL', 'spin', 'tiptoe'];
const KID_HEAD = { S: [452, 92, 318], B: [372, 90, 276], K: [276, 92, 196] };
function kidBody(who, t, o) {
  if (who === 'S') return rabbit(t, o);
  if (who === 'B') return shiba(t + 1, o);
  return `<g transform="scale(0.94)">${owl(t, { holdBook: true, eyes: o.eyes, mouth: o.mouth === 'open' ? 'open' : 'smile', talk: o.talk || 0, look: o.look || [0, 0], hop: o.hop || 0 })}</g>`;
}
function kidShow(who, t, x, y, { s = 0.5, start = 0, n = 0, enter = null, act = null, pose = null, eyes = null, mouth = null, look = [0, 0], bubble = true, side = null, end = 1e9, size = 46 } = {}) {
  const key = NOW.i * 7 + n * 3 + (who === 'S' ? 0 : who === 'B' ? 1 : 2);
  const en = enter || vpick(KID_ENTER, key), ac = act || vpick(KID_ACT, key + 50);
  const D = 0.6, e = clamp((t - start) / D), fade = clamp((end - t) / 0.3);
  if (e <= 0 || fade <= 0) return '';
  const T = NOW.t, tk = talking(who), L = lineOf(who);
  const since = L ? T - L.start : 0;
  let dx = 0, dy = 0, sc = 1, rot = 0, sx = 1, o = Math.min(1, e * 3) * fade;
  if (en === 'pop') sc = back(e);
  else if (en === 'slideL' || en === 'slideR') { const from = en === 'slideL' ? -x - 300 : 2220 - x; dx = from * (1 - eo(e)); dy = -Math.abs(Math.sin(e * Math.PI * 3)) * 18 * (1 - e); }
  else if (en === 'rise') { dy = (1 - eo(e)) * 420; }
  else if (en === 'drop') { const b = e < 0.7 ? Math.pow(e / 0.7, 2) : 1 - Math.sin((e - 0.7) / 0.3 * Math.PI) * 0.12; dy = -(1 - b) * 600; }
  else if (en === 'hop') { dx = -220 * (1 - e) * (x > 960 ? -1 : 1); dy = -Math.abs(Math.sin(e * Math.PI * 2)) * 90 * (1 - e * 0.5); }
  else if (en === 'spin') { sc = eo(e); rot = (1 - eo(e)) * -300; }
  else if (en === 'stretch') { const k = Math.sin(e * Math.PI) * 0.25; sc = eo(e); sx = 1 + k; }
  let pose2 = pose || 'stand', eyes2 = eyes || 'open', mouth2 = mouth || 'smile', look2 = look, hop = 0;
  if (tk) {
    mouth2 = mouth || 'open';
    if (ac === 'bounce') hop = Math.abs(Math.sin(T * 9)) * 14;
    else if (ac === 'jump') { pose2 = pose || 'jump'; hop = Math.abs(Math.sin(T * 6)) * 46; eyes2 = eyes || 'smile'; }
    else if (ac === 'wave') pose2 = pose || 'wave';
    else if (ac === 'sway') rot += Math.sin(T * 3.2) * 7;
    else if (ac === 'nod') { rot += Math.sin(T * 8) * 3; hop = Math.max(0, Math.sin(T * 8)) * 6; }
    else if (ac === 'cheer') { pose2 = pose || 'cheer'; eyes2 = eyes || 'smile'; hop = Math.abs(Math.sin(T * 7)) * 18; }
    else if (ac === 'look') { pose2 = pose || 'point'; look2 = [Math.sin(T * 2.5) * 8, -4]; eyes2 = eyes || 'wide'; }
    else if (ac === 'shrug') { pose2 = pose || 'shrug'; hop = Math.max(0, Math.sin(T * 5)) * 10; }
    else if (ac === 'point') pose2 = pose || 'point';
    else if (ac === 'pointL') pose2 = pose || 'pointL';
    else if (ac === 'spin') sx *= Math.cos(clamp(since / 0.6) * Math.PI * 2);
    else if (ac === 'tiptoe') { hop = 10 + Math.sin(T * 10) * 4; rot += Math.sin(T * 5) * 3; }
  }
  if (who === 'K') sx *= x > 960 ? -1 : 1;
  const body = `<g transform="translate(${x + dx} ${y + dy}) rotate(${rot}) scale(${s * sc * sx} ${s * sc})">${kidBody(who, T, { pose: pose2, eyes: eyes2, mouth: mouth2, talk: tk, look: look2, hop })}</g>`;
  let out = `<g opacity="${o}">${body}</g>`;
  if (bubble && L) {
    const [top, r] = KID_HEAD[who], sd = side || (x > 1300 ? 'left' : 'right'), dir = sd === 'right' ? 1 : -1;
    const tipX = x + dx + dir * r * s * 0.55, tipY = y + dy - (top + 12) * s - hop * s;
    const w = tw(L.text, size, 700, 0.04) + 70, h = size * 2.3;
    out += talkBubble(who, tipX + dir * (w / 2 - 30), tipY - h / 2 - 46, tipX, tipY, size);
  }
  return out;
}
function talkBubble(who, x, y, tipX, tipY, size = 44) {
  const L = lineOf(who); if (!L) return '';
  const k = back(clamp((NOW.t - L.start + 0.1) / 0.35));
  const o = Math.min(clamp((NOW.t - L.start + 0.1) / 0.15), clamp((L.end - NOW.t) / 0.25));
  const w = tw(L.text, size, 700, 0.04) + 70, h = size * 2.3;
  const dx = tipX - x, dy = tipY - y;
  let base;
  if (Math.abs(dy) - h / 2 > Math.abs(dx) - w / 2) {
    const bx = Math.max(-w / 2 + 40, Math.min(w / 2 - 40, dx)), by = Math.sign(dy) * (h / 2 - 4);
    base = `${bx - 22} ${by} L ${bx + 22} ${by}`;
  } else {
    const bx = Math.sign(dx) * (w / 2 - 4), by = Math.max(-h / 2 + 30, Math.min(h / 2 - 30, dy));
    base = `${bx} ${by - 18} L ${bx} ${by + 18}`;
  }
  const body = `<g filter="url(#shadow)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#fff"/><path d="M ${base} L ${dx} ${dy} Z" fill="#fff"/></g>` + text(0, 2, L.text, { size, fill: C.ink });
  return g(body, { x, y, s: Math.max(k, 0.001), o });
}
const END_SWAP = rnd(VSEED * 0.013, 9.7) < 0.5;

// 横に並べたチップ（幅をはかって間をそろえる）
function chipsRow(items, t, cx, y, { size = 38, gap = 36, start = 0, step = 0.6 } = {}) {
  const ws = items.map(([s]) => tw(s, size, 700, 0.04) + 68);
  const total = ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  let x = cx - total / 2, out = '';
  items.forEach(([s, col], i) => { out += pop(badge(s, { fill: col, size }), t, start + i * step, x + ws[i] / 2, y); x += ws[i] + gap; });
  return out;
}

// ---------- 場面 ----------
const SCENES = [];
// 0. オープニング（サウンドロゴに合わせる：み・ぢ・か・な・こ・と・ば → 図鑑）
const NOTE = [0.42, 0.55, 0.68, 0.81, 0.94, 1.07, 1.20], ZUKAN = 1.46;
const icons = {
  // ひらめきの星
  star: `<path d="M 0 -46 L 13 -14 L 46 -12 L 20 10 L 29 44 L 0 24 L -29 44 L -20 10 L -46 -12 L -13 -14 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>`,
  // 巡るループ（因果・循環）
  loop: `<path d="M -34 -24 A 40 40 0 1 1 34 -24" fill="none" stroke="${C.sig}" stroke-width="11" stroke-linecap="round"/><path d="M 18 -34 L 38 -20 L 20 -6" fill="none" stroke="${C.sig}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 34 24 A 40 40 0 1 1 -34 24" fill="none" stroke="${C.ochre}" stroke-width="11" stroke-linecap="round"/><path d="M -18 34 L -38 20 L -20 6" fill="none" stroke="${C.ochre}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 2方向ベクトル（分岐・比較）
  vectors: `<circle cx="-40" cy="18" r="10" fill="${C.ink}"/><path d="M -34 14 L 40 -30 M 22 -34 L 42 -30 L 34 -10" fill="none" stroke="${C.redUi}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M -34 22 L 40 38 M 24 22 L 42 38 L 20 48" fill="none" stroke="${C.blueUi}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 吹き出し（ことば）
  speech: `<rect x="-56" y="-38" width="112" height="68" rx="34" fill="${C.redUi}"/><path d="M -20 26 L -40 50 L 4 28 Z" fill="${C.redUi}"/><circle cx="-24" cy="-4" r="7" fill="#fffaf0"/><circle cx="0" cy="-4" r="7" fill="#fffaf0"/><circle cx="24" cy="-4" r="7" fill="#fffaf0"/>`,
  // 天秤（つり合い・対比）
  scale: `<path d="M -30 42 L 30 42 L 6 -28 L -6 -28 Z" fill="${C.ochre}"/><line x1="-54" y1="-20" x2="54" y2="-20" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="M -54 -20 L -70 16 L -38 16 Z" fill="${C.greenUi}"/><path d="M 54 -20 L 38 16 L 70 16 Z" fill="${C.accent}"/>`,
  // 羅針盤・ルート
  compass: `<circle cx="0" cy="0" r="46" fill="#fffaf0" stroke="${C.accent}" stroke-width="9"/><path d="M 0 -30 L 12 0 L 0 30 L -12 0 Z" fill="${C.redUi}"/><path d="M 0 0 L 12 0 L 0 30 L -12 0 Z" fill="${C.blueUi}"/><circle cx="0" cy="0" r="6" fill="#fff"/>`,
};
SCENES.push({
  id: 'opening', dur: 4.5,
  caps: [],
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>`;
    const bg = eo(prog(t, 0.0, 1.1));
    out += `<circle cx="960" cy="540" r="${1150 * bg}" fill="${C.goldSoft}"/>`;
    out += `<circle cx="960" cy="540" r="${1150 * eo(prog(t, 0.25, 1.05))}" fill="${C.paper}"/>`;
    // まわりのことばアイコン
    const ring = [['star', 410, 230], ['loop', 1510, 225], ['vectors', 225, 620], ['speech', 1695, 600], ['scale', 730, 175], ['compass', 1200, 175]];
    ring.forEach(([k, x, y], i) => {
      const st = ZUKAN + 0.05 + i * 0.07;
      out += pop(g(icons[k], { r: Math.sin(t * 2 + i) * 6 }), t, st, x, y + Math.sin(t * 2.2 + i) * 8, { s: 1.0 });
    });
    // ひらく絵本アイコン（上にちょこんと）
    out += pop(g(storyBookIcon(), { r: Math.sin(t * 2.4) * 4 }), t, 0.12, 960, 255, { s: 0.92 });
    // み・ぢ・か・な・こ・と・ば
    const chars = ['み', 'ぢ', 'か', 'な', 'こ', 'と', 'ば'];
    const cols = [C.accent, C.blueUi, C.redUi, C.gold, C.accent, C.blueUi, C.redUi];
    const x0 = 434, step = 126;
    chars.forEach((ch, i) => {
      out += pop(text(0, 0, ch, { size: 120, w: 900, fill: cols[i], ls: 0 }), t, NOTE[i], x0 + i * step, 515 - (1 - eo(prog(t, NOTE[i], 0.28))) * 52, { d: 0.42 });
    });
    // 図鑑（ふりがな「ずかん」付き）：上からぽんと着地
    const zukanX = x0 + 6 * step + 210;
    const zk = prog(t, ZUKAN, 0.5);
    if (zk > 0) {
      const sq = zk < 1 ? 1 + 0.18 * Math.sin(Math.PI * zk) * (zk > 0.5 ? 1 : 0) : 1;
      const zy = lerp(285, 515, eo(zk));
      out += g(
        text(0, -96, 'ず か ん', { size: 30, w: 900, fill: C.muted, ls: 0.16 }) +
        text(0, 0, '図鑑', { size: 142, w: 900, fill: C.ink, ls: 0 }),
        { x: zukanX, y: zy, s: sq, o: prog(t, ZUKAN, 0.1) }
      );
      const sp = prog(t, ZUKAN + 0.35, 0.7);
      if (sp > 0 && sp < 1) for (let k = 0; k < 10; k++) {
        const a = k / 10 * Math.PI * 2, r = 138 + 130 * eo(sp);
        out += `<circle cx="${zukanX + Math.cos(a) * r}" cy="${515 + Math.sin(a) * r * 0.7}" r="${8.5 * (1 - sp)}" fill="${[C.yellow, C.sig, C.red][k % 3]}"/>`;
      }
    }
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 46, w: 700, fill: C.muted }), { x: 960, y: 678, o: prog(t, 1.9, 0.5) });
    // うさぎのみみ・しばいぬのまめ・ふくろうのはかせが下からひょっこり登場
    out += pop(rabbit(t, { pose: 'wave', eyes: 'smile', mouth: 'open' }), t, 1.70, 290, 1085, { s: 0.62 });
    out += pop(shiba(t, { pose: 'cheer', eyes: 'smile', mouth: 'open' }), t, 1.90, 510, 1090, { s: 0.60 });
    out += pop(owl(t, { holdBook: true, eyes: 'open', mouth: 'smile' }), t, 2.10, 1610, 1075, { s: 0.76 });
    return out;
  },
});
// みぢかなことば図鑑 第21話：「気が置けない」って、なかがいいこと？こわいこと？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第21話 専用のSVGパーツ ----------

// ぷっくりかわいいハート
function heartSvg(cx, cy, s = 1, fill = '#eb728c', o = 1) {
  if (o <= 0.01) return '';
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(3)})" opacity="${clamp(o).toFixed(2)}">
    <path d="M 0 18 C -4 14 -26 -2 -26 -16 C -26 -27 -17 -34 -8 -34 C -2 -34 0 -29 0 -26 C 0 -29 2 -34 8 -34 C 17 -34 26 -27 26 -16 C 26 -2 4 14 0 18 Z" fill="${fill}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

// 4つ星きらきら
function sparkleStar(cx, cy, r = 14, fill = C.gold, o = 1) {
  if (o <= 0.01 || r <= 0.5) return '';
  const k = r * 0.28;
  return `<path d="M ${cx} ${cy - r} Q ${cx + k} ${cy - k} ${cx + r} ${cy} Q ${cx + k} ${cy + k} ${cx} ${cy + r} Q ${cx - k} ${cy + k} ${cx - r} ${cy} Q ${cx - k} ${cy - k} ${cx} ${cy - r} Z" fill="${fill}" opacity="${clamp(o).toFixed(2)}"/>`;
}

// 絵本タッチのかわいいともだちキャラ（style: 'girl' | 'boy', mood: 'smile' | 'laugh' | 'shy' | 'nervous', arm: 'down' | 'shy' | 'highfiveL' | 'highfiveR' | 'cheer'）
function friendSvg(cx, cy, t, { style = 'girl', shirt = '#e5877b', hair = '#5a3d2e', mood = 'smile', arm = 'down', s = 1, hop = 0 } = {}) {
  const bob = Math.sin(t * 3.2 + (style === 'girl' ? 0 : 1.7)) * 2.5;
  // 腕（shy の手は胴体の前に描く）
  let arms = '';
  let frontHands = '';
  if (arm === 'shy') {
    arms = `<path d="M -25 14 Q -24 30 -10 30" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <path d="M 25 14 Q 24 30 10 30" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>`;
    frontHands = `<circle cx="-8" cy="30" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <circle cx="8" cy="30" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (arm === 'highfiveR') {
    arms = `<path d="M -26 14 Q -36 30 -32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 24 12 Q 40 -8 48 -28" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="50" cy="-32" r="8" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (arm === 'highfiveL') {
    arms = `<path d="M 26 14 Q 36 30 32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M -24 12 Q -40 -8 -48 -28" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-50" cy="-32" r="8" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (arm === 'cheer') {
    arms = `<path d="M -24 12 Q -42 -6 -44 -24" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-44" cy="-27" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 24 12 Q 42 -6 44 -24" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="44" cy="-27" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else {
    arms = `<path d="M -26 14 Q -36 28 -32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 26 14 Q 36 28 32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  }

  // 後ろ髪（ボブ）
  const backHair = style === 'girl'
    ? `<path d="M -38 -40 C -44 -14 -42 6 -28 12 L 28 12 C 42 6 44 -14 38 -40 C 34 -68 -34 -68 -38 -40 Z" fill="${hair}" stroke="#4a3529" stroke-width="4"/>`
    : '';
  // 前髪＋頭頂部
  const frontHair = style === 'girl'
    ? `<path d="M -35 -36 C -35 -68 35 -68 35 -36 C 24 -48 12 -46 4 -38 C -4 -48 -18 -48 -35 -36 Z" fill="${hair}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
       <circle cx="24" cy="-56" r="7" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>`
    : `<path d="M -35 -36 C -36 -70 36 -70 35 -36 C 22 -52 10 -44 0 -49 C -10 -44 -22 -52 -35 -36 Z" fill="${hair}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>`;

  // 目と口
  let face = '';
  if (mood === 'laugh') {
    face = `<path d="M -18 -30 Q -12 -39 -6 -30" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <path d="M 6 -30 Q 12 -39 18 -30" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <path d="M -10 -16 Q 0 -4 10 -16 Z" fill="#e06f78" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (mood === 'shy') {
    face = `<circle cx="-12" cy="-30" r="4.2" fill="#4a3529"/><circle cx="12" cy="-30" r="4.2" fill="#4a3529"/>
      <path d="M -17 -40 L -8 -37 M 17 -40 L 8 -37" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
      <path d="M -7 -15 Q 0 -18 7 -15" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 28 -44 C 24 -36 26 -30 30 -30 C 34 -30 35 -36 28 -44 Z" fill="#6cc2ef" stroke="#3c82ad" stroke-width="2"/>`;
  } else if (mood === 'nervous') {
    face = `<circle cx="-12" cy="-30" r="5" fill="#fff" stroke="#4a3529" stroke-width="3"/>
      <circle cx="-12" cy="-30" r="2.2" fill="#4a3529"/>
      <circle cx="12" cy="-30" r="5" fill="#fff" stroke="#4a3529" stroke-width="3"/>
      <circle cx="12" cy="-30" r="2.2" fill="#4a3529"/>
      <path d="M -18 -41 L -6 -38 M 18 -41 L 6 -38" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
      <path d="M -9 -14 Q -4 -19 0 -14 Q 4 -9 9 -14" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
  } else {
    face = `<circle cx="-12" cy="-30" r="4.8" fill="#4a3529"/><circle cx="-13.5" cy="-32" r="1.6" fill="#fff"/>
      <circle cx="12" cy="-30" r="4.8" fill="#4a3529"/><circle cx="10.5" cy="-32" r="1.6" fill="#fff"/>
      <path d="M -8 -16 Q 0 -8 8 -16" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  return `<g transform="translate(${cx.toFixed(1)} ${(cy - hop + bob).toFixed(1)}) scale(${s})">
    ${backHair}
    ${arms}
    <path d="M -27 6 Q -30 48 -18 52 L 18 52 Q 30 48 27 6 Q 0 -4 -27 6 Z" fill="${shirt}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -11 3 Q 0 13 11 3" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
    ${frontHands}
    <circle cx="0" cy="-32" r="34" fill="#fde0c8" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="-20" cy="-22" rx="6.5" ry="4" fill="#f5a2ad" opacity="0.72"/>
    <ellipse cx="20" cy="-22" rx="6.5" ry="4" fill="#f5a2ad" opacity="0.72"/>
    ${face}
    ${frontHair}
  </g>`;
}

// アイコン1：なかよしハイタッチ＋ハート（クイズ1番・せいかいカード用）
function iconFriendsHighFive(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 5) * 0.08;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="54" rx="110" ry="18" fill="${C.accentSoft}" opacity="0.85"/>
    ${friendSvg(-56, 4, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'laugh', arm: 'highfiveR', s: 0.92 })}
    ${friendSvg(56, 4, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: 'laugh', arm: 'highfiveL', s: 0.92 })}
    ${sparkleStar(0, -34, 18 * pulse, C.gold, 0.95)}
    ${heartSvg(0, -64 + Math.sin(t * 4) * 4, 0.62, '#eb728c', 0.95)}
    ${heartSvg(-96, -52 + Math.cos(t * 3.5) * 4, 0.42, '#f29cb0', 0.85)}
    ${heartSvg(96, -50 + Math.sin(t * 3.8) * 4, 0.42, '#f29cb0', 0.85)}
  </g>`;
}

// アイコン2：ゆだんできない・ドキドキ（クイズ2番用）
function iconNervousAlert(cx, cy, t, s = 1) {
  const sh = Math.sin(t * 14) * 2.5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="56" rx="88" ry="16" fill="${C.redSoft}" opacity="0.8"/>
    <g transform="translate(${sh.toFixed(1)} 0)">
      ${friendSvg(-12, 8, t, { style: 'boy', shirt: C.blueUi, hair: '#4a3529', mood: 'nervous', arm: 'shy', s: 0.96 })}
      <path d="M -64 -42 C -69 -32 -66 -24 -61 -24 C -56 -24 -55 -32 -64 -42 Z" fill="#6cc2ef" stroke="#3c82ad" stroke-width="2.5"/>
      <path d="M 38 -36 C 34 -28 36 -22 40 -22 C 44 -22 45 -28 38 -36 Z" fill="#6cc2ef" stroke="#3c82ad" stroke-width="2.5"/>
    </g>
    <g transform="translate(64 -34) rotate(${(Math.sin(t * 6) * 5).toFixed(1)})">
      <circle cx="0" cy="0" r="32" fill="${C.redUi}" stroke="#fff" stroke-width="5"/>
      ${text(0, 3, '！', { size: 42, w: 900, fill: '#fff', ls: 0 })}
    </g>
  </g>`;
}

// アイコン3：にもつがあふれるおへや（クイズ3番用）
function iconOverflowRoom(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 3.6) * 3;
  const box = (x, y, w, h, rot = 0, col = '#d9a466') =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="${col}" stroke="#7a5124" stroke-width="4"/>
      <line x1="${-w / 2 + 4}" y1="0" x2="${w / 2 - 4}" y2="0" stroke="#f1d3a8" stroke-width="5"/>
      <line x1="0" y1="${-h / 2 + 4}" x2="0" y2="${h / 2 - 4}" stroke="#f1d3a8" stroke-width="5"/>
    </g>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-98" y="-58" width="196" height="122" rx="16" fill="#f7efe2" stroke="${C.ochre}" stroke-width="6"/>
    <line x1="-98" y1="42" x2="98" y2="42" stroke="${C.ochreSoft}" stroke-width="6"/>
    <rect x="44" y="-42" width="38" height="34" rx="6" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    ${box(-48, 22, 66, 48, 0, '#d8a160')}
    ${box(24, 24, 72, 46, 0, '#e3b479')}
    ${box(-18, -20, 62, 42, -5, '#cfa062')}
    ${box(44, -18, 54, 40, 8, '#e0ac6d')}
    ${box(-64, -22, 44, 38, -12, '#e6bd88')}
    ${box(4, -56, 56, 38, wob + 6, '#d99a52')}
    <path d="M -88 -58 L -76 -72 M -72 -62 L -64 -76 M 78 -56 L 92 -68" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// アイコン4：ほっとするなかよし（チャレンジ①用）
function iconCozyFriends(cx, cy, t, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="48" rx="116" ry="24" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>
    ${friendSvg(-44, 4, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'laugh', arm: 'down', s: 0.88 })}
    ${friendSvg(44, 4, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: 'smile', arm: 'down', s: 0.88 })}
    ${heartSvg(0, -56 + Math.sin(t * 3.5) * 4, 0.65, '#eb728c', 0.95)}
    <g transform="translate(96 -34)">
      <rect x="-38" y="-22" width="76" height="44" rx="22" fill="#fff" stroke="${C.gold}" stroke-width="4"/>
      ${text(0, 2, 'ほっ', { size: 26, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// アイコン5：おうちのひとにクイズ（チャレンジ②用）
function iconFamilyQuiz(cx, cy, t, s = 1) {
  const pulse = Math.sin(t * 4) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="52" rx="118" ry="20" fill="${C.blueSoft}" opacity="0.8"/>
    ${friendSvg(-62, -2, t, { style: 'girl', shirt: C.blueUi, hair: '#5a3d2e', mood: 'smile', arm: 'down', s: 1.00 })}
    ${friendSvg(62, 12, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'laugh', arm: 'cheer', s: 0.78 })}
    <g transform="translate(10 ${(-64 + pulse).toFixed(1)})">
      <rect x="-34" y="-24" width="68" height="46" rx="20" fill="${C.gold}" stroke="#fff" stroke-width="4"/>
      <path d="M 10 20 L 22 33 L 24 16 Z" fill="${C.gold}"/>
      ${text(0, 1, '？', { size: 34, w: 900, fill: '#fff', ls: 0 })}
    </g>
  </g>`;
}

// 点線のこころのカベ（えんりょバリア）＋ふわっと消えるエフェクト
function heartBarrierSvg(cx, cy, t, { appear = 1, dissolve = 0 } = {}) {
  if (appear <= 0.01) return '';
  const vis = appear * (1 - dissolve);
  let out = '';
  // バリア本体（消えるときに少し縮んでうすくなる）
  if (vis > 0.02) {
    const scY = lerp(0.2, 1.0, appear) * lerp(1.0, 0.86, dissolve);
    const scX = lerp(0.85, 1.0, appear) * lerp(1.0, 1.08, dissolve);
    const w = 176, h = 276;
    out += `<g transform="translate(${cx} ${cy}) scale(${scX.toFixed(3)} ${scY.toFixed(3)})" opacity="${clamp(vis).toFixed(2)}">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="28" fill="rgba(130, 178, 212, 0.24)" stroke="${C.blueUi}" stroke-width="7" stroke-dasharray="16 12"/>
      <line x1="${-w / 2 + 16}" y1="-60" x2="${w / 2 - 16}" y2="-60" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="10 10" opacity="0.55"/>
      <line x1="${-w / 2 + 16}" y1="60" x2="${w / 2 - 16}" y2="60" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="10 10" opacity="0.55"/>
      <rect x="-78" y="-44" width="156" height="88" rx="18" fill="rgba(255,250,240,0.92)" stroke="${C.blueSoft}" stroke-width="3"/>
      ${text(0, -14, 'こころの カベ', { size: 22, w: 900, fill: C.blueUi, ls: 0.02 })}
      ${text(0, 20, '（えんりょ）', { size: 22, w: 700, fill: C.muted, ls: 0.02 })}
    </g>`;
  }
  // 消える瞬間のきらきら粒＋ふわっと泡
  if (dissolve > 0.02 && dissolve < 0.98) {
    const sp = Math.sin(dissolve * Math.PI);
    const pts = [
      [-82, -98], [84, -92], [-96, -18], [94, -12],
      [-74, 82], [78, 86], [0, -112], [0, 110],
      [-42, -48], [44, 44], [-38, 48], [46, -50],
    ];
    pts.forEach(([px, py], i) => {
      const spread = 1 + dissolve * 1.1;
      const sx = cx + px * spread;
      const sy = cy + py * spread - dissolve * 24;
      const col = i % 3 === 0 ? C.gold : i % 3 === 1 ? '#eb728c' : '#7fc8eb';
      if (i % 2 === 0) {
        out += sparkleStar(sx, sy, (10 + (i % 3) * 5) * sp, col, sp);
      } else {
        out += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(7 + (i % 3) * 4) * sp}" fill="${col}" opacity="${(sp * 0.85).toFixed(2)}"/>`;
      }
    });
  }
  return out;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qRot = Math.sin(t * 3.2) * 5;
    // メインの大きなカード：ことば＋ふたり＋ハート＋？のたて
    const miniScene = `<g transform="translate(0 70)">
      ${friendSvg(-185, 16, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'smile', arm: 'down', s: 0.90 })}
      ${friendSvg(185, 16, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: 'smile', arm: 'down', s: 0.90 })}
      ${heartSvg(-102, -52 + Math.sin(t * 3.5) * 4, 0.52, '#eb728c', 0.92)}
      ${heartSvg(102, -52 + Math.cos(t * 3.5) * 4, 0.52, '#eb728c', 0.92)}
      <g transform="translate(0 2) rotate(${(Math.sin(t * 2.8) * 3).toFixed(1)})">
        <path d="M 0 -56 L 50 -36 L 44 14 C 40 44 18 62 0 70 C -18 62 -40 44 -44 14 L -50 -36 Z" fill="${C.goldSoft}" stroke="${C.redUi}" stroke-width="6" stroke-dasharray="12 8" stroke-linejoin="round"/>
        ${text(0, 6, '？', { size: 56, w: 900, fill: C.redUi, ls: 0 })}
      </g>
    </g>`;
    out += pop(
      card(1360, 470, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの いいまわし', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: 0, y: -194 }) +
      rubyText(0, -60, '「気が置けない」', 'きがおけない', { size: 86, rubySize: 28, fill: C.accent }) +
      miniScene +
      text(0, 190, 'なかがいい いみ？ それとも こわい いみ？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 395);

    // うさぎのみみ(S)が登場して質問！
    out += kidShow('S', t, 330, 845, { s: 0.50, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 665, 730, 392, 705, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: qRot }),
      t, cue(1) + 0.3, 1565, 275);
    return out;
  },
});

// ---------- 2. 3たくクイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「気が置けない」は どんな いみ？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'とっても なかよしな あいて', 'えんりょ しなくて いい', iconFriendsHighFive(0, -36, t, 0.94)],
      ['2', 'ちょっと こわい あいて', 'ゆだん できない', iconNervousAlert(0, -34, t, 0.98)],
      ['3', 'おく ばしょが ない おへや', 'にもつが いっぱい！', iconOverflowRoom(0, -34, t, 0.96)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 360 + i * 600, cy = 480;
      const inner = card(535, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-160" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -158, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, label, { size: 35, w: 900, fill: C.ink }) +
        text(0, 152, sub, { size: 28, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 754, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 798, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. こころのカベ（えんりょバリア）が きえる 図解！ ----------
SCENES.push({
  id: 'barrier_sim',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const appear = eo(prog(t, cue(1), 0.9));
    const dissolve = eio(prog(t, cue(3) + 0.35, 1.35));
    const approach = eo(prog(t, cue(4) - 0.15, 1.35));
    const p2 = prog(t, cue(3) + 0.1, 0.55);

    // 左：図解ステージ（x: 75..1145, y: 165..820, 中心 610, 492）
    const stageBg = mix('#f3f6fa', '#fff8ea', p2);
    const stageStroke = mix(C.blueSoft, C.accentSoft, p2);
    let stage = `<rect x="75" y="165" width="1070" height="655" rx="34" fill="${stageBg}" stroke="${stageStroke}" stroke-width="6" filter="url(#shadow)"/>`;

    // ステージ上部の見出し（Phase 1 → Phase 2）
    if (p2 < 0.99) {
      stage += g(
        `<rect x="-410" y="-48" width="820" height="96" rx="48" fill="#fff" stroke="${C.blueSoft}" stroke-width="4"/>` +
        rubyText(-205, 14, '「気を置く」', 'きを おく', { size: 40, rubySize: 16, fill: C.blueUi }) +
        text(135, 10, '＝ えんりょの カベを おく', { size: 32, w: 900, fill: C.ink }),
        { x: 610, y: 236, o: 1 - p2 });
    }
    if (p2 > 0.01) {
      stage += g(
        `<rect x="-445" y="-48" width="890" height="96" rx="48" fill="#fff" stroke="${C.accentSoft}" stroke-width="4"/>` +
        rubyText(-225, 14, '「気が置けない」', 'きが おけない', { size: 40, rubySize: 16, fill: C.accent }) +
        text(155, 10, '＝ カベが きえて ゼロ！', { size: 32, w: 900, fill: C.accent }),
        { x: 610, y: 236, o: p2 });
    }

    // やわらかい足元のカーペット
    stage += `<ellipse cx="610" cy="692" rx="430" ry="50" fill="${mix('#e4edf5', '#f9ebd2', p2)}"/>`;

    // 状態メッセージ（y = 336：キャラの頭より上）
    const shyMsgO = appear * (1 - prog(t, cue(3), 0.45));
    if (shyMsgO > 0.01) {
      stage += g(badge('ちょっと きんちょう…', { fill: '#eef4f9', color: C.blueUi, size: 30, pad: 26 }), { x: 610, y: 336, o: shyMsgO });
    }
    const zeroMsgO = win(t, cue(3) + 0.7, cue(4) + 1.1, 0.35);
    if (zeroMsgO > 0.01) {
      stage += g(badge('ふわっ… ゼロ！', { fill: C.gold, color: C.ink, size: 34, pad: 30 }), { x: 610, y: 336, o: zeroMsgO });
    }
    const happyMsgO = prog(t, cue(4) + 0.8, 0.5);
    if (happyMsgO > 0.01) {
      stage += g(badge('リラックス！ なんでも はなせる なかよし！', { fill: '#eb728c', color: '#fff', size: 30, pad: 28 }), { x: 610, y: 336, o: happyMsgO });
    }

    // ふたりの友だち（離れて緊張 → カベが消えてぴょんと近づく！）
    const xL = lerp(320, 488, approach);
    const xR = lerp(900, 732, approach);
    const hopL = approach > 0.05 ? Math.abs(Math.sin(t * 7.5)) * (approach < 0.98 ? 28 : 10) : 0;
    const hopR = approach > 0.05 ? Math.abs(Math.sin(t * 7.5 + 1.1)) * (approach < 0.98 ? 28 : 10) : 0;
    const fMood = dissolve > 0.45 ? 'laugh' : appear > 0.3 ? 'shy' : 'smile';
    const armL = approach > 0.65 ? 'highfiveR' : appear > 0.3 && dissolve < 0.5 ? 'shy' : 'down';
    const armR = approach > 0.65 ? 'highfiveL' : appear > 0.3 && dissolve < 0.5 ? 'shy' : 'down';
    stage += friendSvg(xL, 612, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: fMood, arm: armL, s: 1.38, hop: hopL });
    stage += friendSvg(xR, 612, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: fMood, arm: armR, s: 1.38, hop: hopR });

    // こころのカベ（えんりょバリア）
    stage += heartBarrierSvg(610, 550, t, { appear, dissolve });

    // なかよしになったときの浮かぶピンクのハート
    const heartO = prog(t, cue(4) + 0.2, 0.6);
    if (heartO > 0.01) {
      const float1 = Math.sin(t * 3.4) * 10;
      const float2 = Math.cos(t * 3.8) * 10;
      stage += heartSvg(610, 452 + float1, 0.92, '#eb728c', heartO);
      stage += heartSvg(542, 490 + float2, 0.56, '#f295aa', heartO * 0.92);
      stage += heartSvg(678, 486 - float1, 0.56, '#f295aa', heartO * 0.92);
      stage += sparkleStar(610, 524, 18 * (0.9 + 0.15 * Math.sin(t * 6)), C.gold, heartO);
    }

    // ステージ下部のまとめ一言
    if (p2 < 0.99) {
      stage += g(text(610, 774, 'えんりょ して こころの あいだに カベを つくるよ', { size: 28, w: 700, fill: C.muted }), { o: appear * (1 - p2) });
    }
    if (p2 > 0.01) {
      stage += g(text(610, 774, 'カベを おかなくて いいから、ほっ と できる なかよし！', { size: 28, w: 900, fill: C.accent }), { o: p2 });
    }
    out += stage;

    // 右パネル（中心 x = 1525）
    if (p2 < 0.99) {
      out += g(
        pop(badge('① きを おく ＝ えんりょ する', { fill: C.blueUi, size: 30, pad: 24 }), t, cue(0), 1525, 200) +
        pop(card(630, 245, { stroke: C.blueSoft, sw: 6 }) +
          text(0, -68, 'はじめまして の とき…', { size: 30, w: 700, fill: C.muted }) +
          text(0, -4, 'こころの カベを おく', { size: 42, w: 900, fill: C.blueUi }) +
          text(0, 62, 'すこし きんちょう しちゃうよね', { size: 28, w: 700, fill: C.ink }),
          t, cue(1), 1525, 385),
        { o: 1 - p2 });
    }
    if (p2 > 0.01) {
      out += g(
        pop(badge('② きが おけない ＝ カベなし！', { fill: C.accent, size: 30, pad: 24 }), t, cue(3), 1525, 200) +
        pop(card(630, 245, { stroke: C.accentSoft, sw: 6 }) +
          text(0, -68, 'カベが ふわっと きえて…', { size: 30, w: 700, fill: C.muted }) +
          text(0, -4, 'えんりょ ゼロの なかよし！', { size: 40, w: 900, fill: C.accent }) +
          text(0, 62, 'なんでも はなせて ほっ と するよ', { size: 28, w: 700, fill: C.ink }),
          t, cue(3) + 0.15, 1525, 385),
        { o: p2 });
    }

    // しばいぬのまめ(B)が登場してリアクション！
    out += kidShow('B', t, 1745, 835, { s: 0.54, start: cue(4) + 0.25, n: 0, bubble: false });
    out += talkBubble('B', 1425, 665, 1685, 685, 34);
    return out;
  },
});

// ---------- 4. はかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも「へえ！」の ひみつ）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 152);

    // 左カード：ことばのしくみ（「気を置く」→ だから「気が置けない」）
    const hiLeft = prog(t, cue(3), 0.45);
    const leftCard = card(830, 535, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ことばの しくみ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -214 }) +
      `<rect x="-370" y="-160" width="740" height="150" rx="22" fill="#fff" stroke="${C.blueSoft}" stroke-width="5"/>` +
      rubyText(0, -98, '「気を置く」', 'きを おく', { size: 46, rubySize: 18, fill: C.blueUi }) +
      text(0, -38, '＝ えんりょ して カベを つくる こと', { size: 30, w: 900, fill: C.ink }) +
      arrow(0, -4, 0, 46, { color: C.ochre, width: 10, head: 22, progress: eo(prog(t, cue(0) + 0.6, 0.7)) }) +
      g(badge('だから！', { fill: C.gold, color: C.ink, size: 24, pad: 18 }), { x: 112, y: 20 }) +
      `<rect x="-370" y="54" width="740" height="170" rx="22" fill="#fff" stroke="${hiLeft > 0.2 ? C.accent : C.accentSoft}" stroke-width="${hiLeft > 0.2 ? 7 : 5}"/>` +
      rubyText(0, 122, '「気が置けない」', 'きが おけない', { size: 48, rubySize: 19, fill: C.accent }) +
      text(0, 188, '＝ カベを おかなくて いい！（なかよし）', { size: 30, w: 900, fill: C.accent });
    out += pop(leftCard, t, cue(0), 515, 495);

    // 右カード：おとなもよく逆に覚えている！（文化庁の調査・本当はほめことば）
    const rightCard = card(770, 395, { fill: '#fff', stroke: C.redSoft, sw: 6 }) +
      g(badge('おとなも よく ぎゃくに おぼえている！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -144 }) +
      `<rect x="-345" y="-92" width="690" height="78" rx="18" fill="#fdf2ef" stroke="${C.redSoft}" stroke-width="4"/>` +
      `<circle cx="-298" cy="-53" r="24" fill="${C.redUi}"/>` +
      text(-298, -51, '×', { size: 34, w: 900, fill: '#fff', ls: 0 }) +
      text(18, -51, '「ゆだん できない（こわい）」じゃない！', { size: 29, w: 900, fill: C.redUi }) +
      `<rect x="-345" y="4" width="690" height="84" rx="18" fill="#eef8f4" stroke="${C.accentSoft}" stroke-width="5"/>` +
      `<circle cx="-298" cy="46" r="24" fill="${C.accent}"/>` +
      text(-298, 48, '◎', { size: 30, w: 900, fill: '#fff', ls: 0 }) +
      text(20, 48, 'ほんとうは ほめことば（いい いみ）！', { size: 31, w: 900, fill: C.accent }) +
      text(0, 138, 'ぶんかちょうの ちょうさでも まちがえやすい だいひょう！', { size: 23, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(1) - 0.1, 1415, 430);

    // ふくろうのはかせ(K)登場！
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(3), n: 0, bubble: false });
    out += talkBubble('K', 1345, 735, 1672, 725, 35);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(2) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1360, 198, { stroke: C.accentSoft, sw: 6 }) +
        `<circle cx="-580" cy="0" r="52" fill="${C.accent}"/>` +
        text(-580, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        iconFriendsHighFive(-425, 4, t, 0.58) +
        text(-295, -20, 'とっても なかよしな あいて', { size: 54, w: 900, anchor: 'start', fill: C.ink }) +
        text(-295, 44, 'えんりょ しなくて いい あいて', { size: 34, w: 700, anchor: 'start', fill: C.muted }),
        t, 0.2, 960, 355);
      // 「せいかい！」の赤丸は 1 の丸（960 - 580 = 380, 355）にぴったり中心を合わせる
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -126, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['こころの カベが ない', C.blueUi],
        ['ほっ と できる なかよし', C.accent],
        ['ほんとうは いい いみ！', C.gold],
      ], t, 960, 625, { size: 36, gap: 32, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(2) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(2), 960, 154);
      // チャレンジカード1：ほっとするひとを思い浮かべよう
      b += pop(card(760, 330, { stroke: C.accentSoft, sw: 6 }) +
        iconCozyFriends(0, -58, t, 0.84) +
        text(0, 38, '① いっしょにいると「ほっ」とする ひとを', { size: 30, w: 900, fill: C.ink }) +
        text(0, 88, 'おもいうかべてみよう！', { size: 34, w: 900, fill: C.accent }) +
        text(0, 134, 'かぞくや おともだち、だれが うかんだかな？', { size: 24, w: 700, fill: C.muted }),
        t, cue(3), 535, 408);
      // チャレンジカード2：おうちのひとにクイズを出そう
      b += pop(card(760, 330, { stroke: C.redSoft, sw: 6 }) +
        iconFamilyQuiz(0, -56, t, 0.82) +
        text(0, 38, '② おうちのひとに クイズを だそう！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 88, '「気が置けないって いい いみ？ わるい いみ？」', { size: 27, w: 900, fill: C.redUi }) +
        text(0, 134, 'おうちのひとが「へえ！」って おどろくよ', { size: 24, w: 700, fill: C.muted }),
        t, cue(4), 1385, 408);
      // うさぎのみみ(S)が登場！（耳の先がカード下端 573 にかぶらない位置）
      b += kidShow('S', t, 1775, 845, { s: 0.50, start: cue(4) + 0.2, n: 0, bubble: false });
      b += talkBubble('S', 1365, 725, 1715, 705, 38);
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 6. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO + ' ｜ きがおけない', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 552, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, 'さんこうしりょう・しゅってんは がいようらんに まとめています', { size: 30, w: 700, fill: '#cce7dc' }), { x: 960, y: 685, o: prog(t, 1.6, 0.5) });
    const [kL, kR] = END_SWAP ? ['B', 'S'] : ['S', 'B'];
    out += kidShow(kL, t, 175, 1060, { s: 0.56, start: 0.8, n: 0, bubble: false });
    out += kidShow(kR, t, 365, 1060, { s: 0.56, start: 1.0, n: 1, bubble: false });
    out += pop(owl(NOW.t, { holdBook: true }), t, 1.2, 1650, 1045, { s: 0.78 });
    const headTop = w => 1060 - KID_HEAD[w][0] * 0.56, face = w => 1060 - KID_HEAD[w][2] * 0.56;
    out += talkBubble(kL, 210, headTop(kL) - 110, 185, headTop(kL) - 8) + talkBubble(kR, 635, face(kR), 430, face(kR));
    out += `<rect width="1920" height="1080" fill="#000" opacity="${prog(t, D - 1.0, 1.0)}"/>`;
    return out;
  },
});

// ---------- 描く ----------
const svg = document.getElementById('stage');
const capEl = document.querySelector('#cap span');
function sceneDur(i) { return window.TL ? TL.scenes[i].dur : 10; }
function show(i, t) {
  const sc = SCENES[i];
  const D = sceneDur(i);
  NOW = { i, t };
  const edge = i === 0 ? 1 - prog(t, D - 0.3, 0.3) : i === SCENES.length - 1 ? prog(t, 0, 0.3) : Math.min(prog(t, 0, 0.3), 1 - prog(t, D - 0.3, 0.3));
  svg.innerHTML = DEFS + sc.draw(t) + (edge < 1 ? `<rect width="1920" height="1080" fill="${C.paper}" opacity="${1 - edge}"/>` : '');
  const L = SL().find(l => l.who === 'N' && l.text && t >= l.start - 0.15 && t < l.end + 0.35);
  capEl.textContent = L ? L.text : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
