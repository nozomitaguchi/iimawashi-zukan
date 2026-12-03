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
const TOPIC = '役不足';
const EPISODE_NO = 'No.019';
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
// みぢかなことば図鑑 第19話：「役不足」は「力が足りない」の逆？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第19話 専用のSVGパーツ ----------

// 5角のキラキラ星（すごい実力／小さな星）
function starItem(cx, cy, r = 42, { fill = C.gold, stroke = '#8a5d14', face = false, sparkle = false, t = 0 } = {}) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + i * 36) * Math.PI / 180;
    const rad = i % 2 === 0 ? r : r * 0.46;
    pts.push(`${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`);
  }
  let out = `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})">`;
  if (sparkle) {
    const sp = 0.75 + 0.25 * Math.sin(t * 5);
    out += `<circle cx="0" cy="0" r="${(r * 1.15).toFixed(1)}" fill="${fill}" opacity="0.22"/>`;
    [[-r * 1.15, -r * 0.75, 11], [r * 1.12, -r * 0.65, 9], [r * 0.95, r * 0.6, 8]].forEach(([sx, sy, sr], k) => {
      const ksp = sp * (k % 2 ? 0.9 : 1.05);
      out += `<path d="M ${sx} ${sy - sr * ksp} L ${sx + sr * 0.3 * ksp} ${sy - sr * 0.3 * ksp} L ${sx + sr * ksp} ${sy} L ${sx + sr * 0.3 * ksp} ${sy + sr * 0.3 * ksp} L ${sx} ${sy + sr * ksp} L ${sx - sr * 0.3 * ksp} ${sy + sr * 0.3 * ksp} L ${sx - sr * ksp} ${sy} L ${sx - sr * 0.3 * ksp} ${sy - sr * 0.3 * ksp} Z" fill="${C.gold}"/>`;
    });
  }
  out += `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${Math.max(3, r * 0.1)}" stroke-linejoin="round"/>`;
  if (face) {
    out += `<circle cx="${-r * 0.2}" cy="${-r * 0.05}" r="${Math.max(2.5, r * 0.08)}" fill="#4a3529"/>`;
    out += `<circle cx="${r * 0.2}" cy="${-r * 0.05}" r="${Math.max(2.5, r * 0.08)}" fill="#4a3529"/>`;
    out += `<path d="M ${-r * 0.16} ${r * 0.14} Q 0 ${r * 0.28} ${r * 0.16} ${r * 0.14}" fill="none" stroke="#4a3529" stroke-width="${Math.max(2.5, r * 0.07)}" stroke-linecap="round"/>`;
  }
  out += `</g>`;
  return out;
}

// かる〜い葉っぱの役アイコン（役不足の右皿用）
function leafRoleIcon(cx, cy, s = 1, t = 0) {
  const sway = Math.sin(t * 3.2) * 5;
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${sway.toFixed(1)}) scale(${s})">
    <path d="M -26 10 C -26 -18 4 -30 28 -22 C 26 6 8 24 -26 10 Z" fill="#76c48c" stroke="${C.accent}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -26 10 Q 2 -6 22 -18" fill="none" stroke="${C.accent}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -32 16 L -22 8" stroke="#7a522a" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

