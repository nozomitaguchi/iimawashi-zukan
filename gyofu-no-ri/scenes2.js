// みぢかなことば図鑑 第15話：「漁夫の利」って、けんかしてたらだれが得をするの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第15話 専用のSVGパーツ ----------

// シギ（くちばしの長い水鳥・dir: 1=右向き, -1=左向き）
function snipeSvg(x, y, { s = 1, dir = 1, tug = 0, sweat = 0, wingFlap = 0, t = 0 } = {}) {
  const tilt = -tug * 14;
  const flap = wingFlap ? Math.sin(t * 13) * 16 * wingFlap : 0;
  const legBrace = tug * 12;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    <g transform="rotate(${tilt.toFixed(1)})">
      <!-- あし -->
      <line x1="-14" y1="34" x2="${(-20 - legBrace).toFixed(1)}" y2="76" stroke="#c77b2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M ${(-30 - legBrace).toFixed(1)} 76 L ${(-20 - legBrace).toFixed(1)} 76 L ${(-8 - legBrace).toFixed(1)} 76" fill="none" stroke="#c77b2e" stroke-width="5" stroke-linecap="round"/>
      <line x1="12" y1="34" x2="${(16 - legBrace * 0.4).toFixed(1)}" y2="76" stroke="#c77b2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M ${(6 - legBrace * 0.4).toFixed(1)} 76 L ${(16 - legBrace * 0.4).toFixed(1)} 76 L ${(28 - legBrace * 0.4).toFixed(1)} 76" fill="none" stroke="#c77b2e" stroke-width="5" stroke-linecap="round"/>
      <!-- しっぽ -->
      <path d="M -52 10 L -82 -4 L -70 22 Z" fill="#8b623f" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- からだ -->
      <ellipse cx="-10" cy="10" rx="52" ry="34" fill="#c79564" stroke="${C.ink}" stroke-width="4"/>
      <ellipse cx="-2" cy="18" rx="34" ry="20" fill="#f7ebd6"/>
      <!-- つばさ -->
      <g transform="translate(-14 4) rotate(${flap.toFixed(1)})">
        <path d="M -32 -10 Q -4 -26 24 -2 Q 4 22 -30 14 Z" fill="#9c6f46" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M -18 -2 Q 0 -8 12 2" fill="none" stroke="#f7ebd6" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- あたま -->
      <circle cx="32" cy="-22" r="24" fill="#c79564" stroke="${C.ink}" stroke-width="4"/>
      <!-- とさか風ほわ毛 -->
      <path d="M 22 -44 Q 18 -58 28 -52 Q 32 -62 38 -45" fill="#9c6f46" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- ながいくちばし（右へ伸びる） -->
      <path d="M 52 -24 L 128 -10 L 52 -12 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- め・ほっぺ -->
      <circle cx="38" cy="-26" r="5.5" fill="${C.ink}"/>
      <circle cx="40" cy="-28" r="2" fill="#fff"/>
      <ellipse cx="32" cy="-14" rx="6" ry="3.5" fill="#f09a8a" opacity="0.7"/>
      ${tug > 0.2 ? `<path d="M 30 -35 L 44 -32" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>` : ''}
      ${sweat > 0.1 ? `<path d="M 6 -48 Q -4 -34 6 -28 Q 16 -34 6 -48 Z" fill="#74c0e8" stroke="${C.blueUi}" stroke-width="2.5" opacity="${clamp(sweat)}"/>` : ''}
    </g>
  </g>`;
}

// ハマグリ（からが開閉するかわいい貝・dir: 1=左向きに口が開く）
function clamSvg(x, y, { s = 1, dir = 1, open = 0.22, tug = 0, sweat = 0, sparkle = 0, t = 0 } = {}) {
  const upperRot = open * 38;
  const tilt = tug * 12;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    <g transform="rotate(${tilt.toFixed(1)})">
      <!-- なかみ（やさしいピンク） -->
      <ellipse cx="-14" cy="4" rx="34" ry="18" fill="#f7b6ab" stroke="${C.ink}" stroke-width="3"/>
      <!-- したのから -->
      <path d="M 48 6 C 40 36 -18 46 -56 20 C -22 14 18 8 48 6 Z" fill="#ebd9be" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <!-- うえのから（蝶番は右側 x=44, y=6） -->
      <g transform="translate(44 6) rotate(${upperRot.toFixed(1)}) translate(-44 -6)">
        <path d="M 48 6 C 46 -32 -12 -52 -56 -10 C -26 -2 14 4 48 6 Z" fill="#f5e9d3" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
        <!-- 貝のすじ模様 -->
        <path d="M 32 0 Q 10 -24 -18 -26" fill="none" stroke="#c8b08c" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 34 2 Q 6 -12 -32 -14" fill="none" stroke="#c8b08c" stroke-width="3.5" stroke-linecap="round"/>
        <!-- かわいい目とほっぺ -->
        <circle cx="-12" cy="-14" r="5" fill="${C.ink}"/>
        <circle cx="-10" cy="-16" r="1.8" fill="#fff"/>
        <circle cx="8" cy="-14" r="5" fill="${C.ink}"/>
        <circle cx="10" cy="-16" r="1.8" fill="#fff"/>
        <ellipse cx="-22" cy="-6" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.7"/>
        <ellipse cx="18" cy="-6" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.7"/>
        ${tug > 0.2 ? `<path d="M -20 -24 L -6 -20 M 16 -24 L 2 -20" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>` : ''}
      </g>
      ${sweat > 0.1 ? `<path d="M 44 -42 Q 34 -28 44 -22 Q 54 -28 44 -42 Z" fill="#74c0e8" stroke="${C.blueUi}" stroke-width="2.5" opacity="${clamp(sweat)}"/>` : ''}
      ${sparkle ? `<g opacity="${(0.65 + 0.35 * Math.sin(t * 5)).toFixed(2)}">
        <path d="M -46 -42 L -42 -32 L -32 -28 L -42 -24 L -46 -14 L -50 -24 L -60 -28 L -50 -32 Z" fill="${C.gold}"/>
        <path d="M 46 -48 L 49 -40 L 57 -37 L 49 -34 L 46 -26 L 43 -34 L 35 -37 L 43 -40 Z" fill="${C.gold}"/>
      </g>` : ''}
    </g>
  </g>`;
}

