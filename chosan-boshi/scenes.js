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
const TOPIC = '朝三暮四';
const EPISODE_NO = 'No.005';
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
// みぢかなことば図鑑 第5話：「朝三暮四」でサルが喜んだのはなぜ？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第5話 専用のSVGパーツ ----------

// かわいいドングリ（中心基準）
function acornSvg(cx, cy, { s = 1, rot = 0, col = '#c8803c', capCol = '#7a4b25' } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <!-- へた（茎） -->
    <path d="M 0 -22 Q 4 -34 10 -33" fill="none" stroke="#5a361a" stroke-width="4.5" stroke-linecap="round"/>
    <!-- 実の本体 -->
    <path d="M -18 -4 C -20 14 -8 24 0 28 C 8 24 20 14 18 -4 Z" fill="${col}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- つやハイライト -->
    <ellipse cx="-7" cy="7" rx="3.8" ry="7.5" fill="#f7dec0" opacity="0.65" transform="rotate(-12 -7 7)"/>
    <!-- ぼうし（殻斗） -->
    <path d="M -22 -4 C -22 -18 -12 -24 0 -24 C 12 -24 22 -18 22 -4 Q 0 2 -22 -4 Z" fill="${capCol}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- ぼうしのあみ目 -->
    <path d="M -12 -18 L -6 -6 M 0 -22 L 0 -5 M 12 -18 L 6 -6" stroke="#5a361a" stroke-width="2" opacity="0.65"/>
  </g>`;
}

// ほっこりおやつクッキー（チャレンジ場面用）
function cookieSvg(cx, cy, { s = 1, col = '#e5a44b' } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="18" fill="${col}" stroke="#7a4b25" stroke-width="3.5"/>
    <circle cx="-6" cy="-5" r="2.8" fill="#5c3519"/>
    <circle cx="6" cy="-3" r="2.6" fill="#5c3519"/>
    <circle cx="-2" cy="6" r="2.8" fill="#5c3519"/>
    <circle cx="7" cy="7" r="2.2" fill="#5c3519"/>
  </g>`;
}

