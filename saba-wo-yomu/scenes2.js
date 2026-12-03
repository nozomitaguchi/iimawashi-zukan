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
