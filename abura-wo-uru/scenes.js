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
const TOPIC = '油を売る';
const EPISODE_NO = 'No.007';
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
// みぢかなことば図鑑 第7話：「油を売る」って、どうしてサボることになったの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第7話 専用のSVGパーツ ----------

// 江戸の木の油桶＋ひしゃく（つかみ・豆知識用）
function oilBarrelAndLadle(cx, cy, t, s = 1) {
  const dropPhase = (t * 0.55) % 1;
  const dropY = 8 + eo(dropPhase) * 38;
  const dropOp = dropPhase < 0.85 ? 1 : (1 - dropPhase) / 0.15;
  const wobble = Math.sin(t * 2.6) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 木の油桶 -->
    <ellipse cx="0" cy="64" rx="68" ry="16" fill="#d9c8a9" opacity="0.65"/>
    <path d="M -56 -22 L -46 60 Q 0 74 46 60 L 56 -22 Z" fill="#c78a42" stroke="#5c3a1e" stroke-width="5" stroke-linejoin="round"/>
    <!-- 木目のたて線 -->
    <line x1="-22" y1="-16" x2="-18" y2="62" stroke="#a66f30" stroke-width="3"/>
    <line x1="22" y1="-16" x2="18" y2="62" stroke="#a66f30" stroke-width="3"/>
    <!-- 竹のたが（2本） -->
    <path d="M -53 4 Q 0 18 53 4" fill="none" stroke="#6e471b" stroke-width="9" stroke-linecap="round"/>
    <path d="M -49 38 Q 0 52 49 38" fill="none" stroke="#6e471b" stroke-width="9" stroke-linecap="round"/>
    <!-- 桶の口と黄金色の油 -->
    <ellipse cx="0" cy="-22" rx="56" ry="16" fill="#8a5a28" stroke="#5c3a1e" stroke-width="5"/>
    <ellipse cx="0" cy="-20" rx="46" ry="11" fill="${C.gold}"/>
    <ellipse cx="-12" cy="-22" rx="18" ry="4" fill="#fff3c4" opacity="0.75"/>
    <!-- 白い木の札「あぶら」 -->
    <rect x="-32" y="10" width="64" height="30" rx="8" fill="#fffaf0" stroke="#6e471b" stroke-width="3"/>
    ${text(0, 26, 'あぶら', { size: 17, w: 900, fill: '#5c3a1e', ls: 0.02 })}
    <!-- ひしゃく（少し傾いてしずくがぽたっ） -->
    <g transform="translate(8 -52) rotate(${(-18 + wobble).toFixed(1)})">
      <line x1="16" y1="-4" x2="88" y2="-30" stroke="#8a5a28" stroke-width="9" stroke-linecap="round"/>
      <path d="M -28 -14 L 18 -14 L 14 14 Q -5 22 -24 14 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="-5" cy="-14" rx="23" ry="6.5" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3.5"/>
    </g>
    <!-- とろ〜り垂れる黄金のしずく -->
    <path d="M -18 -46 Q -21 -34 -18 -24" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
    <g transform="translate(-18 ${(-42 + dropY * 0.45).toFixed(1)})" opacity="${dropOp.toFixed(2)}">
      <path d="M 0 -10 C 6 -2 9 4 0 11 C -9 4 -6 -2 0 -10 Z" fill="${C.gold}" stroke="#b87d14" stroke-width="2"/>
      <circle cx="-2.5" cy="2" r="2.2" fill="#fff8dc"/>
    </g>
  </g>`;
}

// クイズ1番アイコン：桶の横でZzzとお昼寝する人
function iconNap(cx, cy, t, s = 1) {
  const z1 = (t * 0.7) % 1;
  const z2 = (t * 0.7 + 0.5) % 1;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="54" rx="95" ry="15" fill="#e8dfc9"/>
    <!-- 小さな油桶 -->
    <path d="M -78 -10 L -70 48 Q -42 58 -14 48 L -6 -10 Z" fill="#c78a42" stroke="#5c3a1e" stroke-width="4"/>
    <ellipse cx="-42" cy="-10" rx="36" ry="10" fill="${C.gold}" stroke="#5c3a1e" stroke-width="4"/>
    <path d="M -75 12 Q -42 22 -9 12" fill="none" stroke="#6e471b" stroke-width="6"/>
    <!-- 桶にもたれてお昼寝するおじさん -->
    <g transform="translate(26 12)">
      <path d="M -26 36 Q -28 -6 0 -8 Q 32 -6 34 36 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="4" cy="-28" r="24" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4"/>
      <!-- 手ぬぐいはちまき -->
      <path d="M -20 -36 Q 4 -48 28 -36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <path d="M -20 -36 Q 4 -48 28 -36" fill="none" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="6 5"/>
      <!-- すやすや閉じた目と寝顔 -->
      <path d="M -10 -26 Q -5 -20 0 -26" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 8 -26 Q 13 -20 18 -26" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="4" cy="-14" rx="5" ry="4" fill="#d97b66"/>
    </g>
    <!-- ふわふわ浮かぶ Zzz -->
    ${text(66, -34 - z1 * 24, 'Z', { size: 30, w: 900, fill: C.blueUi, extra: `opacity="${(1 - z1 * 0.7).toFixed(2)}"` })}
    ${text(88, -50 - z2 * 22, 'z', { size: 22, w: 900, fill: C.blueUi, extra: `opacity="${(1 - z2 * 0.7).toFixed(2)}"` })}
  </g>`;
}

