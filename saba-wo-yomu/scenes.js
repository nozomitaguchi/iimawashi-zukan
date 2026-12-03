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
const TOPIC = 'サバを読む';
const EPISODE_NO = 'No.006';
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
// みぢかなことば図鑑 第6話：「サバを読む」って、どうしてサバなの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第6話 専用のSVGパーツ ----------

// かわいいサバのイラスト（めがね・本・しまもよう「123」・スピード線・鮮度変化に対応）
function mackerelSvg(x, y, {
  s = 1, rot = 0, dir = 1, wag = 0,
  glasses = false, book = false, sweat = false, dizzy = false,
  stripes123 = false, speedLines = false, freshness = 1,
} = {}) {
  const f = clamp(freshness);
  const backCol = mix('#889286', '#2b739e', f);
  const stripeCol = mix('#5e665c', '#184b6e', f);
  const bellyCol = mix('#d6dad0', '#ecf6fb', f);
  const finCol = mix('#7b8579', '#3f8bb8', f);
  let inner = '';

  // スピード線（クイズ3番：泳ぐのが速すぎるサバ）
  if (speedLines) {
    inner += `<g stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round" opacity="0.72">
      <line x1="-150" y1="-34" x2="-92" y2="-34"/>
      <line x1="-168" y1="0" x2="-104" y2="0"/>
      <line x1="-144" y1="34" x2="-88" y2="34"/>
    </g>`;
  }

  // しっぽ（ゆらゆら動く）
  inner += `<g transform="translate(-82 0) rotate(${wag.toFixed(1)})">
    <path d="M 6 0 L -32 -32 Q -20 0 -32 32 Z" fill="${finCol}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
  </g>`;

  // 背びれ・腹びれ
  inner += `<path d="M -26 -38 Q 2 -62 28 -36 Z" fill="${finCol}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
  inner += `<path d="M -12 36 Q 4 54 22 34 Z" fill="${finCol}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;

  // サバ本体（上が青、下が銀白）
  inner += `<path d="M -86 0 C -62 -46 38 -48 92 -6 C 98 -1 98 5 92 10 C 38 48 -62 46 -86 0 Z" fill="${bellyCol}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;
  inner += `<path d="M -84 0 C -60 -45 36 -47 90 -5 C 44 6 -34 8 -84 0 Z" fill="${backCol}"/>`;
  // 輪郭を重ねてくっきり
  inner += `<path d="M -86 0 C -62 -46 38 -48 92 -6 C 98 -1 98 5 92 10 C 38 48 -62 46 -86 0 Z" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;

  // 背中のしま模様 or 数字「1 2 3」模様
  if (stripes123) {
    inner += text(-36, -15, '1', { size: 30, w: 900, fill: '#fff', ls: 0 });
    inner += text(-6, -18, '2', { size: 30, w: 900, fill: C.goldSoft, ls: 0 });
    inner += text(24, -15, '3', { size: 30, w: 900, fill: '#fff', ls: 0 });
  } else {
    inner += `<g fill="none" stroke="${stripeCol}" stroke-width="5.5" stroke-linecap="round">
      <path d="M -46 -20 Q -40 -8 -48 0"/>
      <path d="M -26 -30 Q -18 -14 -26 -2"/>
      <path d="M -6 -34 Q 2 -16 -6 -2"/>
      <path d="M 14 -33 Q 22 -15 14 -2"/>
      <path d="M 34 -28 Q 40 -14 34 -2"/>
    </g>`;
  }

  // エラのライン・ほっぺ・ひれ
  inner += `<path d="M 46 -18 Q 36 0 46 20" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>`;
  inner += `<circle cx="56" cy="14" r="7" fill="#f3a29a" opacity="0.7"/>`;
  // 胸びれ（本を持つときは手前へ）
  if (!book) {
    inner += `<path d="M 26 12 Q 4 28 24 34 Q 36 26 26 12 Z" fill="${finCol}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  }

  // 目（元気・うずまき）
  if (dizzy || f < 0.35) {
    inner += `<g transform="translate(64 -6)" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round">
      <path d="M 0 0 m -7 0 a 7 7 0 1 1 14 0 a 4.5 4.5 0 1 1 -9 0 a 2 2 0 1 1 4 0"/>
    </g>`;
    inner += `<path d="M 68 15 Q 78 9 86 15" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`;
  } else {
    inner += `<circle cx="64" cy="-7" r="9.5" fill="#fff" stroke="${C.ink}" stroke-width="3.2"/>`;
    inner += `<circle cx="66" cy="-7" r="4.8" fill="${C.ink}"/>`;
    inner += `<circle cx="68" cy="-9.5" r="2" fill="#fff"/>`;
    if (f < 0.65) {
      inner += `<path d="M 70 14 Q 78 12 86 16" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`;
    } else {
      inner += `<path d="M 70 12 Q 79 20 88 11" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`;
    }
  }

  // 丸めがね（つかみ・サムネイルのダジャレボケ用！）
  if (glasses) {
    inner += `<g stroke="#c9851e" stroke-width="4.2" fill="rgba(255,255,255,0.42)">
      <circle cx="64" cy="-6" r="15.5"/>
      <line x1="79" y1="-6" x2="90" y2="-4"/>
      <line x1="48" y1="-8" x2="32" y2="-12"/>
    </g>`;
  }

  // 小さなひらいた本（めがねサバが一生懸命読んでいる！）
  if (book) {
    inner += `<g transform="translate(94 26) rotate(-14)">
      <path d="M -26 -14 Q -13 -20 0 -12 L 0 18 Q -13 12 -26 18 Z" fill="#fffaf0" stroke="${C.accent}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 26 -14 Q 13 -20 0 -12 L 0 18 Q 13 12 26 18 Z" fill="#fffaf0" stroke="${C.accent}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-19" y1="-4" x2="-6" y2="-4" stroke="${C.muted}" stroke-width="3" stroke-linecap="round"/>
      <line x1="-19" y1="5" x2="-8" y2="5" stroke="${C.muted}" stroke-width="3" stroke-linecap="round"/>
      <line x1="6" y1="-4" x2="19" y2="-4" stroke="${C.muted}" stroke-width="3" stroke-linecap="round"/>
      <line x1="6" y1="5" x2="17" y2="5" stroke="${C.muted}" stroke-width="3" stroke-linecap="round"/>
      <path d="M -32 -4 Q -42 6 -22 10" fill="${finCol}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>`;
  }

  // あせしずく
  if (sweat || (f < 0.65 && f >= 0.35)) {
    inner += `<path d="M 46 -44 Q 54 -30 46 -24 Q 38 -30 46 -44 Z" fill="${C.blueUi}" stroke="#fff" stroke-width="2"/>`;
  }

  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">${inner}</g>`;
}

