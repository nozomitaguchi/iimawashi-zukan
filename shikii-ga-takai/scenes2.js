// みぢかなことば図鑑 第22話：「敷居が高い」って、段差が高いことじゃないの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第22話 専用のSVGパーツ ----------

// 小さな女の子キャラクター（しきいの高さ実験・クイズ・アイコン用）
// mood: 'happy' | 'shy' | 'sorry'
function girlSvg(x, y, t, { mood = 'happy', s = 1, dir = 1, holdBook = false, tornBook = false, hop = 0 } = {}) {
  const bob = Math.sin(t * 3.2) * 2.5 - hop;
  const hair = '#4a3529', skin = '#fde0c8', dress = '#e67e66', collar = '#fffaf0', ribbon = '#e5a42a';
  let face = '';
  if (mood === 'happy') {
    face = `<path d="M -17 -3 Q -11 -11 -5 -3 M 5 -3 Q 11 -11 17 -3" fill="none" stroke="${hair}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M -8 9 Q 0 18 8 9" fill="none" stroke="${hair}" stroke-width="3.6" stroke-linecap="round"/>`;
  } else if (mood === 'shy') {
    face = `<line x1="-20" y1="-12" x2="-7" y2="-8" stroke="${hair}" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="-12" x2="7" y2="-8" stroke="${hair}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-11" cy="-2" r="3.8" fill="${hair}"/><circle cx="11" cy="-2" r="3.8" fill="${hair}"/>
      <path d="M -7 12 Q 0 7 7 12" fill="none" stroke="${hair}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 32 -22 Q 39 -11 32 -6 Q 25 -11 32 -22 Z" fill="#6cc0e5"/>`;
  } else {
    // sorry (brave sincere)
    face = `<circle cx="-11" cy="-3" r="4.2" fill="${hair}"/><circle cx="11" cy="-3" r="4.2" fill="${hair}"/>
      <circle cx="-9.5" cy="-4.5" r="1.4" fill="#fff"/><circle cx="12.5" cy="-4.5" r="1.4" fill="#fff"/>
      <ellipse cx="0" cy="11" rx="6" ry="5" fill="#d95d39"/>`;
  }
  const book = holdBook ? `<g transform="translate(34 -46) rotate(${mood === 'sorry' ? -8 : 10})">
    <rect x="-22" y="-26" width="44" height="52" rx="6" fill="#4f9dc7" stroke="${hair}" stroke-width="3.5"/>
    <rect x="-15" y="-18" width="28" height="18" rx="3" fill="#fffaf0"/>
    <circle cx="-4" cy="-9" r="5" fill="${C.gold}"/>
    ${tornBook ? `<path d="M 8 -26 L 14 -14 L 4 -6 L 16 2 L 22 -4 L 22 -26 Z" fill="#fffaf0"/>
      <path d="M 8 -26 L 14 -14 L 4 -6 L 16 2 L 22 -4" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linejoin="round"/>` : ''}
  </g>` : '';
  return `<g transform="translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${dir * s} ${s})">
    <!-- 足 -->
    <rect x="-15" y="-26" width="11" height="24" rx="5" fill="${skin}" stroke="${hair}" stroke-width="3"/>
    <rect x="4" y="-26" width="11" height="24" rx="5" fill="${skin}" stroke="${hair}" stroke-width="3"/>
    <ellipse cx="-10" cy="-2" rx="11" ry="6" fill="#d95d39" stroke="${hair}" stroke-width="2.5"/>
    <ellipse cx="10" cy="-2" rx="11" ry="6" fill="#d95d39" stroke="${hair}" stroke-width="2.5"/>
    <!-- わんぴーす -->
    <path d="M -18 -76 L 18 -76 L 30 -24 Q 0 -16 -30 -24 Z" fill="${dress}" stroke="${hair}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -14 -76 Q 0 -64 14 -76 Z" fill="${collar}" stroke="${hair}" stroke-width="2.5"/>
    <!-- うで -->
    <path d="M -18 -68 Q -30 -52 -24 -38" fill="none" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 18 -68 Q 30 -58 32 -48" fill="none" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
    <!-- あたま -->
    <g transform="translate(0 -106)">
      <circle cx="-32" cy="-6" r="14" fill="${hair}"/>
      <circle cx="32" cy="-6" r="14" fill="${hair}"/>
      <circle cx="-24" cy="-16" r="6" fill="${ribbon}"/>
      <circle cx="24" cy="-16" r="6" fill="${ribbon}"/>
      <circle cx="0" cy="0" r="30" fill="${skin}" stroke="${hair}" stroke-width="3.5"/>
      <path d="M -30 -6 Q -26 -34 0 -34 Q 26 -34 30 -6 Q 16 -18 0 -14 Q -16 -18 -30 -6 Z" fill="${hair}"/>
      <ellipse cx="-17" cy="7" rx="6" ry="3.8" fill="#f49a90" opacity="0.7"/>
      <ellipse cx="17" cy="7" rx="6" ry="3.8" fill="#f49a90" opacity="0.7"/>
      ${face}
    </g>
    ${book}
  </g>`;
}

