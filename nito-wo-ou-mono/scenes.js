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
const TOPIC = '二兎を追う者は一兎をも得ず';
const EPISODE_NO = 'No.009';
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
// みぢかなことば図鑑 第9話：「二兎を追う者は一兎をも得ず」って、どうして1ぴきもつかまらないの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第9話 専用のSVGパーツ ----------

// のはらでぴょんぴょん逃げる野生のうさぎ（みみとは区別した絵本タッチの茶色系子うさぎ）
// dir: 1 = 右向き（右へ進む）, -1 = 左向き（左へ進む）
function wildBunnySvg(x, y, t, {
  dir = 1, s = 1, hopPhase = 0, hopping = true,
  fur = '#e6c596', shade = '#d4ad76', earIn = '#f4b9a8',
  tag = '', tagColor = C.redUi, o = 1,
} = {}) {
  const ph = t * 7.2 + hopPhase;
  const hopY = hopping ? Math.abs(Math.sin(ph)) * 16 : 0;
  const tilt = hopping ? Math.sin(ph * 2) * -8 : 0;
  const stretch = hopping ? 1 + Math.sin(ph * 2) * 0.06 : 1;
  let out = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${clamp(o)}">`;
  // 地面のかげ
  const shScale = 1 - hopY / 42;
  out += `<ellipse cx="0" cy="24" rx="${(34 * shScale).toFixed(1)}" ry="${(9 * shScale).toFixed(1)}" fill="#84a86e" opacity="0.38"/>`;
  out += `<g transform="translate(0 ${(-hopY).toFixed(1)}) scale(${(dir * s * stretch).toFixed(3)} ${(s / stretch).toFixed(3)}) rotate(${tilt.toFixed(1)})">
    <!-- ふわふわ白しっぽ -->
    <circle cx="-36" cy="2" r="12" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <!-- うしろあし -->
    <ellipse cx="-24" cy="18" rx="16" ry="8" transform="rotate(-14 -24 18)" fill="${shade}" stroke="#4a3529" stroke-width="3.5"/>
    <!-- からだ -->
    <ellipse cx="-2" cy="4" rx="30" ry="20" fill="${fur}" stroke="#4a3529" stroke-width="3.8"/>
    <!-- まえあし -->
    <ellipse cx="22" cy="17" rx="13" ry="7" transform="rotate(16 22 17)" fill="${fur}" stroke="#4a3529" stroke-width="3.5"/>
    <!-- ながい耳（後ろ） -->
    <ellipse cx="14" cy="-34" rx="7.5" ry="22" transform="rotate(-24 14 -34)" fill="${shade}" stroke="#4a3529" stroke-width="3.5"/>
    <!-- あたま -->
    <circle cx="24" cy="-12" r="18" fill="${fur}" stroke="#4a3529" stroke-width="3.8"/>
    <!-- ながい耳（前） -->
    <g transform="translate(18 -34) rotate(-14)">
      <ellipse cx="0" cy="0" rx="8" ry="23" fill="${fur}" stroke="#4a3529" stroke-width="3.5"/>
      <ellipse cx="0" cy="2" rx="4" ry="14" fill="${earIn}"/>
    </g>
    <!-- ほっぺ・目・はな -->
    <circle cx="28" cy="-8" r="5" fill="#f4a298" opacity="0.65"/>
    <circle cx="31" cy="-16" r="3.4" fill="#4a3529"/>
    <circle cx="32.2" cy="-17.2" r="1.2" fill="#fff"/>
    <circle cx="41" cy="-11" r="2.6" fill="#ec8d84"/>
  </g>`;
  // タグは左右反転させずに表示
  if (tag) {
    out += `<g transform="translate(0 ${(-64 * s - hopY * 0.4).toFixed(1)})">
      <circle r="19" fill="${tagColor}" stroke="#fff" stroke-width="3.5"/>
      ${text(0, 1, tag, { size: 22, w: 900, fill: '#fff', ls: 0 })}
    </g>`;
  }
  out += `</g>`;
  return out;
}

