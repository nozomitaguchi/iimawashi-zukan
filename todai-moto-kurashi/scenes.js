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
const TOPIC = '灯台下暗し';
const EPISODE_NO = 'No.004';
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
// みぢかなことば図鑑 第4話：「灯台下暗し」の灯台って、海の灯台じゃないの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第4話 専用のSVGパーツ ----------

// 海の白い灯台アイコン（hook / guess / trivia 共通）
function iconSeaLighthouse(cx, cy, t, s = 1, beam = true) {
  const pulse = 0.24 + 0.14 * Math.sin(t * 3.8);
  const wv = Math.sin(t * 3.2) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${beam ? `
      <polygon points="-14,-44 -108,-68 -108,-18" fill="${C.gold}" opacity="${pulse.toFixed(2)}"/>
      <polygon points="14,-44 108,-68 108,-18" fill="${C.gold}" opacity="${pulse.toFixed(2)}"/>
    ` : ''}
    <ellipse cx="0" cy="54" rx="84" ry="18" fill="#8cc8e6"/>
    <path d="M -52 54 Q ${-26 + wv} 46 0 54 T 52 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M -42 46 Q 0 32 42 46 Z" fill="#8e887e"/>
    <path d="M -24 44 L -14 -30 L 14 -30 L 24 44 Z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -20 14 L -18 -2 L 18 -2 L 20 14 Z" fill="${C.redUi}"/>
    <path d="M -16 -14 L -15 -26 L 15 -26 L 16 -14 Z" fill="${C.redUi}"/>
    <rect x="-20" y="-34" width="40" height="8" rx="4" fill="${C.ink}"/>
    <rect x="-13" y="-54" width="26" height="20" rx="4" fill="#fff5be" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="0" cy="-44" r="6" fill="${C.gold}"/>
    <path d="M -17 -54 Q 0 -72 17 -54 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-66" r="4" fill="${C.gold}"/>
  </g>`;
}

// 昔の室内用「灯台（燭台・あかりの台）」アイコン（guess / trivia / answer 共通）
function iconOilLampStand(cx, cy, t, s = 1, lit = true) {
  const flk = Math.sin(t * 9.5) * 2.5;
  const stretch = 1 + Math.sin(t * 13) * 0.08;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${lit ? `<circle cx="0" cy="-44" r="44" fill="${C.gold}" opacity="0.26" filter="url(#soft)"/>` : ''}
    <ellipse cx="0" cy="56" rx="54" ry="11" fill="#3a2a1d" opacity="0.18"/>
    <rect x="-44" y="42" width="88" height="14" rx="6" fill="#8b5a2b" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-26" y="32" width="52" height="12" rx="4" fill="#a46d3a" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-9" y="-12" width="18" height="46" rx="4" fill="#8b5a2b" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-34" y="-18" width="68" height="10" rx="5" fill="#734822" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -28 -26 Q 0 -10 28 -26 L 22 -18 L -22 -18 Z" fill="#c77848" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-26" rx="28" ry="6" fill="#e5a42a" stroke="#4a3529" stroke-width="3"/>
    <line x1="0" y1="-26" x2="0" y2="-34" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    ${lit ? `
      <g transform="translate(${flk.toFixed(1)} -34) scale(1 ${stretch.toFixed(2)})">
        <path d="M 0 0 C -14 -8 -12 -26 0 -38 C 12 -26 14 -8 0 0 Z" fill="#f39221"/>
        <path d="M 0 -3 C -7 -9 -6 -20 0 -28 C 6 -20 7 -9 0 -3 Z" fill="#fff5b8"/>
      </g>
    ` : ''}
  </g>`;
}