// 絵本風とけいアイコン（urgent 0..1 で赤くあわただしく！）
function clockSvg(cx, cy, r, angleDeg, urgent = 0) {
  const rim = mix(C.blueUi, C.redUi, clamp(urgent));
  const shake = urgent > 0.5 ? Math.sin(angleDeg * 0.12) * 5 * urgent : 0;
  let marks = '';
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * Math.PI / 180;
    const r1 = i % 3 === 0 ? r * 0.72 : r * 0.80;
    const r2 = r * 0.88;
    marks += `<line x1="${(Math.sin(a) * r1).toFixed(1)}" y1="${(-Math.cos(a) * r1).toFixed(1)}" x2="${(Math.sin(a) * r2).toFixed(1)}" y2="${(-Math.cos(a) * r2).toFixed(1)}" stroke="${C.ink}" stroke-width="${i % 3 === 0 ? 4.5 : 2.5}" stroke-linecap="round"/>`;
  }
  const minA = angleDeg;
  const hrA = angleDeg / 12 + 30;
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${shake.toFixed(1)})">
    <circle cx="${(-r * 0.68).toFixed(1)}" cy="${(-r * 0.72).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="${(r * 0.68).toFixed(1)}" cy="${(-r * 0.72).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="0" cy="0" r="${r}" fill="#fff" stroke="${rim}" stroke-width="${Math.max(7, r * 0.11)}"/>
    ${marks}
    <line x1="0" y1="0" x2="0" y2="${(-r * 0.45).toFixed(1)}" stroke="${C.ink}" stroke-width="${Math.max(5, r * 0.08)}" stroke-linecap="round" transform="rotate(${hrA.toFixed(1)})"/>
    <line x1="0" y1="0" x2="0" y2="${(-r * 0.68).toFixed(1)}" stroke="${rim}" stroke-width="${Math.max(4, r * 0.06)}" stroke-linecap="round" transform="rotate(${minA.toFixed(1)})"/>
    <circle cx="0" cy="0" r="${Math.max(5, r * 0.08)}" fill="${C.ink}"/>
  </g>`;
}

// あわてて数える江戸のおさかなやさん（ねじりはちまき＋時計＋サバトレイ）
function fishmongerIcon(cx, cy, t, s = 1) {
  const bob = Math.abs(Math.sin(t * 8)) * 4;
  const sweatY = (t * 28) % 14;
  return `<g transform="translate(${cx.toFixed(1)} ${(cy - bob).toFixed(1)}) scale(${s})">
    ${clockSvg(-68, -48, 34, t * 220, 0.85)}
    <!-- 胴体（藍色の法被） -->
    <path d="M -38 22 Q 0 10 42 22 L 50 74 L -46 74 Z" fill="#2d5f8a" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -12 18 L 2 44 L 16 18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 顔 -->
    <circle cx="4" cy="-16" r="34" fill="#fbe0c4" stroke="${C.ink}" stroke-width="4"/>
    <!-- ねじりはちまき -->
    <rect x="-32" y="-42" width="72" height="15" rx="7" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M -20 -42 L -10 -27 M 0 -42 L 10 -27 M 20 -42 L 30 -27" stroke="#2d5f8a" stroke-width="4.5"/>
    <circle cx="38" cy="-36" r="8" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
    <!-- あわてた表情 -->
    <circle cx="-8" cy="-14" r="4.2" fill="${C.ink}"/>
    <circle cx="16" cy="-14" r="4.2" fill="${C.ink}"/>
    <path d="M -16 -24 L -3 -20 M 24 -24 L 11 -20" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="4" cy="2" rx="9" ry="7" fill="${C.redUi}" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="-18" cy="-2" r="6" fill="#f3a29a" opacity="0.7"/>
    <circle cx="26" cy="-2" r="6" fill="#f3a29a" opacity="0.7"/>
    <!-- 飛び散る汗 -->
    <path d="M 48 ${(-32 + sweatY * 0.6).toFixed(1)} Q 56 ${(-20 + sweatY * 0.6).toFixed(1)} 48 ${(-14 + sweatY * 0.6).toFixed(1)} Q 40 ${(-20 + sweatY * 0.6).toFixed(1)} 48 ${(-32 + sweatY * 0.6).toFixed(1)} Z" fill="${C.blueUi}"/>
    <!-- 木のトレイ＋サバ -->
    <rect x="-24" y="42" width="112" height="16" rx="6" fill="#c78a42" stroke="#6e471b" stroke-width="3.5"/>
    ${mackerelSvg(34, 28, { s: 0.44, rot: -6, freshness: 0.85 })}
  </g>`;
}

// チャレンジ用：カラフルブロック＋おはじき＋3びょうタイマー
function blocksAndTimerSvg(cx, cy, t) {
  const pulse = 1 + Math.sin(t * 7) * 0.05;
  const blocks = [
    [-130, 12, C.redUi], [-84, 12, C.gold], [-38, 12, C.accent],
    [-108, -28, C.blueUi], [-62, -28, C.redUi], [-84, -68, C.gold],
  ];
  let bStr = '';
  blocks.forEach(([bx, by, col]) => {
    bStr += `<rect x="${bx}" y="${by}" width="40" height="36" rx="8" fill="${col}" stroke="${C.ink}" stroke-width="3.5"/>`;
  });
  const marbles = [[-142, 68, '#7fc4e8'], [-104, 72, '#f4a28c'], [-66, 66, '#f6d16b'], [-28, 74, '#7ac7a8']];
  marbles.forEach(([mx, my, col]) => {
    bStr += `<ellipse cx="${mx}" cy="${my}" rx="17" ry="12" fill="${col}" stroke="${C.ink}" stroke-width="3"/>
      <ellipse cx="${mx - 5}" cy="${my - 4}" rx="5" ry="2.5" fill="#fff" opacity="0.7"/>`;
  });
  return `<g transform="translate(${cx} ${cy})">
    ${bStr}
    <g transform="translate(98 -2) scale(${pulse.toFixed(3)})">
      ${clockSvg(0, -10, 50, t * 260, 0.7)}
      <rect x="-70" y="48" width="140" height="38" rx="19" fill="${C.redUi}"/>
      ${text(0, 68, '3びょう！', { size: 24, w: 900, fill: '#fff' })}
    </g>
  </g>`;
}

// チャレンジ2用：ゆっくりくらべるアイコン
function compareBlocksSvg(cx, cy, t) {
  const sway = Math.sin(t * 2.5) * 4;
  return `<g transform="translate(${cx} ${cy})">
    <rect x="-158" y="-54" width="136" height="114" rx="20" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4.5"/>
    ${text(-90, -18, 'はやい', { size: 24, w: 900, fill: C.redUi })}
    ${text(-90, 26, '？こ', { size: 42, w: 900, fill: C.redUi })}
    ${text(0, 4, 'vs', { size: 32, w: 900, fill: C.muted })}
    <rect x="22" y="-54" width="136" height="114" rx="20" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4.5"/>
    ${text(90, -18, 'ゆっくり', { size: 24, w: 900, fill: C.accent })}
    ${text(90, 26, '◎こ', { size: 42, w: 900, fill: C.accent })}
    <g transform="translate(154 -56) rotate(${sway.toFixed(1)})">
      <circle cx="0" cy="0" r="20" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
      <path d="M -8 2 L -2 8 L 10 -6" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const bob = Math.sin(t * 2.6) * 7;
    const wag = Math.sin(t * 5.2) * 8;
    const hookCard = card(1420, 385, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの いいまわし', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -145 }) +
      rubyText(-205, 8, '「サバを読む」', 'さばをよむ', { size: 92, rubySize: 34, fill: C.accent }) +
      // めがねをかけて小さな本を読むおちゃめなサバ！
      mackerelSvg(410, -8 + bob, { s: 1.48, wag, glasses: true, book: true, freshness: 1 }) +
      text(520, -84 + bob * 0.6, '♪', { size: 44, w: 900, fill: C.gold }) +
      text(0, 128, 'マグロでも タイでも なく、どうして サバ？', { size: 42, w: 900, fill: C.redUi });
    out += pop(hookCard, t, cue(0), 960, 355);

    // うさぎのみみが登場して質問！
    out += kidShow('S', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 780, 670, 425, 670, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1745, 250);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：どうして「サバ」なの？', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 155);
    const cur = curLine();
    const swimX = Math.sin(t * 9) * 8;
    const cards = [
      ['1', 'すぐ いたむから', 'おおいそぎで かぞえた', fishmongerIcon(14, -44, t, 0.92)],
      ['2', 'せなかの しまもようが', 'すうじに みえるから', mackerelSvg(0, -44, { s: 1.12, wag: Math.sin(t * 4) * 6, stripes123: true })],
      ['3', 'およぐのが はやすぎて', 'かぞえられなかった', mackerelSvg(24 + swimX, -44, { s: 1.02, wag: Math.sin(t * 16) * 14, speedLines: true })],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(510, 425, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, label, { size: 38, w: 900, fill: C.ink }) +
        text(0, 152, sub, { size: 30, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 745, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. サバのげんきゲージ（鮮度） ----------
SCENES.push({
  id: 'freshness',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えどじだいの おさかないちば', { fill: C.blueUi, size: 36, pad: 32 }), t, 0.2, 960, 150);

    // 鮮度ゲージの変化（N_10の開始に合わせて急激に減る）
    const decay = eio(prog(t, cue(2), 4.0));
    const fresh = 1 - decay * 0.86; // 1.0 -> 0.14
    const barCol = fresh > 0.55
      ? mix(C.gold, C.accent, (fresh - 0.55) / 0.45)
      : mix(C.redUi, C.gold, clamp((fresh - 0.14) / 0.41));
    const statusStr = fresh > 0.65 ? 'しんせん！ ピチピチ！'
      : fresh > 0.35 ? 'あぶない！ いそいで！'
        : 'はやく うらなきゃ！！';
    const statusCol = fresh > 0.65 ? C.accent : fresh > 0.35 ? C.ochre : C.redUi;
    const pulse = fresh < 0.35 ? 1 + Math.sin(t * 10) * 0.04 : 1;

    // 左：メイン図解カード（サバ＋時計＋げんきゲージ）
    const wag = Math.sin(t * (fresh > 0.5 ? 7 : 2)) * (fresh > 0.5 ? 8 : 2);
    let leftInner = card(1010, 565, { stroke: C.blueSoft, sw: 6 });
    leftInner += text(-440, -222, 'サバの げんきゲージ（せんど）', { size: 38, w: 900, anchor: 'start', fill: C.ink });

    // 木のおけ・トレイに乗ったサバ
    leftInner += `<ellipse cx="-215" cy="48" rx="185" ry="34" fill="#d9a66c" stroke="#7a522a" stroke-width="5"/>`;
    leftInner += `<ellipse cx="-215" cy="42" rx="165" ry="22" fill="#e9c496"/>`;
    leftInner += mackerelSvg(-215, -18, { s: 1.62, wag, freshness: fresh, dizzy: fresh < 0.35 });
    // 元気なときのキラキラ vs 傷みそうなときのゆらゆら線
    if (fresh > 0.65) {
      leftInner += `<g fill="${C.gold}" opacity="${((fresh - 0.65) / 0.35).toFixed(2)}">
        <path d="M -365 -92 L -358 -76 L -342 -70 L -358 -64 L -365 -48 L -372 -64 L -388 -70 L -372 -76 Z"/>
        <path d="M -75 -108 L -70 -96 L -58 -92 L -70 -88 L -75 -76 L -80 -88 L -92 -92 L -80 -96 Z"/>
      </g>`;
    } else if (fresh < 0.42) {
      const wOp = clamp((0.42 - fresh) / 0.25);
      const wy = Math.sin(t * 6) * 5;
      leftInner += `<g stroke="${C.ochre}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${(wOp * 0.85).toFixed(2)}">
        <path d="M -275 ${-92 + wy} Q -286 -110 -275 -126 Q -264 -142 -275 -154"/>
        <path d="M -215 ${-98 - wy} Q -226 -116 -215 -132 Q -204 -148 -215 -160"/>
        <path d="M -155 ${-92 + wy} Q -166 -110 -155 -126 Q -144 -142 -155 -154"/>
      </g>`;
    }

    // 右上の時計（じかんがたつと針がぐんぐん進む！）
    const clkAngle = t * 65 + decay * 720;
    leftInner += clockSvg(245, -58, 98, clkAngle, decay);
    leftInner += text(245, 68, decay > 0.15 ? 'じかんが たつと…' : 'とれたて しんせん！', { size: 28, w: 900, fill: decay > 0.5 ? C.redUi : C.muted });

    // げんきゲージ本体
    leftInner += `<g transform="translate(0 176)">
      ${text(-440, -34, 'げんき', { size: 30, w: 900, anchor: 'start', fill: C.ink })}
      ${g(badge(statusStr, { fill: statusCol, size: 28, pad: 24 }), { x: 255, y: -38, s: pulse })}
      <rect x="-440" y="0" width="880" height="44" rx="22" fill="${C.line}"/>
      <rect x="-440" y="0" width="${(880 * fresh).toFixed(1)}" height="44" rx="22" fill="${barCol}"/>
      ${text(-440, 70, 'とれたて（0ぷん）', { size: 24, w: 700, anchor: 'start', fill: C.muted })}
      ${text(440, 70, 'あっというまに いたむ！', { size: 24, w: 700, anchor: 'end', fill: C.redUi })}
    </g>`;
    out += pop(leftInner, t, cue(0), 615, 508);

    // 右上：ポイントカード
    const showFast = prog(t, cue(4), 0.5);
    const infoCard = card(600, 265, { stroke: C.redSoft, sw: 6 }) +
      g(badge('むかしは れいぞうこ なし！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -82 }) +
      text(0, -4, 'サバは とっても いたみやすい', { size: 34, w: 900, fill: C.ink }) +
      g(text(0, 68, '→ ちょうとっきゅうで かぞえて うる！', { size: 30, w: 900, fill: C.accent }), { o: showFast });
    out += pop(infoCard, t, cue(1), 1515, 360);

    // しばいぬのまめが登場！
    out += kidShow('B', t, 1720, 835, { s: 0.56, start: cue(2) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1395, 675, 1665, 680, 40);
    return out;
  },
});

// ---------- 4. おさかないちばの ちょうとっきゅう カウント ----------
SCENES.push({
  id: 'count_sim',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('おさかないちばの ちょうとっきゅう カウント！', { fill: C.redUi, size: 38, pad: 34 }), t, 0.2, 960, 146);

    // 8ぴきのサバが左から右へ高速に並び、カウントが 1,2,3,5,6,8,9,10!! と飛ぶ
    const COUNT_VALS = [1, 2, 3, 5, 6, 8, 9, 10];
    const JUMPED = [false, false, false, true, false, true, false, true];
    const simSpan = Math.max(2.6, Math.min(4.0, (cueE(1) - cue(1)) * 0.65));
    const stepT = simSpan / 8;

    let trayInner = card(1680, 355, { fill: '#fdf7ea', stroke: C.ochreSoft, sw: 7 });
    // 左：おさかなやさん
    trayInner += fishmongerIcon(-690, 12, t, 1.02);
    // 木の市場トレイ（右方向ガイド付き）
    trayInner += `<rect x="-515" y="-12" width="1310" height="148" rx="22" fill="#e8c391" stroke="#8a5d2e" stroke-width="5"/>`;
    trayInner += `<rect x="-498" y="4" width="1276" height="116" rx="14" fill="#f5dfb9"/>`;

    // カウンター見出し
    trayInner += text(-515, -135, 'おさかなやさんの カウント：', { size: 28, w: 900, anchor: 'start', fill: C.muted });

    // 8ぴきのサバと上部のカウント数字・下部のほんとうの番号
    for (let i = 0; i < 8; i++) {
      const t0 = cue(1) + i * stepT;
      const p = eo(prog(t, t0, 0.34));
      if (p <= 0.001) continue;
      const slotX = -430 + i * 164;
      const fx = lerp(-540, slotX, p);
      const bounceY = Math.sin(p * Math.PI) * -14;
      trayInner += mackerelSvg(fx, 44 + bounceY, { s: 0.64, rot: -4, wag: Math.sin(t * 10 + i) * 5, freshness: 0.92 });

      // 下のほんとうの数（緑のまる①〜⑧）
      const numP = back(prog(t, t0 + 0.12, 0.3));
      trayInner += g(
        `<circle r="19" fill="${C.accent}"/>` + text(0, 2, String(i + 1), { size: 24, w: 900, fill: '#fff' }),
        { x: slotX, y: 100, s: Math.max(numP, 0.001), o: clamp(numP * 2) }
      );

      // 上のよんだ数（1, 2, 3, 5!, 6, 8!, 9, 10!!）
      const jumped = JUMPED[i];
      const lbl = i === 7 ? '10!!' : jumped ? `${COUNT_VALS[i]}!` : String(COUNT_VALS[i]);
      const pillCol = jumped ? C.redUi : C.ink;
      const pillBg = jumped ? C.redSoft : '#fff';
      const cP = back(prog(t, t0 + 0.08, 0.32));
      trayInner += g(
        `<rect x="-48" y="-34" width="96" height="68" rx="18" fill="${pillBg}" stroke="${pillCol}" stroke-width="${jumped ? 5 : 3}"/>` +
        text(0, 2, lbl, { size: i === 7 ? 34 : 36, w: 900, fill: pillCol }),
        { x: slotX, y: -76, s: Math.max(cP, 0.001), o: clamp(cP * 2) }
      );
      // 飛ばしたところに小さな赤バッジ
      if (i === 3 || i === 5) {
        const skipNum = i === 3 ? '4とばし!' : '7とばし!';
        trayInner += g(badge(skipNum, { fill: C.redUi, size: 20, pad: 14 }), { x: slotX, y: -132, o: clamp(cP) });
      }
    }
    out += pop(trayInner, t, cue(0), 960, 382);

    // 下部：ほんとうのかず（8ぴき） vs よんだかず（10ぴき）対比ボックス
    const realBox = card(470, 215, { fill: '#eef8f3', stroke: C.accent, sw: 6 }) +
      text(0, -64, 'ほんとうの かず', { size: 32, w: 900, fill: C.accent }) +
      text(0, 12, '8ぴき', { size: 74, w: 900, fill: C.accent }) +
      text(0, 74, 'トレイの うえは 8ぴき', { size: 24, w: 700, fill: C.muted });
    out += pop(realBox, t, cue(2), 365, 695);

    out += pop(
      `<circle r="44" fill="${C.redUi}"/>` + text(0, 4, '≠', { size: 54, w: 900, fill: '#fff' }),
      t, cue(2) + 0.2, 655, 695
    );

    const readBox = card(470, 215, { fill: '#fdf0ec', stroke: C.redUi, sw: 6 }) +
      text(0, -64, 'よんだ かず', { size: 32, w: 900, fill: C.redUi }) +
      text(0, 6, '10ぴき', { size: 74, w: 900, fill: C.redUi }) +
      g(badge('2ひき ズレちゃった！', { fill: C.redUi, size: 24, pad: 20 }), { x: 0, y: 74 });
    out += pop(readBox, t, cue(2) + 0.35, 945, 695);

    // うさぎのみみが登場してツッコミ！
    out += kidShow('S', t, 1755, 835, { s: 0.54, start: cue(2) + 0.45, n: 0, bubble: false });
    out += talkBubble('S', 1435, 655, 1695, 665, 36);
    return out;
  },
});

// ---------- 5. ふくろうのはかせ＆親も「へえ！」まめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 148);

    // 左：メインまめちしきカード
    let leftCard = card(1010, 565, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 });
    // 見出し：「読む（よむ）」＝ かずを かぞえる こと！
    leftCard += rubyText(-325, -182, '「読む」', 'よむ', { size: 62, rubySize: 24, fill: C.accent });
    leftCard += text(-185, -182, '＝ かずを かぞえる こと！', { size: 42, w: 900, anchor: 'start', fill: C.ink });

    // 身近な例2つ（N_18 で登場）
    const ex1 = card(440, 178, { fill: '#fff', stroke: C.blueSoft, sw: 5 }) +
      clockSvg(-145, 0, 44, t * 90, 0.25) +
      text(48, -44, 'びょうよみ', { size: 20, w: 700, fill: C.muted, ls: 0.08 }) +
      text(48, -6, '秒読み', { size: 42, w: 900, fill: C.blueUi }) +
      text(48, 46, '（カウントダウン）', { size: 25, w: 700, fill: C.muted });
    leftCard += pop(ex1, t, cue(3), -240, -28);

    const ballotIc = `<g transform="translate(-145 0)">
      <rect x="-34" y="-8" width="68" height="46" rx="8" fill="${C.accent}" stroke="${C.ink}" stroke-width="3.5"/>
      <rect x="-20" y="-42" width="40" height="42" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>
      <line x1="-10" y1="-26" x2="10" y2="-26" stroke="${C.muted}" stroke-width="4" stroke-linecap="round"/>
      <line x1="-10" y1="-14" x2="6" y2="-14" stroke="${C.muted}" stroke-width="4" stroke-linecap="round"/>
      <line x1="-22" y1="-4" x2="22" y2="-4" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
    const ex2 = card(440, 178, { fill: '#fff', stroke: C.accentSoft, sw: 5 }) +
      ballotIc +
      text(48, -44, 'ひょうを よむ', { size: 20, w: 700, fill: C.muted, ls: 0.08 }) +
      text(48, -6, '票を読む', { size: 40, w: 900, fill: C.accent }) +
      text(48, 46, '（せんきょで かぞえる）', { size: 24, w: 700, fill: C.muted });
    leftCard += pop(ex2, t, cue(3) + 0.55, 240, -28);

    // 親向け豆知識カード（「サバの生き腐れ」・江戸の魚市場）
    const parentNote = card(930, 162, { fill: '#fff', stroke: C.redSoft, sw: 5 }) +
      g(badge('おうちのかたへ まめちしき', { fill: C.redUi, size: 22, pad: 18 }), { x: 0, y: -56 }) +
      text(0, 2, 'サバは「生き腐れ（いきぐされ）」と言われるほど傷みが早い魚。', { size: 27, w: 900, fill: C.ink }) +
      text(0, 48, '江戸の魚市場で急いで数えたことから生まれた言い回しとされます。', { size: 25, w: 700, fill: C.muted });
    leftCard += pop(parentNote, t, cue(4), 0, 172);
    out += pop(leftCard, t, cue(0), 605, 500);

    // 右上：本の「よむ」＋数の「よむ」イラストカード
    const miniCard = card(560, 265, { stroke: C.accentSoft, sw: 6 }) +
      g(storyBookIcon(), { x: -135, y: -36, s: 0.62 }) +
      text(-135, 36, 'ほんを よむ', { size: 26, w: 900, fill: C.ink }) +
      text(0, -18, '＆', { size: 40, w: 900, fill: C.gold }) +
      mackerelSvg(135, -46, { s: 0.62, freshness: 1 }) +
      text(135, 2, '1・2・3…', { size: 24, w: 900, fill: C.blueUi }) +
      text(135, 36, 'かずを よむ', { size: 26, w: 900, fill: C.ink }) +
      g(badge('どっちも「よむ」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: 92 });
    out += pop(miniCard, t, cue(1), 1515, 355);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 845, { s: 0.62, start: cue(1) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1385, 670, 1665, 725, 36);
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
      let a = pop(card(1440, 215) +
        `<circle cx="-620" cy="0" r="52" fill="${C.accent}"/>` +
        text(-620, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        fishmongerIcon(-470, 8, t, 0.78) +
        text(-345, -24, 'サバは すぐ いたむから、', { size: 48, w: 900, anchor: 'start', fill: C.ink }) +
        text(-345, 36, 'おおいそぎで かぞえて まちがいやすかった', { size: 44, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.7, 0.5);
      // 正解リングは「1」の円の中心 (960 - 620 = 340, 360) にぴったり合わせる
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -135, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 340, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['サバは すぐ いたむ', C.blueUi], ['おおいそぎで カウント', C.redUi], ['「よむ」＝ かぞえる', C.accent]], t, 960, 625, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 165);
      // チャレンジカード1：ブロックやおはじきを3秒で数える
      b += pop(card(740, 445, { stroke: C.blueSoft, sw: 6 }) +
        blocksAndTimerSvg(0, -68, t) +
        text(0, 74, '① ブロックや おはじきを', { size: 36, w: 900, fill: C.ink }) +
        text(0, 128, '3びょうで かぞえてみよう', { size: 38, w: 900, fill: C.redUi }) +
        text(0, 180, 'ちょうとっきゅう カウント！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 550, 485);
      // チャレンジカード2：ゆっくり数えた数と比べる
      b += pop(card(740, 445, { stroke: C.accentSoft, sw: 6 }) +
        compareBlocksSvg(0, -68, t) +
        text(0, 74, '② ゆっくり かぞえた かずと', { size: 36, w: 900, fill: C.ink }) +
        text(0, 128, 'おなじか くらべよう', { size: 38, w: 900, fill: C.accent }) +
        text(0, 180, 'ズレたら「サバを読んだ」たいけん！', { size: 28, w: 700, fill: C.muted }),
        t, cue(3), 1370, 485);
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
    out += g(badge(EPISODE_NO + ' ｜ サバをよむ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 552, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, 'さんこうしりょう・しゅってんは がいようらんに まとめています', { size: 30, w: 700, fill: '#cce7dc' }), { x: 960, y: 685, o: prog(t, 1.6, 0.5) });
    const [kL, kR] = END_SWAP ? ['B', 'S'] : ['S', 'B'];
    out += kidShow(kL, t, 175, 1060, { s: 0.56, start: 0.8, n: 0, bubble: false });
    out += kidShow(kR, t, 365, 1060, { s: 0.56, start: 1.0, n: 1, bubble: false });
    out += pop(owl(NOW.t, { holdBook: true }), t, 1.2, 1650, 1045, { s: 0.78 });
    const headTop = w => 1060 - KID_HEAD[w][0] * 0.56, face = w => 1060 - KID_HEAD[w][2] * 0.56;
    out += talkBubble(kL, 180, headTop(kL) - 118, 175, headTop(kL) - 8) + talkBubble(kR, 635, face(kR), 430, face(kR));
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
