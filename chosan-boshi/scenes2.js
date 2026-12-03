// みぢかなことば図鑑 第5話：「朝三暮四」でサルが喜んだのはなぜ？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第5話 専用のSVGパーツ ----------

// かわいいドングリ（中心基準）
function acornSvg(cx, cy, { s = 1, rot = 0, col = '#c8803c', capCol = '#7a4b25' } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <!-- へた（茎） -->
    <path d="M 0 -22 Q 4 -34 10 -33" fill="none" stroke="#5a361a" stroke-width="4.5" stroke-linecap="round"/>
    <!-- 実の本体 -->
    <path d="M -18 -4 C -20 14 -8 24 0 28 C 8 24 20 14 18 -4 Z" fill="${col}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- つやハイライト -->
    <ellipse cx="-7" cy="7" rx="3.8" ry="7.5" fill="#f7dec0" opacity="0.65" transform="rotate(-12 -7 7)"/>
    <!-- ぼうし（殻斗） -->
    <path d="M -22 -4 C -22 -18 -12 -24 0 -24 C 12 -24 22 -18 22 -4 Q 0 2 -22 -4 Z" fill="${capCol}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- ぼうしのあみ目 -->
    <path d="M -12 -18 L -6 -6 M 0 -22 L 0 -5 M 12 -18 L 6 -6" stroke="#5a361a" stroke-width="2" opacity="0.65"/>
  </g>`;
}

// ほっこりおやつクッキー（チャレンジ場面用）
function cookieSvg(cx, cy, { s = 1, col = '#e5a44b' } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s})">
    <circle cx="0" cy="0" r="18" fill="${col}" stroke="#7a4b25" stroke-width="3.5"/>
    <circle cx="-6" cy="-5" r="2.8" fill="#5c3519"/>
    <circle cx="6" cy="-3" r="2.6" fill="#5c3519"/>
    <circle cx="-2" cy="6" r="2.8" fill="#5c3519"/>
    <circle cx="7" cy="7" r="2.2" fill="#5c3519"/>
  </g>`;
}

