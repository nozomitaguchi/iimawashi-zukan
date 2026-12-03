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