// クイズ2番＆正解アイコン：とろ〜り垂れるひしゃく＋おしゃべり吹き出し
function iconPourChat(cx, cy, t, s = 1) {
  const ph = (t * 0.65) % 1;
  const dy = ph * 46;
  const bob1 = Math.sin(t * 3.2) * 4;
  const bob2 = Math.cos(t * 3.2) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 受け皿（おわん） -->
    <path d="M -42 26 Q -40 58 0 58 Q 40 58 42 26 Z" fill="#e8d9be" stroke="#5c3a1e" stroke-width="4.5"/>
    <ellipse cx="0" cy="26" rx="42" ry="11" fill="#fffaf0" stroke="#5c3a1e" stroke-width="4"/>
    <ellipse cx="0" cy="28" rx="30" ry="7" fill="${C.gold}"/>
    <!-- とろ〜り糸としずく -->
    <path d="M -2 -26 C -5 -6 4 6 -1 24" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
    <path d="M -1 ${(-18 + dy).toFixed(1)} C 6 ${(-10 + dy).toFixed(1)} 8 ${(-2 + dy).toFixed(1)} -1 ${(6 + dy).toFixed(1)} C -10 ${(-2 + dy).toFixed(1)} -8 ${(-10 + dy).toFixed(1)} -1 ${(-18 + dy).toFixed(1)} Z" fill="${C.gold}" stroke="#b87d14" stroke-width="2" opacity="${(ph < 0.85 ? 1 : (1 - ph) / 0.15).toFixed(2)}"/>
    <!-- 傾いたひしゃく -->
    <g transform="translate(14 -42) rotate(-26)">
      <line x1="16" y1="-2" x2="72" y2="-16" stroke="#8a5a28" stroke-width="8" stroke-linecap="round"/>
      <path d="M -24 -12 L 16 -12 L 12 14 Q -4 20 -20 14 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="-4" cy="-12" rx="20" ry="6" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3"/>
    </g>
    <!-- おしゃべり吹き出し（左右にぷかぷか） -->
    <g transform="translate(-68 ${(-12 + bob1).toFixed(1)})">
      <rect x="-32" y="-20" width="64" height="38" rx="16" fill="#fff" stroke="${C.accent}" stroke-width="4"/>
      <path d="M 10 18 L 22 30 L 24 16 Z" fill="#fff" stroke="${C.accent}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="-12" cy="-1" r="4" fill="${C.accent}"/><circle cx="0" cy="-1" r="4" fill="${C.accent}"/><circle cx="12" cy="-1" r="4" fill="${C.accent}"/>
    </g>
    <g transform="translate(72 ${(4 + bob2).toFixed(1)})">
      <rect x="-30" y="-19" width="60" height="36" rx="16" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>
      <path d="M -10 17 L -22 28 L -22 15 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round"/>
      ${text(0, 0, '♪', { size: 22, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// クイズ3番アイコン：油でつるっと滑るイラスト
function iconSlip(cx, cy, t, s = 1) {
  const tilt = Math.sin(t * 5.5) * 9;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 黄金色の油だまり -->
    <ellipse cx="0" cy="48" rx="88" ry="18" fill="${C.gold}" opacity="0.88"/>
    <ellipse cx="-26" cy="45" rx="28" ry="6" fill="#fff3c4" opacity="0.75"/>
    <!-- 滑って傾く人 -->
    <g transform="translate(4 6) rotate(${(-24 + tilt).toFixed(1)})">
      <line x1="-8" y1="12" x2="-34" y2="38" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <line x1="8" y1="12" x2="36" y2="28" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="42" cy="30" rx="14" ry="7" fill="#c78a42" stroke="#5c3a1e" stroke-width="3"/>
      <path d="M -16 -18 L 16 -18 L 22 16 L -20 16 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-14" y1="-10" x2="-42" y2="-26" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <line x1="14" y1="-10" x2="42" y2="-24" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-34" r="18" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="-6" cy="-36" r="3" fill="${C.ink}"/><circle cx="6" cy="-36" r="3" fill="${C.ink}"/>
      <ellipse cx="0" cy="-26" rx="5" ry="6" fill="${C.ink}"/>
    </g>
    <!-- つるっ！動き線 -->
    <path d="M -78 24 Q -62 34 -46 30" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M 52 -18 Q 74 -8 70 12" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// 実験用：ひしゃく＋おわんの注ぎアニメーション（mode: 'water' | 'oil'）
function pourLabSvg(cx, cy, t, mode, pourProg) {
  const isWater = mode === 'water';
  const p = clamp(pourProg);
  const liqCol = isWater ? C.blueUi : C.gold;
  const liqLight = isWater ? '#9ed5ef' : '#fff3c4';
  const liqDark = isWater ? '#2c76a3' : '#b87d14';
  const tilt = p > 0 ? lerp(0, isWater ? -38 : -44, eo(clamp(p * (isWater ? 3.5 : 5)))) : 0;
  const fillLevel = isWater ? eo(p) : Math.pow(p, 0.85) * 0.78;
  const bowlLiquidY = lerp(112, 62, fillLevel);
  const bowlRx = lerp(24, 72, Math.sqrt(Math.max(0.02, fillLevel)));

  // 回転後のひしゃく注ぎ口（ローカル (-38, -20)）の正確な座標を計算
  const rad = tilt * Math.PI / 180;
  const ladleOx = 26, ladleOy = -44;
  const lipX = ladleOx + (-38 * Math.cos(rad) - (-20) * Math.sin(rad));
  const lipY = ladleOy + (-38 * Math.sin(rad) + (-20) * Math.cos(rad));

  let stream = '';
  if (isWater) {
    // 水：シャッ！と一気に太くてきれいな流れ＋水しぶき
    if (p > 0.04 && p < 0.96) {
      const sw = 18 * Math.sin(clamp((p - 0.04) / 0.92) * Math.PI);
      stream += `<path d="M ${lipX.toFixed(1)} ${lipY.toFixed(1)} Q ${(lipX - 6).toFixed(1)} 16 ${(lipX + 6).toFixed(1)} 78" fill="none" stroke="${liqCol}" stroke-width="${Math.max(6, sw).toFixed(1)}" stroke-linecap="round"/>`;
      stream += `<path d="M ${(lipX + 2).toFixed(1)} ${(lipY + 4).toFixed(1)} Q ${(lipX - 2).toFixed(1)} 18 ${(lipX + 8).toFixed(1)} 72" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
      // はじける水しぶき
      const sp = (t * 9) % 1;
      stream += `<circle cx="${(lipX - 22 - sp * 18).toFixed(1)}" cy="${(62 - Math.sin(sp * Math.PI) * 26).toFixed(1)}" r="6" fill="${liqLight}"/>`;
      stream += `<circle cx="${(lipX + 30 + sp * 20).toFixed(1)}" cy="${(64 - Math.sin(sp * Math.PI) * 24).toFixed(1)}" r="5" fill="${liqLight}"/>`;
      stream += text(96, 10, 'シャッ！', { size: 38, w: 900, fill: C.blueUi });
    }
  } else {
    // 昔の油：とろ〜り糸を引いて、ぽたっ…ぽたっ…とゆっくり落ちる（5滴サイクル）
    if (p > 0.02) {
      const cycle = (p * 5.0) % 1;
      const stretchLen = lerp(22, 62, eo(clamp(cycle * 1.4)));
      const neckW = lerp(13, 5, clamp(cycle * 1.3));
      // 伸びる粘りの糸
      stream += `<path d="M ${lipX.toFixed(1)} ${lipY.toFixed(1)} C ${(lipX - 2).toFixed(1)} ${(lipY + stretchLen * 0.45).toFixed(1)} ${(lipX + 3).toFixed(1)} ${(lipY + stretchLen * 0.75).toFixed(1)} ${(lipX + 1).toFixed(1)} ${(lipY + stretchLen).toFixed(1)}" fill="none" stroke="${liqCol}" stroke-width="${neckW.toFixed(1)}" stroke-linecap="round"/>`;
      stream += `<path d="M ${(lipX + 2).toFixed(1)} ${(lipY + 4).toFixed(1)} L ${(lipX + 2).toFixed(1)} ${(lipY + stretchLen * 0.75).toFixed(1)}" fill="none" stroke="${liqLight}" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>`;
      // 離れて落ちるしずく
      if (cycle < 0.55) {
        const bR = lerp(8, 14, cycle / 0.55);
        stream += `<ellipse cx="${(lipX + 1).toFixed(1)}" cy="${(lipY + stretchLen).toFixed(1)}" rx="${(bR * 0.78).toFixed(1)}" ry="${(bR * 1.15).toFixed(1)}" fill="${liqCol}" stroke="${liqDark}" stroke-width="2"/>`;
        stream += `<circle cx="${(lipX - 2).toFixed(1)}" cy="${(lipY + stretchLen - 3).toFixed(1)}" r="3" fill="#fff8dc"/>`;
      } else {
        const fallU = (cycle - 0.55) / 0.45;
        const dropY = lerp(lipY + stretchLen, bowlLiquidY - 4, fallU * fallU);
        const dx = lipX + 1;
        stream += `<path d="M ${dx.toFixed(1)} ${(dropY - 14).toFixed(1)} C ${(dx + 9).toFixed(1)} ${(dropY - 3).toFixed(1)} ${(dx + 11).toFixed(1)} ${(dropY + 7).toFixed(1)} ${dx.toFixed(1)} ${(dropY + 14).toFixed(1)} C ${(dx - 11).toFixed(1)} ${(dropY + 7).toFixed(1)} ${(dx - 9).toFixed(1)} ${(dropY - 3).toFixed(1)} ${dx.toFixed(1)} ${(dropY - 14).toFixed(1)} Z" fill="${liqCol}" stroke="${liqDark}" stroke-width="2"/>`;
        stream += `<circle cx="${(dx - 3).toFixed(1)}" cy="${(dropY + 2).toFixed(1)}" r="3.2" fill="#fff8dc"/>`;
      }
      // 擬音語ラベル
      const wordIdx = Math.floor(p * 5) % 3;
      const word = wordIdx === 0 ? 'とろ〜り…' : 'ぽたっ…';
      stream += text(106, 10 + Math.sin(t * 3) * 5, word, { size: 34, w: 900, fill: C.ochre });
    }
  }

  return `<g transform="translate(${cx} ${cy})">
    <!-- おわん（受け器） -->
    <ellipse cx="0" cy="128" rx="74" ry="14" fill="#e6dcc8" opacity="0.7"/>
    <path d="M -84 54 Q -78 126 0 126 Q 78 126 84 54 Z" fill="#efe4cf" stroke="#5c3a1e" stroke-width="5.5" stroke-linejoin="round"/>
    <ellipse cx="0" cy="54" rx="84" ry="20" fill="#fffaf0" stroke="#5c3a1e" stroke-width="5"/>
    <!-- おわんの中の液体（水位が上がる） -->
    <clipPath id="bowlclip_${mode}"><path d="M -78 56 Q -72 120 0 120 Q 72 120 78 56 Z"/></clipPath>
    <g clip-path="url(#bowlclip_${mode})">
      ${fillLevel > 0.02 ? `
        <rect x="-82" y="${bowlLiquidY.toFixed(1)}" width="164" height="75" fill="${liqCol}" opacity="0.92"/>
        <ellipse cx="0" cy="${bowlLiquidY.toFixed(1)}" rx="${bowlRx.toFixed(1)}" ry="14" fill="${liqLight}" opacity="0.75"/>
      ` : ''}
    </g>
    <!-- 液体ストリーム -->
    ${stream}
    <!-- ひしゃく（柄の長さを抑えて上部バッジと干渉しないようにする） -->
    <g transform="translate(${ladleOx} ${ladleOy}) rotate(${tilt.toFixed(1)})">
      <line x1="26" y1="-6" x2="108" y2="-20" stroke="#8a5a28" stroke-width="11" stroke-linecap="round"/>
      <path d="M -40 -20 L 28 -20 L 22 20 Q -6 29 -34 20 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="-6" cy="-20" rx="34" ry="9.5" fill="${p < 0.92 || !isWater ? liqCol : '#f6efe0'}" stroke="#5c3a1e" stroke-width="4"/>
    </g>
  </g>`;
}

// 江戸の油売りさん（右向き）
function edoMerchantSvg(x, y, t, s = 1) {
  const nod = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 着物ボディ -->
    <path d="M -44 84 L -34 -6 Q 0 -20 34 -6 L 46 84 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- 帯と前掛け -->
    <rect x="-36" y="24" width="72" height="16" rx="4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -26 40 L 26 40 L 32 84 L -32 84 Z" fill="#27476e" stroke="${C.ink}" stroke-width="3"/>
    <!-- 差し出す腕 -->
    <path d="M 24 4 L 82 -10" fill="none" stroke="${C.accent}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="86" cy="-10" r="10" fill="#f6d6bd" stroke="${C.ink}" stroke-width="3"/>
    <!-- 頭（にこにこおしゃべり） -->
    <g transform="translate(0 -46) rotate(${nod.toFixed(1)})">
      <circle cx="0" cy="0" r="34" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- まげ＋手ぬぐい -->
      <path d="M -34 -12 Q 0 -32 34 -12" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <path d="M -34 -12 Q 0 -32 34 -12" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="7 6"/>
      <ellipse cx="-26" cy="-26" rx="10" ry="7" fill="${C.ink}"/>
      <!-- 笑顔 -->
      <path d="M -8 -2 Q -2 -9 4 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 10 -2 Q 16 -9 22 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 2 10 Q 10 20 18 10" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-12" cy="8" r="5" fill="#f2a699" opacity="0.65"/>
    </g>
  </g>`;
}

// 江戸のお客さん（左向き）
function edoCustomerSvg(x, y, t, s = 1) {
  const nod = Math.sin(t * 3.5 + 1.4) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 着物ボディ -->
    <path d="M -42 84 L -32 -6 Q 0 -20 32 -6 L 44 84 Z" fill="#d97254" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- 帯 -->
    <rect x="-34" y="20" width="68" height="20" rx="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>
    <!-- 腕 -->
    <path d="M -22 4 L -68 12" fill="none" stroke="#d97254" stroke-width="17" stroke-linecap="round"/>
    <circle cx="-72" cy="12" r="10" fill="#f6d6bd" stroke="${C.ink}" stroke-width="3"/>
    <!-- 頭（にこにこ） -->
    <g transform="translate(0 -46) rotate(${nod.toFixed(1)})">
      <ellipse cx="0" cy="-16" rx="37" ry="26" fill="${C.ink}"/>
      <circle cx="24" cy="-28" r="13" fill="${C.ink}"/>
      <circle cx="24" cy="-28" r="4.5" fill="${C.redUi}"/>
      <circle cx="0" cy="2" r="32" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M -20 -2 Q -14 -9 -8 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -2 -2 Q 4 -9 10 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -16 10 Q -8 20 0 10" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="12" cy="8" r="5" fill="#f2a699" opacity="0.65"/>
    </g>
  </g>`;
}

// ぐるぐる回る時計アイコン
function spinClockSvg(cx, cy, t, r = 46) {
  const minAng = (t * 165) % 360;
  const hrAng = (t * 24) % 360;
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = i * 30;
    ticks += `<line x1="0" y1="${-(r - 7)}" x2="0" y2="${-(r - 13)}" stroke="${C.ochre}" stroke-width="${i % 3 === 0 ? 4 : 2.5}" stroke-linecap="round" transform="rotate(${a})"/>`;
  }
  return `<g transform="translate(${cx} ${cy})">
    <circle r="${r + 12}" fill="${C.gold}" opacity="0.16"/>
    <circle r="${r}" fill="#fffaf0" stroke="${C.ochre}" stroke-width="6"/>
    ${ticks}
    <line x1="0" y1="0" x2="0" y2="${-(r * 0.48)}" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" transform="rotate(${hrAng.toFixed(1)})"/>
    <line x1="0" y1="0" x2="0" y2="${-(r * 0.72)}" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round" transform="rotate(${minAng.toFixed(1)})"/>
    <circle r="5" fill="${C.ink}"/>
  </g>`;
}

// チャレンジ用①：スプーン2本（みず・はちみつをのせた図）
function spoonPairIcon(cx, cy, t) {
  const bob = Math.sin(t * 3) * 3;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 左スプーン（みず） -->
    <g transform="translate(-115 ${bob.toFixed(1)})">
      <line x1="-108" y1="6" x2="-34" y2="6" stroke="#9aa3ab" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="6" cy="8" rx="44" ry="20" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      <ellipse cx="6" cy="4" rx="30" ry="12" fill="${C.blueUi}"/>
      <ellipse cx="-4" cy="1" rx="10" ry="4" fill="#fff" opacity="0.7"/>
      ${text(6, -34, 'みず', { size: 26, w: 900, fill: C.blueUi })}
    </g>
    <!-- 右スプーン（はちみつ） -->
    <g transform="translate(115 ${(-bob).toFixed(1)})">
      <line x1="34" y1="6" x2="108" y2="6" stroke="#9aa3ab" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="-6" cy="8" rx="44" ry="20" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      <ellipse cx="-6" cy="4" rx="30" ry="12" fill="${C.gold}"/>
      <ellipse cx="-14" cy="1" rx="10" ry="4" fill="#fff3c4" opacity="0.85"/>
      ${text(-6, -34, 'はちみつ', { size: 26, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// チャレンジ用②：傾けたスプーン2本の落ち方くらべ
function spoonTiltCompareIcon(cx, cy, t) {
  const wPh = (t * 2.4) % 1;
  const hPh = (t * 0.55) % 1;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 左：水スプーン（シャッ！とすぐ落ちる） -->
    <g transform="translate(-115 -14)">
      <g transform="rotate(34)">
        <line x1="-88" y1="0" x2="-28" y2="0" stroke="#9aa3ab" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="4" cy="0" rx="36" ry="15" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      </g>
      <path d="M 32 16 L 32 56" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 8"/>
      <circle cx="32" cy="${(22 + wPh * 44).toFixed(1)}" r="7" fill="${C.blueUi}"/>
      ${text(-24, 52, 'シャッ！', { size: 24, w: 900, fill: C.blueUi })}
    </g>
    <!-- 右：はちみつスプーン（とろ〜りゆっくり） -->
    <g transform="translate(115 -14)">
      <g transform="rotate(-34)">
        <line x1="28" y1="0" x2="88" y2="0" stroke="#9aa3ab" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="-4" cy="0" rx="36" ry="15" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      </g>
      <path d="M -32 16 C -34 ${(28 + hPh * 18).toFixed(1)} -30 ${(38 + hPh * 18).toFixed(1)} -32 ${(42 + hPh * 20).toFixed(1)}" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="-32" cy="${(46 + hPh * 20).toFixed(1)}" rx="8" ry="11" fill="${C.gold}" stroke="#b87d14" stroke-width="2"/>
      ${text(34, 52, 'とろ〜り', { size: 24, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1380, 354, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -130 }) +
      oilBarrelAndLadle(-525, 16, t, 1.05) +
      rubyText(20, 22, '「油を売る」', 'あぶらをうる', { size: 96, rubySize: 34, fill: C.accent }) +
      text(20, 126, 'おしごとの はずなのに、どうして サボることに？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);
    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 745, 675, 425, 680, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(2) + 0.25, 1555, 290);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：サボる いみに なった りゆうは？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'おひるね ばかり', 'いつも ねていたから', iconNap(0, -34, t, 1.0)],
      ['2', 'まつあいだ おしゃべり', 'とろ〜り ながく はなした', iconPourChat(0, -34, t, 1.0)],
      ['3', 'あぶらで つるっ！', 'すべって おそかったから', iconSlip(0, -34, t, 1.0)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 475;
      const inner = card(500, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-150" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -148, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 102, label, { size: 38, w: 900, fill: C.ink }) +
        text(0, 156, sub, { size: 28, w: 700, fill: C.muted });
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

// ---------- 3. みず vs むかしのあぶら（とろ〜り実験） ----------
SCENES.push({
  id: 'pour_compare',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えどじだい じっけん：おちる はやさ くらべ！', { fill: C.accent, size: 38, pad: 34 }), t, 0.15, 960, 150);

    // 左カード：みず（0.8秒でシャッ！と落ちきる）
    const wPour = prog(t, cue(3) + 0.15, 0.8);
    const leftCard = card(670, 475, { stroke: C.blueSoft, sw: 7 }) +
      g(badge('みず', { fill: C.blueUi, size: 34, pad: 36 }), { x: 0, y: -186 }) +
      pourLabSvg(0, 16, t, 'water', wPour) +
      (wPour >= 0.98
        ? g(badge('すぐ おちる！（0.8びょう）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: 186, s: Math.max(back(prog(t, cue(3) + 0.95, 0.4)), 0.001) })
        : text(0, 186, 'さらさら してるよ', { size: 28, w: 700, fill: C.muted }));
    out += pop(leftCard, t, cue(2) - 0.1, 445, 460);

    // VS バッジ
    out += pop(`<circle r="38" fill="${C.redUi}" filter="url(#shadow)"/>` + text(0, 2, 'VS', { size: 32, w: 900, fill: '#fff' }), t, cue(2) + 0.2, 825, 460);

    // 右カード：むかしのあぶら（とろ〜り…ぽたっ…ゆっくり！）
    const oPour = prog(t, cue(4) + 0.15, 6.8);
    const rightCard = card(670, 475, { stroke: C.goldSoft, sw: 7 }) +
      g(badge('むかしの あぶら', { fill: C.gold, color: C.ink, size: 34, pad: 30 }), { x: 0, y: -186 }) +
      pourLabSvg(0, 16, t, 'oil', oPour) +
      (oPour > 0.15
        ? g(badge('ねばりけが つよくて ゆっくり！', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: 186, o: prog(t, cue(4) + 0.8, 0.4) })
        : text(0, 186, 'どろっと してるよ', { size: 28, w: 700, fill: C.muted }));
    out += pop(rightCard, t, cue(2) + 0.1, 1205, 460);

    // 右上ミニ豆知識カード（親も「へえ！」の江戸時代の油紹介）
    const triviaCard = card(290, 290, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 6 }) +
      g(badge('えどじだいの あぶら', { fill: C.ochre, size: 21, pad: 16 }), { x: 0, y: -110 }) +
      oilBarrelAndLadle(0, -6, t, 0.56) +
      text(0, 74, '・びんつけあぶら（かみ）', { size: 20, w: 900, fill: C.ink }) +
      text(0, 110, '・なたねあぶら（あかり）', { size: 20, w: 900, fill: C.ink });
    out += pop(triviaCard, t, cue(0), 1735, 368);

    // うさぎのみみ登場！
    out += kidShow('S', t, 1735, 835, { s: 0.52, start: cue(4) + 1.2, n: 0, bubble: false });
    out += talkBubble('S', 1435, 765, 1680, 685, 36);
    return out;
  },
});

// ---------- 4. まちじかん おしゃべり図解（はかせ登場） ----------
SCENES.push({
  id: 'chat_clock',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('まちじかん おしゃべり ずかい（えどじだいの くらし）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 150);

    // 左カード：江戸の油売りさんとお客さん＋くるくる時計＋おしゃべり吹き出し
    const dropPh = (t * 0.5) % 1;
    const chatBub = (x, y, txt, fill, stroke, tailDir, startT) => {
      const k = back(prog(t, startT, 0.45));
      const o = prog(t, startT, 0.2);
      const w = tw(txt, 24, 900, 0.04) + 44;
      const tail = tailDir === 'left'
        ? `<path d="M -20 26 L -34 44 L 4 26 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/><line x1="-22" y1="26" x2="6" y2="26" stroke="${fill}" stroke-width="5"/>`
        : `<path d="M 20 26 L 34 44 L -4 26 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/><line x1="-6" y1="26" x2="22" y2="26" stroke="${fill}" stroke-width="5"/>`;
      return g(
        `<g filter="url(#shadow)"><rect x="${-w / 2}" y="-28" width="${w}" height="56" rx="24" fill="${fill}" stroke="${stroke}" stroke-width="4"/>${tail}</g>` +
        text(0, 2, txt, { size: 24, w: 900, fill: C.ink }),
        { x, y, s: Math.max(k, 0.001), o }
      );
    };

    const leftScene = card(880, 560, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 7 }) +
      // くるくる回る時計
      spinClockSvg(0, -196, t, 44) +
      text(0, -130, 'ぐるぐる…', { size: 24, w: 900, fill: C.redUi }) +
      // おしゃべり吹き出し3つ（時計と重ならない配置、しっぽ付き）
      chatBub(-252, -196, 'きょうは いい てんき！', '#fff', C.accent, 'left', cue(1)) +
      chatBub(250, -196, 'そういえばね〜', C.goldSoft, C.gold, 'right', cue(1) + 1.1) +
      chatBub(250, -110, 'へえ そうなの！', C.accentSoft, C.accent, 'right', cue(1) + 2.2) +
      // 地面ライン
      `<ellipse cx="0" cy="184" rx="370" ry="22" fill="#e8dcc2"/>` +
      // 油売りさん（左）とお客さん（右）
      edoMerchantSvg(-220, 96, t, 1.05) +
      edoCustomerSvg(225, 96, t, 1.05) +
      // 中央：桶とおわんと垂れ続ける黄金の油
      `<g transform="translate(0 78)">
        <!-- 桶台 -->
        <path d="M -56 26 L -48 102 Q 0 116 48 102 L 56 26 Z" fill="#c78a42" stroke="#5c3a1e" stroke-width="4.5"/>
        <path d="M -53 54 Q 0 68 53 54" fill="none" stroke="#6e471b" stroke-width="7"/>
        <ellipse cx="0" cy="26" rx="56" ry="14" fill="#a87032" stroke="#5c3a1e" stroke-width="4"/>
        <!-- お客さんのおわん -->
        <path d="M -36 10 Q -32 34 0 34 Q 32 34 36 10 Z" fill="#fffaf0" stroke="#5c3a1e" stroke-width="4"/>
        <ellipse cx="0" cy="10" rx="36" ry="9" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3.5"/>
        <!-- ひしゃく（油売りさんの手 (-130, 8) にぴったり握られる位置） -->
        <g transform="translate(-22 -52) rotate(-28)">
          <line x1="-124" y1="5" x2="-14" y2="2" stroke="#8a5a28" stroke-width="9" stroke-linecap="round"/>
          <path d="M -18 -14 L 26 -14 L 22 14 Q 2 20 -14 14 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="4"/>
          <ellipse cx="4" cy="-14" rx="22" ry="6" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3"/>
        </g>
        <!-- ゆっくり落ちる油のしずく -->
        <path d="M 0 -46 L 0 -10" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="0" cy="${(-28 + dropPh * 34).toFixed(1)}" rx="6.5" ry="9.5" fill="${C.gold}" stroke="#b87d14" stroke-width="2"/>
      </g>` +
      // 下部ミニ解説（親も「へえ！」・ひらがなで読みやすく）
      `<rect x="-385" y="218" width="770" height="44" rx="18" fill="rgba(255,250,240,0.92)" stroke="${C.ochreSoft}" stroke-width="3"/>` +
      text(0, 241, 'かみあぶら・あかりようの あぶらを うりあるく ぎょうしょうにん', { size: 22, w: 700, fill: C.ochre });
    out += pop(leftScene, t, cue(0) - 0.1, 535, 490);

    // 右側：3ステップ因果フロー
    const step1 = card(730, 108, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      text(0, 2, '① まつ じかんの おしゃべり', { size: 36, w: 900, fill: C.ink });
    out += pop(step1, t, cue(1) + 0.2, 1425, 265);

    out += arrow(1425, 326, 1425, 368, { color: C.redUi, width: 10, head: 22, progress: eo(prog(t, cue(2) - 0.2, 0.5)) });

    const step2 = card(730, 118, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
      text(0, -24, '② そとから みると…', { size: 28, w: 700, fill: C.muted }) +
      text(0, 22, '「ずっと おしゃべりしてる！」', { size: 36, w: 900, fill: C.redUi });
    out += pop(step2, t, cue(2), 1425, 430);

    out += arrow(1425, 496, 1425, 538, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(4) - 0.2, 0.5)) });

    const step3 = card(730, 112, { fill: C.accentSoft, stroke: C.accent, sw: 6 }) +
      text(0, 2, '③ サボる・むだばなし する いみに！', { size: 36, w: 900, fill: C.accent });
    out += pop(step3, t, cue(4), 1425, 598);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(3) - 0.4, n: 0, bubble: false });
    out += talkBubble('K', 1320, 745, 1675, 728, 36);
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
      let a = pop(
        card(1400, 210) +
        `<circle cx="-605" cy="0" r="52" fill="${C.accent}"/>` +
        text(-605, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconPourChat(-452, 6, t, 0.72) +
        text(-335, -26, 'とろ〜り たれる あぶらを まつあいだ、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-335, 34, 'おきゃくさんと ながく おしゃべり していたから', { size: 42, w: 900, anchor: 'start', fill: C.ink }),
        t, 0.2, 960, 365);
      const ring = prog(t, 0.7, 0.5);
      // 正解の赤丸は「2」の丸の中心 (960 - 605 = 355, 365) にぴったり重ねる
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -138, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 355, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['とろ〜り じかんが かかる', C.ochre],
        ['まちじかんに おしゃべり', C.blueUi],
        ['むだばなし＝あぶらをうる', C.accent],
      ], t, 960, 625, { size: 36, gap: 30, start: 1.3, step: 0.55 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちで「みず」と「はちみつ」の おちる はやさを くらべてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：スプーンにのせてみよう
      b += pop(
        card(680, 355, { stroke: C.blueSoft, sw: 6 }) +
        spoonPairIcon(0, -72, t) +
        text(0, 32, '① スプーンに「みず」と「はちみつ」', { size: 33, w: 900, fill: C.ink }) +
        text(0, 82, 'を のせてみよう！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 134, 'ちょっとずつ すくうのが コツだよ', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 565, 465);
      // チャレンジカード2：そっとかたむけて比べよう
      b += pop(
        card(680, 355, { stroke: C.goldSoft, sw: 6 }) +
        spoonTiltCompareIcon(0, -72, t) +
        text(0, 32, '② そっと かたむけて', { size: 33, w: 900, fill: C.ink }) +
        text(0, 82, 'おちる はやさを くらべよう！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 134, 'あぶらうりさんの きもちが わかるよ', { size: 26, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1325, 465);
      // しばいぬのまめ登場！
      b += kidShow('B', t, 1715, 835, { s: 0.55, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1315, 715, 1660, 700, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ あぶらをうる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