// にこにこ漁師のおじさん（すげ笠＋あみカゴ・dir: 1=左向き, -1=右向き）
function fishermanSvg(x, y, t, { s = 1, dir = 1, walking = false, basketFull = 0 } = {}) {
  const step = walking ? Math.sin(t * 10) * 10 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 10)) * 5 : Math.sin(t * 2.5) * 2;
  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    <!-- あし -->
    <line x1="-14" y1="48" x2="${(-16 - step).toFixed(1)}" y2="88" stroke="#5c422c" stroke-width="9" stroke-linecap="round"/>
    <line x1="14" y1="48" x2="${(16 + step).toFixed(1)}" y2="88" stroke="#5c422c" stroke-width="9" stroke-linecap="round"/>
    <!-- はっぴ・からだ -->
    <path d="M -36 -10 L 36 -10 L 46 54 L -46 54 Z" fill="${C.blueUi}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -12 -10 L 0 18 L 12 -10" fill="#fffaf0" stroke="${C.ink}" stroke-width="3"/>
    <rect x="-41" y="20" width="82" height="14" rx="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>
    <!-- あたま（にこにこ顔） -->
    <circle cx="0" cy="-36" r="28" fill="#f7d6bc" stroke="${C.ink}" stroke-width="4"/>
    <path d="M -14 -40 Q -9 -47 -4 -40" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M 4 -40 Q 9 -47 14 -40" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
    <ellipse cx="-16" cy="-31" rx="5.5" ry="3.5" fill="#f09a8a" opacity="0.75"/>
    <ellipse cx="16" cy="-31" rx="5.5" ry="3.5" fill="#f09a8a" opacity="0.75"/>
    <path d="M -10 -24 Q 0 -13 10 -24" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
    <!-- すげ笠（むぎわら笠） -->
    <path d="M -58 -48 Q 0 -92 58 -48 Z" fill="${C.gold}" stroke="#7a5418" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -28 -58 Q 0 -72 28 -58" fill="none" stroke="#c4871d" stroke-width="3.5"/>
    <!-- 左腕＋大きな竹かご（dir=1で左側に持つ） -->
    <path d="M -32 2 Q -56 14 -68 24" fill="none" stroke="${C.blueUi}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="-70" cy="25" r="9" fill="#f7d6bc" stroke="${C.ink}" stroke-width="3"/>
    <g transform="translate(-82 42)">
      <path d="M -34 -16 Q 0 -46 34 -16" fill="none" stroke="#8a5a26" stroke-width="5.5" stroke-linecap="round"/>
      ${basketFull > 0.1 ? `<g opacity="${clamp(basketFull)}">
        <!-- カゴからのぞくシギとハマグリ（コミカル） -->
        <circle cx="-12" cy="-18" r="13" fill="#c79564" stroke="${C.ink}" stroke-width="3"/>
        <path d="M -2 -20 L 22 -28 L -2 -14 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
        <circle cx="-15" cy="-21" r="2.8" fill="${C.ink}"/>
        <path d="M 32 -14 C 30 -32 6 -34 2 -14 Z" fill="#f5e9d3" stroke="${C.ink}" stroke-width="3"/>
        <circle cx="15" cy="-21" r="2.5" fill="${C.ink}"/><circle cx="23" cy="-21" r="2.5" fill="${C.ink}"/>
      </g>` : ''}
      <path d="M -38 -16 L 38 -16 L 30 28 Q 0 38 -30 28 Z" fill="#d9a45b" stroke="#7a4f1d" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-34" y1="-2" x2="34" y2="-2" stroke="#9e6d32" stroke-width="3"/>
      <line x1="-32" y1="12" x2="32" y2="12" stroke="#9e6d32" stroke-width="3"/>
      <line x1="-14" y1="-16" x2="-10" y2="30" stroke="#9e6d32" stroke-width="3"/>
      <line x1="14" y1="-16" x2="10" y2="30" stroke="#9e6d32" stroke-width="3"/>
    </g>
  </g>`;
}

// 晴れやかなうみべの背景カード（x:80..1120, y:155..825）
function beachStage(t) {
  let out = `<g>`;
  out += `<rect x="80" y="155" width="1040" height="670" rx="32" fill="#dff2fb" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
  out += `<clipPath id="beachclip"><rect x="84" y="159" width="1032" height="662" rx="28"/></clipPath><g clip-path="url(#beachclip)">`;
  // そら・くも・おひさま
  const sunRot = t * 14;
  out += g(`<circle r="40" fill="${C.gold}" opacity="0.22" filter="url(#soft)"/>
    <g transform="rotate(${sunRot.toFixed(1)})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="-44" x2="0" y2="-56" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
    <circle r="32" fill="${C.gold}"/>
    <circle cx="-9" cy="-4" r="3.2" fill="${C.ink}"/><circle cx="9" cy="-4" r="3.2" fill="${C.ink}"/>
    <path d="M -9 7 Q 0 15 9 7" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>`, { x: 195, y: 245 });
  out += cloud(460 + Math.sin(t * 0.4) * 18, 240, 0.55, '#fff', 0.9);
  out += cloud(890 + Math.cos(t * 0.35) * 20, 230, 0.62, '#fff', 0.9);
  // おだやかな海
  out += `<rect x="80" y="395" width="1040" height="145" fill="#7fc4e8"/>`;
  [[210, 445], [440, 430], [720, 450], [950, 432]].forEach(([wx, wy], i) => {
    const dx = Math.sin(t * 2.6 + i * 1.5) * 10;
    out += `<path d="M ${wx - 36 + dx} ${wy} Q ${wx - 18 + dx} ${wy - 7} ${wx + dx} ${wy} T ${wx + 36 + dx} ${wy}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>`;
  });
  // やさしい波打ち際＋あたたかい砂浜
  const tide = Math.sin(t * 2.2) * 8;
  out += `<path d="M 80 ${520 + tide} Q 340 ${496 - tide} 600 ${520 + tide} T 1120 ${512 - tide} L 1120 830 L 80 830 Z" fill="#fffaf0" opacity="0.75"/>`;
  out += `<path d="M 80 ${536 + tide * 0.6} Q 340 ${514 - tide * 0.6} 600 ${536 + tide * 0.6} T 1120 ${528 - tide * 0.6} L 1120 830 L 80 830 Z" fill="#f5e3ba"/>`;
  // 砂浜の小石や星貝のワンポイント
  out += `<ellipse cx="220" cy="755" rx="16" ry="7" fill="#e2ca96"/>
    <ellipse cx="980" cy="765" rx="18" ry="8" fill="#e2ca96"/>
    <circle cx="315" cy="780" r="5" fill="#dcb97c"/><circle cx="845" cy="740" r="6" fill="#dcb97c"/>`;
  out += `</g></g>`;
  return out;
}

