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
const TOPIC = '確信犯';
const EPISODE_NO = 'No.020';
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
// みぢかなことば図鑑 第20話：「確信犯」は「悪いとわかってやる人」じゃない？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第20話 専用のSVGパーツ ----------

// ぷっくりハート
function heartSvg(cx, cy, s = 1, fill = C.redUi, stroke = '#fff') {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 24 C -28 4 -42 -16 -32 -32 C -22 -46 -4 -42 0 -24 C 4 -42 22 -46 32 -32 C 42 -16 28 4 0 24 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

// きらきら星（4角）
function sparkleStar(cx, cy, r = 14, fill = C.gold) {
  return `<path d="M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z" fill="${fill}"/>`;
}

// ハート矢印アイコン（信念・確信モチーフ）
function heartArrowIcon(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4.5) * 0.05;
  const bob = Math.sin(t * 3.0) * 4;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="64" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>
    <path d="M -38 24 L 22 -24" stroke="${C.accent}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 0 -28 L 28 -28 L 24 0" fill="none" stroke="${C.accent}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="scale(${pulse.toFixed(3)})">${heartSvg(-10, 8, 0.72, C.gold, '#fff')}</g>
    ${sparkleStar(38, -38, 12, C.gold)}
    ${sparkleStar(-42, -32, 9, C.accent)}
  </g>`;
}

// いたずらっこ顔（わざと・誤解の表現：こわくない絵本タッチ）
function faceMischievous(cx, cy, t, s = 1) {
  const tilt = Math.sin(t * 3.4) * 3.5;
  return `<g transform="translate(${cx} ${cy}) rotate(${tilt.toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="60" fill="#fde3c8" stroke="#4a3529" stroke-width="5"/>
    <!-- まえがみ -->
    <path d="M -56 -16 Q -44 -64 0 -64 Q 44 -64 56 -16 Q 34 -34 14 -24 Q 0 -40 -18 -24 Q -36 -34 -56 -16 Z" fill="#6b4b38" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- ほっぺ -->
    <ellipse cx="-34" cy="14" rx="10" ry="6" fill="#f3a69c" opacity="0.65"/>
    <ellipse cx="34" cy="14" rx="10" ry="6" fill="#f3a69c" opacity="0.65"/>
    <!-- 左目（ウインク）と右目（ニヤリ横目） -->
    <path d="M -30 -4 L -12 2 L -28 8" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="22" cy="1" rx="8.5" ry="10" fill="#4a3529"/>
    <circle cx="25" cy="-3" r="3" fill="#fff"/>
    <!-- まゆ（いたずら） -->
    <path d="M -32 -16 L -12 -10" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 10 -12 L 32 -18" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <!-- へへへの口 -->
    <path d="M -16 24 Q 4 36 22 18" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <!-- いたずらマーク -->
    <path d="M 52 -42 Q 62 -30 56 -18" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="66" cy="-36" r="5" fill="${C.redUi}"/>
  </g>`;
}

// まじめ＆キラキラ顔（これが正しい！と信じる顔）
function faceEarnest(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.0) * 3;
  const sp = 1 + Math.sin(t * 5.0) * 0.14;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="60" fill="#fde3c8" stroke="#4a3529" stroke-width="5"/>
    <!-- さらさらボブ髪 -->
    <path d="M -60 -8 Q -58 -66 0 -66 Q 58 -66 60 -8 Q 48 -36 24 -30 Q 0 -42 -24 -30 Q -48 -36 -60 -8 Z" fill="#5b3f2e" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- リボン -->
    <circle cx="42" cy="-42" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <!-- ほっぺ -->
    <ellipse cx="-35" cy="14" rx="11" ry="7" fill="#f39c93" opacity="0.72"/>
    <ellipse cx="35" cy="14" rx="11" ry="7" fill="#f39c93" opacity="0.72"/>
    <!-- キラキラおめめ -->
    <ellipse cx="-21" cy="-2" rx="10" ry="12" fill="#4a3529"/>
    <ellipse cx="21" cy="-2" rx="10" ry="12" fill="#4a3529"/>
    <g transform="translate(-18 -6) scale(${sp.toFixed(2)})">${sparkleStar(0, 0, 6.5, '#fff')}</g>
    <g transform="translate(24 -6) scale(${sp.toFixed(2)})">${sparkleStar(0, 0, 6.5, '#fff')}</g>
    <circle cx="-24" cy="4" r="2.6" fill="#fff"/>
    <circle cx="18" cy="4" r="2.6" fill="#fff"/>
    <!-- まっすぐな笑顔 -->
    <path d="M -14 22 Q 0 34 14 22" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <!-- キラキラ星＆小さなハート -->
    ${sparkleStar(-58, -44, 12, C.gold)}
    ${heartSvg(56, -12, 0.42, C.gold, '#fff')}
  </g>`;
}

