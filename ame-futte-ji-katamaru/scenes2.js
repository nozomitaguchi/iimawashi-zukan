// みぢかなことば図鑑 第33話：「雨降って地固まる」って、あめがふるとどうして地面がかたくなるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第33話 専用のSVGパーツ ----------

// かわいい雨雲＋降りそそぐ雨つぶ
function rainCloudSvg(cx, cy, t, { s = 1, raining = true } = {}) {
  let drops = '';
  if (raining) {
    for (let i = 0; i < 6; i++) {
      const ph = (t * 2.2 + i * 0.37) % 1;
      const dx = -64 + i * 26;
      const dy = 28 + ph * 68;
      const o = Math.sin(ph * Math.PI);
      drops += `<path d="M ${dx} ${(dy - 10).toFixed(1)} Q ${dx + 6} ${dy.toFixed(1)} ${dx} ${(dy + 8).toFixed(1)} Q ${dx - 6} ${dy.toFixed(1)} ${dx} ${(dy - 10).toFixed(1)} Z" fill="${C.blueUi}" opacity="${o.toFixed(2)}"/>`;
    }
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${drops}
    <path d="M -78 16 C -98 16 -104 -14 -78 -20 C -74 -52 -32 -64 -8 -44 C 12 -66 60 -56 64 -24 C 94 -20 96 16 70 16 Z" fill="#9fb6c8" stroke="#4a5d6e" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="-26" cy="-22" rx="22" ry="12" fill="#bdd0df" opacity="0.6"/>
  </g>`;
}

// にこにこ太陽
function sunSvg(cx, cy, t, { s = 1 } = {}) {
  const rot = (t * 18) % 360;
  let rays = '';
  for (let i = 0; i < 8; i++) {
    rays += `<line x1="0" y1="-48" x2="0" y2="-66" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 45 + rot})"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle r="54" fill="${C.gold}" opacity="0.18"/>
    ${rays}
    <circle r="38" fill="#f7c443" stroke="#b87d14" stroke-width="4.5"/>
    <circle cx="-12" cy="-5" r="3.5" fill="#4a3529"/>
    <circle cx="12" cy="-5" r="3.5" fill="#4a3529"/>
    <path d="M -10 8 Q 0 18 10 8" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// にじのアーチ