// かわいい子どもミニキャラ（日常例＆チャレンジ用）
function chibiKid(x, y, { shirt = C.blueUi, hair = '#4a3529', happy = true, pullDir = 0, s = 1 } = {}) {
  const lean = pullDir * 12;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${lean})">
    <!-- からだ -->
    <path d="M -26 20 L 26 20 L 34 68 L -34 68 Z" fill="${shirt}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <!-- あたま -->
    <circle cx="0" cy="-12" r="32" fill="#f9dcc4" stroke="${C.ink}" stroke-width="4"/>
    <!-- かみのけ -->
    <path d="M -32 -16 C -32 -48 32 -48 32 -16 C 18 -26 -18 -26 -32 -16 Z" fill="${hair}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- ひょうじょう -->
    ${happy
      ? `<path d="M -14 -12 Q -10 -18 -6 -12" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
         <path d="M 6 -12 Q 10 -18 14 -12" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
         <path d="M -9 0 Q 0 10 9 0" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`
      : `<circle cx="-11" cy="-11" r="4.2" fill="${C.ink}"/><circle cx="11" cy="-11" r="4.2" fill="${C.ink}"/>
         <path d="M -8 6 Q 0 -2 8 6" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`}
    <ellipse cx="-18" cy="-3" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.72"/>
    <ellipse cx="18" cy="-3" rx="5.5" ry="3.2" fill="#f09a8a" opacity="0.72"/>
  </g>`;
}

// いちごケーキ（日常例＆分けっこ用）
function cakeSvg(x, y, { s = 1, half = 0, dropped = 0 } = {}) {
  if (half) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="24" rx="40" ry="11" fill="#fff" stroke="${C.line}" stroke-width="3.5"/>
      <path d="M -26 20 L -26 -6 L 26 -6 L 26 20 Z" fill="#fff5d6" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="-26" y="4" width="52" height="7" fill="#f3a6b2"/>
      <path d="M -28 -6 Q 0 -18 28 -6 Z" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="0" cy="-16" r="9" fill="${C.redUi}" stroke="${C.ink}" stroke-width="2.5"/>
    </g>`;
  }
  const rot = dropped * 115;
  return `<g transform="translate(${x} ${y}) rotate(${rot.toFixed(1)}) scale(${s})">
    <ellipse cx="0" cy="28" rx="54" ry="14" fill="#fff" stroke="${C.line}" stroke-width="4"/>
    <path d="M -38 24 L -38 -12 L 38 -12 L 38 24 Z" fill="#fff5d6" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-38" y="2" width="76" height="9" fill="#f3a6b2"/>
    <path d="M -40 -12 Q 0 -26 40 -12 Z" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-12" cy="-22" r="9.5" fill="${C.redUi}" stroke="${C.ink}" stroke-width="2.8"/>
    <circle cx="12" cy="-22" r="9.5" fill="${C.redUi}" stroke="${C.ink}" stroke-width="2.8"/>
  </g>`;
}

