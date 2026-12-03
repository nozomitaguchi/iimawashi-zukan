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
const TOPIC = '情けは人の為ならず';
const EPISODE_NO = 'No.002';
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
// みぢかなことば図鑑 第2話：「情けは人の為ならず」って、親切にしちゃダメってこと？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第2話 専用のSVGパーツ ----------

// ぷっくりした絵本風ハート
function heartSvg(x, y, { s = 1, fill = '#e85a71', stroke = '#b8324a', glow = false, rot = 0, o = 1 } = {}) {
  if (o <= 0.001) return '';
  const path = 'M 0 30 C -4 26 -42 -2 -42 -22 C -42 -38 -28 -48 -14 -48 C -4 -48 0 -40 0 -34 C 0 -40 4 -48 14 -48 C 28 -48 42 -38 42 -22 C 42 -2 4 26 0 30 Z';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})" opacity="${clamp(o).toFixed(3)}">
    ${glow ? `<circle cx="0" cy="-8" r="54" fill="#ff8fa3" opacity="0.45" filter="url(#glow)"/>` : ''}
    <path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="-16" cy="-28" rx="9" ry="5" transform="rotate(-28 -16 -28)" fill="#fff" opacity="0.65"/>
  </g>`;
}

// きらきらスター（4角の星がふわっと光る）
function sparkleBurst(cx, cy, t, { r = 74, col = C.gold, count = 8, s = 1, o = 1 } = {}) {
  if (o <= 0.01) return '';
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + t * 0.6;
    const rr = r * (0.85 + 0.18 * Math.sin(t * 5 + i * 1.3));
    const px = cx + Math.cos(a) * rr;
    const py = cy + Math.sin(a) * rr;
    const sc = s * (0.7 + 0.35 * Math.sin(t * 6 + i * 2.1));
    out += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${sc.toFixed(2)})" opacity="${clamp(o).toFixed(2)}">
      <path d="M 0 -16 Q 3 -3 16 0 Q 3 3 0 16 Q -3 3 -16 0 Q -3 -3 0 -16 Z" fill="${i % 2 === 0 ? col : '#ff8fa3'}"/>
    </g>`;
  }
  return out;
}

// クイズ1番＆正解アイコン：めぐり戻るハート
function iconHeartLoop(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4.5) * 0.06;
  const rot = (t * 28) % 360;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <g transform="rotate(${rot.toFixed(1)})">
      ${loopArrow(0, 0, 68, 68, { progress: 1, color: C.accent, width: 10, segments: 2, gapDeg: 44, cw: true })}
    </g>
    ${heartSvg(0, 8, { s: 0.85 * pulse, fill: '#e85a71', stroke: '#b8324a' })}
  </g>`;
}

// クイズ2番アイコン：ムッとした顔＋バツ印
function iconGrumpyX(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="-12" cy="4" r="54" fill="#f6e3c5" stroke="${C.ink}" stroke-width="5"/>
    <path d="M -36 -14 L -18 -6 M 12 -14 L -6 -6" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-26" cy="2" r="5.5" fill="${C.ink}"/><circle cx="2" cy="2" r="5.5" fill="${C.ink}"/>
    <path d="M -26 26 Q -12 16 2 26" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
    <g transform="translate(46 -32) scale(0.45)">
      <circle cx="0" cy="0" r="68" fill="${C.redUi}" stroke="#fff" stroke-width="10"/>
      <path d="M -28 -28 L 28 28 M 28 -28 L -28 28" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    </g>
  </g>`;
}

