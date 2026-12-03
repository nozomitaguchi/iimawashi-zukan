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
const TOPIC = '取らぬ狸の皮算用';
const EPISODE_NO = 'No.034';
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
// みぢかなことば図鑑 第34話：「取らぬ狸の皮算用」って、どうしてまだ数えちゃダメなの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第34話 専用のSVGパーツ ----------

// かわいいタヌキ（中心=おなか辺り、dir: 1=右向き, -1=左向き, ghost: 点線のまぼろしモード）
function tanukiSvg(cx, cy, t, { s = 1, dir = 1, ghost = false, run = false, leaf = false, seed = 0 } = {}) {
  const fur = ghost ? '#efe4d2' : '#9c7853';
  const mask = ghost ? '#c8bca8' : '#4f3a29';
  const belly = ghost ? '#faf5ec' : '#efe2cc';
  const line = ghost ? '#8c7e6a' : '#4a3529';
  const dash = ghost ? ' stroke-dasharray="7 5"' : '';
  const bob = run ? -Math.abs(Math.sin(t * 10 + seed)) * 12 : Math.sin(t * 2.6 + seed) * 2.5;
  const tailWag = Math.sin(t * (run ? 11 : 4) + seed) * 12;

  return `<g transform="translate(${cx.toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${dir * s} ${s})"${ghost ? ' opacity="0.72"' : ''}>
    <!-- しましまの大きなしっぽ -->
    <g transform="translate(-32 22) rotate(${tailWag.toFixed(1)})">
      <ellipse cx="-24" cy="-6" rx="28" ry="15" fill="${fur}" stroke="${line}" stroke-width="4"${dash} transform="rotate(-18 -24 -6)"/>
      <path d="M -30 -16 L -22 6 M -16 -18 L -10 4" stroke="${mask}" stroke-width="6" stroke-linecap="round"/>
    </g>
    <!-- 足 -->
    <ellipse cx="-16" cy="54" rx="14" ry="9" fill="${mask}" stroke="${line}" stroke-width="3.5"${dash}/>
    <ellipse cx="18" cy="54" rx="14" ry="9" fill="${mask}" stroke="${line}" stroke-width="3.5"${dash}/>
    <!-- まるいからだ＆ぽんぽこおなか -->
    <ellipse cx="0" cy="24" rx="34" ry="34" fill="${fur}" stroke="${line}" stroke-width="4.5"${dash}/>
    <ellipse cx="4" cy="28" rx="22" ry="24" fill="${belly}"/>
    <!-- 小さな手 -->
    <ellipse cx="-28" cy="18" rx="10" ry="8" fill="${mask}" stroke="${line}" stroke-width="3"${dash}/>
    <ellipse cx="28" cy="18" rx="10" ry="8" fill="${mask}" stroke="${line}" stroke-width="3"${dash}/>
    <!-- まるいみみ -->
    <circle cx="-30" cy="-46" r="14" fill="${mask}" stroke="${line}" stroke-width="4"${dash}/>
    <circle cx="30" cy="-46" r="14" fill="${mask}" stroke="${line}" stroke-width="4"${dash}/>
    <!-- あたま -->
    <ellipse cx="0" cy="-22" rx="40" ry="34" fill="${fur}" stroke="${line}" stroke-width="4.5"${dash}/>
    <!-- たぬき模様のアイマスク -->
    <ellipse cx="-15" cy="-24" rx="15" ry="12" fill="${mask}"/>
    <ellipse cx="17" cy="-24" rx="15" ry="12" fill="${mask}"/>
    <!-- ほっぺ・鼻先 -->
    <ellipse cx="2" cy="-10" rx="16" ry="12" fill="${belly}"/>
    <ellipse cx="4" cy="-15" rx="6" ry="4.2" fill="${line}"/>
    <path d="M -5 -7 Q 4 -1 13 -7" fill="none" stroke="${line}" stroke-width="3.2" stroke-linecap="round"/>
    <!-- 目 -->
    <circle cx="-13" cy="-24" r="5" fill="#fff"/>
    <circle cx="-12" cy="-24" r="2.8" fill="#1e1d19"/>
    <circle cx="19" cy="-24" r="5" fill="#fff"/>
    <circle cx="20" cy="-24" r="2.8" fill="#1e1d19"/>
    <!-- あたまのはっぱ（お好みで） -->
    ${leaf ? `<g transform="translate(0 -58) rotate(-14)">
      <path d="M -22 4 Q 0 -16 24 0 Q 2 14 -22 4 Z" fill="#63a86b" stroke="#4a3529" stroke-width="3"/>
      <line x1="-18" y1="3" x2="18" y2="0" stroke="#3c7344" stroke-width="2.5"/>
    </g>` : ''}
  </g>`;
}

