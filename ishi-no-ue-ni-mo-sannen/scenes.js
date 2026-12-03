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
const TOPIC = '石の上にも三年';
const EPISODE_NO = 'No.013';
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
// みぢかなことば図鑑 第13話：「石の上にも三年」って、ほんとうに3ねんも石にすわるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第13話 専用のSVGパーツ ----------

// かわいい石＋上にちょこんとすわる子ども（warmth: 0=ひんやり青グレー 〜 1=ぽかぽかオレンジゴールド）
function sittingKidOnStone(cx, cy, t, { warmth = 0, s = 1, shiver = false, showSteam = true, showFlowers = 0 } = {}) {
  const w = clamp(warmth);
  const stoneMain = w < 0.5
    ? mix('#8ea7bc', '#e9b288', w * 2)
    : mix('#e9b288', '#f09443', (w - 0.5) * 2);
  const stoneLight = w < 0.5
    ? mix('#b6ccdd', '#f7d1b0', w * 2)
    : mix('#f7d1b0', '#ffca6b', (w - 0.5) * 2);
  const stoneDark = w < 0.5
    ? mix('#6b8499', '#c48658', w * 2)
    : mix('#c48658', '#c96b26', (w - 0.5) * 2);

  const shX = shiver ? Math.sin(t * 30) * 3.2 * (1 - w) : 0;
  const bob = Math.sin(t * 2.6) * 2.5;
  let out = `<g transform="translate(${(cx + shX).toFixed(1)} ${cy.toFixed(1)}) scale(${s})">`;

  // あたたかい光のオーラ
  if (w > 0.25) {
    const go = clamp((w - 0.25) / 0.75) * 0.48;
    const pulse = 1 + Math.sin(t * 3.2) * 0.05;
    out += `<ellipse cx="0" cy="-12" rx="${(142 * pulse).toFixed(1)}" ry="${(118 * pulse).toFixed(1)}" fill="#ffbe55" opacity="${go.toFixed(2)}" filter="url(#glow)"/>`;
  }

  // 足もとの影
  out += `<ellipse cx="0" cy="64" rx="116" ry="20" fill="#4a3529" opacity="0.14"/>`;

  // 大きなまるい石
  out += `<path d="M -104 42 C -112 -4 -78 -38 -12 -42 C 56 -46 106 -14 106 38 C 106 60 72 68 0 68 C -72 68 -100 62 -104 42 Z" fill="${stoneMain}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>`;
  out += `<path d="M -78 16 C -74 -14 -44 -30 4 -32 C 44 -34 74 -16 78 6 C 48 -6 -36 -8 -78 16 Z" fill="${stoneLight}" opacity="0.72"/>`;
  out += `<path d="M -92 44 C -68 58 64 58 92 42 C 86 58 58 64 0 64 C -60 64 -86 58 -92 44 Z" fill="${stoneDark}" opacity="0.45"/>`;

  // 石のやさしい顔（冷たいときはちょっとぶるぶる、あたたかいとにっこり）
  if (w < 0.35) {
    out += `<circle cx="-26" cy="18" r="4.5" fill="#4a3529"/><circle cx="26" cy="18" r="4.5" fill="#4a3529"/>`;
    out += `<path d="M -10 30 Q -5 25 0 30 Q 5 35 10 30" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
    // ひんやり氷マーク
    const fo = (1 - w / 0.35) * 0.85;
    out += `<g opacity="${fo.toFixed(2)}" stroke="#5fa6d1" stroke-width="3.5" stroke-linecap="round">
      <path d="M -116 -12 L -102 -12 M -109 -19 L -109 -5"/>
      <path d="M 106 -24 L 122 -24 M 114 -32 L 114 -16"/>
      <path d="M -126 16 Q -134 22 -126 28 M 126 12 Q 134 18 126 24" fill="none"/>
    </g>`;
  } else {
    out += `<path d="M -34 18 Q -24 8 -14 18" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`;
    out += `<path d="M 14 18 Q 24 8 34 18" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`;
    out += `<ellipse cx="-44" cy="26" rx="9" ry="5.5" fill="#f0786c" opacity="${(0.35 + w * 0.45).toFixed(2)}"/>`;
    out += `<ellipse cx="44" cy="26" rx="9" ry="5.5" fill="#f0786c" opacity="${(0.35 + w * 0.45).toFixed(2)}"/>`;
    out += `<path d="M -12 26 Q 0 38 12 26" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`;
  }

  // 石の上にちょこんと座るかわいい子ども
  out += `<g transform="translate(0 ${(-42 + bob).toFixed(1)})">
    <!-- ちょこんと組んだ足 -->
    <ellipse cx="-20" cy="4" rx="18" ry="10" fill="#5e7f6d" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="20" cy="4" rx="18" ry="10" fill="#5e7f6d" stroke="#4a3529" stroke-width="3.5"/>
    <!-- からだ -->
    <path d="M -26 -42 Q 0 -48 26 -42 L 32 0 Q 0 8 -32 0 Z" fill="${mix('#56a88d', '#e2725b', w * 0.75)}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- て -->
    <ellipse cx="-24" cy="-14" rx="9" ry="7" fill="#fce1cb" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="24" cy="-14" rx="9" ry="7" fill="#fce1cb" stroke="#4a3529" stroke-width="3"/>
    <!-- あたま -->
    <circle cx="0" cy="-68" r="32" fill="#fce1cb" stroke="#4a3529" stroke-width="4"/>
    <!-- かみのけ（おかっぱ） -->
    <path d="M -33 -68 C -34 -102 34 -102 33 -68 C 24 -84 -24 -84 -33 -68 Z" fill="#5a3d2b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-30" cy="-86" r="10" fill="#5a3d2b" stroke="#4a3529" stroke-width="3"/>
    <circle cx="30" cy="-86" r="10" fill="#5a3d2b" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-25" cy="-86" r="4.5" fill="${C.gold}"/>
    <circle cx="25" cy="-86" r="4.5" fill="${C.gold}"/>
    <!-- かお -->
    ${w > 0.65
      ? `<path d="M -17 -68 Q -11 -75 -5 -68" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
         <path d="M 5 -68 Q 11 -75 17 -68" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`
      : `<circle cx="-11" cy="-68" r="3.8" fill="#4a3529"/><circle cx="11" cy="-68" r="3.8" fill="#4a3529"/>`}
    <ellipse cx="-20" cy="-58" rx="6" ry="3.8" fill="#f49b90" opacity="0.7"/>
    <ellipse cx="20" cy="-58" rx="6" ry="3.8" fill="#f49b90" opacity="0.7"/>
    <path d="${w > 0.5 ? 'M -8 -56 Q 0 -47 8 -56' : 'M -6 -55 Q 0 -51 6 -55'}" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;

  // ぽかぽかの湯気（ゆげ）とハート
  if (showSteam && w > 0.35) {
    const so = clamp((w - 0.35) / 0.5);
    [-82, 82, -52, 54].forEach((sx, k) => {
      const ph = (t * 0.7 + k * 0.27) % 1;
      const sy = -18 - ph * 78;
      const op = Math.sin(ph * Math.PI) * so * 0.85;
      const sway = Math.sin(t * 4 + k * 1.5) * 6;
      out += `<path d="M ${(sx + sway).toFixed(1)} ${(sy + 26).toFixed(1)} Q ${(sx - 10 + sway).toFixed(1)} ${(sy + 12).toFixed(1)} ${(sx + sway).toFixed(1)} ${sy.toFixed(1)} Q ${(sx + 10 + sway).toFixed(1)} ${(sy - 12).toFixed(1)} ${(sx + sway).toFixed(1)} ${(sy - 24).toFixed(1)}" fill="none" stroke="#f08243" stroke-width="5.5" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`;
    });
    if (w > 0.72) {
      const ho = clamp((w - 0.72) / 0.28);
      const hy1 = -132 + Math.sin(t * 3.5) * 5;
      const hy2 = -118 + Math.cos(t * 3.2) * 5;
      out += heartSvg(-58, hy1, 0.78, '#ee6c6c', ho);
      out += heartSvg(64, hy2, 0.65, '#f29f4b', ho);
    }
  }

  // まわりに咲くかわいいお花
  if (showFlowers > 0.01) {
    const fs = Math.max(back(clamp(showFlowers)), 0.001);
    const fl = (fx, fy, col, sc) => `<g transform="translate(${fx} ${fy}) scale(${(sc * fs).toFixed(3)})">
      <line x1="0" y1="0" x2="0" y2="26" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="-10" cy="18" rx="9" ry="5" fill="#4fa874" transform="rotate(-25 -10 18)"/>
      <ellipse cx="10" cy="18" rx="9" ry="5" fill="#4fa874" transform="rotate(25 10 18)"/>
      ${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 10).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 10).toFixed(1)}" r="8" fill="${col}"/>`).join('')}
      <circle cx="0" cy="0" r="6" fill="${C.gold}"/>
    </g>`;
    out += fl(-126, 40, '#f48fa1', 0.95);
    out += fl(-98, 52, '#ffcf5c', 0.72);
    out += fl(124, 38, '#f48fa1', 0.92);
    out += fl(96, 52, '#ffffff', 0.74);
  }

  out += `</g>`;
  return out;
}

// ハートアイコン
function heartSvg(x, y, s = 1, col = '#ee6c6c', o = 1) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" opacity="${clamp(o).toFixed(2)}">
    <path d="M 0 14 C -18 2 -22 -14 -10 -18 C -3 -20 0 -12 0 -10 C 0 -12 3 -20 10 -18 C 22 -14 18 2 0 14 Z" fill="${col}"/>
  </g>`;
}

