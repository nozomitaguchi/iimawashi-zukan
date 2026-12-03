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
const TOPIC = '漁夫の利';
const EPISODE_NO = 'No.015';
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
// みぢかなことば図鑑 第15話：「漁夫の利」って、けんかしてたらだれが得をするの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第15話 専用のSVGパーツ ----------

// シギ（くちばしの長い水鳥・dir: 1=右向き, -1=左向き）
function snipeSvg(x, y, { s = 1, dir = 1, tug = 0, sweat = 0, wingFlap = 0, t = 0 } = {}) {
  const tilt = -tug * 14;
  const flap = wingFlap ? Math.sin(t * 13) * 16 * wingFlap : 0;
  const legBrace = tug * 12;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    <g transform="rotate(${tilt.toFixed(1)})">
      <!-- あし -->
      <line x1="-14" y1="34" x2="${(-20 - legBrace).toFixed(1)}" y2="76" stroke="#c77b2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M ${(-30 - legBrace).toFixed(1)} 76 L ${(-20 - legBrace).toFixed(1)} 76 L ${(-8 - legBrace).toFixed(1)} 76" fill="none" stroke="#c77b2e" stroke-width="5" stroke-linecap="round"/>
      <line x1="12" y1="34" x2="${(16 - legBrace * 0.4).toFixed(1)}" y2="76" stroke="#c77b2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M ${(6 - legBrace * 0.4).toFixed(1)} 76 L ${(16 - legBrace * 0.4).toFixed(1)} 76 L ${(28 - legBrace * 0.4).toFixed(1)} 76" fill="none" stroke="#c77b2e" stroke-width="5" stroke-linecap="round"/>
      <!-- しっぽ -->
      <path d="M -52 10 L -82 -4 L -70 22 Z" fill="#8b623f" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- からだ -->
      <ellipse cx="-10" cy="10" rx="52" ry="34" fill="#c79564" stroke="${C.ink}" stroke-width="4"/>
      <ellipse cx="-2" cy="18" rx="34" ry="20" fill="#f7ebd6"/>
      <!-- つばさ -->
      <g transform="translate(-14 4) rotate(${flap.toFixed(1)})">
        <path d="M -32 -10 Q -4 -26 24 -2 Q 4 22 -30 14 Z" fill="#9c6f46" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M -18 -2 Q 0 -8 12 2" fill="none" stroke="#f7ebd6" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- あたま -->
      <circle cx="32" cy="-22" r="24" fill="#c79564" stroke="${C.ink}" stroke-width="4"/>
      <!-- とさか風ほわ毛 -->
      <path d="M 22 -44 Q 18 -58 28 -52 Q 32 -62 38 -45" fill="#9c6f46" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- ながいくちばし（右へ伸びる） -->
      <path d="M 52 -24 L 128 -10 L 52 -12 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- め・ほっぺ -->
      <circle cx="38" cy="-26" r="5.5" fill="${C.ink}"/>
      <circle cx="40" cy="-28" r="2" fill="#fff"/>
      <ellipse cx="32" cy="-14" rx="6" ry="3.5" fill="#f09a8a" opacity="0.7"/>
      ${tug > 0.2 ? `<path d="M 30 -35 L 44 -32" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>` : ''}
      ${sweat > 0.1 ? `<path d="M 6 -48 Q -4 -34 6 -28 Q 16 -34 6 -48 Z" fill="#74c0e8" stroke="${C.blueUi}" stroke-width="2.5" opacity="${clamp(sweat)}"/>` : ''}
    </g>
  </g>`;
}

// ハマグリ（からが開閉するかわいい貝・dir: 1=左向きに口が開く）
function clamSvg(x, y, { s = 1, dir = 1, open = 0.22, tug = 0, sweat = 0, sparkle = 0, t = 0 } = {}) {
  const upperRot = open * 38;
  const tilt = tug * 12;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    <g transform="rotate(${tilt.toFixed(1)})">
      <!-- なかみ（やさしいピンク） -->
      <ellipse cx="-14" cy="4" rx="34" ry="18" fill="#f7b6ab" stroke="${C.ink}" stroke-width="3"/>
      <!-- したのから -->
      <path d="M 48 6 C 40 36 -18 46 -56 20 C -22 14 18 8 48 6 Z" fill="#ebd9be" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <!-- うえのから（蝶番は右側 x=44, y=6） -->
      <g transform="translate(44 6) rotate(${upperRot.toFixed(1)}) translate(-44 -6)">
        <path d="M 48 6 C 46 -32 -12 -52 -56 -10 C -26 -2 14 4 48 6 Z" fill="#f5e9d3" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
        <!-- 貝のすじ模様 -->
        <path d="M 32 0 Q 10 -24 -18 -26" fill="none" stroke="#c8b08c" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 34 2 Q 6 -12 -32 -14" fill="none" stroke="#c8b08c" stroke-width="3.5" stroke-linecap="round"/>
        <!-- かわいい目とほっぺ -->
        <circle cx="-12" cy="-14" r="5" fill="${C.ink}"/>
        <circle cx="-10" cy="-16" r="1.8" fill="#fff"/>
        <circle cx="8" cy="-14" r="5" fill="${C.ink}"/>
        <circle cx="10" cy="-16" r="1.8" fill="#fff"/>
        <ellipse cx="-22" cy="-6" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.7"/>
        <ellipse cx="18" cy="-6" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.7"/>
        ${tug > 0.2 ? `<path d="M -20 -24 L -6 -20 M 16 -24 L 2 -20" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>` : ''}
      </g>
      ${sweat > 0.1 ? `<path d="M 44 -42 Q 34 -28 44 -22 Q 54 -28 44 -42 Z" fill="#74c0e8" stroke="${C.blueUi}" stroke-width="2.5" opacity="${clamp(sweat)}"/>` : ''}
      ${sparkle ? `<g opacity="${(0.65 + 0.35 * Math.sin(t * 5)).toFixed(2)}">
        <path d="M -46 -42 L -42 -32 L -32 -28 L -42 -24 L -46 -14 L -50 -24 L -60 -28 L -50 -32 Z" fill="${C.gold}"/>
        <path d="M 46 -48 L 49 -40 L 57 -37 L 49 -34 L 46 -26 L 43 -34 L 35 -37 L 43 -40 Z" fill="${C.gold}"/>
      </g>` : ''}
    </g>
  </g>`;
}

