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
const TOPIC = '類は友を呼ぶ';
const EPISODE_NO = 'No.016';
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
// みぢかなことば図鑑 第16話：「類は友を呼ぶ」って、どうしてにたものどうしが集まるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第16話 専用のSVGパーツ ----------

// かわいい笑顔パーツ（図形のおともだち共通）
function cuteFace(cy = 2, { s = 1, happy = false } = {}) {
  const eyeL = happy
    ? `<path d="M -11 ${cy - 4} Q -7 ${cy - 10} -3 ${cy - 4}" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-7.5" cy="${cy - 4}" r="3.4" fill="#4a3529"/><circle cx="-6.3" cy="${cy - 5.2}" r="1.2" fill="#fff"/>`;
  const eyeR = happy
    ? `<path d="M 3 ${cy - 4} Q 7 ${cy - 10} 11 ${cy - 4}" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="7.5" cy="${cy - 4}" r="3.4" fill="#4a3529"/><circle cx="8.7" cy="${cy - 5.2}" r="1.2" fill="#fff"/>`;
  return `<g transform="scale(${s})">
    <ellipse cx="-13" cy="${cy + 2}" rx="4.2" ry="2.6" fill="#f49b90" opacity="0.72"/>
    <ellipse cx="13" cy="${cy + 2}" rx="4.2" ry="2.6" fill="#f49b90" opacity="0.72"/>
    ${eyeL}${eyeR}
    <path d="M -5 ${cy + 4} Q 0 ${cy + 10} 5 ${cy + 4}" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

// テーマ別・笑顔のなかまパーティクル（'music' | 'star' | 'leaf' | 'circle' | 'heart'）
function shapeFriend(type, x, y, { s = 1, t = 0, phase = 0, happy = false } = {}) {
  const bob = Math.sin(t * 3.1 + phase) * 4.5;
  const rot = Math.sin(t * 2.1 + phase * 1.3) * 5;
  let body = '';
  if (type === 'music') {
    // ゴールドの音符なかま（まるい笑顔＋かわいい音符のぼうし）
    body = `
      <path d="M 10 -22 L 10 -46 Q 24 -44 30 -32 Q 20 -34 14 -28" fill="none" stroke="#b57614" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="27" fill="${C.gold}" stroke="#7c5210" stroke-width="3.8"/>
      <circle cx="-8" cy="-12" r="5" fill="#fff6d8" opacity="0.55"/>
      ${cuteFace(2, { s: 0.96, happy })}
    `;
  } else if (type === 'star') {
    // コーラルのおほしさまなかま（おえかきチーム）
    body = `
      <path d="M 0 -33 L 10 -11 L 33 -8 L 16 8 L 21 31 L 0 19 L -21 31 L -16 8 L -33 -8 L -10 -11 Z"
            fill="#e87354" stroke="#8a3822" stroke-width="3.8" stroke-linejoin="round"/>
      ${cuteFace(3, { s: 0.88, happy })}
    `;
  } else if (type === 'leaf') {
    // みどりのはっぱなかま（しぜんチーム）
    body = `
      <path d="M 0 -33 C 22 -24 31 -4 26 14 C 21 27 10 31 0 30 C -10 31 -21 27 -26 14 C -31 -4 -22 -24 0 -33 Z"
            fill="#43a884" stroke="#1e614b" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M 0 30 Q 4 38 11 40" fill="none" stroke="#1e614b" stroke-width="4" stroke-linecap="round"/>
      <path d="M 0 -25 L 0 -14" stroke="#d9eee6" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      ${cuteFace(4, { s: 0.92, happy })}
    `;
  } else if (type === 'heart') {
    // やさしいピンクのハートなかま
    body = `
      <path d="M 0 28 C -30 10 -36 -14 -20 -26 C -10 -33 0 -22 0 -14 C 0 -22 10 -33 20 -26 C 36 -14 30 10 0 28 Z"
            fill="#f0857c" stroke="#9b3e36" stroke-width="3.8" stroke-linejoin="round"/>
      ${cuteFace(1, { s: 0.88, happy })}
    `;
  } else {
    // そらいろのまるなかま
    body = `
      <circle cx="0" cy="0" r="27" fill="#6ab5dc" stroke="#2c698c" stroke-width="3.8"/>
      <circle cx="-9" cy="-11" r="5" fill="#fff" opacity="0.55"/>
      ${cuteFace(2, { s: 0.96, happy })}
    `;
  }
  return `<g transform="translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">${body}</g>`;
}

// クイズ1番アイコン：おなじ なまえの ふだ（名札）
function iconNameTags(cx, cy, s = 1) {
  const tag = (tx, ty, rot, label, col, soft) => `<g transform="translate(${tx} ${ty}) rotate(${rot})">
    <path d="M -22 -42 Q 0 -64 22 -42" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
    <rect x="-56" y="-42" width="112" height="74" rx="16" fill="${soft}" stroke="${col}" stroke-width="5"/>
    <circle cx="0" cy="-26" r="6" fill="#fff" stroke="${col}" stroke-width="3"/>
    ${text(0, 6, label, { size: 28, w: 900, fill: C.ink })}
  </g>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${tag(-54, 6, -8, 'あおい', C.blueUi, C.blueSoft)}
    ${tag(56, 12, 8, 'あお', C.gold, C.goldSoft)}
  </g>`;
}

// クイズ2番＆正解アイコン：すきな ことで あつまる 3つのチーム
function iconClusterMini(cx, cy, t, s = 1) {
  const b = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="-62" cy="-20" r="44" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4.5"/>
    <circle cx="62" cy="-20" r="44" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4.5"/>
    <circle cx="0" cy="40" r="44" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4.5"/>
    ${shapeFriend('music', -76, -24 + b, { s: 0.50, t, phase: 0, happy: true })}
    ${shapeFriend('music', -46, -12 - b, { s: 0.46, t, phase: 1.5, happy: true })}
    ${shapeFriend('star', 48, -24 - b, { s: 0.48, t, phase: 0.7, happy: true })}
    ${shapeFriend('star', 78, -12 + b, { s: 0.46, t, phase: 2.1, happy: true })}
    ${shapeFriend('leaf', -14, 38 + b, { s: 0.48, t, phase: 1.1, happy: true })}
    ${shapeFriend('leaf', 16, 46 - b, { s: 0.46, t, phase: 2.6, happy: true })}
  </g>`;
}