// かわいいサル（中心=おなか辺り、mood: 'normal' | 'angry' | 'stuffed' | 'cheer'）
function monkeySvg(cx, cy, t, { s = 1, mood = 'normal', seed = 0 } = {}) {
  const fur = '#a86438', furDark = '#874c27', face = '#fae0c4', earIn = '#f3b7a6', line = '#4a3529';
  const isAngry = mood === 'angry';
  const isStuffed = mood === 'stuffed';
  const isCheer = mood === 'cheer';
  const bob = isCheer ? -Math.abs(Math.sin(t * 7.5 + seed)) * 14 : Math.sin(t * 2.6 + seed) * 2.5;
  const shakeX = isAngry ? Math.sin(t * 24 + seed) * 3.5 : 0;
  const tailAng = Math.sin(t * 3.8 + seed) * (isCheer ? 16 : 9);

  // 腕の角度
  const armL = isCheer ? 148 : isAngry ? 56 : isStuffed ? 38 : 24;
  const armR = isCheer ? -148 : isAngry ? -56 : isStuffed ? -38 : -24;

  // 目・眉・口
  let expr = '';
  if (isAngry) {
    expr += `
      <ellipse cx="-18" cy="-32" rx="6.5" ry="7.5" fill="${line}"/>
      <ellipse cx="18" cy="-32" rx="6.5" ry="7.5" fill="${line}"/>
      <circle cx="-16" cy="-34.5" r="2.2" fill="#fff"/>
      <circle cx="20" cy="-34.5" r="2.2" fill="#fff"/>
      <path d="M -28 -44 L -10 -38 M 28 -44 L 10 -38" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- ぷんぷんふくれたほっぺ -->
      <ellipse cx="-30" cy="-16" rx="14" ry="11" fill="#f28b7d" opacity="0.85"/>
      <ellipse cx="30" cy="-16" rx="14" ry="11" fill="#f28b7d" opacity="0.85"/>
      <path d="M -11 -12 Q 0 -20 11 -12" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>
      <!-- ぷんぷんマーク -->
      <g transform="translate(46 -78) scale(${0.95 + Math.sin(t * 10 + seed) * 0.1})">
        <path d="M -10 -4 Q -3 -3 -4 -10 M 10 -4 Q 3 -3 4 -10 M -10 4 Q -3 3 -4 10 M 10 4 Q 3 3 4 10" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
      </g>`;
  } else if (isStuffed) {
    expr += `
      <path d="M -25 -32 Q -18 -40 -11 -32 M 11 -32 Q 18 -40 25 -32" fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- ぱんぱんにふくれたほっぺ -->
      <ellipse cx="-34" cy="-12" rx="22" ry="18" fill="${face}" stroke="${line}" stroke-width="4"/>
      <ellipse cx="34" cy="-12" rx="22" ry="18" fill="${face}" stroke="${line}" stroke-width="4"/>
      <ellipse cx="-36" cy="-10" rx="12" ry="9" fill="#f49f92" opacity="0.72"/>
      <ellipse cx="36" cy="-10" rx="12" ry="9" fill="#f49f92" opacity="0.72"/>
      <path d="M -10 -12 Q 0 -6 10 -12" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>
      <!-- くわえたドングリ -->
      ${acornSvg(18, -3, { s: 0.56, rot: 26 })}`;
  } else if (isCheer) {
    expr += `
      <path d="M -26 -30 Q -18 -42 -10 -30 M 10 -30 Q 18 -42 26 -30" fill="none" stroke="${line}" stroke-width="4.8" stroke-linecap="round"/>
      <ellipse cx="-30" cy="-18" rx="11" ry="7.5" fill="#f49f92" opacity="0.75"/>
      <ellipse cx="30" cy="-18" rx="11" ry="7.5" fill="#f49f92" opacity="0.75"/>
      <path d="M -16 -16 Q 0 6 16 -16 Z" fill="#b94a40" stroke="${line}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M -8 -8 Q 0 -13 8 -8" fill="#f29b91"/>
      <!-- きらきら -->
      <path d="M -62 -76 L -58 -66 L -48 -62 L -58 -58 L -62 -48 L -66 -58 L -76 -62 L -66 -66 Z" fill="${C.gold}"/>
      <path d="M 62 -78 L 65 -70 L 73 -67 L 65 -64 L 62 -56 L 59 -64 L 51 -67 L 59 -70 Z" fill="${C.gold}"/>`;
  } else {
    expr += `
      <ellipse cx="-18" cy="-32" rx="6.5" ry="7.8" fill="${line}"/>
      <ellipse cx="18" cy="-32" rx="6.5" ry="7.8" fill="${line}"/>
      <circle cx="-15.5" cy="-35" r="2.4" fill="#fff"/>
      <circle cx="20.5" cy="-35" r="2.4" fill="#fff"/>
      <ellipse cx="-30" cy="-18" rx="10" ry="7" fill="#f49f92" opacity="0.65"/>
      <ellipse cx="30" cy="-18" rx="10" ry="7" fill="#f49f92" opacity="0.65"/>
      <path d="M -12 -16 Q 0 -6 12 -16" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>`;
  }

  return `<g transform="translate(${(cx + shakeX).toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- くるんとしたしっぽ -->
    <g transform="translate(26 36) rotate(${tailAng.toFixed(1)})">
      <path d="M 0 0 C 32 4 48 -24 34 -42 C 24 -52 10 -40 20 -30" fill="none" stroke="${furDark}" stroke-width="10" stroke-linecap="round"/>
    </g>
    <!-- 足 -->
    <ellipse cx="-20" cy="64" rx="16" ry="11" fill="${face}" stroke="${line}" stroke-width="4"/>
    <ellipse cx="20" cy="64" rx="16" ry="11" fill="${face}" stroke="${line}" stroke-width="4"/>
    <!-- 腕（左・右） -->
    <g transform="translate(-32 16) rotate(${armL})">
      <rect x="-10" y="-4" width="20" height="48" rx="10" fill="${fur}" stroke="${line}" stroke-width="4"/>
      <circle cx="0" cy="44" r="10" fill="${face}" stroke="${line}" stroke-width="3.5"/>
    </g>
    <g transform="translate(32 16) rotate(${armR})">
      <rect x="-10" y="-4" width="20" height="48" rx="10" fill="${fur}" stroke="${line}" stroke-width="4"/>
      <circle cx="0" cy="44" r="10" fill="${face}" stroke="${line}" stroke-width="3.5"/>
    </g>
    <!-- からだ -->
    <ellipse cx="0" cy="34" rx="34" ry="36" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <ellipse cx="0" cy="38" rx="22" ry="24" fill="${face}"/>
    <!-- みみ -->
    <circle cx="-50" cy="-30" r="18" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <circle cx="-50" cy="-30" r="10" fill="${earIn}"/>
    <circle cx="50" cy="-30" r="18" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <circle cx="50" cy="-30" r="10" fill="${earIn}"/>
    <!-- あたま -->
    <ellipse cx="0" cy="-32" rx="48" ry="44" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <!-- あたまのちょこんと毛 -->
    <path d="M -6 -74 Q 0 -90 8 -74 Q 14 -84 14 -72" fill="none" stroke="${fur}" stroke-width="7" stroke-linecap="round"/>
    <!-- ハート型の顔肌 -->
    <path d="M 0 -54 C -24 -64 -42 -42 -36 -20 C -38 -2 -20 10 0 10 C 20 10 38 -2 36 -20 C 42 -42 24 -64 0 -54 Z" fill="${face}"/>
    <!-- 鼻のてん -->
    <circle cx="-4" cy="-21" r="2.2" fill="${line}"/>
    <circle cx="4" cy="-21" r="2.2" fill="${line}"/>
    ${expr}
  </g>`;
}

