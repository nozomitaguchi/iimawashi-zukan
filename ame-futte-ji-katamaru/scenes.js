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
const TOPIC = '雨降って地固まる';
const EPISODE_NO = 'No.033';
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
// みぢかなことば図鑑 第33話：「雨降って地固まる」って、あめがふるとどうして地面がかたくなるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第33話 専用のSVGパーツ ----------

// かわいい雨雲＋降りそそぐ雨つぶ
function rainCloudSvg(cx, cy, t, { s = 1, raining = true } = {}) {
  let drops = '';
  if (raining) {
    for (let i = 0; i < 6; i++) {
      const ph = (t * 2.2 + i * 0.37) % 1;
      const dx = -64 + i * 26;
      const dy = 28 + ph * 68;
      const o = Math.sin(ph * Math.PI);
      drops += `<path d="M ${dx} ${(dy - 10).toFixed(1)} Q ${dx + 6} ${dy.toFixed(1)} ${dx} ${(dy + 8).toFixed(1)} Q ${dx - 6} ${dy.toFixed(1)} ${dx} ${(dy - 10).toFixed(1)} Z" fill="${C.blueUi}" opacity="${o.toFixed(2)}"/>`;
    }
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${drops}
    <path d="M -78 16 C -98 16 -104 -14 -78 -20 C -74 -52 -32 -64 -8 -44 C 12 -66 60 -56 64 -24 C 94 -20 96 16 70 16 Z" fill="#9fb6c8" stroke="#4a5d6e" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="-26" cy="-22" rx="22" ry="12" fill="#bdd0df" opacity="0.6"/>
  </g>`;
}

// にこにこ太陽
function sunSvg(cx, cy, t, { s = 1 } = {}) {
  const rot = (t * 18) % 360;
  let rays = '';
  for (let i = 0; i < 8; i++) {
    rays += `<line x1="0" y1="-48" x2="0" y2="-66" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 45 + rot})"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle r="54" fill="${C.gold}" opacity="0.18"/>
    ${rays}
    <circle r="38" fill="#f7c443" stroke="#b87d14" stroke-width="4.5"/>
    <circle cx="-12" cy="-5" r="3.5" fill="#4a3529"/>
    <circle cx="12" cy="-5" r="3.5" fill="#4a3529"/>
    <path d="M -10 8 Q 0 18 10 8" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// にじのアーチ