// かわいいサル（中心=おなか辺り、mood: 'normal' | 'angry' | 'stuffed' | 'cheer'）
function monkeySvg(cx, cy, t, { s = 1, mood = 'normal', seed = 0 } = {}) {
  const fur = '#a86438', furDark = '#874c27', face = '#fae0c4', earIn = '#f3b7a6', line = '#4a3529';
  const isAngry = mood === 'angry';
  const isStuffed = mood === 'stuffed';
  const isCheer = mood === 'cheer';
  const bob = isCheer ? -Math.abs(Math.sin(t * 7.5 + seed)) * 14 : Math.sin(t * 2.6 + seed) * 2.5;
  const shakeX = isAngry ? Math.sin(t * 24 + seed) * 3.5 : 0;
  const tailAng = Math.sin(t * 3.8 + seed) * (isCheer ? 16 : 9);

  // 腕の角度
  const armL = isCheer ? 148 : isAngry ? 56 : isStuffed ? 38 : 24;
  const armR = isCheer ? -148 : isAngry ? -56 : isStuffed ? -38 : -24;

  // 目・眉・口
  let expr = '';
  if (isAngry) {
    expr += `
      <ellipse cx="-18" cy="-32" rx="6.5" ry="7.5" fill="${line}"/>
      <ellipse cx="18" cy="-32" rx="6.5" ry="7.5" fill="${line}"/>
      <circle cx="-16" cy="-34.5" r="2.2" fill="#fff"/>
      <circle cx="20" cy="-34.5" r="2.2" fill="#fff"/>
      <path d="M -28 -44 L -10 -38 M 28 -44 L 10 -38" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- ぷんぷんふくれたほっぺ -->
      <ellipse cx="-30" cy="-16" rx="14" ry="11" fill="#f28b7d" opacity="0.85"/>
      <ellipse cx="30" cy="-16" rx="14" ry="11" fill="#f28b7d" opacity="0.85"/>
      <path d="M -11 -12 Q 0 -20 11 -12" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>
      <!-- ぷんぷんマーク -->
      <g transform="translate(46 -78) scale(${0.95 + Math.sin(t * 10 + seed) * 0.1})">
        <path d="M -10 -4 Q -3 -3 -4 -10 M 10 -4 Q 3 -3 4 -10 M -10 4 Q -3 3 -4 10 M 10 4 Q 3 3 4 10" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
      </g>`;
  } else if (isStuffed) {
    expr += `
      <path d="M -25 -32 Q -18 -40 -11 -32 M 11 -32 Q 18 -40 25 -32" fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- ぱんぱんにふくれたほっぺ -->
      <ellipse cx="-34" cy="-12" rx="22" ry="18" fill="${face}" stroke="${line}" stroke-width="4"/>
      <ellipse cx="34" cy="-12" rx="22" ry="18" fill="${face}" stroke="${line}" stroke-width="4"/>
      <ellipse cx="-36" cy="-10" rx="12" ry="9" fill="#f49f92" opacity="0.72"/>
      <ellipse cx="36" cy="-10" rx="12" ry="9" fill="#f49f92" opacity="0.72"/>
      <path d="M -10 -12 Q 0 -6 10 -12" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>
      <!-- くわえたドングリ -->
      ${acornSvg(18, -3, { s: 0.56, rot: 26 })}`;
  } else if (isCheer) {
    expr += `
      <path d="M -26 -30 Q -18 -42 -10 -30 M 10 -30 Q 18 -42 26 -30" fill="none" stroke="${line}" stroke-width="4.8" stroke-linecap="round"/>
      <ellipse cx="-30" cy="-18" rx="11" ry="7.5" fill="#f49f92" opacity="0.75"/>
      <ellipse cx="30" cy="-18" rx="11" ry="7.5" fill="#f49f92" opacity="0.75"/>
      <path d="M -16 -16 Q 0 6 16 -16 Z" fill="#b94a40" stroke="${line}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M -8 -8 Q 0 -13 8 -8" fill="#f29b91"/>
      <!-- きらきら -->
      <path d="M -62 -76 L -58 -66 L -48 -62 L -58 -58 L -62 -48 L -66 -58 L -76 -62 L -66 -66 Z" fill="${C.gold}"/>
      <path d="M 62 -78 L 65 -70 L 73 -67 L 65 -64 L 62 -56 L 59 -64 L 51 -67 L 59 -70 Z" fill="${C.gold}"/>`;
  } else {
    expr += `
      <ellipse cx="-18" cy="-32" rx="6.5" ry="7.8" fill="${line}"/>
      <ellipse cx="18" cy="-32" rx="6.5" ry="7.8" fill="${line}"/>
      <circle cx="-15.5" cy="-35" r="2.4" fill="#fff"/>
      <circle cx="20.5" cy="-35" r="2.4" fill="#fff"/>
      <ellipse cx="-30" cy="-18" rx="10" ry="7" fill="#f49f92" opacity="0.65"/>
      <ellipse cx="30" cy="-18" rx="10" ry="7" fill="#f49f92" opacity="0.65"/>
      <path d="M -12 -16 Q 0 -6 12 -16" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>`;
  }

  return `<g transform="translate(${(cx + shakeX).toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- くるんとしたしっぽ -->
    <g transform="translate(26 36) rotate(${tailAng.toFixed(1)})">
      <path d="M 0 0 C 32 4 48 -24 34 -42 C 24 -52 10 -40 20 -30" fill="none" stroke="${furDark}" stroke-width="10" stroke-linecap="round"/>
    </g>
    <!-- 足 -->
    <ellipse cx="-20" cy="64" rx="16" ry="11" fill="${face}" stroke="${line}" stroke-width="4"/>
    <ellipse cx="20" cy="64" rx="16" ry="11" fill="${face}" stroke="${line}" stroke-width="4"/>
    <!-- 腕（左・右） -->
    <g transform="translate(-32 16) rotate(${armL})">
      <rect x="-10" y="-4" width="20" height="48" rx="10" fill="${fur}" stroke="${line}" stroke-width="4"/>
      <circle cx="0" cy="44" r="10" fill="${face}" stroke="${line}" stroke-width="3.5"/>
    </g>
    <g transform="translate(32 16) rotate(${armR})">
      <rect x="-10" y="-4" width="20" height="48" rx="10" fill="${fur}" stroke="${line}" stroke-width="4"/>
      <circle cx="0" cy="44" r="10" fill="${face}" stroke="${line}" stroke-width="3.5"/>
    </g>
    <!-- からだ -->
    <ellipse cx="0" cy="34" rx="34" ry="36" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <ellipse cx="0" cy="38" rx="22" ry="24" fill="${face}"/>
    <!-- みみ -->
    <circle cx="-50" cy="-30" r="18" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <circle cx="-50" cy="-30" r="10" fill="${earIn}"/>
    <circle cx="50" cy="-30" r="18" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <circle cx="50" cy="-30" r="10" fill="${earIn}"/>
    <!-- あたま -->
    <ellipse cx="0" cy="-32" rx="48" ry="44" fill="${fur}" stroke="${line}" stroke-width="4.5"/>
    <!-- あたまのちょこんと毛 -->
    <path d="M -6 -74 Q 0 -90 8 -74 Q 14 -84 14 -72" fill="none" stroke="${fur}" stroke-width="7" stroke-linecap="round"/>
    <!-- ハート型の顔肌 -->
    <path d="M 0 -54 C -24 -64 -42 -42 -36 -20 C -38 -2 -20 10 0 10 C 20 10 38 -2 36 -20 C 42 -42 24 -64 0 -54 Z" fill="${face}"/>
    <!-- 鼻のてん -->
    <circle cx="-4" cy="-21" r="2.2" fill="${line}"/>
    <circle cx="4" cy="-21" r="2.2" fill="${line}"/>
    ${expr}
  </g>`;
}