// クイズ3番アイコン：プレゼント交換だけ
function iconGiftTrade(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-46" y="-12" width="92" height="66" rx="12" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <rect x="-52" y="-26" width="104" height="22" rx="8" fill="${C.gold}" stroke="${C.ochre}" stroke-width="5"/>
    <rect x="-10" y="-26" width="20" height="80" fill="${C.redUi}"/>
    <path d="M 0 -26 C -26 -54 -44 -34 -14 -26 M 0 -26 C 26 -54 44 -34 14 -26" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -78 -48 H -40 M -50 -58 L -40 -48 L -50 -38" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 78 -48 H 40 M 50 -58 L 40 -48 L 50 -38" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

// 循環図の4人のかわいい人物メダリオン（role: 'me' | 'friend' | 'shop' | 'neighbor'）
function personNode(x, y, role, { label = '', labelPos = 'bottom', happy = 0, s = 1, t = 0 } = {}) {
  const bgMap = { me: '#fde7eb', friend: '#e0f2fb', shop: '#e2f3ea', neighbor: '#faecd0' };
  const rimMap = { me: '#e85a71', friend: C.blueUi, shop: C.accent, neighbor: C.gold };
  const shirtMap = { me: '#e85a71', friend: '#4f9dc7', shop: '#2e8b6e', neighbor: '#d9953b' };
  const bg = bgMap[role] || '#fff';
  const rim = rimMap[role] || C.accent;
  const shirt = shirtMap[role] || C.accent;
  const bob = happy > 0.2 ? Math.abs(Math.sin(t * 7)) * 5 * happy : 0;
  const scalePop = 1 + happy * 0.08;

  // 髪・帽子・小物
  let hair = '';
  if (role === 'me') {
    // 6さいの女の子（おかっぱ＋ピンクのリボン）
    hair = `<path d="M -30 -8 C -32 -38 32 -38 30 -8 L 32 10 L 20 8 L 20 -12 C 8 -20 -8 -20 -20 -12 L -20 8 L -32 10 Z" fill="#4a3529"/>
      <path d="M 16 -28 L 34 -38 L 30 -20 Z M 16 -28 L 2 -40 L 18 -40 Z" fill="#e85a71" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="17" cy="-29" r="4.5" fill="#fff"/>`;
  } else if (role === 'friend') {
    // おともだち（元気なキャップ）
    hair = `<path d="M -28 -10 C -26 -36 26 -36 28 -10 Z" fill="#5c4033"/>
      <path d="M -29 -16 C -25 -42 25 -42 29 -16 Z" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3"/>
      <path d="M -26 -16 Q 4 -24 38 -14 Q 20 -10 -26 -16 Z" fill="${C.ochre}"/>`;
  } else if (role === 'shop') {
    // おみせのひと（やさしい店員さん＋サンバイザー＆エプロン）
    hair = `<path d="M -28 -8 C -28 -36 28 -36 28 -8 Z" fill="#4a3529"/>
      <path d="M -30 -16 Q 0 -30 30 -16 L 26 -28 Q 0 -38 -26 -28 Z" fill="${C.accent}"/>
      <path d="M -16 26 L -12 46 L 12 46 L 16 26 Z" fill="#fffaf0"/>`;
  } else {
    // きんじょのひと（やさしい丸メガネ＆ふんわり髪）
    hair = `<path d="M -30 -6 C -34 -38 34 -38 30 -6 C 24 -22 -24 -22 -30 -6 Z" fill="#8b7d72"/>
      <circle cx="-11" cy="-2" r="9.5" fill="none" stroke="${C.ochre}" stroke-width="3"/>
      <circle cx="11" cy="-2" r="9.5" fill="none" stroke="${C.ochre}" stroke-width="3"/>
      <line x1="-1.5" y1="-2" x2="1.5" y2="-2" stroke="${C.ochre}" stroke-width="3"/>`;
  }

  // 目・口（ハートが届くとにっこり笑顔に！）
  const eyes = happy > 0.45
    ? `<path d="M -17 -2 Q -11 -10 -5 -2 M 5 -2 Q 11 -10 17 -2" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`
    : `<circle cx="-11" cy="-2" r="4" fill="${C.ink}"/><circle cx="11" cy="-2" r="4" fill="${C.ink}"/>`;
  const mouth = happy > 0.45
    ? `<path d="M -10 10 Q 0 22 10 10 Z" fill="#e85a71"/>`
    : `<path d="M -9 10 Q 0 18 9 10" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`;

  const lw = tw(label, 26, 900, 0.04) + 36;
  const ly = labelPos === 'top' ? -78 : 78;
  const labelSvg = label
    ? `<rect x="${-lw / 2}" y="${ly - 22}" width="${lw}" height="44" rx="22" fill="${happy > 0.45 ? rim : 'rgba(255,250,240,0.96)'}" stroke="${rim}" stroke-width="3.5"/>
       ${text(0, ly + 1, label, { size: 26, w: 900, fill: happy > 0.45 ? '#fff' : C.ink })}`
    : '';

  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${s})">
    <g transform="scale(${scalePop.toFixed(3)})">
      ${happy > 0.45 ? `<circle cx="0" cy="0" r="64" fill="${rim}" opacity="0.22" filter="url(#soft)"/>` : ''}
      <circle cx="0" cy="0" r="54" fill="${bg}" stroke="${rim}" stroke-width="${happy > 0.45 ? 7 : 5}" filter="url(#shadow)"/>
      <clipPath id="pc_${role}"><circle cx="0" cy="0" r="50"/></clipPath>
      <g clip-path="url(#pc_${role})">
        <path d="M -36 52 C -34 24 34 24 36 52 Z" fill="${shirt}"/>
        <circle cx="0" cy="-2" r="24" fill="#fde0c6"/>
        <ellipse cx="-18" cy="7" rx="6" ry="3.5" fill="#f398a6" opacity="${(0.4 + happy * 0.45).toFixed(2)}"/>
        <ellipse cx="18" cy="7" rx="6" ry="3.5" fill="#f398a6" opacity="${(0.4 + happy * 0.45).toFixed(2)}"/>
        ${eyes}
        ${mouth}
        ${hair}
      </g>
    </g>
    ${labelSvg}
  </g>`;
}

// チャレンジ1アイコン：ドアをそっと押さえる
function iconDoorHold(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-54" y="-58" width="94" height="116" rx="10" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="5"/>
    <path d="M -50 -54 L 16 -44 L 16 48 L -50 54 Z" fill="#d99d55" stroke="#7a4e1e" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="2" cy="4" r="6" fill="${C.gold}" stroke="#7a4e1e" stroke-width="3"/>
    <path d="M 18 14 C 34 10 46 18 42 30 C 38 38 22 36 14 26 Z" fill="#fde0c6" stroke="${C.ink}" stroke-width="3.5"/>
    ${heartSvg(46, -24, { s: 0.44, fill: '#e85a71', stroke: '#b8324a' })}
  </g>`;
}