// しげみに隠れる子（クイズ2番用）
function iconHidingBush(cx, cy, t, s = 1) {
  const sway = Math.sin(t * 2.8) * 3;
  const peek = Math.sin(t * 2.0) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 後ろの草 -->
    <circle cx="-44" cy="18" r="36" fill="#5da66b" stroke="#4a3529" stroke-width="4"/>
    <circle cx="44" cy="18" r="36" fill="#5da66b" stroke="#4a3529" stroke-width="4"/>
    <!-- ひょっこりのぞく顔 -->
    <g transform="translate(0 ${peek.toFixed(1)})">
      <circle cx="0" cy="-22" r="36" fill="#fde3c8" stroke="#4a3529" stroke-width="4.5"/>
      <path d="M -34 -28 Q -20 -62 0 -60 Q 20 -62 34 -28 Q 14 -42 -14 -42 Z" fill="#6b4b38" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="-12" cy="-20" r="5" fill="#4a3529"/><circle cx="12" cy="-20" r="5" fill="#4a3529"/>
      <circle cx="-10" cy="-22" r="1.8" fill="#fff"/><circle cx="14" cy="-22" r="1.8" fill="#fff"/>
    </g>
    <!-- 前のふわふわ茂み -->
    <g transform="translate(${sway.toFixed(1)} 0)">
      <path d="M -78 46 Q -84 12 -52 6 Q -38 -18 0 -10 Q 38 -18 52 6 Q 84 12 78 46 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="-26" cy="24" r="6" fill="${C.gold}"/><circle cx="32" cy="18" r="5" fill="#f7b9b2"/>
    </g>
  </g>`;
}

// たんぽぽ1本
function dandelionSvg(cx, cy, t, s = 1, seed = 0) {
  const sway = Math.sin(t * 2.6 + seed) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 0 Q ${(sway * 0.5).toFixed(1)} -24 ${sway.toFixed(1)} -50" fill="none" stroke="#4d9b58" stroke-width="6" stroke-linecap="round"/>
    <path d="M 0 -10 Q -20 -20 -28 -6 Q -14 0 0 -10 Z" fill="#5cb066"/>
    <path d="M 0 -14 Q 20 -24 28 -10 Q 14 -4 0 -14 Z" fill="#5cb066"/>
    <g transform="translate(${sway.toFixed(1)} -54)">
      <circle cx="0" cy="0" r="18" fill="${C.gold}"/>
      <circle cx="0" cy="0" r="11" fill="#f7ce52"/>
      <circle cx="0" cy="0" r="5" fill="#e08f1b"/>
    </g>
  </g>`;
}