function rainbowSvg(cx, cy, { s = 1, progress = 1 } = {}) {
  const cols = ['#e87461', '#f3b34c', '#6ab57c', '#5ca9d6'];
  let arcs = '';
  cols.forEach((col, i) => {
    const r = 104 - i * 13;
    const len = Math.PI * r;
    arcs += `<path d="M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${(len * (1 - clamp(progress))).toFixed(1)}"/>`;
  });
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${arcs}</g>`;
}

// 砂つぶ拡大断面ボックス（mode: 'loose' | 'wet' | 'packed'）
function soilZoomBox(cx, cy, t, mode, pAnim = 1) {
  const W = 408, H = 224;
  // 大きな砂つぶ（基本座標：ゆるい配置 vs ぎゅっと詰まった配置）
  const bigLoose = [
    [-142, -56, 26], [-56, -64, 24], [38, -58, 27], [132, -52, 24],
    [-112, 8, 25], [-16, 4, 28], [86, 10, 25], [156, 24, 21],
    [-148, 66, 23], [-58, 70, 26], [34, 68, 24], [122, 70, 25],
  ];
  const bigPacked = [
    [-142, -8, 26], [-86, -12, 24], [-30, -8, 27], [28, -10, 24], [84, -8, 25], [140, -6, 24],
    [-114, 40, 25], [-56, 42, 28], [4, 42, 25], [60, 42, 24], [116, 44, 25],
    [-148, 82, 23], [-84, 84, 26], [-22, 84, 24], [38, 84, 25], [96, 84, 24], [148, 82, 21],
  ];
  // 細かい砂つぶ
  const smallLoose = [
    [-98, -76, 10], [8, -78, 9], [92, -74, 11], [-66, -24, 10], [34, -22, 9], [120, -14, 10],
    [-156, 24, 9], [-58, 30, 10], [44, 34, 10], [108, 40, 9],
  ];
  const smallPacked = [
    [-114, 14, 11], [-58, 14, 10], [-2, 16, 11], [54, 16, 10], [112, 16, 11],
    [-144, 58, 10], [-86, 62, 11], [-28, 62, 10], [30, 62, 11], [86, 62, 10],
  ];

  let bg = '#fbf2df';
  let extra = '';
  let grains = '';
  const k = eo(clamp(pAnim));

  if (mode === 'loose') {
    bg = '#fbf2df';
    // すきまの空気マーク（点線の丸）
    const gaps = [[-96, -34], [-4, -36], [88, -32], [-104, 44], [36, 38], [136, 44]];
    gaps.forEach(([gx, gy], i) => {
      const dy = Math.sin(t * 2.5 + i) * 3;
      extra += `<circle cx="${gx}" cy="${(gy + dy).toFixed(1)}" r="15" fill="#fff" stroke="#c8b99c" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.85"/>`;
    });
    bigLoose.forEach(([gx, gy, r], i) => {
      const wob = Math.sin(t * 3 + i * 1.3) * 2.5;
      grains += `<circle cx="${(gx + wob).toFixed(1)}" cy="${gy}" r="${r}" fill="#c9955e" stroke="#6b4827" stroke-width="3.5"/>`;
    });
    smallLoose.forEach(([gx, gy, r], i) => {
      const wob = Math.cos(t * 3 + i) * 2;
      grains += `<circle cx="${(gx + wob).toFixed(1)}" cy="${gy}" r="${r}" fill="#dfb47c" stroke="#6b4827" stroke-width="2.5"/>`;
    });
  } else if (mode === 'wet') {
    bg = '#d4ecf8';
    // しみこむ青い水の波紋
    extra += `<rect x="${-W / 2}" y="${(-H / 2 + lerp(160, 26, k)).toFixed(1)}" width="${W}" height="${H}" fill="#9fd3ee" opacity="0.55"/>`;
    // 粒が少し下に沈みながら隙間へ移動
    bigLoose.forEach(([gx, gy, r], i) => {
      const ny = gy + k * 24;
      grains += `<circle cx="${gx}" cy="${ny.toFixed(1)}" r="${r}" fill="#b57f48" stroke="#5a3b1e" stroke-width="3.5"/>`;
    });
    smallLoose.forEach(([gx, gy, r], i) => {
      const target = smallPacked[i % smallPacked.length];
      const nx = lerp(gx, target[0], k);
      const ny = lerp(gy, target[1], k);
      grains += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${r}" fill="#cfa064" stroke="#5a3b1e" stroke-width="2.5"/>`;
    });
    // 上から落ちる水しずく
    for (let i = 0; i < 5; i++) {
      const ph = (t * 2.4 + i * 0.25) % 1;
      const dx = -140 + i * 70;
      const dy = -102 + ph * 110;
      extra += `<circle cx="${dx}" cy="${dy.toFixed(1)}" r="6" fill="${C.blueUi}" opacity="${(1 - ph).toFixed(2)}"/>`;
    }
  } else {
    bg = '#f4e4c7';
    // 蒸発していく水のゆげ（↑）
    for (let i = 0; i < 4; i++) {
      const ph = (t * 1.1 + i * 0.28) % 1;
      const sx = -115 + i * 78;
      const sy = -36 - ph * 58;
      extra += `<path d="M ${sx} ${sy.toFixed(1)} Q ${sx + 9} ${(sy - 12).toFixed(1)} ${sx} ${(sy - 24).toFixed(1)}" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round" opacity="${(Math.sin(ph * Math.PI) * 0.75).toFixed(2)}"/>`;
    }
    // ぎゅぎゅっと詰まった砂つぶ（下がみっちり！）
    const floorY = lerp(-44, -22, k);
    extra += `<rect x="${-W / 2}" y="${floorY.toFixed(1)}" width="${W}" height="${(H / 2 - floorY).toFixed(1)}" fill="#d8b07c" opacity="0.5"/>`;
    bigPacked.forEach(([gx, gy, r], i) => {
      const start = bigLoose[i % bigLoose.length];
      const nx = lerp(start[0], gx, k);
      const ny = lerp(start[1], gy, k);
      grains += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${r}" fill="#a8703b" stroke="#4a311a" stroke-width="3.5"/>`;
    });
    smallPacked.forEach(([gx, gy, r]) => {
      grains += `<circle cx="${gx}" cy="${gy}" r="${r}" fill="#c79152" stroke="#4a311a" stroke-width="2.5"/>`;
    });
    // ぎゅっ！の矢印
    if (k > 0.5) {
      extra += `<path d="M -178 -62 L -138 -36 M 178 -62 L 138 -36" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>`;
      extra += text(0, -68, 'ぎゅぎゅっ！', { size: 30, w: 900, fill: C.accent });
    }
  }

  return `<g transform="translate(${cx} ${cy})">
    <clipPath id="soil_${mode}"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="20"/></clipPath>
    <rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="20" fill="${bg}"/>
    <g clip-path="url(#soil_${mode})">${extra}${grains}</g>
    <rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="20" fill="none" stroke="#6b4827" stroke-width="5"/>
  </g>`;
}

