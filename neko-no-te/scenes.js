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
const TOPIC = '猫の手も借りたい';
const EPISODE_NO = 'No.008';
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
// みぢかなことば図鑑 第8話：「猫の手も借りたい」って、本当に猫に手伝ってもらえるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 845 より上に置く（下は字幕エリア）。

// ---------- 第8話 専用のSVGパーツ ----------

// かわいいネコの肉球（正面：ぷにぷにピンクのにくきゅう）
function catPawSvg(cx, cy, { s = 1, rot = 0 } = {}) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <!-- ふわふわのうで＆手のひら -->
    <path d="M -46 92 L -56 14 C -64 -26 -42 -68 0 -70 C 42 -68 64 -26 56 14 L 46 92 Z"
      fill="#fff5e4" stroke="#4a3529" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- しまもよう（うで） -->
    <path d="M -48 48 Q -24 42 -12 52 M 48 48 Q 24 42 12 52 M -46 72 Q -22 66 -10 75 M 46 72 Q 22 66 10 75"
      fill="none" stroke="#e2a765" stroke-width="7" stroke-linecap="round"/>
    <!-- てっぺんのふっくら丸み -->
    <circle cx="-38" cy="-34" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-14" cy="-54" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <circle cx="14" cy="-54" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <circle cx="38" cy="-34" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="-4" rx="54" ry="44" fill="#fff5e4"/>
    <!-- ぷにぷにピンクの肉球（4つの小さい指球＋おおきな掌球） -->
    <ellipse cx="-37" cy="-32" rx="11" ry="14" transform="rotate(-18 -37 -32)" fill="#f398a0"/>
    <ellipse cx="-14" cy="-50" rx="11" ry="14" transform="rotate(-6 -14 -50)" fill="#f398a0"/>
    <ellipse cx="14" cy="-50" rx="11" ry="14" transform="rotate(6 14 -50)" fill="#f398a0"/>
    <ellipse cx="37" cy="-32" rx="11" ry="14" transform="rotate(18 37 -32)" fill="#f398a0"/>
    <path d="M -26 6 C -30 -10 -14 -24 0 -20 C 14 -24 30 -10 26 6 C 24 22 12 24 0 18 C -12 24 -24 22 -26 6 Z" fill="#f398a0"/>
    <!-- つやハイライト -->
    <ellipse cx="-10" cy="-6" rx="6" ry="4" fill="#ffd6da" opacity="0.85"/>
    <circle cx="-15" cy="-54" r="3" fill="#ffd6da" opacity="0.85"/>
    <circle cx="13" cy="-54" r="3" fill="#ffd6da" opacity="0.85"/>
  </g>`;
}

// ほうきSVG（中心が持ち手のまん中あたり）
function broomSvg(cx, cy, { rot = 0, s = 1 } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <!-- 木のえ -->
    <rect x="-7" y="-115" width="14" height="168" rx="7" fill="#c98e4b" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-112" r="7" fill="#a87033" stroke="#4a3529" stroke-width="3.5"/>
    <!-- わら部分 -->
    <path d="M -14 48 L 14 48 L 40 112 Q 0 124 -40 112 Z" fill="#f0c85a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="-14" y1="68" x2="-22" y2="112" stroke="#c7952c" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="0" y1="66" x2="0" y2="116" stroke="#c7952c" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="14" y1="68" x2="22" y2="112" stroke="#c7952c" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 赤い帯 -->
    <rect x="-18" y="42" width="36" height="16" rx="5" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

// クレヨンSVG
function crayonSvg(cx, cy, { rot = 0, s = 1, col = C.redUi } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <path d="M -14 -42 L 0 -68 L 14 -42 Z" fill="${col}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-14" y="-42" width="28" height="96" rx="5" fill="${col}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-14" y="-22" width="28" height="54" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-14" y="-12" width="28" height="8" fill="${col}"/>
    <rect x="-14" y="14" width="28" height="8" fill="${col}"/>
  </g>`;
}

