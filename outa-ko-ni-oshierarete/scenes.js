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
const TOPIC = '負うた子に教えられて浅瀬を渡る';
const EPISODE_NO = 'No.017';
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
// みぢかなことば図鑑 第17話：「負うた子に教えられて浅瀬を渡る」って、どうして子どもが気づいたの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第17話 専用のSVGパーツ ----------

// 親がおんぶした子ども（原点 = 親の足元, dir: 1=右向き, -1=左向き）
// s=1, dir=1 のとき：親の目 ≈ (+14, -104), 子どもの目 ≈ (-4, -168)
function piggybackPair(x, y, t, { dir = 1, walking = false, pointing = false, wading = false, happy = false, s = 1 } = {}) {
  const step = walking ? Math.sin(t * 10) * 10 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 10)) * 5 : Math.sin(t * 2.4) * 1.5;
  const pointAng = pointing ? -14 + Math.sin(t * 7) * 5 : 10;
  let splash = '';
  if (wading) {
    const r1 = 22 + ((t * 36) % 24);
    const o1 = Math.max(0, 1 - (r1 - 22) / 24) * 0.85;
    splash = `<ellipse cx="0" cy="-2" rx="${r1.toFixed(1)}" ry="${(r1 * 0.32).toFixed(1)}" fill="none" stroke="#fff" stroke-width="4" opacity="${o1.toFixed(2)}"/>
      <circle cx="${(-24 + Math.sin(t * 12) * 5).toFixed(1)}" cy="${(-12 - Math.abs(Math.sin(t * 10)) * 10).toFixed(1)}" r="4.5" fill="#fff" opacity="0.85"/>
      <circle cx="${(26 + Math.cos(t * 11) * 5).toFixed(1)}" cy="${(-10 - Math.abs(Math.cos(t * 10)) * 10).toFixed(1)}" r="4" fill="#fff" opacity="0.85"/>`;
  }
  const parentEye = happy
    ? `<path d="M 8 -105 Q 14 -111 20 -105" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`
    : `<circle cx="14" cy="-104" r="3.6" fill="${C.ink}"/>`;
  const kidEye = happy
    ? `<path d="M 3 -43 Q 8 -49 13 -43" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>`
    : `<circle cx="8" cy="-43" r="3.4" fill="${C.ink}"/>`;

  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    ${splash}
    <!-- 親の足 -->
    <line x1="-8" y1="-28" x2="${(-10 - step).toFixed(1)}" y2="0" stroke="#5b4331" stroke-width="11" stroke-linecap="round"/>
    <line x1="10" y1="-28" x2="${(12 + step).toFixed(1)}" y2="0" stroke="#5b4331" stroke-width="11" stroke-linecap="round"/>
    <!-- 子ども（親の背中に乗って高い位置にいる！） -->
    <g transform="translate(-14 -118)">
      <!-- 子どもの小さな足（親の腰にちょこん） -->
      <path d="M -4 26 Q 10 34 18 28" fill="none" stroke="#d96b4e" stroke-width="9" stroke-linecap="round"/>
      <!-- 子どもの体（あたたかい朱・山吹の着物ベスト） -->
      <path d="M -18 -14 Q -22 24 -12 30 L 14 28 Q 20 12 16 -14 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M -14 8 L 15 6" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
      <!-- 子どもの頭 -->
      <circle cx="2" cy="-42" r="22" fill="#f7d7be" stroke="#4a3529" stroke-width="3.5"/>
      <!-- 髪の毛＆かわいい赤いリボン -->
      <path d="M -20 -44 C -22 -68 20 -70 22 -46 C 14 -56 -4 -58 -14 -44 Z" fill="#4a3529"/>
      <circle cx="-15" cy="-58" r="7.5" fill="#4a3529"/>
      <circle cx="-10" cy="-61" r="4.5" fill="${C.redUi}"/>
      <!-- 表情 -->
      <circle cx="9" cy="-38" r="4" fill="#f3a69b" opacity="0.65"/>
      ${kidEye}
      <path d="M 5 -32 Q 11 -27 16 -32" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
      <!-- 子どもの腕（指さしアニメ） -->
      <g transform="translate(8 -10) rotate(${pointAng.toFixed(1)})">
        <path d="M 0 0 L ${pointing ? 38 : 22} ${pointing ? -6 : 6}" stroke="#e87d5a" stroke-width="9" stroke-linecap="round"/>
        <circle cx="${pointing ? 41 : 24}" cy="${pointing ? -7 : 7}" r="5.5" fill="#f7d7be" stroke="#4a3529" stroke-width="2.5"/>
      </g>
    </g>
    <!-- 親の体（松葉グリーンの和モダン羽織） -->
    <path d="M -22 -84 Q -26 -42 -22 -24 L 24 -24 Q 28 -48 20 -84 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -22 -46 L 24 -46" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
    <!-- おんぶひも -->
    <path d="M -16 -82 Q 0 -64 16 -46" fill="none" stroke="${C.goldSoft}" stroke-width="7" stroke-linecap="round"/>
    <!-- 親の頭 -->
    <circle cx="4" cy="-106" r="24" fill="#f6d6bd" stroke="#4a3529" stroke-width="3.8"/>
    <path d="M -20 -108 C -22 -135 26 -136 27 -110 C 16 -122 -2 -122 -14 -106 Z" fill="#4a3529"/>
    <circle cx="-18" cy="-118" r="9" fill="#4a3529"/>
    <!-- 親の表情 -->
    <circle cx="17" cy="-97" r="4.5" fill="#f3a69b" opacity="0.55"/>
    ${parentEye}
    <path d="M 10 -91 Q 16 -87 21 -91" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    <!-- 親の腕（背中を支える） -->
    <path d="M 6 -72 Q -10 -66 -18 -76" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="-19" cy="-77" r="6" fill="#f6d6bd" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

