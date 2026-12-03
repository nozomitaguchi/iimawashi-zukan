// みぢかなことば図鑑 第4話：「灯台下暗し」の灯台って、海の灯台じゃないの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第4話 専用のSVGパーツ ----------

// 海の白い灯台アイコン（hook / guess / trivia 共通）
function iconSeaLighthouse(cx, cy, t, s = 1, beam = true) {
  const pulse = 0.24 + 0.14 * Math.sin(t * 3.8);
  const wv = Math.sin(t * 3.2) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${beam ? `
      <polygon points="-14,-44 -108,-68 -108,-18" fill="${C.gold}" opacity="${pulse.toFixed(2)}"/>
      <polygon points="14,-44 108,-68 108,-18" fill="${C.gold}" opacity="${pulse.toFixed(2)}"/>
    ` : ''}
    <ellipse cx="0" cy="54" rx="84" ry="18" fill="#8cc8e6"/>
    <path d="M -52 54 Q ${-26 + wv} 46 0 54 T 52 54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M -42 46 Q 0 32 42 46 Z" fill="#8e887e"/>
    <path d="M -24 44 L -14 -30 L 14 -30 L 24 44 Z" fill="#fff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -20 14 L -18 -2 L 18 -2 L 20 14 Z" fill="${C.redUi}"/>
    <path d="M -16 -14 L -15 -26 L 15 -26 L 16 -14 Z" fill="${C.redUi}"/>
    <rect x="-20" y="-34" width="40" height="8" rx="4" fill="${C.ink}"/>
    <rect x="-13" y="-54" width="26" height="20" rx="4" fill="#fff5be" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="0" cy="-44" r="6" fill="${C.gold}"/>
    <path d="M -17 -54 Q 0 -72 17 -54 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-66" r="4" fill="${C.gold}"/>
  </g>`;
}

// 昔の室内用「灯台（燭台・あかりの台）」アイコン（guess / trivia / answer 共通）
function iconOilLampStand(cx, cy, t, s = 1, lit = true) {
  const flk = Math.sin(t * 9.5) * 2.5;
  const stretch = 1 + Math.sin(t * 13) * 0.08;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${lit ? `<circle cx="0" cy="-44" r="44" fill="${C.gold}" opacity="0.26" filter="url(#soft)"/>` : ''}
    <ellipse cx="0" cy="56" rx="54" ry="11" fill="#3a2a1d" opacity="0.18"/>
    <rect x="-44" y="42" width="88" height="14" rx="6" fill="#8b5a2b" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-26" y="32" width="52" height="12" rx="4" fill="#a46d3a" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-9" y="-12" width="18" height="46" rx="4" fill="#8b5a2b" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-34" y="-18" width="68" height="10" rx="5" fill="#734822" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -28 -26 Q 0 -10 28 -26 L 22 -18 L -22 -18 Z" fill="#c77848" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-26" rx="28" ry="6" fill="#e5a42a" stroke="#4a3529" stroke-width="3"/>
    <line x1="0" y1="-26" x2="0" y2="-34" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    ${lit ? `
      <g transform="translate(${flk.toFixed(1)} -34) scale(1 ${stretch.toFixed(2)})">
        <path d="M 0 0 C -14 -8 -12 -26 0 -38 C 12 -26 14 -8 0 0 Z" fill="#f39221"/>
        <path d="M 0 -3 C -7 -9 -6 -20 0 -28 C 6 -20 7 -9 0 -3 Z" fill="#fff5b8"/>
      </g>
    ` : ''}
  </g>`;
}