// キラキラ小判コイン
function coinSvg(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="0" rx="18" ry="26" fill="${C.gold}" stroke="#9a6714" stroke-width="3.5"/>
    <ellipse cx="0" cy="0" rx="11" ry="18" fill="#fae08c" stroke="#c98e22" stroke-width="2"/>
    <line x1="-6" y1="0" x2="6" y2="0" stroke="#9a6714" stroke-width="3"/>
  </g>`;
}

// 大きなかご（空っぽかご：パカッと蓋が開く）
function emptyBasketSvg(cx, cy, { s = 1, openP = 1 } = {}) {
  const lidAng = -lerp(0, 52, eo(clamp(openP)));
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- かご本体 -->
    <path d="M -78 -10 L 78 -10 L 62 74 Q 0 88 -62 74 Z" fill="#d9a566" stroke="#5c3a1e" stroke-width="5" stroke-linejoin="round"/>
    <!-- 編み目 -->
    <line x1="-70" y1="18" x2="70" y2="18" stroke="#9e6d36" stroke-width="4"/>
    <line x1="-65" y1="46" x2="65" y2="46" stroke="#9e6d36" stroke-width="4"/>
    <line x1="-26" y1="-8" x2="-20" y2="76" stroke="#9e6d36" stroke-width="3.5"/>
    <line x1="26" y1="-8" x2="20" y2="76" stroke="#9e6d36" stroke-width="3.5"/>
    <!-- 内側の暗がり（からっぽ！） -->
    <ellipse cx="0" cy="-10" rx="78" ry="18" fill="#6b4a2b" stroke="#5c3a1e" stroke-width="4.5"/>
    <!-- ひらく蓋 -->
    <g transform="translate(-76 -12) rotate(${lidAng.toFixed(1)})">
      <ellipse cx="76" cy="0" rx="80" ry="18" fill="#e5b87e" stroke="#5c3a1e" stroke-width="4.5"/>
      <ellipse cx="76" cy="-14" rx="18" ry="8" fill="#c78e4e" stroke="#5c3a1e" stroke-width="3.5"/>
    </g>
  </g>`;
}

