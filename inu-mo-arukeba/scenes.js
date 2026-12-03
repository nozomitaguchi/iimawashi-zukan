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
const TOPIC = '犬も歩けば棒に当たる';
const EPISODE_NO = 'No.032';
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
// みぢかなことば図鑑 第32話：「犬も歩けば棒に当たる」って、いいこと？わるいこと？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第32話 専用のSVGパーツ ----------

// かわいいおさんぽワンちゃん（中心=からだ中央、dir: 1=右向き, -1=左向き, mood: 'happy'|'bump'|'stay'|'find'）
function walkDogSvg(cx, cy, t, { s = 1, dir = 1, mood = 'happy', walk = true, seed = 0 } = {}) {
  const fur = '#df9a52', furDark = '#b57331', belly = '#fff2dc', line = '#4a3529';
  const phase = walk ? t * 9.5 + seed : 0;
  const legA = walk ? Math.sin(phase) * 20 : 0;
  const legB = walk ? -Math.sin(phase) * 20 : 0;
  const bob = walk ? -Math.abs(Math.sin(phase)) * 6 : Math.sin(t * 2.5 + seed) * 2;
  const tailAng = Math.sin(t * (mood === 'find' ? 14 : 7) + seed) * (mood === 'bump' ? 4 : 18);
  const shakeX = mood === 'bump' ? Math.sin(t * 26 + seed) * 3.5 : 0;

  // 顔の表情（右向き基準、顔は x=+36, y=-24 付近）
  let face = '';
  if (mood === 'bump') {
    face += `
      <!-- ぐるぐる・びっくり目 -->
      <path d="M 38 -31 L 47 -25 L 38 -19" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- ほっぺ＆おどろき口 -->
      <ellipse cx="44" cy="-12" rx="7" ry="4.5" fill="#f49a8e" opacity="0.75"/>
      <ellipse cx="58" cy="-13" rx="6" ry="7" fill="#b94a40" stroke="${line}" stroke-width="3"/>
      <!-- あたまのたんこぶ＆びっくり星 -->
      <ellipse cx="24" cy="-58" rx="13" ry="10" fill="#f0806c" stroke="${line}" stroke-width="3.5"/>
      <path d="M 24 -76 L 26 -70 L 32 -68 L 26 -66 L 24 -60 L 22 -66 L 16 -68 L 22 -70 Z" fill="${C.gold}"/>
      <path d="M 48 -68 L 50 -64 L 54 -62 L 50 -60 L 48 -56 L 46 -60 L 42 -62 L 46 -64 Z" fill="${C.redUi}"/>`;
  } else if (mood === 'find') {
    face += `
      <path d="M 36 -25 Q 43 -34 50 -25" fill="none" stroke="${line}" stroke-width="4.2" stroke-linecap="round"/>
      <ellipse cx="42" cy="-12" rx="8" ry="5" fill="#f49a8e" opacity="0.8"/>
      <path d="M 48 -14 Q 56 -4 64 -14" fill="none" stroke="${line}" stroke-width="3.8" stroke-linecap="round"/>
      <!-- きらきら -->
      <path d="M 68 -56 L 71 -48 L 79 -45 L 71 -42 L 68 -34 L 65 -42 L 57 -45 L 65 -48 Z" fill="${C.gold}"/>`;
  } else if (mood === 'stay') {
    face += `
      <circle cx="43" cy="-26" r="5" fill="${line}"/>
      <circle cx="44.5" cy="-28" r="1.8" fill="#fff"/>
      <ellipse cx="42" cy="-13" rx="7" ry="4.5" fill="#f49a8e" opacity="0.6"/>
      <path d="M 52 -14 L 62 -14" fill="none" stroke="${line}" stroke-width="3.5" stroke-linecap="round"/>`;
  } else {
    face += `
      <circle cx="43" cy="-26" r="5.5" fill="${line}"/>
      <circle cx="44.8" cy="-28" r="2" fill="#fff"/>
      <ellipse cx="42" cy="-13" rx="7.5" ry="4.8" fill="#f49a8e" opacity="0.7"/>
      <path d="M 50 -14 Q 57 -7 64 -14" fill="none" stroke="${line}" stroke-width="3.8" stroke-linecap="round"/>`;
  }

  return `<g transform="translate(${(cx + shakeX).toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${dir * s} ${s})">
    <!-- しっぽ -->
    <g transform="translate(-44 -4) rotate(${tailAng.toFixed(1)})">
      <path d="M 0 0 C -22 -14 -28 -36 -12 -44 C -2 -48 6 -36 -2 -26" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/>
      <path d="M 0 0 C -22 -14 -28 -36 -12 -44 C -2 -48 6 -36 -2 -26" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 奥の足 -->
    <g transform="translate(-24 22) rotate(${legB.toFixed(1)})">
      <rect x="-7" y="0" width="14" height="32" rx="7" fill="${furDark}" stroke="${line}" stroke-width="4"/>
    </g>
    <g transform="translate(20 22) rotate(${legA.toFixed(1)})">
      <rect x="-7" y="0" width="14" height="32" rx="7" fill="${furDark}" stroke="${line}" stroke-width="4"/>
    </g>
    <!-- からだ -->
    <ellipse cx="-4" cy="10" rx="44" ry="26" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <ellipse cx="2" cy="18" rx="28" ry="14" fill="${belly}"/>
    <!-- 手前の足 -->
    <g transform="translate(-28 22) rotate(${legA.toFixed(1)})">
      <rect x="-7" y="0" width="14" height="34" rx="7" fill="${fur}" stroke="${line}" stroke-width="4"/>
    </g>
    <g transform="translate(16 22) rotate(${legB.toFixed(1)})">
      <rect x="-7" y="0" width="14" height="34" rx="7" fill="${fur}" stroke="${line}" stroke-width="4"/>
    </g>
    <!-- 赤い首輪 -->
    <path d="M 16 -8 Q 30 6 44 -2" fill="none" stroke="${C.redUi}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="38" cy="4" r="5" fill="${C.gold}" stroke="${line}" stroke-width="2.5"/>
    <!-- あたま -->
    <ellipse cx="38" cy="-24" rx="34" ry="30" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <!-- マズル（鼻先） -->
    <ellipse cx="60" cy="-16" rx="16" ry="13" fill="${belly}" stroke="${line}" stroke-width="3.5"/>
    <ellipse cx="70" cy="-21" rx="5.5" ry="4" fill="${line}"/>
    <!-- たれ耳 -->
    <path d="M 22 -42 C 10 -44 6 -22 14 -14 C 22 -8 30 -18 28 -36 Z" fill="${furDark}" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
    ${face}
  </g>`;
}