// おにごっこをする子ども（麦わら帽子・元気なチューニック）
// dir: 1 = 右向き, -1 = 左向き
function runnerSvg(x, y, t, { dir = 1, running = true, tired = false, happy = false, s = 1 } = {}) {
  const step = running ? Math.sin(t * 15) * 11 : 0;
  const bob = running ? Math.abs(Math.sin(t * 15)) * 5 : tired ? Math.sin(t * 5) * 2.5 : happy ? Math.abs(Math.sin(t * 7)) * 7 : 0;
  const lean = tired ? 8 : running ? 6 : 0;
  let out = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">`;
  out += `<ellipse cx="0" cy="34" rx="26" ry="8" fill="#6f945a" opacity="0.35"/>`;
  out += `<g transform="translate(0 ${(-bob).toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)}) rotate(${lean})">
    <!-- あし -->
    <line x1="-6" y1="8" x2="${(-8 - step).toFixed(1)}" y2="30" stroke="#4a3529" stroke-width="6.5" stroke-linecap="round"/>
    <line x1="6" y1="8" x2="${(8 + step).toFixed(1)}" y2="30" stroke="#4a3529" stroke-width="6.5" stroke-linecap="round"/>
    <!-- うで（うしろ） -->
    ${happy
      ? `<line x1="-12" y1="-12" x2="-26" y2="-36" stroke="#f6d6bd" stroke-width="7" stroke-linecap="round"/>`
      : `<line x1="-10" y1="-10" x2="${(-18 + step * 0.8).toFixed(1)}" y2="8" stroke="#f6d6bd" stroke-width="7" stroke-linecap="round"/>`}
    <!-- からだ -->
    <path d="M -15 -18 L 15 -18 L 20 12 L -20 12 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <!-- うで（まえ） -->
    ${happy
      ? `<line x1="12" y1="-12" x2="26" y2="-36" stroke="#f6d6bd" stroke-width="7" stroke-linecap="round"/>`
      : `<line x1="10" y1="-10" x2="${(18 - step * 0.8).toFixed(1)}" y2="8" stroke="#f6d6bd" stroke-width="7" stroke-linecap="round"/>`}
    <!-- 頭 -->
    <circle cx="0" cy="-30" r="15" fill="#f6d6bd" stroke="#4a3529" stroke-width="3.5"/>
    <!-- 目と口 -->
    ${tired
      ? `<path d="M 3 -33 L 9 -30 L 3 -27" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
         <ellipse cx="7" cy="-22" rx="4.5" ry="3.2" fill="#c95c46"/>`
      : happy
        ? `<path d="M 2 -32 Q 6 -36 10 -32" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
           <path d="M 3 -24 Q 7 -19 11 -24" fill="none" stroke="#4a3529" stroke-width="2.6" stroke-linecap="round"/>`
        : `<circle cx="6" cy="-31" r="2.6" fill="#4a3529"/>
           <path d="M 3 -23 Q 7 -20 11 -23" fill="none" stroke="#4a3529" stroke-width="2.4" stroke-linecap="round"/>`}
    <!-- むぎわら帽子 -->
    <ellipse cx="0" cy="-42" rx="27" ry="6.5" fill="${C.gold}" stroke="#8a621c" stroke-width="3"/>
    <path d="M -15 -43 Q 0 -62 15 -43 Z" fill="${C.gold}" stroke="#8a621c" stroke-width="3"/>
    <path d="M -14 -45 Q 0 -41 14 -45" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
  // つかれたときの汗しずく
  if (tired) {
    const dy = (t * 28) % 14;
    out += `<path d="M 28 ${(-54 + dy).toFixed(1)} Q 34 ${(-44 + dy).toFixed(1)} 28 ${(-40 + dy).toFixed(1)} Q 22 ${(-44 + dy).toFixed(1)} 28 ${(-54 + dy).toFixed(1)} Z" fill="${C.blueUi}" opacity="${(1 - dy / 16).toFixed(2)}"/>`;
    out += `<path d="M -28 ${(-46 + (dy + 7) % 14).toFixed(1)} Q -22 ${(-36 + (dy + 7) % 14).toFixed(1)} -28 ${(-32 + (dy + 7) % 14).toFixed(1)} Q -34 ${(-36 + (dy + 7) % 14).toFixed(1)} -28 ${(-46 + (dy + 7) % 14).toFixed(1)} Z" fill="${C.blueUi}" opacity="${(1 - ((dy + 7) % 14) / 16).toFixed(2)}"/>`;
  }
  out += `</g>`;
  return out;
}

// ゴール旗
function goalFlag(x, y, label, col, k = 1) {
  if (k <= 0.01) return '';
  const w = tw(label, 28, 900, 0.04) + 38;
  return g(`
    <line x1="0" y1="0" x2="0" y2="-78" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <rect x="0" y="-82" width="${w}" height="46" rx="12" fill="${col}"/>
    ${text(w / 2, -59, label, { size: 28, w: 900, fill: '#fff' })}
  `, { x, y, s: Math.max(back(k), 0.001), o: clamp(k * 2) });
}

// 折れ線上の位置と向き（progress 0..1）
function pathPos(pts, progress) {
  const p = clamp(progress);
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(d); total += d;
  }
  let rem = total * p;
  for (let i = 0; i < segs.length; i++) {
    if (rem <= segs[i] || i === segs.length - 1) {
      const u = segs[i] > 0 ? clamp(rem / segs[i]) : 0;
      const x = lerp(pts[i][0], pts[i + 1][0], u), y = lerp(pts[i][1], pts[i + 1][1], u);
      const dx = pts[i + 1][0] - pts[i][0];
      return { x, y, dir: dx < -2 ? -1 : dx > 2 ? 1 : 1 };
    }
    rem -= segs[i];
  }
  return { x: pts[0][0], y: pts[0][1], dir: 1 };
}

// ---------- クイズ・答え用カスタムSVGアイコン ----------

// 1番：みぎと ひだり どっちも追いかけて力が分かれるアイコン
function iconSplitArrows(cx, cy, t, s = 1) {
  const w = Math.sin(t * 5) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${arrow(-18, 0, -108 - w, -22, { color: C.redUi, width: 11, head: 22 })}
    ${arrow(18, 0, 108 + w, 22, { color: C.blueUi, width: 11, head: 22 })}
    <circle cx="0" cy="0" r="28" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M -12 -6 L -5 -2 L -12 2 M 12 -6 L 5 -2 L 12 2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -8 10 Q 0 5 8 10" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
    ${text(-74, -46, '← 50%', { size: 22, w: 900, fill: C.redUi })}
    ${text(74, 52, '50% →', { size: 22, w: 900, fill: C.blueUi })}
  </g>`;
}

