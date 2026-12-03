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
const TOPIC = '井の中の蛙';
const EPISODE_NO = 'No.003';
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
// みぢかなことば図鑑 第3話：「井の中の蛙」が見ている空って、どれくらい狭い？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第3話 専用のSVGパーツ ----------

// かわいい絵本風カエル（足もと 0,0 基準）
function frogSvg(x, y, t, { s = 1, lookUp = false, jump = 0, happy = false, dir = 1 } = {}) {
  const breathe = Math.sin(t * 3.4) * 1.6;
  const eyeDy = lookUp ? -4.5 : 0;
  const stretch = 1 + jump * 0.16;
  const squish = 1 - jump * 0.08;
  const legAng = jump * 36;
  const blink = ((t + 1.3) % 5.5) > 5.34;
  return `<g transform="translate(${x.toFixed(1)} ${(y - breathe).toFixed(1)}) scale(${(dir * s * squish).toFixed(3)} ${(s * stretch).toFixed(3)})">
    <!-- うしろ足 -->
    <g transform="translate(-34 -12) rotate(${-legAng.toFixed(1)})">
      <ellipse cx="-8" cy="4" rx="18" ry="11" fill="#4aa64e" stroke="#2f5e31" stroke-width="4"/>
      <path d="M -22 10 L -32 14 M -18 12 L -24 18 M -10 12 L -12 18" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(34 -12) rotate(${legAng.toFixed(1)})">
      <ellipse cx="8" cy="4" rx="18" ry="11" fill="#4aa64e" stroke="#2f5e31" stroke-width="4"/>
      <path d="M 22 10 L 32 14 M 18 12 L 24 18 M 10 12 L 12 18" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <!-- まるい体 -->
    <ellipse cx="0" cy="-26" rx="44" ry="32" fill="#63bd67" stroke="#2f5e31" stroke-width="4.5"/>
    <!-- おなか -->
    <ellipse cx="0" cy="-16" rx="28" ry="19" fill="#dff5d1"/>
    <!-- まえ足 -->
    <path d="M -20 -18 L -24 -2 M 20 -18 L 24 -2" stroke="#2f5e31" stroke-width="5" stroke-linecap="round"/>
    <!-- ほっぺ -->
    <ellipse cx="-26" cy="-32" rx="7" ry="4.5" fill="#f4a298" opacity="0.85"/>
    <ellipse cx="26" cy="-32" rx="7" ry="4.5" fill="#f4a298" opacity="0.85"/>
    <!-- 目（まあるいカエル目） -->
    <g transform="translate(-20 -55)">
      <circle cx="0" cy="0" r="15" fill="#63bd67" stroke="#2f5e31" stroke-width="4"/>
      <circle cx="0" cy="0" r="10.5" fill="#fff"/>
      ${blink
        ? `<path d="M -6 0 Q 0 4 6 0" fill="none" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>`
        : `<circle cx="1" cy="${eyeDy}" r="5.5" fill="#233025"/><circle cx="3" cy="${eyeDy - 2}" r="2.2" fill="#fff"/>`}
    </g>
    <g transform="translate(20 -55)">
      <circle cx="0" cy="0" r="15" fill="#63bd67" stroke="#2f5e31" stroke-width="4"/>
      <circle cx="0" cy="0" r="10.5" fill="#fff"/>
      ${blink
        ? `<path d="M -6 0 Q 0 4 6 0" fill="none" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>`
        : `<circle cx="-1" cy="${eyeDy}" r="5.5" fill="#233025"/><circle cx="1" cy="${eyeDy - 2}" r="2.2" fill="#fff"/>`}
    </g>
    <!-- 口 -->
    ${happy
      ? `<path d="M -15 -34 Q 0 -18 15 -34 Z" fill="#d9655b" stroke="#2f5e31" stroke-width="3.5" stroke-linejoin="round"/>`
      : `<path d="M -16 -34 Q 0 ${lookUp ? -28 : -25} 16 -34" fill="none" stroke="#2f5e31" stroke-width="4" stroke-linecap="round"/>`}
  </g>`;
}

