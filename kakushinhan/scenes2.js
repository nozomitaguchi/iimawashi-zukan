// みぢかなことば図鑑 第20話：「確信犯」は「悪いとわかってやる人」じゃない？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第20話 専用のSVGパーツ ----------

// ぷっくりハート
function heartSvg(cx, cy, s = 1, fill = C.redUi, stroke = '#fff') {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 24 C -28 4 -42 -16 -32 -32 C -22 -46 -4 -42 0 -24 C 4 -42 22 -46 32 -32 C 42 -16 28 4 0 24 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

// きらきら星（4角）
function sparkleStar(cx, cy, r = 14, fill = C.gold) {
  return `<path d="M ${cx} ${cy - r} Q ${cx} ${cy} ${cx + r} ${cy} Q ${cx} ${cy} ${cx} ${cy + r} Q ${cx} ${cy} ${cx - r} ${cy} Q ${cx} ${cy} ${cx} ${cy - r} Z" fill="${fill}"/>`;
}

// ハート矢印アイコン（信念・確信モチーフ）
function heartArrowIcon(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4.5) * 0.05;
  const bob = Math.sin(t * 3.0) * 4;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="64" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>
    <path d="M -38 24 L 22 -24" stroke="${C.accent}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 0 -28 L 28 -28 L 24 0" fill="none" stroke="${C.accent}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="scale(${pulse.toFixed(3)})">${heartSvg(-10, 8, 0.72, C.gold, '#fff')}</g>
    ${sparkleStar(38, -38, 12, C.gold)}
    ${sparkleStar(-42, -32, 9, C.accent)}
  </g>`;
}

// いたずらっこ顔（わざと・誤解の表現：こわくない絵本タッチ）
function faceMischievous(cx, cy, t, s = 1) {
  const tilt = Math.sin(t * 3.4) * 3.5;
  return `<g transform="translate(${cx} ${cy}) rotate(${tilt.toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="60" fill="#fde3c8" stroke="#4a3529" stroke-width="5"/>
    <!-- まえがみ -->
    <path d="M -56 -16 Q -44 -64 0 -64 Q 44 -64 56 -16 Q 34 -34 14 -24 Q 0 -40 -18 -24 Q -36 -34 -56 -16 Z" fill="#6b4b38" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- ほっぺ -->
    <ellipse cx="-34" cy="14" rx="10" ry="6" fill="#f3a69c" opacity="0.65"/>
    <ellipse cx="34" cy="14" rx="10" ry="6" fill="#f3a69c" opacity="0.65"/>
    <!-- 左目（ウインク）と右目（ニヤリ横目） -->
    <path d="M -30 -4 L -12 2 L -28 8" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="22" cy="1" rx="8.5" ry="10" fill="#4a3529"/>
    <circle cx="25" cy="-3" r="3" fill="#fff"/>
    <!-- まゆ（いたずら） -->
    <path d="M -32 -16 L -12 -10" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 10 -12 L 32 -18" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <!-- へへへの口 -->
    <path d="M -16 24 Q 4 36 22 18" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <!-- いたずらマーク -->
    <path d="M 52 -42 Q 62 -30 56 -18" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="66" cy="-36" r="5" fill="${C.redUi}"/>
  </g>`;
}

// まじめ＆キラキラ顔（これが正しい！と信じる顔）
function faceEarnest(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.0) * 3;
  const sp = 1 + Math.sin(t * 5.0) * 0.14;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="60" fill="#fde3c8" stroke="#4a3529" stroke-width="5"/>
    <!-- さらさらボブ髪 -->
    <path d="M -60 -8 Q -58 -66 0 -66 Q 58 -66 60 -8 Q 48 -36 24 -30 Q 0 -42 -24 -30 Q -48 -36 -60 -8 Z" fill="#5b3f2e" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- リボン -->
    <circle cx="42" cy="-42" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <!-- ほっぺ -->
    <ellipse cx="-35" cy="14" rx="11" ry="7" fill="#f39c93" opacity="0.72"/>
    <ellipse cx="35" cy="14" rx="11" ry="7" fill="#f39c93" opacity="0.72"/>
    <!-- キラキラおめめ -->
    <ellipse cx="-21" cy="-2" rx="10" ry="12" fill="#4a3529"/>
    <ellipse cx="21" cy="-2" rx="10" ry="12" fill="#4a3529"/>
    <g transform="translate(-18 -6) scale(${sp.toFixed(2)})">${sparkleStar(0, 0, 6.5, '#fff')}</g>
    <g transform="translate(24 -6) scale(${sp.toFixed(2)})">${sparkleStar(0, 0, 6.5, '#fff')}</g>
    <circle cx="-24" cy="4" r="2.6" fill="#fff"/>
    <circle cx="18" cy="4" r="2.6" fill="#fff"/>
    <!-- まっすぐな笑顔 -->
    <path d="M -14 22 Q 0 34 14 22" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <!-- キラキラ星＆小さなハート -->
    ${sparkleStar(-58, -44, 12, C.gold)}
    ${heartSvg(56, -12, 0.42, C.gold, '#fff')}
  </g>`;
}