// やさしいサル飼いのおじいさん（狙公：足もと基準 y=0）
function grandpaSvg(cx, cy, t, { s = 1, happy = true } = {}) {
  const line = '#4a3529';
  const bob = Math.sin(t * 2.2) * 3;
  return `<g transform="translate(${cx.toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- 足 -->
    <ellipse cx="-24" cy="-12" rx="22" ry="12" fill="#6e4b30" stroke="${line}" stroke-width="4"/>
    <ellipse cx="24" cy="-12" rx="22" ry="12" fill="#6e4b30" stroke="${line}" stroke-width="4"/>
    <!-- 着物（和モダンな藍・青緑＋山吹帯） -->
    <path d="M -52 -162 Q 0 -174 52 -162 L 68 -18 Q 0 -4 -68 -18 Z" fill="#4f8299" stroke="${line}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- えり合わせ -->
    <path d="M -24 -165 L 0 -122 L 24 -165" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -24 -165 L 0 -122 L 24 -165" fill="none" stroke="${line}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- 帯 -->
    <rect x="-58" y="-96" width="116" height="24" rx="8" fill="${C.gold}" stroke="${line}" stroke-width="4"/>
    <!-- さし出す腕とドングリのかご -->
    <path d="M 44 -144 Q 84 -128 106 -112" fill="none" stroke="#4f8299" stroke-width="28" stroke-linecap="round"/>
    <path d="M 44 -144 Q 84 -128 106 -112" fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="114" cy="-108" r="14" fill="#f7d5b5" stroke="${line}" stroke-width="4"/>
    <!-- ドングリのかご -->
    <g transform="translate(132 -100)">
      <path d="M -38 -12 L 38 -12 L 28 24 Q 0 32 -28 24 Z" fill="#c79558" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-34" y1="0" x2="34" y2="0" stroke="#8a5e2d" stroke-width="3"/>
      ${acornSvg(-16, -22, { s: 0.65, rot: -15 })}
      ${acornSvg(4, -26, { s: 0.68, rot: 8 })}
      ${acornSvg(20, -20, { s: 0.62, rot: 22 })}
    </g>
    <!-- あたま -->
    <g transform="translate(0 -224)">
      <!-- まげ（おだんご） -->
      <circle cx="0" cy="-64" r="18" fill="#ece8df" stroke="${line}" stroke-width="4"/>
      <rect x="-14" y="-54" width="28" height="9" rx="4" fill="${C.accent}" stroke="${line}" stroke-width="3"/>
      <!-- みみ -->
      <circle cx="-54" cy="4" r="14" fill="#f7d5b5" stroke="${line}" stroke-width="4"/>
      <circle cx="54" cy="4" r="14" fill="#f7d5b5" stroke="${line}" stroke-width="4"/>
      <!-- かお -->
      <ellipse cx="0" cy="0" rx="54" ry="52" fill="#f7d5b5" stroke="${line}" stroke-width="4.5"/>
      <!-- 白髪サイド -->
      <path d="M -52 -12 C -54 -44 -26 -54 0 -54 C 26 -54 54 -44 52 -12 C 36 -28 -36 -28 -52 -12 Z" fill="#ece8df" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
      <!-- やさしい白眉 -->
      <path d="M -32 -16 Q -20 -24 -10 -16 M 10 -16 Q 20 -24 32 -16" fill="none" stroke="#ece8df" stroke-width="7" stroke-linecap="round"/>
      <path d="M -32 -16 Q -20 -24 -10 -16 M 10 -16 Q 20 -24 32 -16" fill="none" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>
      <!-- にっこり目 -->
      <path d="M -30 0 Q -20 -10 -10 0 M 10 0 Q 20 -10 30 0" fill="none" stroke="${line}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- ほっぺ -->
      <ellipse cx="-34" cy="14" rx="11" ry="7" fill="#f4a298" opacity="0.65"/>
      <ellipse cx="34" cy="14" rx="11" ry="7" fill="#f4a298" opacity="0.65"/>
      <!-- ふわふわ白ひげ -->
      <path d="M -38 22 C -34 62 -14 78 0 82 C 14 78 34 62 38 22 Q 0 32 -38 22 Z" fill="#f7f5f0" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>
      <!-- やさしい口 -->
      ${happy
        ? `<path d="M -12 24 Q 0 36 12 24" fill="none" stroke="${line}" stroke-width="4" stroke-linecap="round"/>`
        : `<ellipse cx="0" cy="28" rx="7" ry="6" fill="#9c423a"/>`}
    </g>
  </g>`;
}