// おまつりのちょうちんアイコン（guess 3番用）
function iconFestivalLantern(cx, cy, t, s = 1) {
  const sway = Math.sin(t * 3.0) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-58" y1="-56" x2="58" y2="-56" stroke="#7a522a" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(0 -56) rotate(${sway.toFixed(1)})">
      <line x1="0" y1="0" x2="0" y2="18" stroke="${C.ink}" stroke-width="4"/>
      <rect x="-18" y="16" width="36" height="10" rx="4" fill="${C.ink}"/>
      <ellipse cx="0" cy="58" rx="42" ry="38" fill="${C.redUi}" stroke="#7a2c17" stroke-width="4"/>
      <ellipse cx="0" cy="58" rx="26" ry="26" fill="#ffb84d" opacity="0.38"/>
      <path d="M -38 44 Q 0 54 38 44 M -41 58 Q 0 68 41 58 M -37 72 Q 0 82 37 72" fill="none" stroke="#9e381c" stroke-width="3"/>
      <rect x="-18" y="90" width="36" height="10" rx="4" fill="${C.ink}"/>
      <line x1="-6" y1="100" x2="-10" y2="118" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <line x1="0" y1="100" x2="0" y2="122" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <line x1="6" y1="100" x2="10" y2="118" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    </g>
  </g>`;
}

// おでこにメガネを乗せて探すかわいいイラスト（meaning 用）
function glassesOnHeadSvg(cx, cy, t, s = 1) {
  const lookX = Math.sin(t * 3.2) * 8;
  const searchBob = Math.sin(t * 4.5) * 6;
  const qBob = Math.sin(t * 5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- まるい肩・服 -->
    <path d="M -72 95 Q -66 42 0 42 Q 66 42 72 95 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 42 Q 0 58 18 42" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <!-- 顔 -->
    <circle cx="0" cy="-6" r="64" fill="#ffe1c4" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 前髪・髪型 -->
    <path d="M -64 -10 C -68 -66 -28 -82 0 -80 C 32 -82 68 -64 64 -10 C 50 -30 32 -36 16 -24 C 4 -38 -18 -36 -28 -22 C -42 -36 -56 -26 -64 -10 Z" fill="#5e402c" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- ほっぺ -->
    <ellipse cx="-38" cy="14" rx="11" ry="6.5" fill="#f5a29b" opacity="0.65"/>
    <ellipse cx="38" cy="14" rx="11" ry="6.5" fill="#f5a29b" opacity="0.65"/>
    <!-- キョロキョロ探す目と眉 -->
    <path d="M -32 -12 Q -20 -18 -10 -12" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 10 -12 Q 20 -18 32 -12" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${(-20 + lookX).toFixed(1)}" cy="4" r="6.5" fill="#2e241d"/>
    <circle cx="${(20 + lookX).toFixed(1)}" cy="4" r="6.5" fill="#2e241d"/>
    <circle cx="${(-22 + lookX).toFixed(1)}" cy="2" r="2.2" fill="#fff"/>
    <circle cx="${(18 + lookX).toFixed(1)}" cy="2" r="2.2" fill="#fff"/>
    <!-- 困った口 -->
    <path d="M -10 26 Q 0 20 10 26" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <!-- おでこに乗っているメガネ！（主役） -->
    <g transform="translate(0 -48) rotate(-4)">
      <circle cx="-26" cy="0" r="19" fill="#d9f0fc" fill-opacity="0.88" stroke="${C.redUi}" stroke-width="6"/>
      <circle cx="26" cy="0" r="19" fill="#d9f0fc" fill-opacity="0.88" stroke="${C.redUi}" stroke-width="6"/>
      <path d="M -7 0 Q 0 -6 7 0" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
      <line x1="-34" y1="-6" x2="-24" y2="-12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="18" y1="-6" x2="28" y2="-12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <!-- 「ここに あるよ！」キラキラ＆矢印 -->
    <g transform="translate(0 ${(-96 + qBob).toFixed(1)})">
      <rect x="-88" y="-20" width="176" height="36" rx="18" fill="${C.ochre}"/>
      ${text(0, -1, 'ここに あるよ！', { size: 22, w: 900, fill: '#fff' })}
      <path d="M -8 15 L 8 15 L 0 26 Z" fill="${C.ochre}"/>
    </g>
    <!-- 手に持った虫めがね（キョロキョロ） -->
    <g transform="translate(${(105 + searchBob).toFixed(1)} ${(16 - searchBob * 0.5).toFixed(1)}) rotate(${(12 + searchBob * 1.5).toFixed(1)})">
      <line x1="16" y1="16" x2="40" y2="40" stroke="#7a522a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="24" fill="#eef8fd" fill-opacity="0.7" stroke="${C.blueUi}" stroke-width="7"/>
      <path d="M -10 -8 Q -2 -14 8 -8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 左側に「どこかな？」の？マーク -->
    <g transform="translate(-112 ${(-24 - qBob).toFixed(1)})">
      <circle cx="0" cy="0" r="28" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="3.5"/>
      ${text(0, 2, '？', { size: 36, w: 900, fill: C.redUi })}
    </g>
  </g>`;
}