// しげみに隠れる子（クイズ2番用）
function iconHidingBush(cx, cy, t, s = 1) {
  const sway = Math.sin(t * 2.8) * 3;
  const peek = Math.sin(t * 2.0) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 後ろの草 -->
    <circle cx="-44" cy="18" r="36" fill="#5da66b" stroke="#4a3529" stroke-width="4"/>
    <circle cx="44" cy="18" r="36" fill="#5da66b" stroke="#4a3529" stroke-width="4"/>
    <!-- ひょっこりのぞく顔 -->
    <g transform="translate(0 ${peek.toFixed(1)})">
      <circle cx="0" cy="-22" r="36" fill="#fde3c8" stroke="#4a3529" stroke-width="4.5"/>
      <path d="M -34 -28 Q -20 -62 0 -60 Q 20 -62 34 -28 Q 14 -42 -14 -42 Z" fill="#6b4b38" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="-12" cy="-20" r="5" fill="#4a3529"/><circle cx="12" cy="-20" r="5" fill="#4a3529"/>
      <circle cx="-10" cy="-22" r="1.8" fill="#fff"/><circle cx="14" cy="-22" r="1.8" fill="#fff"/>
    </g>
    <!-- 前のふわふわ茂み -->
    <g transform="translate(${sway.toFixed(1)} 0)">
      <path d="M -78 46 Q -84 12 -52 6 Q -38 -18 0 -10 Q 38 -18 52 6 Q 84 12 78 46 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="-26" cy="24" r="6" fill="${C.gold}"/><circle cx="32" cy="18" r="5" fill="#f7b9b2"/>
    </g>
  </g>`;
}

// たんぽぽ1本
function dandelionSvg(cx, cy, t, s = 1, seed = 0) {
  const sway = Math.sin(t * 2.6 + seed) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 0 Q ${(sway * 0.5).toFixed(1)} -24 ${sway.toFixed(1)} -50" fill="none" stroke="#4d9b58" stroke-width="6" stroke-linecap="round"/>
    <path d="M 0 -10 Q -20 -20 -28 -6 Q -14 0 0 -10 Z" fill="#5cb066"/>
    <path d="M 0 -14 Q 20 -24 28 -10 Q 14 -4 0 -14 Z" fill="#5cb066"/>
    <g transform="translate(${sway.toFixed(1)} -54)">
      <circle cx="0" cy="0" r="18" fill="${C.gold}"/>
      <circle cx="0" cy="0" r="11" fill="#f7ce52"/>
      <circle cx="0" cy="0" r="5" fill="#e08f1b"/>
    </g>
  </g>`;
}

