// ------------------------------------------------------------
// じゃんけん の ひみつ（深掘り図解版：江戸の虫拳・三すくみループ・世界伝播）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 3すくみループ図解（mode: 'mushi' | 'janken'）
function sansukumiSvg(x, y, mode = 'mushi', s = 1, t = 0) {
  const rot = Math.sin(t * 2) * 2;
  const items = mode === 'mushi' ? [
    { cx: 0, cy: -108, col: C.accent, title: 'カエル', sub: '親指', emoji: `<circle cx="0" cy="-6" r="24" fill="#6ec267" stroke="#2c6329" stroke-width="3"/><circle cx="-10" cy="-24" r="8" fill="#6ec267" stroke="#2c6329" stroke-width="2.5"/><circle cx="10" cy="-24" r="8" fill="#6ec267" stroke="#2c6329" stroke-width="2.5"/><circle cx="-10" cy="-24" r="3" fill="#1e1d19"/><circle cx="10" cy="-24" r="3" fill="#1e1d19"/>` },
    { cx: 118, cy: 76, col: C.ochre, title: 'ナメクジ', sub: '小指', emoji: `<ellipse cx="0" cy="4" rx="28" ry="12" fill="#d9b27c" stroke="#855a2c" stroke-width="3"/><path d="M 16 -4 L 24 -16 M 10 -4 L 14 -16" stroke="#855a2c" stroke-width="3" stroke-linecap="round"/>` },
    { cx: -118, cy: 76, col: C.redUi, title: 'ヘビ', sub: '人差し指', emoji: `<path d="M -22 10 Q -8 -16 8 6 Q 20 18 24 -4" fill="none" stroke="${C.redUi}" stroke-width="10" stroke-linecap="round"/><circle cx="24" cy="-6" r="6" fill="${C.redUi}"/>` },
  ] : [
    { cx: 0, cy: -108, col: C.redUi, title: 'グー（石）', sub: 'かたい石', emoji: `<circle cx="0" cy="0" r="24" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3.5"/><line x1="-12" y1="-2" x2="12" y2="-2" stroke="#6b4b32" stroke-width="3"/>` },
    { cx: 118, cy: 76, col: C.blueUi, title: 'チョキ（鋏）', sub: '切るはさみ', emoji: `<circle cx="0" cy="10" r="18" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3"/><path d="M -8 -4 L -16 -28 M 8 -4 L 16 -28" stroke="#6b4b32" stroke-width="7" stroke-linecap="round"/>` },
    { cx: -118, cy: 76, col: C.accent, title: 'パー（紙）', sub: '包む紙', emoji: `<circle cx="0" cy="10" r="18" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3"/><path d="M -18 -2 L -24 -22 M -8 -6 L -10 -28 M 2 -6 L 4 -28 M 12 -4 L 18 -24" stroke="#6b4b32" stroke-width="5.5" stroke-linecap="round"/>` },
  ];
  let nodes = '';
  for (const it of items) {
    nodes += `<g transform="translate(${it.cx} ${it.cy})">
      <circle cx="0" cy="0" r="56" fill="#fff" stroke="${it.col}" stroke-width="5"/>
      <g transform="translate(0 -8) scale(0.9)">${it.emoji}</g>
      <text x="0" y="34" font-size="18" font-weight="900" fill="${it.col}" text-anchor="middle">${it.title}</text>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${rot.toFixed(1)}) scale(${s})">
    ${arrow(46, -64, 92, 18, { color: C.accent, width: 8, head: 18 })}
    ${arrow(52, 82, -52, 82, { color: C.ochre, width: 8, head: 18 })}
    ${arrow(-92, 18, -46, -64, { color: C.redUi, width: 8, head: 18 })}
    ${nodes}
    <text x="0" y="14" font-size="22" font-weight="900" fill="${C.ink}" text-anchor="middle">三すくみ！</text>
  </g>`;
}

function qTigerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="38" fill="#f2b84b" stroke="#8c5814" stroke-width="4"/>
    <path d="M -14 -32 L -10 -16 M 0 -36 L 0 -18 M 14 -32 L 10 -16" stroke="#3b260c" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-13" cy="-2" r="4.5" fill="#1e1d19"/><circle cx="13" cy="-2" r="4.5" fill="#1e1d19"/>
    <path d="M -10 14 Q 0 22 10 14" fill="none" stroke="#3b260c" stroke-width="3.5"/>
  </g>`;
}
function qFrogMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="38" ry="28" fill="#6ec267" stroke="#2c6329" stroke-width="4"/>
    <circle cx="-18" cy="-20" r="13" fill="#6ec267" stroke="#2c6329" stroke-width="3.5"/>
    <circle cx="18" cy="-20" r="13" fill="#6ec267" stroke="#2c6329" stroke-width="3.5"/>
    <circle cx="-18" cy="-20" r="5" fill="#1e1d19"/><circle cx="18" cy="-20" r="5" fill="#1e1d19"/>
    <path d="M -14 4 Q 0 14 14 4" fill="none" stroke="#2c6329" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}
function qHawkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -52 6 Q -24 -32 0 -6 Q 24 -32 52 6 Q 22 -4 0 12 Q -22 -4 -52 6 Z" fill="#8f5d38" stroke="#4a2e1a" stroke-width="3.5"/>
    <circle cx="0" cy="-10" r="11" fill="#fff" stroke="#4a2e1a" stroke-width="3"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの あそび・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'じゃんけん の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '江戸時代は「カエル・ヘビ・ナメクジ」だった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      sansukumiSvg(-350, 8, 'mushi', 0.98, t) +
      arrow(-115, 0, 115, 0, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('明治に合体！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -64 }) +
      sansukumiSvg(350, 8, 'janken', 0.98, t),
      { x: 960, y: 555, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：江戸の「虫拳」で、ヘビにも勝つナメクジが負ける相手は？', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qTigerIcon, title: 'なんでも食べる強い「トラ」', sub: 'いちばん強そうな動物？', col: C.ochre },
      { n: '2', icon: qFrogMiniIcon, title: 'ヘビに食べられるはずの「カエル」', sub: 'ぐるっと回る三すくみ！？', col: C.redUi },
      { n: '3', icon: qHawkIcon, title: '空からねらう「タカ」', sub: '空の王者だから強い？', col: C.blueUi },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.4) +
        ctext(0, 128, ch.title, { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：江戸の虫拳 → 今のじゃんけんへ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：江戸の「虫拳」×「石・紙・はさみ」が合体！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#eaf6e6', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('江戸時代：虫拳（むしけん）', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      sansukumiSvg(0, 12, 'mushi', 1.05, t) +
      ctext(0, 206, '親指カエル・人差し指ヘビ・小指ナメクジ！', { size: 25, w: 800, fill: C.ink }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('明治ごろ：今の「じゃんけん」完成！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        sansukumiSvg(0, 12, 'janken', 1.05, t) +
        ctext(0, 206, '石・紙・はさみの形になって全国へ広がったよ', { size: 25, w: 800, fill: C.redUi }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('K', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return o;
  }
});

// ---------- 5. ヒミツ②：最強が存在しない数学的公平さ「三すくみ」（math） ----------
SCENES.push({
  id: 'math',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：なぜケンカにならない？「三すくみ」のすごい数学！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('最強が1つも存在しないループ！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      loopArrow(0, -18, 175, 86, { progress: eo(prog(t, cue(0), 1.0)), color: C.redUi, width: 11, segments: 3, gapDeg: 26 }) +
      ctext(0, -18, 'グー ⇄ チョキ ⇄ パー', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 130, 'どの手にも「勝つ相手」と「負ける相手」が1つずつ', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 186, 'だから絶対勝てるズルい手が存在しないんだね！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('子どもも大人もぴったり同じ確率！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        g(scaleBalance(0, 0, 0, { width: 420, leftLabel: '子ども', rightLabel: '大人', leftColor: C.accent, rightColor: C.blueUi }), { x: 0, y: -74, s: 0.68 }) +
        ctext(0, 130, '力の強さも年齢も関係ないフェアな決め方！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 186, '世界中の人が一瞬で納得できる大発明だよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：「じゃんけん」の名前の由来＆世界へ！', { fill: C.ochre, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('①「拳（けん）」＋長崎の「両拳」説', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -195 }) +
      `<rect x="-240" y="-65" width="480" height="110" rx="22" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>` +
      ctext(0, -10, 'りゃんけん → じゃんけん！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 125, '中国から長崎へ伝わった手遊びが変化した説', { size: 27, w: 900, fill: C.ink }) +
      ctext(0, 182, 'かけ声「じゃいけん」「いんじゃん」など地域差も！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
        g(badge('② 日本から世界へ広がったルール！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        `<circle cx="0" cy="-24" r="66" fill="#4f9dc7" stroke="#2c6c91" stroke-width="4"/>
         <path d="M -38 -28 Q -10 -46 18 -20 Q 10 8 -26 6 Z M 18 14 Q 38 4 46 28 Q 22 42 10 24 Z" fill="#6ec267"/>` +
        ctext(0, 96, 'Rock（石）・Paper（紙）・Scissors（鋏）', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 154, '20世紀に日本から欧米へ伝わって世界標準に！', { size: 24, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        qFrogMiniIcon(-345, 0, 1.05) +
        text(-170, -18, 'ヘビに食べられるはずの「カエル」', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, 'ぐるっと回る「三すくみ」が公平さの秘密！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['江戸の虫拳がルーツ', C.accent],
        ['最強がない三すくみ', C.redUi],
        ['世界共通ルールへ', C.blueUi],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 江戸の「虫拳」で勝負しよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 3つの指で「虫拳」やってみよう！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          sansukumiSvg(0, 6, 'mushi', 0.85, t) +
          ctext(0, 168, '親指カエル・人差し指ヘビ・小指ナメクジ！', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 家族で「三すくみ」を体感！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          sansukumiSvg(0, 6, 'janken', 0.85, t) +
          ctext(0, 168, 'どの手にも弱点があるから公平なんだね！', { size: 25, w: 800, fill: C.redUi }),
          { x: 1395, y: 470, s: kR }
        ) : '') +
        g(rabbit(t, { pose: 'cheer', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 120, y: 845, s: 0.45 }) +
        g(shiba(t, { pose: 'wave', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 1805, y: 845, s: 0.44 }),
        { o: kChallenge }
      );
    }
    return o;
  }
});

// ---------- 8. エンディング（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('じゃんけん の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  }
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