// どろだんごアイコン（チャレンジ用）
function mudBallSvg(cx, cy, { s = 1, solid = true } = {}) {
  if (!solid) {
    // かわいたサラサラ砂の山
    return `<g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="M -56 26 Q 0 -32 56 26 Z" fill="#e2be8a" stroke="#7a542d" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-36" cy="34" r="4" fill="#c99a5e"/>
      <circle cx="0" cy="38" r="3.5" fill="#c99a5e"/>
      <circle cx="40" cy="32" r="4.5" fill="#c99a5e"/>
      <circle cx="-18" cy="14" r="3" fill="#a87942"/>
      <circle cx="16" cy="10" r="3" fill="#a87942"/>
    </g>`;
  }
  // ぴかぴか丈夫などろだんご
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="34" rx="42" ry="10" fill="#dfd5c2"/>
    <circle cx="0" cy="0" r="34" fill="#a8703b" stroke="#4a311a" stroke-width="4.5"/>
    <ellipse cx="-11" cy="-11" rx="9" ry="5" fill="#e6c499" opacity="0.7" transform="rotate(-30 -11 -11)"/>
    <path d="M 38 -36 L 41 -28 L 49 -25 L 41 -22 L 38 -14 L 35 -22 L 27 -25 L 35 -28 Z" fill="${C.gold}"/>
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
      rubyText(0, 16, '「雨降って地固まる」', 'あめふって じかたまる', { size: 90, rubySize: 34, fill: C.accent }) +
      text(0, 118, 'あめが ふると、どうして じめんが かたくなるの？', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 960, 336);

    // 左下：しばいぬのまめが登場！
    out += kidShow('B', t, 360, 832, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 668, 425, 678, 40);

    // 右下：雨雲→太陽＆虹＋しっかり地面ミニ風景
    out += pop(
      `<ellipse cx="1465" cy="768" rx="290" ry="42" fill="#d9c097" stroke="#7a542d" stroke-width="4"/>` +
      rainbowSvg(1475, 742, { s: 1.05, progress: prog(t, cue(2), 1.2) }) +
      rainCloudSvg(1315, 610, t, { s: 0.85, raining: true }) +
      sunSvg(1635, 595, t, { s: 0.88 }),
      t, cue(1) + 0.15, 0, 0);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：あめの あとに じめんが かたくなる わけは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 158);

    // 問題読み上げ中（選択肢が出るまでの空白を埋める）
    const introO = win(t, 0.45, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(
        rainCloudSvg(780, 425, t, { s: 1.25, raining: true }) +
        sunSvg(1145, 415, t, { s: 1.15 }) +
        `<rect x="610" y="575" width="700" height="76" rx="22" fill="#b8834b" stroke="#5a3b1e" stroke-width="5"/>` +
        text(960, 614, 'カチカチ！ どうして かな？', { size: 36, w: 900, fill: '#fffaf0' }) +
        text(960, 350, '？', { size: 120, w: 900, fill: C.redUi }),
        { o: introO }
      );
    }

    const cur = curLine();
    const cards = [
      ['1', 'こおりに なるから', 'つめたくて カチカチ', C.blueUi,
        `<rect x="-78" y="-76" width="156" height="96" rx="18" fill="#d9f0fc" stroke="${C.blueUi}" stroke-width="5"/>` +
        `<path d="M -42 -42 L 0 -10 L 42 -42 M 0 -64 L 0 4" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>` +
        text(0, 48, 'キーン！', { size: 28, w: 900, fill: C.blueUi })],
      ['2', 'すきまが ぎゅっとつまる', 'みずが はいって かわく！', C.accent,
        `<rect x="-88" y="-82" width="176" height="108" rx="18" fill="#f3dfc0" stroke="#6b4827" stroke-width="4.5"/>` +
        `<circle cx="-46" cy="-42" r="22" fill="#a8703b" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="0" cy="-42" r="22" fill="#a8703b" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="46" cy="-42" r="22" fill="#a8703b" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="-24" cy="-6" r="22" fill="#c79152" stroke="#4a311a" stroke-width="3"/>` +
        `<circle cx="24" cy="-6" r="22" fill="#c79152" stroke="#4a311a" stroke-width="3"/>` +
        text(0, 50, 'ぎゅぎゅっ！', { size: 28, w: 900, fill: C.accent })],
      ['3', 'いわ だけに なるから', 'つちが ぜんぶ ながれる', C.ochre,
        `<path d="M -84 22 L -56 -56 L 10 -70 L 76 -38 L 88 22 Z" fill="#9ea3a8" stroke="#4a4e54" stroke-width="5" stroke-linejoin="round"/>` +
        text(0, 50, 'ゴツゴツ！', { size: 28, w: 900, fill: C.ochre })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 474;
      const inner = card(500, 424, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-154" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -152, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 108, l1, { size: 34, w: 900, fill: col }) +
        text(0, 158, l2, { size: 27, w: 700, fill: C.muted });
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

// ---------- 3. 動く比喩図解：砂つぶルーペ実験（3ステップ） ----------
SCENES.push({
  id: 'soil_lab',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('じめんの なかを ルーペで のぞいてみよう！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 140);

    // 導入（cue(0)）：おおきなルーペで地面をのぞくアニメ（空白をなくす）
    const introO = win(t, 0.3, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      const scanX = 960 + Math.sin(t * 2.4) * 70;
      out += g(
        `<rect x="460" y="540" width="1000" height="140" rx="28" fill="#d9b784" stroke="#6b4827" stroke-width="5"/>` +
        `<ellipse cx="960" cy="542" rx="460" ry="24" fill="#88b878"/>` +
        `<g transform="translate(${scanX.toFixed(1)} 475)">
          <line x1="95" y1="95" x2="188" y2="188" stroke="#6b4827" stroke-width="26" stroke-linecap="round"/>
          <circle r="132" fill="#fbf2df" stroke="${C.accent}" stroke-width="14"/>
          <circle cx="-46" cy="-26" r="24" fill="#c9955e" stroke="#6b4827" stroke-width="3"/>
          <circle cx="24" cy="-34" r="26" fill="#c9955e" stroke="#6b4827" stroke-width="3"/>
          <circle cx="-18" cy="34" r="25" fill="#c9955e" stroke="#6b4827" stroke-width="3"/>
          <circle cx="52" cy="30" r="22" fill="#dfb47c" stroke="#6b4827" stroke-width="3"/>
          <circle cx="-68" cy="36" r="14" fill="#dfb47c" stroke="#6b4827" stroke-width="2.5"/>
          <path d="M -86 -58 A 96 96 0 0 1 -26 -96" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.7"/>
        </g>`,
        { o: introO }
      );
    }

    // ステップ1：あめの まえ（ふわふわ・すきまがいっぱい）
    const c1 = card(484, 520, { fill: '#fff', stroke: C.ochreSoft, sw: 6 }) +
      g(badge('① あめの まえ', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -214 }) +
      text(0, -150, 'かわいた つち・すな', { size: 27, w: 900, fill: C.ink }) +
      soilZoomBox(0, -4, t, 'loose', 1) +
      text(0, 146, 'すきまが いっぱい！', { size: 30, w: 900, fill: C.ochre }) +
      text(0, 190, 'ふわふわ・くずれやすい', { size: 25, w: 700, fill: C.muted });
    out += pop(c1, t, cue(1) - 0.2, 340, 466);

    // 矢印 1 -> 2
    out += arrow(598, 466, 648, 466, { color: C.blueUi, width: 10, head: 22, progress: eo(prog(t, cue(2) - 0.3, 0.5)) });

    // ステップ2：あめが ふる（みずが しみこむ）
    const pWet = prog(t, cue(2), 2.5);
    const c2 = card(484, 520, { fill: '#f6fbff', stroke: C.blueUi, sw: 6 }) +
      g(badge('② あめが ふる', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -214 }) +
      rainCloudSvg(0, -152, t, { s: 0.52, raining: true }) +
      soilZoomBox(0, -4, t, 'wet', pWet) +
      text(0, 146, 'みずが すきまへ！', { size: 30, w: 900, fill: C.blueUi }) +
      text(0, 190, 'ちいさな つぶを はこぶよ', { size: 25, w: 700, fill: C.muted });
    out += pop(c2, t, cue(2) - 0.15, 908, 466);

    // 矢印 2 -> 3
    out += arrow(1166, 466, 1216, 466, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(3) - 0.2, 0.5)) });

    // ステップ3：おひさまで かわく（ぎゅぎゅっと つまる！）
    const pPack = prog(t, cue(4) - 0.3, 2.2);
    const c3 = card(484, 520, { fill: '#f5fcf8', stroke: C.accent, sw: 7 }) +
      g(badge('③ おひさまで かわく', { fill: C.accent, size: 26, pad: 20 }), { x: 0, y: -214 }) +
      sunSvg(0, -152, t, { s: 0.56 }) +
      soilZoomBox(0, -4, t, 'packed', pPack) +
      text(0, 146, 'ぎゅぎゅっと かたい！', { size: 31, w: 900, fill: C.accent }) +
      text(0, 190, 'まえより ずっと じょうぶ！', { size: 25, w: 700, fill: C.ink });
    out += pop(c3, t, cue(3) - 0.1, 1476, 466);

    // 画面右下：うさぎのみみが登場してびっくり！（カードと重ならない配置）
    out += kidShow('S', t, 1795, 845, { s: 0.50, start: cue(4) + 0.8, n: 0, bubble: false });
    out += talkBubble('S', 1475, 782, 1745, 725, 34);
    return out;
  },
});