function rainbowSvg(cx, cy, { s = 1, progress = 1 } = {}) {
  const cols = ['#e87461', '#f3b34c', '#6ab57c', '#5ca9d6'];
  let arcs = '';
  cols.forEach((col, i) => {
    const r = 104 - i * 13;
    const len = Math.PI * r;
    arcs += `<path d="M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${(len * (1 - clamp(progress))).toFixed(1)}"/>`;
  });
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${arcs}</g>`;
}

// 砂つぶ拡大断面ボックス（mode: 'loose' | 'wet' | 'packed'）
function soilZoomBox(cx, cy, t, mode, pAnim = 1) {
  const W = 408, H = 224;
  // 大きな砂つぶ（基本座標：ゆるい配置 vs ぎゅっと詰まった配置）
  const bigLoose = [
    [-142, -56, 26], [-56, -64, 24], [38, -58, 27], [132, -52, 24],
    [-112, 8, 25], [-16, 4, 28], [86, 10, 25], [156, 24, 21],
    [-148, 66, 23], [-58, 70, 26], [34, 68, 24], [122, 70, 25],
  ];
  const bigPacked = [
    [-142, -8, 26], [-86, -12, 24], [-30, -8, 27], [28, -10, 24], [84, -8, 25], [140, -6, 24],
    [-114, 40, 25], [-56, 42, 28], [4, 42, 25], [60, 42, 24], [116, 44, 25],
    [-148, 82, 23], [-84, 84, 26], [-22, 84, 24], [38, 84, 25], [96, 84, 24], [148, 82, 21],
  ];
  // 細かい砂つぶ
  const smallLoose = [
    [-98, -76, 10], [8, -78, 9], [92, -74, 11], [-66, -24, 10], [34, -22, 9], [120, -14, 10],
    [-156, 24, 9], [-58, 30, 10], [44, 34, 10], [108, 40, 9],
  ];
  const smallPacked = [
    [-114, 14, 11], [-58, 14, 10], [-2, 16, 11], [54, 16, 10], [112, 16, 11],
    [-144, 58, 10], [-86, 62, 11], [-28, 62, 10], [30, 62, 11], [86, 62, 10],
  ];

  let bg = '#fbf2df';
  let extra = '';
  let grains = '';
  const k = eo(clamp(pAnim));

  if (mode === 'loose') {
    bg = '#fbf2df';
    // すきまの空気マーク（点線の丸）
    const gaps = [[-96, -34], [-4, -36], [88, -32], [-104, 44], [36, 38], [136, 44]];
    gaps.forEach(([gx, gy], i) => {
      const dy = Math.sin(t * 2.5 + i) * 3;
      extra += `<circle cx="${gx}" cy="${(gy + dy).toFixed(1)}" r="15" fill="#fff" stroke="#c8b99c" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.85"/>`;
    });
    bigLoose.forEach(([gx, gy, r], i) => {
      const wob = Math.sin(t * 3 + i * 1.3) * 2.5;
      grains += `<circle cx="${(gx + wob).toFixed(1)}" cy="${gy}" r="${r}" fill="#c9955e" stroke="#6b4827" stroke-width="3.5"/>`;
    });
    smallLoose.forEach(([gx, gy, r], i) => {
      const wob = Math.cos(t * 3 + i) * 2;
      grains += `<circle cx="${(gx + wob).toFixed(1)}" cy="${gy}" r="${r}" fill="#dfb47c" stroke="#6b4827" stroke-width="2.5"/>`;
    });
  } else if (mode === 'wet') {
    bg = '#d4ecf8';
    // しみこむ青い水の波紋
    extra += `<rect x="${-W / 2}" y="${(-H / 2 + lerp(160, 26, k)).toFixed(1)}" width="${W}" height="${H}" fill="#9fd3ee" opacity="0.55"/>`;
    // 粒が少し下に沈みながら隙間へ移動
    bigLoose.forEach(([gx, gy, r], i) => {
      const ny = gy + k * 24;
      grains += `<circle cx="${gx}" cy="${ny.toFixed(1)}" r="${r}" fill="#b57f48" stroke="#5a3b1e" stroke-width="3.5"/>`;
    });
    smallLoose.forEach(([gx, gy, r], i) => {
      const target = smallPacked[i % smallPacked.length];
      const nx = lerp(gx, target[0], k);
      const ny = lerp(gy, target[1], k);
      grains += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${r}" fill="#cfa064" stroke="#5a3b1e" stroke-width="2.5"/>`;
    });
    // 上から落ちる水しずく
    for (let i = 0; i < 5; i++) {
      const ph = (t * 2.4 + i * 0.25) % 1;
      const dx = -140 + i * 70;
      const dy = -102 + ph * 110;
      extra += `<circle cx="${dx}" cy="${dy.toFixed(1)}" r="6" fill="${C.blueUi}" opacity="${(1 - ph).toFixed(2)}"/>`;
    }
  } else {
    bg = '#f4e4c7';
    // 蒸発していく水のゆげ（↑）
    for (let i = 0; i < 4; i++) {
      const ph = (t * 1.1 + i * 0.28) % 1;
      const sx = -115 + i * 78;
      const sy = -36 - ph * 58;
      extra += `<path d="M ${sx} ${sy.toFixed(1)} Q ${sx + 9} ${(sy - 12).toFixed(1)} ${sx} ${(sy - 24).toFixed(1)}" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round" opacity="${(Math.sin(ph * Math.PI) * 0.75).toFixed(2)}"/>`;
    }
    // ぎゅぎゅっと詰まった砂つぶ（下がみっちり！）
    const floorY = lerp(-44, -22, k);
    extra += `<rect x="${-W / 2}" y="${floorY.toFixed(1)}" width="${W}" height="${(H / 2 - floorY).toFixed(1)}" fill="#d8b07c" opacity="0.5"/>`;
    bigPacked.forEach(([gx, gy, r], i) => {
      const start = bigLoose[i % bigLoose.length];
      const nx = lerp(start[0], gx, k);
      const ny = lerp(start[1], gy, k);
      grains += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${r}" fill="#a8703b" stroke="#4a311a" stroke-width="3.5"/>`;
    });
    smallPacked.forEach(([gx, gy, r]) => {
      grains += `<circle cx="${gx}" cy="${gy}" r="${r}" fill="#c79152" stroke="#4a311a" stroke-width="2.5"/>`;
    });
    // ぎゅっ！の矢印
    if (k > 0.5) {
      extra += `<path d="M -178 -62 L -138 -36 M 178 -62 L 138 -36" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>`;
      extra += text(0, -68, 'ぎゅぎゅっ！', { size: 30, w: 900, fill: C.accent });
    }
  }

  return `<g transform="translate(${cx} ${cy})">
    <clipPath id="soil_${mode}"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="20"/></clipPath>
    <rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="20" fill="${bg}"/>
    <g clip-path="url(#soil_${mode})">${extra}${grains}</g>
    <rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="20" fill="none" stroke="#6b4827" stroke-width="5"/>
  </g>`;
}