// hookカード右側のかわいい川辺ミニ絵
function hookRiverVignette(cx, cy, t, s = 1) {
  const wv = Math.sin(t * 3.5) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <clipPath id="hookvig"><rect x="-185" y="-145" width="370" height="290" rx="28"/></clipPath>
    <rect x="-185" y="-145" width="370" height="290" rx="28" fill="#eaf6fc" stroke="${C.blueSoft}" stroke-width="6"/>
    <g clip-path="url(#hookvig)">
      <!-- やさしい太陽と雲 -->
      <circle cx="122" cy="-92" r="28" fill="${C.gold}" opacity="0.85"/>
      <ellipse cx="-65" cy="-95" rx="46" ry="18" fill="#fff" opacity="0.9"/>
      <circle cx="-48" cy="-104" r="18" fill="#fff" opacity="0.9"/>
      <!-- 遠くの緑の山 -->
      <path d="M -195 15 Q -90 -42 15 15 Q 110 -38 200 18 L 200 60 L -195 60 Z" fill="#b7d9b0"/>
      <!-- 川（浅瀬の石がきらきら） -->
      <rect x="-190" y="18" width="380" height="135" fill="#7fc8e6"/>
      <ellipse cx="65" cy="78" rx="95" ry="26" fill="#bde7f4" opacity="0.85"/>
      <ellipse cx="30" cy="82" rx="18" ry="8" fill="#e6cfa0"/>
      <ellipse cx="75" cy="74" rx="22" ry="9" fill="#dfc490"/>
      <ellipse cx="115" cy="86" rx="15" ry="7" fill="#e6cfa0"/>
      <path d="M -40 48 Q ${-22 + wv} 42 -4 48 T 32 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <path d="M 45 112 Q ${65 - wv} 106 85 112 T 125 112" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      <!-- 手前の草の岸 -->
      <path d="M -195 10 L -18 10 Q 8 28 -12 155 L -195 155 Z" fill="#7ec074"/>
      <!-- 親とおんぶの子 -->
      ${piggybackPair(-78, 128, t, { dir: 1, pointing: true, happy: true, s: 0.92 })}
      <!-- きらきら -->
      <path d="M 68 38 L 72 48 L 82 52 L 72 56 L 68 66 L 64 56 L 54 52 L 64 48 Z" fill="${C.gold}" opacity="${(0.65 + 0.35 * Math.sin(t * 5)).toFixed(2)}"/>
    </g>
  </g>`;
}

// クイズ1番アイコン：子どもが川をぴょーんとスーパージャンプ！
function iconSuperJump(cx, cy, t, s = 1) {
  const jumpY = -36 - Math.abs(Math.sin(t * 4)) * 18;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-135" y="18" width="270" height="58" rx="16" fill="#7cc6e8"/>
    <path d="M -135 28 L -72 28 L -64 76 L -135 76 Z" fill="#7bc072"/>
    <path d="M 72 28 L 135 28 L 135 76 L 64 76 Z" fill="#7bc072"/>
    <!-- ジャンプの点線アーチ -->
    <path d="M -92 22 Q 0 -92 92 22" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
    <!-- ぴょーんと飛ぶ子ども -->
    <g transform="translate(0 ${jumpY.toFixed(1)}) rotate(-12)">
      <path d="M -16 -8 L 14 -8 L 18 18 L -14 18 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="0" cy="-26" r="18" fill="#f7d7be" stroke="#4a3529" stroke-width="3.5"/>
      <path d="M -18 -28 C -18 -48 18 -48 18 -28 C 10 -36 -8 -36 -18 -28 Z" fill="#4a3529"/>
      <circle cx="6" cy="-26" r="3" fill="${C.ink}"/>
      <path d="M -16 -4 L -32 -16 M 14 -4 L 30 -18" stroke="#e87d5a" stroke-width="7" stroke-linecap="round"/>
      <path d="M -8 18 L -18 32 M 10 18 L 22 30" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    </g>
    <path d="M 52 -54 L 56 -44 L 66 -40 L 56 -36 L 52 -26 L 48 -36 L 38 -40 L 48 -44 Z" fill="${C.gold}"/>
  </g>`;
}

