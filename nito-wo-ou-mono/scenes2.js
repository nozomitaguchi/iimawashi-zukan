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