// にこにこ漁師のおじさん（すげ笠＋あみカゴ・dir: 1=左向き, -1=右向き）
function fishermanSvg(x, y, t, { s = 1, dir = 1, walking = false, basketFull = 0 } = {}) {
  const step = walking ? Math.sin(t * 10) * 10 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 10)) * 5 : Math.sin(t * 2.5) * 2;
  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    <!-- あし -->
    <line x1="-14" y1="48" x2="${(-16 - step).toFixed(1)}" y2="88" stroke="#5c422c" stroke-width="9" stroke-linecap="round"/>
    <line x1="14" y1="48" x2="${(16 + step).toFixed(1)}" y2="88" stroke="#5c422c" stroke-width="9" stroke-linecap="round"/>
    <!-- はっぴ・からだ -->
    <path d="M -36 -10 L 36 -10 L 46 54 L -46 54 Z" fill="${C.blueUi}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -12 -10 L 0 18 L 12 -10" fill="#fffaf0" stroke="${C.ink}" stroke-width="3"/>
    <rect x="-41" y="20" width="82" height="14" rx="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>
    <!-- あたま（にこにこ顔） -->
    <circle cx="0" cy="-36" r="28" fill="#f7d6bc" stroke="${C.ink}" stroke-width="4"/>
    <path d="M -14 -40 Q -9 -47 -4 -40" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M 4 -40 Q 9 -47 14 -40" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
    <ellipse cx="-16" cy="-31" rx="5.5" ry="3.5" fill="#f09a8a" opacity="0.75"/>
    <ellipse cx="16" cy="-31" rx="5.5" ry="3.5" fill="#f09a8a" opacity="0.75"/>
    <path d="M -10 -24 Q 0 -13 10 -24" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
    <!-- すげ笠（むぎわら笠） -->
    <path d="M -58 -48 Q 0 -92 58 -48 Z" fill="${C.gold}" stroke="#7a5418" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -28 -58 Q 0 -72 28 -58" fill="none" stroke="#c4871d" stroke-width="3.5"/>
    <!-- 左腕＋大きな竹かご（dir=1で左側に持つ） -->
    <path d="M -32 2 Q -56 14 -68 24" fill="none" stroke="${C.blueUi}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="-70" cy="25" r="9" fill="#f7d6bc" stroke="${C.ink}" stroke-width="3"/>
    <g transform="translate(-82 42)">
      <path d="M -34 -16 Q 0 -46 34 -16" fill="none" stroke="#8a5a26" stroke-width="5.5" stroke-linecap="round"/>
      ${basketFull > 0.1 ? `<g opacity="${clamp(basketFull)}">
        <!-- カゴからのぞくシギとハマグリ（コミカル） -->
        <circle cx="-12" cy="-18" r="13" fill="#c79564" stroke="${C.ink}" stroke-width="3"/>
        <path d="M -2 -20 L 22 -28 L -2 -14 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
        <circle cx="-15" cy="-21" r="2.8" fill="${C.ink}"/>
        <path d="M 32 -14 C 30 -32 6 -34 2 -14 Z" fill="#f5e9d3" stroke="${C.ink}" stroke-width="3"/>
        <circle cx="15" cy="-21" r="2.5" fill="${C.ink}"/><circle cx="23" cy="-21" r="2.5" fill="${C.ink}"/>
      </g>` : ''}
      <path d="M -38 -16 L 38 -16 L 30 28 Q 0 38 -30 28 Z" fill="#d9a45b" stroke="#7a4f1d" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-34" y1="-2" x2="34" y2="-2" stroke="#9e6d32" stroke-width="3"/>
      <line x1="-32" y1="12" x2="32" y2="12" stroke="#9e6d32" stroke-width="3"/>
      <line x1="-14" y1="-16" x2="-10" y2="30" stroke="#9e6d32" stroke-width="3"/>
      <line x1="14" y1="-16" x2="10" y2="30" stroke="#9e6d32" stroke-width="3"/>
    </g>
  </g>`;
}

// 晴れやかなうみべの背景カード（x:80..1120, y:155..825）
function beachStage(t) {
  let out = `<g>`;
  out += `<rect x="80" y="155" width="1040" height="670" rx="32" fill="#dff2fb" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
  out += `<clipPath id="beachclip"><rect x="84" y="159" width="1032" height="662" rx="28"/></clipPath><g clip-path="url(#beachclip)">`;
  // そら・くも・おひさま
  const sunRot = t * 14;
  out += g(`<circle r="40" fill="${C.gold}" opacity="0.22" filter="url(#soft)"/>
    <g transform="rotate(${sunRot.toFixed(1)})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="-44" x2="0" y2="-56" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
    <circle r="32" fill="${C.gold}"/>
    <circle cx="-9" cy="-4" r="3.2" fill="${C.ink}"/><circle cx="9" cy="-4" r="3.2" fill="${C.ink}"/>
    <path d="M -9 7 Q 0 15 9 7" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>`, { x: 195, y: 245 });
  out += cloud(460 + Math.sin(t * 0.4) * 18, 240, 0.55, '#fff', 0.9);
  out += cloud(890 + Math.cos(t * 0.35) * 20, 230, 0.62, '#fff', 0.9);
  // おだやかな海
  out += `<rect x="80" y="395" width="1040" height="145" fill="#7fc4e8"/>`;
  [[210, 445], [440, 430], [720, 450], [950, 432]].forEach(([wx, wy], i) => {
    const dx = Math.sin(t * 2.6 + i * 1.5) * 10;
    out += `<path d="M ${wx - 36 + dx} ${wy} Q ${wx - 18 + dx} ${wy - 7} ${wx + dx} ${wy} T ${wx + 36 + dx} ${wy}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>`;
  });
  // やさしい波打ち際＋あたたかい砂浜
  const tide = Math.sin(t * 2.2) * 8;
  out += `<path d="M 80 ${520 + tide} Q 340 ${496 - tide} 600 ${520 + tide} T 1120 ${512 - tide} L 1120 830 L 80 830 Z" fill="#fffaf0" opacity="0.75"/>`;
  out += `<path d="M 80 ${536 + tide * 0.6} Q 340 ${514 - tide * 0.6} 600 ${536 + tide * 0.6} T 1120 ${528 - tide * 0.6} L 1120 830 L 80 830 Z" fill="#f5e3ba"/>`;
  // 砂浜の小石や星貝のワンポイント
  out += `<ellipse cx="220" cy="755" rx="16" ry="7" fill="#e2ca96"/>
    <ellipse cx="980" cy="765" rx="18" ry="8" fill="#e2ca96"/>
    <circle cx="315" cy="780" r="5" fill="#dcb97c"/><circle cx="845" cy="740" r="6" fill="#dcb97c"/>`;
  out += `</g></g>`;
  return out;
}