// おともだち（おうちの中で迎えてくれる子）
function friendSvg(x, y, t, { s = 1, happy = true } = {}) {
  const bob = Math.sin(t * 2.8 + 1) * 2.2;
  const hair = '#523b2c', skin = '#fde0c8', shirt = '#2e8b6e';
  const wave = happy ? Math.sin(t * 8) * 14 : 0;
  return `<g transform="translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${s})">
    <rect x="-14" y="-26" width="11" height="24" rx="5" fill="${skin}" stroke="${hair}" stroke-width="3"/>
    <rect x="4" y="-26" width="11" height="24" rx="5" fill="${skin}" stroke="${hair}" stroke-width="3"/>
    <rect x="-22" y="-76" width="44" height="52" rx="14" fill="${shirt}" stroke="${hair}" stroke-width="3.5"/>
    <g transform="translate(-22 -64) rotate(${(-45 + wave).toFixed(1)})">
      <line x1="0" y1="0" x2="-22" y2="-16" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
    </g>
    <g transform="translate(0 -106)">
      <circle cx="0" cy="0" r="29" fill="${skin}" stroke="${hair}" stroke-width="3.5"/>
      <path d="M -30 -4 Q -28 -34 0 -34 Q 28 -34 30 -4 Q 14 -16 0 -15 Q -14 -16 -30 -4 Z" fill="${hair}"/>
      <ellipse cx="-16" cy="7" rx="6" ry="3.6" fill="#f49a90" opacity="0.65"/>
      <ellipse cx="16" cy="7" rx="6" ry="3.6" fill="#f49a90" opacity="0.65"/>
      ${happy
        ? `<path d="M -16 -3 Q -10 -10 -4 -3 M 4 -3 Q 10 -10 16 -3" fill="none" stroke="${hair}" stroke-width="3.6" stroke-linecap="round"/>
           <path d="M -8 9 Q 0 17 8 9" fill="none" stroke="${hair}" stroke-width="3.5" stroke-linecap="round"/>`
        : `<circle cx="-10" cy="-2" r="3.6" fill="${hair}"/><circle cx="10" cy="-2" r="3.6" fill="${hair}"/>
           <path d="M -6 10 Q 0 14 6 10" fill="none" stroke="${hair}" stroke-width="3.2" stroke-linecap="round"/>`
      }
    </g>
  </g>`;
}

// 和風の木の敷居（ドア枠＋みぞ付き横木）ミニアイコン（hook・answer用）
function iconThresholdDoor(cx, cy, t, { s = 1, glow = true } = {}) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 4);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 障子・ふすま枠 -->
    <rect x="-78" y="-76" width="156" height="134" rx="10" fill="#f7eedb" stroke="#8a5a2b" stroke-width="7"/>
    <rect x="-66" y="-66" width="54" height="114" fill="#fffdf8" stroke="#b07c48" stroke-width="3.5"/>
    <line x1="-66" y1="-28" x2="-12" y2="-28" stroke="#d5be9c" stroke-width="2.5"/>
    <line x1="-66" y1="10" x2="-12" y2="10" stroke="#d5be9c" stroke-width="2.5"/>
    <line x1="-39" y1="-66" x2="-39" y2="48" stroke="#d5be9c" stroke-width="2.5"/>
    <!-- 開いたすきま（あたたかい部屋の中） -->
    <rect x="-10" y="-66" width="76" height="114" fill="#e6f0db"/>
    <rect x="-10" y="24" width="76" height="24" fill="#cdd9a9"/>
    <!-- きらっと光る敷居（木のレール） -->
    ${glow ? `<rect x="-92" y="42" width="184" height="32" rx="14" fill="${C.gold}" opacity="${(0.35 * pulse).toFixed(2)}" filter="url(#soft)"/>` : ''}
    <rect x="-86" y="48" width="172" height="22" rx="5" fill="#c98944" stroke="#6e441c" stroke-width="4"/>
    <line x1="-76" y1="56" x2="76" y2="56" stroke="#7d4f22" stroke-width="3.5"/>
    <line x1="-76" y1="63" x2="76" y2="63" stroke="#7d4f22" stroke-width="3"/>
  </g>`;
}

// クイズ1番アイコン：すごく高い段差をのぼろうとする小さな子
function iconGiantStep(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-118" y="48" width="236" height="14" rx="6" fill="#d9cdb8"/>
    <!-- 巨大な木の段差 -->
    <rect x="-8" y="-44" width="116" height="94" rx="8" fill="#c88946" stroke="#6e441c" stroke-width="4.5"/>
    <line x1="2" y1="-34" x2="98" y2="-34" stroke="#7d4f22" stroke-width="4"/>
    <line x1="2" y1="-24" x2="98" y2="-24" stroke="#7d4f22" stroke-width="3"/>
    <!-- 上向き高さ矢印 -->
    <path d="M -28 42 L -28 -38 M -38 -24 L -28 -40 L -18 -24" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 小さな子が見上げている -->
    <g transform="translate(-74 ${(48 + bob).toFixed(1)}) scale(0.56)">
      <circle cx="0" cy="-78" r="24" fill="#fde0c8" stroke="#4a3529" stroke-width="5"/>
      <path d="M -24 -84 Q 0 -110 24 -84 Z" fill="#4a3529"/>
      <path d="M -18 -54 L 18 -54 L 24 -12 L -24 -12 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="5"/>
      <line x1="16" y1="-44" x2="46" y2="-74" stroke="#fde0c8" stroke-width="11" stroke-linecap="round"/>
    </g>
    <!-- びっくりマーク -->
    <text x="50" y="18" font-size="30" font-weight="900" fill="#fffaf0" text-anchor="middle">たかっ！</text>
  </g>`;
}