// 石づくりのミニ井戸（導入・ズームアウト・サムネ共通）
function stoneWellSvg(x, y, s = 1) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">
    <!-- 地面の草 -->
    <ellipse cx="0" cy="24" rx="88" ry="18" fill="#78b86a" opacity="0.7"/>
    <!-- 井戸の外かべ（石づみ） -->
    <path d="M -62 -36 L -66 20 Q 0 36 66 20 L 62 -36 Z" fill="#9da5ab" stroke="#474f56" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -63 -10 Q 0 4 63 -10 M -65 8 Q 0 22 65 8" fill="none" stroke="#626b73" stroke-width="3.5"/>
    <line x1="-22" y1="-34" x2="-24" y2="-10" stroke="#626b73" stroke-width="3"/>
    <line x1="24" y1="-34" x2="26" y2="-10" stroke="#626b73" stroke-width="3"/>
    <line x1="0" y1="-8" x2="0" y2="10" stroke="#626b73" stroke-width="3"/>
    <line x1="-38" y1="8" x2="-40" y2="24" stroke="#626b73" stroke-width="3"/>
    <line x1="36" y1="8" x2="38" y2="24" stroke="#626b73" stroke-width="3"/>
    <!-- 上ぶちの石リング -->
    <ellipse cx="0" cy="-36" rx="70" ry="20" fill="#b7bfc5" stroke="#474f56" stroke-width="4.5"/>
    <ellipse cx="0" cy="-36" rx="52" ry="12" fill="#25323f" stroke="#474f56" stroke-width="3"/>
  </g>`;
}

// クイズ1番アイコン：すごく高くジャンプするカエル
function iconJumpFrog(cx, cy, t, s = 1) {
  const hop = Math.abs(Math.sin(t * 4.2)) * 18;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="54" rx="58" ry="12" fill="${C.accentSoft}"/>
    ${cloud(-46, 26, 0.32, '#e4f3fc', 0.9)}
    ${cloud(52, 20, 0.28, '#e4f3fc', 0.9)}
    <path d="M -44 48 Q 0 -38 44 48" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
    ${frogSvg(0, 6 - hop, t, { s: 0.72, jump: 0.9, happy: true })}
    <path d="M -52 -32 L -46 -44 L -40 -32 L -28 -26 L -40 -20 L -46 -8 L -52 -20 L -64 -26 Z" fill="${C.gold}" opacity="0.9"/>
    <path d="M 48 -40 L 52 -48 L 56 -40 L 64 -36 L 56 -32 L 52 -24 L 48 -32 L 40 -36 Z" fill="${C.gold}" opacity="0.85"/>
  </g>`;
}

