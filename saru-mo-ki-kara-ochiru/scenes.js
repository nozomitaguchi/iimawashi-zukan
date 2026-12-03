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
const TOPIC = '猿も木から落ちる';
const EPISODE_NO = 'No.010';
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
    (ruby ? text(x, y - size * 0.86, ruby, { size: rubySize, w: 700, fill: rubyFill, ls: 0.08 }) : '');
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
// みぢかなことば図鑑 第10話：「猿も木から落ちる」って、ほんとうに落ちることがあるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第10話 専用のSVGパーツ ----------

// かわいい絵本風おさるさん
function monkeySvg(x, y, { s = 1, rot = 0, mood = 'happy', lookX = 0, lookY = 0, armPose = 'normal', tailWag = 0, flip = 1 } = {}) {
  const twag = Math.sin(tailWag) * 10;
  // 腕のポーズ
  let arms = '';
  if (armPose === 'swing') {
    arms = `<path d="M -20 4 Q -36 -38 -18 -72" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="-18" cy="-74" r="9" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 22 6 Q 48 -6 56 -28" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="57" cy="-30" r="9" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (armPose === 'climb') {
    const sw = Math.sin(tailWag * 2.2) * 14;
    arms = `<path d="M -20 6 Q -44 ${-10 - sw} -34 ${-42 - sw}" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="-34" cy="${-44 - sw}" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 20 6 Q 44 ${-10 + sw} 34 ${-42 + sw}" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="34" cy="${-44 + sw}" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (armPose === 'wave') {
    arms = `<path d="M -22 8 Q -50 18 -46 38" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="-46" cy="40" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 22 4 Q 52 -14 60 -36" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="61" cy="-38" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (armPose === 'flail') {
    arms = `<path d="M -20 4 Q -52 -24 -58 -48" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="-59" cy="-50" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 20 4 Q 52 -24 58 -48" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="59" cy="-50" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (armPose === 'hug') {
    arms = `<path d="M -24 6 Q -34 26 -6 24" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <path d="M 24 6 Q 34 26 6 24" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>`;
  } else {
    arms = `<path d="M -22 8 Q -42 22 -34 40" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="-34" cy="42" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 22 8 Q 42 22 34 40" fill="none" stroke="#9e6238" stroke-width="14" stroke-linecap="round"/>
      <circle cx="34" cy="42" r="8.5" fill="#f7cfa8" stroke="#4a3529" stroke-width="3"/>`;
  }

  // 表情
  let eyes = '';
  let mouth = '';
  let extra = '';
  if (mood === 'happy') {
    eyes = `<circle cx="${-11 + lookX}" cy="${-30 + lookY}" r="4.8" fill="#2f221b"/>
      <circle cx="${11 + lookX}" cy="${-30 + lookY}" r="4.8" fill="#2f221b"/>
      <circle cx="${-12.5 + lookX}" cy="${-31.5 + lookY}" r="1.7" fill="#fff"/>
      <circle cx="${9.5 + lookX}" cy="${-31.5 + lookY}" r="1.7" fill="#fff"/>`;
    mouth = `<path d="M -9 -14 Q 0 -5 9 -14" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
  } else if (mood === 'proud' || mood === 'relieved') {
    eyes = `<path d="M -17 -29 Q -11 -36 -5 -29" fill="none" stroke="#2f221b" stroke-width="4" stroke-linecap="round"/>
      <path d="M 5 -29 Q 11 -36 17 -29" fill="none" stroke="#2f221b" stroke-width="4" stroke-linecap="round"/>`;
    mouth = `<path d="M -10 -14 Q 0 -4 10 -14" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>`;
    if (mood === 'relieved') {
      // 頭にちょこんと葉っぱ
      extra = `<g transform="translate(8 -58) rotate(-18)">
        <path d="M 0 0 Q 16 -14 28 -2 Q 14 12 0 0 Z" fill="#5cb874" stroke="#2e7045" stroke-width="2.5"/>
        <line x1="2" y1="0" x2="20" y2="-2" stroke="#2e7045" stroke-width="2"/>
      </g>`;
    }
  } else if (mood === 'surprise') {
    eyes = `<circle cx="-11" cy="-30" r="8" fill="#fff" stroke="#2f221b" stroke-width="3"/>
      <circle cx="11" cy="-30" r="8" fill="#fff" stroke="#2f221b" stroke-width="3"/>
      <circle cx="${-11 + lookX}" cy="${-30 + lookY}" r="3.4" fill="#2f221b"/>
      <circle cx="${11 + lookX}" cy="${-30 + lookY}" r="3.4" fill="#2f221b"/>`;
    mouth = `<ellipse cx="0" cy="-12" rx="6.5" ry="7.5" fill="#d95d39" stroke="#4a3529" stroke-width="2.5"/>`;
  } else if (mood === 'nervous') {
    eyes = `<circle cx="-11" cy="-29" r="4.5" fill="#2f221b"/>
      <circle cx="11" cy="-29" r="4.5" fill="#2f221b"/>
      <path d="M -18 -38 L -6 -35 M 18 -38 L 6 -35" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>`;
    mouth = `<path d="M -9 -12 Q -4 -16 0 -12 Q 4 -8 9 -12" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>`;
    extra = `<path d="M 32 -44 Q 38 -32 32 -26 Q 26 -32 32 -44 Z" fill="#7fc4e8" stroke="${C.blueUi}" stroke-width="2"/>`;
  } else if (mood === 'shiver') {
    eyes = `<path d="M -16 -33 L -6 -29 L -16 -25" fill="none" stroke="#2f221b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 16 -33 L 6 -29 L 16 -25" fill="none" stroke="#2f221b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    mouth = `<path d="M -10 -12 L -5 -15 L 0 -11 L 5 -15 L 10 -12" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s * flip).toFixed(3)} ${s.toFixed(3)})">
    <!-- くるんとしたしっぽ -->
    <path d="M 18 34 Q 54 ${30 + twag} 58 ${4 + twag} Q 60 ${-14 + twag} 44 ${-10 + twag}" fill="none" stroke="#8f552e" stroke-width="9" stroke-linecap="round"/>
    <!-- 後ろの足 -->
    <ellipse cx="-14" cy="48" rx="11" ry="8" fill="#f7cfa8" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="14" cy="48" rx="11" ry="8" fill="#f7cfa8" stroke="#4a3529" stroke-width="3.5"/>
    <!-- 胴体 -->
    <ellipse cx="0" cy="22" rx="26" ry="28" fill="#a8693c" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="25" rx="16" ry="18" fill="#f7e2c6"/>
    ${arms}
    <!-- 耳 -->
    <circle cx="-33" cy="-28" r="13" fill="#a8693c" stroke="#4a3529" stroke-width="3.8"/>
    <circle cx="-33" cy="-28" r="7.5" fill="#f7cfa8"/>
    <circle cx="33" cy="-28" r="13" fill="#a8693c" stroke="#4a3529" stroke-width="3.8"/>
    <circle cx="33" cy="-28" r="7.5" fill="#f7cfa8"/>
    <!-- 頭 -->
    <circle cx="0" cy="-27" r="31" fill="#a8693c" stroke="#4a3529" stroke-width="4"/>
    <!-- 頭のちょこんと毛 -->
    <path d="M -5 -57 Q 0 -67 6 -58" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <!-- 顔マスク（ピーナッツ形） -->
    <path d="M -22 -24 C -24 -42 -4 -44 0 -32 C 4 -44 24 -42 22 -24 C 24 -8 14 -2 0 -2 C -14 -2 -24 -8 -22 -24 Z" fill="#fbd8b8"/>
    <!-- ほっぺ -->
    <ellipse cx="-17" cy="-19" rx="5.5" ry="3.5" fill="${mood === 'shiver' ? '#9ed5ef' : '#f29c9c'}" opacity="0.65"/>
    <ellipse cx="17" cy="-19" rx="5.5" ry="3.5" fill="${mood === 'shiver' ? '#9ed5ef' : '#f29c9c'}" opacity="0.65"/>
    ${eyes}
    <!-- 小さな鼻 -->
    <ellipse cx="0" cy="-21" rx="2.6" ry="1.8" fill="#6b442a"/>
    ${mouth}
    ${extra}
  </g>`;
}

// かわいいちょうちょ
function butterflySvg(x, y, t, s = 1) {
  const flap = 0.45 + 0.55 * Math.abs(Math.cos(t * 13));
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">
    <g transform="scale(${flap.toFixed(2)} 1)">
      <ellipse cx="-16" cy="-10" rx="16" ry="12" transform="rotate(-22 -16 -10)" fill="${C.gold}" stroke="#7a5216" stroke-width="3"/>
      <ellipse cx="-13" cy="8" rx="11" ry="9" transform="rotate(18 -13 8)" fill="#f28b66" stroke="#7a5216" stroke-width="2.5"/>
      <ellipse cx="16" cy="-10" rx="16" ry="12" transform="rotate(22 16 -10)" fill="${C.gold}" stroke="#7a5216" stroke-width="3"/>
      <ellipse cx="13" cy="8" rx="11" ry="9" transform="rotate(-18 13 8)" fill="#f28b66" stroke="#7a5216" stroke-width="2.5"/>
    </g>
    <ellipse cx="0" cy="0" rx="3.5" ry="13" fill="#4a3529"/>
    <path d="M -2 -12 Q -8 -22 -12 -20 M 2 -12 Q 8 -22 12 -20" fill="none" stroke="#4a3529" stroke-width="2.2" stroke-linecap="round"/>
  </g>`;
}

// クイズ1番アイコン：木のしたでドキドキするサル
function iconQuiz1(cx, cy, t) {
  const bob = Math.sin(t * 4) * 2;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 大きな木の幹と葉っぱ -->
    <rect x="26" y="-58" width="44" height="122" rx="10" fill="#8b5a2b" stroke="#4a3529" stroke-width="4"/>
    <circle cx="48" cy="-64" r="46" fill="#4da167" stroke="#2e6b42" stroke-width="4"/>
    <circle cx="14" cy="-54" r="30" fill="#5cb874"/>
    <ellipse cx="0" cy="64" rx="105" ry="14" fill="#d9eee6"/>
    ${monkeySvg(-38, 12 + bob, { s: 0.78, mood: 'nervous', armPose: 'normal', tailWag: t * 2 })}
  </g>`;
}

// クイズ2番アイコン：えだでうっかりすべるサル＋「！」
function iconQuiz2(cx, cy, t) {
  const slip = Math.sin(t * 5) * 6;
  return `<g transform="translate(${cx} ${cy})">
    <path d="M -105 32 Q -20 10 95 26" fill="none" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/>
    <path d="M 55 20 Q 82 -6 96 6 Q 76 28 55 20 Z" fill="#5cb874" stroke="#2e6b42" stroke-width="3"/>
    ${monkeySvg(-6, -12 + slip * 0.5, { s: 0.80, rot: 14 + slip, mood: 'surprise', armPose: 'flail', tailWag: t * 5 })}
    <!-- かわいいビックリマーク！ -->
    <g transform="translate(76 -54) rotate(12)">
      <rect x="-8" y="-32" width="16" height="40" rx="8" fill="${C.redUi}"/>
      <circle cx="0" cy="20" r="9" fill="${C.redUi}"/>
    </g>
  </g>`;
}

// クイズ3番アイコン：さむくてブルブルするサル＋雪の結晶
function iconQuiz3(cx, cy, t) {
  const shiv = Math.sin(t * 28) * 3.5;
  const snow = (sx, sy, r) => `<g transform="translate(${sx} ${sy})" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round">
    <line x1="0" y1="${-r}" x2="0" y2="${r}"/><line x1="${-r}" y1="0" x2="${r}" y2="0"/>
    <line x1="${-r * 0.7}" y1="${-r * 0.7}" x2="${r * 0.7}" y2="${r * 0.7}"/>
    <line x1="${r * 0.7}" y1="${-r * 0.7}" x2="${-r * 0.7}" y2="${r * 0.7}"/>
  </g>`;
  return `<g transform="translate(${cx} ${cy})">
    <path d="M -100 36 Q 0 22 100 34" fill="none" stroke="#8b5a2b" stroke-width="16" stroke-linecap="round"/>
    <path d="M -92 28 Q -35 16 25 22 Q 65 26 94 26" fill="none" stroke="#e3f3fa" stroke-width="9" stroke-linecap="round"/>
    ${monkeySvg(shiv, -8, { s: 0.80, mood: 'shiver', armPose: 'hug', tailWag: t })}
    ${snow(-82, -48 + Math.sin(t * 2) * 5, 16)}
    ${snow(80, -40 + Math.cos(t * 2.4) * 5, 14)}
    ${snow(58, -72, 9)}
  </g>`;
}

// 弘法も筆の誤りアイコン（かわいい筆と半紙）
function iconBrush(cx, cy, t) {
  const sway = Math.sin(t * 3) * 4;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 半紙 -->
    <rect x="-78" y="-34" width="118" height="84" rx="10" fill="#fff" stroke="${C.ochreSoft}" stroke-width="5"/>
    <path d="M -56 -8 Q -30 -18 -8 -6 M -52 14 Q -24 22 -14 32" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <!-- ちょこっとインクのぽたっ（かわいいミス） -->
    <circle cx="14" cy="24" r="9" fill="${C.ink}" opacity="0.82"/>
    <circle cx="24" cy="14" r="3.5" fill="${C.ink}" opacity="0.65"/>
    <!-- ふで -->
    <g transform="translate(52 -6) rotate(${28 + sway})">
      <rect x="-9" y="-56" width="18" height="72" rx="7" fill="#c98e4b" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-10" y="10" width="20" height="12" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
      <path d="M -9 22 Q -12 42 0 54 Q 12 42 9 22 Z" fill="#2f2b26" stroke="#4a3529" stroke-width="3"/>
    </g>
  </g>`;
}

// 河童の川流れアイコン（かわいいカッパと波）
function iconKappa(cx, cy, t) {
  const bob = Math.sin(t * 4) * 5;
  const wv = Math.sin(t * 4.5) * 6;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 川の背景楕円 -->
    <ellipse cx="0" cy="26" rx="92" ry="30" fill="#9ed5ef"/>
    <!-- かわいいカッパ -->
    <g transform="translate(0 ${(-6 + bob).toFixed(1)})">
      <circle cx="0" cy="-6" r="34" fill="#63b574" stroke="#2d633a" stroke-width="4"/>
      <!-- 頭のお皿 -->
      <ellipse cx="0" cy="-37" rx="22" ry="7.5" fill="#e6f5fa" stroke="#2d633a" stroke-width="3.5"/>
      <!-- おかっぱ前髪 -->
      <path d="M -32 -14 Q -20 -26 -8 -14 Q 0 -22 8 -14 Q 20 -26 32 -14" fill="none" stroke="#2d633a" stroke-width="4" stroke-linecap="round"/>
      <!-- 目とくちばし -->
      <circle cx="-11" cy="-6" r="4.2" fill="#2f221b"/>
      <circle cx="11" cy="-6" r="4.2" fill="#2f221b"/>
      <ellipse cx="-18" cy="2" rx="4.5" ry="2.8" fill="#f29c9c" opacity="0.65"/>
      <ellipse cx="18" cy="2" rx="4.5" ry="2.8" fill="#f29c9c" opacity="0.65"/>
      <polygon points="0,-2 -10,9 10,9" fill="${C.gold}" stroke="#7a5216" stroke-width="2.5" stroke-linejoin="round"/>
    </g>
    <!-- 前の波ライン -->
    <path d="M ${-82 + wv} 24 Q ${-55 + wv} 12 ${-28 + wv} 24 T ${28 + wv} 24 T ${84 + wv} 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <path d="M ${-62 - wv} 40 Q ${-36 - wv} 30 ${-10 - wv} 40 T ${46 - wv} 40" fill="none" stroke="#4f9dc7" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// きょうのチャレンジ①：星のリボンアイコン
function iconStarRibbon(cx, cy, t) {
  const pulse = 1 + Math.sin(t * 3.5) * 0.04;
  return `<g transform="translate(${cx} ${cy}) scale(${pulse.toFixed(3)})">
    <!-- リボンの足 -->
    <path d="M -24 14 L -38 64 L -16 52 L -4 66 L 2 14 Z" fill="${C.redUi}" stroke="#7a2c17" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 24 14 L 38 64 L 16 52 L 4 66 L -2 14 Z" fill="${C.redUi}" stroke="#7a2c17" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- メダル円 -->
    <circle cx="0" cy="-6" r="46" fill="${C.gold}" stroke="#9a6b18" stroke-width="5"/>
    <circle cx="0" cy="-6" r="36" fill="#ffdf7d"/>
    <!-- 星 -->
    <polygon points="0,-32 8,-14 27,-12 12,1 16,20 0,10 -16,20 -12,1 -27,-12 -8,-14" fill="${C.gold}" stroke="#9a6b18" stroke-width="3" stroke-linejoin="round"/>
    <!-- きらきら -->
    <path d="M 56 -36 L 60 -26 L 70 -22 L 60 -18 L 56 -8 L 52 -18 L 42 -22 L 52 -26 Z" fill="${C.gold}"/>
  </g>`;
}

// きょうのチャレンジ②：わらって もういっかいアイコン
function iconTryAgain(cx, cy, t) {
  const rot = Math.sin(t * 2.5) * 10;
  return `<g transform="translate(${cx} ${cy})">
    <!-- くるっともういっかい矢印 -->
    <g transform="rotate(${rot.toFixed(1)})">
      <path d="M 48 -14 A 52 52 0 1 0 34 38" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
      <polygon points="56,-26 32,-18 54,-2" fill="${C.accent}"/>
    </g>
    <!-- にっこり顔 -->
    <circle cx="0" cy="0" r="34" fill="#ffdf7d" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M -16 -6 Q -10 -14 -4 -6" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M 4 -6 Q 10 -14 16 -6" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-18" cy="4" rx="5" ry="3.2" fill="#f29c9c" opacity="0.7"/>
    <ellipse cx="18" cy="4" rx="5" ry="3.2" fill="#f29c9c" opacity="0.7"/>
    <path d="M -13 8 Q 0 22 13 8" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const swingRot = Math.sin(t * 2.6) * 8;
    const hookMonkey = `<g transform="translate(490 -24)">
      <!-- カード右からのびる木のえだ -->
      <path d="M 182 -52 Q 78 -56 -22 -44" fill="none" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/>
      <path d="M 92 -52 Q 112 -84 138 -74 Q 118 -46 92 -52 Z" fill="#5cb874" stroke="#2e6b42" stroke-width="3"/>
      <path d="M 15 -48 Q -4 -80 -28 -68 Q -12 -42 15 -48 Z" fill="#4da167" stroke="#2e6b42" stroke-width="3"/>
      <!-- 枝につかまってゆらゆら揺れるサル -->
      <g transform="translate(36 -48) rotate(${swingRot.toFixed(1)})">
        ${monkeySvg(18, 72, { s: 1.0, mood: 'happy', armPose: 'swing', tailWag: t * 3.2 })}
      </g>
    </g>`;

    out += pop(card(1380, 370, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: -120, y: -136 }) +
      rubyText(-120, 4, '「猿も木から落ちる」', 'さるもきからおちる', { size: 84, rubySize: 30, fill: C.accent }) +
      text(-40, 120, 'きのぼり めいじんの サルが、どうして おちちゃうの？', { size: 36, w: 900, fill: C.redUi }) +
      hookMonkey,
      t, cue(0), 960, 370);

    // うさぎのみみが登場して質問！
    out += kidShow('S', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 755, 670, 425, 665, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1735, 250);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「さるも きから おちる」って どんな いみ？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'きにのぼるのが', 'ほんとうは にがて', 'だから', iconQuiz1(0, -54, t)],
      ['2', 'めいじんでも うっかり', 'まちがえることが ある', 'どんなに とくいでも！', iconQuiz2(0, -54, t)],
      ['3', 'きのうえは さむくて', 'すぐ おちちゃう', 'ブルブル…', iconQuiz3(0, -54, t)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 375 + i * 585, cy = 475;
      const inner = card(525, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-200" cy="-160" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-200, -158, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 74, l1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 122, l2, { size: 34, w: 900, fill: C.ink }) +
        text(0, 172, sub, { size: 26, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 750, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 796, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. きのぼり めいじん じっけん！ ----------
// 木のぼりの4つの枝ポジション
const BRANCHES = [
  [410, 654], // スタート枝
  [570, 570], // 枝1
  [410, 482], // 枝2
  [575, 396], // 枝3
  [485, 326], // てっぺん枝
];

SCENES.push({
  id: 'sim_climb',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    const phase2 = t >= cue(2);
    const fallStart = cue(3);
    const landedStart = cue(4);

    // ---- 左側：大きな森の木カード (x: 90..1120, y: 155..825) ----
    let forest = `<rect x="90" y="155" width="1030" height="670" rx="32" fill="#e6f5fa" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    forest += `<clipPath id="treeclip"><rect x="94" y="159" width="1022" height="662" rx="28"/></clipPath><g clip-path="url(#treeclip)">`;
    // 空の雲・おひさま・森の丘
    forest += cloud(240, 265, 0.52, '#fff', 0.85);
    forest += cloud(940, 230, 0.62, '#fff', 0.88);
    forest += `<circle cx="1015" cy="235" r="34" fill="${C.gold}" opacity="0.85"/>`;
    forest += `<ellipse cx="320" cy="835" rx="380" ry="110" fill="#cde8c5"/>`;
    forest += `<ellipse cx="860" cy="840" rx="420" ry="120" fill="#b8dfa8"/>`;

    // 大きな木（幹と葉っぱの冠）
    forest += `<circle cx="490" cy="260" r="142" fill="#4da167"/>`;
    forest += `<circle cx="362" cy="298" r="102" fill="#5cb874"/>`;
    forest += `<circle cx="632" cy="298" r="108" fill="#3f8f58"/>`;
    forest += `<circle cx="495" cy="210" r="92" fill="#6cc782"/>`;
    // 幹
    forest += `<path d="M 452 795 Q 464 560 468 322 L 520 322 Q 524 560 544 795 Z" fill="#8b5a2b" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>`;
    // 4本の枝（登るルート）
    forest += `<path d="M 465 660 Q 425 660 370 650" fill="none" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/>`;
    forest += `<path d="M 522 578 Q 565 576 625 564" fill="none" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/>`;
    forest += `<path d="M 468 488 Q 422 490 362 478" fill="none" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/>`;
    forest += `<path d="M 518 404 Q 565 402 628 390" fill="none" stroke="#8b5a2b" stroke-width="18" stroke-linecap="round"/>`;
    forest += `<path d="M 476 332 Q 435 330 395 322 M 512 332 Q 565 336 615 330" fill="none" stroke="#8b5a2b" stroke-width="16" stroke-linecap="round"/>`;
    // 枝先の小さな葉っぱアクセント
    [[366, 644], [628, 558], [358, 472], [630, 384]].forEach(([lx, ly]) => {
      forest += `<ellipse cx="${lx}" cy="${ly}" rx="18" ry="10" fill="#5cb874" stroke="#2e6b42" stroke-width="2.5"/>`;
    });

    // サルの位置と表情を計算
    let mx = BRANCHES[0][0], my = BRANCHES[0][1] - 42;
    let mRot = 0, mMood = 'happy', mArm = 'normal', mLookX = 0, mLookY = 0, mFlip = 1;
    let bushSquish = 0;

    if (!phase2) {
      // Phase 1: cue(1) から 4ステップで枝をスイスイ登る（各ステップ 0.85秒）
      const climbT = Math.max(0, t - cue(1));
      const stepDur = 0.85;
      const stepIdx = Math.min(3, Math.floor(climbT / stepDur));
      const stepU = climbT >= 4 * stepDur ? 1 : clamp((climbT - stepIdx * stepDur) / stepDur);
      if (climbT > 0) {
        const from = BRANCHES[stepIdx], to = BRANCHES[stepIdx + 1];
        const eu = eo(stepU);
        mx = lerp(from[0], to[0], eu);
        my = lerp(from[1], to[1], eu) - 42 - Math.sin(stepU * Math.PI) * 38;
        mArm = climbT < 4 * stepDur ? 'climb' : 'happy';
        if (climbT >= 4 * stepDur) { mArm = 'wave'; mMood = 'proud'; }
        mFlip = to[0] >= from[0] ? 1 : -1;
      }
    } else if (t < fallStart) {
      // Phase 2前半：ちょうちょを見てよそみ（「へっちゃらさ〜」）
      mx = BRANCHES[4][0] + 10;
      my = BRANCHES[4][1] - 42 + Math.sin(t * 4) * 3;
      mMood = 'proud';
      mArm = 'wave';
      mLookX = 5;
      mRot = 6 + Math.sin(t * 3) * 4;
    } else {
      // Phase 2後半：あっ！→ ふわふわの草むらへぽとん！
      const fp = prog(t, fallStart, 1.55);
      if (fp < 0.22) {
        // すべる瞬間（あっ！）
        const u = fp / 0.22;
        mx = BRANCHES[4][0] + 10 + u * 35;
        my = BRANCHES[4][1] - 42 + u * 18;
        mRot = 18 + u * 24;
        mMood = 'surprise';
        mArm = 'flail';
      } else if (fp < 0.84) {
        // やさしくコミカルに草むらへぽとん！
        const u = (fp - 0.22) / 0.62;
        mx = lerp(BRANCHES[4][0] + 45, 785, u);
        my = lerp(BRANCHES[4][1] - 24, 718, u * u) - Math.sin(u * Math.PI) * 55;
        mRot = 42 + u * 180;
        mMood = 'surprise';
        mArm = 'flail';
      } else {
        // クッション草むらにぽよんと着地！
        const bu = clamp((fp - 0.84) / 0.16);
        bushSquish = Math.sin(bu * Math.PI) * 0.18;
        const postBounce = t >= landedStart ? Math.sin(clamp((t - landedStart) / 0.5) * Math.PI) * 14 : 0;
        mx = 785;
        my = 708 - postBounce;
        mRot = 0;
        mMood = t >= landedStart ? 'relieved' : 'surprise';
        mArm = t >= landedStart ? 'wave' : 'normal';
      }
    }

    // 後ろ側の草むら（着地クッション）
    const bsx = 1 + bushSquish * 0.8, bsy = 1 - bushSquish;
    forest += `<g transform="translate(785 775) scale(${bsx.toFixed(3)} ${bsy.toFixed(3)})">
      <circle cx="-75" cy="-12" r="56" fill="#4da167"/>
      <circle cx="0" cy="-28" r="68" fill="#5cb874"/>
      <circle cx="76" cy="-10" r="54" fill="#4da167"/>
    </g>`;

    // サル本体
    forest += monkeySvg(mx, my, { s: 0.92, rot: mRot, mood: mMood, armPose: mArm, lookX: mLookX, lookY: mLookY, tailWag: t * 3.5, flip: mFlip });

    // 前側のふわふわ草むら（着地したときふんわり包み込む！）
    forest += `<g transform="translate(785 785) scale(${bsx.toFixed(3)} ${bsy.toFixed(3)})">
      <circle cx="-62" cy="-6" r="44" fill="#78cc88"/>
      <circle cx="4" cy="-14" r="52" fill="#8ad896"/>
      <circle cx="64" cy="-4" r="42" fill="#78cc88"/>
      <!-- 小さなかわいい花 -->
      <circle cx="-48" cy="-8" r="7" fill="#fff7b2"/><circle cx="-48" cy="-8" r="3" fill="${C.gold}"/>
      <circle cx="46" cy="-12" r="7" fill="#ffd6de"/><circle cx="46" cy="-12" r="3" fill="${C.redUi}"/>
    </g>`;

    // ちょうちょ（Phase 2で登場）
    if (phase2) {
      const bfIn = eo(prog(t, cue(2), 1.4));
      const bfx = lerp(1100, 835, bfIn) + Math.sin(t * 2.2) * 30;
      const bfy = 290 + Math.cos(t * 3.1) * 22;
      forest += `<path d="M 1070 305 Q 950 260 ${(bfx + 30).toFixed(0)} ${bfy.toFixed(0)}" fill="none" stroke="${C.gold}" stroke-width="4" stroke-dasharray="8 10" opacity="0.7"/>`;
      forest += butterflySvg(bfx, bfy, t, 1.15);
    }

    // 場面内の小さな吹き出し・効果ラベル
    if (!phase2 && t >= cue(1) + 0.5) {
      forest += pop(badge('スイスイ！', { fill: C.accent, size: 28, pad: 22 }), t, cue(1) + 0.5, 240, 420);
    }
    if (phase2 && t < fallStart) {
      forest += pop(badge('へっちゃらさ〜♪', { fill: C.gold, color: C.ink, size: 25, pad: 20 }), t, cue(2) + 0.3, 685, 222);
      forest += pop(badge('わーい ちょうちょ！', { fill: '#f28b66', color: '#fff', size: 24, pad: 18 }), t, cue(2) + 1.1, 895, 385);
    }
    if (t >= fallStart && t < landedStart) {
      forest += pop(badge('あっ！', { fill: C.redUi, size: 34, pad: 24 }), t, fallStart, 635, 245);
      if (t >= fallStart + 1.1) {
        // ふわっと舞う葉っぱ
        const lp = prog(t, fallStart + 1.1, 0.9);
        [[-75, -60], [72, -55], [-35, -88], [40, -82]].forEach(([dx, dy]) => {
          forest += `<ellipse cx="${(785 + dx * (0.6 + lp * 0.6)).toFixed(0)}" cy="${(720 + dy * (0.5 + lp * 0.7)).toFixed(0)}" rx="12" ry="6" fill="#78cc88" opacity="${(1 - lp * 0.7).toFixed(2)}"/>`;
        });
      }
    }
    if (t >= landedStart) {
      forest += pop(badge('ぽとん！ だいじょうぶ！', { fill: C.accent, size: 26, pad: 20 }), t, landedStart, 860, 588);
    }

    // 左上フェーズラベル
    forest += g(badge(phase2 ? 'ちょっと ゆだん・よそみ！' : 'しっかり みてるとき', {
      fill: phase2 ? C.redUi : C.accent, size: 25, pad: 20,
    }), { x: 272, y: 202 });

    forest += `</g>`;
    out += forest;

    // ---- 右側パネル (center x = 1510) ----
    out += pop(badge('きのぼり めいじん じっけん！', { fill: C.gold, color: C.ink, size: 32, pad: 26 }), t, 0.2, 1510, 195);

    // ゲージ付き情報カード (x=1510, y=395, 660 x 305)
    if (t < cue(5)) {
      const gaugeVal = !phase2
        ? lerp(0.15, 0.99, eo(prog(t, cue(1), 3.2)))
        : t < fallStart
          ? lerp(0.99, 0.45, eo(prog(t, cue(2), 2.0)))
          : lerp(0.45, 0.12, eo(prog(t, fallStart, 1.0)));
      const gCol = !phase2 ? C.accent : (t < fallStart ? C.gold : C.redUi);
      const pctTxt = !phase2 ? `${Math.round(gaugeVal * 100)}% だいじょうぶ！` : (t < fallStart ? 'よそみ ちゅうい…' : 'うっかり ぽとん！');
      const headTxt = !phase2 ? 'えだを しっかり みてる！' : (t < fallStart ? 'ちょうちょに よそみ！' : 'ふわふわの くさむらへ！');
      const subTxt = !phase2 ? 'スイスイ のぼれる めいじん' : (t < fallStart ? '「へっちゃらさ〜」と ゆだん' : 'けがなし！ でも びっくり');

      const infoCard = card(660, 305, { stroke: !phase2 ? C.accentSoft : C.redSoft, sw: 6 }) +
        text(0, -104, headTxt, { size: 36, w: 900, fill: gCol }) +
        text(-280, -34, 'あんしん ゲージ', { size: 28, w: 700, anchor: 'start', fill: C.ink }) +
        text(280, -34, pctTxt, { size: 28, w: 900, anchor: 'end', fill: gCol }) +
        `<rect x="-280" y="-4" width="560" height="34" rx="17" fill="${C.line}"/>` +
        `<rect x="-280" y="-4" width="${(560 * clamp(gaugeVal)).toFixed(1)}" height="34" rx="17" fill="${gCol}"/>` +
        text(0, 84, subTxt, { size: 30, w: 700, fill: C.muted });
      out += pop(infoCard, t, cue(0) + 0.3, 1510, 395);
    } else {
      const conclCard = card(660, 305, { stroke: C.redSoft, sw: 6 }) +
        text(0, -96, 'とくいな ことでも…', { size: 34, w: 700, fill: C.muted }) +
        text(0, -24, 'うっかり よそみで ぽとん！', { size: 40, w: 900, fill: C.redUi }) +
        `<rect x="-280" y="34" width="560" height="72" rx="20" fill="${C.accentSoft}"/>` +
        text(0, 72, '100% ぜったい は ないんだね', { size: 34, w: 900, fill: C.accent });
      out += pop(conclCard, t, cue(5), 1510, 395);
    }

    // しばいぬのまめが登場！
    out += kidShow('B', t, 1730, 835, { s: 0.55, start: cue(5) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1390, 685, 1675, 685, 38);
    return out;
  },
});

// ---------- 4. はかせの にた ことわざ ずかん ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの にた ことわざ ずかん', { fill: C.ochre, size: 38, pad: 34 }), t, 0.2, 960, 150);

    // カード1：弘法も筆の誤り
    const card1 = card(760, 365, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      iconBrush(0, -102, t) +
      rubyText(0, 36, '弘法も筆の誤り', 'こうぼうも ふでの あやまり', { size: 48, rubySize: 22, fill: C.accent }) +
      text(0, 102, 'じの めいじん・くうかい さんでも', { size: 28, w: 700, fill: C.ink }) +
      text(0, 142, 'かきまちがえることが あるよ！', { size: 28, w: 700, fill: C.muted });
    out += pop(card1, t, cue(1) - 0.15, 520, 395);

    // カード2：河童の川流れ
    const card2 = card(760, 365, { fill: '#f2f9fc', stroke: C.blueSoft, sw: 8 }) +
      iconKappa(0, -102, t) +
      rubyText(0, 36, '河童の川流れ', 'かっぱの かわながれ', { size: 48, rubySize: 22, fill: C.blueUi }) +
      text(0, 102, 'およぎの めいじんの かっぱでも', { size: 28, w: 700, fill: C.ink }) +
      text(0, 142, 'ながされることが あるんだよ！', { size: 28, w: 700, fill: C.muted });
    out += pop(card2, t, cue(2) - 0.15, 1360, 395);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1730, 845, { s: 0.62, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1320, 718, 1660, 722, 38);

    // やさしい2つのメッセージ帯（はかせの吹き出し後 cue(4) で登場）
    const msgStrip = card(1340, 152, { fill: '#fffdf5', stroke: C.gold, sw: 6 }) +
      g(badge('やさしい 2つの メッセージ', { fill: C.gold, color: C.ink, size: 24, pad: 20 }), { x: -465, y: -74 }) +
      text(0, -24, '① じょうずな ときほど ゆだん しない', { size: 36, w: 900, fill: C.redUi }) +
      text(0, 34, '② しっぱい しても だいじょうぶ！', { size: 36, w: 900, fill: C.accent });
    out += pop(msgStrip, t, cue(4), 810, 722);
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
      const miniMonkey = `<g transform="translate(-445 12)">
        <path d="M -52 24 Q 0 12 56 22" fill="none" stroke="#8b5a2b" stroke-width="12" stroke-linecap="round"/>
        ${monkeySvg(0, -10, { s: 0.68, mood: 'happy', armPose: 'wave', tailWag: t * 3 })}
      </g>`;
      let a = pop(card(1420, 210) +
        `<circle cx="-605" cy="0" r="52" fill="${C.accent}"/>` +
        text(-605, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        miniMonkey +
        text(-345, -24, 'どんなに とくいな めいじんでも、', { size: 46, w: 900, anchor: 'start', fill: C.ink }) +
        text(-345, 36, 'うっかり まちがえることが あるよ！', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 375);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -135, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 355, y: 375, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['めいじんでも うっかり', C.redUi],
        ['ゆだん しないで ていねいに', C.accent],
        ['しっぱいしても だいじょうぶ', C.gold],
      ], t, 960, 635, { size: 36, gap: 32, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'まいにちの なかで、「さるも きから おちる」を おもいだしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：とくいなことほど さいごまで しっかり みて やろう
      b += pop(card(660, 355, { stroke: C.accentSoft, sw: 6 }) +
        iconStarRibbon(0, -76, t) +
        text(0, 36, '① とくいな ことほど', { size: 36, w: 900, fill: C.ink }) +
        text(0, 86, 'さいごまで しっかり みて やろう', { size: 33, w: 900, fill: C.accent }) +
        text(0, 138, 'くつはき・てあらいも ていねいに！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 575, 465);
      // チャレンジカード2：わらって もういっかい！
      b += pop(card(660, 355, { stroke: C.redSoft, sw: 6 }) +
        iconTryAgain(0, -76, t) +
        text(0, 36, '② しっぱいしたら「さるも きから おちる！」', { size: 28, w: 900, fill: C.ink }) +
        text(0, 86, 'って わらって もういっかい！', { size: 34, w: 900, fill: C.redUi }) +
        text(0, 138, 'しっぱいは だれにでも あるよ', { size: 26, w: 700, fill: C.muted }),
        t, cue(3), 1285, 465);
      // うさぎのみみが登場！
      b += kidShow('S', t, 1720, 835, { s: 0.55, start: cue(3) + 0.5, n: 0, bubble: false });
      b += talkBubble('S', 1320, 700, 1665, 670, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ さるもきからおちる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