// どろだんごアイコン（チャレンジ用）
function mudBallSvg(cx, cy, { s = 1, solid = true } = {}) {
  if (!solid) {
    // かわいたサラサラ砂の山
    return `<g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="M -56 26 Q 0 -32 56 26 Z" fill="#e2be8a" stroke="#7a542d" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-36" cy="34" r="4" fill="#c99a5e"/>
      <circle cx="0" cy="38" r="3.5" fill="#c99a5e"/>
      <circle cx="40" cy="32" r="4.5" fill="#c99a5e"/>
      <circle cx="-18" cy="14" r="3" fill="#a87942"/>
      <circle cx="16" cy="10" r="3" fill="#a87942"/>
    </g>`;
  }
  // ぴかぴか丈夫などろだんご
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="34" rx="42" ry="10" fill="#dfd5c2"/>
    <circle cx="0" cy="0" r="34" fill="#a8703b" stroke="#4a311a" stroke-width="4.5"/>
    <ellipse cx="-11" cy="-11" rx="9" ry="5" fill="#e6c499" opacity="0.7" transform="rotate(-30 -11 -11)"/>
    <path d="M 38 -36 L 41 -28 L 49 -25 L 41 -22 L 38 -14 L 35 -22 L 27 -25 L 35 -28 Z" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1420, 344, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -128 }) +
      rubyText(0, 16, '「雨降って地固まる」', 'あめふって じかたまる', { size: 90, rubySize: 34, fill: C.accent }) +
      text(0, 118, 'あめが ふると、どうして じめんが かたくなるの？', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 336);

    // 左下：しばいぬのまめが登場！
    out += kidShow('B', t, 360, 832, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 668, 425, 678, 40);

    // 右下：雨雲→太陽＆虹＋しっかり地面ミニ風景
    out += pop(
      `<ellipse cx="1465" cy="768" rx="290" ry="42" fill="#d9c097" stroke="#7a542d" stroke-width="4"/>` +
      rainbowSvg(1475, 742, { s: 1.05, progress: prog(t, cue(2), 1.2) }) +
      rainCloudSvg(1315, 610, t, { s: 0.85, raining: true }) +
      sunSvg(1635, 595, t, { s: 0.88 }),
      t, cue(1) + 0.15, 0, 0);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：あめの あとに じめんが かたくなる わけは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 158);

    // 問題読み上げ中（選択肢が出るまでの空白を埋める）
    const introO = win(t, 0.45, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(
        rainCloudSvg(780, 425, t, { s: 1.25, raining: true }) +
        sunSvg(1145, 415, t, { s: 1.15 }) +
        `<rect x="610" y="575" width="700" height="76" rx="22" fill="#b8834b" stroke="#5a3b1e" stroke-width="5"/>` +
        text(960, 614, 'カチカチ！ どうして かな？', { size: 36, w: 900, fill: '#fffaf0' }) +
        text(960, 350, '？', { size: 120, w: 900, fill: C.redUi }),
        { o: introO }
      );
    }

    const cur = curLine();
    const cards = [
      ['1', 'こおりに なるから', 'つめたくて カチカチ', C.blueUi,
        `<rect x="-78" y="-76" width="156" height="96" rx="18" fill="#d9f0fc" stroke="${C.blueUi}" stroke-width="5"/>` +
        `<path d="M -42 -42 L 0 -10 L 42 -42 M 0 -64 L 0 4" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>` +
        text(0, 48, 'キーン！', { size: 28, w: 900, fill: C.blueUi })],
      ['2', 'すきまが ぎゅっとつまる', 'みずが はいって かわく！', C.accent,
        `<rect x="-88" y="-82" width="176" height="108" rx="18" fill="#f3dfc0" stroke="#6b4827" stroke-width="4.5"/>` +
        `<circle cx="-46" cy="-42" r="22" fill="#a8703b" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="0" cy="-42" r="22" fill="#a8703b" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="46" cy="-42" r="22" fill="#a8703b" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="-24" cy="-6" r="22" fill="#c79152" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="24" cy="-6" r="22" fill="#c79152" stroke="#4a311a" stroke-width="3"/>` +
        text(0, 50, 'ぎゅぎゅっ！', { size: 28, w: 900, fill: C.accent })],
      ['3', 'いわ だけに なるから', 'つちが ぜんぶ ながれる', C.ochre,
        `<path d="M -84 22 L -56 -56 L 10 -70 L 76 -38 L 88 22 Z" fill="#9ea3a8" stroke="#4a4e54" stroke-width="5" stroke-linejoin="round"/>` +
        text(0, 50, 'ゴツゴツ！', { size: 28, w: 900, fill: C.ochre })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 474;
      const inner = card(500, 424, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-154" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -152, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 108, l1, { size: 34, w: 900, fill: col }) +
        text(0, 158, l2, { size: 27, w: 700, fill: C.muted });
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

// ---------- 3. 動く比喩図解：砂つぶルーペ実験（3ステップ） ----------
SCENES.push({
  id: 'soil_lab',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('じめんの なかを ルーペで のぞいてみよう！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 140);

    // 導入（cue(0)）：おおきなルーペで地面をのぞくアニメ（空白をなくす）
    const introO = win(t, 0.3, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      const scanX = 960 + Math.sin(t * 2.4) * 70;
      out += g(
        `<rect x="460" y="540" width="1000" height="140" rx="28" fill="#d9b784" stroke="#6b4827" stroke-width="5"/>` +
        `<ellipse cx="960" cy="542" rx="460" ry="24" fill="#88b878"/>` +
        `<g transform="translate(${scanX.toFixed(1)} 475)">
          <line x1="95" y1="95" x2="188" y2="188" stroke="#6b4827" stroke-width="26" stroke-linecap="round"/>
          <circle r="132" fill="#fbf2df" stroke="${C.accent}" stroke-width="14"/>
          <circle cx="-46" cy="-26" r="24" fill="#c9955e" stroke="#6b4827" stroke-width="3"/>
          <circle cx="24" cy="-34" r="26" fill="#c9955e" stroke="#6b4827" stroke-width="3"/>
          <circle cx="-18" cy="34" r="25" fill="#c9955e" stroke="#6b4827" stroke-width="3"/>
          <circle cx="52" cy="30" r="22" fill="#dfb47c" stroke="#6b4827" stroke-width="3"/>
          <circle cx="-68" cy="36" r="14" fill="#dfb47c" stroke="#6b4827" stroke-width="2.5"/>
          <path d="M -86 -58 A 96 96 0 0 1 -26 -96" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.7"/>
        </g>`,
        { o: introO }
      );
    }

    // ステップ1：あめの まえ（ふわふわ・すきまがいっぱい）
    const c1 = card(484, 520, { fill: '#fff', stroke: C.ochreSoft, sw: 6 }) +
      g(badge('① あめの まえ', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -214 }) +
      text(0, -150, 'かわいた つち・すな', { size: 27, w: 900, fill: C.ink }) +
      soilZoomBox(0, -4, t, 'loose', 1) +
      text(0, 146, 'すきまが いっぱい！', { size: 30, w: 900, fill: C.ochre }) +
      text(0, 190, 'ふわふわ・くずれやすい', { size: 25, w: 700, fill: C.muted });
    out += pop(c1, t, cue(1) - 0.2, 340, 466);

    // 矢印 1 -> 2
    out += arrow(598, 466, 648, 466, { color: C.blueUi, width: 10, head: 22, progress: eo(prog(t, cue(2) - 0.3, 0.5)) });

    // ステップ2：あめが ふる（みずが しみこむ）
    const pWet = prog(t, cue(2), 2.5);
    const c2 = card(484, 520, { fill: '#f6fbff', stroke: C.blueUi, sw: 6 }) +
      g(badge('② あめが ふる', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -214 }) +
      rainCloudSvg(0, -152, t, { s: 0.52, raining: true }) +
      soilZoomBox(0, -4, t, 'wet', pWet) +
      text(0, 146, 'みずが すきまへ！', { size: 30, w: 900, fill: C.blueUi }) +
      text(0, 190, 'ちいさな つぶを はこぶよ', { size: 25, w: 700, fill: C.muted });
    out += pop(c2, t, cue(2) - 0.15, 908, 466);

    // 矢印 2 -> 3
    out += arrow(1166, 466, 1216, 466, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(3) - 0.2, 0.5)) });

    // ステップ3：おひさまで かわく（ぎゅぎゅっと つまる！）
    const pPack = prog(t, cue(4) - 0.3, 2.2);
    const c3 = card(484, 520, { fill: '#f5fcf8', stroke: C.accent, sw: 7 }) +
      g(badge('③ おひさまで かわく', { fill: C.accent, size: 26, pad: 20 }), { x: 0, y: -214 }) +
      sunSvg(0, -152, t, { s: 0.56 }) +
      soilZoomBox(0, -4, t, 'packed', pPack) +
      text(0, 146, 'ぎゅぎゅっと かたい！', { size: 31, w: 900, fill: C.accent }) +
      text(0, 190, 'まえより ずっと じょうぶ！', { size: 25, w: 700, fill: C.ink });
    out += pop(c3, t, cue(3) - 0.1, 1476, 466);

    // 画面右下：うさぎのみみが登場してびっくり！（カードと重ならない配置）
    out += kidShow('S', t, 1795, 845, { s: 0.50, start: cue(4) + 0.8, n: 0, bubble: false });
    out += talkBubble('S', 1475, 782, 1745, 725, 34);
    return out;
  },
});