// ママへのたんぽぽ花束
function dandelionBouquet(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.2) * 4;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- 茎の束 -->
    <path d="M -26 -24 L 0 42 L 26 -24" fill="none" stroke="#4d9b58" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-12" y1="-34" x2="0" y2="42" stroke="#4d9b58" stroke-width="7" stroke-linecap="round"/>
    <line x1="12" y1="-34" x2="0" y2="42" stroke="#4d9b58" stroke-width="7" stroke-linecap="round"/>
    <line x1="0" y1="-44" x2="0" y2="42" stroke="#3e8448" stroke-width="7" stroke-linecap="round"/>
    <!-- 紙包み＆赤いリボン -->
    <path d="M -28 4 L 28 4 L 12 46 L -12 46 Z" fill="#fff6e2" stroke="#d9c6a3" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-18" y="16" width="36" height="10" rx="5" fill="${C.redUi}"/>
    <circle cx="0" cy="21" r="7" fill="${C.redUi}"/>
    <!-- たんぽぽの花たち -->
    ${[[-26, -24], [26, -24], [-14, -40], [14, -40], [0, -26]].map(([fx, fy]) =>
      `<circle cx="${fx}" cy="${fy}" r="16" fill="${C.gold}" stroke="#d98c1a" stroke-width="2.5"/><circle cx="${fx}" cy="${fy}" r="8" fill="#ffe175"/>`
    ).join('')}
    ${sparkleStar(-36, -54, 11, C.gold)}
    ${sparkleStar(40, -48, 9, C.gold)}
  </g>`;
}

// 公園のたてかんばん「おはなをつまないでね」
function parkSign(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-10" y="18" width="20" height="102" rx="6" fill="#9c6c3b" stroke="#5c3a1e" stroke-width="4"/>
    <rect x="-132" y="-76" width="264" height="114" rx="20" fill="#fffaf0" stroke="#9c6c3b" stroke-width="7" filter="url(#shadow)"/>
    <rect x="-120" y="-64" width="240" height="90" rx="12" fill="none" stroke="${C.goldSoft}" stroke-width="4"/>
    <circle cx="-88" cy="-19" r="15" fill="${C.gold}"/>
    <circle cx="-88" cy="-19" r="7" fill="#fff6d6"/>
    ${text(18, -36, 'おはなを', { size: 30, w: 900, fill: C.ink })}
    ${text(18, 4, 'つまないでね', { size: 28, w: 900, fill: C.redUi })}
  </g>`;
}