// ぐっすりお昼寝ネコSVG（丸くなってスヤスヤ）
function catSleepingSvg(cx, cy, t, { s = 1, showZ = true, zCol = C.blueUi } = {}) {
  const breath = 1 + Math.sin(t * 2.5) * 0.025;
  let zOut = '';
  if (showZ) {
    for (let k = 0; k < 3; k++) {
      const ph = ((t * 0.55 + k * 0.33) % 1);
      const zx = 48 + ph * 34 + Math.sin(ph * 6) * 5;
      const zy = -36 - ph * 58;
      const op = Math.sin(ph * Math.PI) * 0.9;
      zOut += text(zx, zy, k === 2 ? 'z' : 'Z', { size: 24 + k * 5, w: 900, fill: zCol, extra: `opacity="${op.toFixed(2)}"` });
    }
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- やわらかい影 -->
    <ellipse cx="0" cy="36" rx="92" ry="16" fill="rgba(74,53,41,0.12)"/>
    <g transform="scale(1 ${breath.toFixed(3)})">
      <!-- まるまった体（茶トラ＆白） -->
      <ellipse cx="-6" cy="4" rx="76" ry="44" fill="#f3be7a" stroke="#4a3529" stroke-width="5"/>
      <!-- しまもよう -->
      <path d="M -32 -34 Q -24 -16 -32 -2 M -6 -38 Q 2 -18 -6 -4 M 18 -34 Q 26 -18 18 -6"
        fill="none" stroke="#cf8a3c" stroke-width="7" stroke-linecap="round"/>
      <!-- くるんとしたしっぽ -->
      <path d="M -78 12 C -94 34 -46 46 8 40 C 32 38 46 28 38 18"
        fill="none" stroke="#f3be7a" stroke-width="18" stroke-linecap="round"/>
      <path d="M -78 12 C -94 34 -46 46 8 40 C 32 38 46 28 38 18"
        fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 0"/>
      <!-- 頭（ちょこんと前足の上） -->
      <g transform="translate(46 4)">
        <path d="M -28 -26 L -34 -54 L -8 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M 28 -26 L 34 -54 L 8 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M -24 -30 L -28 -46 L -14 -36 Z" fill="#f7b9b2"/>
        <path d="M 24 -30 L 28 -46 L 14 -36 Z" fill="#f7b9b2"/>
        <ellipse cx="0" cy="0" rx="40" ry="32" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
        <!-- おでこのしま -->
        <path d="M -10 -28 L -6 -16 M 0 -30 L 0 -16 M 10 -28 L 6 -16" stroke="#cf8a3c" stroke-width="4" stroke-linecap="round"/>
        <!-- すやすや目 -->
        <path d="M -22 0 Q -14 8 -6 0 M 6 0 Q 14 8 22 0" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="-24" cy="10" rx="7" ry="4.5" fill="#f4a298" opacity="0.65"/>
        <ellipse cx="24" cy="10" rx="7" ry="4.5" fill="#f4a298" opacity="0.65"/>
        <path d="M -4 8 L 4 8 L 0 13 Z" fill="#f08c84"/>
        <!-- ひげ -->
        <path d="M -34 6 L -50 4 M -34 14 L -48 16 M 34 6 L 50 4 M 34 14 L 48 16" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <!-- ちいさな前足 -->
      <ellipse cx="32" cy="36" rx="18" ry="11" fill="#fff5e4" stroke="#4a3529" stroke-width="4"/>
    </g>
    ${zOut}
  </g>`;
}

// 毛づくろいするマイペースな猫（hook用）
function catLickingSvg(cx, cy, t, s = 1) {
  const pawLift = Math.sin(t * 4.5) * 8;
  const tailWag = Math.sin(t * 2.2) * 14;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="84" rx="78" ry="16" fill="rgba(74,53,41,0.12)"/>
    <!-- しっぽ -->
    <g transform="translate(46 56) rotate(${tailWag.toFixed(1)})">
      <path d="M 0 0 C 44 -4 58 -42 36 -66 C 24 -78 8 -66 14 -50" fill="none" stroke="#f3be7a" stroke-width="18" stroke-linecap="round"/>
      <path d="M 0 0 C 44 -4 58 -42 36 -66" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- 座った体 -->
    <ellipse cx="0" cy="30" rx="54" ry="56" fill="#f3be7a" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="40" rx="34" ry="40" fill="#fff5e4"/>
    <!-- 左足 -->
    <ellipse cx="26" cy="76" rx="22" ry="13" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 頭 -->
    <g transform="translate(-4 -44)">
      <path d="M -42 -16 L -48 -60 L -12 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 42 -16 L 48 -60 L 12 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
      <path d="M -36 -22 L -40 -48 L -18 -34 Z" fill="#f7b9b2"/>
      <path d="M 36 -22 L 40 -48 L 18 -34 Z" fill="#f7b9b2"/>
      <ellipse cx="0" cy="0" rx="54" ry="44" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
      <!-- おでこのしま -->
      <path d="M -12 -40 L -8 -24 M 0 -42 L 0 -24 M 12 -40 L 8 -24" stroke="#cf8a3c" stroke-width="5" stroke-linecap="round"/>
      <!-- うっとり閉じ目 -->
      <path d="M -28 -4 Q -18 -14 -8 -4 M 8 -4 Q 18 -14 28 -4" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="-32" cy="10" rx="10" ry="6" fill="#f4a298" opacity="0.65"/>
      <ellipse cx="32" cy="10" rx="10" ry="6" fill="#f4a298" opacity="0.65"/>
      <path d="M -6 6 L 6 6 L 0 13 Z" fill="#f08c84"/>
      <!-- ペロッと小さなピンクの舌 -->
      <ellipse cx="-8" cy="22" rx="7" ry="9" fill="#f27d88" stroke="#4a3529" stroke-width="3"/>
      <path d="M -14 14 Q -7 22 0 14 Q 7 22 14 14" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
      <!-- ひげ -->
      <path d="M -44 6 L -64 2 M -44 16 L -62 18 M 44 6 L 64 2 M 44 16 L 62 18" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- 上げてなめている前足 -->
    <g transform="translate(-32 ${(4 + pawLift).toFixed(1)}) rotate(-26)">
      <rect x="-14" y="-34" width="28" height="48" rx="14" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
      <circle cx="0" cy="-22" r="6" fill="#f398a0"/>
    </g>
    <!-- ぺろぺろマーク -->
    <text x="-114" y="-42" font-size="22" font-weight="900" fill="${C.redUi}" opacity="${(0.55 + 0.45 * Math.sin(t * 4.5)).toFixed(2)}">ぺろ</text>
  </g>`;
}

// 山積みの家事・おもちゃ（お皿＋せんたくかご＋おもちゃ）hook用
function busyPileSvg(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 6.5) * 3.5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="84" rx="126" ry="18" fill="rgba(74,53,41,0.10)"/>
    <!-- 左：ぐらぐら積み上がったお皿 -->
    <g transform="translate(-62 72) rotate(${wob.toFixed(1)})">
      ${[0, 1, 2, 3, 4].map(i => {
        const yy = -12 - i * 20;
        const col = ['#fff', C.blueSoft, '#fff', C.goldSoft, '#fff'][i];
        return `<ellipse cx="${(i % 2 === 0 ? -3 : 3)}" cy="${yy}" rx="44" ry="12" fill="${col}" stroke="#4a3529" stroke-width="3.5"/>`;
      }).join('')}
      <!-- てっぺんにマグカップ -->
      <rect x="-18" y="-128" width="36" height="32" rx="8" fill="${C.redSoft}" stroke="#4a3529" stroke-width="3.5"/>
      <path d="M 18 -120 Q 30 -116 18 -104" fill="none" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- 中央：せんたくものカゴ -->
    <g transform="translate(38 42)">
      <!-- もりもり洗濯物 -->
      <ellipse cx="-14" cy="-38" rx="34" ry="24" fill="${C.accentSoft}" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="20" cy="-42" rx="30" ry="22" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="2" cy="-58" rx="28" ry="18" fill="#f9d8d2" stroke="#4a3529" stroke-width="4"/>
      <!-- カゴ本体 -->
      <path d="M -54 -22 L 54 -22 L 42 40 L -42 40 Z" fill="#d9a566" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="-46" y1="-2" x2="46" y2="-2" stroke="#9e6d34" stroke-width="4"/>
      <line x1="-42" y1="18" x2="42" y2="18" stroke="#9e6d34" stroke-width="4"/>
    </g>
    <!-- 手前：おもちゃ（ボール＆つみき） -->
    <circle cx="-12" cy="68" r="20" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -28 60 Q -12 72 4 60" fill="none" stroke="#fff" stroke-width="4"/>
    <rect x="64" y="54" width="30" height="30" rx="5" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <polygon points="88,54 108,24 128,54" fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- わちゃわちゃ汗マーク -->
    <path d="M -112 -64 L -126 -76 M -114 -44 L -132 -46" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// クイズ1番アイコン：エプロン姿でキラキラ掃除するネコ
function iconQuiz1(cx, cy, t, s = 1) {
  const sw = Math.sin(t * 5) * 10;
  const sp = 0.7 + 0.3 * Math.sin(t * 6);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- ほうき（動く） -->
    <g transform="translate(52 14) rotate(${(16 + sw).toFixed(1)})">${broomSvg(0, 0, { s: 0.62 })}</g>
    <!-- ネコ体＋ミント色エプロン -->
    <ellipse cx="-16" cy="36" rx="44" ry="44" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -44 12 L 12 12 L 20 72 Q -16 84 -52 72 Z" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-30" y="34" width="28" height="20" rx="6" fill="#fff" stroke="${C.accent}" stroke-width="3"/>
    <!-- ネコ頭 -->
    <g transform="translate(-16 -24)">
      <path d="M -32 -14 L -38 -48 L -10 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 32 -14 L 38 -48 L 10 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="0" cy="0" rx="42" ry="34" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
      <circle cx="-14" cy="-4" r="5" fill="#4a3529"/><circle cx="14" cy="-4" r="5" fill="#4a3529"/>
      <path d="M -10 10 Q -5 16 0 10 Q 5 16 10 10" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <!-- キラキラ -->
    <g opacity="${sp.toFixed(2)}" fill="${C.gold}">
      <path d="M -86 -42 L -80 -28 L -66 -22 L -80 -16 L -86 -2 L -92 -16 L -106 -22 L -92 -28 Z"/>
      <path d="M 88 -48 L 92 -38 L 102 -34 L 92 -30 L 88 -20 L 84 -30 L 74 -34 L 84 -38 Z"/>
    </g>
  </g>`;
}

// クイズ2番アイコン：ネコをなでてハートが出る
function iconQuiz2(cx, cy, t, s = 1) {
  const petX = Math.sin(t * 4) * 10;
  const hY = Math.sin(t * 3.2) * 6;
  const heart = (x, y, sc) => `<path d="M 0 12 C -16 0 -22 -14 -10 -20 C -2 -24 0 -14 0 -12 C 0 -14 2 -24 10 -20 C 22 -14 16 0 0 12 Z" fill="#f0788c" transform="translate(${x} ${y}) scale(${sc})"/>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 丸くなって喜ぶネコ -->
    <ellipse cx="0" cy="36" rx="68" ry="38" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5"/>
    <g transform="translate(-30 16)">
      <path d="M -26 -18 L -32 -46 L -8 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 26 -18 L 32 -46 L 8 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="0" cy="0" rx="36" ry="28" fill="#fff5e4" stroke="#4a3529" stroke-width="4"/>
      <path d="M -18 -2 Q -11 -10 -4 -2 M 4 -2 Q 11 -10 18 -2" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="-20" cy="8" rx="6" ry="4" fill="#f4a298" opacity="0.7"/>
      <ellipse cx="20" cy="8" rx="6" ry="4" fill="#f4a298" opacity="0.7"/>
    </g>
    <!-- なでなでするやさしい手 -->
    <g transform="translate(${(16 + petX).toFixed(1)} -22)">
      <path d="M 74 -20 L 14 -6 C -14 0 -20 18 4 22 L 42 18 L 78 6 Z" fill="#fbd7ba" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    </g>
    <!-- ハート -->
    ${heart(-72, -38 + hY, 0.95)}
    ${heart(66, -46 - hY, 0.72)}
    ${heart(-14, -58 + hY * 0.6, 0.62)}
  </g>`;
}

// クイズ3番アイコン：渦巻き目の超忙しい人＋首をかしげる猫「ニャー」
function iconQuiz3(cx, cy, t, s = 1) {
  const wave = Math.sin(t * 10) * 14;
  const tilt = Math.sin(t * 2.5) * 7 + 8;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：渦巻き目のいそがしい人 -->
    <g transform="translate(-52 14)">
      <path d="M -28 60 L -22 8 Q 0 0 22 8 L 28 60 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <!-- ばたばた腕 -->
      <path d="M -22 18 L -52 ${(-12 + wave).toFixed(1)}" stroke="#fbd7ba" stroke-width="14" stroke-linecap="round"/>
      <path d="M -22 18 L -52 ${(-12 + wave).toFixed(1)}" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <path d="M 22 18 L 50 ${(-12 - wave).toFixed(1)}" stroke="#fbd7ba" stroke-width="14" stroke-linecap="round"/>
      <path d="M 22 18 L 50 ${(-12 - wave).toFixed(1)}" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <!-- 頭 -->
      <circle cx="0" cy="-24" r="32" fill="#fbd7ba" stroke="#4a3529" stroke-width="4"/>
      <path d="M -32 -28 Q 0 -64 32 -28 Q 16 -40 0 -38 Q -16 -40 -32 -28 Z" fill="#4a3529"/>
      <!-- 渦巻き目 -->
      <g fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round">
        <path d="M -12 -24 m -6 0 a 6 6 0 1 1 12 0 a 3.5 3.5 0 1 1 -7 0"/>
        <path d="M 12 -24 m -6 0 a 6 6 0 1 1 12 0 a 3.5 3.5 0 1 1 -7 0"/>
      </g>
      <ellipse cx="0" cy="-8" rx="8" ry="6" fill="${C.redUi}"/>
      <!-- あわてマーク -->
      <path d="M -42 -58 L -34 -46 M 42 -58 L 34 -46" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- 右：首をかしげるネコ＋「ニャー」 -->
    <g transform="translate(62 28)">
      <ellipse cx="0" cy="24" rx="28" ry="30" fill="#f3be7a" stroke="#4a3529" stroke-width="4"/>
      <g transform="translate(0 -16) rotate(${tilt.toFixed(1)})">
        <path d="M -24 -12 L -28 -38 L -8 -22 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M 24 -12 L 28 -38 L 8 -22 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
        <ellipse cx="0" cy="0" rx="30" ry="24" fill="#fff5e4" stroke="#4a3529" stroke-width="3.8"/>
        <circle cx="-10" cy="-2" r="4" fill="#4a3529"/><circle cx="10" cy="-2" r="4" fill="#4a3529"/>
        <path d="M -6 8 Q 0 14 6 8" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- ちいさな「ニャー」吹き出し -->
      <rect x="-8" y="-92" width="76" height="36" rx="18" fill="#fff" stroke="${C.gold}" stroke-width="3.5"/>
      ${text(30, -73, 'ニャー', { size: 20, w: 900, fill: C.ink })}
    </g>
  </g>`;
}

// 人間の手の図解SVG（おやゆび対向ハイライト → ほうきをギュッと握る！）
function humanHandDemoSvg(cx, cy, t, { highlight = 0, grip = 0 } = {}) {
  const pulse = 1 + Math.sin(t * 5) * 0.06;
  let out = `<g transform="translate(${cx} ${cy})">`;

  if (grip < 0.5) {
    // 開いた手：親指と4本の指が向かい合う構造を見せる
    const op = 1 - grip * 2;
    out += `<g opacity="${clamp(op).toFixed(2)}">
      <!-- 手のひら＆4本の指（右側） -->
      <path d="M -40 120 L -44 20 C -44 -26 60 -26 68 18 L 60 120 Z" fill="#fbd7ba" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
      <!-- 4本の指 -->
      <rect x="-34" y="-82" width="24" height="94" rx="12" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-8" y="-98" width="24" height="106" rx="12" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="18" y="-90" width="24" height="98" rx="12" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="44" y="-68" width="22" height="82" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <!-- 親指（左側から向かい合う！強調ハイライト付き） -->
      ${highlight > 0.05 ? `<ellipse cx="-82" cy="10" rx="${(52 * pulse).toFixed(1)}" ry="${(52 * pulse).toFixed(1)}" fill="${C.gold}" opacity="${(0.32 * highlight).toFixed(2)}"/>` : ''}
      <g transform="translate(-50 40) rotate(-38)">
        <rect x="-15" y="-86" width="30" height="92" rx="15" fill="${mix('#fbd7ba', '#ffe3a8', highlight * 0.65)}" stroke="${highlight > 0.2 ? C.redUi : '#4a3529'}" stroke-width="${lerp(4.5, 6.5, highlight).toFixed(1)}"/>
      </g>
      <!-- 向かい合う矢印 -->
      ${highlight > 0.05 ? arrow(-84, -42, -32, -56, { color: C.redUi, width: 8, head: 18, progress: highlight, curve: -24 }) : ''}
      ${highlight > 0.05 ? arrow(-28, -28, -72, -14, { color: C.accent, width: 8, head: 18, progress: highlight, curve: -18 }) : ''}
      <!-- ラベル -->
      ${highlight > 0.1 ? g(badge('おやゆび', { fill: C.redUi, size: 26, pad: 18 }), { x: -194, y: 16, o: highlight }) : ''}
      ${highlight > 0.1 ? g(badge('4ほんの ゆび', { fill: C.accent, size: 24, pad: 16 }), { x: 172, y: -46, o: highlight }) : ''}
      ${highlight > 0.2 ? g(text(0, 0, 'むかいあう！', { size: 30, w: 900, fill: C.redUi }), { x: -182, y: -56, o: highlight }) : ''}
    </g>`;
  }

  if (grip > 0.05) {
    // ギュッと握る状態：ほうき＋クレヨンをしっかりキャッチ！
    const k = clamp((grip - 0.15) / 0.85);
    const sq = 1 + Math.sin(k * Math.PI) * 0.06;
    out += `<g opacity="${clamp(grip * 1.6).toFixed(2)}" transform="scale(${sq.toFixed(3)})">
      <!-- ほうき（しっかり握られている） -->
      ${broomSvg(0, 2, { rot: -14, s: 0.92 })}
      <!-- 後ろの手のひら -->
      <ellipse cx="14" cy="-16" rx="44" ry="48" fill="#f3c5a2" stroke="#4a3529" stroke-width="4.5"/>
      <!-- 前からギュッと包む4本の指 -->
      <rect x="-24" y="-56" width="66" height="22" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-26" y="-32" width="70" height="22" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-24" y="-8" width="66" height="22" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-18" y="16" width="58" height="20" rx="10" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <!-- 反対側からガッチリ押さえる親指！ -->
      <g transform="translate(-32 -44) rotate(24)">
        <rect x="-14" y="-12" width="62" height="26" rx="13" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="5.5"/>
      </g>
      <!-- となりにクレヨンも -->
      ${crayonSvg(168, 22, { rot: 14, s: 0.72, col: C.blueUi })}
      <!-- ギュッ！アクション -->
      ${g(`<path d="M -78 -72 L -60 -58 M -90 -42 L -68 -40 M -82 -10 L -62 -20" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>` +
        badge('ギュッ！', { fill: C.gold, color: C.ink, size: 30, pad: 22 }), { x: -162, y: -42, o: k })}
      ${g(badge('しっかり つかめる！', { fill: C.accent, size: 28, pad: 22 }), { x: 145, y: -90, o: k })}
    </g>`;
  }

  out += `</g>`;
  return out;
}

// チャレンジ①用：おやゆびを手のひらにかくす手イラスト
function handTuckThumbSvg(cx, cy, t, s = 1) {
  // 親指がゆっくり手のひら側へ折りたたまれるループアニメ
  const fold = 0.5 + 0.5 * Math.sin(t * 2.2 - 0.6);
  const thumbAng = lerp(-36, 46, eio(fold));
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 手のひら -->
    <path d="M -44 86 L -48 6 C -48 -32 54 -32 62 6 L 54 86 Z" fill="#fbd7ba" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <!-- まっすぐ伸ばした4本の指 -->
    <rect x="-38" y="-82" width="22" height="88" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-13" y="-96" width="22" height="100" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="12" y="-88" width="22" height="92" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="37" y="-68" width="20" height="76" rx="10" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 折りたたまれる親指 -->
    <g transform="translate(-44 36) rotate(${thumbAng.toFixed(1)})">
      <rect x="-14" y="-76" width="28" height="82" rx="14" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="5"/>
    </g>
    <!-- 折りたたむ方向の矢印 -->
    ${arrow(-104, -18, -10, 26, { color: C.redUi, width: 8, head: 18, curve: -36, dashed: '10 8' })}
    ${text(-124, -48, 'かくす！', { size: 28, w: 900, fill: C.redUi })}
  </g>`;
}

// チャレンジ②用：4本指だけでコップとクレヨンを持とうとしてグラグラ！
function fourFingerChallengeSvg(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 7) * 9;
  const cupDrop = Math.abs(Math.sin(t * 3.5)) * 10;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- カラフルコップ（グラグラ） -->
    <g transform="translate(-52 ${(22 + cupDrop).toFixed(1)}) rotate(${wob.toFixed(1)})">
      <path d="M -36 -38 L 36 -38 L 28 42 L -28 42 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 32 -24 Q 58 -16 48 12 Q 42 26 28 24" fill="none" stroke="${C.blueUi}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 32 -24 Q 58 -16 48 12 Q 42 26 28 24" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="2" r="14" fill="${C.gold}"/>
    </g>
    <!-- 親指を隠した4本指の手が上からつまもうとしている -->
    <g transform="translate(-52 -46) rotate(${(-wob * 0.4).toFixed(1)})">
      <rect x="-36" y="-26" width="72" height="36" rx="16" fill="#fbd7ba" stroke="#4a3529" stroke-width="4"/>
      <rect x="-32" y="2" width="14" height="38" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-14" y="4" width="14" height="40" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="4" y="4" width="14" height="40" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="22" y="2" width="14" height="36" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- クレヨン（コロコロ） -->
    ${crayonSvg(96, 36, { rot: 68 + wob, s: 0.85, col: C.redUi })}
    <!-- 汗＆むずかしいラベル -->
    <path d="M 28 -44 Q 36 -56 38 -38 Q 38 -28 28 -30 Q 20 -34 28 -44 Z" fill="${C.blueUi}"/>
    ${badge('むずかしい〜！', { fill: C.redSoft, color: C.redUi, size: 24, pad: 16 }).replace('<rect', '<g transform="translate(115 -48)"><rect') + '</g>'}
  </g>`;
}

// 親指ピンチ図解（meaning右カード用：えんぴつ＆おはし）
function thumbPinchMiniSvg(cx, cy, t) {
  const s = 1 + Math.sin(t * 3.5) * 0.03;
  return `<g transform="translate(${cx} ${cy}) scale(${s.toFixed(3)})">
    <!-- 左：えんぴつをピンチ -->
    <g transform="translate(-165 0)">
      <rect x="-142" y="-36" width="284" height="72" rx="18" fill="${C.accentSoft}" opacity="0.65"/>
      <g transform="translate(-68 2) rotate(-24)">
        <rect x="-38" y="-7" width="68" height="14" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
        <polygon points="30,-7 48,0 30,7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="41,-2.5 48,0 41,2.5" fill="#4a3529"/>
      </g>
      <circle cx="-64" cy="9" r="11" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="3"/>
      <circle cx="-48" cy="-8" r="9.5" fill="#fbd7ba" stroke="#4a3529" stroke-width="2.8"/>
      ${text(58, 2, 'えんぴつ', { size: 25, w: 900, fill: C.ink })}
    </g>
    <!-- 右：おはしをピンチ -->
    <g transform="translate(165 0)">
      <rect x="-142" y="-36" width="284" height="72" rx="18" fill="${C.goldSoft}" opacity="0.75"/>
      <g transform="translate(-72 0)">
        <line x1="-44" y1="-14" x2="30" y2="1" stroke="#9a5c2a" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="-44" y1="14" x2="30" y2="7" stroke="#9a5c2a" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="40" cy="4" r="8" fill="${C.accent}"/>
      </g>
      <circle cx="-78" cy="4" r="10.5" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="3"/>
      ${text(56, 2, 'おはし', { size: 25, w: 900, fill: C.ink })}
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // メインのタイトルカード（大きめふりがな付き）
    out += pop(card(1260, 305, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの いいまわし', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: 0, y: -112 }) +
      rubyText(0, 24, '「猫の手も借りたい」', 'ねこのてもかりたい', { size: 86, rubySize: 32, fill: C.accent }) +
      text(0, 114, 'ほんとうに ネコが おてつだい できるのかな？', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 920, 298);

    // 右上の「？」吹き出し
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.2, 1650, 232);

    // 右下エリア：山積みのお皿・洗濯物・おもちゃ＋毛づくろいするマイペース猫
    out += pop(
      card(680, 310, { fill: '#fff7e8', stroke: C.goldSoft, sw: 6 }) +
      busyPileSvg(-132, 32, t, 0.92) +
      catLickingSvg(184, 30, t, 0.92),
      t, cue(0) + 0.5, 1460, 650);

    // 左下エリア：うさぎのみみ（S）が登場して質問！
    out += kidShow('S', t, 285, 835, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 700, 645, 355, 655, 42);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：ほんとうの いみは どれかな？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'ネコは きようだから', 'てつだうと すぐ おわる', 'おてつだい めいじん？', iconQuiz1(0, -56, t, 0.96)],
      ['2', 'いそがしい ときは', 'ネコを なでて やすむ', 'ふわふわ きゅうけい？', iconQuiz2(0, -56, t, 0.96)],
      ['3', 'やくに たたないけど', 'かりたいくらい いそがしい', 'おおげさな たとえ？', iconQuiz3(0, -56, t, 0.94)],
    ];
    cards.forEach(([num, line1, line2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 370 + i * 590, cy = 468;
      const inner = card(530, 442, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-202" cy="-162" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-202, -160, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 74, line1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 124, line2, { size: 34, w: 900, fill: active ? C.redUi : C.ink }) +
        text(0, 178, sub, { size: 26, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 796, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. にんげんの て vs ネコの て 比較図解 ----------
SCENES.push({
  id: 'hand_compare',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('にんげんの て  vs  ネコの て', { fill: C.blueUi, size: 38, pad: 34 }), t, 0.2, 960, 146);

    // 左カード：人間の手（親指の対向 → ギュッと握る）
    const hlThumb = eo(prog(t, cue(1) + 0.3, 1.0));
    const doGrip = eio(prog(t, cue(2) + 0.2, 1.0));
    const leftInner = card(740, 490, { fill: '#fff', stroke: C.accentSoft, sw: 7 }) +
      g(badge('にんげんの て', { fill: C.accent, size: 30, pad: 26 }), { x: 0, y: -195 }) +
      humanHandDemoSvg(0, 16, t, { highlight: hlThumb, grip: doGrip }) +
      text(0, 200, doGrip > 0.5 ? 'ほうきも クレヨンも ギュッと つかめる！' : 'おやゆびが ほかの ゆびと むかいあうよ', { size: 28, w: 900, fill: C.accent });
    out += pop(leftInner, t, cue(1) - 0.2, 500, 442);

    // 右カード：猫の手（ぷにぷに肉球 → ほうきツルッ！ → ゴロンと昼寝）
    const showPaw = prog(t, cue(3) - 0.1, 0.5);
    const slipP = prog(t, cue(4) + 0.8, 1.6);
    const napP = eio(prog(t, cue(5) + 0.3, 0.9));

    let rightVisual = '';
    // ぷにぷに肉球フェーズ〜ほうきがすべるフェーズ
    const pawOp = 1 - napP;
    if (pawOp > 0.02) {
      let pv = '';
      // 猫の肉球（すべる直前にちょっと傾く）
      const pawRot = slipP > 0 && slipP < 0.7 ? Math.sin(slipP * Math.PI * 3) * 8 : 0;
      pv += catPawSvg(-20, 24, { s: 1.25, rot: pawRot });
      if (slipP <= 0.05) {
        // 肉球ぷにぷにキラキラ
        pv += g(badge('ぷにぷに にくきゅう', { fill: '#f398a0', color: '#fff', size: 26, pad: 20 }), { x: 168, y: -96, o: showPaw });
        pv += `<circle cx="-126" cy="-54" r="9" fill="${C.gold}" opacity="0.8"/>
               <circle cx="102" cy="-34" r="7" fill="${C.gold}" opacity="0.8"/>`;
      }
      // ほうきが近づいてツルッと床にすべり落ちる！
      const broomEnter = eo(prog(t, cue(4), 0.7));
      if (broomEnter > 0.01) {
        const bx = lerp(240, 20, broomEnter) + eo(slipP) * 95;
        const by = lerp(-40, 12, broomEnter) + Math.pow(slipP, 1.7) * 145;
        const brot = lerp(-18, -10, broomEnter) + eo(slipP) * 96;
        pv += broomSvg(bx, by, { rot: brot, s: 0.84 });
      }
      if (slipP > 0.18) {
        const sOp = clamp((slipP - 0.18) / 0.25);
        pv += g(
          `<path d="M 65 -28 Q 112 -8 124 44" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>` +
          g(badge('ツルッ！', { fill: C.redUi, size: 32, pad: 22 }), { x: 178, y: -92 }),
          { o: sOp }
        );
      }
      rightVisual += `<g opacity="${pawOp.toFixed(2)}">${pv}</g>`;
    }
    // お昼寝フェーズ（落ちたほうき＋ゴロンと眠る猫）
    if (napP > 0.02) {
      let nv = '';
      nv += broomSvg(-125, 118, { rot: 82, s: 0.80 });
      nv += catSleepingSvg(58, 42, t, { s: 1.32, showZ: true, zCol: C.blueUi });
      nv += g(badge('ゴロンと おひるね…', { fill: C.blueUi, size: 26, pad: 20 }), { x: -158, y: -74, o: napP });
      rightVisual += `<g opacity="${napP.toFixed(2)}">${nv}</g>`;
    }

    const rightCaption = napP > 0.5
      ? 'おてつだいは むずかしいね！'
      : slipP > 0.2
        ? 'ツルッと すべって おちちゃった！'
        : 'ピンクの にくきゅうが とっても かわいい';

    const rightInner = card(740, 490, { fill: '#fff', stroke: C.redSoft, sw: 7 }) +
      g(badge('ネコの て', { fill: C.redUi, size: 30, pad: 26 }), { x: 0, y: -195 }) +
      rightVisual +
      text(0, 200, rightCaption, { size: 28, w: 900, fill: C.redUi });
    out += pop(rightInner, t, cue(3) - 0.2, 1345, 442);

    // しばいぬのまめ（B）が右下から登場！
    out += kidShow('B', t, 1795, 838, { s: 0.50, start: cue(5) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1390, 762, 1735, 725, 36);
    return out;
  },
});

// ---------- 4. ことばのひみつ＆親も「へえ！」（S→K登場） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ ＆ おとなも「へえ！」', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 140);

    // 左カード：ユーモアたっぷりの大げさなたとえ（下端 y=612 にして下のキャラと完全に分離）
    const leftCard = card(780, 418, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ユーモア たっぷりの たとえ', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -160 }) +
      // かわいいミニ図解（大忙しマーク → ネコのて）
      `<g transform="translate(0 -66)">
        <rect x="-272" y="-34" width="248" height="68" rx="18" fill="${C.redSoft}"/>
        ${text(-148, 2, 'ちょう いそがしい！', { size: 24, w: 900, fill: C.redUi })}
        ${arrow(-8, 0, 62, 0, { color: C.ochre, width: 8, head: 18, progress: eo(prog(t, cue(1), 0.8)) })}
        <g transform="translate(136 2)">${catPawSvg(0, 0, { s: 0.46 })}</g>
        ${text(234, 2, 'ネコの て', { size: 26, w: 900, fill: C.ink })}
      </g>` +
      text(0, 20, 'ふだんなら たのまない ネコの て まで', { size: 31, w: 700, fill: C.ink }) +
      text(0, 66, 'かりたいくらい', { size: 31, w: 700, fill: C.ink }) +
      text(0, 122, '「とっても いそがしい！」', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 174, 'えどじだいから つかわれている ことばだよ', { size: 25, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 510, 403);

    // 右カード：親も「へえ！」豆知識（対向性母指）
    const rightCard = card(780, 418, { fill: '#fff', stroke: C.accentSoft, sw: 8 }) +
      g(badge('おやゆびの ひみつ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -160 }) +
      rubyText(0, -60, '対向性母指', 'たいこうせいぼし', { size: 52, rubySize: 22, fill: C.accent }) +
      thumbPinchMiniSvg(0, 30, t) +
      text(0, 114, 'にんげんの おやゆびは ほかの ゆびと むかいあうよ', { size: 27, w: 700, fill: C.ink }) +
      text(0, 162, 'だから えんぴつも おはしも ギュッと にぎれる！', { size: 28, w: 900, fill: C.ochre });
    out += pop(rightCard, t, cue(2) - 0.1, 1410, 403);

    // うさぎのみみ（S）が左下に登場（耳の先端 y=858-508*0.43=640 > カード下端 612！）
    out += kidShow('S', t, 200, 858, { s: 0.43, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('S', 595, 756, 262, 732, 38);

    // ふくろうのはかせ（K）が右下に登場！
    out += kidShow('K', t, 1715, 848, { s: 0.58, start: cue(4) + 0.3, n: 1, bubble: false });
    out += talkBubble('K', 1305, 745, 1650, 732, 38);
    return out;
  },
});

// ---------- 5. せいかい と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // Part A：せいかい発表（3番！）
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1440, 210, { stroke: C.accentSoft, sw: 6 }) +
        `<circle cx="-620" cy="0" r="54" fill="${C.accent}"/>` +
        text(-620, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        catPawSvg(-470, 8, { s: 0.82 }) +
        text(-370, -26, 'ネコの ては やくに たたないけど、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-370, 34, 'それでも かりたいくらい ちょう いそがしい！', { size: 42, w: 900, anchor: 'start', fill: C.redUi }),
        t, 0.2, 960, 355);
      // 3番の丸（960 - 620 = 340, 355）の中心にぴったり合わせて「せいかい！」の赤丸
      const ring = prog(t, 0.65, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -130, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 340, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['ネコのては ぷにぷに', C.redUi],
        ['それでも かりたいくらい いそがしい', C.accent],
        ['おやゆびは すごい！', C.gold],
      ], t, 960, 625, { size: 34, gap: 30, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    // Part B：きょうのチャレンジ！
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 160);
      // チャレンジ①：おやゆびを手のひらにかくす
      b += pop(card(740, 440, { stroke: C.blueSoft, sw: 7 }) +
        handTuckThumbSvg(18, -44, t, 1.18) +
        text(0, 96, '① おやゆびを てのひらに', { size: 36, w: 900, fill: C.ink }) +
        text(0, 150, 'かくしてみよう！', { size: 38, w: 900, fill: C.accent }),
        t, cue(2), 535, 475);
      // チャレンジ②：のこりの4本でコップやクレヨンを持てるか試そう
      b += pop(card(740, 440, { stroke: C.redSoft, sw: 7 }) +
        fourFingerChallengeSvg(0, -44, t, 1.12) +
        text(0, 96, '② のこりの 4ほんで コップや', { size: 34, w: 900, fill: C.ink }) +
        text(0, 150, 'クレヨンを もてるか ためそう！', { size: 34, w: 900, fill: C.redUi }),
        t, cue(3), 1385, 475);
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
      t, 0.3, 960, 345);
    out += g(badge(EPISODE_NO + ' ｜ ねこのてもかりたい', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 448, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 542, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, 'さんこうしりょう・しゅってんは がいようらんに まとめています', { size: 30, w: 700, fill: '#cce7dc' }), { x: 960, y: 668, o: prog(t, 1.5, 0.5) });

    // 下の中央にちょこんとお昼寝する小さなネコ
    out += pop(catSleepingSvg(0, 0, t, { s: 1.0, showZ: true, zCol: '#e8f5ef' }), t, 1.3, 1020, 945);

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