// かわいい子どもミニキャラ（日常例＆チャレンジ用）
function chibiKid(x, y, { shirt = C.blueUi, hair = '#4a3529', happy = true, pullDir = 0, s = 1 } = {}) {
  const lean = pullDir * 12;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lean})">
    <!-- からだ -->
    <path d="M -26 20 L 26 20 L 34 68 L -34 68 Z" fill="${shirt}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <!-- あたま -->
    <circle cx="0" cy="-12" r="32" fill="#f9dcc4" stroke="${C.ink}" stroke-width="4"/>
    <!-- かみのけ -->
    <path d="M -32 -16 C -32 -48 32 -48 32 -16 C 18 -26 -18 -26 -32 -16 Z" fill="${hair}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- ひょうじょう -->
    ${happy
      ? `<path d="M -14 -12 Q -10 -18 -6 -12" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
         <path d="M 6 -12 Q 10 -18 14 -12" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
         <path d="M -9 0 Q 0 10 9 0" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`
      : `<circle cx="-11" cy="-11" r="4.2" fill="${C.ink}"/><circle cx="11" cy="-11" r="4.2" fill="${C.ink}"/>
         <path d="M -8 6 Q 0 -2 8 6" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`}
    <ellipse cx="-18" cy="-3" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.72"/>
    <ellipse cx="18" cy="-3" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.72"/>
  </g>`;
}

// いちごケーキ（日常例＆分けっこ用）
function cakeSvg(x, y, { s = 1, half = 0, dropped = 0 } = {}) {
  if (half) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="24" rx="40" ry="11" fill="#fff" stroke="${C.line}" stroke-width="3.5"/>
      <path d="M -26 20 L -26 -6 L 26 -6 L 26 20 Z" fill="#fff5d6" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="-26" y="4" width="52" height="7" fill="#f3a6b2"/>
      <path d="M -28 -6 Q 0 -18 28 -6 Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="0" cy="-16" r="9" fill="${C.redUi}" stroke="${C.ink}" stroke-width="2.5"/>
    </g>`;
  }
  const rot = dropped * 115;
  return `<g transform="translate(${x} ${y}) rotate(${rot.toFixed(1)}) scale(${s})">
    <ellipse cx="0" cy="28" rx="54" ry="14" fill="#fff" stroke="${C.line}" stroke-width="4"/>
    <path d="M -38 24 L -38 -12 L 38 -12 L 38 24 Z" fill="#fff5d6" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-38" y="2" width="76" height="9" fill="#f3a6b2"/>
    <path d="M -40 -12 Q 0 -26 40 -12 Z" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-12" cy="-22" r="9.5" fill="${C.redUi}" stroke="${C.ink}" stroke-width="2.8"/>
    <circle cx="12" cy="-22" r="9.5" fill="${C.redUi}" stroke="${C.ink}" stroke-width="2.8"/>
  </g>`;
}