// ---------- 4. 語源のひみつ＆親も「へえ！」（土の道＆なかなおり） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（つちの みち → なかなおり）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 146);

    // 左カード：けんか（あめ）→ なかなおり（はれ＆にじ）→ まえより なかよし！
    const leftCard = card(870, 580, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ひとの きもちに たとえると…', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -234 }) +
      // 導入（cue(0)..cue(2)）：空っぽに見せないようにことわざ提示
      g(
        rubyText(0, -12, '雨降って地固まる', 'あめふって じかたまる', { size: 74, rubySize: 28, fill: C.accent }) +
        text(0, 82, 'どんな ときに つかう ことわざ かな？', { size: 34, w: 900, fill: C.muted }),
        { o: win(t, cue(0) + 0.25, cue(2) - 0.15, 0.3) }
      ) +
      // 上段左：けんか・こまったこと（雨）
      g(
        card(355, 195, { fill: '#eef5fb', stroke: C.blueUi, sw: 5 }) +
        rainCloudSvg(0, -34, t, { s: 0.66, raining: true }) +
        text(0, 46, 'けんか や しっぱい', { size: 28, w: 900, fill: C.ink }) +
        text(0, 80, '（あめが ふる）', { size: 23, w: 700, fill: C.blueUi }),
        { x: -206, y: -76, o: prog(t, cue(2) - 0.1, 0.45) }
      ) +
      arrow(-14, -76, 36, -76, { color: C.gold, width: 10, head: 22, progress: eo(prog(t, cue(4) - 0.3, 0.5)) }) +
      // 上段右：はなしあって なかなおり（おひさま＆にじ）
      g(
        card(355, 195, { fill: '#fffdf3', stroke: C.gold, sw: 5 }) +
        rainbowSvg(-38, 12, { s: 0.58, progress: prog(t, cue(4) - 0.1, 0.8) }) +
        sunSvg(72, -36, t, { s: 0.56 }) +
        text(0, 46, 'はなしあって なかなおり', { size: 26, w: 900, fill: C.ink }) +
        text(0, 80, '（おひさまで かわく）', { size: 23, w: 700, fill: C.ochre }),
        { x: 214, y: -76, o: prog(t, cue(4) - 0.1, 0.45) }
      ) +
      arrow(0, 36, 0, 88, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(4) + 0.6, 0.5)) }) +
      // 下段：まえより もっと なかよし！
      g(
        card(740, 148, { fill: C.accentSoft, stroke: C.accent, sw: 6 }) +
        text(0, -24, 'まえより もっと なかよし・じょうぶに！', { size: 34, w: 900, fill: C.accent }) +
        text(0, 30, 'わるいことが おきた あとのほうが、かえって よくなるよ', { size: 25, w: 700, fill: C.ink }),
        { x: 0, y: 174, o: prog(t, cue(5) - 0.2, 0.45) }
      );
    out += pop(leftCard, t, cue(0), 535, 514);

    // 右上カード：親も「へえ！」まめちしき（昔の土の道：テキストと木を重ねない配置）
    const parentCard = card(760, 405, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」まめちしき', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -152 }) +
      text(0, -94, 'むかしは アスファルトではなく「つちの みち」', { size: 26, w: 900, fill: C.ink }) +
      // 土の道のミニイラスト
      `<path d="M -290 48 Q -100 22 100 36 Q 220 44 290 24 L 290 76 L -290 76 Z" fill="#cfa472" stroke="#6b4827" stroke-width="4"/>` +
      tree(-240, 50, 0.50, '#68a46c') +
      tree(245, 42, 0.48, '#599660') +
      sunSvg(0, -20, t, { s: 0.54 }) +
      text(0, 114, 'あめあがりに みちが しっかり かたまるのを', { size: 25, w: 700, fill: C.ink }) +
      text(0, 154, 'まいにちの くらしで みていたから うまれたよ', { size: 25, w: 700, fill: C.muted });
    out += pop(parentCard, t, cue(0) + 0.15, 1415, 412);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 840, { s: 0.60, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1305, 725, 1670, 722, 36);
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
        card(1420, 210) +
        `<circle cx="-615" cy="0" r="52" fill="${C.accent}"/>` +
        text(-615, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        mudBallSvg(-468, 2, { s: 0.95, solid: true }) +
        text(-355, -24, 'みずが すなつぶの すきまに はいって、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-355, 36, 'かわくときに ぎゅっと つまるから！', { size: 44, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.65, 0.5);
      // 正解の赤丸は「2」の丸の中心 (960 - 615 = 345, 360) にぴったり
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 345, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['みずが すきまを うめる', C.blueUi],
        ['かわくと ぎゅぎゅっと かたい', C.accent],
        ['けんかの あとも なかよし！', C.gold],
      ], t, 960, 622, { size: 35, gap: 28, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 158);
      // チャレンジカード1：すなばで どろだんご 実験
      b += pop(
        card(690, 365, { stroke: C.blueSoft, sw: 6 }) +
        mudBallSvg(-115, -62, { s: 1.0, solid: false }) +
        text(-115, 2, 'かわいた すな', { size: 22, w: 700, fill: C.muted }) +
        text(0, -60, 'VS', { size: 34, w: 900, fill: C.redUi }) +
        mudBallSvg(118, -68, { s: 1.0, solid: true }) +
        text(118, 2, 'みず＋すな', { size: 22, w: 900, fill: C.accent }) +
        text(0, 62, '① すなばで どろだんご くらべ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 118, 'すこし みずを まぜると ぎゅっと かたまるよ', { size: 25, w: 700, fill: C.muted }),
        t, cue(1) + 0.8, 555, 434);
      // チャレンジカード2：けんかしても なかなおり（虹と文字が重ならない配置）
      b += pop(
        card(690, 365, { stroke: C.accentSoft, sw: 6 }) +
        rainbowSvg(-25, -48, { s: 0.80, progress: 1 }) +
        sunSvg(145, -108, t, { s: 0.52 }) +
        g(badge('「ごめんね」「いいよ」', { fill: C.accentSoft, color: C.accent, size: 26, pad: 20 }), { x: 0, y: -4 }) +
        text(0, 62, '② けんかしても はなしあって なかなおり', { size: 29, w: 900, fill: C.ink }) +
        text(0, 118, 'あめの あとには きっと にじが でるよ！', { size: 25, w: 700, fill: C.muted }),
        t, cue(2) + 0.4, 1325, 434);
      // 右下：しばいぬのまめ登場！
      b += kidShow('B', t, 1730, 835, { s: 0.54, start: cue(3) + 0.3, n: 0, bubble: false });
      b += talkBubble('B', 1375, 712, 1675, 680, 35);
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
    out += g(badge(EPISODE_NO + ' ｜ あめふって じかたまる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