// おまつりのちょうちんアイコン（guess 3番用）
function iconFestivalLantern(cx, cy, t, s = 1) {
  const sway = Math.sin(t * 3.0) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-58" y1="-56" x2="58" y2="-56" stroke="#7a522a" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(0 -56) rotate(${sway.toFixed(1)})">
      <line x1="0" y1="0" x2="0" y2="18" stroke="${C.ink}" stroke-width="4"/>
      <rect x="-18" y="16" width="36" height="10" rx="4" fill="${C.ink}"/>
      <ellipse cx="0" cy="58" rx="42" ry="38" fill="${C.redUi}" stroke="#7a2c17" stroke-width="4"/>
      <ellipse cx="0" cy="58" rx="26" ry="26" fill="#ffb84d" opacity="0.38"/>
      <path d="M -38 44 Q 0 54 38 44 M -41 58 Q 0 68 41 58 M -37 72 Q 0 82 37 72" fill="none" stroke="#9e381c" stroke-width="3"/>
      <rect x="-18" y="90" width="36" height="10" rx="4" fill="${C.ink}"/>
      <line x1="-6" y1="100" x2="-10" y2="118" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <line x1="0" y1="100" x2="0" y2="122" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <line x1="6" y1="100" x2="10" y2="118" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    </g>
  </g>`;
}

// おでこにメガネを乗せて探すかわいいイラスト（meaning 用）
function glassesOnHeadSvg(cx, cy, t, s = 1) {
  const lookX = Math.sin(t * 3.2) * 8;
  const searchBob = Math.sin(t * 4.5) * 6;
  const qBob = Math.sin(t * 5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- まるい肩・服 -->
    <path d="M -72 95 Q -66 42 0 42 Q 66 42 72 95 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 42 Q 0 58 18 42" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <!-- 顔 -->
    <circle cx="0" cy="-6" r="64" fill="#ffe1c4" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 前髪・髪型 -->
    <path d="M -64 -10 C -68 -66 -28 -82 0 -80 C 32 -82 68 -64 64 -10 C 50 -30 32 -36 16 -24 C 4 -38 -18 -36 -28 -22 C -42 -36 -56 -26 -64 -10 Z" fill="#5e402c" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- ほっぺ -->
    <ellipse cx="-38" cy="14" rx="11" ry="6.5" fill="#f5a29b" opacity="0.65"/>
    <ellipse cx="38" cy="14" rx="11" ry="6.5" fill="#f5a29b" opacity="0.65"/>
    <!-- キョロキョロ探す目と眉 -->
    <path d="M -32 -12 Q -20 -18 -10 -12" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 10 -12 Q 20 -18 32 -12" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${(-20 + lookX).toFixed(1)}" cy="4" r="6.5" fill="#2e241d"/>
    <circle cx="${(20 + lookX).toFixed(1)}" cy="4" r="6.5" fill="#2e241d"/>
    <circle cx="${(-22 + lookX).toFixed(1)}" cy="2" r="2.2" fill="#fff"/>
    <circle cx="${(18 + lookX).toFixed(1)}" cy="2" r="2.2" fill="#fff"/>
    <!-- 困った口 -->
    <path d="M -10 26 Q 0 20 10 26" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <!-- おでこに乗っているメガネ！（主役） -->
    <g transform="translate(0 -48) rotate(-4)">
      <circle cx="-26" cy="0" r="19" fill="#d9f0fc" fill-opacity="0.88" stroke="${C.redUi}" stroke-width="6"/>
      <circle cx="26" cy="0" r="19" fill="#d9f0fc" fill-opacity="0.88" stroke="${C.redUi}" stroke-width="6"/>
      <path d="M -7 0 Q 0 -6 7 0" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
      <line x1="-34" y1="-6" x2="-24" y2="-12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="18" y1="-6" x2="28" y2="-12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <!-- 「ここに あるよ！」キラキラ＆矢印 -->
    <g transform="translate(0 ${(-96 + qBob).toFixed(1)})">
      <rect x="-88" y="-20" width="176" height="36" rx="18" fill="${C.ochre}"/>
      ${text(0, -1, 'ここに あるよ！', { size: 22, w: 900, fill: '#fff' })}
      <path d="M -8 15 L 8 15 L 0 26 Z" fill="${C.ochre}"/>
    </g>
    <!-- 手に持った虫めがね（キョロキョロ） -->
    <g transform="translate(${(105 + searchBob).toFixed(1)} ${(16 - searchBob * 0.5).toFixed(1)}) rotate(${(12 + searchBob * 1.5).toFixed(1)})">
      <line x1="16" y1="16" x2="40" y2="40" stroke="#7a522a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="24" fill="#eef8fd" fill-opacity="0.7" stroke="${C.blueUi}" stroke-width="7"/>
      <path d="M -10 -8 Q -2 -14 8 -8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 左側に「どこかな？」の？マーク -->
    <g transform="translate(-112 ${(-24 - qBob).toFixed(1)})">
      <circle cx="0" cy="0" r="28" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="3.5"/>
      ${text(0, 2, '？', { size: 36, w: 900, fill: C.redUi })}
    </g>
  </g>`;
}