// クイズ2番アイコン：水の中で息を止めて泳ぐ子ども
function iconUnderwater(cx, cy, t, s = 1) {
  const sw = Math.sin(t * 3.5) * 7;
  const b1 = ((t * 28) % 52);
  const b2 = (((t + 0.8) * 28) % 52);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-135" y="-58" width="270" height="134" rx="22" fill="#6abbe2" stroke="${C.blueUi}" stroke-width="5"/>
    <path d="M -120 -36 Q -90 -44 -60 -36 T 0 -36 T 60 -36 T 120 -36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    <!-- ぷくぷく泡 -->
    <circle cx="48" cy="${(8 - b1).toFixed(1)}" r="7" fill="none" stroke="#fff" stroke-width="3.5" opacity="${(1 - b1 / 52).toFixed(2)}"/>
    <circle cx="68" cy="${(16 - b2).toFixed(1)}" r="5" fill="none" stroke="#fff" stroke-width="3" opacity="${(1 - b2 / 52).toFixed(2)}"/>
    <!-- 泳ぐ子ども -->
    <g transform="translate(${sw.toFixed(1)} 16)">
      <ellipse cx="-26" cy="4" rx="28" ry="15" fill="#e87d5a" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="14" cy="-2" r="20" fill="#f7d7be" stroke="#4a3529" stroke-width="3.5"/>
      <path d="M -4 -8 C -4 -26 28 -26 30 -8 C 20 -16 6 -16 -4 -8 Z" fill="#4a3529"/>
      <!-- ゴーグル＆ぷくーっとほっぺ -->
      <rect x="10" y="-10" width="22" height="12" rx="6" fill="#fff" stroke="${C.gold}" stroke-width="3.5"/>
      <circle cx="21" cy="-4" r="3" fill="${C.ink}"/>
      <circle cx="22" cy="8" r="6" fill="#f49d90" opacity="0.8"/>
      <path d="M -52 0 L -72 -10 M -52 10 L -72 18" stroke="#f7d7be" stroke-width="7" stroke-linecap="round"/>
    </g>
  </g>`;
}

// クイズ3番アイコン：おんぶの高い場所から浅瀬を見つけて指さす！
function iconPiggybackSpot(cx, cy, t, s = 1) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-135" y="18" width="270" height="58" rx="16" fill="#82cbe8"/>
    <path d="M -135 16 L -40 16 L -30 76 L -135 76 Z" fill="#7bc072"/>
    <!-- 浅瀬の石（金色に光る） -->
    <ellipse cx="64" cy="48" rx="52" ry="18" fill="#f3dfa7" opacity="0.9"/>
    <ellipse cx="42" cy="50" rx="14" ry="7" fill="#d9b97e"/>
    <ellipse cx="76" cy="44" rx="16" ry="8" fill="#d9b97e"/>
    <!-- 金色の視線コーン -->
    ${fovCone(-68, -42, 30, 26, 175, { color: C.gold, o: 0.34 * pulse, stroke: true })}
    <!-- 親と子ども（おんぶ） -->
    ${piggybackPair(-76, 52, t, { dir: 1, pointing: true, happy: true, s: 0.56 })}
    <path d="M 68 8 L 72 18 L 82 22 L 72 26 L 68 36 L 64 26 L 54 22 L 64 18 Z" fill="${C.gold}" opacity="${pulse.toFixed(2)}"/>
  </g>`;
}