// クイズ2番アイコン：井戸の水が海につながっている
function iconWellOcean(cx, cy, t, s = 1) {
  const wv = Math.sin(t * 4.5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 地下の水道パイプ -->
    <path d="M -52 14 L -52 46 Q -52 58 -36 58 L 36 58 Q 52 58 52 42 L 52 18" fill="none" stroke="#5fb3e0" stroke-width="20" stroke-linecap="round"/>
    <path d="M -52 14 L -52 46 Q -52 58 -36 58 L 36 58 Q 52 58 52 42 L 52 18" fill="none" stroke="#bce4f7" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>
    <!-- 左：ミニ井戸 -->
    ${stoneWellSvg(-52, 4, 0.56)}
    <!-- 右：海と波 -->
    <rect x="12" y="-12" width="76" height="44" rx="14" fill="${C.blueUi}"/>
    <path d="M 18 4 Q ${30 + wv} -4 42 4 Q ${54 + wv} 12 66 4 Q ${76 + wv} -2 84 4" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 22 20 Q ${34 - wv} 14 46 20 Q ${58 - wv} 26 74 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// クイズ3番＆正解アイコン：暗い枠の中の小さな丸い青空
function iconRoundSky(cx, cy, t, s = 1) {
  const drift = Math.sin(t * 1.8) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="68" fill="#24303c" stroke="#5c6873" stroke-width="6"/>
    <circle cx="0" cy="0" r="54" fill="none" stroke="#394857" stroke-width="3" stroke-dasharray="10 8"/>
    <clipPath id="rsclip_${Math.round(cx)}_${Math.round(cy)}"><circle cx="0" cy="0" r="36"/></clipPath>
    <circle cx="0" cy="0" r="36" fill="#7ecbf5"/>
    <g clip-path="url(#rsclip_${Math.round(cx)}_${Math.round(cy)})">
      ${cloud(drift, 8, 0.22, '#fff', 0.96)}
    </g>
    <circle cx="0" cy="0" r="36" fill="none" stroke="#fff" stroke-width="3" opacity="0.65"/>
  </g>`;
}

// チャレンジ①アイコン：手で丸をつくってのぞく（望遠鏡ポーズ）
function iconHandsTelescope(cx, cy, t, s = 1) {
  const drift = Math.sin(t * 2.2) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左手の輪 -->
    <g transform="translate(-44 6)">
      <circle cx="0" cy="0" r="46" fill="#f7cfb0" stroke="#7d5840" stroke-width="4.5"/>
      <circle cx="0" cy="0" r="24" fill="#7ecbf5" stroke="#7d5840" stroke-width="3.5"/>
      <ellipse cx="${drift * 0.5}" cy="4" rx="12" ry="6" fill="#fff"/>
      <path d="M -38 -14 Q -46 0 -38 16 M -30 34 Q -10 46 14 38" fill="none" stroke="#c99573" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 右手の輪 -->
    <g transform="translate(44 6)">
      <circle cx="0" cy="0" r="46" fill="#f7cfb0" stroke="#7d5840" stroke-width="4.5"/>
      <circle cx="0" cy="0" r="24" fill="#7ecbf5" stroke="#7d5840" stroke-width="3.5"/>
      <ellipse cx="${-drift * 0.5}" cy="-2" rx="11" ry="5.5" fill="#fff"/>
      <path d="M 38 -14 Q 46 0 38 16 M 30 34 Q 10 46 -14 38" fill="none" stroke="#c99573" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- きらっマーク -->
    <path d="M 0 -58 L 4 -48 L 14 -44 L 4 -40 L 0 -30 L -4 -40 L -14 -44 L -4 -48 Z" fill="${C.gold}"/>
  </g>`;
}

// チャレンジ②アイコン：手をはずして広い世界がパッと開ける
function iconWideWorld(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 3.5) * 0.04;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-112" y="-56" width="224" height="112" rx="24" fill="#8ad0f5" stroke="${C.accent}" stroke-width="5"/>
    <!-- 虹 -->
    <path d="M -78 24 A 78 64 0 0 1 78 24" fill="none" stroke="#f58a7a" stroke-width="9" stroke-linecap="round"/>
    <path d="M -68 24 A 68 54 0 0 1 68 24" fill="none" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/>
    <path d="M -58 24 A 58 44 0 0 1 58 24" fill="none" stroke="#6ec797" stroke-width="9" stroke-linecap="round"/>
    <!-- 海 -->
    <path d="M -109 22 L 109 22 L 109 34 Q 109 53 90 53 L -90 53 Q -109 53 -109 34 Z" fill="${C.blueUi}"/>
    <path d="M -70 36 Q -54 30 -38 36 M 18 38 Q 34 32 50 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <!-- 太陽 -->
    <g transform="translate(66 -26) scale(${pulse.toFixed(3)})">
      <circle cx="0" cy="0" r="18" fill="${C.gold}"/>
    </g>
    <!-- 広がる矢印 -->
    <path d="M -126 0 L -148 0 M -140 -10 L -150 0 L -140 10" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 126 0 L 148 0 M 140 -10 L 150 0 L 140 10" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1260, 330, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      rubyText(0, 14, '「井の中の蛙」', 'いのなかのかわず', { size: 94, rubySize: 32, fill: C.accent }) +
      text(0, 114, 'いどの そこの かえるには、そらが どう みえてる？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 345);
    // 右下：井戸からひょっこり空を見あげるカエル
    out += pop(
      stoneWellSvg(0, 36, 1.35) +
      frogSvg(0, 2, t, { s: 1.08, lookUp: true }),
      t, cue(1) - 0.1, 1485, 705);
    // 大きな「？」吹き出し
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1710, 290);
    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 355, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 665, 420, 675, 44);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：いどの カエルは どう おもっていた？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'せかいで いちばん', 'たかく ジャンプできる', 'ジャンプ じまん？', iconJumpFrog(0, -68, t, 0.94)],
      ['2', 'いどの みずが', 'うみに つながっている', 'ちかの みちが ある？', iconWellOcean(0, -68, t, 0.94)],
      ['3', 'みえる まるい そらが', '「せかいの ぜんぶ」', 'これしか ないのかな？', iconRoundSky(0, -68, t, 0.96)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 470;
      const inner = card(535, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-156" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -154, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 64, l1, { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, l2, { size: 36, w: 900, fill: active ? C.redUi : C.ink }) +
        text(0, 168, sub, { size: 26, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 752, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 796, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 井戸の断面図＆カエルの視点（視野角約25度） ----------
SCENES.push({
  id: 'well_view',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const coneK = eo(prog(t, cue(1), 1.0));
    const povK = prog(t, cue(1), 0.7);
    const dripPhase = (t * 0.52) % 1;
    const dripY = lerp(310, 728, dripPhase * dripPhase);
    const rippleR = dripPhase > 0.92 ? lerp(4, 34, (dripPhase - 0.92) / 0.08) : 0;

    // 左パネル：深い井戸の断面図（x: 95..1015, y: 155..825）
    let well = `<rect x="95" y="155" width="920" height="670" rx="32" fill="#8e6c4b" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    well += `<clipPath id="wellclip"><rect x="99" y="159" width="912" height="662" rx="28"/></clipPath><g clip-path="url(#wellclip)">`;
    // 上の青空と草の地面
    well += `<rect x="95" y="155" width="920" height="130" fill="#82cdf5"/>`;
    well += cloud(240, 212, 0.36, '#fff', 0.92) + cloud(860, 205, 0.34, '#fff', 0.92) + cloud(555, 200, 0.28, '#fff', 0.96);
    well += `<rect x="95" y="274" width="920" height="32" fill="#68b05c"/>`;
    // 地層のやさしいしま模様
    well += `<rect x="95" y="306" width="920" height="520" fill="#8b6b4d"/>`;
    well += `<rect x="95" y="455" width="920" height="170" fill="#7b5c41" opacity="0.55"/>`;
    well += `<rect x="95" y="625" width="920" height="205" fill="#6a4e36" opacity="0.7"/>`;
    // 井戸の暗い縦穴（x: 455..655、幅200、深さ485）
    well += `<rect x="455" y="268" width="200" height="505" fill="#212d39"/>`;
    // 視野角コーン（約25°：カエルの目から上の開口へ）
    if (coneK > 0.01) {
      well += fovCone(555, 675, -90, 25, 520 * coneK, { color: C.gold, o: 0.36 * coneK, stroke: true });
    }
    // 左右の石かべレンガ
    for (let row = 0; row < 12; row++) {
      const yy = 278 + row * 41;
      const shadeL = row % 2 === 0 ? '#97a0a8' : '#858f97';
      const shadeR = row % 2 === 0 ? '#858f97' : '#97a0a8';
      well += `<rect x="415" y="${yy}" width="42" height="37" rx="6" fill="${shadeL}" stroke="#464f57" stroke-width="3"/>`;
      well += `<rect x="653" y="${yy}" width="42" height="37" rx="6" fill="${shadeR}" stroke="#464f57" stroke-width="3"/>`;
    }
    // 地上に出ている井戸のフチ石
    well += `<rect x="405" y="242" width="56" height="38" rx="8" fill="#b4bcc2" stroke="#464f57" stroke-width="4"/>`;
    well += `<rect x="649" y="242" width="56" height="38" rx="8" fill="#b4bcc2" stroke="#464f57" stroke-width="4"/>`;
    // 井戸の底の水面と波紋
    well += `<rect x="457" y="720" width="196" height="60" fill="#4aa0d1"/>`;
    well += `<path d="M 465 732 Q 510 726 555 732 Q 600 738 645 732" fill="none" stroke="#bce6fa" stroke-width="4" stroke-linecap="round"/>`;
    if (rippleR > 0) {
      well += `<ellipse cx="496" cy="730" rx="${rippleR.toFixed(1)}" ry="${(rippleR * 0.28).toFixed(1)}" fill="none" stroke="#fff" stroke-width="3" opacity="${(1 - rippleR / 36).toFixed(2)}"/>`;
    }
    // ぽたっと落ちる水滴
    if (dripPhase < 0.92) {
      well += `<path d="M 496 ${(dripY - 12).toFixed(1)} Q 504 ${dripY.toFixed(1)} 496 ${(dripY + 7).toFixed(1)} Q 488 ${dripY.toFixed(1)} 496 ${(dripY - 12).toFixed(1)} Z" fill="#9cdbf8" opacity="0.9"/>`;
    }
    // 井戸の底の石の上で空を見あげるカエル
    well += `<ellipse cx="555" cy="728" rx="48" ry="13" fill="#7c878f" stroke="#464f57" stroke-width="3"/>`;
    well += frogSvg(555, 725, t, { s: 0.92, lookUp: true });
    // 左側ラベル：「ふかい いど」＋縦矢印
    well += `<g opacity="${prog(t, cue(0), 0.6)}">
      <line x1="255" y1="318" x2="255" y2="735" stroke="#fffaf0" stroke-width="5" stroke-dasharray="10 8" opacity="0.8"/>
      <path d="M 242 332 L 255 312 L 268 332 M 242 721 L 255 741 L 268 721" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
      ${g(badge('ふかい いど', { fill: '#4a3a2c', color: '#fffaf0', size: 28, pad: 22 }), { x: 255, y: 525 })}
    </g>`;
    // 視野角コールアウト（cue 3 で強調）
    well += pop(
      `<line x1="-225" y1="30" x2="-122" y2="0" stroke="${C.gold}" stroke-width="5" stroke-dasharray="8 6"/>` +
      `<circle cx="-225" cy="30" r="8" fill="${C.gold}"/>` +
      `<rect x="-124" y="-44" width="248" height="88" rx="22" fill="${C.gold}" stroke="#fffaf0" stroke-width="4"/>` +
      text(0, -16, 'みえる はんい', { size: 24, w: 700, fill: C.ink }) +
      text(0, 18, 'やく 25ど', { size: 32, w: 900, fill: C.ink }),
      t, cue(3), 852, 438);
    well += `</g>`;
    out += well;

    // 右パネル：カエル視点の丸いビューポート
    out += pop(badge('カエルから みえる けしき', { fill: C.blueUi, size: 34, pad: 28 }), t, cue(0) + 0.3, 1455, 192);
    const drift = Math.sin(t * 1.4) * 14;
    const povInner =
      `<circle cx="0" cy="0" r="192" fill="#1d2630" stroke="#53606e" stroke-width="10" filter="url(#shadow)"/>` +
      `<circle cx="0" cy="0" r="158" fill="none" stroke="#303d4b" stroke-width="4" stroke-dasharray="14 12"/>` +
      `<circle cx="0" cy="0" r="118" fill="none" stroke="#303d4b" stroke-width="3" stroke-dasharray="10 10"/>` +
      `<clipPath id="povsky"><circle cx="0" cy="0" r="76"/></clipPath>` +
      `<circle cx="0" cy="0" r="76" fill="#7ecbf5"/>` +
      `<g clip-path="url(#povsky)">${cloud(drift, 14, 0.38, '#fff', 0.96)}</g>` +
      `<circle cx="0" cy="0" r="76" fill="none" stroke="#fff" stroke-width="4" opacity="0.7"/>` +
      text(0, 128, 'くらい いしの かべ', { size: 24, w: 700, fill: '#9aa8b8' });
    out += pop(povInner, t, cue(1), 1455, 428);

    // うさぎのみみが登場してリアクション！
    out += kidShow('S', t, 1745, 835, { s: 0.54, start: cue(1) + 0.4, n: 0, bubble: false });
    out += talkBubble('S', 1355, 705, 1690, 665, 38);
    return out;
  },
});

// ---------- 4. 外の世界へジャンプ＆ズームアウト（大海原の出現！） ----------
SCENES.push({
  id: 'zoom_out',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // ジャンプ進行 (0..1) と ズームアウト進行 (0..1)
    const jmp = prog(t, cue(0) + 0.85, 1.15);
    const z = eio(prog(t, cue(1) - 0.15, 2.35));

    // パノラマ枠（x: 95..1825, y: 145..825）
    out += `<rect x="95" y="145" width="1730" height="680" rx="32" fill="#82cdf5" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="zoomclip"><rect x="99" y="149" width="1722" height="672" rx="28"/></clipPath>`;

    // 世界座標での井戸位置（ズームアウト時は左下の丘の上にちいさく見える）
    const wellX = 340, wellY = 672;
    const sc = lerp(2.55, 1.0, z);
    const focusX = lerp(wellX + 42, 960, z);
    const focusY = lerp(wellY - 48, 485, z);

    let world = `<g clip-path="url(#zoomclip)">`;
    world += `<g transform="translate(960 485) scale(${sc.toFixed(4)}) translate(${(-focusX).toFixed(1)} ${(-focusY).toFixed(1)})">`;
    // 広大な青空グラデーション（ズーム中でも余白が出ないよう広めに）
    world += `<defs><linearGradient id="skygrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5bb8ed"/><stop offset="68%" stop-color="#b8e6fc"/><stop offset="100%" stop-color="#fff8e6"/>
    </linearGradient><linearGradient id="seagrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3e9bd1"/><stop offset="100%" stop-color="#226ca1"/>
    </linearGradient></defs>`;
    world += `<rect x="-300" y="-120" width="2500" height="680" fill="url(#skygrad)"/>`;
    // 太陽とやさしい光線
    const sunRot = t * 14;
    world += `<g transform="translate(1545 255)">
      <circle r="68" fill="${C.gold}" opacity="0.24" filter="url(#soft)"/>
      <g transform="rotate(${sunRot.toFixed(1)})">${[0,36,72,108,144,180,216,252,288,324].map(a =>
        `<line x1="0" y1="-58" x2="0" y2="-80" stroke="${C.gold}" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`
      ).join('')}</g>
      <circle r="46" fill="${C.gold}"/>
    </g>`;
    // ふわふわ流れる白い雲
    const cd1 = Math.sin(t * 0.45) * 28;
    world += cloud(435 + cd1, 260, 0.70, '#fff', 0.94);
    world += cloud(1065 - cd1 * 0.8, 224, 0.86, '#fff', 0.96);
    world += cloud(1345 + cd1 * 0.6, 318, 0.60, '#fff', 0.90);
    // かもめ
    [[780, 320], [835, 302], [1220, 248]].forEach(([bx, by], i) => {
      const flap = Math.sin(t * 6 + i * 1.6) * 5;
      world += `<path d="M ${bx - 16} ${by + flap} Q ${bx - 8} ${by - 10} ${bx} ${by} Q ${bx + 8} ${by - 10} ${bx + 16} ${by + flap}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    });
    // 水平線の向こうまで広がる大海原（大海）
    world += `<rect x="-300" y="486" width="2500" height="440" fill="url(#seagrad)"/>`;
    // きらきら光る波
    [[640, 535], [890, 560], [1160, 530], [1420, 565], [1640, 535], [760, 625], [1040, 650], [1310, 620], [1560, 655], [900, 730], [1220, 745]].forEach(([wx, wy], i) => {
      const dx = Math.sin(t * 3.2 + i * 1.1) * 14;
      world += `<path d="M ${wx - 36 + dx} ${wy} Q ${wx - 18 + dx} ${wy - 8} ${wx + dx} ${wy} T ${wx + 36 + dx} ${wy}" fill="none" stroke="#dff4ff" stroke-width="5" stroke-linecap="round" opacity="0.72"/>`;
    });
    // 左下の緑の丘（ここに井戸がある）
    world += `<path d="M -200 620 Q 120 555 390 595 Q 615 628 730 880 L -200 880 Z" fill="#7cc26c" stroke="#539448" stroke-width="5"/>`;
    world += `<path d="M -120 710 Q 180 655 470 700 Q 590 725 650 880 L -120 880 Z" fill="#68b058" opacity="0.6"/>`;
    // 石づくりの井戸
    world += stoneWellSvg(wellX, wellY, 0.78);
    // カエルのジャンプ軌跡：井戸の中 → ぴょーん！ → 井戸のとなりの草むらへ着地
    const jx = lerp(wellX, wellX + 104, eo(jmp));
    const jy = lerp(wellY - 26, wellY + 18, jmp) - Math.sin(jmp * Math.PI) * 112;
    const isAir = jmp > 0.02 && jmp < 0.98 ? Math.sin(jmp * Math.PI) : 0;
    if (jmp > 0.05 && jmp < 0.95) {
      world += `<path d="M ${wellX} ${wellY - 30} Q ${wellX + 52} ${wellY - 148} ${jx.toFixed(1)} ${jy.toFixed(1)}" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round" opacity="0.85"/>`;
    }
    world += frogSvg(jx, jy, t, { s: 0.68, jump: isAir, happy: jmp > 0.85, lookUp: jmp < 0.05 });
    // ジャンプした瞬間のきらきら
    if (jmp > 0.08 && jmp < 0.85) {
      const sp = (jmp - 0.08) / 0.77;
      for (let k = 0; k < 6; k++) {
        const a = (-150 + k * 24) * Math.PI / 180;
        const r = 36 + sp * 42;
        world += `<circle cx="${(wellX + Math.cos(a) * r).toFixed(1)}" cy="${(wellY - 40 + Math.sin(a) * r).toFixed(1)}" r="${(6 * (1 - sp)).toFixed(1)}" fill="${C.gold}"/>`;
      }
    }
    world += `</g>`;

    // ズームアウト後にふわっと出るラベル類（スクリーン座標）
    world += pop(
      card(336, 68, { fill: 'rgba(255,250,240,0.95)', stroke: C.blueUi, sw: 4, rx: 34 }) +
      text(0, 2, 'ひろーい あおぞら', { size: 30, w: 900, fill: C.blueUi }),
      t, cue(1) + 1.4, 725, 222);
    world += pop(
      card(320, 128, { fill: 'rgba(255,250,240,0.94)', stroke: C.blueSoft, sw: 5, rx: 24 }) +
      rubyText(0, 22, '大海', 'たいかい', { size: 54, rubySize: 22, fill: C.blueUi }),
      t, cue(1) + 1.8, 1140, 565);
    world += pop(
      badge('ちいさな いど', { fill: C.ochre, color: '#fff', size: 26, pad: 20 }) +
      arrow(0, 26, -6, 84, { color: '#fff', width: 7, head: 18 }),
      t, cue(3) - 0.2, 344, 515);
    world += `</g>`;
    out += world;

    // しばいぬのまめが登場してびっくり！
    out += kidShow('B', t, 1720, 835, { s: 0.55, start: cue(1) + 0.9, n: 0, bubble: false });
    out += talkBubble('B', 1350, 705, 1665, 695, 40);
    return out;
  },
});

// ---------- 5. ふくろうのはかせの豆知識（荘子 ＆ されど空の青さを知る） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ふくろうの はかせの まめちしき', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 152);

    // 左カード：たいかいを しらず（『荘子』）
    const seaMini = `<g transform="translate(0 -98)">
      <rect x="-86" y="-26" width="172" height="58" rx="18" fill="${C.blueSoft}"/>
      <path d="M -68 12 Q -46 0 -24 12 T 20 12 T 64 12" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="46" cy="-12" r="12" fill="${C.gold}"/>
    </g>`;
    const leftCard = compareCard(790, 434, {
      tag: 'たいかいを しらず', tagColor: C.blueUi, border: C.blueSoft,
    }) +
      seaMini +
      text(0, -18, 'もっと ひろい せかいを', { size: 36, w: 900, fill: C.ink }) +
      text(0, 30, 'みてみよう！', { size: 36, w: 900, fill: C.blueUi }) +
      `<line x1="-310" y1="68" x2="310" y2="68" stroke="${C.line}" stroke-width="3"/>` +
      text(0, 98, 'ちゅうごくの むかしの ほん', { size: 24, w: 700, fill: C.muted }) +
      rubyText(-96, 170, '『荘子』', 'そうじ', { size: 38, rubySize: 20, fill: C.ochre }) +
      text(88, 170, '（しゅうすいへん）', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 520, 436);

    // 右カード：されど そらの あおさを しる（日本のすてきな続き）
    const skyMini = `<g transform="translate(0 -98)">
      <circle cx="0" cy="4" r="32" fill="#7ecbf5" stroke="${C.accent}" stroke-width="5"/>
      <ellipse cx="-4" cy="10" rx="16" ry="7" fill="#fff"/>
      <path d="M 38 -20 L 42 -10 L 52 -6 L 42 -2 L 38 8 L 34 -2 L 24 -6 L 34 -10 Z" fill="${C.gold}"/>
      <path d="M -44 -14 L -41 -6 L -33 -3 L -41 0 L -44 8 L -47 0 L -55 -3 L -47 -6 Z" fill="${C.gold}" opacity="0.8"/>
    </g>`;
    const rightCard = compareCard(790, 434, {
      tag: 'されど そらの あおさを しる', tagColor: C.accent, border: C.accentSoft,
    }) +
      skyMini +
      text(0, -18, 'ひとつの ことを じっくり', { size: 36, w: 900, fill: C.ink }) +
      text(0, 30, 'みつめる よさも あるよ！', { size: 36, w: 900, fill: C.accent }) +
      `<line x1="-310" y1="68" x2="310" y2="68" stroke="${C.line}" stroke-width="3"/>` +
      text(0, 114, 'にほんの すてきな つづき', { size: 30, w: 900, fill: C.ochre }) +
      text(0, 162, '（あとから ついた あたたかい ことば）', { size: 24, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2), 1380, 436);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1720, 845, { s: 0.62, start: cue(2) + 0.4, n: 0, bubble: false });
    out += talkBubble('K', 1350, 735, 1658, 725, 38);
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
      let a = pop(card(1380, 210) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconRoundSky(-440, 0, t, 0.72) +
        text(-342, -24, 'いどから みえる まるい そらが', { size: 46, w: 900, anchor: 'start', fill: C.ink }) +
        text(-342, 36, '「せかいの ぜんぶ」だと おもっていた', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 365);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['みえる はんいが せまい', C.blueUi], ['そとは ひろい たいかい！', C.accent], ['そらの あおさも すてき', C.gold]], t, 960, 635, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 165);
      // チャレンジ①：手で丸を作ってのぞく
      b += pop(card(730, 430, { stroke: C.blueSoft, sw: 6 }) +
        iconHandsTelescope(0, -68, t, 1.05) +
        text(0, 56, '① てで まるを つくって', { size: 38, w: 900, fill: C.ink }) +
        text(0, 108, 'のぞいてみよう', { size: 38, w: 900, fill: C.blueUi }) +
        text(0, 162, 'カエルみたいに せまく みえるよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 535, 475);
      // ステップ矢印
      b += arrow(912, 475, 1006, 475, { color: C.gold, width: 12, head: 24, progress: prog(t, cue(3) - 0.15, 0.45) });
      // チャレンジ②：手をはずして世界が広がるのをたしかめる
      b += pop(card(730, 430, { stroke: C.accentSoft, sw: 6 }) +
        iconWideWorld(0, -68, t, 1.02) +
        text(0, 56, '② てを はずして せかいが', { size: 38, w: 900, fill: C.ink }) +
        text(0, 108, 'ひろがるのを たしかめよう', { size: 38, w: 900, fill: C.accent }) +
        text(0, 162, 'あたらしい はっけんが あるかも！', { size: 26, w: 700, fill: C.muted }),
        t, cue(3), 1385, 475);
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
    out += g(badge(EPISODE_NO + ' ｜ いのなかのかわず', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
