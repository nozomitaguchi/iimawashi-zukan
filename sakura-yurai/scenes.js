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
const TOPIC = 'さくら の ひみつ';
const EPISODE_NO = 'No.001';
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
// ------------------------------------------------------------
// さくら の ひみつ（深掘り図解版：休眠打破・クローン・春の時計）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 淡く舞う桜の花びら（画面全体の季節演出）
function sakuraPetals(t, count = 14, seed = 11, opacity = 0.55) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const sx = rnd(i + seed, 1) * 1920;
    const sy0 = rnd(i + seed, 2) * 900;
    const spd = 34 + rnd(i + seed, 3) * 32;
    const x = (sx + Math.sin(t * 1.4 + i * 1.9) * 38 + t * 24) % 1980 - 30;
    const y = (sy0 + t * spd) % 860 - 20;
    const rot = (t * 48 + i * 57) % 360;
    const sc = 0.7 + rnd(i + seed, 4) * 0.65;
    out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})" opacity="${opacity}">
      <path d="M 0 -10 C 7 -10 10 -2 6 6 C 3 10 0 11 0 11 C 0 11 -3 10 -6 6 C -10 -2 -7 -10 0 -10 Z" fill="#f7b6c4" stroke="#e48aa0" stroke-width="1.2"/>
    </g>`;
  }
  return out;
}

// 大きな桜の木（bloom: 0=冬枯れつぼみ → 1=満開ピンク）
function cherryTreeSvg(x, y, { s = 1, bloom = 1, t = 0, tag = '' } = {}) {
  const sway = Math.sin(t * 1.8 + x * 0.01) * 1.8;
  const b = clamp(bloom);
  const canopyCol = mix('#d4c4b4', '#f8b7c8', b);
  const canopyHi = mix('#e4d8ca', '#ffd6e2', b);
  const blossoms = b > 0.25 ? `
    <circle cx="-46" cy="-76" r="10" fill="#fff0f4" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="38" cy="-86" r="11" fill="#fff0f4" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="8" cy="-56" r="9" fill="#ffe3ec" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="-18" cy="-102" r="9" fill="#ffe3ec" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="52" cy="-54" r="8" fill="#fff0f4" opacity="${(b*0.9).toFixed(2)}"/>
  ` : `
    <circle cx="-36" cy="-78" r="5" fill="#9c6b5a"/><circle cx="34" cy="-82" r="5" fill="#9c6b5a"/>
    <circle cx="4" cy="-98" r="5" fill="#9c6b5a"/><circle cx="-12" cy="-64" r="5" fill="#9c6b5a"/>
  `;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="58" rx="64" ry="12" fill="#e5d9c3"/>
    <path d="M -14 56 L -10 -12 L -36 -54 M 14 56 L 10 -12 L 38 -52 M 0 -10 L 0 -58" fill="none" stroke="#6f4e37" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -16 56 Q -10 18 -10 -14 L 10 -14 Q 10 18 16 56 Z" fill="#6f4e37"/>
    <g transform="rotate(${sway.toFixed(1)} 0 -50)">
      <circle cx="-44" cy="-64" r="38" fill="${canopyCol}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      <circle cx="44" cy="-64" r="38" fill="${canopyCol}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      <circle cx="0" cy="-92" r="46" fill="${canopyHi}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      <circle cx="0" cy="-62" r="40" fill="${canopyCol}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      ${blossoms}
    </g>
    ${tag ? `<rect x="-66" y="70" width="132" height="34" rx="17" fill="${C.accent}"/><text x="0" y="88" font-size="20" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="middle">${esc(tag)}</text>` : ''}
  </g>`;
}

// 大きな桜の花（切れ込みつき）
function sakuraFlowerBig(x, y, s = 1, rot = 0) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = i * 72 - 90;
    petals += `<g transform="rotate(${a})">
      <path d="M 0 -6 C 14 -16 20 -36 10 -48 L 0 -41 L -10 -48 C -20 -36 -14 -16 0 -6 Z" fill="#f9bfd0" stroke="#c86b85" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${petals}
    <circle cx="0" cy="0" r="10" fill="#f2b830" stroke="#9e6d1c" stroke-width="2.2"/>
  </g>`;
}