// 2番：2ひきのうさぎが手をつないで助け合うアイコン
function iconHandHoldBunnies(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左うさぎ -->
    <g transform="translate(-52 ${bob.toFixed(1)})">
      <ellipse cx="-10" cy="-42" rx="8" ry="22" transform="rotate(-12 -10 -42)" fill="#e6c596" stroke="#4a3529" stroke-width="3.5"/>
      <ellipse cx="8" cy="-42" rx="8" ry="22" transform="rotate(10 8 -42)" fill="#e6c596" stroke="#4a3529" stroke-width="3.5"/>
      <ellipse cx="0" cy="22" rx="24" ry="26" fill="#e6c596" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="0" cy="-10" r="22" fill="#e6c596" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="8" cy="-12" r="3" fill="#4a3529"/><circle cx="-4" cy="-12" r="3" fill="#4a3529"/>
      <path d="M -2 -3 Q 3 2 8 -3" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <!-- 右うさぎ -->
    <g transform="translate(52 ${(-bob).toFixed(1)})">
      <ellipse cx="-8" cy="-42" rx="8" ry="22" transform="rotate(-10 -8 -42)" fill="#d8cbb8" stroke="#4a3529" stroke-width="3.5"/>
      <ellipse cx="10" cy="-42" rx="8" ry="22" transform="rotate(12 10 -42)" fill="#d8cbb8" stroke="#4a3529" stroke-width="3.5"/>
      <ellipse cx="0" cy="22" rx="24" ry="26" fill="#d8cbb8" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="0" cy="-10" r="22" fill="#d8cbb8" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="-8" cy="-12" r="3" fill="#4a3529"/><circle cx="4" cy="-12" r="3" fill="#4a3529"/>
      <path d="M -8 -3 Q -3 2 2 -3" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <!-- つないだ手 -->
    <path d="M -28 20 Q 0 32 28 20" fill="none" stroke="#4a3529" stroke-width="8" stroke-linecap="round"/>
    <circle cx="0" cy="24" r="10" fill="${C.redUi}"/>
    <!-- 小さなハート -->
    <path d="M 0 -46 C -10 -62 -26 -48 0 -30 C 26 -48 10 -62 0 -46 Z" fill="${C.redUi}" opacity="0.9"/>
  </g>`;
}

// 3番：2ひきいるとまぶしくて見えないアイコン
function iconDazzleBunnies(cx, cy, t, s = 1) {
  const rot = t * 24;
  let rays = '';
  for (let k = 0; k < 10; k++) {
    const a = k * 36 + rot;
    rays += `<line x1="0" y1="-56" x2="0" y2="-74" stroke="${C.gold}" stroke-width="6.5" stroke-linecap="round" transform="rotate(${a.toFixed(1)})"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="64" fill="${C.goldSoft}" opacity="0.85"/>
    ${rays}
    <g transform="translate(-32 8) scale(0.72)">
      <ellipse cx="-8" cy="-38" rx="7" ry="20" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="8" cy="-38" rx="7" ry="20" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-6" r="22" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
      <circle cx="-6" cy="-8" r="3" fill="#4a3529"/><circle cx="6" cy="-8" r="3" fill="#4a3529"/>
    </g>
    <g transform="translate(32 8) scale(0.72)">
      <ellipse cx="-8" cy="-38" rx="7" ry="20" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="8" cy="-38" rx="7" ry="20" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-6" r="22" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
      <circle cx="-6" cy="-8" r="3" fill="#4a3529"/><circle cx="6" cy="-8" r="3" fill="#4a3529"/>
    </g>
    <!-- きらきら星 -->
    <path d="M 0 -42 L 6 -28 L 20 -22 L 6 -16 L 0 -2 L -6 -16 L -20 -22 L -6 -28 Z" fill="${C.gold}"/>
  </g>`;
}

// チャレンジ①アイコン：クレヨンとおかたづけボックス
function iconCrayonBox(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- おかたづけボックス（右） -->
    <g transform="translate(56 8)">
      <rect x="-46" y="-26" width="92" height="62" rx="14" fill="${C.gold}" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-52" y="-36" width="104" height="18" rx="8" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
      <rect x="-18" y="-8" width="36" height="12" rx="6" fill="#fffaf0"/>
      <!-- しまわれたブロック -->
      <rect x="-26" y="-54" width="24" height="20" rx="5" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="16" cy="-46" r="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- おえかきクレヨンと画用紙（左） -->
    <g transform="translate(-54 4)">
      <rect x="-48" y="-34" width="82" height="68" rx="10" fill="#fff" stroke="#4a3529" stroke-width="4"/>
      <circle cx="-22" cy="-8" r="11" fill="${C.gold}"/>
      <path d="M -34 20 Q -14 -4 8 20" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
      <!-- クレヨン -->
      <g transform="translate(20 4) rotate(-32)">
        <rect x="-9" y="-38" width="18" height="58" rx="5" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
        <path d="M -9 -38 L 0 -54 L 9 -38 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="-9" y="-14" width="18" height="12" fill="#fffaf0" opacity="0.85"/>
      </g>
    </g>
  </g>`;
}