// やさしいサル飼いのおじいさん（狙公：足もと基準 y=0）
function grandpaSvg(cx, cy, t, { s = 1, happy = true } = {}) {
  const line = '#4a3529';
  const bob = Math.sin(t * 2.2) * 3;
  return `<g transform="translate(${cx.toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- 足 -->
    <ellipse cx="-24" cy="-12" rx="22" ry="12" fill="#6e4b30" stroke="${line}" stroke-width="4"/>
    <ellipse cx="24" cy="-12" rx="22" ry="12" fill="#6e4b30" stroke="${line}" stroke-width="4"/>
    <!-- 着物（和モダンな藍・青緑＋山吹帯） -->
    <path d="M -52 -162 Q 0 -174 52 -162 L 68 -18 Q 0 -4 -68 -18 Z" fill="#4f8299" stroke="${line}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- えり合わせ -->
    <path d="M -24 -165 L 0 -122 L 24 -165" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -24 -165 L 0 -122 L 24 -165" fill="none" stroke="${line}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- 帯 -->
    <rect x="-58" y="-96" width="116" height="24" rx="8" fill="${C.gold}" stroke="${line}" stroke-width="4"/>
    <!-- さし出す腕とドングリのかご -->
    <path d="M 44 -144 Q 84 -128 106 -112" fill="none" stroke="#4f8299" stroke-width="28" stroke-linecap="round"/>
    <path d="M 44 -144 Q 84 -128 106 -112" fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="114" cy="-108" r="14" fill="#f7d5b5" stroke="${line}" stroke-width="4"/>
    <!-- ドングリのかご -->
    <g transform="translate(132 -100)">
      <path d="M -38 -12 L 38 -12 L 28 24 Q 0 32 -28 24 Z" fill="#c79558" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-34" y1="0" x2="34" y2="0" stroke="#8a5e2d" stroke-width="3"/>
      ${acornSvg(-16, -22, { s: 0.65, rot: -15 })}
      ${acornSvg(4, -26, { s: 0.68, rot: 8 })}
      ${acornSvg(20, -20, { s: 0.62, rot: 22 })}
    </g>
    <!-- あたま -->
    <g transform="translate(0 -224)">
      <!-- まげ（おだんご） -->
      <circle cx="0" cy="-64" r="18" fill="#ece8df" stroke="${line}" stroke-width="4"/>
      <rect x="-14" y="-54" width="28" height="9" rx="4" fill="${C.accent}" stroke="${line}" stroke-width="3"/>
      <!-- みみ -->
      <circle cx="-54" cy="4" r="14" fill="#f7d5b5" stroke="${line}" stroke-width="4"/>
      <circle cx="54" cy="4" r="14" fill="#f7d5b5" stroke="${line}" stroke-width="4"/>
      <!-- かお -->
      <ellipse cx="0" cy="0" rx="54" ry="52" fill="#f7d5b5" stroke="${line}" stroke-width="4.5"/>
      <!-- 白髪サイド -->
      <path d="M -52 -12 C -54 -44 -26 -54 0 -54 C 26 -54 54 -44 52 -12 C 36 -28 -36 -28 -52 -12 Z" fill="#ece8df" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
      <!-- やさしい白眉 -->
      <path d="M -32 -16 Q -20 -24 -10 -16 M 10 -16 Q 20 -24 32 -16" fill="none" stroke="#ece8df" stroke-width="7" stroke-linecap="round"/>
      <path d="M -32 -16 Q -20 -24 -10 -16 M 10 -16 Q 20 -24 32 -16" fill="none" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>
      <!-- にっこり目 -->
      <path d="M -30 0 Q -20 -10 -10 0 M 10 0 Q 20 -10 30 0" fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- ほっぺ -->
      <ellipse cx="-34" cy="14" rx="11" ry="7" fill="#f4a298" opacity="0.65"/>
      <ellipse cx="34" cy="14" rx="11" ry="7" fill="#f4a298" opacity="0.65"/>
      <!-- ふわふわ白ひげ -->
      <path d="M -38 22 C -34 62 -14 78 0 82 C 14 78 34 62 38 22 Q 0 32 -38 22 Z" fill="#f7f5f0" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
      <!-- やさしい口 -->
      ${happy
        ? `<path d="M -12 24 Q 0 36 12 24" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>`
        : `<ellipse cx="0" cy="28" rx="7" ry="6" fill="#9c423a"/>`}
    </g>
  </g>`;
}