// チャレンジ①アイコン：親子クイズ吹き出し
function challengeQuizIcon(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 子どもの吹き出し（？クイズ） -->
    <g transform="translate(-72 ${(-14 + bob).toFixed(1)})">
      <rect x="-66" y="-40" width="132" height="74" rx="32" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
      <path d="M -18 30 L -36 50 L 6 30 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      ${text(0, -1, 'クイズ？', { size: 27, w: 900, fill: '#fff' })}
    </g>
    <!-- おうちのひとの吹き出し（へえ！） -->
    <g transform="translate(72 ${(14 - bob).toFixed(1)})">
      <rect x="-62" y="-38" width="124" height="72" rx="30" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
      <path d="M 16 30 L 34 48 L -6 30 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      ${text(0, -1, 'へえ！', { size: 30, w: 900, fill: '#fff' })}
    </g>
    ${sparkleStar(4, -54, 11, C.redUi)}
  </g>`;
}

// チャレンジ②アイコン：公園サイン＋にっこり確認チェック
function challengeRuleIcon(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4) * 0.05;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 小さな公園看板 -->
    <rect x="-56" y="-44" width="112" height="72" rx="14" fill="#fffaf0" stroke="#9c6c3b" stroke-width="6"/>
    <rect x="-8" y="28" width="16" height="32" rx="4" fill="#9c6c3b"/>
    <circle cx="-26" cy="-8" r="14" fill="${C.gold}"/>
    <circle cx="-26" cy="-8" r="6" fill="#fff6d6"/>
    <line x1="-2" y1="-16" x2="36" y2="-16" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <line x1="-2" y1="2" x2="30" y2="2" stroke="${C.muted}" stroke-width="6" stroke-linecap="round"/>
    <!-- 緑のチェック丸 -->
    <g transform="translate(54 16) scale(${pulse.toFixed(3)})">
      <circle cx="0" cy="0" r="32" fill="${C.accent}" stroke="#fff" stroke-width="5"/>
      <path d="M -14 2 L -4 12 L 16 -10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${heartSvg(-58, 18, 0.44, C.gold, '#fff')}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1380, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -138 }) +
      heartArrowIcon(-495, 8, t, 0.96) +
      rubyText(20, 14, '「確信犯」', 'かくしんはん', { size: 102, rubySize: 34, fill: C.accent }) +
      text(0, 124, '「わるいと わかって やる ひと」じゃないって ほんとう？', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355
    );
    // しばいぬのまめが登場してびっくり！
    out += kidShow('B', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 675, 425, 675, 44);
    out += pop(
      g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1575, 265
    );
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「かくしんはん」の もともとの いみは？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 156);
    const cur = curLine();
    const cards = [
      ['1', '「わるいことだ！」と', 'わかって わざと やる ひと',
        faceMischievous(0, -48, t, 0.92) + g(badge('わざと', { fill: C.redUi, size: 22, pad: 14 }), { x: 108, y: -102 })],
      ['2', 'ぜったいに つかまらない', 'ように かくれる ひと',
        iconHidingBush(0, -42, t, 0.96)],
      ['3', 'じぶんでは「ただしい！」と', 'しんじて やる ひと',
        faceEarnest(-38, -48, t, 0.88) + heartArrowIcon(96, -54, t, 0.62) + g(badge('ただしい！', { fill: C.ochre, color: '#fff', size: 20, pad: 14 }), { x: 96, y: 12 })],
    ];
    cards.forEach(([num, line1, line2, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(500, 430, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, line1, { size: 32, w: 900, fill: C.ink }) +
        text(0, 150, line2, { size: 30, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 742, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 788, 'どれかな？ おうちの ひととも かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. こうえんの たんぽぽ ものがたり（6歳にもすぐ伝わる具体例） ----------
SCENES.push({
  id: 'park_story',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('たとえば… こうえんの たんぽぽで かんがえてみよう！', { fill: C.accent, size: 36, pad: 32 }), t, 0.2, 960, 146);

    // 公園フレーム（絵本タッチのやさしい背景）
    out += `<rect x="110" y="200" width="1700" height="620" rx="34" fill="#eaf6fc" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="parkclip"><rect x="114" y="204" width="1692" height="612" rx="30"/></clipPath><g clip-path="url(#parkclip)">`;
    out += cloud(330 + Math.sin(t * 0.4) * 14, 280, 0.72, '#fff', 0.9);
    out += cloud(1560 - Math.sin(t * 0.35) * 14, 270, 0.68, '#fff', 0.9);
    // 太陽
    out += `<circle cx="960" cy="252" r="34" fill="${C.gold}" opacity="0.22" filter="url(#soft)"/>`;
    // ふわふわ草の丘
    out += `<ellipse cx="480" cy="790" rx="680" ry="180" fill="#d8ecc7"/>`;
    out += `<ellipse cx="1440" cy="795" rx="680" ry="185" fill="#cce5b7"/>`;
    out += `<rect x="110" y="720" width="1700" height="110" fill="#c3dfa9"/>`;
    // たんぽぽ並木
    [195, 290, 680, 770, 860, 1060, 1150, 1245, 1635, 1730].forEach((dx, idx) => {
      out += dandelionSvg(dx, 782 + (idx % 2) * 14, t, 0.85, idx * 0.9);
    });
    // 中央の公園看板
    out += pop(parkSign(0, 0, 1.0), t, cue(0), 960, 448);

    // 左カード：わざと（こいはん）
    const wobble = Math.sin(t * 9) * 5 * prog(t, cue(1) + 0.8, 0.4);
    const leftPanel = card(560, 465, { fill: 'rgba(255,255,255,0.94)', stroke: C.redSoft, sw: 7 }) +
      g(badge('わざと ＝ こいはん', { fill: C.redUi, size: 28, pad: 22 }), { x: 0, y: -180 }) +
      faceMischievous(-105, -52, t, 0.84) +
      `<g transform="translate(115 ${(-36 + wobble).toFixed(1)})">` +
        dandelionSvg(0, 38, t, 0.95, 2) +
        cross(0, -12, 0.42, C.redUi) +
      `</g>` +
      `<rect x="-245" y="42" width="490" height="106" rx="22" fill="${C.redSoft}"/>` +
      text(0, 76, '「へへへ、だめだと しってるけど', { size: 27, w: 900, fill: C.ink }) +
      text(0, 118, 'やっちゃえ！」', { size: 29, w: 900, fill: C.redUi }) +
      text(0, 186, 'わるいと わかって わざと やる', { size: 26, w: 700, fill: C.redUi });
    out += pop(leftPanel, t, cue(1), 455, 515);

    // 右カード：もともとの「確信犯」
    const rightPanel = card(560, 465, { fill: 'rgba(255,253,247,0.96)', stroke: C.accentSoft, sw: 7 }) +
      g(badge('もともとの「かくしんはん」', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -180 }) +
      faceEarnest(-105, -52, t, 0.84) +
      dandelionBouquet(115, -42, t, 0.96) +
      `<rect x="-245" y="42" width="490" height="106" rx="22" fill="${C.accentSoft}"/>` +
      text(0, 76, '「ママに はなたばを あげたい！', { size: 27, w: 900, fill: C.ink }) +
      text(0, 118, 'これは いいことだ！」', { size: 29, w: 900, fill: C.accent }) +
      g(text(0, 186, 'ルールは やぶったけど「ただしい！」と しんじる', { size: 22, w: 900, fill: C.accent }), { o: prog(t, cue(3), 0.4) });
    out += pop(rightPanel, t, cue(2), 1465, 515);

    out += `</g>`;
    return out;
  },
});

// ---------- 4. こころの やじるし 図解！ ----------
SCENES.push({
  id: 'mind_arrow',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('こころの やじるし ずかい！', { fill: C.ochre, color: '#fff', size: 38, pad: 34 }), t, 0.2, 960, 138);

    // 左カード：× よくある ごかい ＝ わざと
    const leftArrP = eo(prog(t, cue(1) + 0.55, 1.1));
    const wobX = leftArrP > 0.7 ? Math.sin(t * 12) * 3 : 0;
    const leftCard = card(720, 472, { fill: '#fff', stroke: C.redSoft, sw: 8 }) +
      g(badge('× よくある ごかい ＝ わざと', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -186 }) +
      faceMischievous(-195, -72, t, 0.80) +
      `<rect x="-92" y="-122" width="405" height="98" rx="24" fill="#fff4f0" stroke="${C.redSoft}" stroke-width="4"/>` +
      text(110, -88, '「だめだと しってるけど…', { size: 28, w: 900, fill: C.ink }) +
      text(110, -48, 'やっちゃえ！」', { size: 28, w: 900, fill: C.redUi }) +
      // 赤い下向き矢印（ルールをやぶる）
      `<g transform="translate(${wobX.toFixed(1)} 0)">` +
        arrow(0, -14, 0, 112, { color: C.redUi, width: 14, head: 28, progress: leftArrP }) +
      `</g>` +
      g(badge('わざと（こい）', { fill: C.redSoft, color: C.redUi, size: 24, pad: 18 }), { x: 175, y: 46, o: prog(t, cue(1) + 1.0, 0.4) }) +
      // 結果ボックス
      `<rect x="-305" y="132" width="610" height="72" rx="20" fill="${C.redSoft}"/>` +
      text(0, 168, 'わるいと わかって ルールを やぶる', { size: 30, w: 900, fill: C.redUi });
    out += pop(leftCard, t, cue(1), 520, 432);

    // 真ん中の対比マーク
    out += pop(
      `<circle cx="0" cy="0" r="36" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>` +
      text(0, 2, '⇔', { size: 42, w: 900, fill: C.ochre }),
      t, cue(2), 960, 432
    );

    // 右カード：◎ もともとの「確信犯」
    const rightArrP = eo(prog(t, cue(2) + 0.55, 1.1));
    const hPulse = 1 + Math.sin(t * 5) * 0.08;
    const rightCard = card(720, 472, { fill: '#fffdf7', stroke: C.accentSoft, sw: 8 }) +
      g(badge('◎ もともとの「確信犯」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -186 }) +
      faceEarnest(-195, -72, t, 0.80) +
      `<rect x="-92" y="-122" width="405" height="98" rx="24" fill="#eef9f4" stroke="${C.accentSoft}" stroke-width="4"/>` +
      text(110, -90, '「これが ただしい！」', { size: 30, w: 900, fill: C.accent }) +
      text(110, -48, 'かくしん＝つよく しんじる', { size: 22, w: 700, fill: C.muted }) +
      // 緑＆ゴールドのハート矢印
      arrow(0, -14, 0, 112, { color: C.accent, width: 14, head: 28, progress: rightArrP }) +
      g(`<g transform="scale(${hPulse.toFixed(3)})">${heartSvg(0, 0, 0.58, C.gold, '#fff')}</g>` +
        sparkleStar(-36, -18, 10, C.gold) + sparkleStar(36, 16, 9, C.accent),
        { x: 0, y: 42, o: prog(t, cue(2) + 0.9, 0.4) }) +
      g(badge('つよい しんねん！', { fill: C.goldSoft, color: C.ochre, size: 24, pad: 18 }), { x: 182, y: 46, o: prog(t, cue(2) + 1.0, 0.4) }) +
      // 結果ボックス
      `<rect x="-305" y="132" width="610" height="72" rx="20" fill="${C.accentSoft}"/>` +
      text(0, 168, 'しんじて やっちゃう！（ルールに はんしても）', { size: 26, w: 900, fill: C.accent });
    out += pop(rightCard, t, cue(2), 1400, 432);

    // 左下のまとめチップ（N15で出現）
    const p0 = '「', p1 = '確信', p2 = '」＝「これが ただしい！」と つよく しんじる こと';
    const w0 = tw(p0, 26, 700, 0.04), w1 = tw(p1, 30, 900, 0.04), w2 = tw(p2, 26, 700, 0.04);
    const sx = -(w0 + w1 + w2) / 2;
    out += pop(
      card(820, 98, { fill: '#fffdf5', stroke: C.gold, sw: 5, rx: 24 }) +
      text(sx + w0 / 2, 10, p0, { size: 26, w: 700, fill: C.accent }) +
      rubyText(sx + w0 + w1 / 2, 10, p1, 'かくしん', { size: 30, rubySize: 16, fill: C.accent }) +
      text(sx + w0 + w1 + w2 / 2, 10, p2, { size: 26, w: 700, fill: C.ink }),
      t, cue(4), 565, 756
    );

    // うさぎのみみが登場してリアクション！
    out += kidShow('S', t, 1815, 845, { s: 0.48, start: cue(3) - 0.1, n: 0, bubble: false });
    out += talkBubble('S', 1320, 756, 1765, 702, 38);
    return out;
  },
});

// ---------- 5. はかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも へえ！）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 142);

    // 左：和紙風カード（もともとは法律の言葉）
    const leftCard = card(775, 500, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('もとは ほうりつの ことば！', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -194 }) +
      rubyText(-185, -62, '確信', 'かくしん', { size: 64, rubySize: 24, fill: C.accent }) +
      text(-62, -62, '＝', { size: 52, w: 900, fill: C.muted }) +
      text(152, -62, 'つよく しんじる', { size: 46, w: 900, fill: C.ink }) +
      `<rect x="-340" y="2" width="680" height="126" rx="22" fill="#fffaf0" stroke="${C.ochreSoft}" stroke-width="4"/>` +
      text(0, 42, '「これが ただしい！」と つよく しんじて', { size: 30, w: 900, fill: C.ink }) +
      text(0, 92, 'おこなう こと（しんねん・どうとく など）', { size: 25, w: 700, fill: C.muted }) +
      text(-98, 188, '「わざと やる」は ほんとうは', { size: 28, w: 700, fill: C.muted }) +
      rubyText(195, 188, '「故意」', 'こい', { size: 38, rubySize: 18, fill: C.redUi });
    out += pop(leftCard, t, cue(0), 495, 462);

    // 右：文化庁の調査＆いまの辞書カード
    const pplP = prog(t, cue(2), 1.4);
    let peopleRow = '';
    for (let i = 0; i < 10; i++) {
      const px = -297 + i * 66;
      const isOrig = i === 9;
      const col = isOrig ? C.accent : C.redUi;
      const sc = back(clamp(pplP * 10 - i));
      peopleRow += g(
        `<circle cx="0" cy="-16" r="15" fill="${col}"/>` +
        `<path d="M -18 22 Q -18 2 0 2 Q 18 2 18 22 Z" fill="${col}"/>`,
        { x: px, y: 42, s: Math.max(sc, 0.001), o: clamp(pplP * 10 - i) }
      );
    }
    const rightCard = card(775, 420, { fill: '#fff', stroke: C.blueSoft, sw: 6 }) +
      g(badge('ぶんかちょうの ちょうさでも…', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -156 }) +
      text(0, -80, 'おとなの ほとんどが', { size: 34, w: 900, fill: C.ink }) +
      text(0, -28, '「わざと やる」と おもっている！', { size: 37, w: 900, fill: C.redUi }) +
      peopleRow +
      g(text(-38, 92, '← ぎゃくの いみで つかう ひとが とっても おおい！', { size: 21, w: 700, fill: C.muted }), { o: prog(t, cue(2) + 0.6, 0.4) }) +
      g(
        `<rect x="-350" y="122" width="700" height="64" rx="18" fill="${C.accentSoft}"/>` +
        text(0, 154, 'いまの じしょにも りょうほうの いみが のっているよ！', { size: 25, w: 900, fill: C.accent }),
        { o: prog(t, cue(4), 0.4) }
      );
    out += pop(rightCard, t, cue(1), 1390, 420);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1745, 845, { s: 0.60, start: cue(1) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1245, 742, 1682, 722, 34);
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
      let a = pop(
        card(1340, 205) +
        `<circle cx="-565" cy="0" r="52" fill="${C.accent}"/>` +
        text(-565, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        heartArrowIcon(-412, 0, t, 0.72) +
        text(-302, -24, 'じぶんでは「これが ただしい！」と', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-302, 34, 'しんじて やる ひと', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 355
      );
      const ring = prog(t, 0.7, 0.5);
      // 正解の赤丸は「3」の丸の中心 (960 - 565 = 395, 355) にぴったり重ねる
      a += g(
        `<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 395, y: 355, o: ring, s: Math.max(back(ring), 0.001) }
      );
      a += chipsRow([
        ['「ただしい！」と しんじる', C.accent],
        ['わざと＝ちがう いみ', C.redUi],
        ['おとなも びっくり！', C.gold],
      ], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 152);
      // チャレンジ①：おうちのひとにクイズを出そう！
      const cp0 = '「', cp1 = '確信犯', cp2 = 'って ほんとうは どんな いみ？」';
      const cw0 = tw(cp0, 26, 700, 0.04), cw1 = tw(cp1, 29, 900, 0.04), cw2 = tw(cp2, 25, 700, 0.04);
      const csx = -(cw0 + cw1 + cw2) / 2;
      b += pop(
        card(680, 365, { stroke: C.goldSoft, sw: 6 }) +
        challengeQuizIcon(0, -86, t, 0.90) +
        text(0, 14, '① おうちのひとに クイズを だそう！', { size: 32, w: 900, fill: C.ink }) +
        text(csx + cw0 / 2, 88, cp0, { size: 26, w: 700, fill: C.accent }) +
        rubyText(csx + cw0 + cw1 / 2, 88, cp1, 'かくしんはん', { size: 29, rubySize: 17, fill: C.accent }) +
        text(csx + cw0 + cw1 + cw2 / 2, 88, cp2, { size: 25, w: 700, fill: C.accent }) +
        text(0, 140, 'きっと「へえ！」って びっくりするよ！', { size: 25, w: 700, fill: C.muted }),
        t, cue(2), 555, 412
      );
      // チャレンジ②：みんなのルールとたしかめよう！
      b += pop(
        card(680, 365, { stroke: C.accentSoft, sw: 6 }) +
        challengeRuleIcon(0, -86, t, 0.90) +
        text(0, 14, '② みんなの ルールと たしかめよう！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 82, '「じぶんでは いいと おもった」ことも、', { size: 27, w: 700, fill: C.accent }) +
        text(0, 134, 'みんなで まもる ルールと たしかめてね', { size: 25, w: 700, fill: C.muted }),
        t, cue(4), 1295, 412
      );
      // しばいぬのまめが登場！
      b += kidShow('B', t, 1740, 838, { s: 0.54, start: cue(2) + 0.5, n: 0, bubble: false });
      b += talkBubble('B', 1310, 725, 1685, 705, 38);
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
      t, 0.3, 960, 355
    );
    out += g(badge('かくしんはん', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