// ---------- 4. 語源のひみつ＆親も「へえ！」（土の道＆なかなおり） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（つちの みち → なかなおり）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 146);

    // 左カード：けんか（あめ）→ なかなおり（はれ＆にじ）→ まえより なかよし！
    const leftCard = card(870, 580, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ひとの きもちに たとえると…', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -234 }) +
      // 導入（cue(0)..cue(2)）：空っぽに見せないようにことわざ提示
      g(
        rubyText(0, -12, '雨降って地固まる', 'あめふって じかたまる', { size: 74, rubySize: 28, fill: C.accent }) +
        text(0, 82, 'どんな ときに つかう ことわざ かな？', { size: 34, w: 900, fill: C.muted }),
        { o: win(t, cue(0) + 0.25, cue(2) - 0.15, 0.3) }
      ) +
      // 上段左：けんか・こまったこと（雨）
      g(
        card(355, 195, { fill: '#eef5fb', stroke: C.blueUi, sw: 5 }) +
        rainCloudSvg(0, -34, t, { s: 0.66, raining: true }) +
        text(0, 46, 'けんか や しっぱい', { size: 28, w: 900, fill: C.ink }) +
        text(0, 80, '（あめが ふる）', { size: 23, w: 700, fill: C.blueUi }),
        { x: -206, y: -76, o: prog(t, cue(2) - 0.1, 0.45) }
      ) +
      arrow(-14, -76, 36, -76, { color: C.gold, width: 10, head: 22, progress: eo(prog(t, cue(4) - 0.3, 0.5)) }) +
      // 上段右：はなしあって なかなおり（おひさま＆にじ）
      g(
        card(355, 195, { fill: '#fffdf3', stroke: C.gold, sw: 5 }) +
        rainbowSvg(-38, 12, { s: 0.58, progress: prog(t, cue(4) - 0.1, 0.8) }) +
        sunSvg(72, -36, t, { s: 0.56 }) +
        text(0, 46, 'はなしあって なかなおり', { size: 26, w: 900, fill: C.ink }) +
        text(0, 80, '（おひさまで かわく）', { size: 23, w: 700, fill: C.ochre }),
        { x: 214, y: -76, o: prog(t, cue(4) - 0.1, 0.45) }
      ) +
      arrow(0, 36, 0, 88, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(4) + 0.6, 0.5)) }) +
      // 下段：まえより もっと なかよし！
      g(
        card(740, 148, { fill: C.accentSoft, stroke: C.accent, sw: 6 }) +
        text(0, -24, 'まえより もっと なかよし・じょうぶに！', { size: 34, w: 900, fill: C.accent }) +
        text(0, 30, 'わるいことが おきた あとのほうが、かえって よくなるよ', { size: 25, w: 700, fill: C.ink }),
        { x: 0, y: 174, o: prog(t, cue(5) - 0.2, 0.45) }
      );
    out += pop(leftCard, t, cue(0), 535, 514);

    // 右上カード：親も「へえ！」まめちしき（昔の土の道：テキストと木を重ねない配置）
    const parentCard = card(760, 405, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」まめちしき', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -152 }) +
      text(0, -94, 'むかしは アスファルトではなく「つちの みち」', { size: 26, w: 900, fill: C.ink }) +
      // 土の道のミニイラスト
      `<path d="M -290 48 Q -100 22 100 36 Q 220 44 290 24 L 290 76 L -290 76 Z" fill="#cfa472" stroke="#6b4827" stroke-width="4"/>` +
      tree(-240, 50, 0.50, '#68a46c') +
      tree(245, 42, 0.48, '#599660') +
      sunSvg(0, -20, t, { s: 0.54 }) +
      text(0, 114, 'あめあがりに みちが しっかり かたまるのを', { size: 25, w: 700, fill: C.ink }) +
      text(0, 154, 'まいにちの くらしで みていたから うまれたよ', { size: 25, w: 700, fill: C.muted });
    out += pop(parentCard, t, cue(0) + 0.15, 1415, 412);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 840, { s: 0.60, start: cue(2) + 0.5, n: 0, bubble: false });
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
        text(-615, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        mudBallSvg(-468, 2, { s: 0.95, solid: true }) +
        text(-355, -24, 'みずが すなつぶの すきまに はいって、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-355, 36, 'かわくときに ぎゅっと つまるから！', { size: 44, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.65, 0.5);
      // 正解の赤丸は「2」の丸の中心 (960 - 615 = 345, 360) にぴったり
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 345, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['みずが すきまを うめる', C.blueUi],
        ['かわくと ぎゅぎゅっと かたい', C.accent],
        ['けんかの あとも なかよし！', C.gold],
      ], t, 960, 622, { size: 35, gap: 28, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 158);
      // チャレンジカード1：すなばで どろだんご 実験
      b += pop(
        card(690, 365, { stroke: C.blueSoft, sw: 6 }) +
        mudBallSvg(-115, -62, { s: 1.0, solid: false }) +
        text(-115, 2, 'かわいた すな', { size: 22, w: 700, fill: C.muted }) +
        text(0, -60, 'VS', { size: 34, w: 900, fill: C.redUi }) +
        mudBallSvg(118, -68, { s: 1.0, solid: true }) +
        text(118, 2, 'みず＋すな', { size: 22, w: 900, fill: C.accent }) +
        text(0, 62, '① すなばで どろだんご くらべ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 118, 'すこし みずを まぜると ぎゅっと かたまるよ', { size: 25, w: 700, fill: C.muted }),
        t, cue(1) + 0.8, 555, 434);
      // チャレンジカード2：けんかしても なかなおり（虹と文字が重ならない配置）
      b += pop(
        card(690, 365, { stroke: C.accentSoft, sw: 6 }) +
        rainbowSvg(-25, -48, { s: 0.80, progress: 1 }) +
        sunSvg(145, -108, t, { s: 0.52 }) +
        g(badge('「ごめんね」「いいよ」', { fill: C.accentSoft, color: C.accent, size: 26, pad: 20 }), { x: 0, y: -4 }) +
        text(0, 62, '② けんかしても はなしあって なかなおり', { size: 29, w: 900, fill: C.ink }) +
        text(0, 118, 'あめの あとには きっと にじが でるよ！', { size: 25, w: 700, fill: C.muted }),
        t, cue(2) + 0.4, 1325, 434);
      // 右下：しばいぬのまめ登場！
      b += kidShow('B', t, 1730, 835, { s: 0.54, start: cue(3) + 0.3, n: 0, bubble: false });
      b += talkBubble('B', 1375, 712, 1675, 680, 35);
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
    out += g(badge(EPISODE_NO + ' ｜ あめふって じかたまる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