// クイズ3番アイコン：おおきな こえで よぶ メガホン
function iconMegaphone(cx, cy, t, s = 1) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 6);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <g transform="translate(-26 4) rotate(-14)">
      <rect x="-46" y="14" width="22" height="36" rx="9" fill="#8b5a2b" stroke="#4a3529" stroke-width="4"/>
      <path d="M -56 -12 L 26 -42 L 26 42 L -56 12 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="26" cy="0" rx="12" ry="42" fill="${C.gold}" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-66" y="-15" width="18" height="30" rx="8" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
    </g>
    <g opacity="${pulse.toFixed(2)}">
      <path d="M 38 -26 Q 56 -8 46 14" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 58 -42 Q 86 -12 70 28" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 80 -52 Q 114 -14 94 40" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    </g>
  </g>`;
}

// むかしの中国の本（和綴じ・巻物風）アイコン
function iconAncientBook(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-56" y="-72" width="112" height="144" rx="14" fill="#d8b574" stroke="#6e4b1c" stroke-width="5"/>
    <rect x="-56" y="-72" width="22" height="144" rx="6" fill="#9a7438" stroke="#6e4b1c" stroke-width="4"/>
    <line x1="-34" y1="-44" x2="-56" y2="-44" stroke="#fdf6e4" stroke-width="4"/>
    <line x1="-34" y1="0" x2="-56" y2="0" stroke="#fdf6e4" stroke-width="4"/>
    <line x1="-34" y1="44" x2="-56" y2="44" stroke="#fdf6e4" stroke-width="4"/>
    <rect x="-12" y="-50" width="46" height="96" rx="8" fill="#fffaf0" stroke="#9a7438" stroke-width="3.5"/>
    ${text(11, -18, '易', { size: 32, w: 900, fill: C.ink })}
    ${text(11, 22, '経', { size: 32, w: 900, fill: C.ink })}
  </g>`;
}