// チャレンジ1：電気スタンドと真下の影アイコン（answer Part B 用）
function iconDeskLampShadow(cx, cy, t, s = 1) {
  const glow = 0.28 + 0.08 * Math.sin(t * 3.5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 机の面 -->
    <line x1="-115" y1="62" x2="115" y2="62" stroke="#9e7b56" stroke-width="6" stroke-linecap="round"/>
    <!-- 明るい光の扇（斜め右へ） -->
    <polygon points="-2,-32 106,60 12,60" fill="${C.gold}" opacity="${glow.toFixed(2)}"/>
    <!-- 真下の影ゾーン（台のすぐ下） -->
    <ellipse cx="-42" cy="62" rx="46" ry="12" fill="#2d3340" opacity="0.72"/>
    <path d="M -78 58 L -34 10 L -6 58 Z" fill="#2d3340" opacity="0.22"/>
    <!-- スタンドの台・アーム・かさ -->
    <path d="M -70 60 Q -48 44 -26 60 Z" fill="${C.blueUi}" stroke="#2f5c78" stroke-width="3.5"/>
    <polyline points="-48,48 -64,-10 -12,-38" fill="none" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-64" cy="-10" r="7" fill="${C.gold}" stroke="#2f5c78" stroke-width="3"/>
    <path d="M -30 -32 L 8 -50 L 34 -18 L -8 -8 Z" fill="${C.blueUi}" stroke="#2f5c78" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="10" cy="-24" r="9" fill="#fff4b0"/>
    <!-- 影のラベル（アームとかぶらない左外側に配置） -->
    <line x1="-88" y1="36" x2="-66" y2="54" stroke="#2d3340" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-148" y="8" width="76" height="32" rx="16" fill="#2d3340"/>
    ${text(-110, 25, 'かげ！', { size: 20, w: 900, fill: '#fff' })}
  </g>`;
}

// チャレンジ2：足元をのぞく虫めがねアイコン（answer Part B 用）
function iconSearchFeet(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 4) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-115" y1="62" x2="115" y2="62" stroke="#9e7b56" stroke-width="6" stroke-linecap="round"/>
    <!-- かわいいくつ（左足・右足） -->
    <path d="M -88 58 Q -84 26 -54 28 L -28 40 Q -18 46 -20 58 Z" fill="${C.redUi}" stroke="#6e2816" stroke-width="3.5"/>
    <path d="M -42 58 Q -38 26 -8 28 L 18 40 Q 28 46 26 58 Z" fill="${C.redUi}" stroke="#6e2816" stroke-width="3.5"/>
    <!-- 足元に落ちているキラキラのかぎ -->
    <g transform="translate(64 48) rotate(-18)">
      <circle cx="-12" cy="0" r="10" fill="none" stroke="${C.gold}" stroke-width="5"/>
      <line x1="-2" y1="0" x2="22" y2="0" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
      <line x1="12" y1="0" x2="12" y2="8" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="20" y1="0" x2="20" y2="7" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- のぞきこむ虫めがね -->
    <g transform="translate(54 ${(2 + bob).toFixed(1)}) rotate(-12)">
      <line x1="22" y1="-22" x2="48" y2="-48" stroke="#7a522a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="30" fill="#eef8fd" fill-opacity="0.55" stroke="${C.accent}" stroke-width="7"/>
      <path d="M -12 -10 Q -2 -18 10 -10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- きらきら -->
    <path d="M 96 14 L 100 24 L 110 28 L 100 32 L 96 42 L 92 32 L 82 28 L 92 24 Z" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const cardInner = card(1420, 356, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: -120, y: -130 }) +
      rubyText(-120, 14, '「灯台下暗し」', 'とうだいもとくらし', { size: 92, rubySize: 32, fill: C.accent }) +
      text(-120, 118, 'うみの とうだい じゃないって ほんとう？', { size: 40, w: 900, fill: C.redUi }) +
      iconSeaLighthouse(505, 8, t, 1.18, true) +
      g(bubble(110, 92, '？', { size: 62, tail: 'left', fill: C.goldSoft, color: C.redUi }), { x: 618, y: -115, r: Math.sin(t * 3.2) * 6 });
    out += pop(cardInner, t, cue(0), 960, 355);

    // うさぎのみみが登場して質問！
    out += kidShow('S', t, 330, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 700, 665, 392, 665, 44);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：もともと なにの こと？', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'うみの とうだい', 'おおきな しろい とうだい', iconSeaLighthouse(0, -34, t, 0.96, true)],
      ['2', 'あかりの だい', 'むかしの おへやの しょくだい', iconOilLampStand(0, -30, t, 1.02, true)],
      ['3', 'おまつりの ちょうちん', 'あかい ちょうちん', iconFestivalLantern(0, -34, t, 0.98)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 472;
      const inner = card(500, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-150" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -148, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 102, label, { size: 40, w: 900, fill: C.ink }) +
        text(0, 158, sub, { size: 28, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 794, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 光と影のしくみ図解（夜の和室：night: true） ----------
SCENES.push({
  id: 'light_diagram',
  night: true,
  draw(t) {
    // 夜の和室背景（濃い藍色＋障子窓＋畳）
    let out = `<rect width="1920" height="1080" fill="#172030"/>`;
    // 和室の壁パネルと柱
    out += `<rect x="0" y="0" width="1920" height="755" fill="#1b2639"/>`;
    out += `<rect x="80" y="130" width="1440" height="625" rx="28" fill="#151f30" stroke="#2c3a54" stroke-width="5"/>`;
    // 左上の丸窓（夜の月と星）
    out += `<g transform="translate(215 260)">
      <circle cx="0" cy="0" r="82" fill="#101829" stroke="#5c4734" stroke-width="8"/>
      <circle cx="-16" cy="-12" r="24" fill="#f7e29c" opacity="0.88"/>
      <circle cx="-6" cy="-18" r="22" fill="#101829"/>
      <circle cx="32" cy="-28" r="3.5" fill="#fff" opacity="0.8"/>
      <circle cx="44" cy="14" r="2.5" fill="#fff" opacity="0.65"/>
      <circle cx="-40" cy="30" r="3" fill="#fff" opacity="0.7"/>
      <line x1="-82" y1="0" x2="82" y2="0" stroke="#5c4734" stroke-width="4" opacity="0.75"/>
      <line x1="0" y1="-82" x2="0" y2="82" stroke="#5c4734" stroke-width="4" opacity="0.75"/>
    </g>`;
    // 畳の床（y = 755 より下）
    out += `<rect x="0" y="755" width="1920" height="325" fill="#232a24"/>`;
    out += `<line x1="0" y1="755" x2="1920" y2="755" stroke="#475245" stroke-width="6"/>`;
    out += `<line x1="0" y1="815" x2="1920" y2="815" stroke="#2f3830" stroke-width="3"/>`;

    // 進行度
    const lampK = eo(prog(t, cue(1), 0.7));       // 燭台が登場
    const lightK = eo(prog(t, cue(1) + 0.6, 1.0)); // 炎がついて光が広がる
    const shadowK = eo(prog(t, cue(3), 1.0));     // 油皿が光を遮り真下が真っ暗に
    const lostK = eo(prog(t, cue(5), 0.7));       // 真下の落とし物（メガネ＆カギ）

    // 炎と油皿の幾何学座標（光学的に真っすぐな直線！）
    // 炎中心: (810, 290)
    // 油皿＋上板の左右端: (810 ± 56, 384) -> dx/dy = 56/94 = 0.5957
    // 床 y=755 (dy=465) での影の境界: 810 ± 277 -> x = 533 .. 1087
    const fx = 810, fy = 290;
    const flk = Math.sin(t * 9.5) * 3;
    const flkS = 1 + Math.sin(t * 13.5) * 0.08;
    const pulse = 0.94 + 0.06 * Math.sin(t * 7.2);

    // 部屋クリップ内で光と影を描く
    out += `<clipPath id="roomclip"><rect x="83" y="133" width="1434" height="622" rx="25"/></clipPath><g clip-path="url(#roomclip)">`;

    // 1) 広がる黄金色の光（左右に大きく広がる扇）
    if (lightK > 0.01) {
      const aL = (0.28 * lightK * pulse).toFixed(3);
      const aL2 = (0.14 * lightK * pulse).toFixed(3);
      // 広域のあたたかい光（上・左右）
      out += `<circle cx="${fx}" cy="${fy}" r="${(480 * lightK).toFixed(1)}" fill="#ffd56b" opacity="${aL2}" filter="url(#glow)"/>`;
      // 左側の光扇（炎→油皿左端→床左端→左壁）
      out += `<polygon points="${fx},${fy} 533,755 83,755 83,165" fill="#ffd866" opacity="${aL}"/>`;
      // 右側の光扇（炎→油皿右端→床右端→右壁）
      out += `<polygon points="${fx},${fy} 1087,755 1517,755 1517,165" fill="#ffd866" opacity="${aL}"/>`;
      // 左右の床の明るい照り返し
      out += `<ellipse cx="320" cy="755" rx="220" ry="26" fill="#ffe180" opacity="${(0.32 * lightK).toFixed(2)}"/>`;
      out += `<ellipse cx="1300" cy="755" rx="220" ry="26" fill="#ffe180" opacity="${(0.32 * lightK).toFixed(2)}"/>`;
    }

    // 2) 油皿が作る「真下の真っ暗な影」の三角形（台形）
    if (shadowK > 0.01) {
      out += `<polygon points="754,384 866,384 1087,755 533,755" fill="#070a12" opacity="${(0.84 * shadowK).toFixed(3)}"/>`;
      // 光が遮られる境界の点線（炎→油皿のフチ→床まで真っすぐ！）
      out += `<line x1="${fx}" y1="${fy}" x2="533" y2="755" stroke="#ffd866" stroke-width="5" stroke-dasharray="14 10" opacity="${(0.92 * shadowK).toFixed(2)}"/>`;
      out += `<line x1="${fx}" y1="${fy}" x2="1087" y2="755" stroke="#ffd866" stroke-width="5" stroke-dasharray="14 10" opacity="${(0.92 * shadowK).toFixed(2)}"/>`;
    }
    out += `</g>`;

    // 3) 大きな木製「灯台（燭台）」本体
    if (lampK > 0.01) {
      out += g(`
        <!-- 木の土台（下） -->
        <rect x="-106" y="726" width="212" height="28" rx="9" fill="#7d4f28" stroke="#362111" stroke-width="4"/>
        <rect x="-66" y="704" width="132" height="24" rx="7" fill="#966134" stroke="#362111" stroke-width="4"/>
        <!-- 木の柱 -->
        <rect x="-17" y="384" width="34" height="324" rx="6" fill="#8b5a2b" stroke="#362111" stroke-width="4"/>
        <line x1="-6" y1="396" x2="-6" y2="696" stroke="#a67242" stroke-width="4" opacity="0.55"/>
        <!-- 上板（油皿を受ける木の板：幅112px -> ±56px） -->
        <rect x="-56" y="368" width="112" height="16" rx="7" fill="#6e431f" stroke="#362111" stroke-width="4"/>
        <!-- 油皿（あぶらのおさら） -->
        <path d="M -46 346 Q 0 374 46 346 L 38 368 L -38 368 Z" fill="#c77848" stroke="#362111" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="0" cy="346" rx="46" ry="9" fill="#d99a2b" stroke="#362111" stroke-width="3.5"/>
        <!-- 芯（しん） -->
        <path d="M -10 346 Q 0 330 0 318" fill="none" stroke="#f0e4cc" stroke-width="6" stroke-linecap="round"/>
      `, { x: fx, y: 0, o: lampK });

      // 4) ゆらめく炎
      if (lightK > 0.01) {
        out += `<g transform="translate(${(fx + flk).toFixed(1)} 320) scale(${(lightK * pulse).toFixed(2)} ${(lightK * flkS).toFixed(2)})">
          <circle cx="0" cy="-26" r="46" fill="#ffbe3b" opacity="0.35" filter="url(#soft)"/>
          <path d="M 0 0 C -24 -14 -20 -46 0 -66 C 20 -46 24 -14 0 0 Z" fill="#f58a1f"/>
          <path d="M 0 -5 C -14 -16 -12 -36 0 -50 C 12 -36 14 -16 0 -5 Z" fill="#ffd84d"/>
          <path d="M 0 -10 C -6 -16 -5 -26 0 -34 C 5 -26 6 -16 0 -10 Z" fill="#fffce0"/>
        </g>`;
      }
    }

    // 5) 影のなかの落とし物（メガネ＆カギ）
    if (lostK > 0.01) {
      // 左側：ちいさなメガネ
      out += g(`
        <circle cx="-18" cy="0" r="14" fill="#2c3e55" fill-opacity="0.7" stroke="#9ec5e6" stroke-width="4"/>
        <circle cx="18" cy="0" r="14" fill="#2c3e55" fill-opacity="0.7" stroke="#9ec5e6" stroke-width="4"/>
        <path d="M -4 0 Q 0 -4 4 0" fill="none" stroke="#9ec5e6" stroke-width="4"/>
        ${text(0, -32, '？', { size: 30, w: 900, fill: '#9ec5e6' })}
      `, { x: 645, y: 730, s: Math.max(back(lostK), 0.001), o: lostK });
      // 右側：ちいさなカギ
      out += g(`
        <g transform="rotate(-14)">
          <circle cx="-14" cy="0" r="11" fill="none" stroke="${C.gold}" stroke-width="4.5"/>
          <line x1="-3" y1="0" x2="24" y2="0" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="12" y1="0" x2="12" y2="9" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
          <line x1="21" y1="0" x2="21" y2="8" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
        </g>
        ${text(4, -32, '？', { size: 30, w: 900, fill: C.gold })}
      `, { x: 975, y: 730, s: Math.max(back(lostK), 0.001), o: lostK });
    }

    // 6) 図解ラベル（すべて重なりゼロで配置）
    out += topBadge(true);
    out += pop(badge('むかしの おへやの「灯台（しょくだい）」', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), t, cue(2), 960, 72);

    // 左の光の説明
    if (lightK > 0.2) {
      out += pop(badge('まわりは あかるい！', { fill: '#f2b838', color: C.ink, size: 30, pad: 24 }), t, cue(2) + 0.2, 340, 470);
    }
    // 右の光の説明＆油皿への矢印
    if (shadowK > 0.1) {
      out += arrow(1045, 342, 882, 360, { color: '#ffd866', width: 7, head: 18, progress: shadowK });
      out += pop(badge('あぶらざらが じゃま！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), t, cue(3) + 0.15, 1235, 336);
      // 真下の影ラベル（ふりがな「ました」を「真下」の真上にぴったり配置）
      out += pop(
        `<rect x="-184" y="-48" width="368" height="96" rx="22" fill="rgba(12,16,28,0.92)" stroke="${C.gold}" stroke-width="4"/>` +
        rubyText(-114, 12, '真下', 'ました', { size: 36, rubySize: 18, fill: '#fff', rubyFill: '#ffd866' }) +
        text(42, 12, 'は まっくら！', { size: 36, w: 900, fill: '#fff' }),
        t, cue(3) + 0.35, 810, 526);
    }
    // 落とし物ラベル
    if (lostK > 0.2) {
      out += pop(badge('おとしものが みえない…', { fill: '#334663', color: '#e8effa', size: 26, pad: 20 }), t, cue(5) + 0.2, 810, 628);
    }

    // しばいぬのまめが登場！
    out += kidShow('B', t, 1720, 835, { s: 0.56, start: cue(3) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1420, 645, 1665, 675, 40);
    return out;
  },
});

// ---------- 4. 意味のまとめ＆おでこにメガネ ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことわざの いみ', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 148);

    // 左カード：ことわざの意味
    const leftCard = card(810, 500, { stroke: C.accentSoft, sw: 8 }) +
      rubyText(0, -138, '「灯台下暗し」', 'とうだいもとくらし', { size: 68, rubySize: 26, fill: C.accent }) +
      `<line x1="-310" y1="-72" x2="310" y2="-72" stroke="${C.line}" stroke-width="4"/>` +
      text(0, -6, 'すぐ ちかくの ことほど、', { size: 46, w: 900, fill: C.ink }) +
      text(0, 68, 'かえって みえにくい！', { size: 54, w: 900, fill: C.redUi }) +
      `<rect x="-335" y="132" width="670" height="68" rx="34" fill="${C.goldSoft}"/>` +
      text(0, 168, 'みぢかな ことほど きづきにくいよ', { size: 32, w: 700, fill: C.ink });
    out += pop(leftCard, t, cue(0), 530, 485);

    // 右カード：おでこにメガネのギャグ図解！（みみの耳とかぶらないよう少し左・上に配置）
    const rightCard = card(660, 385, { fill: '#fffdf7', stroke: C.gold, sw: 6 }) +
      g(badge('たとえば こんな とき！', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -152 }) +
      glassesOnHeadSvg(0, 14, t, 0.92) +
      text(0, 152, 'おでこに メガネがあるのに さがしちゃう！', { size: 25, w: 900, fill: C.ink });
    out += pop(rightCard, t, cue(1) + 0.5, 1340, 400);

    // うさぎのみみが登場！（耳が右カードの外側にすっきり収まる位置）
    out += kidShow('S', t, 1775, 840, { s: 0.52, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 1385, 705, 1720, 675, 38);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（親も「へえ！」：時代くらべ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 146);

    // 左カード：むかしの「灯台」（室内用の油皿つき燭台）
    const oldCard = card(650, 430, { fill: '#fdf6e4', stroke: C.accentSoft, sw: 8 }) +
      g(badge('むかしの「灯台」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -164 }) +
      iconOilLampStand(0, -32, t, 1.15, true) +
      text(-54, 102, 'おへやの', { size: 44, w: 900, fill: C.accent }) +
      rubyText(98, 102, '燭台', 'しょくだい', { size: 44, rubySize: 20, fill: C.accent }) +
      text(0, 164, 'ずっと むかしから にほんに あった！', { size: 28, w: 700, fill: C.ink });
    out += pop(oldCard, t, cue(0), 455, 430);

    // 右カード：うみの「灯台」（幕末〜明治以降の西洋式）
    const seaCard = card(650, 430, { fill: '#fff', stroke: C.blueSoft, sw: 8 }) +
      g(badge('うみの「灯台」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -164 }) +
      iconSeaLighthouse(0, -32, t, 1.15, true) +
      text(0, 98, 'せいようしき とうだい', { size: 40, w: 900, fill: C.blueUi }) +
      text(0, 164, 'ばくまつ〜めいじじだい ごろから！', { size: 28, w: 700, fill: C.muted });
    out += pop(seaCard, t, cue(1), 1245, 430);

    // 真ん中の時代矢印
    const arrP = eo(prog(t, cue(1) + 0.4, 0.8));
    out += arrow(795, 430, 905, 430, { color: C.ochre, width: 10, head: 24, progress: arrP });
    out += pop(badge('あとから！', { fill: C.ochre, size: 24, pad: 16 }), t, cue(1) + 0.6, 850, 380);

    // 下の結論バナー（はかせの吹き出しとかぶらないよう左〜中央に配置）
    const concl = `<rect x="-460" y="-44" width="920" height="88" rx="26" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5" filter="url(#shadow)"/>` +
      text(0, 2, 'ことわざのほうが ずっと ふるい → おへやの あかり！', { size: 32, w: 900, fill: C.ink });
    out += pop(concl, t, cue(3), 590, 745);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1745, 845, { s: 0.62, start: cue(0) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1375, 745, 1680, 728, 36);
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
      let a = pop(card(1360, 195) +
        `<circle cx="-585" cy="0" r="52" fill="${C.accent}"/>` +
        text(-585, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconOilLampStand(-435, 0, t, 0.72, true) +
        text(-335, 2, 'むかしの おへやの あかりの だい', { size: 52, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      // 960 - 585 = 375 -> 2の丸のど真ん中にぴったり合わせる！
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 375, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['むかしの あかりのだい', C.ochre],
        ['ましたは かげになる', C.blueUi],
        ['ちかくほど みえにくい', C.accent],
      ], t, 960, 618, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちで「とうだいもとくらし」を ためしてみよう！', { size: 36, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：でんきスタンドの真下の影をみてみよう
      b += pop(card(660, 385, { stroke: C.blueSoft, sw: 6 }) +
        iconDeskLampShadow(0, -68, t, 1.05) +
        text(0, 52, '① でんきスタンドの ましたの', { size: 34, w: 900, fill: C.ink }) +
        text(0, 100, 'かげを みてみよう', { size: 36, w: 900, fill: C.blueUi }) +
        text(0, 152, 'ひかりの むきと かげが わかるよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 575, 485);
      // チャレンジカード2：さがしものはまず足元をのぞいてみよう
      b += pop(card(660, 385, { stroke: C.accentSoft, sw: 6 }) +
        iconSearchFeet(0, -68, t, 1.05) +
        text(0, 52, '② さがしものは まず', { size: 34, w: 900, fill: C.ink }) +
        text(0, 100, 'あしもとを のぞいてみよう', { size: 36, w: 900, fill: C.accent }) +
        text(0, 152, 'いちばん ちかくに あるかも！', { size: 26, w: 700, fill: C.muted }),
        t, cue(3), 1345, 485);
      // みみ＆まめが左右のすみからにっこり応援（字幕と重ならない位置）
      b += kidShow('S', t, 150, 835, { s: 0.46, start: cue(1) + 0.7, n: 0, pose: 'wave', eyes: 'smile', bubble: false });
      b += kidShow('B', t, 1770, 835, { s: 0.46, start: cue(3) + 0.3, n: 1, pose: 'cheer', eyes: 'smile', bubble: false });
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
    out += g(badge('とうだいもとくらし', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