// ママへのたんぽぽ花束
function dandelionBouquet(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.2) * 4;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- 茎の束 -->
    <path d="M -26 -24 L 0 42 L 26 -24" fill="none" stroke="#4d9b58" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-12" y1="-34" x2="0" y2="42" stroke="#4d9b58" stroke-width="7" stroke-linecap="round"/>
    <line x1="12" y1="-34" x2="0" y2="42" stroke="#4d9b58" stroke-width="7" stroke-linecap="round"/>
    <line x1="0" y1="-44" x2="0" y2="42" stroke="#3e8448" stroke-width="7" stroke-linecap="round"/>
    <!-- 紙包み＆赤いリボン -->
    <path d="M -28 4 L 28 4 L 12 46 L -12 46 Z" fill="#fff6e2" stroke="#d9c6a3" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-18" y="16" width="36" height="10" rx="5" fill="${C.redUi}"/>
    <circle cx="0" cy="21" r="7" fill="${C.redUi}"/>
    <!-- たんぽぽの花たち -->
    ${[[-26, -24], [26, -24], [-14, -40], [14, -40], [0, -26]].map(([fx, fy]) =>
      `<circle cx="${fx}" cy="${fy}" r="16" fill="${C.gold}" stroke="#d98c1a" stroke-width="2.5"/><circle cx="${fx}" cy="${fy}" r="8" fill="#ffe175"/>`
    ).join('')}
    ${sparkleStar(-36, -54, 11, C.gold)}
    ${sparkleStar(40, -48, 9, C.gold)}
  </g>`;
}

// 公園のたてかんばん「おはなをつまないでね」
function parkSign(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-10" y="18" width="20" height="102" rx="6" fill="#9c6c3b" stroke="#5c3a1e" stroke-width="4"/>
    <rect x="-132" y="-76" width="264" height="114" rx="20" fill="#fffaf0" stroke="#9c6c3b" stroke-width="7" filter="url(#shadow)"/>
    <rect x="-120" y="-64" width="240" height="90" rx="12" fill="none" stroke="${C.goldSoft}" stroke-width="4"/>
    <circle cx="-88" cy="-19" r="15" fill="${C.gold}"/>
    <circle cx="-88" cy="-19" r="7" fill="#fff6d6"/>
    ${text(18, -36, 'おはなを', { size: 30, w: 900, fill: C.ink })}
    ${text(18, 4, 'つまないでね', { size: 28, w: 900, fill: C.redUi })}
  </g>`;
}