// そろばんアイコン（算用＝計算の説明用）
function abacusSvg(cx, cy, s = 1) {
  let rods = '';
  for (let i = 0; i < 5; i++) {
    const rx = -64 + i * 32;
    const upY = i % 2 === 0 ? -24 : -34;
    const loY = i % 2 === 0 ? 12 : 24;
    rods += `<line x1="${rx}" y1="-48" x2="${rx}" y2="48" stroke="#8a623c" stroke-width="4"/>` +
      `<ellipse cx="${rx}" cy="${upY}" rx="12" ry="8" fill="${C.gold}" stroke="#5c3a1e" stroke-width="2.5"/>` +
      `<ellipse cx="${rx}" cy="${loY}" rx="12" ry="8" fill="${C.ochre}" stroke="#5c3a1e" stroke-width="2.5"/>` +
      `<ellipse cx="${rx}" cy="${loY + 18}" rx="12" ry="8" fill="${C.ochre}" stroke="#5c3a1e" stroke-width="2.5"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-98" y="-54" width="196" height="108" rx="12" fill="#fbf2df" stroke="#5c3a1e" stroke-width="7"/>
    ${rods}
    <line x1="-96" y1="-10" x2="96" y2="-10" stroke="#5c3a1e" stroke-width="7"/>
  </g>`;
}

// たまごとヒヨコ（英語のことわざ用）
function eggChickSvg(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- たまご3つ -->
    <g transform="translate(-76 8)">
      <ellipse cx="-26" cy="4" rx="18" ry="24" fill="#fff8eb" stroke="#6b4827" stroke-width="3.5"/>
      <ellipse cx="4" cy="0" rx="19" ry="25" fill="#fff8eb" stroke="#6b4827" stroke-width="3.5"/>
      <ellipse cx="32" cy="6" rx="17" ry="23" fill="#fff8eb" stroke="#6b4827" stroke-width="3.5"/>
      <text x="4" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="${C.muted}">まだ たまご</text>
    </g>
    <text x="2" y="10" text-anchor="middle" font-size="34" font-weight="900" fill="${C.ochre}">→</text>
    <!-- まぼろしヒヨコ -->
    <g transform="translate(86 ${(4 + wob).toFixed(1)})" opacity="0.82">
      <circle cx="0" cy="-2" r="24" fill="#fae06b" stroke="#6b4827" stroke-width="3.5" stroke-dasharray="6 4"/>
      <circle cx="-7" cy="-8" r="3" fill="#4a3529"/>
      <circle cx="7" cy="-8" r="3" fill="#4a3529"/>
      <polygon points="0,-2 -6,4 6,4" fill="#e87a3b"/>
      <text x="0" y="44" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">ヒヨコ？</text>
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1420, 344, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -128 }) +
      rubyText(0, 16, '「取らぬ狸の皮算用」', 'とらぬたぬき の かわざんよう', { size: 86, rubySize: 32, fill: C.accent }) +
      text(0, 118, 'まだ つかまえて いないのに、どうして かぞえちゃ ダメ？', { size: 36, w: 900, fill: C.redUi }),
      t, cue(0), 960, 336);

    // 左下：しばいぬのまめが登場！
    out += kidShow('B', t, 360, 832, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 715, 668, 425, 678, 42);

    // 右下：かわいいタヌキ＋からっぽのかご＋ワクワク小判
    out += pop(
      `<ellipse cx="1475" cy="768" rx="285" ry="40" fill="#e2eed5"/>` +
      emptyBasketSvg(1345, 705, { s: 0.85, openP: 0.25 }) +
      tanukiSvg(1560, 690, t, { s: 1.25, dir: -1, leaf: true, seed: 1 }) +
      coinSvg(1685, 625, 0.95),
      t, cue(1) + 0.15, 0, 0);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：まだ かぞえちゃ ダメな りゆうは？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 158);

    // 問題読み上げ中（空白ゼロ）
    const introO = win(t, 0.45, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(
        `<ellipse cx="960" cy="615" rx="390" ry="52" fill="#e5eed9"/>` +
        emptyBasketSvg(805, 535, { s: 1.15, openP: 0.6 }) +
        tanukiSvg(1125, 520, t, { s: 1.38, dir: -1, leaf: true, seed: 2 }) +
        text(960, 345, '？', { size: 120, w: 900, fill: C.redUi }),
        { o: introO }
      );
    }

    const cur = curLine();
    const cards = [
      ['1', 'おばけに ばけるから', 'かずを まちがえさせる', C.ochre,
        tanukiSvg(-34, -22, t, { s: 0.90, dir: 1, leaf: true, seed: 1 }) +
        text(106, -64, 'ドロロン！', { size: 24, w: 900, fill: C.ochre })],
      ['2', '1ぴきずつ の きまり', 'たくさん かぞえちゃ ダメ', C.blueUi,
        tanukiSvg(-52, -22, t, { s: 0.85, dir: 1, seed: 2 }) +
        g(badge('1ぴき だけ！', { fill: C.blueSoft, color: C.blueUi, size: 24, pad: 16 }), { x: 86, y: -32 })],
      ['3', 'とれなければ ゼロ！', 'まだ てに はいっていない', C.accent,
        emptyBasketSvg(-72, -22, { s: 0.64, openP: 1 }) +
        text(96, -24, '0ひき！', { size: 42, w: 900, fill: C.redUi })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 474;
      const inner = card(500, 424, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-154" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -152, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 108, l1, { size: 35, w: 900, fill: col }) +
        text(0, 158, l2, { size: 27, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });

    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 750, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 794, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 動く比喩図解：ゆめの予定 vs ほんとうのかご ----------
SCENES.push({
  id: 'gap_chart',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ゆめの よてい VS ほんとうの かご！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 144);

    // 左カード：あたまのなかの「ゆめの よてい」（点線タヌキ1..5＋キラキラ小判）
    let dreamItems = '';
    for (let k = 0; k < 5; k++) {
      const st = cue(1) + 0.6 + k * 0.55;
      const p = prog(t, st, 0.35);
      if (p <= 0) continue;
      const tx = -270 + k * 135;
      dreamItems += g(
        tanukiSvg(0, -18, t, { s: 0.72, dir: 1, ghost: true, seed: k }) +
        text(0, 44, `${k + 1}`, { size: 26, w: 900, fill: C.ochre }),
        { x: tx, y: -42, s: Math.max(back(p), 0.001) }
      );
    }
    // キラキラ小判の山（cue(2)で出現）
    let coins = '';
    if (t >= cue(2)) {
      const cp = prog(t, cue(2), 0.7);
      for (let k = 0; k < 5; k++) {
        coins += g(coinSvg(-110 + k * 55, 118, 0.82), { s: Math.max(back(prog(t, cue(2) + k * 0.12, 0.35)), 0.001) });
      }
      coins += g(badge('おおもうけ！ おいしいもの かおう！', { fill: C.gold, color: C.ink, size: 25, pad: 20 }), { x: 0, y: 186, o: cp });
    }
    const leftCard = card(810, 492, { fill: '#fffdf5', stroke: C.gold, sw: 6 }) +
      g(badge('あたまの なかの「ゆめの よてい」', { fill: C.gold, color: C.ink, size: 26, pad: 22 }), { x: 0, y: -194 }) +
      // 点線の妄想雲枠
      `<rect x="-355" y="-134" width="710" height="206" rx="34" fill="#fbf6ea" stroke="${C.gold}" stroke-width="4" stroke-dasharray="12 10"/>` +
      (t < cue(1) + 0.5 ? text(0, -32, 'いくつ とれるかな…？', { size: 32, w: 900, fill: C.muted }) : '') +
      dreamItems +
      coins;
    out += pop(leftCard, t, cue(0), 505, 456);

    // VS バッジ
    out += pop(`<circle r="38" fill="${C.redUi}" filter="url(#shadow)"/>` + text(0, 2, 'VS', { size: 30, w: 900, fill: '#fff' }), t, cue(0) + 0.25, 960, 456);

    // 右カード：ほんとうのかご（パカッと開けると 0ひき！タヌキは右の森へ逃げる！）
    const openP = prog(t, cue(3) + 0.2, 0.7);
    const runP = eo(prog(t, cue(4), 2.4));
    const runX = lerp(45, 275, runP);
    const rightCard = card(810, 492, { fill: '#fff8f5', stroke: C.redUi, sw: 6 }) +
      g(badge('ほんとうの いま（かごの なか）', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -194 }) +
      `<ellipse cx="-145" cy="112" rx="165" ry="24" fill="#e8dfd0"/>` +
      emptyBasketSvg(-145, 36, { s: 1.06, openP }) +
      (openP > 0.65 ? pop(badge('からっぽ！ 0ひき', { fill: C.redUi, size: 30, pad: 22 }), t, cue(3) + 0.7, -145, -124) : '') +
      // 森の木と右へ逃げていく本物のタヌキ（dir=1 で進行方向と一致！）
      tree(295, 92, 0.75, '#599660') +
      tree(340, 100, 0.62, '#68a46c') +
      (t >= cue(4) - 0.1
        ? g(tanukiSvg(runX, 34, t, { s: 0.96, dir: 1, run: runP < 0.95, leaf: true, seed: 3 }) +
            text(runX - 10, -48, 'ぴょんぴょん！', { size: 24, w: 900, fill: C.accent }),
            { o: prog(t, cue(4) - 0.1, 0.25) })
        : '') +
      g(
        text(0, 186, 'ほんものは まだ もり の なか！', { size: 29, w: 900, fill: C.redUi }),
        { o: prog(t, cue(4) + 0.5, 0.4) }
      );
    out += pop(rightCard, t, cue(0) + 0.15, 1415, 456);

    // 下段：予定 vs 現実のギャップ比較バー（y = 758）
    const gapO = prog(t, cue(5) - 0.15, 0.45);
    if (gapO > 0) {
      out += g(
        card(1720, 114, { fill: '#fff', stroke: C.accentSoft, sw: 5 }) +
        text(-780, -22, 'よてい', { size: 26, w: 900, fill: C.ochre, anchor: 'start' }) +
        `<rect x="-660" y="-38" width="460" height="32" rx="12" fill="${C.gold}"/>` +
        text(-178, -22, '5ひき', { size: 28, w: 900, fill: C.ochre, anchor: 'start' }) +
        text(-780, 26, 'ほんとう', { size: 26, w: 900, fill: C.redUi, anchor: 'start' }) +
        `<rect x="-660" y="10" width="22" height="32" rx="10" fill="${C.redUi}"/>` +
        text(-620, 26, '0ひき！', { size: 28, w: 900, fill: C.redUi, anchor: 'start' }) +
        text(430, 2, 'まだ てに はいっていない ものは 0 と おなじ！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 768, o: gapO }
      );
    }
    return out;
  },
});

// ---------- 4. 語源のひみつ＆親も「へえ！」（算用＋英語のことわざ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（「さんよう」と えいごの ことわざ）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 146);

    // 左カード：「算用（さんよう）」のひみつ＋そろばん
    const leftCard = card(830, 565, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('「かわざんよう」って なに？', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -224 }) +
      rubyText(0, -92, '算用', 'さんよう', { size: 92, rubySize: 30, fill: C.accent }) +
      g(
        text(0, 6, '＝ むかしの ことばで「けいさん する」こと！', { size: 31, w: 900, fill: C.ink }) +
        abacusSvg(0, 128, 1.15),
        { o: prog(t, cue(1) - 0.1, 0.45) }
      );
    out += pop(leftCard, t, cue(0), 515, 508);

    // 右上カード：親も「へえ！」まめちしき（英語の類句：卵とひよこ）
    const parentCard = card(790, 395, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」えいごの ことわざ', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -144 }) +
      eggChickSvg(0, -40, t, 1.05) +
      g(
        text(0, 68, '「たまごから うまれる まえに、ヒヨコを かぞえるな」', { size: 27, w: 900, fill: C.ink }) +
        text(0, 114, "Don't count your chickens before they hatch.", { size: 24, w: 700, fill: C.accent }) +
        text(0, 156, 'せかいじゅうに にた ことわざが あるんだよ！', { size: 24, w: 700, fill: C.muted }),
        { o: prog(t, cue(2) - 0.1, 0.45) }
      );
    out += pop(parentCard, t, cue(0) + 0.2, 1410, 412);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 840, { s: 0.60, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1305, 725, 1670, 722, 36);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(
        card(1420, 210) +
        `<circle cx="-615" cy="0" r="52" fill="${C.accent}"/>` +
        text(-615, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        emptyBasketSvg(-465, 2, { s: 0.65, openP: 1 }) +
        text(-355, -24, 'まだ てに はいっていないから、', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-355, 36, 'とれなければ ゼロに なっちゃうから！', { size: 44, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.65, 0.5);
      // 正解の赤丸は「3」の丸の中心 (960 - 615 = 345, 360) にぴったり
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 345, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['さんよう＝けいさん', C.ochre],
        ['よていと ほんとうは ちがう', C.redUi],
        ['まず やってから かぞえよう！', C.accent],
      ], t, 960, 622, { size: 35, gap: 28, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 158);
      // チャレンジカード1：まず さいごまで やりとげよう！
      b += pop(
        card(690, 365, { stroke: C.accentSoft, sw: 6 }) +
        `<rect x="-200" y="-118" width="400" height="118" rx="22" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4.5"/>` +
        checkMark(-124, -58, 0.52, C.accent) +
        text(36, -56, 'おかたづけ OK!', { size: 31, w: 900, fill: C.accent }) +
        text(0, 56, '① まずは さいごまで やりとげよう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 114, 'ごほうびの まえに おてつだい・おかたづけ', { size: 25, w: 700, fill: C.muted }),
        t, cue(1) + 0.8, 555, 434);
      // チャレンジカード2：「まず やってから、かぞえる！」
      b += pop(
        card(690, 365, { stroke: C.goldSoft, sw: 6 }) +
        g(badge('1. やる！', { fill: C.accent, size: 30, pad: 24 }), { x: -135, y: -68 }) +
        text(0, -66, '→', { size: 44, w: 900, fill: C.ochre }) +
        g(badge('2. かぞえる！', { fill: C.gold, color: C.ink, size: 30, pad: 24 }), { x: 145, y: -68 }) +
        text(0, 56, '②「やってから かぞえる！」が あいことば', { size: 29, w: 900, fill: C.ink }) +
        text(0, 114, 'ほんとうの うれしい けっかが まっているよ！', { size: 25, w: 700, fill: C.muted }),
        t, cue(2) + 0.4, 1325, 434);
      // 右下：うさぎのみみ登場！
      b += kidShow('S', t, 1730, 835, { s: 0.54, start: cue(2) + 0.8, n: 0, bubble: false });
      b += talkBubble('S', 1390, 712, 1675, 680, 35);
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
    out += g(badge(EPISODE_NO + ' ｜ とらぬたぬきの かわざんよう', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  // 1行が長い字幕（28文字こえ）は、2行のまま収まるように文字を少し小さくする（3行にしない）
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