// ミニお城（豆知識：国どうしの争い図解用）
function miniCastle(x, y, roofCol, label, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 36 L -34 10 L 34 10 L 44 36 Z" fill="#b7afa2" stroke="${C.ink}" stroke-width="3"/>
    <rect x="-28" y="-14" width="56" height="24" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -40 -12 Q 0 -24 40 -12 L 28 -28 L -28 -28 Z" fill="${roofCol}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-16" y="-42" width="32" height="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -26 -40 Q 0 -54 26 -40 L 14 -56 L -14 -56 Z" fill="${roofCol}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    ${label ? text(0, 62, label, { size: 24, w: 900, fill: C.ink }) : ''}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const bob = Math.sin(t * 3.2) * 5;
    out += pop(card(1380, 360, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -136 }) +
      rubyText(0, 8, '「漁夫の利」', 'ぎょふの り', { size: 96, rubySize: 34, fill: C.accent }) +
      // 左右にかわいいシギとハマグリ（砂浜ワンポイント付き）
      `<ellipse cx="-465" cy="64" rx="95" ry="18" fill="#f5e3ba"/>` +
      snipeSvg(-475, -2 + bob * 0.5, { s: 0.85, dir: 1, wingFlap: 0.4, t }) +
      `<ellipse cx="470" cy="64" rx="92" ry="18" fill="#f5e3ba"/>` +
      clamSvg(475, 24 - bob * 0.4, { s: 1.0, dir: 1, open: 0.25 + Math.sin(t * 2.5) * 0.08, t }) +
      text(0, 126, 'けんか していたら、だれが いちばん とくを する？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 358);
    // しばいぬのまめ(B)が登場して質問！
    out += kidShow('B', t, 355, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 710, 665, 418, 672, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1660, 245);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：けんか していたら、だれが とくを する？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'べつの ひと（りょうし）', '2ひきとも とくを する', fishermanSvg(28, -28, t, { s: 0.84, dir: 1 })],
      ['2', 'くちばしが ながい シギ', 'かならず かつ', snipeSvg(-22, -32, { s: 0.94, dir: 1, wingFlap: 0.9, t })],
      ['3', 'からが かたい ハマグリ', 'かならず かつ', clamSvg(4, -22, { s: 1.08, dir: 1, open: 0.16, sparkle: 1, t })],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(510, 428, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-152" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -150, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 102, label, { size: 36, w: 900, fill: C.ink }) +
        text(0, 154, sub, { size: 28, w: 700, fill: C.muted });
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

// ---------- 3. うみべの けんか 図解（三者関係） ----------
SCENES.push({
  id: 'sim_tug',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += beachStage(t);

    // アニメーション進行
    const approach = eo(prog(t, cue(0) + 0.5, 2.2));
    const clampP = eo(prog(t, cue(1) + 0.3, 0.7));
    const tugP = eo(prog(t, cue(2) + 0.15, 0.8));
    const walkIn = eo(prog(t, cue(3) + 0.2, 2.0));
    const scoop = eio(prog(t, cue(3) + 2.4, 0.9));

    // シギとハマグリの位置・ひっぱりあい揺れ
    const wiggle = tugP * (1 - scoop) * Math.sin(t * 14) * 7;
    const snipeX = lerp(240, 448, approach) - tugP * 6 + wiggle;
    const clamX = 640 + tugP * 6 + wiggle;
    const openAmt = lerp(0.36, 0.06, clampP);
    const inBasket = scoop;

    // まだカゴに入っていない（または入っていく途中の）シギ＆ハマグリ
    if (inBasket < 0.95) {
      const flyX = lerp(snipeX, 745, inBasket);
      const flyY = lerp(632, 620, inBasket) - Math.sin(inBasket * Math.PI) * 85;
      const clamFlyX = lerp(clamX, 775, inBasket);
      const clamFlyY = lerp(652, 622, inBasket) - Math.sin(inBasket * Math.PI) * 85;
      const sc = lerp(1.0, 0.45, inBasket);
      const op = 1 - prog(inBasket, 0.75, 0.25);
      out += `<g opacity="${op.toFixed(2)}">`;
      out += snipeSvg(flyX, flyY, { s: 1.05 * sc, dir: 1, tug: tugP * (1 - inBasket), sweat: tugP * (1 - inBasket), wingFlap: tugP * 0.8, t });
      out += clamSvg(clamFlyX, clamFlyY, { s: 1.15 * sc, dir: 1, open: openAmt, tug: tugP * (1 - inBasket), sweat: tugP * (1 - inBasket), t });
      out += `</g>`;
    }

    // はさんだ瞬間の「パタン！」ポップマーク
    const snapShow = win(t, cue(1) + 0.6, cue(2) + 0.1, 0.25);
    if (snapShow > 0.01) {
      out += g(badge('ぱたん！ ぎゅっ！', { fill: C.redUi, size: 28, pad: 22 }), { x: 585, y: 540, o: snapShow });
    }

    // ひっぱりあいの逆向きベクトル矢印（ちからが ぶつかって うごけない！）
    const vecO = tugP * (1 - scoop);
    if (vecO > 0.01) {
      out += arrow(555, 488, 355, 488, { color: C.redUi, width: 13, head: 28, progress: tugP, o: vecO });
      out += arrow(605, 488, 805, 488, { color: C.blueUi, width: 13, head: 28, progress: tugP, o: vecO });
      out += g(badge('はなさないぞ！', { fill: C.redUi, size: 26, pad: 20 }), { x: 420, y: 432, o: vecO });
      out += g(badge('あけないぞ！', { fill: C.blueUi, size: 26, pad: 20 }), { x: 745, y: 432, o: vecO });
      out += g(badge('ちからが ぶつかって うごけない！', { fill: C.gold, color: C.ink, size: 28, pad: 22 }), { x: 585, y: 348, o: vecO });
    }

    // 漁師のおじさん（右からトコトコ歩いてきて、ひょいっと2ひきともゲット！）
    if (walkIn > 0.01) {
      const fishX = lerp(1155, 845, walkIn);
      const isWalk = walkIn > 0.02 && walkIn < 0.98;
      out += `<g clip-path="url(#beachclip)">`;
      out += fishermanSvg(fishX, 615, t, { s: 1.18, dir: 1, walking: isWalk, basketFull: scoop });
      out += `</g>`;
      // 歩いてきたときのひとこと
      const hiO = win(t, cue(3) + 0.6, cue(3) + 2.35, 0.25);
      if (hiO > 0.01) {
        out += g(badge('あれれ、うごけないの？', { fill: '#fff', color: C.ink, size: 27, pad: 22 }), { x: 840, y: 452, o: hiO });
      }
      // ゲットの瞬間！
      if (scoop > 0.5) {
        out += pop(badge('ひょいっ！ どちらも ゲット！', { fill: C.accent, size: 32, pad: 26 }), t, cue(3) + 2.75, 585, 365);
      }
    }

    // 右側：三者関係の整理図解カード
    out += pop(badge('うみべの けんか ずかい', { fill: C.blueUi, size: 32, pad: 28 }), t, cue(0), 1495, 195);
    const loss = scoop;
    const diagCard = card(670, 355, { stroke: loss > 0.5 ? C.gold : C.line, sw: 6 }) +
      // 上段：シギ vs ハマグリ
      `<rect x="-295" y="-145" width="235" height="96" rx="22" fill="${loss > 0.5 ? '#f5efe6' : C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
      text(-178, -108, 'シギ', { size: 34, w: 900, fill: C.ink }) +
      text(-178, -70, loss > 0.5 ? 'つかまった ×' : 'ひっぱる ←', { size: 23, w: 700, fill: C.redUi }) +
      `<rect x="60" y="-145" width="235" height="96" rx="22" fill="${loss > 0.5 ? '#f5efe6' : C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>` +
      text(178, -108, 'ハマグリ', { size: 34, w: 900, fill: C.ink }) +
      text(178, -70, loss > 0.5 ? 'つかまった ×' : '→ はさむ', { size: 23, w: 700, fill: C.blueUi }) +
      // 中央のけんか矢印
      text(0, -96, 'VS', { size: 30, w: 900, fill: C.ochre }) +
      // 下向きの矢印 → りょうし（ひとりじめ！）
      arrow(-140, -40, -50, 32, { color: C.gold, width: 9, head: 20, progress: scoop, o: scoop }) +
      arrow(140, -40, 50, 32, { color: C.gold, width: 9, head: 20, progress: scoop, o: scoop }) +
      g(
        `<rect x="-255" y="42" width="510" height="104" rx="26" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
        text(0, 76, 'りょうし ◎ ひとりじめ！', { size: 36, w: 900, fill: C.accent }) +
        text(0, 118, 'けんか していた 2ひきを ゲット', { size: 24, w: 700, fill: C.ink }),
        { o: clamp(scoop * 1.4) }
      );
    out += pop(diagCard, t, cue(2) - 0.1, 1495, 415);

    // うさぎのみみ(S)が登場してリアクション！
    out += kidShow('S', t, 1715, 835, { s: 0.54, start: cue(4) - 0.4, n: 0, bubble: false });
    out += talkBubble('S', 1370, 690, 1658, 672, 38);
    return out;
  },
});

// ---------- 4. 6歳のまいにちの例（おうちで くらべてみよう） ----------
SCENES.push({
  id: 'daily_ex',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('たとえば おうちで… くらべて みよう！', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const tug = eo(prog(t, cue(1), 0.7));
    const drop = eo(prog(t, cue(2) + 0.3, 0.8));
    const share = eo(prog(t, cue(4) - 0.15, 0.8));

    // 左カード：とりあいっこ すると…
    const wig = tug * (1 - drop) * Math.sin(t * 14) * 5;
    const leftInner = card(790, 428, { stroke: C.redSoft, sw: 7 }) +
      g(badge('とりあいっこ すると…', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -162 }) +
      chibiKid(-205 + wig, -8, { shirt: C.blueUi, happy: false, pullDir: -tug * (1 - drop), s: 1.05 }) +
      chibiKid(205 + wig, -8, { shirt: '#e87a7a', happy: false, pullDir: tug * (1 - drop), s: 1.05 }) +
      cakeSvg(0 + wig, lerp(-4, 72, drop), { s: 1.05, dropped: drop }) +
      // とりあいの矢印＋セリフ
      g(
        arrow(-55, -72, -160, -72, { color: C.redUi, width: 9, head: 20, progress: tug }) +
        arrow(55, -72, 160, -72, { color: C.redUi, width: 9, head: 20, progress: tug }) +
        text(-140, -106, 'ぼくの！', { size: 28, w: 900, fill: C.redUi }) +
        text(140, -106, 'わたしの！', { size: 28, w: 900, fill: C.redUi }),
        { o: tug * (1 - drop) }
      ) +
      // じかんぎれ・ぽろっ！の時計＋結果バッジ
      g(
        `<circle cx="0" cy="-78" r="30" fill="#fff" stroke="${C.redUi}" stroke-width="5"/>` +
        `<line x1="0" y1="-78" x2="0" y2="-96" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>` +
        `<line x1="0" y1="-78" x2="14" y2="-70" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>` +
        g(badge('じかんぎれ・ぽろっ × どちらも かなしい', { fill: C.redUi, size: 27, pad: 22 }), { x: 0, y: 156 }),
        { o: drop }
      );
    out += pop(leftInner, t, cue(1) - 0.15, 525, 422);

    // 右カード：じゅんばんこ・はんぶんこ！
    const rightInner = card(790, 428, { stroke: C.accentSoft, sw: 7 }) +
      g(badge('じゅんばんこ・はんぶんこ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -162 }) +
      chibiKid(-205, -8, { shirt: C.blueUi, happy: true, s: 1.05 }) +
      chibiKid(205, -8, { shirt: '#e87a7a', happy: true, s: 1.05 }) +
      cakeSvg(-72, 14, { s: 0.95, half: 1 }) +
      cakeSvg(72, 14, { s: 0.95, half: 1 }) +
      // きらきら＆ハート
      `<g opacity="${(0.75 + 0.25 * Math.sin(t * 5)).toFixed(2)}">
        <path d="M 0 -92 C -12 -108 -34 -96 -22 -76 L 0 -54 L 22 -76 C 34 -96 12 -108 0 -92 Z" fill="${C.gold}"/>
        <path d="M -98 -82 L -94 -72 L -84 -68 L -94 -64 L -98 -54 L -102 -64 L -112 -68 L -102 -72 Z" fill="${C.gold}"/>
        <path d="M 98 -82 L 102 -72 L 112 -68 L 102 -64 L 98 -54 L 94 -64 L 84 -68 L 94 -72 Z" fill="${C.gold}"/>
      </g>` +
      g(badge('ふたりとも にこにこ ◎ ずっと とく！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: 156 });
    out += pop(rightInner, t, cue(3) - 0.1, 1395, 422);

    // しばいぬのまめ(B)が登場！（カードの下のゆとりエリア y:640..845）
    out += kidShow('B', t, 1705, 848, { s: 0.52, start: cue(3) - 0.35, n: 0, bubble: false });
    out += talkBubble('B', 1245, 742, 1650, 712, 38);
    return out;
  },
});

// ---------- 5. 語源と親も「へえ！」の豆知識（はかせ登場） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（おとなも へえ！の まめちしき）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 152);

    // 左：和紙風カード（『戦国策』＋漢字のいみ）
    const wordShow = prog(t, cue(1), 0.5);
    const leftCard = card(830, 520, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ちゅうごくの むかしの ほん', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -202 }) +
      rubyText(0, -90, '『戦国策』', 'せんごくさく', { size: 70, rubySize: 26, fill: C.accent }) +
      `<line x1="-340" y1="-24" x2="340" y2="-24" stroke="${C.ochreSoft}" stroke-width="4" stroke-linecap="round"/>` +
      g(
        `<rect x="-365" y="10" width="730" height="100" rx="22" fill="#fffaf0" stroke="${C.blueSoft}" stroke-width="4"/>` +
        rubyText(-255, 72, '漁夫', 'ぎょふ', { size: 46, rubySize: 20, fill: C.blueUi }) +
        text(-155, 62, '＝ おさかなを とる りょうしさん', { size: 31, w: 900, anchor: 'start', fill: C.ink }) +
        `<rect x="-365" y="130" width="730" height="100" rx="22" fill="#fffaf0" stroke="${C.redSoft}" stroke-width="4"/>` +
        rubyText(-255, 192, '利', 'り', { size: 46, rubySize: 20, fill: C.redUi }) +
        text(-155, 182, '＝ とくを すること', { size: 31, w: 900, anchor: 'start', fill: C.ink }),
        { o: wordShow }
      );
    out += pop(leftCard, t, cue(0), 515, 485);

    // 右：もともとは国どうしの争いを止めるたとえ話！
    const cProg = eo(prog(t, cue(2) + 0.3, 1.4));
    const rightCard = card(780, 380, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('もともとは どんな おはなし？', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -140 }) +
      miniCastle(-235, -8, C.redUi, 'くに A', 0.92) +
      miniCastle(-30, -8, C.blueUi, 'くに B', 0.92) +
      // AとBのけんかマーク
      arrow(-175, -14, -90, -14, { color: C.redUi, width: 7, head: 14, progress: cProg }) +
      arrow(-90, 4, -175, 4, { color: C.blueUi, width: 7, head: 14, progress: cProg }) +
      text(-132, -46, 'けんか', { size: 22, w: 900, fill: C.redUi }) +
      // つよい別の国Cが得をする矢印
      arrow(28, -8, 152, -8, { color: C.gold, width: 10, head: 22, progress: cProg }) +
      miniCastle(235, -8, C.gold, 'べつの くに', 1.05) +
      g(badge('とく されちゃう！', { fill: C.gold, color: C.ink, size: 22, pad: 14 }), { x: 235, y: -88, o: cProg }) +
      text(0, 128, 'くに どうしの けんかを とめる たとえ話 だったよ！', { size: 28, w: 900, fill: C.ink });
    out += pop(rightCard, t, cue(2) - 0.1, 1410, 412);

    // ふくろうのはかせ(K)登場！
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(2) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1345, 736, 1672, 725, 38);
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
        `<circle cx="-570" cy="0" r="52" fill="${C.accent}"/>` +
        text(-570, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        fishermanSvg(-395, 4, t, { s: 0.62, dir: 1, basketFull: 1 }) +
        text(-295, 2, 'べつの ひと（りょうし）が とくする', { size: 50, w: 900, anchor: 'start' }),
        t, 0.2, 960, 358);
      const ring = prog(t, 0.7, 0.5);
      // 番号「1」の中心は x = 960 - 570 = 390, y = 358
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -126, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 390, y: 358, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['けんかすると うごけない', C.redUi], ['べつの ひとが とくする', C.ochre], ['なかよく じゅんばんこ', C.accent]], t, 960, 622, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 165);
      // チャレンジカード1：じゅんばんこしよう（ボールをにこにこパス）
      const turnIc = `<g transform="translate(0 -52)">
        ${chibiKid(-125, -4, { shirt: C.blueUi, happy: true, s: 0.72 })}
        ${chibiKid(125, -4, { shirt: '#e87a7a', happy: true, s: 0.72 })}
        <circle cx="0" cy="-16" r="24" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
        <path d="M -16 -32 Q 0 -16 -16 0 M 16 -32 Q 0 -16 16 0" fill="none" stroke="#fff" stroke-width="3.5"/>
        ${arrow(-58, -56, 58, -56, { color: C.accent, width: 7, head: 16, curve: -20 })}
        ${arrow(58, 36, -58, 36, { color: C.blueUi, width: 7, head: 16, curve: -20 })}
      </g>`;
      b += pop(card(720, 395, { stroke: C.blueSoft, sw: 7 }) + turnIc +
        text(0, 62, '①「じゅんばんこ しよう」', { size: 38, w: 900, fill: C.ink }) +
        text(0, 122, 'とりあいに なりそうな ときに いってみよう', { size: 27, w: 700, fill: C.muted }),
        t, cue(2), 560, 468);

      // チャレンジカード2：ふたりとも うれしい わけかた（おやつをはんぶんこ）
      const shareIc = `<g transform="translate(0 -52)">
        ${cakeSvg(-85, 8, { s: 0.92, half: 1 })}
        ${cakeSvg(85, 8, { s: 0.92, half: 1 })}
        <path d="M 0 -58 C -10 -72 -28 -62 -18 -46 L 0 -28 L 18 -46 C 28 -62 10 -72 0 -58 Z" fill="${C.redUi}"/>
        <path d="M -145 -44 L -141 -34 L -131 -30 L -141 -26 L -145 -16 L -149 -26 L -159 -30 L -149 -34 Z" fill="${C.gold}"/>
        <path d="M 145 -44 L 149 -34 L 159 -30 L 149 -26 L 145 -16 L 141 -26 L 131 -30 L 141 -34 Z" fill="${C.gold}"/>
      </g>`;
      b += pop(card(720, 395, { stroke: C.accentSoft, sw: 7 }) + shareIc +
        text(0, 62, '② ふたりとも うれしい わけかた', { size: 36, w: 900, fill: C.ink }) +
        text(0, 122, 'おやつや おもちゃ、なかよく わけよう！', { size: 27, w: 700, fill: C.muted }),
        t, cue(3), 1360, 468);

      // しめくくりのニコニコまとめバッジ
      b += pop(badge('みんなで わけると、えがおが ふえるよ！', { fill: C.accent, size: 34, pad: 34 }), t, cue(4), 960, 748);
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
    out += g(badge(EPISODE_NO + ' ｜ ぎょふのり', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