// おそろいの青い小鳥（羽ばたきアニメ付き）
function blueBirdSvg(x, y, t, { s = 1, phase = 0 } = {}) {
  const flap = Math.sin(t * 9.5 + phase) * 18;
  const bob = Math.sin(t * 3.4 + phase) * 5;
  return `<g transform="translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${s})">
    <!-- しっぽ -->
    <path d="M -26 2 L -46 -8 L -42 10 Z" fill="#3a86b2" stroke="#235470" stroke-width="3" stroke-linejoin="round"/>
    <!-- うしろ羽 -->
    <g transform="translate(-4 -8) rotate(${(-24 - flap).toFixed(1)})">
      <ellipse cx="0" cy="-14" rx="10" ry="20" fill="#7ec4e8" stroke="#235470" stroke-width="3"/>
    </g>
    <!-- からだ -->
    <ellipse cx="0" cy="4" rx="28" ry="20" fill="#4f9dc7" stroke="#235470" stroke-width="3.5"/>
    <ellipse cx="6" cy="11" rx="16" ry="10" fill="#dceef7"/>
    <!-- まえ羽 -->
    <g transform="translate(-2 2) rotate(${(16 + flap).toFixed(1)})">
      <ellipse cx="-2" cy="-10" rx="11" ry="18" fill="#6ab5dc" stroke="#235470" stroke-width="3"/>
    </g>
    <!-- くちばし -->
    <path d="M 26 -2 L 40 3 L 26 9 Z" fill="${C.gold}" stroke="#7c5210" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- 目・ほっぺ -->
    <circle cx="14" cy="-3" r="3.6" fill="#1e1d19"/><circle cx="15.2" cy="-4.2" r="1.2" fill="#fff"/>
    <ellipse cx="10" cy="4" rx="4" ry="2.4" fill="#f49b90" opacity="0.8"/>
  </g>`;
}

// クラスター図解の15人のデータ（おんがく5・おえかき5・しぜん5）
const TEAMS = [
  { id: 'music', name: 'おんがくチーム', cx: 345, cy: 360, fill: C.goldSoft, stroke: C.gold, badgeBg: C.gold, badgeTxt: C.ink },
  { id: 'star',  name: 'おえかきチーム', cx: 865, cy: 360, fill: C.redSoft,  stroke: C.redUi, badgeBg: C.redUi, badgeTxt: '#fff' },
  { id: 'leaf',  name: 'しぜんチーム',   cx: 605, cy: 625, fill: C.accentSoft, stroke: C.accent, badgeBg: C.accent, badgeTxt: '#fff' },
];

// 15人の初期バラバラ座標（ひろば全体 x:155..1055, y:245..760 にしっかり混ざるよう配置）
const PARTICLES = [
  // music (team 0)
  { team: 0, slot: 0, sx: 815, sy: 675, bow: -55, phase: 0.2 },
  { team: 0, slot: 1, sx: 530, sy: 315, bow: 45,  phase: 1.4 },
  { team: 0, slot: 2, sx: 955, sy: 430, bow: -70, phase: 2.7 },
  { team: 0, slot: 3, sx: 215, sy: 645, bow: 50,  phase: 3.9 },
  { team: 0, slot: 4, sx: 680, sy: 510, bow: -40, phase: 5.1 },
  // star (team 1)
  { team: 1, slot: 0, sx: 255, sy: 295, bow: -65, phase: 0.8 },
  { team: 1, slot: 1, sx: 465, sy: 690, bow: 60,  phase: 2.0 },
  { team: 1, slot: 2, sx: 630, sy: 265, bow: -45, phase: 3.2 },
  { team: 1, slot: 3, sx: 365, sy: 495, bow: 55,  phase: 4.5 },
  { team: 1, slot: 4, sx: 965, sy: 650, bow: -50, phase: 5.6 },
  // leaf (team 2)
  { team: 2, slot: 0, sx: 185, sy: 425, bow: -55, phase: 0.5 },
  { team: 2, slot: 1, sx: 785, sy: 275, bow: 65,  phase: 1.8 },
  { team: 2, slot: 2, sx: 410, sy: 270, bow: -50, phase: 3.0 },
  { team: 2, slot: 3, sx: 1015, sy: 285, bow: 60, phase: 4.2 },
  { team: 2, slot: 4, sx: 935, sy: 545, bow: -45, phase: 5.3 },
];