// クイズ2番アイコン：やぶれた絵本を持って玄関の前でもじもじする子
function iconShyBook(cx, cy, t, s = 1) {
  const sway = Math.sin(t * 3.6) * 2.5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-120" y="48" width="240" height="14" rx="6" fill="#d9cdb8"/>
    <!-- 右：おともだちの家のドア＆敷居 -->
    <rect x="26" y="-58" width="84" height="106" rx="8" fill="#f7eedb" stroke="#8a5a2b" stroke-width="4.5"/>
    <rect x="36" y="-48" width="64" height="84" fill="#fffdf8" stroke="#b07c48" stroke-width="3"/>
    <line x1="36" y1="-20" x2="100" y2="-20" stroke="#d5be9c" stroke-width="2.5"/>
    <line x1="36" y1="8" x2="100" y2="8" stroke="#d5be9c" stroke-width="2.5"/>
    <line x1="68" y1="-48" x2="68" y2="36" stroke="#d5be9c" stroke-width="2.5"/>
    <rect x="20" y="36" width="96" height="14" rx="4" fill="#c98944" stroke="#6e441c" stroke-width="3.5"/>
    <!-- 左：もじもじする子＋やぶれた絵本 -->
    <g transform="translate(${(-48 + sway).toFixed(1)} 50) scale(0.76)">
      ${girlSvg(0, 0, t, { mood: 'shy', holdBook: true, tornBook: true })}
    </g>
    <!-- きまずいもやもや -->
    <path d="M -98 -38 Q -108 -52 -92 -56 Q -84 -68 -70 -56" fill="none" stroke="${C.muted}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// クイズ3番アイコン：キラキラ高級レストランの入口
function iconFancyRest(cx, cy, t, s = 1) {
  const twk = 0.65 + 0.35 * Math.sin(t * 5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- レッドカーペット -->
    <path d="M -42 62 L -24 38 L 24 38 L 42 62 Z" fill="${C.redUi}"/>
    <!-- 立派な建物の門 -->
    <rect x="-86" y="-44" width="172" height="84" rx="8" fill="#fffdf5" stroke="${C.gold}" stroke-width="5"/>
    <path d="M -96 -42 L 0 -74 L 96 -42 Z" fill="${C.gold}" stroke="#9a6b15" stroke-width="4" stroke-linejoin="round"/>
    <!-- 金の柱 -->
    <rect x="-74" y="-36" width="18" height="74" rx="4" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3"/>
    <rect x="56" y="-36" width="18" height="74" rx="4" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3"/>
    <!-- 扉 -->
    <rect x="-32" y="-22" width="64" height="60" rx="6" fill="#4f3b31"/>
    <line x1="0" y1="-22" x2="0" y2="38" stroke="${C.gold}" stroke-width="3"/>
    <circle cx="-8" cy="10" r="4" fill="${C.gold}"/><circle cx="8" cy="10" r="4" fill="${C.gold}"/>
    <!-- キラキラ星 -->
    <g opacity="${twk.toFixed(2)}" fill="${C.gold}">
      <path d="M -96 -62 L -92 -50 L -80 -46 L -92 -42 L -96 -30 L -100 -42 L -112 -46 L -100 -50 Z"/>
      <path d="M 96 -58 L 99 -48 L 109 -45 L 99 -42 L 96 -32 L 93 -42 L 83 -45 L 93 -48 Z"/>
      <circle cx="0" cy="-56" r="6" fill="#fffaf0"/>
    </g>
  </g>`;
}

// 吹き出しピル（ステージ内ミニセリフ用）
function stagePill(x, y, label, { fill = '#fff', color = C.ink, border = C.line, size = 28 } = {}) {
  const w = tw(label, size, 900, 0.04) + 40;
  return `<g transform="translate(${x} ${y})" filter="url(#shadow)">
    <rect x="${-w / 2}" y="-26" width="${w}" height="52" rx="26" fill="${fill}" stroke="${border}" stroke-width="4"/>
    ${ctext(0, 2, label, { size, w: 900, fill: color })}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const mainCard = card(1340, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: 0, y: -130 }) +
      rubyText(-145, 16, '「敷居が高い」', 'しきいがたかい', { size: 92, rubySize: 32, fill: C.accent }) +
      iconThresholdDoor(445, -2, t, { s: 1.05, glow: true }) +
      g(badge('しきい', { fill: C.ochre, size: 22, pad: 14 }), { x: 445, y: 78 }) +
      text(0, 128, 'だんさが たかい こと じゃないって ほんとう？', { size: 40, w: 900, fill: C.redUi });
    out += pop(mainCard, t, cue(0), 960, 358);

    // しばいぬのまめが登場して質問！（B）
    out += kidShow('B', t, 370, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 715, 675, 425, 675, 42);
    out += pop(g(bubble(124, 104, '？', { size: 68, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1645, 225);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「しきいが たかい」の ほんとうの いみは？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 148);
    const cur = curLine();
    const cards = [
      ['1', 'げんかんの だんさが', 'たかくて のぼれない', 'ほんとうの だんさ？', iconGiantStep(0, -48, t, 1.0)],
      ['2', 'きまずくて あいての', 'おうちへ いきにくい', 'おわびしたい ことが ある…', iconShyBook(0, -48, t, 1.0)],
      ['3', 'キラキラの おたかい', 'レストランで はいりにくい', 'こうきゅうな おみせ？', iconFancyRest(0, -48, t, 1.0)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 468;
      const inner = card(540, 442, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-208" cy="-162" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-208, -160, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 84, l1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 132, l2, { size: 34, w: 900, fill: C.ink }) +
        text(0, 182, sub, { size: 25, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 755, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 798, 'どれかな？ おうちの ひととも かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. しきいの たかさ じっけん！ ----------
SCENES.push({
  id: 'sim_threshold',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // 実験の進行フェーズ（すべて cue(k) に連動）
    const pHop = prog(t, cue(2) + 0.4, 2.2);            // Phase 1: ふだんぴょんと入る
    const pGrow = eio(prog(t, cue(3) + 0.65, 2.2));     // Phase 2: 敷居がぐーんと伸びる
    const pShrink = eio(prog(t, cue(5) + 1.05, 1.8));   // Phase 3: ごめんねで低く戻る
    const pAfter = prog(t, cue(5) + 2.4, 1.6);          // Phase 3b: また仲良く入る
    const wallFactor = clamp(pGrow - pShrink);          // 0 (2cm) .. 1 (巨大カベ)
    const wallH = lerp(26, 390, wallFactor);
    const floorY = 695;
    const isPhase2 = t >= cue(3) && pShrink < 0.7;
    const isPhase3 = t >= cue(5);

    // 左ステージ（x: 75..1095, y: 150..820）
    const bgCol = mix('#faf4e6', '#e6e3ee', wallFactor * 0.85);
    let stg = `<rect x="75" y="150" width="1020" height="670" rx="32" fill="${bgCol}" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    stg += `<clipPath id="simclip"><rect x="79" y="154" width="1012" height="662" rx="28"/></clipPath><g clip-path="url(#simclip)">`;

    // 左側（げんかん側）・右側（おともだちの和室）
    stg += `<rect x="79" y="154" width="490" height="541" fill="${mix('#f5efe0', '#e3e0eb', wallFactor * 0.85)}"/>`;
    stg += `<rect x="569" y="154" width="522" height="541" fill="${mix('#fdf9ef', '#ebe9f2', wallFactor * 0.55)}"/>`;
    // 和室の障子窓
    stg += `<rect x="835" y="232" width="190" height="196" rx="6" fill="#fffdf8" stroke="#b07c48" stroke-width="6"/>`;
    stg += `<line x1="835" y1="297" x2="1025" y2="297" stroke="#d5be9c" stroke-width="3"/>`;
    stg += `<line x1="835" y1="362" x2="1025" y2="362" stroke="#d5be9c" stroke-width="3"/>`;
    stg += `<line x1="930" y1="232" x2="930" y2="428" stroke="#d5be9c" stroke-width="3"/>`;
    // 部屋の看板
    stg += g(badge('おともだちの おうち', { fill: C.accentSoft, color: C.accent, size: 24, pad: 18 }), { x: 890, y: 196 });
    // 床：左（玄関・廊下）＆右（たたみ）
    stg += `<rect x="79" y="${floorY}" width="490" height="122" fill="#e5d5bc"/>`;
    stg += `<rect x="569" y="${floorY}" width="522" height="122" fill="#d3dfa8"/>`;
    stg += `<rect x="569" y="${floorY}" width="522" height="14" fill="#5e8d62"/>`;
    // 玄関の柱（上枠・かもい）
    stg += `<rect x="548" y="154" width="104" height="38" fill="#8a5a2b"/>`;
    stg += `<rect x="556" y="192" width="14" height="${floorY - 192}" fill="#b07c48" opacity="0.35"/>`;

    // おともだち（右側でおむかえ）
    const friendHappy = !isPhase2 || t >= cue(5) + 0.55;
    stg += friendSvg(915, floorY, t, { s: 1.22, happy: friendHappy });
    if (t >= cue(5) + 0.55) {
      stg += pop(stagePill(915, 490, 'いいよ！', { fill: '#edf7f3', color: C.accent, border: C.accent, size: 28 }), t, cue(5) + 0.55, 0, 0);
    }

    // 主人公の女の子（フェーズごとに動きと表情が変わる！）
    let gx = 325, gy = floorY, gHop = 0, gMood = 'happy', gBook = false, gTorn = false;
    if (t < cue(3)) {
      // Phase 1: ぴょんと軽やかに2cmの敷居を越える
      const h = eio(pHop);
      gx = lerp(310, 740, h);
      gHop = Math.sin(h * Math.PI) * 78;
      gMood = 'happy';
    } else if (!isPhase3) {
      // Phase 2: やぶれた絵本を持って外で立ち止まる
      gx = 315;
      gMood = 'shy';
      gBook = true;
      gTorn = true;
    } else {
      // Phase 3: 「ごめんね！」→ カベが低くなったら笑顔で入る
      const enterP = eio(pAfter);
      gx = lerp(345, 735, enterP);
      gHop = Math.sin(enterP * Math.PI) * 54;
      gMood = pShrink < 0.7 ? 'sorry' : 'happy';
      gBook = true;
      gTorn = true;
    }
    stg += girlSvg(gx, gy, t, { mood: gMood, s: 1.22, holdBook: gBook, tornBook: gTorn, hop: gHop });

    // 敷居（木のレール）— wallH が 26 → 390 → 26 と伸び縮みする！
    const sillX = 556, sillW = 88, sillTop = floorY - wallH;
    const sillFill = mix('#c98944', '#b8683a', wallFactor * 0.4);
    stg += `<g filter="url(#shadow)">
      <rect x="${sillX}" y="${sillTop.toFixed(1)}" width="${sillW}" height="${(wallH + 14).toFixed(1)}" rx="8" fill="${sillFill}" stroke="#6e441c" stroke-width="5"/>
      <!-- 木目ライン -->
      <line x1="${sillX + 20}" y1="${(sillTop + 14).toFixed(1)}" x2="${sillX + 20}" y2="${floorY + 6}" stroke="#8a5526" stroke-width="4" opacity="0.45"/>
      <line x1="${sillX + 66}" y1="${(sillTop + 14).toFixed(1)}" x2="${sillX + 66}" y2="${floorY + 6}" stroke="#8a5526" stroke-width="4" opacity="0.45"/>
      <!-- 上面の2本のレールみぞ -->
      <rect x="${sillX + 6}" y="${(sillTop + 4).toFixed(1)}" width="${sillW - 12}" height="10" rx="3" fill="#7d4f22"/>
    </g>`;

    // 下の敷居ラベル（余裕のある幅で常に表示）
    stg += `<rect x="460" y="728" width="280" height="52" rx="26" fill="#fffaf0" stroke="${C.ochre}" stroke-width="3.5"/>`;
    stg += text(600, 755, '木のレール「しきい」', { size: 22, w: 900, fill: C.ochre });

    // 高さインジケーター（伸びている間は両向き矢印）
    if (wallFactor > 0.15) {
      const ay1 = sillTop + 14, ay2 = floorY - 10;
      stg += `<g opacity="${clamp(wallFactor * 1.4).toFixed(2)}">
        <line x1="678" y1="${ay1.toFixed(1)}" x2="678" y2="${ay2.toFixed(1)}" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
        <path d="M 664 ${(ay1 + 16).toFixed(1)} L 678 ${ay1.toFixed(1)} L 692 ${(ay1 + 16).toFixed(1)}" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 664 ${(ay2 - 16).toFixed(1)} L 678 ${ay2.toFixed(1)} L 692 ${(ay2 - 16).toFixed(1)}" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${t < cue(5) + 0.45 ? `<rect x="696" y="${((ay1 + ay2) / 2 - 28).toFixed(1)}" width="150" height="56" rx="16" fill="${C.redUi}"/>
        ${text(771, (ay1 + ay2) / 2 + 2, 'たか〜い！', { size: 26, w: 900, fill: '#fff' })}` : ''}
      </g>`;
    } else if (t >= cue(1) && t < cue(2) + 0.35) {
      stg += pop(badge('たかさ 2cm！', { fill: C.accent, size: 24, pad: 18 }), t, cue(1) + 0.3, 600, 622, { end: cue(2) + 0.35 });
    }

    // フェーズごとのステージ内吹き出し・バナー
    if (t >= cue(2) + 0.2 && t < cue(3)) {
      stg += pop(stagePill(305, 226, 'ふだんは こんなくらい！', { fill: '#fff', color: C.accent, border: C.accent, size: 26 }), t, cue(2), 0, 0);
      if (pHop > 0.2) {
        stg += pop(stagePill(Math.min(735, gx), gy - gHop - 205, 'こんにちは〜！', { fill: '#fffdf5', color: C.ink, border: C.gold, size: 26 }), t, cue(2) + 0.65, 0, 0);
      }
    }
    if (t >= cue(3) && t < cue(5)) {
      stg += pop(stagePill(318, 226, 'こころの なかで ぐーんと たかい！', { fill: '#fdf0ec', color: C.redUi, border: C.redUi, size: 22 }), t, cue(3) + 0.7, 0, 0);
      if (t >= cue(4) - 0.1) {
        stg += pop(stagePill(315, 480, 'いきにくいなあ…', { fill: '#fff', color: C.muted, border: C.line, size: 26 }), t, cue(4), 0, 0);
      }
    }
    if (isPhase3) {
      if (pShrink < 0.85) {
        stg += pop(stagePill(345, 480, 'ごめんね！', { fill: '#fff7e6', color: C.redUi, border: C.gold, size: 30 }), t, cue(5) + 0.2, 0, 0);
      }
      if (pShrink > 0.35) {
        stg += pop(stagePill(318, 226, 'ごめんね で すぐ ひくく なるよ！', { fill: '#edf7f3', color: C.accent, border: C.accent, size: 23 }), t, cue(5) + 1.4, 0, 0);
        // きらきらパーティクル
        const sp = prog(t, cue(5) + 1.6, 1.4);
        if (sp > 0 && sp < 1) {
          [[520, 620], [600, 580], [680, 625], [560, 540], [650, 550]].forEach(([sx, sy], k) => {
            const sc = Math.sin(sp * Math.PI) * 1.1;
            stg += `<g transform="translate(${sx} ${(sy - sp * 40).toFixed(1)}) scale(${sc.toFixed(2)})" fill="${k % 2 ? C.gold : C.accent}">
              <path d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z"/>
            </g>`;
          });
        }
      }
    }
    stg += `</g>`;
    out += stg;

    // 右パネル（cx: 1500, w: 690）
    out += pop(badge('しきいの たかさ じっけん！', { fill: C.gold, color: C.ink, size: 34, pad: 28 }), t, 0.2, 1500, 190);

    // 状態＋高さメーターカード
    const tagTxt = isPhase3 ? '③ ゆうきを だして ごめんね！'
      : isPhase2 ? '② ごめんね を いえない とき'
      : '① ふだんの なかよしな ひ';
    const tagCol = isPhase3 ? C.accent : isPhase2 ? C.redUi : C.accent;
    const msg1 = isPhase3 ? 'カベが すーっと ひくく なった！'
      : isPhase2 ? 'こころの なかで カベみたいに！'
      : 'たかさ 2cm！ ぴょんと はいれる';
    const feelVal = lerp(0.14, 0.96, wallFactor);
    const feelCol = wallFactor > 0.35 ? C.redUi : C.accent;
    const feelNote = wallFactor > 0.5 ? 'すごく たかい！' : 'とっても ひくい';

    const statusCard = card(690, 325, { stroke: isPhase2 ? C.redSoft : C.accentSoft, sw: 6 }) +
      g(badge(tagTxt, { fill: tagCol, size: 26, pad: 22 }), { x: 0, y: -116 }) +
      text(0, -48, msg1, { size: 34, w: 900, fill: C.ink }) +
      // 2本ゲージ：ほんとうの高さ（不変） vs きもちの高さ（変化）
      gaugeCompare(-295, 10, 590, [
        { label: 'ほんとうの たかさ', value: 0.14, color: C.ochre, note: 'ずっと 2cm' },
        { label: 'きもちの たかさ', value: feelVal, color: feelCol, note: feelNote },
      ], 1, { rowH: 78, barH: 20 });
    out += pop(statusCard, t, cue(0) + 0.2, 1500, 412);

    // うさぎのみみ登場！（S）
    out += kidShow('S', t, 1745, 835, { s: 0.52, start: cue(6) - 0.4, n: 0, bubble: false });
    out += talkBubble('S', 1385, 675, 1690, 675, 34);
    return out;
  },
});

// ---------- 4. ふくろうのはかせのコーナー（ことばの ひみつ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（おとなも「へえ！」の まめちしき）', { fill: C.ochre, size: 34, pad: 30 }), t, 0.2, 960, 148);

    // 左カード：敷居（しきい）って なに？
    const doorDiagram = `<g transform="translate(0 -18)">
      <!-- ふすま＆障子がレールの上をすべる断面図解 -->
      <rect x="-250" y="-74" width="210" height="122" rx="6" fill="#fffdf8" stroke="#8a5a2b" stroke-width="5"/>
      <line x1="-250" y1="-34" x2="-40" y2="-34" stroke="#d5be9c" stroke-width="3"/>
      <line x1="-250" y1="6" x2="-40" y2="6" stroke="#d5be9c" stroke-width="3"/>
      <line x1="-180" y1="-74" x2="-180" y2="48" stroke="#d5be9c" stroke-width="3"/>
      <line x1="-110" y1="-74" x2="-110" y2="48" stroke="#d5be9c" stroke-width="3"/>
      ${text(-145, -14, 'しょうじ', { size: 24, w: 900, fill: C.ochre })}
      <rect x="-18" y="-74" width="220" height="122" rx="6" fill="#f3e9d2" stroke="#8a5a2b" stroke-width="5"/>
      <circle cx="14" cy="-12" r="10" fill="#8a5a2b"/>
      ${text(102, -14, 'ふすま', { size: 24, w: 900, fill: C.ochre })}
      <!-- 下の木のレール（敷居）をくっきり強調 -->
      <rect x="-290" y="48" width="580" height="32" rx="7" fill="#c98944" stroke="#6e441c" stroke-width="5"/>
      <rect x="-272" y="54" width="544" height="8" rx="3" fill="#6e441c"/>
      <rect x="-272" y="66" width="544" height="7" rx="3" fill="#7d4f22"/>
      <!-- 矢印で溝を指す -->
      <path d="M 248 112 L 248 84 M 238 96 L 248 82 L 258 96" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      ${text(222, 108, '木の みぞ（レール）', { size: 24, w: 900, fill: C.redUi, anchor: 'end' })}
    </g>`;

    const leftCard = card(830, 520, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('敷居（しきい）って なに？', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -206 }) +
      doorDiagram +
      text(0, 146, 'ふすまや しょうじの したに ある', { size: 32, w: 900, fill: C.ink }) +
      text(0, 198, '木の みぞ（レール）の こと！', { size: 36, w: 900, fill: C.accent });
    out += pop(leftCard, t, cue(1) - 0.1, 515, 480);

    // 右カード：「こうきゅうで はいりにくい」は べつの いみ！
    const showTrue = prog(t, cue(4) - 0.1, 0.45);
    const rightCard = card(810, 430, { stroke: C.redSoft, sw: 6 }) +
      g(badge('「こうきゅうで はいりにくい」は べつの いみ！', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -162 }) +
      // よくある誤解ボックス
      `<rect x="-360" y="-108" width="720" height="66" rx="18" fill="#fdf0ec" stroke="${C.redSoft}" stroke-width="3"/>` +
      text(0, -73, '✕ おたかい レストランで はいりにくい', { size: 30, w: 900, fill: C.redUi }) +
      // 本来の意味ボックス
      `<g opacity="${clamp(0.25 + showTrue * 0.75).toFixed(2)}">
        <rect x="-360" y="-22" width="720" height="162" rx="22" fill="#edf7f3" stroke="${C.accent}" stroke-width="5"/>
        ${text(0, 12, '◎ ほんらいの いみ', { size: 26, w: 900, fill: C.accent })}
        ${text(0, 58, 'めいわくや やくそくやぶり（ふぎり）で', { size: 30, w: 900, fill: C.ink })}
        ${text(0, 104, 'きまずくて いきにくい こと！', { size: 34, w: 900, fill: C.accent })}
      </g>` +
      text(0, 174, 'おとなでも びっくりする 人が とても おおいんだよ！', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(3) - 0.15, 1395, 435);

    // ふくろうのはかせ登場！（K）
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(0) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1295, 750, 1675, 735, 34);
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
      let a = pop(card(1420, 210) +
        `<circle cx="-610" cy="0" r="52" fill="${C.accent}"/>` +
        text(-610, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconThresholdDoor(-455, 4, t, { s: 0.72, glow: true }) +
        text(-335, -24, 'おわびしたい ことが あって、', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-335, 38, 'きまずくて いきにくい こと', { size: 50, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 355);
      // せいかい！の丸は 2 の丸の中心 (960 - 610 = 350, 355) にぴったり重ねる
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -145, 'せいかい！', { size: 52, w: 900, fill: C.redUi }),
        { x: 350, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['きまずくて いきにくい', C.redUi],
        ['こころの なかの たかいカベ', C.gold],
        ['ごめんね で ひくくなる', C.accent],
      ], t, 960, 620, { size: 35, gap: 28, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 44, pad: 38 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちや まいにちで、ふたつ ためしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 226, o: prog(t, cue(1) + 0.35, 0.4) });

      // チャレンジ1：おうちの ふすまや ドアの「しきい」を さがしてみよう！
      const trackIc = `<g transform="translate(0 -66)">
        <rect x="-110" y="16" width="220" height="30" rx="7" fill="#c98944" stroke="#6e441c" stroke-width="4.5"/>
        <rect x="-96" y="22" width="192" height="7" rx="3" fill="#6e441c"/>
        <rect x="-96" y="33" width="192" height="6" rx="3" fill="#7d4f22"/>
        <!-- 少し開いた引き戸 -->
        <rect x="-94" y="-56" width="84" height="72" rx="5" fill="#fffdf8" stroke="#8a5a2b" stroke-width="4"/>
        <line x1="-94" y1="-20" x2="-10" y2="-20" stroke="#d5be9c" stroke-width="2.5"/>
        <line x1="-52" y1="-56" x2="-52" y2="16" stroke="#d5be9c" stroke-width="2.5"/>
        <!-- 虫めがね -->
        <g transform="translate(52 -16)">
          <circle cx="0" cy="0" r="30" fill="#e6f4fb" stroke="${C.blueUi}" stroke-width="7"/>
          <line x1="22" y1="22" x2="46" y2="46" stroke="${C.blueUi}" stroke-width="11" stroke-linecap="round"/>
          <path d="M -12 -10 Q -4 -18 8 -14" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
        </g>
      </g>`;
      b += pop(card(680, 345, { stroke: C.blueSoft, sw: 6 }) + trackIc +
        text(0, 40, '① おうちの ふすまや ドアの', { size: 32, w: 900, fill: C.ink }) +
        text(0, 86, '「しきい」を さがしてみよう！', { size: 34, w: 900, fill: C.blueUi }) +
        text(0, 134, 'ほんとうは どのくらい ひくいかな？', { size: 25, w: 700, fill: C.muted }),
        t, cue(2), 545, 455);

      // チャレンジ2：まちがえちゃったら はやめに「ごめんね」を いってみよう！
      const heartIc = `<g transform="translate(0 -66)">
        <!-- あたたかいハート -->
        <path d="M 0 38 C -58 2 -68 -46 -32 -56 C -12 -62 0 -42 0 -36 C 0 -42 12 -62 32 -56 C 68 -46 58 2 0 38 Z" fill="#f6a69c" stroke="${C.redUi}" stroke-width="5" stroke-linejoin="round"/>
        <!-- ハートの中のにっこり顔 -->
        <path d="M -22 -16 Q -14 -26 -6 -16 M 6 -16 Q 14 -26 22 -16" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M -12 0 Q 0 12 12 0" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
        <!-- きらきら -->
        <circle cx="-62" cy="-34" r="6" fill="${C.gold}"/>
        <circle cx="64" cy="-28" r="7" fill="${C.gold}"/>
        <circle cx="52" cy="18" r="5" fill="${C.accent}"/>
      </g>`;
      b += pop(card(680, 345, { stroke: C.accentSoft, sw: 6 }) + heartIc +
        text(0, 40, '② まちがえちゃったら はやめに', { size: 32, w: 900, fill: C.ink }) +
        text(0, 86, '「ごめんね」を いってみよう！', { size: 34, w: 900, fill: C.accent }) +
        text(0, 134, 'こころの カベが すーっと きえるよ', { size: 25, w: 700, fill: C.muted }),
        t, cue(3), 1305, 455);

      // しばいぬのまめ登場！（B）
      b += kidShow('B', t, 1730, 835, { s: 0.54, start: cue(3) + 0.3, n: 0, bubble: false });
      b += talkBubble('B', 1350, 715, 1675, 700, 36);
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
    out += g(badge(EPISODE_NO + ' ｜ しきいがたかい', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