// 豆知識（右カード）：大人も子どものひらめきにハッとする図解
function iconListenSparkle(cx, cy, t, s = 1) {
  const gl = 0.7 + 0.3 * Math.sin(t * 4.5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：子ども（ひらめきを伝える） -->
    <g transform="translate(-145 36)">
      <path d="M -22 -22 L 22 -22 L 26 24 L -26 24 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="0" cy="-48" r="26" fill="#f7d7be" stroke="#4a3529" stroke-width="4"/>
      <path d="M -26 -50 C -26 -78 26 -78 26 -50 C 14 -60 -12 -60 -26 -50 Z" fill="#4a3529"/>
      <circle cx="-18" cy="-68" r="9" fill="#4a3529"/>
      <circle cx="-13" cy="-71" r="5" fill="${C.redUi}"/>
      <circle cx="8" cy="-48" r="3.6" fill="${C.ink}"/>
      <path d="M 4 -37 Q 10 -31 16 -37" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- 中央：きらめく電球／ひらめき -->
    <g transform="translate(0 -32)">
      <circle cx="0" cy="0" r="40" fill="${C.goldSoft}" opacity="${gl.toFixed(2)}"/>
      <circle cx="0" cy="-4" r="24" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-11" y="18" width="22" height="10" rx="4" fill="#9a8b78" stroke="#4a3529" stroke-width="3"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a =>
        `<line x1="0" y1="-34" x2="0" y2="-45" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round" transform="rotate(${a})"/>`
      ).join('')}
      <path d="M -7 -4 L 0 -14 L 7 -4 L 0 6 Z" fill="#fff"/>
    </g>
    <!-- つなぐやさしい点線矢印 -->
    ${arrow(-100, -10, -48, -26, { color: C.gold, width: 7, head: 16, dashed: '8 8' })}
    ${arrow(48, -26, 100, -10, { color: C.accent, width: 7, head: 16, dashed: '8 8' })}
    <!-- 右：大人（にっこりうなずいて聞く） -->
    <g transform="translate(145 42)">
      <path d="M -28 -44 L 28 -44 L 34 20 L -34 20 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="0" cy="-76" r="30" fill="#f6d6bd" stroke="#4a3529" stroke-width="4"/>
      <path d="M -30 -78 C -30 -110 30 -110 30 -78 C 16 -90 -14 -90 -30 -78 Z" fill="#4a3529"/>
      <circle cx="24" cy="-92" r="11" fill="#4a3529"/>
      <path d="M -14 -76 Q -8 -82 -2 -76" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -14 -63 Q -7 -57 0 -63" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>`;
}

// チャレンジ1アイコン：みつけたことをおうちのひとに教える
function iconTellParent(cx, cy, t) {
  const sp = 0.65 + 0.35 * Math.sin(t * 5);
  return `<g transform="translate(${cx} ${cy})">
    <!-- きらきら見つけた四つ葉のクローバー -->
    <g transform="translate(0 18)">
      <circle cx="0" cy="0" r="28" fill="${C.goldSoft}" opacity="${sp.toFixed(2)}"/>
      <circle cx="-8" cy="-8" r="9" fill="${C.accent}"/>
      <circle cx="8" cy="-8" r="9" fill="${C.accent}"/>
      <circle cx="-8" cy="8" r="9" fill="${C.accent}"/>
      <circle cx="8" cy="8" r="9" fill="${C.accent}"/>
      <line x1="0" y1="14" x2="0" y2="30" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 左：子どもが指さし -->
    <g transform="translate(-105 34) scale(0.85)">
      <path d="M -18 -20 L 18 -20 L 22 22 L -22 22 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-42" r="22" fill="#f7d7be" stroke="#4a3529" stroke-width="4"/>
      <path d="M -22 -44 C -22 -68 22 -68 22 -44 C 12 -52 -10 -52 -22 -44 Z" fill="#4a3529"/>
      <circle cx="7" cy="-42" r="3.4" fill="${C.ink}"/>
      <path d="M 4 -32 Q 10 -27 15 -32" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 18 -8 L 54 -14" stroke="#e87d5a" stroke-width="9" stroke-linecap="round"/>
    </g>
    <!-- 右：おうちのひとがにっこり -->
    <g transform="translate(105 36) scale(0.85)">
      <path d="M -24 -36 L 24 -36 L 28 20 L -28 20 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-64" r="26" fill="#f6d6bd" stroke="#4a3529" stroke-width="4"/>
      <path d="M -26 -66 C -26 -94 26 -94 26 -66 C 14 -76 -12 -76 -26 -66 Z" fill="#4a3529"/>
      <path d="M -12 -64 Q -7 -70 -2 -64" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M -12 -52 Q -6 -47 0 -52" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M -46 -60 C -46 -68 -36 -68 -36 -60 C -36 -68 -26 -68 -26 -60 C -26 -50 -36 -44 -36 -44 C -36 -44 -46 -50 -46 -60 Z" fill="${C.redUi}" opacity="0.85"/>
    </g>
  </g>`;
}