// チャレンジ①アイコン：親子クイズ吹き出し
function challengeQuizIcon(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 子どもの吹き出し（？クイズ） -->
    <g transform="translate(-72 ${(-14 + bob).toFixed(1)})">
      <rect x="-66" y="-40" width="132" height="74" rx="32" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
      <path d="M -18 30 L -36 50 L 6 30 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      ${text(0, -1, 'クイズ？', { size: 27, w: 900, fill: '#fff' })}
    </g>
    <!-- おうちのひとの吹き出し（へえ！） -->
    <g transform="translate(72 ${(14 - bob).toFixed(1)})">
      <rect x="-62" y="-38" width="124" height="72" rx="30" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
      <path d="M 16 30 L 34 48 L -6 30 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      ${text(0, -1, 'へえ！', { size: 30, w: 900, fill: '#fff' })}
    </g>
    ${sparkleStar(4, -54, 11, C.redUi)}
  </g>`;
}

// チャレンジ②アイコン：公園サイン＋にっこり確認チェック
function challengeRuleIcon(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4) * 0.05;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 小さな公園看板 -->
    <rect x="-56" y="-44" width="112" height="72" rx="14" fill="#fffaf0" stroke="#9c6c3b" stroke-width="6"/>
    <rect x="-8" y="28" width="16" height="32" rx="4" fill="#9c6c3b"/>
    <circle cx="-26" cy="-8" r="14" fill="${C.gold}"/>
    <circle cx="-26" cy="-8" r="6" fill="#fff6d6"/>
    <line x1="-2" y1="-16" x2="36" y2="-16" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <line x1="-2" y1="2" x2="30" y2="2" stroke="${C.muted}" stroke-width="6" stroke-linecap="round"/>
    <!-- 緑のチェック丸 -->
    <g transform="translate(54 16) scale(${pulse.toFixed(3)})">
      <circle cx="0" cy="0" r="32" fill="${C.accent}" stroke="#fff" stroke-width="5"/>
      <path d="M -14 2 L -4 12 L 16 -10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${heartSvg(-58, 18, 0.44, C.gold, '#fff')}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1380, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -138 }) +
      heartArrowIcon(-495, 8, t, 0.96) +
      rubyText(20, 14, '「確信犯」', 'かくしんはん', { size: 102, rubySize: 34, fill: C.accent }) +
      text(0, 124, '「わるいと わかって やる ひと」じゃないって ほんとう？', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355
    );
    // しばいぬのまめが登場してびっくり！
    out += kidShow('B', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 675, 425, 675, 44);
    out += pop(
      g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1575, 265
    );
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「かくしんはん」の もともとの いみは？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 156);
    const cur = curLine();
    const cards = [
      ['1', '「わるいことだ！」と', 'わかって わざと やる ひと',
        faceMischievous(0, -48, t, 0.92) + g(badge('わざと', { fill: C.redUi, size: 22, pad: 14 }), { x: 108, y: -102 })],
      ['2', 'ぜったいに つかまらない', 'ように かくれる ひと',
        iconHidingBush(0, -42, t, 0.96)],
      ['3', 'じぶんでは「ただしい！」と', 'しんじて やる ひと',
        faceEarnest(-38, -48, t, 0.88) + heartArrowIcon(96, -54, t, 0.62) + g(badge('ただしい！', { fill: C.ochre, color: '#fff', size: 20, pad: 14 }), { x: 96, y: 12 })],
    ];
    cards.forEach(([num, line1, line2, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(500, 430, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, line1, { size: 32, w: 900, fill: C.ink }) +
        text(0, 150, line2, { size: 30, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 742, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 788, 'どれかな？ おうちの ひととも かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. こうえんの たんぽぽ ものがたり（6歳にもすぐ伝わる具体例） ----------
SCENES.push({
  id: 'park_story',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('たとえば… こうえんの たんぽぽで かんがえてみよう！', { fill: C.accent, size: 36, pad: 32 }), t, 0.2, 960, 146);

    // 公園フレーム（絵本タッチのやさしい背景）
    out += `<rect x="110" y="200" width="1700" height="620" rx="34" fill="#eaf6fc" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="parkclip"><rect x="114" y="204" width="1692" height="612" rx="30"/></clipPath><g clip-path="url(#parkclip)">`;
    out += cloud(330 + Math.sin(t * 0.4) * 14, 280, 0.72, '#fff', 0.9);
    out += cloud(1560 - Math.sin(t * 0.35) * 14, 270, 0.68, '#fff', 0.9);
    // 太陽
    out += `<circle cx="960" cy="252" r="34" fill="${C.gold}" opacity="0.22" filter="url(#soft)"/>`;
    // ふわふわ草の丘
    out += `<ellipse cx="480" cy="790" rx="680" ry="180" fill="#d8ecc7"/>`;
    out += `<ellipse cx="1440" cy="795" rx="680" ry="185" fill="#cce5b7"/>`;
    out += `<rect x="110" y="720" width="1700" height="110" fill="#c3dfa9"/>`;
    // たんぽぽ並木
    [195, 290, 680, 770, 860, 1060, 1150, 1245, 1635, 1730].forEach((dx, idx) => {
      out += dandelionSvg(dx, 782 + (idx % 2) * 14, t, 0.85, idx * 0.9);
    });
    // 中央の公園看板
    out += pop(parkSign(0, 0, 1.0), t, cue(0), 960, 448);

    // 左カード：わざと（こいはん）
    const wobble = Math.sin(t * 9) * 5 * prog(t, cue(1) + 0.8, 0.4);
    const leftPanel = card(560, 465, { fill: 'rgba(255,255,255,0.94)', stroke: C.redSoft, sw: 7 }) +
      g(badge('わざと ＝ こいはん', { fill: C.redUi, size: 28, pad: 22 }), { x: 0, y: -180 }) +
      faceMischievous(-105, -52, t, 0.84) +
      `<g transform="translate(115 ${(-36 + wobble).toFixed(1)})">` +
        dandelionSvg(0, 38, t, 0.95, 2) +
        cross(0, -12, 0.42, C.redUi) +
      `</g>` +
      `<rect x="-245" y="42" width="490" height="106" rx="22" fill="${C.redSoft}"/>` +
      text(0, 76, '「へへへ、だめだと しってるけど', { size: 27, w: 900, fill: C.ink }) +
      text(0, 118, 'やっちゃえ！」', { size: 29, w: 900, fill: C.redUi }) +
      text(0, 186, 'わるいと わかって わざと やる', { size: 26, w: 700, fill: C.redUi });
    out += pop(leftPanel, t, cue(1), 455, 515);

    // 右カード：もともとの「確信犯」
    const rightPanel = card(560, 465, { fill: 'rgba(255,253,247,0.96)', stroke: C.accentSoft, sw: 7 }) +
      g(badge('もともとの「かくしんはん」', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -180 }) +
      faceEarnest(-105, -52, t, 0.84) +
      dandelionBouquet(115, -42, t, 0.96) +
      `<rect x="-245" y="42" width="490" height="106" rx="22" fill="${C.accentSoft}"/>` +
      text(0, 76, '「ママに はなたばを あげたい！', { size: 27, w: 900, fill: C.ink }) +
      text(0, 118, 'これは いいことだ！」', { size: 29, w: 900, fill: C.accent }) +
      g(text(0, 186, 'ルールは やぶったけど「ただしい！」と しんじる', { size: 22, w: 900, fill: C.accent }), { o: prog(t, cue(3), 0.4) });
    out += pop(rightPanel, t, cue(2), 1465, 515);

    out += `</g>`;
    return out;
  },
});

// ---------- 4. こころの やじるし 図解！ ----------
SCENES.push({
  id: 'mind_arrow',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('こころの やじるし ずかい！', { fill: C.ochre, color: '#fff', size: 38, pad: 34 }), t, 0.2, 960, 138);

    // 左カード：× よくある ごかい ＝ わざと
    const leftArrP = eo(prog(t, cue(1) + 0.55, 1.1));
    const wobX = leftArrP > 0.7 ? Math.sin(t * 12) * 3 : 0;
    const leftCard = card(720, 472, { fill: '#fff', stroke: C.redSoft, sw: 8 }) +
      g(badge('× よくある ごかい ＝ わざと', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -186 }) +
      faceMischievous(-195, -72, t, 0.80) +
      `<rect x="-92" y="-122" width="405" height="98" rx="24" fill="#fff4f0" stroke="${C.redSoft}" stroke-width="4"/>` +
      text(110, -88, '「だめだと しってるけど…', { size: 28, w: 900, fill: C.ink }) +
      text(110, -48, 'やっちゃえ！」', { size: 28, w: 900, fill: C.redUi }) +
      // 赤い下向き矢印（ルールをやぶる）
      `<g transform="translate(${wobX.toFixed(1)} 0)">` +
        arrow(0, -14, 0, 112, { color: C.redUi, width: 14, head: 28, progress: leftArrP }) +
      `</g>` +
      g(badge('わざと（こい）', { fill: C.redSoft, color: C.redUi, size: 24, pad: 18 }), { x: 175, y: 46, o: prog(t, cue(1) + 1.0, 0.4) }) +
      // 結果ボックス
      `<rect x="-305" y="132" width="610" height="72" rx="20" fill="${C.redSoft}"/>` +
      text(0, 168, 'わるいと わかって ルールを やぶる', { size: 30, w: 900, fill: C.redUi });
    out += pop(leftCard, t, cue(1), 520, 432);

    // 真ん中の対比マーク
    out += pop(
      `<circle cx="0" cy="0" r="36" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>` +
      text(0, 2, '⇔', { size: 42, w: 900, fill: C.ochre }),
      t, cue(2), 960, 432
    );

    // 右カード：◎ もともとの「確信犯」
    const rightArrP = eo(prog(t, cue(2) + 0.55, 1.1));
    const hPulse = 1 + Math.sin(t * 5) * 0.08;
    const rightCard = card(720, 472, { fill: '#fffdf7', stroke: C.accentSoft, sw: 8 }) +
      g(badge('◎ もともとの「確信犯」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -186 }) +
      faceEarnest(-195, -72, t, 0.80) +
      `<rect x="-92" y="-122" width="405" height="98" rx="24" fill="#eef9f4" stroke="${C.accentSoft}" stroke-width="4"/>` +
      text(110, -90, '「これが ただしい！」', { size: 30, w: 900, fill: C.accent }) +
      text(110, -48, 'かくしん＝つよく しんじる', { size: 22, w: 700, fill: C.muted }) +
      // 緑＆ゴールドのハート矢印
      arrow(0, -14, 0, 112, { color: C.accent, width: 14, head: 28, progress: rightArrP }) +
      g(`<g transform="scale(${hPulse.toFixed(3)})">${heartSvg(0, 0, 0.58, C.gold, '#fff')}</g>` +
        sparkleStar(-36, -18, 10, C.gold) + sparkleStar(36, 16, 9, C.accent),
        { x: 0, y: 42, o: prog(t, cue(2) + 0.9, 0.4) }) +
      g(badge('つよい しんねん！', { fill: C.goldSoft, color: C.ochre, size: 24, pad: 18 }), { x: 182, y: 46, o: prog(t, cue(2) + 1.0, 0.4) }) +
      // 結果ボックス
      `<rect x="-305" y="132" width="610" height="72" rx="20" fill="${C.accentSoft}"/>` +
      text(0, 168, 'しんじて やっちゃう！（ルールに はんしても）', { size: 26, w: 900, fill: C.accent });
    out += pop(rightCard, t, cue(2), 1400, 432);

    // 左下のまとめチップ（N15で出現）
    const p0 = '「', p1 = '確信', p2 = '」＝「これが ただしい！」と つよく しんじる こと';
    const w0 = tw(p0, 26, 700, 0.04), w1 = tw(p1, 30, 900, 0.04), w2 = tw(p2, 26, 700, 0.04);
    const sx = -(w0 + w1 + w2) / 2;
    out += pop(
      card(820, 98, { fill: '#fffdf5', stroke: C.gold, sw: 5, rx: 24 }) +
      text(sx + w0 / 2, 10, p0, { size: 26, w: 700, fill: C.accent }) +
      rubyText(sx + w0 + w1 / 2, 10, p1, 'かくしん', { size: 30, rubySize: 16, fill: C.accent }) +
      text(sx + w0 + w1 + w2 / 2, 10, p2, { size: 26, w: 700, fill: C.ink }),
      t, cue(4), 565, 756
    );

    // うさぎのみみが登場してリアクション！
    out += kidShow('S', t, 1815, 845, { s: 0.48, start: cue(3) - 0.1, n: 0, bubble: false });
    out += talkBubble('S', 1320, 756, 1765, 702, 38);
    return out;
  },
});

// ---------- 5. はかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも へえ！）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 142);

    // 左：和紙風カード（もともとは法律の言葉）
    const leftCard = card(775, 500, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('もとは ほうりつの ことば！', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -194 }) +
      rubyText(-185, -62, '確信', 'かくしん', { size: 64, rubySize: 24, fill: C.accent }) +
      text(-62, -62, '＝', { size: 52, w: 900, fill: C.muted }) +
      text(152, -62, 'つよく しんじる', { size: 46, w: 900, fill: C.ink }) +
      `<rect x="-340" y="2" width="680" height="126" rx="22" fill="#fffaf0" stroke="${C.ochreSoft}" stroke-width="4"/>` +
      text(0, 42, '「これが ただしい！」と つよく しんじて', { size: 30, w: 900, fill: C.ink }) +
      text(0, 92, 'おこなう こと（しんねん・どうとく など）', { size: 25, w: 700, fill: C.muted }) +
      text(-98, 188, '「わざと やる」は ほんとうは', { size: 28, w: 700, fill: C.muted }) +
      rubyText(195, 188, '「故意」', 'こい', { size: 38, rubySize: 18, fill: C.redUi });
    out += pop(leftCard, t, cue(0), 495, 462);

    // 右：文化庁の調査＆いまの辞書カード
    const pplP = prog(t, cue(2), 1.4);
    let peopleRow = '';
    for (let i = 0; i < 10; i++) {
      const px = -297 + i * 66;
      const isOrig = i === 9;
      const col = isOrig ? C.accent : C.redUi;
      const sc = back(clamp(pplP * 10 - i));
      peopleRow += g(
        `<circle cx="0" cy="-16" r="15" fill="${col}"/>` +
        `<path d="M -18 22 Q -18 2 0 2 Q 18 2 18 22 Z" fill="${col}"/>`,
        { x: px, y: 42, s: Math.max(sc, 0.001), o: clamp(pplP * 10 - i) }
      );
    }
    const rightCard = card(775, 420, { fill: '#fff', stroke: C.blueSoft, sw: 6 }) +
      g(badge('ぶんかちょうの ちょうさでも…', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -156 }) +
      text(0, -80, 'おとなの ほとんどが', { size: 34, w: 900, fill: C.ink }) +
      text(0, -28, '「わざと やる」と おもっている！', { size: 37, w: 900, fill: C.redUi }) +
      peopleRow +
      g(text(-38, 92, '← ぎゃくの いみで つかう ひとが とっても おおい！', { size: 21, w: 700, fill: C.muted }), { o: prog(t, cue(2) + 0.6, 0.4) }) +
      g(
        `<rect x="-350" y="122" width="700" height="64" rx="18" fill="${C.accentSoft}"/>` +
        text(0, 154, 'いまの じしょにも りょうほうの いみが のっているよ！', { size: 25, w: 900, fill: C.accent }),
        { o: prog(t, cue(4), 0.4) }
      );
    out += pop(rightCard, t, cue(1), 1390, 420);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1745, 845, { s: 0.60, start: cue(1) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1245, 742, 1682, 722, 34);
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
      let a = pop(
        card(1340, 205) +
        `<circle cx="-565" cy="0" r="52" fill="${C.accent}"/>` +
        text(-565, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        heartArrowIcon(-412, 0, t, 0.72) +
        text(-302, -24, 'じぶんでは「これが ただしい！」と', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-302, 34, 'しんじて やる ひと', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 355
      );
      const ring = prog(t, 0.7, 0.5);
      // 正解の赤丸は「3」の丸の中心 (960 - 565 = 395, 355) にぴったり重ねる
      a += g(
        `<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 395, y: 355, o: ring, s: Math.max(back(ring), 0.001) }
      );
      a += chipsRow([
        ['「ただしい！」と しんじる', C.accent],
        ['わざと＝ちがう いみ', C.redUi],
        ['おとなも びっくり！', C.gold],
      ], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 152);
      // チャレンジ①：おうちのひとにクイズを出そう！
      const cp0 = '「', cp1 = '確信犯', cp2 = 'って ほんとうは どんな いみ？」';
      const cw0 = tw(cp0, 26, 700, 0.04), cw1 = tw(cp1, 29, 900, 0.04), cw2 = tw(cp2, 25, 700, 0.04);
      const csx = -(cw0 + cw1 + cw2) / 2;
      b += pop(
        card(680, 365, { stroke: C.goldSoft, sw: 6 }) +
        challengeQuizIcon(0, -86, t, 0.90) +
        text(0, 14, '① おうちのひとに クイズを だそう！', { size: 32, w: 900, fill: C.ink }) +
        text(csx + cw0 / 2, 88, cp0, { size: 26, w: 700, fill: C.accent }) +
        rubyText(csx + cw0 + cw1 / 2, 88, cp1, 'かくしんはん', { size: 29, rubySize: 17, fill: C.accent }) +
        text(csx + cw0 + cw1 + cw2 / 2, 88, cp2, { size: 25, w: 700, fill: C.accent }) +
        text(0, 140, 'きっと「へえ！」って びっくりするよ！', { size: 25, w: 700, fill: C.muted }),
        t, cue(2), 555, 412
      );
      // チャレンジ②：みんなのルールとたしかめよう！
      b += pop(
        card(680, 365, { stroke: C.accentSoft, sw: 6 }) +
        challengeRuleIcon(0, -86, t, 0.90) +
        text(0, 14, '② みんなの ルールと たしかめよう！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 82, '「じぶんでは いいと おもった」ことも、', { size: 27, w: 700, fill: C.accent }) +
        text(0, 134, 'みんなで まもる ルールと たしかめてね', { size: 25, w: 700, fill: C.muted }),
        t, cue(4), 1295, 412
      );
      // しばいぬのまめが登場！
      b += kidShow('B', t, 1740, 838, { s: 0.54, start: cue(2) + 0.5, n: 0, bubble: false });
      b += talkBubble('B', 1310, 725, 1685, 705, 38);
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
    out += g(badge('かくしんはん', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