// クイズ1番アイコン：ぐんぐん背が伸びるメジャー
function iconGrowTall(cx, cy, t, s = 1) {
  const pulse = Math.sin(t * 3.5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 身長計バー -->
    <rect x="-56" y="-58" width="38" height="116" rx="10" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4.5"/>
    ${[-42, -24, -6, 12, 30, 46].map((yy, i) => `<line x1="-54" y1="${yy}" x2="${i % 2 === 0 ? -32 : -40}" y2="${yy}" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <!-- 上向き矢印 -->
    <path d="M 18 46 L 18 ${(-42 - pulse).toFixed(1)}" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
    <path d="M -2 ${(-22 - pulse).toFixed(1)} L 18 ${(-46 - pulse).toFixed(1)} L 38 ${(-22 - pulse).toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 小さな石 -->
    <ellipse cx="42" cy="48" rx="34" ry="16" fill="#9fb2c2" stroke="#4a3529" stroke-width="4"/>
    <!-- キラキラ -->
    <circle cx="56" cy="${(-28 - pulse).toFixed(1)}" r="7" fill="${C.gold}"/>
  </g>`;
}

// クイズ2番＆正解アイコン：つめたい青い石 → ぽかぽかオレンジの石＋ハート
function iconWarmStone(cx, cy, t, s = 1) {
  const glow = 0.35 + Math.sin(t * 3.5) * 0.1;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：冷たい青い石 -->
    <path d="M -92 26 C -94 -2 -74 -20 -46 -20 C -20 -20 -4 -2 -4 26 C -4 40 -22 44 -48 44 C -74 44 -90 40 -92 26 Z" fill="#88adc9" stroke="#4a3529" stroke-width="4"/>
    <path d="M -82 -26 L -70 -26 M -76 -32 L -76 -20" stroke="#5fa6d1" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 真ん中：矢印 -->
    <path d="M -10 -2 Q 8 -14 24 -2" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 14 -12 L 26 -1 L 12 8" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 右：ぽかぽかオレンジの石 -->
    <circle cx="58" cy="10" r="52" fill="#ffc45c" opacity="${glow.toFixed(2)}" filter="url(#soft)"/>
    <path d="M 14 28 C 12 -4 34 -24 62 -24 C 90 -24 108 -4 108 28 C 108 42 88 46 60 46 C 32 46 16 42 14 28 Z" fill="#f29944" stroke="#4a3529" stroke-width="4"/>
    <path d="M 46 14 Q 52 8 58 14 M 66 14 Q 72 8 78 14" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 55 24 Q 62 31 69 24" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
    ${heartSvg(42, -38 + Math.sin(t * 3) * 3, 0.72, '#ee6c6c', 1)}
    ${heartSvg(78, -42 + Math.cos(t * 3) * 3, 0.58, '#f29f4b', 1)}
  </g>`;
}

// クイズ3番アイコン：石がふかふかクッションに変わる
function iconFluffyCushion(cx, cy, t, s = 1) {
  const sq = 1 + Math.sin(t * 3.5) * 0.04;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：小さい石 -->
    <path d="M -94 26 C -94 6 -78 -8 -58 -8 C -38 -8 -24 6 -24 26 C -24 38 -38 42 -58 42 C -78 42 -94 38 -94 26 Z" fill="#9fb2c2" stroke="#4a3529" stroke-width="4"/>
    <!-- 矢印 -->
    <path d="M -18 12 L 4 12" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -4 2 L 8 12 L -4 22" fill="none" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 右：ふかふかクッション -->
    <g transform="translate(56 12) scale(${sq.toFixed(3)} ${(2 - sq).toFixed(3)})">
      <path d="M -44 -34 Q 0 -46 44 -34 Q 56 0 44 34 Q 0 46 -44 34 Q -56 0 -44 -34 Z" fill="#f9c2cc" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <path d="M -28 -22 Q 0 -30 28 -22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
      <circle cx="0" cy="0" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    </g>
    <circle cx="104" cy="-34" r="7" fill="${C.gold}"/>
    <circle cx="24" cy="-36" r="5" fill="#f48fa1"/>
  </g>`;
}

// 温度計パーツ（temp_graph 左パネル用）
function thermometerSvg(x, y, warmth) {
  const w = clamp(warmth);
  const col = w < 0.45 ? mix('#549fd1', '#e8a43a', w / 0.45) : mix('#e8a43a', '#e0583c', (w - 0.45) / 0.55);
  const fillH = lerp(34, 195, w);
  return `<g transform="translate(${x} ${y})">
    <rect x="-18" y="-128" width="36" height="224" rx="18" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="112" r="32" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 液体 -->
    <rect x="-9" y="${(96 - fillH).toFixed(1)}" width="18" height="${(fillH + 14).toFixed(1)}" rx="9" fill="${col}"/>
    <circle cx="0" cy="112" r="22" fill="${col}"/>
    <circle cx="-7" cy="105" r="6" fill="#fff" opacity="0.55"/>
    <!-- 目盛り -->
    ${[-90, -50, -10, 30, 70].map(yy => `<line x1="18" y1="${yy}" x2="30" y2="${yy}" stroke="${C.muted}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
  </g>`;
}

// 豆知識アイコン：もも・くり・かき（桃栗三年 柿八年）
function iconPeach(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 -46 Q 24 -64 42 -44 Q 24 -32 0 -46 Z" fill="#4fa874" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 -44 C -44 -42 -54 8 -22 38 C -8 50 0 54 0 54 C 0 54 8 50 22 38 C 54 8 44 -42 0 -44 Z" fill="#f9a7b8" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 0 -38 C -6 -10 -4 20 0 46" fill="none" stroke="#e27a92" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="-18" cy="-12" rx="10" ry="14" fill="#ffd9e2" opacity="0.7" transform="rotate(-18 -18 -12)"/>
  </g>`;
}
function iconChestnut(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 -52 C 12 -32 46 -12 44 24 C 42 46 22 52 0 52 C -22 52 -42 46 -44 24 C -46 -12 -12 -32 0 -52 Z" fill="#8b4d2b" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -38 28 Q 0 18 38 28 C 34 46 18 50 0 50 C -18 50 -34 46 -38 28 Z" fill="#ead6b5" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="-14" cy="-6" rx="8" ry="14" fill="#b36d46" opacity="0.7" transform="rotate(16 -14 -6)"/>
  </g>`;
}
function iconPersimmon(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="8" rx="46" ry="38" fill="#f07c2e" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="-16" cy="-4" rx="12" ry="8" fill="#ffad6b" opacity="0.7" transform="rotate(-22 -16 -4)"/>
    <!-- ヘタ -->
    <path d="M -26 -24 Q 0 -36 26 -24 L 18 -14 Q 0 -22 -18 -14 Z" fill="#4f8a4b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="0" y1="-30" x2="0" y2="-44" stroke="#5c3a1e" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

// チャレンジアイコン1：かわいいなわとび
function iconJumpRope(cx, cy, t, s = 1) {
  const sw = Math.sin(t * 4) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- ロープのアーチ -->
    <path d="M -68 24 C -76 -58 76 -58 68 24" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>
    <path d="M -52 24 C -54 -36 54 -36 52 24" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10"/>
    <!-- 左右のグリップ -->
    <g transform="translate(-68 24) rotate(-18)">
      <rect x="-10" y="-8" width="20" height="44" rx="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <g transform="translate(68 24) rotate(18)">
      <rect x="-10" y="-8" width="20" height="44" rx="10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- ぴょんぴょん星 -->
    <circle cx="0" cy="${(-48 + sw).toFixed(1)}" r="8" fill="${C.gold}"/>
    <circle cx="-36" cy="${(-34 - sw * 0.6).toFixed(1)}" r="5" fill="${C.redUi}"/>
    <circle cx="38" cy="${(-32 - sw * 0.6).toFixed(1)}" r="5" fill="${C.accent}"/>
  </g>`;
}

// チャレンジアイコン2：にっこりえんぴつ＋きらきら線
function iconSmilingPencil(cx, cy, t, s = 1) {
  const tilt = -24 + Math.sin(t * 3.5) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 描いたカラフルな波線 -->
    <path d="M -88 38 Q -58 18 -30 36 T 28 34" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -78 14 Q -52 -4 -26 12" fill="none" stroke="${C.redUi}" stroke-width="5.5" stroke-linecap="round"/>
    <!-- にっこりえんぴつ -->
    <g transform="translate(26 -4) rotate(${tilt.toFixed(1)})">
      <rect x="-18" y="-52" width="36" height="86" rx="6" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
      <rect x="-18" y="-66" width="36" height="18" rx="6" fill="#f497a3" stroke="#4a3529" stroke-width="4"/>
      <rect x="-18" y="-52" width="36" height="9" fill="#d9dfe6" stroke="#4a3529" stroke-width="3"/>
      <path d="M -18 34 L 0 64 L 18 34 Z" fill="#f6d8b5" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <path d="M -6 54 L 0 64 L 6 54 Z" fill="#4a3529"/>
      <!-- 顔 -->
      <circle cx="-6" cy="-14" r="3" fill="#4a3529"/><circle cx="6" cy="-14" r="3" fill="#4a3529"/>
      <path d="M -5 -4 Q 0 2 5 -4" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <circle cx="80" cy="-34" r="7" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const mainCard = card(1420, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: -175, y: -124 }) +
      rubyText(-175, 16, '「石の上にも三年」', 'いしのうえにもさんねん', { size: 86, rubySize: 30, fill: C.accent }) +
      text(-175, 118, 'ほんとうに 3ねんも いしに すわるのかな？', { size: 38, w: 900, fill: C.redUi }) +
      sittingKidOnStone(465, 58, t, { warmth: 0, s: 0.92, shiver: true, showSteam: false }) +
      text(465, 142, 'ひんやり つめたい…', { size: 24, w: 700, fill: C.blueUi });
    out += pop(mainCard, t, cue(0), 960, 358);

    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 375, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 760, 678, 435, 678, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1715, 225);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「いしの うえにも さんねん」の いみは？', { fill: C.accent, size: 38, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', iconGrowTall(0, -56, t, 1.0), 'いしの うえに すわると', 'せが ぐんぐん のびるから', ''],
      ['2', iconWarmStone(0, -56, t, 1.05), 'つめたい いしも あたたまるように', 'がまんして つづけると', 'うまく いくよ！'],
      ['3', iconFluffyCushion(0, -56, t, 1.0), 'いしは 3ねん たつと', 'ふかふかの クッションに', 'かわるから'],
    ];
    cards.forEach(([num, ic, l1, l2, l3], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 468;
      const inner = card(535, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-156" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -154, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        (l3
          ? text(0, 68, l1, { size: 28, w: 900, fill: C.ink }) +
            text(0, 114, l2, { size: 30, w: 900, fill: C.ink }) +
            text(0, 160, l3, { size: 30, w: 900, fill: C.muted })
          : text(0, 82, l1, { size: 32, w: 900, fill: C.ink }) +
            text(0, 134, l2, { size: 30, w: 700, fill: C.muted }));
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 745, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. いしの あたたまり グラフ図解 ----------
SCENES.push({
  id: 'temp_graph',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('いしの あたたまり グラフ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 142);

    // 温度・あたたかさのアニメーション進行度（cue(2)でじわじわ、cue(3)でぽかぽか完成！）
    const warmStep1 = eio(prog(t, cue(2), Math.max(1.5, cue(3) - cue(2)))) * 0.58;
    const warmStep2 = eio(prog(t, cue(3), 1.8)) * 0.42;
    const warmth = clamp(warmStep1 + warmStep2);
    const giveUpProg = eo(prog(t, cue(1) + 0.2, 1.8));
    const keepGoingProg = clamp(warmStep1 / 0.58 * 0.58 + warmStep2 / 0.42 * 0.42);
    const flowerProg = eo(prog(t, cue(3) + 0.5, 1.1));

    // 左パネル：石と子ども＋おんどけい
    const statusLabel = warmth < 0.25 ? 'ひんやり つめたい！' : warmth < 0.72 ? 'すこしずつ あたたかく…' : 'ぽかぽか あたたかい！';
    const statusCol = warmth < 0.25 ? C.blueUi : warmth < 0.72 ? C.gold : C.redUi;
    const leftBg = warmth < 0.5 ? mix('#f3f9fc', '#fff9ee', warmth * 2) : mix('#fff9ee', '#fff3e2', (warmth - 0.5) * 2);

    const leftPanel = card(760, 610, { fill: leftBg, stroke: warmth > 0.65 ? C.gold : C.blueSoft, sw: 6 }) +
      g(badge(statusLabel, { fill: statusCol, size: 30, pad: 26 }), { x: -45, y: -242 }) +
      sittingKidOnStone(-58, 92, t, { warmth, s: 1.48, shiver: warmth < 0.22, showSteam: warmth > 0.3, showFlowers: flowerProg }) +
      thermometerSvg(268, 22, warmth) +
      text(268, -142, 'おんど', { size: 24, w: 900, fill: C.muted }) +
      text(-58, 248, warmth > 0.7 ? 'ずっと すわると ぽかぽかに！' : 'さいしょは ひんやり つめたい いし', { size: 28, w: 900, fill: warmth > 0.7 ? C.redUi : C.blueUi });
    out += pop(leftPanel, t, cue(0) - 0.1, 470, 506);

    // 右パネル：あたたまりかた比較グラフ（下を空けてみみの耳と重ならないようにする）
    const gx0 = -325, gy0 = 132, gx1 = 385, gy1 = -114;
    const quitPts = [[-325, 118], [-255, 108], [-195, 98], [-135, 98]];
    const keepPts = [[-325, 118], [-210, 104], [-95, 72], [20, 22], [135, -28], [250, -64], [340, -76]];

    let graphInner = card(940, 428, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -176, 'あたたまりかたを くらべてみよう', { size: 32, w: 900, fill: C.ink }) +
      // 目盛り背景帯
      `<rect x="${gx0}" y="${gy1}" width="${gx1 - gx0}" height="72" rx="10" fill="#ffefd6" opacity="0.65"/>` +
      `<line x1="${gx0}" y1="-76" x2="${gx1}" y2="-76" stroke="${C.gold}" stroke-width="3.5" stroke-dasharray="10 8"/>` +
      text(gx0 + 14, -96, 'ぽかぽか ライン', { size: 20, w: 900, fill: C.ochre, anchor: 'start' }) +
      // 軸
      `<line x1="${gx0}" y1="${gy0}" x2="${gx1 + 12}" y2="${gy0}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
      `<line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy1 - 12}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
      text(gx0 - 16, gy1 + 12, 'あたたかい', { size: 22, w: 900, fill: C.redUi, anchor: 'end' }) +
      text(gx0 - 16, gy0 - 10, 'つめたい', { size: 22, w: 900, fill: C.blueUi, anchor: 'end' }) +
      text(30, gy0 + 34, 'つづけた じかん →', { size: 24, w: 700, fill: C.muted, anchor: 'middle' });

    // 曲線1：すぐ やめちゃう（青点線）
    if (giveUpProg > 0.01) {
      graphInner += routeLine(quitPts, giveUpProg, { color: C.blueUi, width: 9, dashed: '14 12', dot: true, dotR: 11 });
      if (giveUpProg > 0.85) {
        const lo = prog(t, cue(1) + 1.5, 0.4);
        graphInner += g(
          `<line x1="25" y1="34" x2="40" y2="86" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="6 6"/>` +
          `<rect x="-112" y="-34" width="224" height="68" rx="16" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>` +
          text(0, -11, 'すぐ やめちゃう', { size: 22, w: 900, fill: C.blueUi }) +
          text(0, 16, 'まだ つめたいまま…', { size: 20, w: 700, fill: C.ink }),
          { x: -178, y: -4, o: lo }
        );
      }
    }

    // 曲線2：じっくり つづける（オレンジ・赤のあたたかい曲線）
    if (keepGoingProg > 0.01) {
      graphInner += routeLine(keepPts, keepGoingProg, { color: C.redUi, width: 11, dot: true, dotR: 13 });
      if (keepGoingProg > 0.35) {
        const ko = prog(t, cue(2) + 1.2, 0.45);
        graphInner += g(badge('じっくり つづける', { fill: C.redUi, size: 24, pad: 18 }), { x: 185, y: 58, o: ko });
      }
      if (keepGoingProg > 0.92) {
        const so = prog(t, cue(3) + 1.2, 0.45);
        graphInner += g(
          `<circle cx="340" cy="-76" r="24" fill="${C.gold}" opacity="0.4" filter="url(#soft)"/>` +
          badge('ぽかぽか せいこう！', { fill: C.gold, color: C.ink, size: 24, pad: 18 }),
          { x: 240, y: -124, o: so }
        );
      }
    }

    out += pop(graphInner, t, cue(0) + 0.15, 1365, 412);

    // うさぎのみみが登場！（グラフカード底 y=626 の下に耳が収まる位置）
    out += kidShow('S', t, 1735, 848, { s: 0.47, start: cue(3) + 0.5, n: 0, bubble: false });
    out += talkBubble('S', 1320, 745, 1680, 712, 38);
    return out;
  },
});

// ---------- 4. ふくろうのはかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしきコーナー', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 146);

    // 左カード：「三年（さんねん）」の ひみつ！
    const calStep = prog(t, cue(1), 0.5);
    const leftCard = card(830, 580, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('「三年（さんねん）」の ひみつ！', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -226 }) +
      // かわいいカレンダーアイコン
      `<g transform="translate(-220 -82)">
        <rect x="-78" y="-66" width="156" height="132" rx="18" fill="#fff" stroke="${C.ochre}" stroke-width="5"/>
        <rect x="-78" y="-66" width="156" height="36" rx="14" fill="${C.redUi}"/>
        <circle cx="-40" cy="-48" r="6" fill="#fff"/><circle cx="40" cy="-48" r="6" fill="#fff"/>
        ${text(0, 20, '3ねん', { size: 42, w: 900, fill: C.ink })}
        ${calStep > 0 ? `<path d="M -52 -16 L 52 52 M 52 -16 L -52 52" stroke="${C.redUi}" stroke-width="9" stroke-linecap="round" opacity="${(calStep * 0.75).toFixed(2)}"/>` : ''}
      </g>` +
      text(115, -104, 'ちょうど 3ねん ぴったり', { size: 36, w: 900, fill: C.ink }) +
      text(115, -52, 'じゃなくても いいんだよ！', { size: 34, w: 900, fill: C.redUi }) +
      // 下のハイライトボックス
      arrow(0, 4, 0, 54, { color: C.ochre, width: 8, head: 18, progress: prog(t, cue(2) - 0.1, 0.5) }) +
      `<rect x="-365" y="72" width="730" height="126" rx="24" fill="#fff" stroke="${C.accent}" stroke-width="5"/>` +
      text(0, 114, '「じっくり つづける ながい じかん」', { size: 35, w: 900, fill: C.accent }) +
      text(0, 164, 'を あらわす ことわざの いいかた！', { size: 30, w: 700, fill: C.ink }) +
      text(0, 236, '※ 日本のことわざでは ながい月日を「三年」と よくいうよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 515, 502);

    // 右カード：にた ことわざ「桃栗三年 柿八年」
    const fruitBounce = Math.sin(t * 3.2) * 4;
    const rightCard = card(850, 440, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('にた ことわざも あるよ！', { fill: C.accent, size: 26, pad: 24 }), { x: 0, y: -168 }) +
      rubyText(0, -54, '桃栗三年　柿八年', 'ももくりさんねん　かきはちねん', { size: 54, rubySize: 22, fill: C.accent }) +
      text(0, 14, 'おいしい みが なるまでには じかんが かかるよ！', { size: 28, w: 700, fill: C.muted }) +
      g(iconPeach(-245, 102, 0.92) + text(-245, 178, 'もも（3ねん）', { size: 26, w: 900, fill: '#d96b85' }), { y: fruitBounce }) +
      g(iconChestnut(0, 102, 0.92) + text(0, 178, 'くり（3ねん）', { size: 26, w: 900, fill: '#8b4d2b' }), { y: -fruitBounce }) +
      g(iconPersimmon(245, 102, 0.92) + text(245, 178, 'かき（8ねん）', { size: 26, w: 900, fill: '#d96b1f' }), { y: fruitBounce });
    out += pop(rightCard, t, cue(2) - 0.1, 1405, 432);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1745, 845, { s: 0.62, start: cue(3) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1320, 748, 1680, 725, 38);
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
      let a = pop(card(1420, 210) +
        `<circle cx="-608" cy="0" r="52" fill="${C.accent}"/>` +
        text(-608, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconWarmStone(-445, 0, t, 0.88) +
        text(-305, -28, 'つめたい いしも あたたまるように、', { size: 42, w: 900, anchor: 'start' }) +
        text(-305, 34, 'がまんして つづけると うまく いくよ！', { size: 44, w: 900, fill: C.accent, anchor: 'start' }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.7, 0.5);
      // 番号2の円の中心 = 960 - 608 = 352, y = 360
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 352, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['つめたい いしも ぽかぽかに', C.redUi],
        ['すぐ あきらめない', C.blueUi],
        ['つづけると じょうずに なる', C.accent],
      ], t, 960, 625, { size: 34, gap: 28, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 162);
      // チャレンジカード1：じてんしゃ・なわとび
      b += pop(card(680, 336, { stroke: C.blueSoft, sw: 6 }) +
        iconJumpRope(0, -68, t, 1.0) +
        text(0, 42, '① じてんしゃ や なわとび', { size: 36, w: 900, fill: C.ink }) +
        text(0, 102, 'すこしずつ れんしゅう してみよう！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 570, 422);
      // チャレンジカード2：ひらがな・おえかき
      b += pop(card(680, 336, { stroke: C.accentSoft, sw: 6 }) +
        iconSmilingPencil(0, -68, t, 1.0) +
        text(0, 42, '② ひらがな や おえかき', { size: 36, w: 900, fill: C.ink }) +
        text(0, 102, '「きのうより できた！」を みつけよう！', { size: 27, w: 700, fill: C.muted }),
        t, cue(3), 1335, 422);
      // しばいぬのまめが登場！
      b += kidShow('B', t, 1730, 840, { s: 0.54, start: cue(3) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1315, 722, 1675, 698, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ いしのうえにもさんねん', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