// チャレンジ1：電気スタンドと真下の影アイコン（answer Part B 用）
function iconDeskLampShadow(cx, cy, t, s = 1) {
  const glow = 0.28 + 0.08 * Math.sin(t * 3.5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 机の面 -->
    <line x1="-115" y1="62" x2="115" y2="62" stroke="#9e7b56" stroke-width="6" stroke-linecap="round"/>
    <!-- 明るい光の扇（斜め右へ） -->
    <polygon points="-2,-32 106,60 12,60" fill="${C.gold}" opacity="${glow.toFixed(2)}"/>
    <!-- 真下の影ゾーン（台のすぐ下） -->
    <ellipse cx="-42" cy="62" rx="46" ry="12" fill="#2d3340" opacity="0.72"/>
    <path d="M -78 58 L -34 10 L -6 58 Z" fill="#2d3340" opacity="0.22"/>
    <!-- スタンドの台・アーム・かさ -->
    <path d="M -70 60 Q -48 44 -26 60 Z" fill="${C.blueUi}" stroke="#2f5c78" stroke-width="3.5"/>
    <polyline points="-48,48 -64,-10 -12,-38" fill="none" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-64" cy="-10" r="7" fill="${C.gold}" stroke="#2f5c78" stroke-width="3"/>
    <path d="M -30 -32 L 8 -50 L 34 -18 L -8 -8 Z" fill="${C.blueUi}" stroke="#2f5c78" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="10" cy="-24" r="9" fill="#fff4b0"/>
    <!-- 影のラベル（アームとかぶらない左外側に配置） -->
    <line x1="-88" y1="36" x2="-66" y2="54" stroke="#2d3340" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-148" y="8" width="76" height="32" rx="16" fill="#2d3340"/>
    ${text(-110, 25, 'かげ！', { size: 20, w: 900, fill: '#fff' })}
  </g>`;
}

// チャレンジ2：足元をのぞく虫めがねアイコン（answer Part B 用）
function iconSearchFeet(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 4) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-115" y1="62" x2="115" y2="62" stroke="#9e7b56" stroke-width="6" stroke-linecap="round"/>
    <!-- かわいいくつ（左足・右足） -->
    <path d="M -88 58 Q -84 26 -54 28 L -28 40 Q -18 46 -20 58 Z" fill="${C.redUi}" stroke="#6e2816" stroke-width="3.5"/>
    <path d="M -42 58 Q -38 26 -8 28 L 18 40 Q 28 46 26 58 Z" fill="${C.redUi}" stroke="#6e2816" stroke-width="3.5"/>
    <!-- 足元に落ちているキラキラのかぎ -->
    <g transform="translate(64 48) rotate(-18)">
      <circle cx="-12" cy="0" r="10" fill="none" stroke="${C.gold}" stroke-width="5"/>
      <line x1="-2" y1="0" x2="22" y2="0" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <line x1="12" y1="0" x2="12" y2="8" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="20" y1="0" x2="20" y2="7" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- のぞきこむ虫めがね -->
    <g transform="translate(54 ${(2 + bob).toFixed(1)}) rotate(-12)">
      <line x1="22" y1="-22" x2="48" y2="-48" stroke="#7a522a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="30" fill="#eef8fd" fill-opacity="0.55" stroke="${C.accent}" stroke-width="7"/>
      <path d="M -12 -10 Q -2 -18 10 -10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- きらきら -->
    <path d="M 96 14 L 100 24 L 110 28 L 100 32 L 96 42 L 92 32 L 82 28 L 92 24 Z" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const cardInner = card(1420, 356, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: -120, y: -130 }) +
      rubyText(-120, 14, '「灯台下暗し」', 'とうだいもとくらし', { size: 92, rubySize: 32, fill: C.accent }) +
      text(-120, 118, 'うみの とうだい じゃないって ほんとう？', { size: 40, w: 900, fill: C.redUi }) +
      iconSeaLighthouse(505, 8, t, 1.18, true) +
      g(bubble(110, 92, '？', { size: 62, tail: 'left', fill: C.goldSoft, color: C.redUi }), { x: 618, y: -115, r: Math.sin(t * 3.2) * 6 });
    out += pop(cardInner, t, cue(0), 960, 355);

    // うさぎのみみが登場して質問！
    out += kidShow('S', t, 330, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 700, 665, 392, 665, 44);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：もともと なにの こと？', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'うみの とうだい', 'おおきな しろい とうだい', iconSeaLighthouse(0, -34, t, 0.96, true)],
      ['2', 'あかりの だい', 'むかしの おへやの しょくだい', iconOilLampStand(0, -30, t, 1.02, true)],
      ['3', 'おまつりの ちょうちん', 'あかい ちょうちん', iconFestivalLantern(0, -34, t, 0.98)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 472;
      const inner = card(500, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-150" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -148, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 102, label, { size: 40, w: 900, fill: C.ink }) +
        text(0, 158, sub, { size: 28, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 794, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 光と影のしくみ図解（夜の和室：night: true） ----------
SCENES.push({
  id: 'light_diagram',
  night: true,
  draw(t) {
    // 夜の和室背景（濃い藍色＋障子窓＋畳）
    let out = `<rect width="1920" height="1080" fill="#172030"/>`;
    // 和室の壁パネルと柱
    out += `<rect x="0" y="0" width="1920" height="755" fill="#1b2639"/>`;
    out += `<rect x="80" y="130" width="1440" height="625" rx="28" fill="#151f30" stroke="#2c3a54" stroke-width="5"/>`;
    // 左上の丸窓（夜の月と星）
    out += `<g transform="translate(215 260)">
      <circle cx="0" cy="0" r="82" fill="#101829" stroke="#5c4734" stroke-width="8"/>
      <circle cx="-16" cy="-12" r="24" fill="#f7e29c" opacity="0.88"/>
      <circle cx="-6" cy="-18" r="22" fill="#101829"/>
      <circle cx="32" cy="-28" r="3.5" fill="#fff" opacity="0.8"/>
      <circle cx="44" cy="14" r="2.5" fill="#fff" opacity="0.65"/>
      <circle cx="-40" cy="30" r="3" fill="#fff" opacity="0.7"/>
      <line x1="-82" y1="0" x2="82" y2="0" stroke="#5c4734" stroke-width="4" opacity="0.75"/>
      <line x1="0" y1="-82" x2="0" y2="82" stroke="#5c4734" stroke-width="4" opacity="0.75"/>
    </g>`;
    // 畳の床（y = 755 より下）
    out += `<rect x="0" y="755" width="1920" height="325" fill="#232a24"/>`;
    out += `<line x1="0" y1="755" x2="1920" y2="755" stroke="#475245" stroke-width="6"/>`;
    out += `<line x1="0" y1="815" x2="1920" y2="815" stroke="#2f3830" stroke-width="3"/>`;

    // 進行度
    const lampK = eo(prog(t, cue(1), 0.7));       // 燭台が登場
    const lightK = eo(prog(t, cue(1) + 0.6, 1.0)); // 炎がついて光が広がる
    const shadowK = eo(prog(t, cue(3), 1.0));     // 油皿が光を遮り真下が真っ暗に
    const lostK = eo(prog(t, cue(5), 0.7));       // 真下の落とし物（メガネ＆カギ）

    // 炎と油皿の幾何学座標（光学的に真っすぐな直線！）
    // 炎中心: (810, 290)
    // 油皿＋上板の左右端: (810 ± 56, 384) -> dx/dy = 56/94 = 0.5957
    // 床 y=755 (dy=465) での影の境界: 810 ± 277 -> x = 533 .. 1087
    const fx = 810, fy = 290;
    const flk = Math.sin(t * 9.5) * 3;
    const flkS = 1 + Math.sin(t * 13.5) * 0.08;
    const pulse = 0.94 + 0.06 * Math.sin(t * 7.2);

    // 部屋クリップ内で光と影を描く
    out += `<clipPath id="roomclip"><rect x="83" y="133" width="1434" height="622" rx="25"/></clipPath><g clip-path="url(#roomclip)">`;

    // 1) 広がる黄金色の光（左右に大きく広がる扇）
    if (lightK > 0.01) {
      const aL = (0.28 * lightK * pulse).toFixed(3);
      const aL2 = (0.14 * lightK * pulse).toFixed(3);
      // 広域のあたたかい光（上・左右）
      out += `<circle cx="${fx}" cy="${fy}" r="${(480 * lightK).toFixed(1)}" fill="#ffd56b" opacity="${aL2}" filter="url(#glow)"/>`;
      // 左側の光扇（炎→油皿左端→床左端→左壁）
      out += `<polygon points="${fx},${fy} 533,755 83,755 83,165" fill="#ffd866" opacity="${aL}"/>`;
      // 右側の光扇（炎→油皿右端→床右端→右壁）
      out += `<polygon points="${fx},${fy} 1087,755 1517,755 1517,165" fill="#ffd866" opacity="${aL}"/>`;
      // 左右の床の明るい照り返し
      out += `<ellipse cx="320" cy="755" rx="220" ry="26" fill="#ffe180" opacity="${(0.32 * lightK).toFixed(2)}"/>`;
      out += `<ellipse cx="1300" cy="755" rx="220" ry="26" fill="#ffe180" opacity="${(0.32 * lightK).toFixed(2)}"/>`;
    }

    // 2) 油皿が作る「真下の真っ暗な影」の三角形（台形）
    if (shadowK > 0.01) {
      out += `<polygon points="754,384 866,384 1087,755 533,755" fill="#070a12" opacity="${(0.84 * shadowK).toFixed(3)}"/>`;
      // 光が遮られる境界の点線（炎→油皿のフチ→床まで真っすぐ！）
      out += `<line x1="${fx}" y1="${fy}" x2="533" y2="755" stroke="#ffd866" stroke-width="5" stroke-dasharray="14 10" opacity="${(0.92 * shadowK).toFixed(2)}"/>`;
      out += `<line x1="${fx}" y1="${fy}" x2="1087" y2="755" stroke="#ffd866" stroke-width="5" stroke-dasharray="14 10" opacity="${(0.92 * shadowK).toFixed(2)}"/>`;
    }
    out += `</g>`;

    // 3) 大きな木製「灯台（燭台）」本体
    if (lampK > 0.01) {
      out += g(`
        <!-- 木の土台（下） -->
        <rect x="-106" y="726" width="212" height="28" rx="9" fill="#7d4f28" stroke="#362111" stroke-width="4"/>
        <rect x="-66" y="704" width="132" height="24" rx="7" fill="#966134" stroke="#362111" stroke-width="4"/>
        <!-- 木の柱 -->
        <rect x="-17" y="384" width="34" height="324" rx="6" fill="#8b5a2b" stroke="#362111" stroke-width="4"/>
        <line x1="-6" y1="396" x2="-6" y2="696" stroke="#a67242" stroke-width="4" opacity="0.55"/>
        <!-- 上板（油皿を受ける木の板：幅112px -> ±56px） -->
        <rect x="-56" y="368" width="112" height="16" rx="7" fill="#6e431f" stroke="#362111" stroke-width="4"/>
        <!-- 油皿（あぶらのおさら） -->
        <path d="M -46 346 Q 0 374 46 346 L 38 368 L -38 368 Z" fill="#c77848" stroke="#362111" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="0" cy="346" rx="46" ry="9" fill="#d99a2b" stroke="#362111" stroke-width="3.5"/>
        <!-- 芯（しん） -->
        <path d="M -10 346 Q 0 330 0 318" fill="none" stroke="#f0e4cc" stroke-width="6" stroke-linecap="round"/>
      `, { x: fx, y: 0, o: lampK });

      // 4) ゆらめく炎
      if (lightK > 0.01) {
        out += `<g transform="translate(${(fx + flk).toFixed(1)} 320) scale(${(lightK * pulse).toFixed(2)} ${(lightK * flkS).toFixed(2)})">
          <circle cx="0" cy="-26" r="46" fill="#ffbe3b" opacity="0.35" filter="url(#soft)"/>
          <path d="M 0 0 C -24 -14 -20 -46 0 -66 C 20 -46 24 -14 0 0 Z" fill="#f58a1f"/>
          <path d="M 0 -5 C -14 -16 -12 -36 0 -50 C 12 -36 14 -16 0 -5 Z" fill="#ffd84d"/>
          <path d="M 0 -10 C -6 -16 -5 -26 0 -34 C 5 -26 6 -16 0 -10 Z" fill="#fffce0"/>
        </g>`;
      }
    }

    // 5) 影のなかの落とし物（メガネ＆カギ）
    if (lostK > 0.01) {
      // 左側：ちいさなメガネ
      out += g(`
        <circle cx="-18" cy="0" r="14" fill="#2c3e55" fill-opacity="0.7" stroke="#9ec5e6" stroke-width="4"/>
        <circle cx="18" cy="0" r="14" fill="#2c3e55" fill-opacity="0.7" stroke="#9ec5e6" stroke-width="4"/>
        <path d="M -4 0 Q 0 -4 4 0" fill="none" stroke="#9ec5e6" stroke-width="4"/>
        ${text(0, -32, '？', { size: 30, w: 900, fill: '#9ec5e6' })}
      `, { x: 645, y: 730, s: Math.max(back(lostK), 0.001), o: lostK });
      // 右側：ちいさなカギ
      out += g(`
        <g transform="rotate(-14)">
          <circle cx="-14" cy="0" r="11" fill="none" stroke="${C.gold}" stroke-width="4.5"/>
          <line x1="-3" y1="0" x2="24" y2="0" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="12" y1="0" x2="12" y2="9" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
          <line x1="21" y1="0" x2="21" y2="8" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
        </g>
        ${text(4, -32, '？', { size: 30, w: 900, fill: C.gold })}
      `, { x: 975, y: 730, s: Math.max(back(lostK), 0.001), o: lostK });
    }

    // 6) 図解ラベル（すべて重なりゼロで配置）
    out += topBadge(true);
    out += pop(badge('むかしの おへやの「灯台（しょくだい）」', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), t, cue(2), 960, 72);

    // 左の光の説明
    if (lightK > 0.2) {
      out += pop(badge('まわりは あかるい！', { fill: '#f2b838', color: C.ink, size: 30, pad: 24 }), t, cue(2) + 0.2, 340, 470);
    }
    // 右の光の説明＆油皿への矢印
    if (shadowK > 0.1) {
      out += arrow(1045, 342, 882, 360, { color: '#ffd866', width: 7, head: 18, progress: shadowK });
      out += pop(badge('あぶらざらが じゃま！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), t, cue(3) + 0.15, 1235, 336);
      // 真下の影ラベル（ふりがな「ました」を「真下」の真上にぴったり配置）
      out += pop(
        `<rect x="-184" y="-48" width="368" height="96" rx="22" fill="rgba(12,16,28,0.92)" stroke="${C.gold}" stroke-width="4"/>` +
        rubyText(-114, 12, '真下', 'ました', { size: 36, rubySize: 18, fill: '#fff', rubyFill: '#ffd866' }) +
        text(42, 12, 'は まっくら！', { size: 36, w: 900, fill: '#fff' }),
        t, cue(3) + 0.35, 810, 526);
    }
    // 落とし物ラベル
    if (lostK > 0.2) {
      out += pop(badge('おとしものが みえない…', { fill: '#334663', color: '#e8effa', size: 26, pad: 20 }), t, cue(5) + 0.2, 810, 628);
    }

    // しばいぬのまめが登場！
    out += kidShow('B', t, 1720, 835, { s: 0.56, start: cue(3) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1420, 645, 1665, 675, 40);
    return out;
  },
});

// ---------- 4. 意味のまとめ＆おでこにメガネ ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことわざの いみ', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 148);

    // 左カード：ことわざの意味
    const leftCard = card(810, 500, { stroke: C.accentSoft, sw: 8 }) +
      rubyText(0, -138, '「灯台下暗し」', 'とうだいもとくらし', { size: 68, rubySize: 26, fill: C.accent }) +
      `<line x1="-310" y1="-72" x2="310" y2="-72" stroke="${C.line}" stroke-width="4"/>` +
      text(0, -6, 'すぐ ちかくの ことほど、', { size: 46, w: 900, fill: C.ink }) +
      text(0, 68, 'かえって みえにくい！', { size: 54, w: 900, fill: C.redUi }) +
      `<rect x="-335" y="132" width="670" height="68" rx="34" fill="${C.goldSoft}"/>` +
      text(0, 168, 'みぢかな ことほど きづきにくいよ', { size: 32, w: 700, fill: C.ink });
    out += pop(leftCard, t, cue(0), 530, 485);

    // 右カード：おでこにメガネのギャグ図解！（みみの耳とかぶらないよう少し左・上に配置）
    const rightCard = card(660, 385, { fill: '#fffdf7', stroke: C.gold, sw: 6 }) +
      g(badge('たとえば こんな とき！', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -152 }) +
      glassesOnHeadSvg(0, 14, t, 0.92) +
      text(0, 152, 'おでこに メガネがあるのに さがしちゃう！', { size: 25, w: 900, fill: C.ink });
    out += pop(rightCard, t, cue(1) + 0.5, 1340, 400);

    // うさぎのみみが登場！（耳が右カードの外側にすっきり収まる位置）
    out += kidShow('S', t, 1775, 840, { s: 0.52, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 1385, 705, 1720, 675, 38);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（親も「へえ！」：時代くらべ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 146);

    // 左カード：むかしの「灯台」（室内用の油皿つき燭台）
    const oldCard = card(650, 430, { fill: '#fdf6e4', stroke: C.accentSoft, sw: 8 }) +
      g(badge('むかしの「灯台」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -164 }) +
      iconOilLampStand(0, -32, t, 1.15, true) +
      text(-54, 102, 'おへやの', { size: 44, w: 900, fill: C.accent }) +
      rubyText(98, 102, '燭台', 'しょくだい', { size: 44, rubySize: 20, fill: C.accent }) +
      text(0, 164, 'ずっと むかしから にほんに あった！', { size: 28, w: 700, fill: C.ink });
    out += pop(oldCard, t, cue(0), 455, 430);

    // 右カード：うみの「灯台」（幕末〜明治以降の西洋式）
    const seaCard = card(650, 430, { fill: '#fff', stroke: C.blueSoft, sw: 8 }) +
      g(badge('うみの「灯台」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -164 }) +
      iconSeaLighthouse(0, -32, t, 1.15, true) +
      text(0, 98, 'せいようしき とうだい', { size: 40, w: 900, fill: C.blueUi }) +
      text(0, 164, 'ばくまつ〜めいじじだい ごろから！', { size: 28, w: 700, fill: C.muted });
    out += pop(seaCard, t, cue(1), 1245, 430);

    // 真ん中の時代矢印
    const arrP = eo(prog(t, cue(1) + 0.4, 0.8));
    out += arrow(795, 430, 905, 430, { color: C.ochre, width: 10, head: 24, progress: arrP });
    out += pop(badge('あとから！', { fill: C.ochre, size: 24, pad: 16 }), t, cue(1) + 0.6, 850, 380);

    // 下の結論バナー（はかせの吹き出しとかぶらないよう左〜中央に配置）
    const concl = `<rect x="-460" y="-44" width="920" height="88" rx="26" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5" filter="url(#shadow)"/>` +
      text(0, 2, 'ことわざのほうが ずっと ふるい → おへやの あかり！', { size: 32, w: 900, fill: C.ink });
    out += pop(concl, t, cue(3), 590, 745);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1745, 845, { s: 0.62, start: cue(0) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1375, 745, 1680, 728, 36);
    return out;
  },
});