// クイズ用：1 根っこネットワークアイコン
function quizRootsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-82" y="14" width="164" height="54" rx="14" fill="#e9d8be" stroke="#b99c72" stroke-width="3"/>
    <path d="M -46 14 L -46 -32 M 46 14 L 46 -32" stroke="#6f4e37" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-46" cy="-42" r="22" fill="#f7b6c8"/><circle cx="46" cy="-42" r="22" fill="#f7b6c8"/>
    <path d="M -46 14 Q -24 52 0 42 Q 24 52 46 14" fill="none" stroke="#8a5a32" stroke-width="6" stroke-linecap="round"/>
    <path d="M -20 42 L 20 42" stroke="${C.gold}" stroke-width="5" stroke-dasharray="6 6" stroke-linecap="round"/>
  </g>`;
}

// クイズ用：2 1本→クローン木アイコン
function quizCloneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-54" cy="-26" r="26" fill="#f59eb6" stroke="#c86b85" stroke-width="3"/>
    <rect x="-59" y="-2" width="10" height="36" fill="#6f4e37"/>
    <path d="M -22 -10 L 14 -26 M -22 4 L 14 22" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="46" cy="-32" r="19" fill="#f9bfd0" stroke="#c86b85" stroke-width="2.5"/>
    <rect x="42" y="-14" width="8" height="22" fill="#6f4e37"/>
    <circle cx="46" cy="20" r="19" fill="#f9bfd0" stroke="#c86b85" stroke-width="2.5"/>
    <rect x="42" y="38" width="8" height="20" fill="#6f4e37"/>
    <text x="-54" y="54" font-size="18" font-weight="900" fill="${C.ink}" text-anchor="middle">1本</text>
  </g>`;
}

// クイズ用：3 春一番の風アイコン
function quizWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -76 -22 Q -24 -44 18 -22 Q 44 -8 30 -32" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -68 6 Q -10 -12 36 8 Q 62 20 44 34" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -52 34 Q -8 24 20 40" fill="none" stroke="#85bfe0" stroke-width="6" stroke-linecap="round"/>
    <circle cx="62" cy="-24" r="12" fill="#f7b6c8"/><circle cx="72" cy="8" r="9" fill="#ffd6e2"/>
  </g>`;
}

// 花びら比較アイコン（ウメ・モモ・サクラ）
function petalCompareSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-205 0)">
      <path d="M 0 28 C -26 20 -30 -24 0 -32 C 30 -24 26 20 0 28 Z" fill="#f6c7d4" stroke="#b95a76" stroke-width="3"/>
      <text x="0" y="60" font-size="22" font-weight="900" fill="${C.ink}" text-anchor="middle">ウメ（丸い）</text>
    </g>
    <g transform="translate(-10 0)">
      <path d="M 0 28 C -26 16 -24 -12 0 -38 C 24 -12 26 16 0 28 Z" fill="#f9b5c8" stroke="#b95a76" stroke-width="3"/>
      <text x="0" y="60" font-size="22" font-weight="900" fill="${C.ink}" text-anchor="middle">モモ（とがる）</text>
    </g>
    <g transform="translate(200 0)">
      <path d="M 0 28 C -28 16 -30 -18 -14 -34 L 0 -22 L 14 -34 C 30 -18 28 16 0 28 Z" fill="#ffd1df" stroke="${C.redUi}" stroke-width="4"/>
      <text x="0" y="60" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle">サクラ（切れ込み）</text>
    </g>
  </g>`;
}

// ---------- 2. 導入（hook：並木道がいっせいに咲くふしぎ） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 12, 5, 0.48);

    // 上部タイトルバナー
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの しぜん・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'さくらの ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, 'どうして 日本じゅうで「いっせいに」満開になるの？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    // 中央ドーン！並んだ3本の桜が同時にパッと満開になるビジュアル
    const bloomP = eo(prog(t, 1.0, 2.2));
    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      `<rect x="-670" y="135" width="1340" height="44" rx="22" fill="#dfeccf"/>` +
      cherryTreeSvg(-400, 65, { s: 1.25, bloom: bloomP, t, tag: '公園の桜' }) +
      cherryTreeSvg(0, 65, { s: 1.25, bloom: bloomP, t, tag: '学校の桜' }) +
      cherryTreeSvg(400, 65, { s: 1.25, bloom: bloomP, t, tag: '川べりの桜' }),
      { x: 960, y: 555, o: kStage }
    );

    // 同期バッジ＆「？」ふきだし
    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) {
      o += g(badge('ぜんぶ同じタイミングで満開！？', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 392, s: kQ });
      o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    }

    o += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess：本気で迷う3択） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 8, 9, 0.32);
    o += g(badge('3たくクイズ：ソメイヨシノがいっせいに咲くわけは？', { fill: C.accent, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });

    const choices = [
      { n: '1', icon: quizRootsIcon, title: '土の下で根っこがつながっている', sub: '地下で咲く合図をおくる？', col: C.blueUi },
      { n: '2', icon: quizCloneIcon, title: '1本の木から増えた「クローン」', sub: 'みんな同じ遺伝子！？', col: C.redUi },
      { n: '3', icon: quizWindIcon, title: '春一番の強い風が開かせる', sub: '風の合図でパッと開花？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      const cx = 360 + idx * 600;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.35) +
        ctext(0, 128, ch.title, { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: cx, y: 470, s: k }
      );
    });

    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) {
      o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    }
    return o;
  }
});