// おもたい王冠アイコン（力不足の右皿用）
function crownIcon(cx, cy, s = 1) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s})">
    <path d="M -52 24 L -62 -24 L -26 0 L 0 -36 L 26 0 L 62 -24 L 52 24 Z" fill="${C.gold}" stroke="#7a4e10" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-54" y="18" width="108" height="18" rx="7" fill="#c98518" stroke="#7a4e10" stroke-width="4"/>
    <circle cx="-62" cy="-28" r="8" fill="${C.redUi}"/>
    <circle cx="0" cy="-40" r="10" fill="${C.redUi}"/>
    <circle cx="62" cy="-28" r="8" fill="${C.redUi}"/>
    <circle cx="0" cy="4" r="9" fill="${C.blueUi}" stroke="#fff" stroke-width="2.5"/>
    <circle cx="-30" cy="7" r="6.5" fill="${C.accent}" stroke="#fff" stroke-width="2"/>
    <circle cx="30" cy="7" r="6.5" fill="${C.accent}" stroke="#fff" stroke-width="2"/>
  </g>`;
}

// 天秤＋左右の皿にオブジェクトを乗せるヘルパー（helpers.js の scaleBalance を活用）
function scaleWithWeights(cx, cy, tilt, {
  width = 360, scale = 1,
  leftColor = C.accent, rightColor = C.redUi,
  leftContent = () => '', rightContent = () => '',
  leftLabel = '', rightLabel = '',
  leftSub = '', rightSub = '',
  labelOut = 0, labelSize = 32, subSize = 22,
} = {}) {
  const ang = clamp(tilt, -1, 1) * 16;
  const rad = ang * Math.PI / 180;
  const half = width / 2;
  const lx = -Math.cos(rad) * half, ly = -Math.sin(rad) * half;
  const rx = Math.cos(rad) * half, ry = Math.sin(rad) * half;
  const lPanY = ly + 108, rPanY = ry + 108;
  const halo = 'stroke="#fff" stroke-width="8" stroke-linejoin="round" paint-order="stroke"';

  let inner = scaleBalance(0, 0, tilt, { width, leftLabel: '', rightLabel: '', leftColor, rightColor });
  inner += leftContent(lx, lPanY);
  inner += rightContent(rx, rPanY);
  if (leftLabel) inner += text(lx - labelOut, lPanY + 54, leftLabel, { size: labelSize, w: 900, fill: leftColor, extra: halo });
  if (leftSub) inner += text(lx - labelOut, lPanY + 88, leftSub, { size: subSize, w: 700, fill: C.muted, extra: halo });
  if (rightLabel) inner += text(rx + labelOut, rPanY + 54, rightLabel, { size: labelSize, w: 900, fill: rightColor, extra: halo });
  if (rightSub) inner += text(rx + labelOut, rPanY + 88, rightSub, { size: subSize, w: 700, fill: C.muted, extra: halo });

  return `<g transform="translate(${cx} ${cy}) scale(${scale})">${inner}</g>`;
}

// クイズ1番アイコン：おもたい箱の下でがんばる小さな子
function iconHeavyBox(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 10) * 2.2;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <g transform="translate(${wob.toFixed(1)} 0)">
      <rect x="-78" y="-76" width="156" height="84" rx="14" fill="#c98552" stroke="#6e4321" stroke-width="5"/>
      <line x1="-78" y1="-34" x2="78" y2="-34" stroke="#8c5429" stroke-width="5"/>
      <line x1="0" y1="-76" x2="0" y2="8" stroke="#8c5429" stroke-width="5"/>
      ${text(0, -32, 'おおきな やく', { size: 22, w: 900, fill: '#fff' })}
    </g>
    <circle cx="0" cy="24" r="16" fill="#f7d7be" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M -18 64 Q 0 38 18 64 Z" fill="${C.blueUi}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -26 12 L -12 24 M 26 12 L 12 24" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -38 22 Q -46 30 -38 36" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 38 22 Q 46 30 38 36" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// クイズ2番アイコン：キラキラ実力スター＋ふわっと軽い葉っぱタグ
function iconStarPerformer(cx, cy, t, s = 1) {
  const flt = Math.sin(t * 3.5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${starItem(-34, -8, 48, { fill: C.gold, stroke: '#8a5d14', face: true, sparkle: true, t })}
    <g transform="translate(56 ${(flt - 14).toFixed(1)})">
      <rect x="-38" y="-22" width="76" height="44" rx="12" fill="#e6f5ea" stroke="${C.accent}" stroke-width="4"/>
      ${leafRoleIcon(0, 0, 0.55, t)}
    </g>
    <path d="M 18 46 Q 54 46 62 20" fill="none" stroke="${C.muted}" stroke-width="3.5" stroke-dasharray="6 6"/>
  </g>`;
}