// 木の棒（ポコン！マーク付きオプション）
function stickSvg(cx, cy, { rot = -28, s = 1, hit = false } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <rect x="-54" y="-9" width="108" height="18" rx="9" fill="#9c6638" stroke="#4a3529" stroke-width="4"/>
    <line x1="-26" y1="-3" x2="12" y2="-3" stroke="#bd8654" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-38" cy="2" r="3" fill="#6b4220"/>
    <circle cx="28" cy="-2" r="3.5" fill="#6b4220"/>
    ${hit ? `<g transform="translate(0 -34)">
      <path d="M -24 6 L -12 -10 L 0 4 L 12 -10 L 24 6" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>` : ''}
  </g>`;
}

// かわいいお花
function flowerSvg(cx, cy, { s = 1, col = '#f07c6b', center = '#f5c842' } = {}) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = i * 72;
    petals += `<circle cx="0" cy="-15" r="10.5" fill="${col}" stroke="#4a3529" stroke-width="2.5" transform="rotate(${a})"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="0" y1="0" x2="0" y2="34" stroke="#4d8f57" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="11" cy="22" rx="10" ry="5" fill="#67ad6e" transform="rotate(-24 11 22)"/>
    ${petals}
    <circle cx="0" cy="0" r="9.5" fill="${center}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

// ひらひらちょうちょ
function butterflySvg(cx, cy, t, s = 1) {
  const flap = 0.55 + Math.abs(Math.sin(t * 11)) * 0.45;
  const dy = Math.sin(t * 4.5) * 8;
  return `<g transform="translate(${cx} ${(cy + dy).toFixed(1)}) scale(${s})">
    <g transform="scale(${flap.toFixed(2)} 1)">
      <ellipse cx="-14" cy="-6" rx="14" ry="11" fill="#f7c85c" stroke="#4a3529" stroke-width="2.5"/>
      <ellipse cx="14" cy="-6" rx="14" ry="11" fill="#f7c85c" stroke="#4a3529" stroke-width="2.5"/>
      <ellipse cx="-10" cy="7" rx="10" ry="8" fill="#f29b4b" stroke="#4a3529" stroke-width="2.5"/>
      <ellipse cx="10" cy="7" rx="10" ry="8" fill="#f29b4b" stroke="#4a3529" stroke-width="2.5"/>
    </g>
    <ellipse cx="0" cy="0" rx="3.5" ry="13" fill="#4a3529"/>
  </g>`;
}

// 犬小屋
function dogHouseSvg(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-64" y="-56" width="128" height="96" rx="8" fill="#f4e6cc" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -80 -52 L 0 -114 L 80 -52 Z" fill="#d96b4e" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -30 40 L -30 -8 A 30 30 0 0 1 30 -8 L 30 40 Z" fill="#6b4a34" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

// 江戸いろはかるた「い」の絵札
function karutaCardSvg(cx, cy, t, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})" filter="url(#shadow)">
    <!-- 札の外枠（濃い緑の和ふち） -->
    <rect x="-152" y="-212" width="304" height="424" rx="18" fill="#2e6b54" stroke="#4a3529" stroke-width="5"/>
    <rect x="-136" y="-196" width="272" height="392" rx="10" fill="#fff8e8" stroke="#c89a4b" stroke-width="3.5"/>
    <!-- 右上の赤い丸「い」 -->
    <circle cx="82" cy="-136" r="38" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    ${text(82, -133, 'い', { size: 46, w: 900, fill: '#fff' })}
    <!-- 札のなかの草原とおさんぽ絵 -->
    <ellipse cx="0" cy="90" rx="112" ry="38" fill="#dbead0"/>
    ${walkDogSvg(-18, 42, t, { s: 1.02, dir: 1, mood: 'happy', walk: true, seed: 2 })}
    ${stickSvg(76, -18, { rot: 35, s: 0.72 })}
    ${flowerSvg(-92, 68, { s: 0.72, col: '#f07c6b' })}
    ${flowerSvg(86, 86, { s: 0.68, col: '#69b0d8' })}
    <!-- 下の文字帯 -->
    <rect x="-120" y="128" width="240" height="48" rx="12" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2.5"/>
    ${text(0, 153, 'いぬも あるけば…', { size: 24, w: 900, fill: C.ink })}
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
      rubyText(0, 16, '「犬も歩けば棒に当たる」', 'いぬもあるけば ぼうにあたる', { size: 84, rubySize: 32, fill: C.accent }) +
      text(0, 118, 'いいこと？ わるいこと？ どっちの いみ だろう！', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 336);

    // 左下：しばいぬのまめが登場！（犬のことわざなので元気に反応）
    out += kidShow('B', t, 360, 832, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 715, 668, 425, 678, 42);

    // 右下：草原をとことこ歩くワンちゃん＋棒とお花
    const walkX = 1230 + ((t * 52) % 340);
    out += pop(
      `<ellipse cx="1445" cy="762" rx="285" ry="44" fill="#dfecd4"/>` +
      flowerSvg(1245, 718, { s: 0.85, col: '#f07c6b' }) +
      flowerSvg(1635, 720, { s: 0.82, col: '#69b0d8' }) +
      stickSvg(1560, 622, { rot: -22, s: 0.88 }) +
      walkDogSvg(walkX, 688, t, { s: 1.22, dir: 1, mood: 'happy', walk: true, seed: 1 }),
      t, cue(1) + 0.15, 0, 0);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「犬も歩けば棒に当たる」は どっち？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 158);

    // 問題読み上げ中（選択肢が出るまでの空白を埋める）
    const introO = win(t, 0.45, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(
        `<ellipse cx="960" cy="600" rx="440" ry="62" fill="#e2eed7"/>` +
        // 左の立て看板（いいこと？）
        `<rect x="615" y="420" width="14" height="150" rx="6" fill="#8b6239"/>` +
        `<rect x="520" y="388" width="210" height="68" rx="16" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
        text(625, 424, 'いいこと？', { size: 32, w: 900, fill: C.accent }) +
        // 右の立て看板（わるいこと？）
        `<rect x="1290" y="420" width="14" height="150" rx="6" fill="#8b6239"/>` +
        `<rect x="1185" y="388" width="230" height="68" rx="16" fill="#fdebe5" stroke="${C.redUi}" stroke-width="5"/>` +
        text(1300, 424, 'わるいこと？', { size: 32, w: 900, fill: C.redUi }) +
        // 中央のワンちゃん＋大きな？
        walkDogSvg(945, 535, t, { s: 1.5, dir: 1, mood: 'happy', walk: true, seed: 3 }) +
        text(960, 340, '？', { size: 120, w: 900, fill: C.gold }),
        { o: introO }
      );
    }

    const cur = curLine();
    const cards = [
      ['1', 'いいこと だけ！', 'あるくと うれしい はっけん', C.accent,
        flowerSvg(-95, -18, { s: 0.9, col: '#f07c6b' }) + walkDogSvg(18, -28, t, { s: 0.92, dir: 1, mood: 'find', walk: true, seed: 1 })],
      ['2', 'わるいこと だけ！', 'ぼうに ぶつかって いたい', C.redUi,
        stickSvg(56, -72, { rot: -26, s: 0.72, hit: true }) + walkDogSvg(-16, -24, t, { s: 0.92, dir: 1, mood: 'bump', walk: false, seed: 2 })],
      ['3', 'りょうほう つかう！', 'むかしは わるい・いまは いいも', C.ochre,
        g(badge('むかし：ちゅうい', { fill: '#fdebe5', color: C.redUi, size: 22, pad: 14 }), { x: -102, y: -62 }) +
        g(badge('いま：はっけん！', { fill: C.accentSoft, color: C.accent, size: 22, pad: 14 }), { x: 102, y: -62 }) +
        walkDogSvg(0, 10, t, { s: 0.85, dir: 1, mood: 'happy', walk: true, seed: 4 })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 474;
      const inner = card(500, 424, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-154" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -152, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 104, l1, { size: 36, w: 900, fill: col }) +
        text(0, 156, l2, { size: 27, w: 700, fill: C.muted });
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

// ---------- 3. 動く比喩図解：おさんぽの 3つの くらべっこ ----------
SCENES.push({
  id: 'walk_compare',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('おさんぽ くらべ：むかし と いま の いみ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 146);

    // 1) 左カード：むかしの意味（うろうろすると棒にポコン！）
    const pOld = eo(prog(t, cue(1), 2.1));
    const hitOld = t >= cue(1) + 1.9;
    const dogOldX = lerp(-155, 22, pOld);
    const stickY = hitOld ? -42 : lerp(-130, -42, prog(t, cue(1) + 1.4, 0.5));
    const oldCard = card(548, 590, { fill: '#fff8f5', stroke: C.redUi, sw: 6 }) +
      g(badge('むかし（えどじだい）', { fill: C.redUi, size: 28, pad: 22 }), { x: 0, y: -242 }) +
      // 道と草
      `<rect x="-236" y="42" width="472" height="58" rx="18" fill="#efe2cc"/>` +
      `<line x1="-210" y1="71" x2="210" y2="71" stroke="#c8b496" stroke-width="4" stroke-dasharray="16 14"/>` +
      // ワンちゃんと落ちてくる棒
      walkDogSvg(dogOldX, 24, t, { s: 1.05, dir: 1, mood: hitOld ? 'bump' : 'happy', walk: !hitOld, seed: 1 }) +
      (t >= cue(1) + 1.3 ? stickSvg(58, stickY, { rot: -24, s: 0.92, hit: hitOld }) : '') +
      (hitOld ? text(146, -86, 'ポコン！', { size: 32, w: 900, fill: C.redUi }) : '') +
      // 下のまとめ
      g(
        text(0, 152, 'よけいなことで うろうろすると', { size: 27, w: 700, fill: C.ink }) +
        text(0, 198, 'たいへんなめに あうよ（ちゅうい）', { size: 28, w: 900, fill: C.redUi }),
        { o: prog(t, cue(2) - 0.1, 0.45) }
      );
    out += pop(oldCard, t, cue(0), 360, 514);

    // 2) 中央カード：おうちで じっと（ぶつからないけど発見もゼロ）
    const stayCard = card(548, 590, { fill: '#f8f6f0', stroke: C.line, sw: 5 }) +
      g(badge('おうちで じっと', { fill: C.muted, size: 28, pad: 22 }), { x: 0, y: -242 }) +
      `<ellipse cx="0" cy="68" rx="210" ry="34" fill="#e5e0d4"/>` +
      dogHouseSvg(-30, 26, 1.05) +
      walkDogSvg(28, 34, t, { s: 0.95, dir: 1, mood: 'stay', walk: false, seed: 2 }) +
      // 棒はバツ、お花も遠くで半透明
      g(stickSvg(-140, -108, { rot: -20, s: 0.65 }) + cross(-140, -108, 0.42, C.muted), { o: 0.7 }) +
      g(flowerSvg(168, -68, { s: 0.78, col: '#f07c6b' }) + text(168, -12, 'とおい…', { size: 22, w: 700, fill: C.muted }), { o: 0.5 }) +
      g(
        text(0, 152, 'ぼうには あたらないけれど…', { size: 27, w: 700, fill: C.ink }) +
        text(0, 198, 'たのしい はっけんも ゼロ', { size: 29, w: 900, fill: C.muted }),
        { o: prog(t, cue(4) - 0.1, 0.45) }
      );
    out += pop(stayCard, t, cue(3), 960, 514);

    // 3) 右カード：いまの意味（とことこ歩いてステキな発見！）
    const pNew = eo(prog(t, cue(5) + 0.15, 2.4));
    const dogNewX = lerp(-160, 15, pNew);
    const found = pNew > 0.75;
    const newCard = card(548, 590, { fill: '#f5fcf8', stroke: C.accent, sw: 7 }) +
      g(badge('いま（おさんぽ はっけん！）', { fill: C.accent, size: 28, pad: 20 }), { x: 0, y: -242 }) +
      `<rect x="-236" y="42" width="472" height="58" rx="18" fill="#dcecd2"/>` +
      // お花・ちょうちょ・きらきら発見アイテム
      flowerSvg(124, 34, { s: 0.98, col: '#f07c6b' }) +
      flowerSvg(188, 44, { s: 0.88, col: '#5fa8d3' }) +
      butterflySvg(148, -68, t, 1.05) +
      walkDogSvg(dogNewX, 24, t, { s: 1.05, dir: 1, mood: found ? 'find' : 'happy', walk: !found, seed: 3 }) +
      (found ? pop(badge('みつけた！', { fill: C.gold, color: C.ink, size: 26, pad: 18 }), t, cue(5) + 1.8, 130, -135) : '') +
      g(
        text(0, 152, 'どんどん うごいて みると', { size: 27, w: 700, fill: C.ink }) +
        text(0, 198, 'うれしい ことに であえるよ！', { size: 29, w: 900, fill: C.accent }),
        { o: prog(t, cue(5) + 0.6, 0.45) }
      );
    out += pop(newCard, t, cue(5) - 0.1, 1560, 514);
    return out;
  },
});

// ---------- 4. 語源のひみつ＆親も「へえ！」（いろはかるた＋文化庁調査） ----------
SCENES.push({
  id: 'karuta',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（えどじだいの「いろはかるた」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 146);

    // 左カード：いろはかるた「い」の札＋意味のひろがり
    const leftCard = card(870, 585, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('おしょうがつの「いろはかるた」', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -236 }) +
      karutaCardSvg(-210, 18, t, 0.96) +
      // 右側の説明ステップ
      g(
        card(395, 118, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        text(0, -18, 'さいしょの「い」の ふだ！', { size: 27, w: 900, fill: C.redUi }) +
        text(0, 26, 'みんなに だいにんき に', { size: 25, w: 700, fill: C.ink }),
        { x: 186, y: -115, o: prog(t, cue(1), 0.45) }
      ) +
      arrow(186, -42, 186, 12, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(2), 0.5)) }) +
      g(
        card(395, 168, { fill: C.accentSoft, stroke: C.accent, sw: 6 }) +
        text(0, -42, 'たのしい え から…', { size: 24, w: 700, fill: C.muted }) +
        text(0, 4, '「やってみれば', { size: 30, w: 900, fill: C.accent }) +
        text(0, 48, 'いいこと あるよ！」も', { size: 30, w: 900, fill: C.accent }),
        { x: 186, y: 112, o: prog(t, cue(3) - 0.1, 0.45) }
      );
    out += pop(leftCard, t, cue(0), 535, 514);

    // 右上カード：親も「へえ！」まめちしき（文化庁「国語に関する世論調査」）
    const barGood = eo(prog(t, cue(5) + 0.2, 0.9));
    const barBad = eo(prog(t, cue(5) + 0.5, 0.9));
    const parentCard = card(760, 390, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」まめちしき', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -144 }) +
      text(0, -82, 'ぶんかちょう「こくごに かんする よろんちょうさ」', { size: 24, w: 900, fill: C.ink }) +
      // 棒グラフ：いいことにであえる vs わるいめにあう
      text(-310, -24, 'いいことに であえる（いま）', { size: 23, w: 900, fill: C.accent, anchor: 'start' }) +
      `<rect x="-310" y="-2" width="${(470 * barGood).toFixed(1)}" height="34" rx="12" fill="${C.accent}"/>` +
      (barGood > 0.8 ? text(178, 16, 'おおい！', { size: 24, w: 900, fill: C.accent, anchor: 'start' }) : '') +
      text(-310, 62, 'わるいめに あう（むかし）', { size: 23, w: 900, fill: C.redUi, anchor: 'start' }) +
      `<rect x="-310" y="84" width="${(275 * barBad).toFixed(1)}" height="34" rx="12" fill="${C.redUi}"/>` +
      g(
        text(0, 152, 'じしょにも「むかし」と「いま」の りょうほうの いみが のっているよ', { size: 22, w: 700, fill: C.muted }),
        { o: prog(t, cue(6) - 0.1, 0.45) }
      );
    out += pop(parentCard, t, cue(0) + 0.2, 1415, 412);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 840, { s: 0.60, start: cue(3) + 0.5, n: 0, bubble: false });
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
        text(-615, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        walkDogSvg(-462, 6, t, { s: 0.72, dir: 1, mood: 'find', walk: true, seed: 5 }) +
        text(-345, -24, 'むかしは わるいこと、いまは いいことも', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-345, 36, 'りょうほう つかう！', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.65, 0.5);
      // 正解の赤丸は「3」の丸の中心 (960 - 615 = 345, 360) にぴったり
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 345, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['むかし＝でしゃばると ちゅうい', C.redUi],
        ['いま＝あるくと うれしい はっけん', C.accent],
        ['いろはかるたの「い」の ふだ', C.gold],
      ], t, 960, 622, { size: 34, gap: 26, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 158);
      // チャレンジカード1：ちいさな おさんぽ たんけん
      b += pop(
        card(690, 365, { stroke: C.accentSoft, sw: 6 }) +
        `<ellipse cx="0" cy="-30" rx="220" ry="30" fill="#e1eed5"/>` +
        walkDogSvg(-86, -54, t, { s: 0.88, dir: 1, mood: 'find', walk: true, seed: 6 }) +
        flowerSvg(78, -56, { s: 0.9, col: '#f07c6b' }) +
        butterflySvg(146, -108, t, 0.9) +
        cloud(-160, -124, 0.36, '#d9eef7', 0.95) +
        text(0, 56, '① ちいさな おさんぽ たんけん を しよう！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 114, 'おはな・むし・おもしろい くもを さがそう', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 0.8, 555, 434);
      // チャレンジカード2：みつけたらことわざを言ってみよう
      b += pop(
        card(690, 365, { stroke: C.goldSoft, sw: 6 }) +
        g(bubble(560, 116, '「いぬも あるけば ぼうに あたる、だね！」', { size: 27, tail: 'left', fill: '#fffdf5', color: C.accent }), { x: 0, y: -74 }) +
        text(0, 56, '② みつけたら おうちのひとに おしえてね', { size: 30, w: 900, fill: C.ink }) +
        text(0, 114, 'まず いっぽ あるくと ステキな はっけん！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2) + 0.4, 1325, 434);
      // 右下：うさぎのみみ登場！
      b += kidShow('S', t, 1730, 835, { s: 0.54, start: cue(3) + 0.3, n: 0, bubble: false });
      b += talkBubble('S', 1390, 712, 1675, 680, 36);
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
    out += g(badge(EPISODE_NO + ' ｜ いぬもあるけば ぼうにあたる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