// ドングリのお皿プレート（story場面用）
function acornPlate(cx, cy, count, { label = '', badgeCol = C.ochre, badgeText = '#fff', s = 1, glow = false } = {}) {
  const positions = count === 3
    ? [[-46, 2], [0, -10], [46, 2]]
    : [[-60, 4], [-20, -10], [20, -10], [60, 4]];
  const acorns = positions.map(([ax, ay], i) =>
    acornSvg(ax, ay, { s: 0.92, rot: (i - (count - 1) / 2) * 8 })
  ).join('');
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${glow ? `<ellipse cx="0" cy="12" rx="138" ry="86" fill="${C.gold}" opacity="0.22" filter="url(#soft)"/>` : ''}
    <!-- 木のお皿 -->
    <ellipse cx="0" cy="36" rx="112" ry="30" fill="#d9b480" stroke="#7a4b25" stroke-width="5"/>
    <ellipse cx="0" cy="31" rx="92" ry="20" fill="#f0d7b0"/>
    ${acorns}
    <!-- 上のラベルバッジ -->
    ${g(badge(label, { fill: badgeCol, color: badgeText, size: 32, pad: 24 }), { x: 0, y: -76 })}
  </g>`;
}

// おやつのお皿ペア（きょうのチャレンジ用）
function snackPlatePair(nLeft, nRight, { swapped = false } = {}) {
  const drawOne = (ox, n, col, tag) => {
    const pts = n === 3
      ? [[-34, -4], [0, -18], [34, -4]]
      : [[-42, -2], [-14, -18], [14, -18], [42, -2]];
    const items = pts.map(([px, py]) => cookieSvg(px, py, { s: 0.76, col })).join('');
    return `<g transform="translate(${ox} -76)">
      <ellipse cx="0" cy="14" rx="72" ry="20" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <ellipse cx="0" cy="11" rx="56" ry="13" fill="#f6efe0"/>
      ${items}
      ${text(0, 56, tag, { size: 26, w: 900, fill: C.ink })}
    </g>`;
  };
  return drawOne(-126, nLeft, '#e5a44b', `${nLeft}こ`) +
    text(0, -68, swapped ? '⇄' : '＋', { size: 42, w: 900, fill: swapped ? C.accent : C.ochre }) +
    drawOne(126, nRight, '#e89643', `${nRight}こ`);
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1380, 336, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの こじせいご', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -124 }) +
      rubyText(0, 14, '「朝三暮四」', 'ちょうさんぼし', { size: 96, rubySize: 34, fill: C.accent }) +
      text(0, 114, 'むずかしい じ だけど、サルと ドングリの おはなし！', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 338);

    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 360, 830, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 655, 425, 675, 44);

    // 右側にかわいいサルとコロコロドングリ
    const roll = Math.sin(t * 2.5) * 14;
    out += pop(
      monkeySvg(0, 0, t, { s: 1.48, mood: 'normal' }) +
      acornSvg(-145, 76, { s: 1.25, rot: -18 + roll }) +
      acornSvg(-88, 92, { s: 1.15, rot: 20 - roll }),
      t, cue(1) + 0.15, 1490, 675);
    return out;
  },
});

// ---------- 2. おはなし（おじいさんとサルたち） ----------
SCENES.push({
  id: 'story',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // やさしい絵本の舞台背景
    out += `<rect x="90" y="148" width="1740" height="674" rx="34" fill="#fdf7ea" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="storyclip"><rect x="94" y="152" width="1732" height="666" rx="30"/></clipPath><g clip-path="url(#storyclip)">`;
    // 森の丘と空
    out += `<ellipse cx="420" cy="835" rx="680" ry="180" fill="#ddebd1"/>`;
    out += `<ellipse cx="1450" cy="845" rx="700" ry="190" fill="#cfe4be"/>`;
    out += cloud(340, 235, 0.72, '#fff', 0.85) + cloud(1560, 225, 0.78, '#fff', 0.85);
    out += tree(185, 735, 0.95, '#68a46c') + tree(1745, 740, 0.95, '#599660');

    // 左：やさしいおじいさん
    out += pop(grandpaSvg(0, 0, t, { s: 1.16, happy: true }), t, cue(0), 340, 785);

    // 右：3匹のサルたち（cue(2)でぷんぷん怒り、cue(3)で「？」に変わる）
    const isAngry = t >= cue(2) && t < cue(3) + 1.2;
    const mood = isAngry ? 'angry' : 'normal';
    const monkeys = [
      [1355, 675, 1.02, 0],
      [1505, 695, 1.08, 1.4],
      [1655, 675, 1.00, 2.7],
    ];
    monkeys.forEach(([mx, my, ms, sd], i) => {
      out += pop(monkeySvg(0, 0, t, { s: ms, mood, seed: sd }), t, cue(0) + 0.12 * i, mx, my);
    });

    // 中央のドングリお皿：最初は「あさ 3こ・ゆうがた 4こ」→ cue(3)で「あさ 4こ・ゆうがた 3こ」へチェンジ！
    const swapped = t >= cue(3) + 0.9;
    if (!swapped) {
      out += pop(acornPlate(0, 0, 3, { label: 'あさ 3こ', badgeCol: C.ochre, badgeText: '#fff' }), t, cue(1) + 0.1, 745, 455);
      out += pop(acornPlate(0, 0, 4, { label: 'ゆうがた 4こ', badgeCol: C.accent, badgeText: '#fff' }), t, cue(1) + 1.35, 1065, 455);
    } else {
      out += pop(acornPlate(0, 0, 4, { label: 'あさ 4こ！', badgeCol: C.ochre, badgeText: '#fff', glow: true }), t, cue(3) + 0.9, 745, 455);
      out += pop(acornPlate(0, 0, 3, { label: 'ゆうがた 3こ', badgeCol: C.accent, badgeText: '#fff' }), t, cue(3) + 1.4, 1065, 455);
    }

    // サルたちの「ぷんぷん！すくないよ〜！」吹き出し（cue(2)中）
    if (t >= cue(2) + 0.25 && t < cue(3) + 0.6) {
      const o = win(t, cue(2) + 0.25, cue(3) + 0.6, 0.3);
      out += g(
        bubble(470, 108, 'ぷんぷん！「すくないよ〜！」', { size: 32, tail: 'right', fill: '#fff4f0', color: C.redUi }),
        { x: 1495, y: 475, o, s: Math.max(back(prog(t, cue(2) + 0.25, 0.4)), 0.001) }
      );
    }

    // おじいさんの「じゃあ あさ4こ、ゆうがた3こ にしよう！」吹き出し（cue(3)）
    if (t >= cue(3) + 0.4) {
      out += pop(
        bubble(680, 108, '「じゃあ あさ4こ、ゆうがた3こ にしよう！」', { size: 30, tail: 'left', fill: '#fff', color: C.ink }),
        t, cue(3) + 0.4, 675, 255
      );
    }

    out += `</g>`;
    return out;
  },
});

// ---------- 3. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：あさ4こ・ゆうがた3こ に かえたら？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 158);
    // 問題を読んでいるあいだ（選択肢が出るまで）：あさ4こ・ゆうがた3このお皿と「？」のサル
    const introO = win(t, 0.5, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(acornPlate(0, 0, 4, { label: 'あさ 4こ', badgeCol: C.ochre, badgeText: '#fff', s: 1.3 }), { x: 600, y: 500, o: introO });
      out += g(acornPlate(0, 0, 3, { label: 'ゆうがた 3こ', badgeCol: C.accent, badgeText: '#fff', s: 1.3 }), { x: 960, y: 500, o: introO });
      out += g(monkeySvg(0, 0, t, { s: 1.45, mood: 'normal', seed: 4 }) +
        text(100, -112, '？', { size: 120, w: 900, fill: C.redUi }), { x: 1360, y: 500, o: introO });
    }
    const cur = curLine();
    const cards = [
      ['1', '「かわってないよ！」と', 'ぷんぷん おこった', C.redUi, monkeySvg(0, -30, t, { s: 0.92, mood: 'angry', seed: 0 })],
      ['2', 'ぜんぶ いっきに', 'たべてしまった', C.ochre, monkeySvg(0, -30, t, { s: 0.92, mood: 'stuffed', seed: 1 })],
      ['3', '「ふえたー！」と', 'おおよろこび した', C.accent, monkeySvg(0, -30, t, { s: 0.92, mood: 'cheer', seed: 2 })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 472;
      const inner = card(500, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, l1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 150, l2, { size: 36, w: 900, fill: col });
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

// ---------- 4. 積み上げ棒グラフ＆ドングリ図解 ----------
SCENES.push({
  id: 'graph',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ドングリの かずを ならべて くらべてみよう！', { fill: C.accent, size: 36, pad: 32 }), t, 0.15, 960, 148);

    // 棒グラフカード（左〜中央：x 90..1260, y 205..820）
    out += `<rect x="90" y="205" width="1170" height="615" rx="32" fill="#fff" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;

    const baseY = 720, unitH = 56, barW = 206;
    const xL = 425, xR = 895;

    // 1〜7のめもり線（6歳が指で数えられるように）
    for (let n = 1; n <= 7; n++) {
      const yy = baseY - n * unitH;
      out += `<line x1="168" y1="${yy}" x2="1210" y2="${yy}" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 8"/>`;
      out += text(144, yy + 2, String(n), { size: 26, w: 700, fill: C.muted });
    }
    // 地面の基準線
    out += `<line x1="168" y1="${baseY}" x2="1210" y2="${baseY}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;

    // 1つずつドングリが積み上がる棒グラフヘルパー
    const drawStackBar = (cx, nAm, nPm, tStart, durTotal, labelSide) => {
      const step = durTotal / 7.0;
      const totalBuilt = clamp((t - tStart) / durTotal) * 7;
      const amBuilt = Math.min(nAm, totalBuilt);
      const pmBuilt = Math.max(0, Math.min(nPm, totalBuilt - nAm));
      let s = '';
      // あさ（山吹ゴールド）のバー
      if (amBuilt > 0.01) {
        const h = amBuilt * unitH;
        s += `<rect x="${cx - barW / 2}" y="${(baseY - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>`;
      }
      // ゆうがた（松葉グリーン）のバー
      if (pmBuilt > 0.01) {
        const h = pmBuilt * unitH;
        const yBottom = baseY - nAm * unitH;
        s += `<rect x="${cx - barW / 2}" y="${(yBottom - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="14" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>`;
      }
      // 7個のドングリが1個ずつポンポン出現
      for (let k = 0; k < 7; k++) {
        const st = tStart + k * step;
        const p = prog(t, st, 0.32);
        if (p <= 0) continue;
        const ay = baseY - (k + 0.5) * unitH;
        const sc = Math.max(back(p), 0.001) * 0.72;
        s += `<g transform="translate(${cx - 32} ${ay.toFixed(1)}) scale(${sc.toFixed(3)})">${acornSvg(0, 0, { s: 1 })}</g>`;
        s += text(cx + 38, ay + 2, `${k + 1}`, { size: 28, w: 900, fill: k < nAm ? C.ochre : C.accent });
      }
      // 内訳サイドラベル（あさ・ゆうがた）
      const lx = labelSide === 'left' ? cx - barW / 2 - 22 : cx + barW / 2 + 22;
      const anc = labelSide === 'left' ? 'end' : 'start';
      if (amBuilt >= nAm - 0.1) {
        const amMid = baseY - (nAm * unitH) / 2;
        s += g(
          text(lx, amMid - 14, 'あさ', { size: 26, w: 900, fill: C.ochre, anchor: anc }) +
          text(lx, amMid + 18, `${nAm}こ`, { size: 34, w: 900, fill: C.ochre, anchor: anc }),
          { o: prog(t, tStart + (nAm - 0.5) * step, 0.35) }
        );
      }
      if (pmBuilt >= nPm - 0.1) {
        const pmMid = baseY - nAm * unitH - (nPm * unitH) / 2;
        s += g(
          text(lx, pmMid - 14, 'ゆうがた', { size: 26, w: 900, fill: C.accent, anchor: anc }) +
          text(lx, pmMid + 18, `${nPm}こ`, { size: 34, w: 900, fill: C.accent, anchor: anc }),
          { o: prog(t, tStart + 6.3 * step, 0.35) }
        );
      }
      // 下の式ラベル
      s += text(cx, 766, `あさ ${nAm} ＋ ゆうがた ${nPm}`, { size: 30, w: 900, fill: C.ink });
      // 上の合計バッジ（7個そろうとポン！）
      if (t >= tStart + durTotal - 0.15) {
        s += pop(badge('ぜんぶで 7こ', { fill: C.ink, color: '#fff', size: 28, pad: 22 }), t, tStart + durTotal - 0.15, cx, 266);
      }
      return s;
    };

    const dur1 = Math.max(2.4, cueE(1) - cue(1) - 1.2);
    const dur2 = Math.max(2.0, cueE(2) - cue(2) - 0.9);
    out += drawStackBar(xL, 3, 4, cue(1) + 0.45, dur1, 'left');
    out += drawStackBar(xR, 4, 3, cue(2) + 0.35, dur2, 'right');

    // 上端の横一直線の点線（cue(3)でスッと引かれて「おなじ 7こ！」証明！）
    const topY = baseY - 7 * unitH; // 328
    const lineP = eo(prog(t, cue(3) + 0.15, 0.9));
    if (lineP > 0.01) {
      const lx1 = 230, lx2 = lerp(230, 1100, lineP);
      out += `<line x1="${lx1}" y1="${topY}" x2="${lx2.toFixed(1)}" y2="${topY}" stroke="${C.redUi}" stroke-width="9" stroke-dasharray="20 12" stroke-linecap="round"/>`;
      out += pop(badge('おなじ 7こ！', { fill: C.redUi, color: '#fff', size: 34, pad: 24 }), t, cue(3) + 0.55, (xL + xR) / 2, topY);
    }

    // 右上：あさが1こふえて大喜びのサルミニカード
    const monkeyCard = card(520, 260, { fill: '#fffdf5', stroke: C.goldSoft, sw: 6 }) +
      monkeySvg(-120, 12, t, { s: 1.05, mood: 'cheer', seed: 3 }) +
      text(95, -56, 'あさが 3→4 に', { size: 30, w: 900, fill: C.ochre }) +
      text(95, -8, 'ふえたー！', { size: 42, w: 900, fill: C.redUi }) +
      text(95, 52, 'と おおよろこび！', { size: 30, w: 700, fill: C.ink });
    out += pop(monkeyCard, t, cue(3) + 1.0, 1585, 340);

    // 右下：うさぎのみみ登場＆ツッコミ！
    out += kidShow('S', t, 1745, 835, { s: 0.54, start: cue(3) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 1470, 645, 1695, 660, 35);
    return out;
  },
});