// チャレンジ2アイコン：おとしものを拾ってわたす（かわいいハンカチ＋キラキラ）
function iconPickUp(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M -46 -12 L 4 -40 L 48 -4 L -2 24 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -32 -10 L 2 -28 L 32 -4 L -2 14 Z" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-dasharray="6 5"/>
    <path d="M -62 36 Q -28 24 -4 34 Q 14 40 24 28 Q 36 36 14 50 Q -20 56 -62 48 Z" fill="#fde0c6" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    ${heartSvg(46, -34, { s: 0.42, fill: '#e85a71', stroke: '#b8324a' })}
    <path d="M -44 -42 Q -42 -32 -32 -30 Q -42 -28 -44 -18 Q -46 -28 -56 -30 Q -46 -32 -44 -42 Z" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1420, 330, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -122 }) +
      rubyText(0, 14, '「情けは人の為ならず」', 'なさけはひとのためならず', { size: 84, rubySize: 30, fill: C.accent }) +
      text(0, 112, 'しんせつに しちゃ ダメって こと？', { size: 42, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);
    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 765, 670, 425, 678, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1580, 285);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：ほんとうの いみは どれ？', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'めぐりめぐって', 'じぶんに かえってくる', iconHeartLoop(0, -48, t, 0.90)],
      ['2', 'あいてが ダメになる', 'しんせつは やめよう', iconGrumpyX(0, -48, 0.92)],
      ['3', 'おれいが もらえる', 'あいてだけ しんせつに', iconGiftTrade(0, -48, 0.92)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 475;
      const inner = card(510, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, label, { size: 38, w: 900, fill: C.ink }) +
        text(0, 150, sub, { size: 30, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. ことばを分解：「人の為」＋「ならず」 ----------
SCENES.push({
  id: 'split',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const sep = eo(prog(t, cue(1), 0.7)) * 52;
    const hl = eo(prog(t, cue(1) + 0.3, 0.5));

    // 上段：言葉を2つに分けるアニメーション
    const leftPill = card(420, 148, { fill: '#fff', stroke: C.blueUi, sw: 6 }) +
      rubyText(0, 22, '人の為', 'ひとのため', { size: 62, rubySize: 24, fill: C.ink });
    const rightPill = card(440, 148, { fill: mix('#ffffff', '#fff7e0', hl), stroke: C.gold, sw: 7 }) +
      rubyText(0, 22, 'ならず', hl > 0.4 ? 'ここが ポイント！' : 'ならず', { size: 62, rubySize: 24, fill: C.redUi, rubyFill: C.ochre });

    out += pop(leftPill, t, cue(0), 960 - 225 - sep, 218);
    out += pop(rightPill, t, cue(0) + 0.15, 960 + 235 + sep, 218);
    out += g(text(0, 4, '＋', { size: 58, w: 900, fill: C.ochre }), { x: 960, y: 218, o: prog(t, cue(1) + 0.1, 0.4) });

    // 下段：誤解 vs 本来の意味 compareCard 2枚
    out += pop(compareCard(740, 256, {
      tag: '× よくある ごかい', tagColor: C.redUi,
      title: 'ひとの ために ならない', sub: '「しんせつにしちゃ ダメ？」',
      border: C.redSoft,
    }), t, cue(2), 480, 478);

    out += pop(compareCard(810, 256, {
      tag: '◎ ほんとうの いみ', tagColor: C.accent,
      title: 'ひとの ため「だけではない」', sub: '→ じぶんの ためにも なる！',
      fill: '#f7fcf9', border: C.accentSoft,
    }), t, cue(3), 1300, 478);

    // 右上にきらきら演出（ほんとうの意味が出たとき）
    const spO = prog(t, cue(3) + 0.25, 0.4);
    if (spO > 0) {
      out += sparkleBurst(1670, 368, t, { r: 36, col: C.gold, count: 5, s: 0.72, o: spO * 0.9 });
    }

    // うさぎのみみが登場！
    out += kidShow('S', t, 1730, 845, { s: 0.50, start: cue(3) + 0.2, n: 0, bubble: false });
    out += talkBubble('S', 1360, 718, 1672, 696, 42);
    return out;
  },
});

// ---------- 4. やさしさがめぐるループ図解 ----------
SCENES.push({
  id: 'loop',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const cx = 600, cy = 480, rx = 285, ry = 195;

    // 左：循環ループの大きなステージカード
    out += `<rect x="85" y="150" width="1030" height="670" rx="34" fill="#fffdf8" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;

    // 4段階の進行（0→1→2→3→4）
    const s1 = eo(prog(t, cue(1), 1.6));
    const s2 = eo(prog(t, cue(2), 1.6));
    const s3 = eo(prog(t, cue(3), 1.6));
    const s4 = eo(prog(t, cue(4), 1.5));
    const loopProg = (s1 + s2 + s3 + s4) / 4;

    // 中央のあたたかい円バッジ（文字にゆとりをもたせる）
    const complete = prog(t, cue(4) + 1.0, 0.6);
    out += `<circle cx="${cx}" cy="${cy}" r="112" fill="${mix('#f6efe0', '#fde7eb', complete)}" stroke="${mix(C.line, '#e85a71', complete)}" stroke-width="4" stroke-dasharray="10 8"/>`;
    out += text(cx, cy - 16, complete > 0.5 ? 'やさしい わ が' : 'しんせつの', { size: 25, w: 900, fill: complete > 0.5 ? '#c73a53' : C.accent });
    out += text(cx, cy + 20, complete > 0.5 ? 'つながった！' : 'ぐるっと わ', { size: 27, w: 900, fill: complete > 0.5 ? '#c73a53' : C.ink });

    // ループ矢印（4区間が順番に伸びる・人物ラベルにぶつからない余白）
    out += loopArrow(cx, cy, rx - 10, ry - 4, { progress: loopProg, color: C.accent, width: 12, segments: 4, gapDeg: 40, cw: true });

    // 4人のキャラクター（ハートが到着すると笑顔＆輝きが増す）
    const hMe = Math.max(prog(t, cue(1), 0.3) * 0.45, prog(t, cue(4) + 1.0, 0.5));
    const hFriend = prog(t, cue(1) + 1.1, 0.5);
    const hShop = prog(t, cue(2) + 1.1, 0.5);
    const hNeighbor = prog(t, cue(3) + 1.1, 0.5);

    out += personNode(cx, cy - ry, 'me', { label: 'じぶん', labelPos: 'top', happy: hMe, t });
    out += personNode(cx + rx, cy, 'friend', { label: 'ともだち', labelPos: 'bottom', happy: hFriend, t });
    out += personNode(cx, cy + ry, 'shop', { label: 'おみせの ひと', labelPos: 'bottom', happy: hShop, t });
    out += personNode(cx - rx, cy, 'neighbor', { label: 'きんじょの ひと', labelPos: 'bottom', happy: hNeighbor, t });

    // 旅する光るピンクのハート（楕円上をなめらかに移動し、戻ったらじぶんの横で輝く）
    const heartVisible = prog(t, cue(1) - 0.1, 0.35);
    if (heartVisible > 0) {
      const angDeg = -90 + (s1 + s2 + s3 + s4) * 90;
      const rad = angDeg * Math.PI / 180;
      const hx = cx + Math.cos(rad) * (rx - 10) + complete * 74;
      const hy = cy + Math.sin(rad) * (ry - 4) - 8 - complete * 24;
      const pulse = 0.80 + Math.sin(t * 7) * 0.07 + complete * 0.10;
      out += heartSvg(hx, hy, { s: pulse, fill: '#e85a71', stroke: '#b8324a', glow: true, rot: Math.sin(t * 5) * 6, o: heartVisible });
    }
    // じぶんに戻ったときのキラキラ！
    if (complete > 0.05) {
      out += sparkleBurst(cx + 22, cy - ry - 6, t, { r: 92, col: C.gold, count: 8, s: 0.92, o: complete });
    }

    // 右パネル：4ステップ解説カード
    out += pop(badge('しんせつの わ が めぐるよ！', { fill: C.accent, size: 32, pad: 26 }), t, 0.2, 1495, 192);
    const steps = [
      ['① じぶん → ともだち', s1 > 0.05],
      ['② ともだち → おみせの ひと', s2 > 0.05],
      ['③ おみせの ひと → きんじょの ひと', s3 > 0.05],
      ['④ きんじょの ひと → じぶんへ！', s4 > 0.2],
    ];
    let list = card(660, 355, { stroke: C.accentSoft, sw: 6 });
    steps.forEach(([txt, on], idx) => {
      const yy = -114 + idx * 76;
      const isLast = idx === 3 && on;
      list += `<rect x="-295" y="${yy - 28}" width="590" height="56" rx="16" fill="${isLast ? '#fde7eb' : on ? C.accentSoft : '#f7f3ea'}"/>`;
      list += text(-268, yy + 2, txt, { size: 29, w: 900, anchor: 'start', fill: isLast ? '#c73a53' : on ? C.accent : C.muted });
    });
    out += pop(list, t, cue(0) + 0.3, 1495, 415);

    // しばいぬのまめが登場！
    out += kidShow('B', t, 1720, 835, { s: 0.54, start: cue(4) + 0.3, n: 0, bubble: false });
    out += talkBubble('B', 1370, 695, 1664, 688, 38);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 155);

    // 左：文化庁の調査トリビアカード（確認済みの事実のみ、未確認の％は書かない）
    const leftCard = card(830, 500, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ぶんかちょうの ちょうさでも…', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -186 }) +
      text(0, -82, 'おとなでも ぎゃくの いみに', { size: 46, w: 900, fill: C.ink }) +
      text(0, -14, 'おもっている ひとが おおいんだよ！', { size: 46, w: 900, fill: C.redUi }) +
      `<line x1="-330" y1="54" x2="330" y2="54" stroke="${C.ochreSoft}" stroke-width="4" stroke-dasharray="10 8"/>` +
      text(0, 114, '「為（ため）ならず」を「ためにならない」と', { size: 31, w: 700, fill: C.muted }) +
      text(0, 162, 'よみまちがえやすい ていばんの ことわざ！', { size: 32, w: 900, fill: C.accent }) +
      text(0, 212, '※ 文化庁「国語に関する世論調査」でも取り上げられています', { size: 22, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(1), 525, 480);

    // 右：一方通行 vs 循環ループのくらべ図
    const miniRot = (t * 36) % 360;
    const miniFace = (fx, fy, bg, happy) => `<g transform="translate(${fx} ${fy})">
      <circle cx="0" cy="0" r="24" fill="${bg}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="-7" cy="-3" r="2.8" fill="${C.ink}"/><circle cx="7" cy="-3" r="2.8" fill="${C.ink}"/>
      ${happy ? `<path d="M -6 6 Q 0 12 6 6" fill="none" stroke="${C.ink}" stroke-width="2.8" stroke-linecap="round"/>`
              : `<line x1="-6" y1="8" x2="6" y2="8" stroke="${C.ink}" stroke-width="2.8" stroke-linecap="round"/>`}
    </g>`;
    const rightCard = card(760, 390, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -150, 'やさしい きもちの ひろがりかた', { size: 34, w: 900, fill: C.ink }) +
      // 上段：× 1回だけのおれい
      `<rect x="-330" y="-108" width="660" height="106" rx="20" fill="#fbf2ee" stroke="${C.redSoft}" stroke-width="4"/>` +
      g(badge('× すぐ おれいを まつ', { fill: C.redUi, size: 24, pad: 18 }), { x: -165, y: -55 }) +
      miniFace(48, -55, '#fde0c6', true) +
      arrow(80, -55, 166, -55, { color: C.redUi, width: 7, head: 16, dashed: '8 8' }) +
      miniFace(198, -55, '#dceef7', false) +
      text(268, -53, '？', { size: 42, w: 900, fill: C.redUi }) +
      // 下段：◎ ぐるっとめぐるやさしさ
      `<rect x="-330" y="18" width="660" height="148" rx="20" fill="#eff9f4" stroke="${C.accentSoft}" stroke-width="4"/>` +
      g(badge('◎ ぐるっと めぐる！', { fill: C.accent, size: 24, pad: 18 }), { x: -175, y: 66 }) +
      text(-175, 124, 'まちじゅうが あたたかい', { size: 26, w: 900, fill: C.accent }) +
      `<g transform="translate(155 92)">
        <g transform="rotate(${miniRot.toFixed(1)})">
          ${loopArrow(0, 0, 52, 52, { progress: 1, color: C.accent, width: 7, segments: 3, gapDeg: 38, cw: true })}
        </g>
        ${heartSvg(0, 6, { s: 0.56, fill: '#e85a71', stroke: '#b8324a' })}
      </g>`;
    out += pop(rightCard, t, cue(2), 1410, 425);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1730, 845, { s: 0.60, start: cue(3) - 0.2, n: 0, bubble: false });
    out += talkBubble('K', 1310, 738, 1662, 725, 38);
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
      let a = pop(card(1380, 190) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        iconHeartLoop(-450, 0, t, 0.72) +
        text(-348, 2, 'めぐりめぐって じぶんに かえってくる', { size: 50, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['ひとのため「だけではない」', C.accent], ['やさしさは めぐる', C.redUi], ['じぶんも うれしい', C.gold]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 150);
      b += g(text(0, 0, 'まいにちの なかで、ちいさな しんせつを ひとつ してみよう！', { size: 36, w: 700, fill: C.muted }),
        { x: 960, y: 232, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：ドアをそっと押さえてあげる
      b += pop(card(650, 350, { stroke: C.blueSoft, sw: 6 }) +
        iconDoorHold(0, -56, 1.08) +
        text(0, 56, '① ドアを そっと おさえてあげる', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'つぎの ひとも にっこり うれしいよ！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 590, 465);
      // チャレンジカード2：おとしものを拾ってわたす
      b += pop(card(650, 350, { stroke: C.accentSoft, sw: 6 }) +
        iconPickUp(0, -56, 1.08) +
        text(0, 56, '② おとしものを ひろって わたす', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, '「ありがとう」の ハートが うまれるよ！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2) + 1.3, 1310, 465);
      // 下のあたたかいまとめリボン＋ハート
      b += pop(
        badge('ちいさな しんせつで、やさしい わ を まわそう！', { fill: C.redUi, size: 34, pad: 34 }) +
        heartSvg(-485, 6 + Math.sin(t * 4) * 5, { s: 0.62, fill: '#e85a71', stroke: '#b8324a' }) +
        heartSvg(485, 6 - Math.sin(t * 4) * 5, { s: 0.62, fill: '#e85a71', stroke: '#b8324a' }),
        t, cue(3), 960, 735);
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
    out += g(badge(EPISODE_NO + ' ｜ なさけはひとのためならず', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