// クイズ3番アイコン：からっぽのステージといす＋「？」
function iconEmptyStage(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-86" y="-64" width="172" height="114" rx="14" fill="#fdf4e3" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M -86 -64 L -48 -64 Q -62 -20 -86 12 Z" fill="${C.redUi}"/>
    <path d="M 86 -64 L 48 -64 Q 62 -20 86 12 Z" fill="${C.redUi}"/>
    <rect x="-86" y="26" width="172" height="24" rx="4" fill="#d9a66c"/>
    ${[-44, 0, 44].map(x => `
      <g transform="translate(${x} 16)">
        <rect x="-14" y="-22" width="28" height="20" rx="4" fill="none" stroke="${C.muted}" stroke-width="3.5" stroke-dasharray="4 4"/>
        <line x1="-10" y1="-2" x2="-10" y2="12" stroke="${C.muted}" stroke-width="3.5"/>
        <line x1="10" y1="-2" x2="10" y2="12" stroke="${C.muted}" stroke-width="3.5"/>
      </g>`).join('')}
    <g transform="translate(0 ${(bob - 28).toFixed(1)})">
      ${text(0, 0, '？', { size: 48, w: 900, fill: C.redUi })}
    </g>
  </g>`;
}

// おゆうぎかいの「うた・ダンス名人」キャラ
function performerKidSvg(cx, cy, t, s = 1) {
  const hop = Math.abs(Math.sin(t * 5.2)) * 10;
  const arm = Math.sin(t * 5.2) * 18;
  return `<g transform="translate(${cx} ${(cy - hop).toFixed(1)}) scale(${s})">
    <ellipse cx="0" cy="${(96 + hop * 0.5).toFixed(1)}" rx="56" ry="12" fill="rgba(60,40,20,0.12)"/>
    <!-- 星のオーラ -->
    ${starItem(-88, -68, 20, { fill: C.gold, stroke: '#9a6816', t })}
    ${starItem(88, -56, 17, { fill: C.gold, stroke: '#9a6816', t })}
    <text x="-76" y="-110" font-size="38" font-weight="900" fill="${C.redUi}">♪</text>
    <text x="64" y="-102" font-size="38" font-weight="900" fill="${C.blueUi}">♫</text>
    <!-- からだ -->
    <line x1="-16" y1="54" x2="-24" y2="90" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    <line x1="16" y1="54" x2="24" y2="90" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    <path d="M -34 0 L 34 0 L 46 60 L -46 60 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    ${starItem(0, 28, 15, { fill: C.gold, stroke: '#fff' })}
    <!-- 両手 -->
    <line x1="-30" y1="10" x2="-62" y2="${(-20 + arm).toFixed(1)}" stroke="#f7d7be" stroke-width="11" stroke-linecap="round"/>
    <line x1="30" y1="10" x2="62" y2="${(-20 - arm).toFixed(1)}" stroke="#f7d7be" stroke-width="11" stroke-linecap="round"/>
    <!-- マイク -->
    <line x1="62" y1="${(-20 - arm).toFixed(1)}" x2="74" y2="${(-40 - arm).toFixed(1)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="77" cy="${(-44 - arm).toFixed(1)}" r="10" fill="#606a73" stroke="${C.ink}" stroke-width="3"/>
    <!-- あたま -->
    <circle cx="0" cy="-42" r="36" fill="#f7d7be" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M -36 -46 Q -26 -86 0 -82 Q 26 -86 36 -46 Q 16 -58 0 -54 Q -16 -58 -36 -46 Z" fill="#4a3529"/>
    <circle cx="-13" cy="-42" r="4.5" fill="${C.ink}"/><circle cx="13" cy="-42" r="4.5" fill="${C.ink}"/>
    <circle cx="-22" cy="-32" r="5" fill="#f2a096" opacity="0.7"/><circle cx="22" cy="-32" r="5" fill="#f2a096" opacity="0.7"/>
    <path d="M -11 -26 Q 0 -14 11 -26" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// おゆうぎかいの「き の やく（セリフなし）」段ボール衣装
function treeRoleKidSvg(cx, cy, t, s = 1) {
  const sway = Math.sin(t * 2.2) * 2.5;
  return `<g transform="translate(${cx} ${cy}) rotate(${sway.toFixed(1)}) scale(${s})">
    <ellipse cx="0" cy="96" rx="58" ry="12" fill="rgba(60,40,20,0.12)"/>
    <!-- 足 -->
    <line x1="-14" y1="58" x2="-14" y2="90" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    <line x1="14" y1="58" x2="14" y2="90" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    <!-- 幹 -->
    <rect x="-28" y="-4" width="56" height="68" rx="10" fill="#9e6d3d" stroke="#5c3a1e" stroke-width="4.5"/>
    <!-- 葉っぱの段ボールパネル -->
    <circle cx="0" cy="-58" r="56" fill="#63b376" stroke="#2d7042" stroke-width="5"/>
    <circle cx="-40" cy="-34" r="36" fill="#63b376" stroke="#2d7042" stroke-width="5"/>
    <circle cx="40" cy="-34" r="36" fill="#63b376" stroke="#2d7042" stroke-width="5"/>
    <circle cx="0" cy="-54" r="48" fill="#63b376"/>
    <!-- のぞく顔（きょとん） -->
    <circle cx="0" cy="-48" r="24" fill="#f7d7be" stroke="#5c3a1e" stroke-width="3.5"/>
    <circle cx="-8" cy="-50" r="3.5" fill="${C.ink}"/><circle cx="8" cy="-50" r="3.5" fill="${C.ink}"/>
    <line x1="-7" y1="-38" x2="7" y2="-38" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 無言の「…」ふきだし -->
    <g transform="translate(86 -94)">
      <rect x="-42" y="-24" width="84" height="44" rx="22" fill="#fff" stroke="${C.line}" stroke-width="3"/>
      ${text(0, 0, '・・・', { size: 26, w: 900, fill: C.muted })}
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // 天秤は最初はゆっくり揺れ、最後の行（cue(3)）でグッと左へ傾く！
    const tiltReveal = eio(prog(t, cue(3), 0.9));
    const hookTilt = lerp(Math.sin(t * 2.2) * 0.25, -0.82, tiltReveal);

    const miniScale = scaleWithWeights(455, -52, hookTilt, {
      width: 340, scale: 0.52,
      leftColor: C.accent, rightColor: C.gold,
      leftContent: (x, y) => starItem(x, y - 34, 34, { fill: C.gold, stroke: '#8a5d14', face: true }),
      rightContent: (x, y) => leafRoleIcon(x, y - 16, 0.85, t),
    });

    out += pop(
      card(1420, 380, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: -165, y: -142 }) +
      rubyText(-165, 18, '「役不足」', 'やくぶそく', { size: 96, rubySize: 32, fill: C.accent }) +
      text(-165, 128, '「ちからが たりない」の ぎゃくって ほんとう？', { size: 38, w: 900, fill: C.redUi }) +
      miniScale,
      t, cue(0), 960, 345
    );

    // うさぎのみみ（S）が登場して質問！
    out += kidShow('S', t, 340, 840, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 795, 680, 410, 680, 42);
    out += pop(
      g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1695, 225
    );
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「役不足」の ほんとうの いみは？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'じぶんの ちからが', 'たりなくて むずかしい', iconHeavyBox(0, -44, t, 1.0)],
      ['2', 'すごい じつりょく なのに', 'やくめが かるすぎる', iconStarPerformer(0, -44, t, 1.02)],
      ['3', 'おゆうぎかいの やくが', 'ぜんいんぶん たりない', iconEmptyStage(0, -42, t, 0.96)],
    ];
    cards.forEach(([num, l1, l2, ic], i) => {
      const active = cur === i + 1;
      const cx = 360 + i * 600, cy = 470;
      const inner = card(540, 430, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, l1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 148, l2, { size: 34, w: 900, fill: active ? C.redUi : C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 745, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ おうちのひとと いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. おゆうぎかいの げき で イメージしよう！ ----------
SCENES.push({
  id: 'stage',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('おゆうぎかいの げき で みてみよう！', { fill: C.ochre, size: 38, pad: 34 }), t, 0.15, 960, 148);

    // ステージの枠（赤いカーテン＋木のゆか）
    const stageFrame = `<g>
      <rect x="120" y="198" width="1680" height="608" rx="34" fill="#fffaf2" stroke="${C.ochreSoft}" stroke-width="6" filter="url(#shadow)"/>
      <clipPath id="stageclip"><rect x="124" y="202" width="1672" height="600" rx="30"/></clipPath>
      <g clip-path="url(#stageclip)">
        <rect x="120" y="625" width="1680" height="185" fill="#ebd2a7"/>
        <line x1="120" y1="625" x2="1800" y2="625" stroke="#c79e65" stroke-width="6"/>
        <!-- 上部・左右の赤いカーテン -->
        <path d="M 120 198 L 315 198 Q 270 385 120 500 Z" fill="${C.redUi}"/>
        <path d="M 1800 198 L 1605 198 Q 1650 385 1800 500 Z" fill="${C.redUi}"/>
        <path d="M 120 198 Q 330 250 540 198 Q 750 250 960 198 Q 1170 250 1380 198 Q 1590 250 1800 198 L 1800 226 L 120 226 Z" fill="#b84222"/>
      </g>
    </g>`;
    out += pop(stageFrame, t, cue(0) - 0.1, 0, 0);

    // 左：うたもダンスもじょうずな名人の子（スポットライト付き）
    const p1 = prog(t, cue(1), 0.7);
    if (p1 > 0) {
      out += fovCone(540, 224, 90, 44, 465, { color: C.gold, o: 0.24 * p1, stroke: false });
      out += pop(performerKidSvg(0, 0, t, 1.05), t, cue(1), 540, 520);
      out += pop(
        badge('うたも ダンスも じょうずな めいじん！', { fill: C.gold, color: C.ink, size: 30, pad: 24 }),
        t, cue(1) + 0.35, 540, 305
      );
    }

    // 中央の矢印：名人に当たった役は…
    const arrP = eo(prog(t, cue(2) - 0.1, 0.75));
    if (arrP > 0) {
      out += arrow(745, 505, 1135, 505, { color: C.redUi, width: 12, head: 30, progress: arrP, dashed: '16 14' });
      out += pop(badge('あたった やくは…', { fill: C.redUi, size: 28, pad: 22 }), t, cue(2), 940, 445);
    }

    // 右：セリフなしの「き の やく」
    if (prog(t, cue(2), 0.2) > 0) {
      out += pop(treeRoleKidSvg(0, 0, t, 1.08), t, cue(2) + 0.2, 1365, 520);
      out += pop(
        badge('き の やく ・ セリフなし', { fill: C.accent, size: 30, pad: 24 }),
        t, cue(2) + 0.45, 1365, 305
      );
    }

    // 下のまとめリボン：これが「役不足」！
    out += pop(
      card(1260, 108, { fill: '#fff', stroke: C.accent, sw: 6, rx: 54 }) +
      text(-205, 2, 'すごい ちから なのに、やくが ちいさすぎる ＝', { size: 34, w: 900, fill: C.ink }) +
      rubyText(385, 10, '「役不足」', 'やくが たりない！', { size: 46, rubySize: 20, fill: C.accent, rubyFill: C.redUi }),
      t, cue(3), 960, 725
    );
    return out;
  },
});

// ---------- 4. てんびん くらべ図解（役不足 vs 力不足） ----------
SCENES.push({
  id: 'sim_scale',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('てんびん で くらべてみよう！', { fill: C.accent, size: 38, pad: 34 }), t, 0.15, 960, 142);

    // 左カード：◎ ほんとうの「役不足」（左に傾く tilt = -0.85）
    const pL = prog(t, cue(1), 1.15);
    const tiltL = -0.85 * Math.min(1.06, back(pL)) + (pL >= 1 ? Math.sin(t * 2.4) * 0.03 : 0);
    const leftScale = scaleWithWeights(0, -64, tiltL, {
      width: 470, scale: 0.72, labelOut: 38, labelSize: 34, subSize: 24,
      leftColor: C.accent, rightColor: C.ochre,
      leftContent: (x, y) => starItem(x, y - 46, 46, { fill: C.gold, stroke: '#8a5d14', face: true, sparkle: true, t }),
      rightContent: (x, y) => leafRoleIcon(x, y - 22, 0.96, t),
      leftLabel: 'すごい ちから',
      leftSub: 'おもくて おおきい',
      rightLabel: 'かるすぎる やく',
      rightSub: 'ちいさな はっぱ',
    });
    const leftCard = card(810, 520, { fill: '#fff', stroke: C.accentSoft, sw: 8 }) +
      g(badge('◎ ほんとうの「役不足」', { fill: C.accent, size: 34, pad: 28 }), { x: 0, y: -214 }) +
      leftScale +
      `<rect x="-320" y="168" width="640" height="66" rx="33" fill="${C.accentSoft}"/>` +
      text(0, 202, '「やく」が たりない！', { size: 38, w: 900, fill: C.accent });
    out += pop(leftCard, t, cue(0) + 0.2, 505, 452);

    // 右カード：× よくある ごかい ＝ じつは「力不足」（右に傾く tilt = +0.85）
    const pR = prog(t, cue(2), 1.15);
    const tiltR = 0.85 * Math.min(1.06, back(pR)) + (pR >= 1 ? Math.sin(t * 2.4 + 1.2) * 0.03 : 0);
    const rightScale = scaleWithWeights(0, -64, tiltR, {
      width: 470, scale: 0.72, labelOut: 40, labelSize: 32, subSize: 24,
      leftColor: C.blueUi, rightColor: C.redUi,
      leftContent: (x, y) => starItem(x, y - 24, 24, { fill: '#8cc8e6', stroke: C.blueUi, face: true }),
      rightContent: (x, y) => crownIcon(x, y - 34, 0.92),
      leftLabel: 'まだ れんしゅう中',
      leftSub: 'ちいさな ほし',
      rightLabel: 'おおきすぎる やく',
      rightSub: 'おもたい おうかん',
    });
    const rightCard = card(810, 520, { fill: '#fff', stroke: C.redSoft, sw: 8 }) +
      g(badge('× ごかい ＝ じつは「力不足」', { fill: C.redUi, size: 32, pad: 24 }), { x: 0, y: -214 }) +
      rightScale +
      `<rect x="-320" y="168" width="640" height="66" rx="33" fill="${C.redSoft}"/>` +
      text(0, 202, '「ちから」が たりない！', { size: 38, w: 900, fill: C.redUi });
    out += pop(rightCard, t, cue(2) - 0.2, 1415, 452);

    // 中央に「ぎゃく!」バッジ（両方がそろったら）
    out += pop(
      `<circle r="44" fill="${C.gold}" stroke="#fff" stroke-width="6" filter="url(#shadow)"/>` +
      text(0, 2, 'ぎゃく!', { size: 24, w: 900, fill: C.ink }),
      t, cue(2) + 0.6, 960, 442
    );

    // しばいぬのまめ（B）が登場してリアクション！
    out += kidShow('B', t, 1770, 860, { s: 0.45, start: cue(3) - 0.3, n: 0, bubble: false });
    out += talkBubble('B', 1365, 774, 1710, 745, 36);
    return out;
  },
});

// ---------- 5. ふくろうのはかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも よく まちがえる！）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.15, 960, 148);

    // 左：親も「へえ！」のまめちしきカード
    const c1 = prog(t, cue(0), 0.5);
    const c2 = prog(t, cue(1), 0.5);
    const c3 = prog(t, cue(3), 0.5);

    const triviaCard = card(1020, 580, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('おとなも よく まちがえる！', { fill: C.ochre, size: 30, pad: 26 }), { x: 0, y: -232 }) +
      // 1段目：文化庁の調査
      g(
        `<rect x="-455" y="-175" width="910" height="122" rx="22" fill="#fff" stroke="${C.line}" stroke-width="3"/>` +
        text(0, -135, 'ぶんかちょうの ちょうさでも、ぎゃくの いみで', { size: 31, w: 900, fill: C.ink }) +
        text(0, -86, 'おぼえている おとなが とっても おおい ことば！', { size: 31, w: 900, fill: C.ochre }),
        { o: c1 }
      ) +
      // 2段目：謙遜の落とし穴
      g(
        `<rect x="-455" y="-32" width="910" height="162" rx="22" fill="#fff5f2" stroke="${C.redSoft}" stroke-width="5"/>` +
        text(0, 6, '× けんそん（へりくだる）で「わたしには 役不足です」というと…', { size: 27, w: 900, fill: C.redUi }) +
        text(0, 56, 'じつは「こんな かんたんな やく じゃ いやだ！」って', { size: 31, w: 900, fill: C.ink }) +
        text(0, 102, 'いみ に なっちゃうから ちゅうい！', { size: 31, w: 900, fill: C.redUi }),
        { o: c2 }
      ) +
      // 3段目：正解の言いかた
      g(
        `<rect x="-455" y="150" width="910" height="114" rx="22" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
        text(-248, 212, '◎ そんな ときは 「', { size: 30, w: 900, fill: C.accent }) +
        rubyText(-26, 222, '力不足', 'ちからぶそく', { size: 42, rubySize: 19, fill: C.accent, rubyFill: C.ink }) +
        text(204, 212, 'です」 が せいかい！', { size: 30, w: 900, fill: C.accent }),
        { o: c3 }
      );
    out += pop(triviaCard, t, cue(0) - 0.1, 615, 495);

    // 右上：漢字1文字のちがいカード
    const pairCard = card(635, 345, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      text(0, -126, 'かんじ 1もじの ちがい！', { size: 32, w: 900, fill: C.ink }) +
      `<rect x="-280" y="-82" width="560" height="106" rx="20" fill="${C.accentSoft}"/>` +
      rubyText(-158, -16, '役不足', 'やくぶそく', { size: 42, rubySize: 19, fill: C.accent, rubyFill: C.ink }) +
      text(90, -28, '「やく」が たりない', { size: 26, w: 900, fill: C.accent }) +
      `<rect x="-280" y="42" width="560" height="106" rx="20" fill="${C.redSoft}"/>` +
      rubyText(-158, 108, '力不足', 'ちからぶそく', { size: 42, rubySize: 19, fill: C.redUi, rubyFill: C.ink }) +
      text(90, 96, '「ちから」が たりない', { size: 26, w: 900, fill: C.redUi });
    out += pop(pairCard, t, cue(0) + 0.5, 1515, 380);

    // ふくろうのはかせ（K）が登場！
    out += kidShow('K', t, 1745, 845, { s: 0.62, start: cue(1) + 0.4, n: 0, bubble: false });
    out += talkBubble('K', 1435, 700, 1680, 700, 34);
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
      const miniTilt = scaleWithWeights(-420, -24, -0.82, {
        width: 240, scale: 0.48,
        leftColor: C.accent, rightColor: C.gold,
        leftContent: (x, y) => starItem(x, y - 36, 36, { fill: C.gold, stroke: '#8a5d14', face: true }),
        rightContent: (x, y) => leafRoleIcon(x, y - 18, 0.85, t),
      });
      let a = pop(
        card(1380, 220, { stroke: C.accentSoft, sw: 6 }) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        miniTilt +
        text(-265, -30, 'すごい じつりょくが あるのに、', { size: 50, w: 900, anchor: 'start', fill: C.ink }) +
        text(-265, 36, 'やくめが かるすぎる こと', { size: 52, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360
      );
      // 番号「2」の中心 (960 - 590 = 370, 360) にぴったり赤い丸＋「せいかい！」
      const ring = prog(t, 0.7, 0.5);
      a += g(
        `<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -135, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 360, o: ring, s: Math.max(back(ring), 0.001) }
      );
      a += chipsRow([
        ['「やく」が かるすぎる', C.accent],
        ['ちからが たりない＝力不足', C.redUi],
        ['てんびんで おぼえよう', C.gold],
      ], t, 960, 625, { size: 36, gap: 30, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'まいにちの なかで、「やくぶそく」を つかってみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 226, o: prog(t, cue(1) + 0.35, 0.4) });

      // チャレンジカード1：クイズカードアイコン
      const quizCardIc = `<g transform="translate(0 -72)">
        <rect x="-54" y="-44" width="108" height="84" rx="16" fill="#fffdf5" stroke="${C.blueUi}" stroke-width="6" transform="rotate(-6)"/>
        <rect x="-46" y="-36" width="108" height="84" rx="16" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="6" transform="rotate(4)"/>
        ${text(8, 8, '？', { size: 54, w: 900, fill: C.blueUi })}
        ${starItem(-58, -32, 16, { fill: C.gold, stroke: '#9a6816' })}
      </g>`;
      b += pop(
        card(690, 385, { stroke: C.blueSoft, sw: 6 }) +
        quizCardIc +
        text(0, 32, '① おうちのひとに クイズを だしてみよう！', { size: 30, w: 900, fill: C.ink }) +
        text(-206, 118, '「', { size: 30, w: 900, fill: C.blueUi }) +
        rubyText(-140, 118, '役不足', 'やくぶそく', { size: 32, rubySize: 17, fill: C.blueUi, rubyFill: C.muted }) +
        text(70, 118, 'って どっちの いみ？」', { size: 30, w: 900, fill: C.blueUi }),
        t, cue(2), 575, 455
      );

      // チャレンジカード2：かわいいおてつだいエプロンアイコン
      const apronIc = `<g transform="translate(0 -72)">
        <path d="M -24 -42 Q 0 -64 24 -42" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"/>
        <path d="M -30 -40 L 30 -40 L 48 48 Q 0 58 -48 48 Z" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="6" stroke-linejoin="round"/>
        <line x1="-38" y1="-2" x2="-66" y2="-8" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
        <line x1="38" y1="-2" x2="66" y2="-8" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
        <rect x="-24" y="6" width="48" height="28" rx="10" fill="#fff" stroke="${C.accent}" stroke-width="4"/>
        ${starItem(0, -14, 15, { fill: C.gold, stroke: '#9a6816' })}
      </g>`;
      b += pop(
        card(690, 385, { stroke: C.accentSoft, sw: 6 }) +
        apronIc +
        text(0, 32, '② おてつだいに チャレンジしてみよう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 112, '「もっと むずかしいのも できるよ！」', { size: 30, w: 900, fill: C.accent }),
        t, cue(3), 1325, 455
      );

      // うさぎのみみ（S）が登場！
      b += kidShow('S', t, 1730, 845, { s: 0.54, start: cue(3) + 0.4, n: 0, bubble: false });
      b += talkBubble('S', 1325, 720, 1665, 705, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ やくぶそく', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