// 各チームの五角形スロット座標
function teamTarget(teamIdx, slot) {
  const tm = TEAMS[teamIdx];
  const ang = (-90 + slot * 72) * Math.PI / 180;
  const r = 74;
  return { x: tm.cx + Math.cos(ang) * r, y: tm.cy + Math.sin(ang) * r };
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // 大きなことわざカード
    out += pop(card(1340, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -130 }) +
      rubyText(0, 14, '「類は友を呼ぶ」', 'るいはともをよぶ', { size: 96, rubySize: 34, fill: C.accent }) +
      text(0, 120, 'どうして にたもの どうしが しぜんに あつまるの？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);

    // まわりで仲よくぷかぷか寄ってくる笑顔の図形のおともだち（丸・星・ハート・音符・はっぱ）
    const pull = eio(prog(t, cue(1), 1.8));
    const friends = [
      ['star',   lerp(135, 195, pull),  lerp(245, 295, pull), 1.12, 0.2],
      ['heart',  lerp(155, 210, pull),  lerp(510, 455, pull), 1.08, 1.5],
      ['music',  lerp(1785, 1720, pull), lerp(255, 305, pull), 1.12, 0.9],
      ['circle', lerp(1765, 1705, pull), lerp(520, 465, pull), 1.06, 2.3],
      ['leaf',   lerp(1750, 1690, pull), lerp(675, 625, pull), 1.04, 3.1],
    ];
    friends.forEach(([tp, fx, fy, sc, ph], i) => {
      out += pop(shapeFriend(tp, 0, 0, { s: sc, t, phase: ph, happy: pull > 0.6 }), t, cue(0) + 0.25 + i * 0.12, fx, fy);
    });
    // じしゃくみたいに引きあう点線ハートアクセント
    if (pull > 0.2) {
      const ao = clamp((pull - 0.2) * 1.4);
      out += `<path d="M 205 345 Q 240 375 212 408" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="9 9" stroke-linecap="round" opacity="${ao.toFixed(2)}"/>`;
      out += `<path d="M 1712 355 Q 1675 385 1702 418" fill="none" stroke="${C.accent}" stroke-width="5" stroke-dasharray="9 9" stroke-linecap="round" opacity="${ao.toFixed(2)}"/>`;
    }

    // うさぎのみみ（S）が登場して「じしゃく みたい？」
    out += kidShow('S', t, 375, 838, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 750, 678, 442, 672, 44);
    // はてな吹き出し
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1525, 225);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「類は友を呼ぶ」って どんな いみ？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 152);
    const cur = curLine();
    const cards = [
      ['1', ['なまえが にている', 'ひと しか', 'ともだちに なれない'], iconNameTags(0, -76, 1.05)],
      ['2', ['すきな ことや せいかくが', 'にている ひと どうしは', 'しぜんに あつまりやすい'], iconClusterMini(0, -78, t, 0.96)],
      ['3', ['おおきな こえで よぶと', 'みんな ぞろぞろ', 'あつまって くる'], iconMegaphone(0, -76, t, 1.02)],
    ];
    cards.forEach(([num, lines, ic], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 468;
      const fsize = i === 1 ? 31 : 33;
      const inner = card(530, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-206" cy="-158" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-206, -156, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 62, lines[0], { size: fsize, w: 900, fill: C.ink }) +
        text(0, 110, lines[1], { size: fsize, w: 900, fill: C.ink }) +
        text(0, 158, lines[2], { size: fsize, w: 900, fill: i === 1 && active ? C.accent : C.ink });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 742, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 788, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. なかま あつまり クラスター図解！ ----------
SCENES.push({
  id: 'sim_cluster',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // 左：ひろばステージ（x:85..1125, y:148..824）
    out += `<rect x="85" y="148" width="1040" height="676" rx="32" fill="#f7f5e8" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="parkclip"><rect x="89" y="152" width="1032" height="668" rx="28"/></clipPath><g clip-path="url(#parkclip)">`;
    // やさしい公園の丘・芝生アクセント
    out += `<ellipse cx="260" cy="790" rx="340" ry="120" fill="#e6f0de" opacity="0.75"/>`;
    out += `<ellipse cx="910" cy="795" rx="320" ry="115" fill="#e9f2df" opacity="0.75"/>`;
    out += `<ellipse cx="605" cy="210" rx="460" ry="90" fill="#fffdf3" opacity="0.65"/>`;
    // ステージ上部ラベル
    out += g(badge('みんなで あそぶ ひろば', { fill: '#fff', color: C.muted, size: 24, pad: 22 }), { x: 605, y: 188, o: prog(t, cue(0), 0.5) });

    // 3つのチームが光って浮かび上がる（cue(2) の途中から）
    const haloK = eo(prog(t, cue(2) + 0.85, 1.3));
    if (haloK > 0.01) {
      TEAMS.forEach((tm, idx) => {
        const pulse = 1 + Math.sin(t * 2.8 + idx * 1.4) * 0.025;
        const r = 138 * haloK * pulse;
        out += `<circle cx="${tm.cx}" cy="${tm.cy}" r="${(r + 14).toFixed(1)}" fill="${tm.fill}" opacity="${(haloK * 0.45).toFixed(2)}" filter="url(#soft)"/>`;
        out += `<circle cx="${tm.cx}" cy="${tm.cy}" r="${r.toFixed(1)}" fill="${tm.fill}" stroke="${tm.stroke}" stroke-width="5.5" stroke-dasharray="16 10" opacity="${(haloK * 0.92).toFixed(2)}"/>`;
      });
    }

    // 15人の笑顔パーティクル：バラバラ → やさしい磁石のように3つのチームへすーっと集合！
    const gatherBase = cue(2) + 0.25;
    PARTICLES.forEach((p, idx) => {
      const popK = back(prog(t, cue(0) + 0.15 + idx * 0.055, 0.5));
      if (popK <= 0.01) return;
      const stag = (idx % 5) * 0.14 + p.team * 0.16;
      const gProg = eio(prog(t, gatherBase + stag, 2.05));
      const tgt = teamTarget(p.team, p.slot);
      // 二次ベジェ曲線でふわっと弧を描いて集合
      const mx = (p.sx + tgt.x) / 2;
      const my = (p.sy + tgt.y) / 2 + p.bow;
      const u = gProg;
      const bx = (1 - u) * (1 - u) * p.sx + 2 * (1 - u) * u * mx + u * u * tgt.x;
      const by = (1 - u) * (1 - u) * p.sy + 2 * (1 - u) * u * my + u * u * tgt.y;
      // バラバラ期はゆったりお散歩ゆらぎ
      const wanderX = Math.sin(t * 1.4 + p.phase) * 14 * (1 - gProg);
      const wanderY = Math.cos(t * 1.2 + p.phase * 1.3) * 10 * (1 - gProg);
      const px = bx + wanderX, py = by + wanderY;

      // 移動中にやさしい引きあう光のライン
      if (gProg > 0.04 && gProg < 0.92) {
        const lo = Math.sin(gProg * Math.PI) * 0.55;
        const tm = TEAMS[p.team];
        out += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${tm.cx}" y2="${tm.cy}" stroke="${tm.stroke}" stroke-width="3.5" stroke-dasharray="8 8" opacity="${lo.toFixed(2)}"/>`;
      }

      // cue(1) の読み上げ中にチーム別ほのかなハイライト
      let hiScale = 1;
      if (t >= cue(1) && t < cue(2)) {
        const sub = (t - cue(1)) / Math.max(0.5, cueE(1) - cue(1));
        if ((p.team === 0 && sub < 0.36) || (p.team === 1 && sub >= 0.30 && sub < 0.68) || (p.team === 2 && sub >= 0.62)) {
          hiScale = 1.14;
        }
      }

      out += shapeFriend(TEAMS[p.team].id, px, py, {
        s: 0.86 * Math.max(popK, 0.001) * hiScale,
        t,
        phase: p.phase,
        happy: gProg > 0.85,
      });
    });

    // 集合完了時のきらきらエフェクト
    const spK = prog(t, cue(2) + 2.55, 0.9);
    if (spK > 0 && spK < 1) {
      TEAMS.forEach((tm, ti) => {
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + ti * 0.4;
          const r = 135 + 48 * eo(spK);
          out += `<circle cx="${(tm.cx + Math.cos(a) * r).toFixed(1)}" cy="${(tm.cy + Math.sin(a) * r).toFixed(1)}" r="${(7 * (1 - spK)).toFixed(1)}" fill="${tm.stroke}"/>`;
        }
      });
    }

    // チーム名バッジ（3つがまとまったタイミングでぽんっ！）
    TEAMS.forEach((tm, ti) => {
      out += pop(badge(tm.name, { fill: tm.badgeBg, color: tm.badgeTxt, size: 24, pad: 18 }),
        t, cue(2) + 2.25 + ti * 0.16, tm.cx, tm.cy + 162);
    });
    out += `</g>`;

    // 右パネル（x:1165..1855, center 1510）
    out += pop(badge('なかま あつまり クラスター図解！', { fill: C.accent, size: 30, pad: 24 }), t, 0.2, 1510, 192);
    const meaningO = prog(t, cue(5), 0.5);
    const gatheredO = prog(t, cue(2) + 2.1, 0.5);
    let rCard = card(660, 340, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -112, 'バラバラだった のに…', { size: 32, w: 700, fill: C.muted });
    rCard += g(
      text(0, -40, 'すきな ことが おなじ なかまが', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 12, 'しぜんに あつまった！', { size: 42, w: 900, fill: C.redUi }),
      { o: gatheredO }
    );
    rCard += g(
      `<rect x="-300" y="64" width="600" height="72" rx="22" fill="${C.accentSoft}"/>` +
      text(0, 102, '「類（るい）」＝ おなじ なかま の こと', { size: 28, w: 900, fill: C.accent }),
      { o: meaningO }
    );
    out += pop(rCard, t, cue(0) + 0.3, 1510, 412);

    // しばいぬのまめ（B）登場！「ほんとだ 3つに あつまった！」
    out += kidShow('B', t, 1730, 835, { s: 0.55, start: cue(2) + 1.4, n: 0, bubble: false });
    out += talkBubble('B', 1405, 690, 1678, 686, 32);
    return out;
  },
});

// ---------- 4. おとなも「へえ！」ことばのひみつ（ふくろうのはかせ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（おとなも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 148);

    // 左カード：中国の古い本『易経（えききょう）』
    const leftCard = card(810, 435, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ちゅうごくの むかしの ほん', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -162 }) +
      iconAncientBook(-265, -20, 0.96) +
      rubyText(70, -48, '『易経』', 'えききょう', { size: 62, rubySize: 24, fill: C.accent }) +
      text(70, 22, 'のことば が もとに なっているよ！', { size: 30, w: 900, fill: C.ink }) +
      `<rect x="-355" y="88" width="710" height="78" rx="22" fill="#fff" stroke="${C.ochreSoft}" stroke-width="4"/>` +
      text(0, 129, '「おなじ ような ものが しぜんに あつまる」', { size: 28, w: 900, fill: C.ochre });
    out += pop(leftCard, t, cue(1) - 0.15, 515, 422);

    // 右カード：英語にもそっくりなことわざ！＋3羽のおそろいの青い鳥
    const fly = eo(prog(t, cue(3), 2.4));
    const bx = lerp(-240, 0, fly);
    const rightCard = card(830, 435, { fill: '#fff', stroke: C.blueSoft, sw: 8 }) +
      g(badge('えいごにも そっくりな ことわざ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -162 }) +
      // 空色の帯の中で3羽のおそろいの青い鳥がいっしょに飛ぶ！
      `<rect x="-365" y="-114" width="730" height="122" rx="24" fill="#edf7fc"/>` +
      `<g opacity="${clamp(prog(t, cue(3), 0.4)).toFixed(2)}">` +
      blueBirdSvg(bx - 125, -48, t, { s: 0.96, phase: 0.0 }) +
      blueBirdSvg(bx + 10, -68, t, { s: 1.04, phase: 1.1 }) +
      blueBirdSvg(bx + 145, -44, t, { s: 0.96, phase: 2.2 }) +
      `</g>` +
      text(0, 54, '"Birds of a feather flock together"', { size: 35, w: 900, fill: C.blueUi, ls: 0.01 }) +
      text(0, 114, '（おなじ はねの とりは いっしょに とぶよ！）', { size: 30, w: 900, fill: C.ink }) +
      text(0, 164, 'せかい どこでも おなじ ことに きづいていたんだね', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(3) - 0.15, 1395, 422);

    // ふくろうのはかせ（K）登場！「にこにこ していると いい なかまが あつまるんじゃ」
    out += kidShow('K', t, 1715, 842, { s: 0.62, start: cue(3) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1135, 742, 1642, 730, 34);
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
      let a = pop(card(1420, 210) +
        `<circle cx="-595" cy="0" r="52" fill="${C.accent}"/>` +
        text(-595, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconClusterMini(-445, 0, t, 0.68) +
        text(-342, -24, 'すきな ことや せいかくが にている ひと どうしは', { size: 38, w: 900, anchor: 'start', fill: C.ink }) +
        text(-342, 34, 'しぜんに あつまりやすい！', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -124, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 365, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['すきな ことで つながる', C.redUi],
        ['じぶんが やさしく いると…', C.blueUi],
        ['やさしい ともだちが あつまる！', C.accent],
      ], t, 960, 615, { size: 35, gap: 28, start: 1.4, step: 0.65 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(2) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(2), 960, 148);
      b += g(text(0, 0, 'すてきな おともだちを よぶために、おうちや えんで ためしてみよう！', { size: 33, w: 700, fill: C.muted }),
        { x: 960, y: 226, o: prog(t, cue(2) + 0.35, 0.4) });

      // チャレンジ1アイコン：ハート＆おしゃべり吹き出し
      const heartSpeechIc = `<g transform="translate(0 -76)">
        <rect x="-118" y="-36" width="112" height="62" rx="30" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4.5"/>
        <path d="M -86 24 L -102 44 L -64 25 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-78" cy="-5" r="7" fill="${C.gold}"/><circle cx="-54" cy="-5" r="7" fill="${C.gold}"/>
        <rect x="6" y="-26" width="112" height="62" rx="30" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4.5"/>
        <path d="M 86 34 L 102 54 L 64 35 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="50" cy="5" r="7" fill="${C.blueUi}"/><circle cx="74" cy="5" r="7" fill="${C.blueUi}"/>
        <path d="M 0 12 C -26 -4 -30 -24 -16 -34 C -8 -39 0 -30 0 -22 C 0 -30 8 -39 16 -34 C 30 -24 26 -4 0 12 Z"
              fill="#f0786c" stroke="#9b3e36" stroke-width="4" stroke-linejoin="round"/>
      </g>`;
      b += pop(card(680, 345, { stroke: C.goldSoft, sw: 7 }) + heartSpeechIc +
        text(0, 26, '① おともだちと おはなししよう', { size: 35, w: 900, fill: C.ink }) +
        text(0, 80, '「すきな あそび・すきな いろ」を はなしてみよう', { size: 26, w: 900, fill: C.redUi }) +
        text(0, 126, 'おなじ「すき！」が みつかるかも', { size: 25, w: 700, fill: C.muted }),
        t, cue(3), 545, 455);

      // チャレンジ2アイコン：にこにこひろば＆ごあいさつ
      const playgroundIc = `<g transform="translate(0 -76)">
        <ellipse cx="0" cy="36" rx="124" ry="20" fill="${C.accentSoft}"/>
        <!-- かわいいすべり台 -->
        <line x1="-84" y1="-22" x2="-84" y2="32" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
        <line x1="-62" y1="-22" x2="-62" y2="32" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
        <line x1="-84" y1="-4" x2="-62" y2="-4" stroke="${C.ochre}" stroke-width="5"/>
        <line x1="-84" y1="14" x2="-62" y2="14" stroke="${C.ochre}" stroke-width="5"/>
        <path d="M -62 -22 Q -20 -16 14 32" fill="none" stroke="${C.gold}" stroke-width="11" stroke-linecap="round"/>
        <!-- いっしょにあそぶ笑顔のなかま -->
        ${shapeFriend('star', 52, 4, { s: 0.72, t, phase: 0.4, happy: true })}
        ${shapeFriend('leaf', 96, 8, { s: 0.70, t, phase: 1.8, happy: true })}
        <circle cx="-106" cy="-34" r="13" fill="${C.gold}" opacity="0.85"/>
      </g>`;
      b += pop(card(680, 345, { stroke: C.accentSoft, sw: 7 }) + playgroundIc +
        text(0, 26, '② じぶんから こえを かけよう！', { size: 35, w: 900, fill: C.ink }) +
        text(0, 80, '「ありがとう」「いっしょに あそぼう」', { size: 28, w: 900, fill: C.accent }) +
        text(0, 126, 'にこにこ していると やさしい なかまが あつまるよ', { size: 24, w: 700, fill: C.muted }),
        t, cue(4), 1315, 455);

      // うさぎのみみ（S）登場！「いっしょに あそぼう！」
      b += kidShow('S', t, 1725, 838, { s: 0.54, start: cue(4) + 0.4, n: 0, bubble: false });
      b += talkBubble('S', 1350, 712, 1665, 692, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ るいはともをよぶ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