// ---------- 5. 漢字分解＆はかせのまめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（ちゅうごくの むかしの ほん）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 148);

    // ルビと漢字がゆったり離れて見えるヘルパー
    const rubyWide = (x, y, base, ruby, { size = 46, rubySize = 22, fill = C.ink, rubyFill = C.muted } = {}) =>
      text(x, y, base, { size, w: 900, fill, ls: 0.04 }) +
      text(x, y - size * 0.90, ruby, { size: rubySize, w: 700, fill: rubyFill, ls: 0.08 });

    // 左：漢字分解＋いみのカード
    const kanjiCard = card(840, 565, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('かんじを わけて みてみよう！', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -222 }) +
      // 朝三ボックス
      g(
        `<rect x="-175" y="-122" width="350" height="244" rx="24" fill="#fff" stroke="${C.gold}" stroke-width="5"/>` +
        rubyText(0, -10, '朝三', 'ちょうさん', { size: 78, rubySize: 26, fill: C.ochre }) +
        g(badge('あさ に 3こ', { fill: C.goldSoft, color: C.ink, size: 28, pad: 20 }), { x: 0, y: 76 }),
        { x: -202, y: -40, o: prog(t, cue(2), 0.4) }
      ) +
      g(text(0, -40, '＋', { size: 52, w: 900, fill: C.muted }), { o: prog(t, cue(2) + 0.4, 0.3) }) +
      // 暮四ボックス
      g(
        `<rect x="-175" y="-122" width="350" height="244" rx="24" fill="#fff" stroke="${C.accent}" stroke-width="5"/>` +
        rubyText(0, -10, '暮四', 'ぼし', { size: 78, rubySize: 26, fill: C.accent }) +
        g(badge('くれ＝ゆうがた 4こ', { fill: C.accentSoft, color: C.ink, size: 24, pad: 16 }), { x: 0, y: 76 }),
        { x: 202, y: -40, o: prog(t, cue(2) + 0.9, 0.4) }
      ) +
      // 漢字を分ける前：4文字まるごと「どんな いみ かな？」
      g(
        rubyText(0, -50, '朝三暮四', 'ちょうさんぼし', { size: 112, rubySize: 34, fill: C.ink }) +
        text(0, 90, 'どんな いみ かな？', { size: 40, w: 900, fill: C.muted }),
        { o: win(t, cue(0) + 0.3, cue(2) - 0.05, 0.3) }
      ) +
      // 下：いみまとめ
      g(
        text(0, 152, 'めのまえの ちいさな ちがいに きを とられて、', { size: 29, w: 900, fill: C.ink }) +
        text(0, 208, 'ぜんぶが おなじだと きづかない こと', { size: 34, w: 900, fill: C.redUi }),
        { o: prog(t, cue(4) - 0.1, 0.45) }
      );
    out += pop(kanjiCard, t, cue(0), 530, 502);

    // 右上：親も「へえ！」まめちしきカード（古典『列子』『荘子』と狙公）
    const parentCard = card(770, 390, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」まめちしき', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -144 }) +
      rubyWide(-130, -28, '『列子』', 'れっし', { size: 46, rubySize: 22, fill: C.ink }) +
      text(0, -28, '・', { size: 40, w: 700, fill: C.muted }) +
      rubyWide(130, -28, '『荘子』', 'そうじ', { size: 46, rubySize: 22, fill: C.ink }) +
      g(
        rubyWide(-215, 70, '狙公', 'そこう', { size: 36, rubySize: 19, fill: C.ochre }) +
        text(55, 70, 'という サルかいの おじいさんが', { size: 28, w: 700, fill: C.ink }) +
        text(0, 134, 'トチの み（ドングリの なかま）を わける おはなし', { size: 27, w: 700, fill: C.muted }),
        { o: prog(t, cue(1) - 0.1, 0.45) }
      );
    out += pop(parentCard, t, cue(0) + 0.15, 1415, 408);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1730, 840, { s: 0.60, start: cue(2) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1315, 725, 1665, 722, 38);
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
        `<circle cx="-575" cy="0" r="52" fill="${C.accent}"/>` +
        text(-575, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        monkeySvg(-420, 10, t, { s: 0.70, mood: 'cheer', seed: 5 }) +
        text(-315, 2, '「ふえたー！」と おおよろこび した', { size: 52, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.65, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 385, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['3＋4も 4＋3も 7こ', C.blueUi],
        ['いいかたが ちがうだけ', C.accent],
        ['ぜんぶで いくつ？とかぞえよう', C.gold],
      ], t, 960, 620, { size: 35, gap: 28, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 160);
      // チャレンジカード1：おやつを「3こ と 4こ」に分けてみよう
      b += pop(card(690, 345, { stroke: C.goldSoft, sw: 6 }) +
        snackPlatePair(3, 4, { swapped: false }) +
        text(0, 62, '① おやつを「3こ と 4こ」に わけてみよう', { size: 30, w: 900, fill: C.ink }) +
        text(0, 118, 'あわせて いくつかな？ 7こだよ！', { size: 27, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 565, 428);
      // チャレンジカード2：「4こ と 3こ」にかえても同じか数えよう
      b += pop(card(690, 345, { stroke: C.accentSoft, sw: 6 }) +
        snackPlatePair(4, 3, { swapped: true }) +
        text(0, 62, '② 「4こ と 3こ」に かえても おなじか かぞえよう', { size: 26, w: 900, fill: C.ink }) +
        text(0, 118, 'ぜんぶで いくつ？ とかぞえるのが コツ！', { size: 27, w: 700, fill: C.muted }),
        t, cue(2) + 0.6, 1335, 428);
      // しばいぬのまめが登場！
      b += kidShow('B', t, 1715, 835, { s: 0.55, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1355, 705, 1660, 685, 38);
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
    out += g(badge('ちょうさんぼし', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