// ドングリのお皿プレート（story場面用）
function acornPlate(cx, cy, count, { label = '', badgeCol = C.ochre, badgeText = '#fff', s = 1, glow = false } = {}) {
  const positions = count === 3
    ? [[-46, 2], [0, -10], [46, 2]]
    : [[-60, 4], [-20, -10], [20, -10], [60, 4]];
  const acorns = positions.map(([ax, ay], i) =>
    acornSvg(ax, ay, { s: 0.92, rot: (i - (count - 1) / 2) * 8 })
  ).join('');
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${glow ? `<ellipse cx="0" cy="12" rx="138" ry="86" fill="${C.gold}" opacity="0.22" filter="url(#soft)"/>` : ''}
    <!-- 木のお皿 -->
    <ellipse cx="0" cy="36" rx="112" ry="30" fill="#d9b480" stroke="#7a4b25" stroke-width="5"/>
    <ellipse cx="0" cy="31" rx="92" ry="20" fill="#f0d7b0"/>
    ${acorns}
    <!-- 上のラベルバッジ -->
    ${g(badge(label, { fill: badgeCol, color: badgeText, size: 32, pad: 24 }), { x: 0, y: -76 })}
  </g>`;
}

// おやつのお皿ペア（きょうのチャレンジ用）
function snackPlatePair(nLeft, nRight, { swapped = false } = {}) {
  const drawOne = (ox, n, col, tag) => {
    const pts = n === 3
      ? [[-34, -4], [0, -18], [34, -4]]
      : [[-42, -2], [-14, -18], [14, -18], [42, -2]];
    const items = pts.map(([px, py]) => cookieSvg(px, py, { s: 0.76, col })).join('');
    return `<g transform="translate(${ox} -76)">
      <ellipse cx="0" cy="14" rx="72" ry="20" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <ellipse cx="0" cy="11" rx="56" ry="13" fill="#f6efe0"/>
      ${items}
      ${text(0, 56, tag, { size: 26, w: 900, fill: C.ink })}
    </g>`;
  };
  return drawOne(-126, nLeft, '#e5a44b', `${nLeft}こ`) +
    text(0, -68, swapped ? '⇄' : '＋', { size: 42, w: 900, fill: swapped ? C.accent : C.ochre }) +
    drawOne(126, nRight, '#e89643', `${nRight}こ`);
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1380, 336, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの こじせいご', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -124 }) +
      rubyText(0, 14, '「朝三暮四」', 'ちょうさんぼし', { size: 96, rubySize: 34, fill: C.accent }) +
      text(0, 114, 'むずかしい じ だけど、サルと ドングリの おはなし！', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 338);

    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 360, 830, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 655, 425, 675, 44);

    // 右側にかわいいサルとコロコロドングリ
    const roll = Math.sin(t * 2.5) * 14;
    out += pop(
      monkeySvg(0, 0, t, { s: 1.48, mood: 'normal' }) +
      acornSvg(-145, 76, { s: 1.25, rot: -18 + roll }) +
      acornSvg(-88, 92, { s: 1.15, rot: 20 - roll }),
      t, cue(1) + 0.15, 1490, 675);
    return out;
  },
});

// ---------- 2. おはなし（おじいさんとサルたち） ----------
SCENES.push({
  id: 'story',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // やさしい絵本の舞台背景
    out += `<rect x="90" y="148" width="1740" height="674" rx="34" fill="#fdf7ea" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="storyclip"><rect x="94" y="152" width="1732" height="666" rx="30"/></clipPath><g clip-path="url(#storyclip)">`;
    // 森の丘と空
    out += `<ellipse cx="420" cy="835" rx="680" ry="180" fill="#ddebd1"/>`;
    out += `<ellipse cx="1450" cy="845" rx="700" ry="190" fill="#cfe4be"/>`;
    out += cloud(340, 235, 0.72, '#fff', 0.85) + cloud(1560, 225, 0.78, '#fff', 0.85);
    out += tree(185, 735, 0.95, '#68a46c') + tree(1745, 740, 0.95, '#599660');

    // 左：やさしいおじいさん
    out += pop(grandpaSvg(0, 0, t, { s: 1.16, happy: true }), t, cue(0), 340, 785);

    // 右：3匹のサルたち（cue(2)でぷんぷん怒り、cue(3)で「？」に変わる）
    const isAngry = t >= cue(2) && t < cue(3) + 1.2;
    const mood = isAngry ? 'angry' : 'normal';
    const monkeys = [
      [1355, 675, 1.02, 0],
      [1505, 695, 1.08, 1.4],
      [1655, 675, 1.00, 2.7],
    ];
    monkeys.forEach(([mx, my, ms, sd], i) => {
      out += pop(monkeySvg(0, 0, t, { s: ms, mood, seed: sd }), t, cue(0) + 0.12 * i, mx, my);
    });

    // 中央のドングリお皿：最初は「あさ 3こ・ゆうがた 4こ」→ cue(3)で「あさ 4こ・ゆうがた 3こ」へチェンジ！
    const swapped = t >= cue(3) + 0.9;
    if (!swapped) {
      out += pop(acornPlate(0, 0, 3, { label: 'あさ 3こ', badgeCol: C.ochre, badgeText: '#fff' }), t, cue(1) + 0.1, 745, 455);
      out += pop(acornPlate(0, 0, 4, { label: 'ゆうがた 4こ', badgeCol: C.accent, badgeText: '#fff' }), t, cue(1) + 1.35, 1065, 455);
    } else {
      out += pop(acornPlate(0, 0, 4, { label: 'あさ 4こ！', badgeCol: C.ochre, badgeText: '#fff', glow: true }), t, cue(3) + 0.9, 745, 455);
      out += pop(acornPlate(0, 0, 3, { label: 'ゆうがた 3こ', badgeCol: C.accent, badgeText: '#fff' }), t, cue(3) + 1.4, 1065, 455);
    }

    // サルたちの「ぷんぷん！すくないよ〜！」吹き出し（cue(2)中）
    if (t >= cue(2) + 0.25 && t < cue(3) + 0.6) {
      const o = win(t, cue(2) + 0.25, cue(3) + 0.6, 0.3);
      out += g(
        bubble(470, 108, 'ぷんぷん！「すくないよ〜！」', { size: 32, tail: 'right', fill: '#fff4f0', color: C.redUi }),
        { x: 1495, y: 475, o, s: Math.max(back(prog(t, cue(2) + 0.25, 0.4)), 0.001) }
      );
    }

    // おじいさんの「じゃあ あさ4こ、ゆうがた3こ にしよう！」吹き出し（cue(3)）
    if (t >= cue(3) + 0.4) {
      out += pop(
        bubble(680, 108, '「じゃあ あさ4こ、ゆうがた3こ にしよう！」', { size: 30, tail: 'left', fill: '#fff', color: C.ink }),
        t, cue(3) + 0.4, 675, 255
      );
    }

    out += `</g>`;
    return out;
  },
});

// ---------- 3. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：あさ4こ・ゆうがた3こ に かえたら？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 158);
    // 問題を読んでいるあいだ（選択肢が出るまで）：あさ4こ・ゆうがた3このお皿と「？」のサル
    const introO = win(t, 0.5, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(acornPlate(0, 0, 4, { label: 'あさ 4こ', badgeCol: C.ochre, badgeText: '#fff', s: 1.3 }), { x: 600, y: 500, o: introO });
      out += g(acornPlate(0, 0, 3, { label: 'ゆうがた 3こ', badgeCol: C.accent, badgeText: '#fff', s: 1.3 }), { x: 960, y: 500, o: introO });
      out += g(monkeySvg(0, 0, t, { s: 1.45, mood: 'normal', seed: 4 }) +
        text(100, -112, '？', { size: 120, w: 900, fill: C.redUi }), { x: 1360, y: 500, o: introO });
    }
    const cur = curLine();
    const cards = [
      ['1', '「かわってないよ！」と', 'ぷんぷん おこった', C.redUi, monkeySvg(0, -30, t, { s: 0.92, mood: 'angry', seed: 0 })],
      ['2', 'ぜんぶ いっきに', 'たべてしまった', C.ochre, monkeySvg(0, -30, t, { s: 0.92, mood: 'stuffed', seed: 1 })],
      ['3', '「ふえたー！」と', 'おおよろこび した', C.accent, monkeySvg(0, -30, t, { s: 0.92, mood: 'cheer', seed: 2 })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 472;
      const inner = card(500, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, l1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 150, l2, { size: 36, w: 900, fill: col });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 4. 積み上げ棒グラフ＆ドングリ図解 ----------
SCENES.push({
  id: 'graph',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ドングリの かずを ならべて くらべてみよう！', { fill: C.accent, size: 36, pad: 32 }), t, 0.15, 960, 148);

    // 棒グラフカード（左〜中央：x 90..1260, y 205..820）
    out += `<rect x="90" y="205" width="1170" height="615" rx="32" fill="#fff" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;

    const baseY = 720, unitH = 56, barW = 206;
    const xL = 425, xR = 895;

    // 1〜7のめもり線（6歳が指で数えられるように）
    for (let n = 1; n <= 7; n++) {
      const yy = baseY - n * unitH;
      out += `<line x1="168" y1="${yy}" x2="1210" y2="${yy}" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 8"/>`;
      out += text(144, yy + 2, String(n), { size: 26, w: 700, fill: C.muted });
    }
    // 地面の基準線
    out += `<line x1="168" y1="${baseY}" x2="1210" y2="${baseY}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;

    // 1つずつドングリが積み上がる棒グラフヘルパー
    const drawStackBar = (cx, nAm, nPm, tStart, durTotal, labelSide) => {
      const step = durTotal / 7.0;
      const totalBuilt = clamp((t - tStart) / durTotal) * 7;
      const amBuilt = Math.min(nAm, totalBuilt);
      const pmBuilt = Math.max(0, Math.min(nPm, totalBuilt - nAm));
      let s = '';
      // あさ（山吹ゴールド）のバー
      if (amBuilt > 0.01) {
        const h = amBuilt * unitH;
        s += `<rect x="${cx - barW / 2}" y="${(baseY - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>`;
      }
      // ゆうがた（松葉グリーン）のバー
      if (pmBuilt > 0.01) {
        const h = pmBuilt * unitH;
        const yBottom = baseY - nAm * unitH;
        s += `<rect x="${cx - barW / 2}" y="${(yBottom - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="14" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>`;
      }
      // 7個のドングリが1個ずつポンポン出現
      for (let k = 0; k < 7; k++) {
        const st = tStart + k * step;
        const p = prog(t, st, 0.32);
        if (p <= 0) continue;
        const ay = baseY - (k + 0.5) * unitH;
        const sc = Math.max(back(p), 0.001) * 0.72;
        s += `<g transform="translate(${cx - 32} ${ay.toFixed(1)}) scale(${sc.toFixed(3)})">${acornSvg(0, 0, { s: 1 })}</g>`;
        s += text(cx + 38, ay + 2, `${k + 1}`, { size: 28, w: 900, fill: k < nAm ? C.ochre : C.accent });
      }
      // 内訳サイドラベル（あさ・ゆうがた）
      const lx = labelSide === 'left' ? cx - barW / 2 - 22 : cx + barW / 2 + 22;
      const anc = labelSide === 'left' ? 'end' : 'start';
      if (amBuilt >= nAm - 0.1) {
        const amMid = baseY - (nAm * unitH) / 2;
        s += g(
          text(lx, amMid - 14, 'あさ', { size: 26, w: 900, fill: C.ochre, anchor: anc }) +
          text(lx, amMid + 18, `${nAm}こ`, { size: 34, w: 900, fill: C.ochre, anchor: anc }),
          { o: prog(t, tStart + (nAm - 0.5) * step, 0.35) }
        );
      }
      if (pmBuilt >= nPm - 0.1) {
        const pmMid = baseY - nAm * unitH - (nPm * unitH) / 2;
        s += g(
          text(lx, pmMid - 14, 'ゆうがた', { size: 26, w: 900, fill: C.accent, anchor: anc }) +
          text(lx, pmMid + 18, `${nPm}こ`, { size: 34, w: 900, fill: C.accent, anchor: anc }),
          { o: prog(t, tStart + 6.3 * step, 0.35) }
        );
      }
      // 下の式ラベル
      s += text(cx, 766, `あさ ${nAm} ＋ ゆうがた ${nPm}`, { size: 30, w: 900, fill: C.ink });
      // 上の合計バッジ（7個そろうとポン！）
      if (t >= tStart + durTotal - 0.15) {
        s += pop(badge('ぜんぶで 7こ', { fill: C.ink, color: '#fff', size: 28, pad: 22 }), t, tStart + durTotal - 0.15, cx, 266);
      }
      return s;
    };

    const dur1 = Math.max(2.4, cueE(1) - cue(1) - 1.2);
    const dur2 = Math.max(2.0, cueE(2) - cue(2) - 0.9);
    out += drawStackBar(xL, 3, 4, cue(1) + 0.45, dur1, 'left');
    out += drawStackBar(xR, 4, 3, cue(2) + 0.35, dur2, 'right');

    // 上端の横一直線の点線（cue(3)でスッと引かれて「おなじ 7こ！」証明！）
    const topY = baseY - 7 * unitH; // 328
    const lineP = eo(prog(t, cue(3) + 0.15, 0.9));
    if (lineP > 0.01) {
      const lx1 = 230, lx2 = lerp(230, 1100, lineP);
      out += `<line x1="${lx1}" y1="${topY}" x2="${lx2.toFixed(1)}" y2="${topY}" stroke="${C.redUi}" stroke-width="9" stroke-dasharray="20 12" stroke-linecap="round"/>`;
      out += pop(badge('おなじ 7こ！', { fill: C.redUi, color: '#fff', size: 34, pad: 24 }), t, cue(3) + 0.55, (xL + xR) / 2, topY);
    }

    // 右上：あさが1こふえて大喜びのサルミニカード
    const monkeyCard = card(520, 260, { fill: '#fffdf5', stroke: C.goldSoft, sw: 6 }) +
      monkeySvg(-120, 12, t, { s: 1.05, mood: 'cheer', seed: 3 }) +
      text(95, -56, 'あさが 3→4 に', { size: 30, w: 900, fill: C.ochre }) +
      text(95, -8, 'ふえたー！', { size: 42, w: 900, fill: C.redUi }) +
      text(95, 52, 'と おおよろこび！', { size: 30, w: 700, fill: C.ink });
    out += pop(monkeyCard, t, cue(3) + 1.0, 1585, 340);

    // 右下：うさぎのみみ登場＆ツッコミ！
    out += kidShow('S', t, 1745, 835, { s: 0.54, start: cue(3) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 1470, 645, 1695, 660, 35);
    return out;
  },
});