// ---------- 6. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1360, 195) +
        `<circle cx="-585" cy="0" r="52" fill="${C.accent}"/>` +
        text(-585, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconOilLampStand(-435, 0, t, 0.72, true) +
        text(-335, 2, 'むかしの おへやの あかりの だい', { size: 52, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      // 960 - 585 = 375 -> 2の丸のど真ん中にぴったり合わせる！
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 375, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['むかしの あかりのだい', C.ochre],
        ['ましたは かげになる', C.blueUi],
        ['ちかくほど みえにくい', C.accent],
      ], t, 960, 618, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちで「とうだいもとくらし」を ためしてみよう！', { size: 36, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：でんきスタンドの真下の影をみてみよう
      b += pop(card(660, 385, { stroke: C.blueSoft, sw: 6 }) +
        iconDeskLampShadow(0, -68, t, 1.05) +
        text(0, 52, '① でんきスタンドの ましたの', { size: 34, w: 900, fill: C.ink }) +
        text(0, 100, 'かげを みてみよう', { size: 36, w: 900, fill: C.blueUi }) +
        text(0, 152, 'ひかりの むきと かげが わかるよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 575, 485);
      // チャレンジカード2：さがしものはまず足元をのぞいてみよう
      b += pop(card(660, 385, { stroke: C.accentSoft, sw: 6 }) +
        iconSearchFeet(0, -68, t, 1.05) +
        text(0, 52, '② さがしものは まず', { size: 34, w: 900, fill: C.ink }) +
        text(0, 100, 'あしもとを のぞいてみよう', { size: 36, w: 900, fill: C.accent }) +
        text(0, 152, 'いちばん ちかくに あるかも！', { size: 26, w: 700, fill: C.muted }),
        t, cue(3), 1345, 485);
      // みみ＆まめが左右のすみからにっこり応援（字幕と重ならない位置）
      b += kidShow('S', t, 150, 835, { s: 0.46, start: cue(1) + 0.7, n: 0, pose: 'wave', eyes: 'smile', bubble: false });
      b += kidShow('B', t, 1770, 835, { s: 0.46, start: cue(3) + 0.3, n: 1, pose: 'cheer', eyes: 'smile', bubble: false });
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 7. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('とうだいもとくらし', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