// チャレンジ②アイコン：「いまのこと」にしゅうちゅう（きらきら星＆おちゃわん＋つみき）
function iconFocusNow(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4) * 0.05;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="64" fill="${C.accentSoft}" opacity="0.85"/>
    <!-- おちゃわん（左） -->
    <g transform="translate(-44 12)">
      <path d="M -30 -4 Q -26 26 0 26 Q 26 26 30 -4 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
      <path d="M -24 -4 Q 0 -24 24 -4 Z" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-12" y="25" width="24" height="8" rx="3" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    </g>
    <!-- つみき（右） -->
    <g transform="translate(46 12)">
      <rect x="-26" y="4" width="52" height="28" rx="6" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
      <polygon points="0,-32 -22,4 22,4" fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    </g>
    <!-- しゅうちゅうの星 -->
    <g transform="translate(0 -42) scale(${pulse.toFixed(3)})">
      <path d="M 0 -24 L 6 -8 L 22 -6 L 9 4 L 13 20 L 0 11 L -13 20 L -9 4 L -22 -6 L -6 -8 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
  </g>`;
}

// のはらマップの共通背景（x:80..1090, y:155..830）
function meadowCard(t, { clipId = 'meadowclip' } = {}) {
  let out = `<g>`;
  out += `<rect x="80" y="155" width="1010" height="675" rx="32" fill="#e8f4df" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
  out += `<clipPath id="${clipId}"><rect x="84" y="159" width="1002" height="667" rx="28"/></clipPath><g clip-path="url(#${clipId})">`;
  // やわらかい空の帯と太陽・雲
  out += `<rect x="80" y="155" width="1010" height="118" fill="#dff0fa"/>`;
  out += `<ellipse cx="360" cy="285" rx="400" ry="92" fill="#d8ecc9"/>`;
  out += `<ellipse cx="850" cy="295" rx="360" ry="88" fill="#cee6be"/>`;
  out += `<rect x="80" y="270" width="1010" height="565" fill="#e8f4df"/>`;
  out += `<ellipse cx="305" cy="390" rx="215" ry="110" fill="#dcedcf" opacity="0.8"/>`;
  out += `<ellipse cx="860" cy="690" rx="250" ry="130" fill="#dcedcf" opacity="0.8"/>`;
  // 雲と太陽
  out += cloud(280 + Math.sin(t * 0.4) * 14, 206, 0.42, '#fff', 0.92);
  out += cloud(760 - Math.sin(t * 0.35) * 12, 200, 0.36, '#fff', 0.88);
  const sunRot = t * 14;
  out += g(`<g transform="rotate(${sunRot})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="-34" x2="0" y2="-44" stroke="${C.gold}" stroke-width="5.5" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
    <circle r="24" fill="${C.gold}"/>`, { x: 1015, y: 212 });
  // ちいさなお花と草むら
  const flowers = [[170, 690, '#f4a298'], [260, 760, '#f5c956'], [425, 745, '#fff'], [845, 345, '#f4a298'], [980, 465, '#f5c956'], [745, 770, '#fff']];
  flowers.forEach(([fx, fy, fc]) => {
    out += `<circle cx="${fx}" cy="${fy}" r="7" fill="${fc}"/><circle cx="${fx}" cy="${fy}" r="3" fill="${C.gold}"/>`;
  });
  const tufts = [[190, 520], [465, 665], [750, 425], [940, 555], [310, 640], [655, 725]];
  tufts.forEach(([gx, gy]) => {
    out += `<path d="M ${gx - 12} ${gy} Q ${gx - 8} ${gy - 16} ${gx - 2} ${gy} M ${gx} ${gy} Q ${gx + 4} ${gy - 18} ${gx + 10} ${gy}" fill="none" stroke="#97c083" stroke-width="4" stroke-linecap="round"/>`;
  });
  // スタート地点の点線まる
  out += `<circle cx="585" cy="505" r="46" fill="rgba(255,250,240,0.65)" stroke="${C.accent}" stroke-width="4" stroke-dasharray="10 8"/>`;
  out += text(585, 571, 'スタート', { size: 22, w: 900, fill: C.accent });
  return out;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // メインのことわざカード
    out += pop(card(1360, 325, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      rubyText(0, 12, '「二兎を追う者は一兎をも得ず」', 'にとをおうものは　いっとをもえず', { size: 68, rubySize: 28, fill: C.accent }) +
      text(0, 112, '2ひき いっしょに おいかけると、どうなっちゃう？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 338);

    // 右下：反対方向へぴょんぴょん逃げる2ひきのうさぎミニのはら
    const hopSpan = eo(prog(t, cue(1), 2.4));
    const bLx = lerp(-70, -210, hopSpan), bRx = lerp(70, 210, hopSpan);
    const meadowMini = card(770, 255, { fill: '#eaf5e2', stroke: C.accentSoft, sw: 5 }) +
      `<ellipse cx="0" cy="64" rx="310" ry="38" fill="#d4e9c7"/>` +
      arrow(-18, -10, -145, -18, { color: C.blueUi, width: 8, head: 18, progress: hopSpan, dashed: '10 10' }) +
      arrow(18, -10, 145, -18, { color: C.redUi, width: 8, head: 18, progress: hopSpan, dashed: '10 10' }) +
      wildBunnySvg(bLx, 34, t, { dir: -1, s: 1.05, hopPhase: 0, fur: '#e6c596' }) +
      wildBunnySvg(bRx, 34, t, { dir: 1, s: 1.05, hopPhase: 1.4, fur: '#d8cbb8', shade: '#c2b29c' }) +
      g(badge('← ぴょん', { fill: C.blueUi, size: 24, pad: 18 }), { x: -215, y: -74, o: prog(t, cue(1) + 0.5, 0.4) }) +
      g(badge('ぴょん →', { fill: C.redUi, size: 24, pad: 18 }), { x: 215, y: -74, o: prog(t, cue(1) + 0.7, 0.4) });
    out += pop(meadowMini, t, cue(1) - 0.1, 1395, 675);

    // しばいぬのまめ（B）が登場して質問！
    out += kidShow('B', t, 290, 835, { s: 0.56, start: cue(1), n: 0, act: 'nod', bubble: false });
    out += talkBubble('B', 655, 680, 352, 680, 42);
    out += pop(g(bubble(126, 106, '？', { size: 68, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(2) + 0.2, 1735, 255);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：どうして 1ぴきも つかまらないの？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'みぎと ひだり おいかけて', 'ちからが わかれて とどかない', iconSplitArrows(0, -48, t, 0.98)],
      ['2', '2ひきの うさぎが', 'てをつないで たすけあう', iconHandHoldBunnies(0, -44, t, 0.98)],
      ['3', 'うさぎが 2ひき いると', 'まぶしくて みえない', iconDazzleBunnies(0, -44, t, 0.96)],
    ];
    cards.forEach(([num, line1, line2, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 480;
      const inner = card(510, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-150" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -148, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, line1, { size: 32, w: 900, fill: C.ink }) +
        text(0, 148, line2, { size: 28, w: 700, fill: active ? C.redUi : C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 752, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 796, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. じっけん① 2ひき いっしょに おいかける（2方向ベクトル分散図） ----------
const ZIG_PTS = [
  [585, 505],
  [495, 452],
  [670, 555],
  [505, 460],
  [660, 548],
  [560, 490],
  [585, 505],
];

SCENES.push({
  id: 'sim_two',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += meadowCard(t, { clipId: 'mclip2' });

    // 2ひきのうさぎ：A は左上へ、B は右下へぴょんぴょん逃げる
    const p1 = eo(prog(t, cue(1), 2.8)) * 0.52;
    const p2 = eo(prog(t, cue(2), 5.2)) * 0.48;
    const bpA = clamp(p1 + p2);
    const bpB = clamp(eo(prog(t, cue(1) + 0.45, 2.8)) * 0.52 + eo(prog(t, cue(2), 5.2)) * 0.48);

    const ax = lerp(505, 195, bpA), ay = lerp(450, 275, bpA);
    const bx = lerp(665, 955, bpB), by = lerp(555, 695, bpB);

    // 2方向へ分裂するベクトル矢印（途中で届かない50%ベクトル）
    const vecP = eo(prog(t, cue(2), 1.4));
    if (vecP > 0) {
      out += arrow(550, 484, 385, 392, { color: C.redUi, width: 12, head: 24, progress: vecP, dashed: '14 12' });
      out += arrow(620, 526, 785, 618, { color: C.blueUi, width: 12, head: 24, progress: vecP, dashed: '14 12' });
      out += g(badge('← 50%', { fill: C.redUi, size: 24, pad: 18 }), { x: 432, y: 472, o: vecP });
      out += g(badge('50% →', { fill: C.blueUi, size: 24, pad: 18 }), { x: 740, y: 540, o: vecP });
    }

    // 追いかける人：真ん中でジグザグ行ったり来たりしてヘトヘト！
    const zigDur = Math.max(3.2, cue(4) - cue(2) - 0.2);
    const zigP = prog(t, cue(2), zigDur);
    const rPos = zigP > 0 ? pathPos(ZIG_PTS, zigP) : { x: 585, y: 505, dir: -1 };
    const isTired = t >= cue(4) - 0.3;
    const isRunning = zigP > 0 && zigP < 0.99;

    // 2ひきのうさぎとランナーを描画
    out += wildBunnySvg(ax, ay, t, { dir: -1, s: 1.02, hopPhase: 0, hopping: bpA > 0 && bpA < 0.99, fur: '#e6c596', tag: 'A', tagColor: C.redUi });
    out += wildBunnySvg(bx, by, t, { dir: 1, s: 1.02, hopPhase: 1.5, hopping: bpB > 0 && bpB < 0.99, fur: '#d8cbb8', shade: '#c0b09a', tag: 'B', tagColor: C.blueUi });
    out += runnerSvg(rPos.x, rPos.y, t, { dir: rPos.dir, running: isRunning, tired: isTired, s: 1.06 });

    // 上部バナー：ちからが はんぶんに われちゃう！
    if (t >= cue(2)) {
      out += pop(badge('ちからが はんぶんに われちゃう！', { fill: C.redUi, size: 28, pad: 24 }), t, cue(2) + 0.3, 585, 214);
    }
    // つかれた＆逃げられたラベル（矢印やタグに重ならない位置）
    if (isTired) {
      out += pop(badge('はぁはぁ…', { fill: C.ochre, size: 26, pad: 20 }), t, cue(4) - 0.2, 585, 402);
      out += pop(badge('にげられちゃった！', { fill: C.redUi, size: 24, pad: 18 }), t, cue(4) + 0.3, 228, 362);
      out += pop(badge('にげられちゃった！', { fill: C.blueUi, size: 24, pad: 18 }), t, cue(4) + 0.55, 922, 774);
    }
    out += `</g></g>`;

    // 右パネル：ちから分散ゲージ
    out += pop(badge('じっけん① 2ひき いっしょに おいかける', { fill: C.redUi, size: 30, pad: 24 }), t, 0.2, 1505, 195);
    const barP = eo(prog(t, cue(2), 1.5));
    const halfW = 245 * barP;
    const splitCard = card(650, 290, { stroke: C.redSoft, sw: 6 }) +
      text(0, -96, 'ちからが 2つに われる！', { size: 36, w: 900, fill: C.redUi }) +
      text(-150, -34, 'ちから 50% ←', { size: 28, w: 900, fill: C.redUi }) +
      text(150, -34, '→ 50% ちから', { size: 28, w: 900, fill: C.blueUi }) +
      // 分裂バー背景
      `<rect x="-270" y="-4" width="252" height="36" rx="18" fill="${C.line}"/>` +
      `<rect x="18" y="-4" width="252" height="36" rx="18" fill="${C.line}"/>` +
      // 左へ伸びる50%バー（中央から左へ）
      `<rect x="${(-18 - halfW).toFixed(1)}" y="-4" width="${halfW.toFixed(1)}" height="36" rx="18" fill="${C.redUi}"/>` +
      // 右へ伸びる50%バー（中央から右へ）
      `<rect x="18" y="-4" width="${halfW.toFixed(1)}" height="36" rx="18" fill="${C.blueUi}"/>` +
      // 中央の割れ目イナズマ
      `<path d="M 0 -16 L -8 6 L 8 16 L -4 42" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${barP}"/>` +
      text(0, 88, 'どちらも とどかない！', { size: 38, w: 900, fill: C.ink });
    out += pop(splitCard, t, cue(1) + 0.8, 1505, 388);

    // うさぎのみみ（S）が登場してリアクション！（地図カードと吹き出しの間に十分な余白）
    out += kidShow('S', t, 1760, 835, { s: 0.54, start: cue(2) + 0.4, n: 0, act: 'shrug', bubble: false });
    out += talkBubble('S', 1412, 665, 1702, 665, 33);
    return out;
  },
});

// ---------- 4. じっけん② 1ぴきずつ おいかける（1つにしゅうちゅう図） ----------
SCENES.push({
  id: 'sim_one',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += meadowCard(t, { clipId: 'mclip1' });

    // うさぎBはうすく見送る（あとでね）
    const bDim = lerp(0.9, 0.32, prog(t, cue(0) + 0.8, 0.8));
    const bpB = eo(prog(t, cue(0) + 0.5, 2.2));
    const bx = lerp(665, 920, bpB), by = lerp(555, 685, bpB);
    out += wildBunnySvg(bx, by, t, { dir: 1, s: 0.92, hopPhase: 1.4, hopping: bpB < 0.98, fur: '#d8cbb8', shade: '#c0b09a', tag: 'B', tagColor: C.muted, o: bDim });
    out += g(badge('あとでね', { fill: C.muted, size: 22, pad: 16 }), { x: 920, y: 760, o: prog(t, cue(0) + 1.0, 0.5) * 0.78 });

    // うさぎAとランナー：まっすぐ100%の力で追いつく！
    const dash = eo(prog(t, cue(1), 2.7));
    const ax = lerp(495, 232, dash), ay = lerp(450, 298, dash);
    const rx = lerp(585, 308, dash), ry = lerp(505, 342, dash);
    const caught = dash >= 0.96;

    // 100%のぶっとい緑ベクトル矢印
    const arrowP = eo(prog(t, cue(1) - 0.15, 1.3));
    if (arrowP > 0) {
      out += arrow(575, 498, 332, 355, { color: C.accent, width: 16, head: 30, progress: arrowP });
      out += pop(badge('ちから 100%！', { fill: C.gold, color: C.ink, size: 28, pad: 22 }), t, cue(1) + 0.15, 558, 392);
    }

    out += wildBunnySvg(ax, ay, t, { dir: -1, s: 1.04, hopPhase: 0, hopping: !caught && dash > 0, fur: '#e6c596', tag: 'A', tagColor: C.accent });
    out += runnerSvg(rx, ry, t, { dir: -1, running: dash > 0 && !caught, happy: caught, s: 1.08 });

    // タッチ！ゴール！のきらきら＋旗
    if (caught) {
      const sp = prog(t, cue(1) + 2.6, 0.65);
      for (let k = 0; k < 8; k++) {
        const ang = k * Math.PI / 4 + t * 1.2;
        const rad = 42 + 44 * eo(sp);
        out += `<circle cx="${(272 + Math.cos(ang) * rad).toFixed(1)}" cy="${(320 + Math.sin(ang) * rad).toFixed(1)}" r="${(7 * (1 - sp * 0.5)).toFixed(1)}" fill="${k % 2 ? C.gold : C.accent}" opacity="${(1 - sp * 0.4).toFixed(2)}"/>`;
      }
      out += goalFlag(390, 332, 'タッチ！ゴール！', C.accent, prog(t, cue(1) + 2.55, 0.5));
    }
    out += `</g></g>`;

    // 右パネル：100%しゅうちゅうゲージ
    out += pop(badge('じっけん② 1ぴきずつ おいかける', { fill: C.accent, size: 32, pad: 26 }), t, 0.2, 1505, 195);
    const fullP = eo(prog(t, cue(1), 1.6));
    const focusCard = card(650, 290, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -96, 'ひとつの ことに しゅうちゅう！', { size: 34, w: 900, fill: C.accent }) +
      gaugeCompare(-275, -30, 550, [
        { label: 'ちから 100%！', value: 1.0, color: C.accent, note: 'ぜんぶ しゅうちゅう！' },
      ], fullP, { rowH: 88, barH: 34 }) +
      text(0, 88, 'しっかり できる！', { size: 42, w: 900, fill: C.ink });
    out += pop(focusCard, t, cue(0) + 0.8, 1505, 388);

    // しばいぬのまめ（B）が登場してリアクション！
    out += kidShow('B', t, 1745, 835, { s: 0.56, start: cue(1) + 0.4, n: 0, act: 'cheer', bubble: false });
    out += talkBubble('B', 1412, 680, 1685, 680, 36);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（親も「へえ！」＆はかせ登場） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('せかいで つかわれている ことわざ！', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 156);

    // 左：西洋由来＋英語の表現カード（和紙クリーム）
    const enShow = prog(t, cue(1) - 0.1, 0.5);
    const leftCard = card(910, 555, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('こだいローマ → めいじじだいの にほんへ', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -222 }) +
      rubyText(-92, -108, '西洋のことわざが', 'せいようの ことわざが', { size: 40, rubySize: 19, fill: C.ink }) +
      rubyText(186, -108, '日本へ！', 'にほんへ', { size: 40, rubySize: 19, fill: C.accent }) +
      // 英語ミニ枠
      g(
        `<rect x="-405" y="-66" width="810" height="205" rx="22" fill="#fff" stroke="${C.blueSoft}" stroke-width="5"/>` +
        g(badge('えいごでも おなじ いみ！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -66 }) +
        text(0, -10, '"Run after two hares', { size: 34, w: 900, fill: C.blueUi, ls: 0.02 }) +
        text(0, 36, 'and you will catch neither"', { size: 34, w: 900, fill: C.blueUi, ls: 0.02 }) +
        text(0, 96, '（2ひきの うさぎを おうと、どちらも つかまらない）', { size: 26, w: 700, fill: C.muted }),
        { x: 0, y: 36, o: enShow }
      ) +
      text(0, 224, '古代ローマの格言がもとで、明治時代に日本へ広まったよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 555, 504);

    // 右上：類義語ミニカード「あぶはちとらず」
    const beeBob = Math.sin(t * 7) * 5;
    const miniBee = (bx, by, flip = 1) => `<g transform="translate(${bx} ${(by + beeBob * flip).toFixed(1)}) scale(${flip} 1)">
      <ellipse cx="-2" cy="-12" rx="10" ry="6" fill="#dff0fa" stroke="${C.blueUi}" stroke-width="2.5"/>
      <ellipse cx="0" cy="0" rx="14" ry="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
      <line x1="-4" y1="-9" x2="-4" y2="9" stroke="#4a3529" stroke-width="3.5"/>
      <line x1="4" y1="-9" x2="4" y2="9" stroke="#4a3529" stroke-width="3.5"/>
    </g>`;
    const synCard = card(730, 300, { stroke: C.goldSoft, sw: 7 }) +
      g(badge('にた ことわざ', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -102 }) +
      miniBee(-235, -4, 1) + miniBee(235, -4, -1) +
      rubyText(0, 8, '虻蜂取らず', 'あぶはちとらず', { size: 54, rubySize: 24, fill: C.redUi }) +
      text(0, 92, 'アブも ハチも どっちも とれない！', { size: 30, w: 900, fill: C.ink });
    out += pop(synCard, t, cue(3) - 0.2, 1435, 378);

    // ふくろうのはかせ（K）登場！
    out += kidShow('K', t, 1730, 845, { s: 0.62, start: cue(0) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1350, 725, 1665, 723, 38);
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
      let a = pop(card(1360, 200) +
        `<circle cx="-585" cy="0" r="52" fill="${C.accent}"/>` +
        text(-585, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        iconSplitArrows(-428, 0, t, 0.68) +
        text(-315, -24, 'みぎと ひだり おいかけて', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-315, 34, 'ちからが わかれて とどかない', { size: 44, w: 900, anchor: 'start', fill: C.redUi }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.7, 0.5);
      // 1番の丸（960 - 585 = 375, 360）にぴったり重ねる
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 375, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['ちからが 2つに われる', C.redUi],
        ['ひとつずつ しゅうちゅう', C.accent],
        ['よくばりすぎない', C.gold],
      ], t, 960, 622, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'まいにちの なかで、「ひとつずつ」を ためしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：おえかき と おかたづけ
      b += pop(card(720, 390, { stroke: C.redSoft, sw: 6 }) +
        iconCrayonBox(0, -72, 1.08) +
        text(0, 56, '① おえかき と おかたづけ', { size: 38, w: 900, fill: C.ink }) +
        text(0, 118, 'ひとつずつ おわらせよう！', { size: 34, w: 700, fill: C.accent }),
        t, cue(2), 560, 495);
      // チャレンジカード2：あそぶときも たべるときも
      b += pop(card(720, 390, { stroke: C.accentSoft, sw: 6 }) +
        iconFocusNow(0, -72, t, 1.05) +
        text(0, 56, '② あそぶときも たべるときも', { size: 36, w: 900, fill: C.ink }) +
        text(0, 118, '「いまのこと」に しゅうちゅう！', { size: 34, w: 700, fill: C.redUi }),
        t, cue(3) - 0.15, 1360, 495);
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
    out += g(badge(EPISODE_NO + ' ｜ にとをおうものは いっとをもえず', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