// ---------- 5. 漢字分解＆はかせのまめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（ちゅうごくの むかしの ほん）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 148);

    // ルビと漢字がゆったり離れて見えるヘルパー
    const rubyWide = (x, y, base, ruby, { size = 46, rubySize = 22, fill = C.ink, rubyFill = C.muted } = {}) =>
      text(x, y, base, { size, w: 900, fill, ls: 0.04 }) +
      text(x, y - size * 0.90, ruby, { size: rubySize, w: 700, fill: rubyFill, ls: 0.08 });

    // 左：漢字分解＋いみのカード
    const kanjiCard = card(840, 565, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('かんじを わけて みてみよう！', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -222 }) +
      // 朝三ボックス
      g(
        `<rect x="-175" y="-122" width="350" height="244" rx="24" fill="#fff" stroke="${C.gold}" stroke-width="5"/>` +
        rubyText(0, -10, '朝三', 'ちょうさん', { size: 78, rubySize: 26, fill: C.ochre }) +
        g(badge('あさ に 3こ', { fill: C.goldSoft, color: C.ink, size: 28, pad: 20 }), { x: 0, y: 76 }),
        { x: -202, y: -40, o: prog(t, cue(2), 0.4) }
      ) +
      g(text(0, -40, '＋', { size: 52, w: 900, fill: C.muted }), { o: prog(t, cue(2) + 0.4, 0.3) }) +
      // 暮四ボックス
      g(
        `<rect x="-175" y="-122" width="350" height="244" rx="24" fill="#fff" stroke="${C.accent}" stroke-width="5"/>` +
        rubyText(0, -10, '暮四', 'ぼし', { size: 78, rubySize: 26, fill: C.accent }) +
        g(badge('くれ＝ゆうがた 4こ', { fill: C.accentSoft, color: C.ink, size: 24, pad: 16 }), { x: 0, y: 76 }),
        { x: 202, y: -40, o: prog(t, cue(2) + 0.9, 0.4) }
      ) +
      // 漢字を分ける前：4文字まるごと「どんな いみ かな？」
      g(
        rubyText(0, -50, '朝三暮四', 'ちょうさんぼし', { size: 112, rubySize: 34, fill: C.ink }) +
        text(0, 90, 'どんな いみ かな？', { size: 40, w: 900, fill: C.muted }),
        { o: win(t, cue(0) + 0.3, cue(2) - 0.05, 0.3) }
      ) +
      // 下：いみまとめ
      g(
        text(0, 152, 'めのまえの ちいさな ちがいに きを とられて、', { size: 29, w: 900, fill: C.ink }) +
        text(0, 208, 'ぜんぶが おなじだと きづかない こと', { size: 34, w: 900, fill: C.redUi }),
        { o: prog(t, cue(4) - 0.1, 0.45) }
      );
    out += pop(kanjiCard, t, cue(0), 530, 502);

    // 右上：親も「へえ！」まめちしきカード（古典『列子』『荘子』と狙公）
    const parentCard = card(770, 390, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」まめちしき', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -144 }) +
      rubyWide(-130, -28, '『列子』', 'れっし', { size: 46, rubySize: 22, fill: C.ink }) +
      text(0, -28, '・', { size: 40, w: 700, fill: C.muted }) +
      rubyWide(130, -28, '『荘子』', 'そうじ', { size: 46, rubySize: 22, fill: C.ink }) +
      g(
        rubyWide(-215, 70, '狙公', 'そこう', { size: 36, rubySize: 19, fill: C.ochre }) +
        text(55, 70, 'という サルかいの おじいさんが', { size: 28, w: 700, fill: C.ink }) +
        text(0, 134, 'トチの み（ドングリの なかま）を わける おはなし', { size: 27, w: 700, fill: C.muted }),
        { o: prog(t, cue(1) - 0.1, 0.45) }
      );
    out += pop(parentCard, t, cue(0) + 0.15, 1415, 408);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1730, 840, { s: 0.60, start: cue(2) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1315, 725, 1665, 722, 38);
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
        `<circle cx="-575" cy="0" r="52" fill="${C.accent}"/>` +
        text(-575, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        monkeySvg(-420, 10, t, { s: 0.70, mood: 'cheer', seed: 5 }) +
        text(-315, 2, '「ふえたー！」と おおよろこび した', { size: 52, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.65, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 385, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['3＋4も 4＋3も 7こ', C.blueUi],
        ['いいかたが ちがうだけ', C.accent],
        ['ぜんぶで いくつ？とかぞえよう', C.gold],
      ], t, 960, 620, { size: 35, gap: 28, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 160);
      // チャレンジカード1：おやつを「3こ と 4こ」に分けてみよう
      b += pop(card(690, 345, { stroke: C.goldSoft, sw: 6 }) +
        snackPlatePair(3, 4, { swapped: false }) +
        text(0, 62, '① おやつを「3こ と 4こ」に わけてみよう', { size: 30, w: 900, fill: C.ink }) +
        text(0, 118, 'あわせて いくつかな？ 7こだよ！', { size: 27, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 565, 428);
      // チャレンジカード2：「4こ と 3こ」にかえても同じか数えよう
      b += pop(card(690, 345, { stroke: C.accentSoft, sw: 6 }) +
        snackPlatePair(4, 3, { swapped: true }) +
        text(0, 62, '② 「4こ と 3こ」に かえても おなじか かぞえよう', { size: 26, w: 900, fill: C.ink }) +
        text(0, 118, 'ぜんぶで いくつ？ とかぞえるのが コツ！', { size: 27, w: 700, fill: C.muted }),
        t, cue(2) + 0.6, 1335, 428);
      // しばいぬのまめが登場！
      b += kidShow('B', t, 1715, 835, { s: 0.55, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1355, 705, 1660, 685, 38);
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
    out += g(badge('ちょうさんぼし', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