// ミニお城（豆知識：国どうしの争い図解用）
function miniCastle(x, y, roofCol, label, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 36 L -34 10 L 34 10 L 44 36 Z" fill="#b7afa2" stroke="${C.ink}" stroke-width="3"/>
    <rect x="-28" y="-14" width="56" height="24" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -40 -12 Q 0 -24 40 -12 L 28 -28 L -28 -28 Z" fill="${roofCol}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-16" y="-42" width="32" height="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -26 -40 Q 0 -54 26 -40 L 14 -56 L -14 -56 Z" fill="${roofCol}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    ${label ? text(0, 62, label, { size: 24, w: 900, fill: C.ink }) : ''}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const bob = Math.sin(t * 3.2) * 5;
    out += pop(card(1380, 360, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -136 }) +
      rubyText(0, 8, '「漁夫の利」', 'ぎょふの り', { size: 96, rubySize: 34, fill: C.accent }) +
      // 左右にかわいいシギとハマグリ（砂浜ワンポイント付き）
      `<ellipse cx="-465" cy="64" rx="95" ry="18" fill="#f5e3ba"/>` +
      snipeSvg(-475, -2 + bob * 0.5, { s: 0.85, dir: 1, wingFlap: 0.4, t }) +
      `<ellipse cx="470" cy="64" rx="92" ry="18" fill="#f5e3ba"/>` +
      clamSvg(475, 24 - bob * 0.4, { s: 1.0, dir: 1, open: 0.25 + Math.sin(t * 2.5) * 0.08, t }) +
      text(0, 126, 'けんか していたら、だれが いちばん とくを する？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 358);
    // しばいぬのまめ(B)が登場して質問！
    out += kidShow('B', t, 355, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 710, 665, 418, 672, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1660, 245);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：けんか していたら、だれが とくを する？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'べつの ひと（りょうし）', '2ひきとも とくを する', fishermanSvg(28, -28, t, { s: 0.84, dir: 1 })],
      ['2', 'くちばしが ながい シギ', 'かならず かつ', snipeSvg(-22, -32, { s: 0.94, dir: 1, wingFlap: 0.9, t })],
      ['3', 'からが かたい ハマグリ', 'かならず かつ', clamSvg(4, -22, { s: 1.08, dir: 1, open: 0.16, sparkle: 1, t })],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(510, 428, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-152" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -150, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 102, label, { size: 36, w: 900, fill: C.ink }) +
        text(0, 154, sub, { size: 28, w: 700, fill: C.muted });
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

// ---------- 3. うみべの けんか 図解（三者関係） ----------
SCENES.push({
  id: 'sim_tug',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += beachStage(t);

    // アニメーション進行
    const approach = eo(prog(t, cue(0) + 0.5, 2.2));
    const clampP = eo(prog(t, cue(1) + 0.3, 0.7));
    const tugP = eo(prog(t, cue(2) + 0.15, 0.8));
    const walkIn = eo(prog(t, cue(3) + 0.2, 2.0));
    const scoop = eio(prog(t, cue(3) + 2.4, 0.9));

    // シギとハマグリの位置・ひっぱりあい揺れ
    const wiggle = tugP * (1 - scoop) * Math.sin(t * 14) * 7;
    const snipeX = lerp(240, 448, approach) - tugP * 6 + wiggle;
    const clamX = 640 + tugP * 6 + wiggle;
    const openAmt = lerp(0.36, 0.06, clampP);
    const inBasket = scoop;

    // まだカゴに入っていない（または入っていく途中の）シギ＆ハマグリ
    if (inBasket < 0.95) {
      const flyX = lerp(snipeX, 745, inBasket);
      const flyY = lerp(632, 620, inBasket) - Math.sin(inBasket * Math.PI) * 85;
      const clamFlyX = lerp(clamX, 775, inBasket);
      const clamFlyY = lerp(652, 622, inBasket) - Math.sin(inBasket * Math.PI) * 85;
      const sc = lerp(1.0, 0.45, inBasket);
      const op = 1 - prog(inBasket, 0.75, 0.25);
      out += `<g opacity="${op.toFixed(2)}">`;
      out += snipeSvg(flyX, flyY, { s: 1.05 * sc, dir: 1, tug: tugP * (1 - inBasket), sweat: tugP * (1 - inBasket), wingFlap: tugP * 0.8, t });
      out += clamSvg(clamFlyX, clamFlyY, { s: 1.15 * sc, dir: 1, open: openAmt, tug: tugP * (1 - inBasket), sweat: tugP * (1 - inBasket), t });
      out += `</g>`;
    }

    // はさんだ瞬間の「パタン！」ポップマーク
    const snapShow = win(t, cue(1) + 0.6, cue(2) + 0.1, 0.25);
    if (snapShow > 0.01) {
      out += g(badge('ぱたん！ ぎゅっ！', { fill: C.redUi, size: 28, pad: 22 }), { x: 585, y: 540, o: snapShow });
    }

    // ひっぱりあいの逆向きベクトル矢印（ちからが ぶつかって うごけない！）
    const vecO = tugP * (1 - scoop);
    if (vecO > 0.01) {
      out += arrow(555, 488, 355, 488, { color: C.redUi, width: 13, head: 28, progress: tugP, o: vecO });
      out += arrow(605, 488, 805, 488, { color: C.blueUi, width: 13, head: 28, progress: tugP, o: vecO });
      out += g(badge('はなさないぞ！', { fill: C.redUi, size: 26, pad: 20 }), { x: 420, y: 432, o: vecO });
      out += g(badge('あけないぞ！', { fill: C.blueUi, size: 26, pad: 20 }), { x: 745, y: 432, o: vecO });
      out += g(badge('ちからが ぶつかって うごけない！', { fill: C.gold, color: C.ink, size: 28, pad: 22 }), { x: 585, y: 348, o: vecO });
    }

    // 漁師のおじさん（右からトコトコ歩いてきて、ひょいっと2ひきともゲット！）
    if (walkIn > 0.01) {
      const fishX = lerp(1155, 845, walkIn);
      const isWalk = walkIn > 0.02 && walkIn < 0.98;
      out += `<g clip-path="url(#beachclip)">`;
      out += fishermanSvg(fishX, 615, t, { s: 1.18, dir: 1, walking: isWalk, basketFull: scoop });
      out += `</g>`;
      // 歩いてきたときのひとこと
      const hiO = win(t, cue(3) + 0.6, cue(3) + 2.35, 0.25);
      if (hiO > 0.01) {
        out += g(badge('あれれ、うごけないの？', { fill: '#fff', color: C.ink, size: 27, pad: 22 }), { x: 840, y: 452, o: hiO });
      }
      // ゲットの瞬間！
      if (scoop > 0.5) {
        out += pop(badge('ひょいっ！ どちらも ゲット！', { fill: C.accent, size: 32, pad: 26 }), t, cue(3) + 2.75, 585, 365);
      }
    }

    // 右側：三者関係の整理図解カード
    out += pop(badge('うみべの けんか ずかい', { fill: C.blueUi, size: 32, pad: 28 }), t, cue(0), 1495, 195);
    const loss = scoop;
    const diagCard = card(670, 355, { stroke: loss > 0.5 ? C.gold : C.line, sw: 6 }) +
      // 上段：シギ vs ハマグリ
      `<rect x="-295" y="-145" width="235" height="96" rx="22" fill="${loss > 0.5 ? '#f5efe6' : C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
      text(-178, -108, 'シギ', { size: 34, w: 900, fill: C.ink }) +
      text(-178, -70, loss > 0.5 ? 'つかまった ×' : 'ひっぱる ←', { size: 23, w: 700, fill: C.redUi }) +
      `<rect x="60" y="-145" width="235" height="96" rx="22" fill="${loss > 0.5 ? '#f5efe6' : C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>` +
      text(178, -108, 'ハマグリ', { size: 34, w: 900, fill: C.ink }) +
      text(178, -70, loss > 0.5 ? 'つかまった ×' : '→ はさむ', { size: 23, w: 700, fill: C.blueUi }) +
      // 中央のけんか矢印
      text(0, -96, 'VS', { size: 30, w: 900, fill: C.ochre }) +
      // 下向きの矢印 → りょうし（ひとりじめ！）
      arrow(-140, -40, -50, 32, { color: C.gold, width: 9, head: 20, progress: scoop, o: scoop }) +
      arrow(140, -40, 50, 32, { color: C.gold, width: 9, head: 20, progress: scoop, o: scoop }) +
      g(
        `<rect x="-255" y="42" width="510" height="104" rx="26" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
        text(0, 76, 'りょうし ◎ ひとりじめ！', { size: 36, w: 900, fill: C.accent }) +
        text(0, 118, 'けんか していた 2ひきを ゲット', { size: 24, w: 700, fill: C.ink }),
        { o: clamp(scoop * 1.4) }
      );
    out += pop(diagCard, t, cue(2) - 0.1, 1495, 415);

    // うさぎのみみ(S)が登場してリアクション！
    out += kidShow('S', t, 1715, 835, { s: 0.54, start: cue(4) - 0.4, n: 0, bubble: false });
    out += talkBubble('S', 1370, 690, 1658, 672, 38);
    return out;
  },
});

// ---------- 4. 6歳のまいにちの例（おうちで くらべてみよう） ----------
SCENES.push({
  id: 'daily_ex',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('たとえば おうちで… くらべて みよう！', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const tug = eo(prog(t, cue(1), 0.7));
    const drop = eo(prog(t, cue(2) + 0.3, 0.8));
    const share = eo(prog(t, cue(4) - 0.15, 0.8));

    // 左カード：とりあいっこ すると…
    const wig = tug * (1 - drop) * Math.sin(t * 14) * 5;
    const leftInner = card(790, 428, { stroke: C.redSoft, sw: 7 }) +
      g(badge('とりあいっこ すると…', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -162 }) +
      chibiKid(-205 + wig, -8, { shirt: C.blueUi, happy: false, pullDir: -tug * (1 - drop), s: 1.05 }) +
      chibiKid(205 + wig, -8, { shirt: '#e87a7a', happy: false, pullDir: tug * (1 - drop), s: 1.05 }) +
      cakeSvg(0 + wig, lerp(-4, 72, drop), { s: 1.05, dropped: drop }) +
      // とりあいの矢印＋セリフ
      g(
        arrow(-55, -72, -160, -72, { color: C.redUi, width: 9, head: 20, progress: tug }) +
        arrow(55, -72, 160, -72, { color: C.redUi, width: 9, head: 20, progress: tug }) +
        text(-140, -106, 'ぼくの！', { size: 28, w: 900, fill: C.redUi }) +
        text(140, -106, 'わたしの！', { size: 28, w: 900, fill: C.redUi }),
        { o: tug * (1 - drop) }
      ) +
      // じかんぎれ・ぽろっ！の時計＋結果バッジ
      g(
        `<circle cx="0" cy="-78" r="30" fill="#fff" stroke="${C.redUi}" stroke-width="5"/>` +
        `<line x1="0" y1="-78" x2="0" y2="-96" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>` +
        `<line x1="0" y1="-78" x2="14" y2="-70" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>` +
        g(badge('じかんぎれ・ぽろっ × どちらも かなしい', { fill: C.redUi, size: 27, pad: 22 }), { x: 0, y: 156 }),
        { o: drop }
      );
    out += pop(leftInner, t, cue(1) - 0.15, 525, 422);

    // 右カード：じゅんばんこ・はんぶんこ！
    const rightInner = card(790, 428, { stroke: C.accentSoft, sw: 7 }) +
      g(badge('じゅんばんこ・はんぶんこ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -162 }) +
      chibiKid(-205, -8, { shirt: C.blueUi, happy: true, s: 1.05 }) +
      chibiKid(205, -8, { shirt: '#e87a7a', happy: true, s: 1.05 }) +
      cakeSvg(-72, 14, { s: 0.95, half: 1 }) +
      cakeSvg(72, 14, { s: 0.95, half: 1 }) +
      // きらきら＆ハート
      `<g opacity="${(0.75 + 0.25 * Math.sin(t * 5)).toFixed(2)}">
        <path d="M 0 -92 C -12 -108 -34 -96 -22 -76 L 0 -54 L 22 -76 C 34 -96 12 -108 0 -92 Z" fill="${C.gold}"/>
        <path d="M -98 -82 L -94 -72 L -84 -68 L -94 -64 L -98 -54 L -102 -64 L -112 -68 L -102 -72 Z" fill="${C.gold}"/>
        <path d="M 98 -82 L 102 -72 L 112 -68 L 102 -64 L 98 -54 L 94 -64 L 84 -68 L 94 -72 Z" fill="${C.gold}"/>
      </g>` +
      g(badge('ふたりとも にこにこ ◎ ずっと とく！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: 156 });
    out += pop(rightInner, t, cue(3) - 0.1, 1395, 422);

    // しばいぬのまめ(B)が登場！（カードの下のゆとりエリア y:640..845）
    out += kidShow('B', t, 1705, 848, { s: 0.52, start: cue(3) - 0.35, n: 0, bubble: false });
    out += talkBubble('B', 1245, 742, 1650, 712, 38);
    return out;
  },
});

// ---------- 5. 語源と親も「へえ！」の豆知識（はかせ登場） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（おとなも へえ！の まめちしき）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 152);

    // 左：和紙風カード（『戦国策』＋漢字のいみ）
    const wordShow = prog(t, cue(1), 0.5);
    const leftCard = card(830, 520, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ちゅうごくの むかしの ほん', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -202 }) +
      rubyText(0, -90, '『戦国策』', 'せんごくさく', { size: 70, rubySize: 26, fill: C.accent }) +
      `<line x1="-340" y1="-24" x2="340" y2="-24" stroke="${C.ochreSoft}" stroke-width="4" stroke-linecap="round"/>` +
      g(
        `<rect x="-365" y="10" width="730" height="100" rx="22" fill="#fffaf0" stroke="${C.blueSoft}" stroke-width="4"/>` +
        rubyText(-255, 72, '漁夫', 'ぎょふ', { size: 46, rubySize: 20, fill: C.blueUi }) +
        text(-155, 62, '＝ おさかなを とる りょうしさん', { size: 31, w: 900, anchor: 'start', fill: C.ink }) +
        `<rect x="-365" y="130" width="730" height="100" rx="22" fill="#fffaf0" stroke="${C.redSoft}" stroke-width="4"/>` +
        rubyText(-255, 192, '利', 'り', { size: 46, rubySize: 20, fill: C.redUi }) +
        text(-155, 182, '＝ とくを すること', { size: 31, w: 900, anchor: 'start', fill: C.ink }),
        { o: wordShow }
      );
    out += pop(leftCard, t, cue(0), 515, 485);

    // 右：もともとは国どうしの争いを止めるたとえ話！
    const cProg = eo(prog(t, cue(2) + 0.3, 1.4));
    const rightCard = card(780, 380, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('もともとは どんな おはなし？', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -140 }) +
      miniCastle(-235, -8, C.redUi, 'くに A', 0.92) +
      miniCastle(-30, -8, C.blueUi, 'くに B', 0.92) +
      // AとBのけんかマーク
      arrow(-175, -14, -90, -14, { color: C.redUi, width: 7, head: 14, progress: cProg }) +
      arrow(-90, 4, -175, 4, { color: C.blueUi, width: 7, head: 14, progress: cProg }) +
      text(-132, -46, 'けんか', { size: 22, w: 900, fill: C.redUi }) +
      // つよい別の国Cが得をする矢印
      arrow(28, -8, 152, -8, { color: C.gold, width: 10, head: 22, progress: cProg }) +
      miniCastle(235, -8, C.gold, 'べつの くに', 1.05) +
      g(badge('とく されちゃう！', { fill: C.gold, color: C.ink, size: 22, pad: 14 }), { x: 235, y: -88, o: cProg }) +
      text(0, 128, 'くに どうしの けんかを とめる たとえ話 だったよ！', { size: 28, w: 900, fill: C.ink });
    out += pop(rightCard, t, cue(2) - 0.1, 1410, 412);

    // ふくろうのはかせ(K)登場！
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(2) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1345, 736, 1672, 725, 38);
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
      let a = pop(card(1340, 195) +
        `<circle cx="-570" cy="0" r="52" fill="${C.accent}"/>` +
        text(-570, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        fishermanSvg(-395, 4, t, { s: 0.62, dir: 1, basketFull: 1 }) +
        text(-295, 2, 'べつの ひと（りょうし）が とくする', { size: 50, w: 900, anchor: 'start' }),
        t, 0.2, 960, 358);
      const ring = prog(t, 0.7, 0.5);
      // 番号「1」の中心は x = 960 - 570 = 390, y = 358
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -126, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 390, y: 358, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['けんかすると うごけない', C.redUi], ['べつの ひとが とくする', C.ochre], ['なかよく じゅんばんこ', C.accent]], t, 960, 622, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 165);
      // チャレンジカード1：じゅんばんこしよう（ボールをにこにこパス）
      const turnIc = `<g transform="translate(0 -52)">
        ${chibiKid(-125, -4, { shirt: C.blueUi, happy: true, s: 0.72 })}
        ${chibiKid(125, -4, { shirt: '#e87a7a', happy: true, s: 0.72 })}
        <circle cx="0" cy="-16" r="24" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
        <path d="M -16 -32 Q 0 -16 -16 0 M 16 -32 Q 0 -16 16 0" fill="none" stroke="#fff" stroke-width="3.5"/>
        ${arrow(-58, -56, 58, -56, { color: C.accent, width: 7, head: 16, curve: -20 })}
        ${arrow(58, 36, -58, 36, { color: C.blueUi, width: 7, head: 16, curve: -20 })}
      </g>`;
      b += pop(card(720, 395, { stroke: C.blueSoft, sw: 7 }) + turnIc +
        text(0, 62, '①「じゅんばんこ しよう」', { size: 38, w: 900, fill: C.ink }) +
        text(0, 122, 'とりあいに なりそうな ときに いってみよう', { size: 27, w: 700, fill: C.muted }),
        t, cue(2), 560, 468);

      // チャレンジカード2：ふたりとも うれしい わけかた（おやつをはんぶんこ）
      const shareIc = `<g transform="translate(0 -52)">
        ${cakeSvg(-85, 8, { s: 0.92, half: 1 })}
        ${cakeSvg(85, 8, { s: 0.92, half: 1 })}
        <path d="M 0 -58 C -10 -72 -28 -62 -18 -46 L 0 -28 L 18 -46 C 28 -62 10 -72 0 -58 Z" fill="${C.redUi}"/>
        <path d="M -145 -44 L -141 -34 L -131 -30 L -141 -26 L -145 -16 L -149 -26 L -159 -30 L -149 -34 Z" fill="${C.gold}"/>
        <path d="M 145 -44 L 149 -34 L 159 -30 L 149 -26 L 145 -16 L 141 -26 L 131 -30 L 141 -34 Z" fill="${C.gold}"/>
      </g>`;
      b += pop(card(720, 395, { stroke: C.accentSoft, sw: 7 }) + shareIc +
        text(0, 62, '② ふたりとも うれしい わけかた', { size: 36, w: 900, fill: C.ink }) +
        text(0, 122, 'おやつや おもちゃ、なかよく わけよう！', { size: 27, w: 700, fill: C.muted }),
        t, cue(3), 1360, 468);

      // しめくくりのニコニコまとめバッジ
      b += pop(badge('みんなで わけると、えがおが ふえるよ！', { fill: C.accent, size: 34, pad: 34 }), t, cue(4), 960, 748);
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
    out += g(badge(EPISODE_NO + ' ｜ ぎょふのり', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