// ---------- 4. 1段目：4季節サイクル＆冬の「休眠打破」タイマー（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：冬の寒さが目覚まし時計！「休眠打破（きゅうみんだは）」', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 255, start: cue(0), fill: '#eaf6e6', stroke: '#5fa464', tag: '前の年の 夏', tagCol: '#488d4e', title: 'つぼみ誕生！', sub: 'もう花の赤ちゃんが完成', icon: `<circle cx="0" cy="0" r="34" fill="#74b967"/><circle cx="0" cy="-4" r="14" fill="#d97b66"/>` },
      { x: 725, start: cue(1) - 0.2, fill: '#fdf0df', stroke: '#d68f3c', tag: 'あたたかい 秋', tagCol: C.ochre, title: 'ぐっすり休眠', sub: '間違えて咲かないよう待機', icon: `<circle cx="0" cy="4" r="30" fill="#e9b26b"/><text x="0" y="6" font-size="28" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">Zzz</text>` },
      { x: 1195, start: cue(1) + 1.4, fill: C.blueSoft, stroke: C.blueUi, tag: 'つめたい 冬', tagCol: C.blueUi, title: '寒さで目覚めON！', sub: '冷えこみが目覚まし時計', icon: `<circle cx="0" cy="0" r="34" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/><path d="M 0 -22 L 0 22 M -22 0 L 22 0 M -15 -15 L 15 15 M 15 -15 L -15 15" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>` },
      { x: 1665, start: cue(2), fill: '#fdebf0', stroke: C.redUi, tag: 'あたたかい 春', tagCol: C.redUi, title: '暖かさを数え満開！', sub: '温度タイマーでパッと開花', icon: sakuraFlowerBig(0, 0, 0.78, (t * 25) % 360) },
    ];

    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(390, 470, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -170 }) +
        g(st.icon, { x: 0, y: -35, s: 1.35 }) +
        ctext(0, 96, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 152, st.sub, { size: 22, w: 700, fill: C.muted }),
        { x: st.x, y: 465, s: k }
      );
      if (i < 3) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) {
          o += arrow(st.x + 205, 465, steps[i + 1].x - 205, 465, { color: st.tagCol, width: 10, head: 24, progress: ka });
        }
      }
    });

    o += kidShow('B', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. 2段目：江戸の1本 → 接ぎ木クローン → 全員同じタイマー（clone） ----------
SCENES.push({
  id: 'clone',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 12, 23, 0.45);
    o += g(badge('ヒミツ②：江戸時代のたった1本から「接ぎ木」で増えたクローン！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    // 左：江戸・染井村のたった1本の原木
    const kLeft = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(540, 520, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('江戸時代・東京「染井村」', { fill: C.ochre, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -200 }) +
      cherryTreeSvg(0, 15, { s: 1.35, bloom: 1, t }) +
      ctext(0, 155, 'たった 1本の「原木」', { size: 34, w: 900, fill: C.ink }) +
      ctext(0, 206, '枝を切って別の木につなぐ「接ぎ木」', { size: 23, w: 700, fill: C.muted }),
      { x: 410, y: 475, s: Math.max(kLeft, 0.001) }
    );

    // 中央：接ぎ木で広がる3本の矢印
    const kArr = prog(t, cue(0) + 1.8, 0.9);
    if (kArr > 0.02) {
      o += arrow(700, 440, 1020, 345, { color: C.redUi, width: 10, head: 24, progress: kArr });
      o += arrow(700, 475, 1020, 475, { color: C.redUi, width: 10, head: 24, progress: kArr });
      o += arrow(700, 510, 1020, 605, { color: C.redUi, width: 10, head: 24, progress: kArr });
      o += g(badge('枝をわけて増殖！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 860, y: 270, s: back(kArr) });
    }

    // 右：日本じゅうのソメイヨシノ（同じ遺伝子＝同じタイマーで一斉満開！）
    const kRight = back(clamp((t - cue(1) + 0.25) / 0.5));
    const syncBloom = eo(prog(t, cue(1) + 0.4, 1.3));
    if (kRight > 0.01) {
      o += g(
        card(740, 520, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('全国に広がる「同じ遺伝子」の双子たち', { fill: C.redUi, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -200 }) +
        cherryTreeSvg(-210, 18, { s: 1.05, bloom: syncBloom, t, tag: '同じタイマー' }) +
        cherryTreeSvg(0, 18, { s: 1.05, bloom: syncBloom, t, tag: '同じタイマー' }) +
        cherryTreeSvg(210, 18, { s: 1.05, bloom: syncBloom, t, tag: '同じタイマー' }) +
        ctext(0, 198, 'だから 同じ日に いっせいに 満開になる！', { size: 30, w: 900, fill: C.redUi }),
        { x: 1410, y: 475, s: kRight }
      );
    }

    o += kidShow('S', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. 3段目：伏線回収！春の時計＝語源「さ・くら」（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 12, 37, 0.42);
    o += g(badge('はかせの まめちしき：だから桜は「春の時計」だった！', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    // 左：田の神「さ」＋座る場所「くら」＝さくら（田植えカレンダー）
    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(740, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('説①：田の神「さ」＋ 座「くら」', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      // 田んぼ＋桜イラスト
      `<rect x="-260" y="18" width="520" height="72" rx="18" fill="#cde6b5" stroke="#7fb264" stroke-width="3"/>` +
      `<path d="M -180 54 L -140 54 M -60 54 L -20 54 M 60 54 L 100 54 M 180 54 L 220 54" stroke="#5b9342" stroke-width="5" stroke-linecap="round"/>` +
      cherryTreeSvg(0, -15, { s: 0.95, bloom: 1, t }) +
      ctext(0, 145, '桜が咲いたら「田植えの合図」！', { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 198, '五月・早苗の「さ」＝田の神さまが降りてくる座（くら）', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    // 右：「咲く」＋たくさん「ら」＝さくら
    const k2 = back(clamp((t - cue(2) + 0.35) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(740, 510, { fill: '#fdf0f4', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('説②：花が「咲く」＋ たくさん「ら」', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        sakuraFlowerBig(-125, -40, 0.95, 10) +
        sakuraFlowerBig(0, -68, 1.15, -8) +
        sakuraFlowerBig(125, -35, 0.95, 22) +
        sakuraFlowerBig(-60, 26, 0.85, 35) +
        sakuraFlowerBig(68, 28, 0.85, -24) +
        ctext(0, 145, '枝いっぱいに 群れて咲く姿！', { size: 32, w: 900, fill: C.ink }) +
        ctext(0, 198, '「うららか」「ほがらか」のように美しさをあらわす説も', { size: 22, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆春の探偵チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 16, 53, 0.52);

    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        quizCloneIcon(-345, -2, 0.9) +
        text(-170, -18, 'たった1本の木から増えた「クローン」', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, 'だから 同じ冬タイマーで 一斉に満開になる！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['冬の寒さタイマー', C.blueUi],
        ['1本の木からクローン', C.redUi],
        ['田植えの春時計', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }

    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 春の桜探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 花だけ先？ 葉っぱと一緒？', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          cherryTreeSvg(-175, 18, { s: 0.85, bloom: 1, t, tag: '花だけ先！' }) +
          // ヤマザクラ風（花＋赤茶/緑の葉）
          `<g transform="translate(175 18) scale(0.85)">
            <ellipse cx="0" cy="58" rx="64" ry="12" fill="#e5d9c3"/>
            <path d="M -14 56 L -10 -12 L -36 -54 M 14 56 L 10 -12 L 38 -52" fill="none" stroke="#6f4e37" stroke-width="14" stroke-linecap="round"/>
            <circle cx="-40" cy="-64" r="34" fill="#f9bfd0"/><circle cx="40" cy="-64" r="34" fill="#f9bfd0"/>
            <circle cx="0" cy="-90" r="42" fill="#ffd6e2"/>
            <ellipse cx="-38" cy="-42" rx="18" ry="9" transform="rotate(-25 -38 -42)" fill="#78a65a"/>
            <ellipse cx="38" cy="-44" rx="18" ry="9" transform="rotate(25 38 -44)" fill="#78a65a"/>
            <ellipse cx="0" cy="-58" rx="16" ry="8" fill="#a8684d"/>
            <rect x="-66" y="70" width="132" height="34" rx="17" fill="${C.ochre}"/>
            <text x="0" y="88" font-size="20" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="middle">葉と同時！</text>
          </g>` +
          ctext(0, 168, 'ソメイヨシノは花だけ一気に咲くよ！', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 花びらの先っぽをチェック！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          petalCompareSvg(0, -15, 1.0) +
          ctext(0, 168, '小さな切れ込みを見つけたらサクラのしるし！', { size: 25, w: 800, fill: C.redUi }),
          { x: 1395, y: 470, s: kR }
        ) : '') +
        g(rabbit(t, { pose: 'cheer', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 120, y: 845, s: 0.45 }) +
        g(shiba(t, { pose: 'wave', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 1805, y: 845, s: 0.44 }),
        { o: kChallenge }
      );
    }
    return o;
  }
});

// ---------- 8. エンディング（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('さくらの ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  }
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