// チャレンジ2アイコン：親子で目線をくらべてみる
function iconCompareView(cx, cy, t) {
  const sw = Math.sin(t * 3) * 4;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 2つの高さの視線コーン -->
    ${fovCone(-82, -26, 2 + sw * 0.4, 18, 220, { color: C.blueUi, o: 0.24, stroke: true })}
    ${fovCone(-18, 12, -2 - sw * 0.4, 18, 180, { color: C.gold, o: 0.28, stroke: true })}
    <!-- 親（高い目線） -->
    <g transform="translate(-95 40) scale(0.8)">
      <path d="M -24 -42 L 24 -42 L 28 18 L -28 18 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-70" r="25" fill="#f6d6bd" stroke="#4a3529" stroke-width="4"/>
      <path d="M -25 -72 C -25 -98 25 -98 25 -72 C 12 -82 -12 -82 -25 -72 Z" fill="#4a3529"/>
      <circle cx="9" cy="-70" r="3.4" fill="${C.ink}"/>
    </g>
    <!-- 子ども（低い目線） -->
    <g transform="translate(-28 42) scale(0.76)">
      <path d="M -18 -20 L 18 -20 L 22 20 L -22 20 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-42" r="22" fill="#f7d7be" stroke="#4a3529" stroke-width="4"/>
      <path d="M -22 -44 C -22 -66 22 -66 22 -44 C 12 -52 -10 -52 -22 -44 Z" fill="#4a3529"/>
      <circle cx="8" cy="-42" r="3.4" fill="${C.ink}"/>
    </g>
    <!-- 右：見える星とお花 -->
    <path d="M 118 -28 L 123 -16 L 135 -12 L 123 -8 L 118 4 L 113 -8 L 101 -12 L 113 -16 Z" fill="${C.gold}"/>
    <circle cx="118" cy="24" r="10" fill="#f3a69b"/>
    <circle cx="118" cy="24" r="4.5" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const mainCard = card(1480, 410, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: -210, y: -158 }) +
      rubyText(-210, -48, '「負うた子に教えられて', 'おうたこに おしえられて', { size: 58, rubySize: 22, fill: C.accent }) +
      rubyText(-210, 62, '浅瀬を渡る」', 'あさせを わたる', { size: 64, rubySize: 24, fill: C.accent }) +
      text(-210, 148, 'おとなより ちいさな こどもが きづいた りゆうは？', { size: 32, w: 900, fill: C.redUi }) +
      hookRiverVignette(495, 4, t, 1.02);
    out += pop(mainCard, t, cue(0), 960, 340);

    // うさぎのみみ（S）が登場して質問！
    out += kidShow('S', t, 345, 845, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 735, 685, 410, 675, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1540, 680);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：こどもが きづいた りゆうは？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 158);
    const cur = curLine();
    const cards = [
      ['1', 'かわを ぴょーんと', 'とびこえたから', 'スーパー ジャンプ！？', iconSuperJump(0, -48, t, 1.0)],
      ['2', 'みずの なかで', 'いきが ながいから', 'もぐって さがした！？', iconUnderwater(0, -48, t, 0.96)],
      ['3', 'たかい ばしょから', 'よく みえたから', 'おんぶの めせん！', iconPiggybackSpot(0, -48, t, 1.0)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(500, 430, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 88, l1, { size: 35, w: 900, fill: C.ink }) +
        text(0, 134, l2, { size: 35, w: 900, fill: C.ink }) +
        text(0, 180, sub, { size: 25, w: 700, fill: C.muted });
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

// ---------- 3. たかい してん 視野角（しやかく）図解 ----------
SCENES.push({
  id: 'sim_view',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // フェーズ進行
    // cue(0): 川のまえに親とおんぶの子
    // cue(1): 浅い場所と深い場所の説明
    // cue(2): Phase 1 大人の低い視野角（青・反射で見えにくい）
    // cue(3): Phase 2 子どもの高い視野角（金・よく見える！）
    // cue(4): まめ吹き出し「たかいと よく みえるね！」
    // cue(5): 浅瀬がくっきり光る！「あっちが あさいよ！」
    // cue(6): Phase 3 浅瀬をちゃぷちゃぷ安全に渡る！
    const p1In = eio(prog(t, cue(2), 0.7));
    const p2In = eio(prog(t, cue(3), 0.8));
    const p1Vis = p1In * (1 - p2In);
    const reveal = eio(prog(t, cue(5) - 0.2, 1.0));
    const wade = eio(prog(t, cue(6), 3.5));

    // 左：川の断面＋3/4 視野角ステージ (x:75..1140, y:148..830)
    out += `<g>`;
    out += `<rect x="75" y="148" width="1065" height="682" rx="32" fill="#edf7fb" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="riverclip"><rect x="79" y="152" width="1057" height="674" rx="28"/></clipPath>`;
    out += `<g clip-path="url(#riverclip)">`;

    // 空と太陽・雲・遠くの丘
    out += `<rect x="75" y="148" width="1065" height="360" fill="#eef8fc"/>`;
    out += `<circle cx="1010" cy="230" r="46" fill="${C.gold}" opacity="0.28" filter="url(#soft)"/>`;
    out += `<circle cx="1010" cy="230" r="34" fill="${C.gold}" opacity="0.92"/>`;
    out += cloud(710, 225, 0.52, '#fff', 0.9);
    out += cloud(460, 205, 0.36, '#fff', 0.82);
    out += `<path d="M 75 495 Q 320 405 580 475 Q 840 398 1145 485 L 1145 530 L 75 530 Z" fill="#cce2c3"/>`;

    // 川の水面ベース（奥＝浅瀬ゾーン、手前＝深いゾーン）
    const riverBase = mix('#5c9ec4', '#4d8cb3', reveal);
    out += `<rect x="295" y="490" width="675" height="345" fill="${riverBase}"/>`;

    // 手前の深いゾーン（濃い青＋うねり）
    const deepOp = lerp(0.32, 0.92, Math.max(prog(t, cue(1), 0.7) * 0.45, reveal));
    out += `<path d="M 295 628 Q 520 612 720 632 Q 860 645 965 622 L 965 835 L 295 835 Z" fill="#2d648c" opacity="${deepOp.toFixed(2)}"/>`;
    [[445, 700], [635, 730], [810, 695], [535, 775], [755, 778]].forEach(([wx, wy], i) => {
      const dx = Math.sin(t * 2.8 + i * 1.3) * 8;
      out += `<path d="M ${wx - 34 + dx} ${wy} Q ${wx - 17 + dx} ${wy - 7} ${wx + dx} ${wy} T ${wx + 34 + dx} ${wy}" fill="none" stroke="#8ec7e6" stroke-width="4" stroke-linecap="round" opacity="${(0.45 * deepOp).toFixed(2)}"/>`;
    });

    // 奥〜中央の「浅瀬（あさせ）」砂州＆石の道（reveal でくっきり明るく浮かび上がる！）
    const shallowOp = lerp(0.25, 1.0, reveal);
    out += `<g opacity="${shallowOp.toFixed(2)}">
      <path d="M 300 530 Q 470 518 635 532 Q 800 546 965 526 L 965 604 Q 800 622 635 608 Q 470 594 300 606 Z" fill="#8fd6eb"/>
      <path d="M 315 544 Q 480 534 635 546 Q 795 558 955 540 L 955 592 Q 795 608 635 596 Q 480 584 315 594 Z" fill="#efdca8" opacity="${lerp(0.35, 0.92, reveal).toFixed(2)}"/>
      <!-- 透けて見える浅瀬の丸い石 -->
      <ellipse cx="410" cy="568" rx="22" ry="9" fill="#d9be82"/>
      <ellipse cx="495" cy="560" rx="26" ry="10" fill="#cfb274"/>
      <ellipse cx="585" cy="572" rx="24" ry="9" fill="#d9be82"/>
      <ellipse cx="675" cy="564" rx="28" ry="10" fill="#cfb274"/>
      <ellipse cx="770" cy="572" rx="24" ry="9" fill="#d9be82"/>
      <ellipse cx="860" cy="562" rx="25" ry="10" fill="#cfb274"/>
    </g>`;

    // Phase 1：水面のきらきら反射グレア（大人の低い目線では浅瀬も深みも同じに見える！）
    const glare = p1Vis;
    if (glare > 0.02) {
      out += `<rect x="300" y="505" width="660" height="295" fill="#d9f0fa" opacity="${(0.55 * glare).toFixed(2)}"/>`;
      for (let k = 0; k < 7; k++) {
        const gx = 370 + k * 88 + Math.sin(t * 4 + k) * 14;
        const gy = 538 + (k % 3) * 72;
        out += `<line x1="${gx - 38}" y1="${gy}" x2="${gx + 38}" y2="${gy}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="${(0.82 * glare).toFixed(2)}"/>`;
      }
    }

    // 左岸と右岸（緑の草＋断面）
    out += `<path d="M 75 480 L 312 480 Q 338 500 322 570 L 315 835 L 75 835 Z" fill="#7bc072"/>`;
    out += `<path d="M 75 565 L 320 565 L 315 835 L 75 835 Z" fill="#c9ad82" opacity="0.55"/>`;
    out += `<path d="M 948 480 L 1145 480 L 1145 835 L 945 835 Q 934 555 948 480 Z" fill="#7bc072"/>`;
    out += `<path d="M 946 565 L 1145 565 L 1145 835 L 945 835 Z" fill="#c9ad82" opacity="0.55"/>`;
    // 右岸のゴール目印（かわいい花と木の杭）
    out += `<circle cx="1075" cy="498" r="8" fill="${C.gold}"/><circle cx="1098" cy="512" r="7" fill="#f3a69b"/>`;

    // 浅瀬ルート点線（reveal > 0.25 で光る道筋を表示！）
    if (reveal > 0.25) {
      const rp = clamp((reveal - 0.25) / 0.75);
      out += routeLine([[325, 568], [500, 564], [645, 570], [790, 570], [945, 564]], rp, { color: C.gold, width: 9, dashed: '16 14', dot: false, o: 0.95 });
    }

    // 浅瀬・深い場所のラベル（水面上の見やすい位置）
    if (glare > 0.35) {
      out += g(badge('きらきら はんしゃして みえにくい！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 635, y: 655, o: glare });
    }
    if (reveal > 0.3) {
      out += g(badge('あさせ（みずが あさい！）', { fill: C.gold, color: C.ink, size: 25, pad: 20 }), { x: 635, y: 446, o: reveal * (1 - clamp((wade - 0.2) * 2.5) * 0.65) });
      out += g(badge('ふかい ばしょ（あぶない）', { fill: '#27577a', size: 24, pad: 20 }), { x: 635, y: 745, o: reveal });
    }

    // 親＆おんぶの子ども位置（待機 → cue(6) で浅瀬をちゃぷちゃぷ渡る！）
    const px = lerp(225, 1025, wade);
    const py = wade <= 0.01 ? 525
      : wade < 0.16 ? lerp(525, 572, wade / 0.16)
      : wade < 0.84 ? 572 + Math.sin(((wade - 0.16) / 0.68) * Math.PI) * 4
      : lerp(572, 525, (wade - 0.84) / 0.16);
    const isWalking = wade > 0.01 && wade < 0.99;
    const isWading = px > 320 && px < 945;

    // 視野角コーン（渡り始める前にフェードアウト）
    const coneFade = 1 - clamp(wade * 4);
    if (p1Vis * coneFade > 0.02) {
      // 大人の低い視点（水面ぎりぎりの浅い角度）
      out += fovCone(px + 18, py - 118, 13, 18, 630, { color: C.blueUi, o: 0.28 * p1Vis * coneFade, stroke: true });
      out += g(text(0, 0, 'おとなの めせん（ひくい）', { size: 24, w: 900, fill: C.blueUi }), { x: 455, y: 400, o: p1Vis * coneFade });
    }
    if (p2In * coneFade > 0.02) {
      // 子どもの高い視点（上から見下ろす急な角度で水底まで透けて見える！）
      out += fovCone(px - 2, py - 190, 24, 28, 690, { color: C.gold, o: 0.30 * p2In * coneFade, stroke: true });
      out += g(text(0, 0, 'こどもの めせん（たかい！）', { size: 25, w: 900, fill: C.ochre }), { x: 485, y: 318, o: p2In * coneFade });
    }

    // 親とおんぶの子ども本体（右向き dir=1 で進行方向と一致！）
    out += piggybackPair(px, py, t, {
      dir: 1,
      walking: isWalking,
      wading: isWading,
      pointing: p2In > 0.3 && wade < 0.85,
      happy: reveal > 0.4 || wade > 0.8,
      s: 1.14,
    });

    // ステージ内ミニ吹き出し（親の困り声 → 子どもの発見声 → 安全ゴール）
    if (p1Vis * coneFade > 0.2) {
      out += g(bubble(420, 74, 'どこが あさいか わからないな…', { size: 25, tail: 'left', fill: '#fff', color: C.blueUi }),
        { x: 435, y: 278, o: p1Vis * coneFade });
    }
    if (reveal * coneFade > 0.2) {
      out += g(bubble(310, 76, 'あっちが あさいよ！', { size: 28, tail: 'left', fill: C.goldSoft, color: C.ink }),
        { x: 415, y: 235, o: reveal * coneFade });
    }
    if (wade > 0.88) {
      const fin = prog(t, cue(6) + 3.0, 0.5);
      out += pop(badge('あんぜんに わたれた！', { fill: C.accent, size: 30, pad: 24 }), t, cue(6) + 3.0, 765, 290);
      out += g(`<path d="M 968 275 L 974 289 L 988 295 L 974 301 L 968 315 L 962 301 L 948 295 L 962 289 Z" fill="${C.gold}"/>`, { o: fin });
    }

    out += `</g></g>`;

    // 右パネル（x:1175..1875, center 1525）
    out += pop(badge('おんぶで たかい ばしょ！', { fill: C.accent, size: 32, pad: 26 }), t, 0.2, 1525, 190);

    // 比較ミニカード①：大人のめせん
    out += pop(card(660, 165, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('おとなの めせん（ひくい）', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -46 }) +
      text(0, 12, 'みずが きらきら はんしゃして', { size: 30, w: 900, fill: C.ink }) +
      text(0, 52, 'あさい ばしょが みえにくい', { size: 28, w: 700, fill: C.muted }),
      t, cue(2), 1525, 332);

    // 比較ミニカード②：子どものめせん＋まとめ
    out += pop(card(660, 185, { fill: '#fffdf5', stroke: C.gold, sw: 6 }) +
      g(badge('こどもの めせん（たかい！）', { fill: C.gold, color: C.ink, size: 24, pad: 20 }), { x: 0, y: -56 }) +
      text(0, 4, 'うえから みると あさせが くっきり！', { size: 31, w: 900, fill: C.redUi }) +
      text(0, 52, 'ちがう みかたを すると、みえる ものが かわる！', { size: 24, w: 700, fill: C.ink }),
      t, cue(3), 1525, 528);

    // しばいぬのまめ（B）が登場！
    out += kidShow('B', t, 1735, 835, { s: 0.54, start: cue(3) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1425, 715, 1680, 692, 36);
    return out;
  },
});

// ---------- 4. はかせの豆知識（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの ことばの ひみつ（むかしから つたわる ことわざ）', { fill: C.ochre, size: 32, pad: 30 }), t, 0.2, 960, 152);

    // 左カード：ことばの ひみつ（負うた・浅瀬のやさしい解説）
    const leftCard = card(830, 500, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ことばの ひみつ', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -188 }) +
      // ボックス1：負うた＝おんぶした
      `<rect x="-365" y="-128" width="730" height="142" rx="22" fill="#fff" stroke="${C.goldSoft}" stroke-width="4"/>` +
      rubyText(-205, -42, '負うた', 'おうた', { size: 52, rubySize: 22, fill: C.accent }) +
      text(-68, -55, '＝', { size: 46, w: 900, fill: C.ochre }) +
      text(155, -72, 'おんぶした', { size: 44, w: 900, fill: C.ink }) +
      text(155, -24, 'むかしの いいかた だよ', { size: 25, w: 700, fill: C.muted }) +
      // ボックス2：浅瀬＝みずがあさくてわたりやすいばしょ
      `<rect x="-365" y="42" width="730" height="156" rx="22" fill="#fff" stroke="${C.blueSoft}" stroke-width="4"/>` +
      rubyText(-205, 134, '浅瀬', 'あさせ', { size: 52, rubySize: 22, fill: C.blueUi }) +
      text(-68, 120, '＝', { size: 46, w: 900, fill: C.ochre }) +
      text(155, 96, 'みずが あさくて', { size: 36, w: 900, fill: C.ink }) +
      text(155, 146, 'わたりやすい ばしょ', { size: 36, w: 900, fill: C.ink });
    out += pop(leftCard, t, cue(1) - 0.1, 520, 478);

    // 右カード：おとなも こどもから おそわる！
    const rightCard = card(775, 405, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('おとなも こどもから おそわる！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -148 }) +
      iconListenSparkle(0, -16, t, 0.94) +
      text(0, 96, 'じぶんより ちいさい ひとや しらない ひとの', { size: 28, w: 900, fill: C.ink }) +
      text(0, 142, 'ひとことにも、だいじな ヒントが あるんだよ！', { size: 30, w: 900, fill: C.redUi });
    out += pop(rightCard, t, cue(3) - 0.1, 1410, 428);

    // ふくろうのはかせ（K）登場！
    out += kidShow('K', t, 1735, 845, { s: 0.62, start: cue(1) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1320, 735, 1665, 725, 36);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // Part A：正解発表（3番）
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1420, 210) +
        `<circle cx="-610" cy="0" r="52" fill="${C.accent}"/>` +
        text(-610, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconPiggybackSpot(-445, 0, t, 0.68) +
        text(-310, -28, 'おんぶで たかい ばしょから みて、', { size: 46, w: 900, anchor: 'start', fill: C.ink }) +
        text(-310, 36, 'あさい ばしょに きづいたから', { size: 48, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 365);
      // せいかい！の赤い丸を「3」の丸の中心（960 - 610 = 350, y = 365）にぴったり合わせる
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -138, 'せいかい！', { size: 52, w: 900, fill: C.redUi }),
        { x: 350, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['ちがう めせん で みえる', C.blueUi],
        ['ちいさな ひとの ひらめき', C.gold],
        ['みんなの いけんを きこう', C.accent],
      ], t, 960, 628, { size: 35, gap: 30, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }

    // Part B：きょうの チャレンジ！（6歳向け）
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 44, pad: 38 }), t, cue(1), 960, 160);
      // チャレンジカード1
      b += pop(card(680, 345, { stroke: C.goldSoft, sw: 6 }) +
        iconTellParent(0, -68, t) +
        text(0, 34, '① おうちで きづいた ことを', { size: 33, w: 900, fill: C.ink }) +
        text(0, 80, 'おうちのひとに おしえてあげよう！', { size: 31, w: 900, fill: C.accent }) +
        text(0, 128, '「あっ、これ みつけたよ！」って いってみよう', { size: 23, w: 700, fill: C.muted }),
        t, cue(2), 560, 415);
      // チャレンジカード2
      b += pop(card(680, 345, { stroke: C.blueSoft, sw: 6 }) +
        iconCompareView(0, -68, t) +
        text(0, 34, '② おうちのひとと「どんな ふうに', { size: 32, w: 900, fill: C.ink }) +
        text(0, 80, 'みえる？」って くらべてみよう！', { size: 32, w: 900, fill: C.blueUi }) +
        text(0, 128, 'たかさが ちがうと、あたらしい はっけんが あるよ', { size: 23, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1320, 415);
      // うさぎのみみ（S）が登場！
      b += kidShow('S', t, 1720, 835, { s: 0.54, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('S', 1315, 705, 1665, 668, 36);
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
    out += g(badge(EPISODE_NO + ' ｜ おうたこにおしえられて', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
