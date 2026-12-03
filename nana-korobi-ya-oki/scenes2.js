// みぢかなことば図鑑 第23話：「七転び八起き」って、どうして7回ころんで8回おきられるの？

function darumaSvg(x, y, { s = 1, rot = 0, cutaway = false, happy = true } = {}) {
  // 回転中心は底面（おしり）にして、コロンと揺れて起き上がる動きを自然にする
  const body = `
    <ellipse cx="0" cy="-76" rx="68" ry="76" fill="${C.redUi}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -52 -52 Q 0 -34 52 -52" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" opacity="0.85"/>
    <path d="M -42 -26 Q 0 -14 42 -26" fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    <ellipse cx="0" cy="-102" rx="44" ry="30" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
    <path d="M -28 -116 Q -16 -126 -6 -116 M 6 -116 Q 16 -126 28 -116" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    ${happy
      ? `<circle cx="-17" cy="-102" r="6" fill="#4a3529"/><circle cx="17" cy="-102" r="6" fill="#4a3529"/>
         <circle cx="-15" cy="-104" r="2" fill="#fff"/><circle cx="19" cy="-104" r="2" fill="#fff"/>
         <path d="M -10 -88 Q 0 -80 10 -88" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>`
      : `<path d="M -22 -106 L -12 -98 M -12 -106 L -22 -98 M 12 -106 L 22 -98 M 22 -106 L 12 -98" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
         <circle cx="0" cy="-86" r="5" fill="#4a3529"/>`}
    <circle cx="-30" cy="-94" r="6" fill="#f4a499" opacity="0.65"/>
    <circle cx="30" cy="-94" r="6" fill="#f4a499" opacity="0.65"/>
    ${cutaway ? `
      <ellipse cx="0" cy="-34" rx="46" ry="26" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5" stroke-dasharray="6 5"/>
      <path d="M -38 -26 Q 0 -38 38 -26 Q 32 -8 0 -6 Q -32 -8 -38 -26 Z" fill="#525b66" stroke="#2b2f33" stroke-width="3.5"/>
      <text x="0" y="-16" font-size="18" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">おもり</text>
    ` : ''}`;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">${body}</g>`;
}

function iconBabyStand(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-24" r="22" fill="#ffe6d5" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-8" cy="-26" r="3.5" fill="#4a3529"/><circle cx="8" cy="-26" r="3.5" fill="#4a3529"/>
    <path d="M -5 -16 Q 0 -11 5 -16" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-18" y="-2" width="36" height="32" rx="14" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 8 L -32 -6 M 18 8 L 32 -6" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <path d="M -9 30 L -11 46 M 9 30 L 11 46" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function iconPlusOne(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="44" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>
    ${text(0, 2, '+1', { size: 42, w: 900, fill: C.ochre })}
  </g>`;
}

function iconConfused(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="44" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="5"/>
    ${text(0, 2, '7? 8?', { size: 30, w: 900, fill: C.blueUi })}
  </g>`;
}

function iconJumpRope(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -56 26 C -52 -48 52 -48 56 26" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 7"/>
    <rect x="-66" y="18" width="16" height="30" rx="7" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="50" y="18" width="16" height="30" rx="7" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-42" y="-12" width="84" height="36" rx="18" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    ${text(0, 7, 'もう1かい', { size: 17, w: 900, fill: C.accent })}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 330, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -124 }) +
      rubyText(0, 4, '「七転び八起き」', 'ななころび やおき', { size: 84, rubySize: 28, fill: C.accent, rubyFill: C.muted }) +
      text(0, 100, '7かい ころんだのに、どうして 8かい おきられるの？', { size: 36, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    // 右上に小さくゆれるだるま
    const sway = Math.sin(t * 3.4) * 16;
    out += pop(darumaSvg(0, 0, { s: 0.72, rot: sway }), t, cue(1), 1475, 480);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1555, 295);
    out += kidShow('S', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('S', 625, 705, 360, 705, 38);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝3番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：7ころび なのに 8おき の わけは？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おまけで +1かい', sub: 'おきるのが すきだから', icon: iconPlusOne(0, -56, 1.05), start: cue(1) },
      { n: 2, title: 'かぞえ まちがえた', sub: 'むかしの ひとの ミス', icon: iconConfused(0, -56, 1.05), start: cue(2) },
      { n: 3, title: 'さいしょに 1かい 立つ', sub: 'うまれた ときの 1かい！', icon: iconBabyStand(0, -58, 1.05), start: cue(3) },
    ];
    items.forEach((it, i) => {
      const x = 390 + i * 570;
      const hi = t >= it.start && t < it.start + 3.2;
      const box = card(510, 355, { stroke: hi ? C.redUi : C.line, sw: hi ? 7 : 3 }) +
        `<circle cx="-195" cy="-120" r="34" fill="${hi ? C.redUi : C.accent}"/>` +
        text(-195, -118, String(it.n), { size: 38, w: 900, fill: '#fff' }) +
        it.icon +
        text(0, 62, it.title, { size: 34, w: 900, fill: C.ink }) +
        text(0, 118, it.sub, { size: 26, w: 700, fill: C.muted });
      out += pop(box, t, it.start, x, 445);
    });
    const thinkStart = SL()[3].end + 0.25;
    const thinkP = prog(t, thinkStart, 3.2);
    if (thinkP > 0 && thinkP < 1) {
      out += `<rect x="460" y="685" width="1000" height="22" rx="11" fill="${C.line}"/>` +
        `<rect x="460" y="685" width="${1000 * (1 - thinkP)}" height="22" rx="11" fill="${C.gold}"/>` +
        text(960, 740, 'どれかな？ いっしょに かんがえてみよう！', { size: 30, w: 700, fill: C.ochre });
    }
    return out;
  },
});

// ---------- 3. じゅんばんに数えてみよう（1立ち＋7ころび→8おき！） ----------
SCENES.push({
  id: 'count',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('じゅんばんに かぞえて みよう！', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 138);

    // ステップの進み具合（0..7 の8ステップ）
    const pStart = prog(t, cue(1), 1.4);
    const pMid = prog(t, cue(2), cue(3) - cue(2));
    const pEnd = prog(t, cue(3), 1.5);
    const activeSteps = pEnd > 0.2 ? 8 : (pMid > 0 ? Math.min(7, 1 + Math.floor(pMid * 6.4)) : (pStart > 0.15 ? 1 : 0));

    // メイン図解パネル（8個のおきあがり丸＋7個のころび矢印）
    let panel = card(1680, 445, { stroke: C.line, sw: 4 });
    // 上段：うまれたとき（①立つ）〜 ⑧おきる の8ノード
    const x0 = -700, stepX = 200;
    for (let i = 0; i < 8; i++) {
      const nx = x0 + i * stepX;
      const shown = i < activeSteps;
      const isFirst = i === 0;
      const isLast = i === 7;
      if (shown) {
        const fillCol = isFirst ? C.gold : (isLast ? C.redUi : C.accent);
        const softCol = isFirst ? C.goldSoft : (isLast ? C.redSoft : C.accentSoft);
        panel += `<g transform="translate(${nx} -48)">
          <rect x="-78" y="-118" width="156" height="196" rx="22" fill="${softCol}" stroke="${fillCol}" stroke-width="${(isFirst || isLast) ? 5 : 3}"/>
          <circle cx="0" cy="-76" r="28" fill="${fillCol}"/>
          ${text(0, -74, String(i + 1), { size: 32, w: 900, fill: '#fff' })}
          ${darumaSvg(0, 42, { s: 0.42, rot: 0, happy: true })}
          ${text(0, 62, isFirst ? 'たつ！' : 'おきる！', { size: 22, w: 900, fill: fillCol })}
        </g>`;
      } else {
        panel += `<rect x="${nx - 74}" y="-162" width="148" height="188" rx="22" fill="${C.paperSoft}" stroke="${C.line}" stroke-width="2" stroke-dasharray="8 6"/>`;
      }
      // 間の「ころび」（7個）
      if (i < 7) {
        const mx = nx + stepX / 2;
        const fallShown = (i + 1) < activeSteps;
        if (fallShown) {
          panel += `<g transform="translate(${mx} 98)">
            <circle cx="0" cy="0" r="32" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
            ${text(0, -7, String(i + 1), { size: 22, w: 900, fill: C.blueUi })}
            ${text(0, 14, 'ころび', { size: 15, w: 700, fill: C.blueUi })}
          </g>`;
          panel += `<path d="M ${nx + 36} 34 Q ${mx} 68 ${nx + stepX - 36} 34" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 6"/>`;
        }
      }
    }
    // 下部まとめバー
    const sumO = prog(t, cue(3) + 0.3, 0.5);
    if (sumO > 0) {
      panel += g(
        `<rect x="-560" y="152" width="1120" height="58" rx="29" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>` +
        text(0, 182, 'さいしょの 1かい ＋ 7かい ころんで 7かい おきる ＝ ぜんぶで 8おき！', { size: 28, w: 900, fill: C.ink }),
        { o: sumO }
      );
    }
    out += pop(panel, t, 0.35, 960, 445);

    out += kidShow('B', t, 1710, 840, { s: 0.52, start: cue(3) + 0.5, n: 0, bubble: false });
    out += talkBubble('B', 1320, 725, 1650, 710, 36);
    return out;
  },
});

// ---------- 4. だるまが起き上がるひみつ（重心の図解） ----------
SCENES.push({
  id: 'daruma',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('だるまが なんかいでも おきあがる ひみつ', { fill: C.redUi, size: 36, pad: 36 }), t, 0.2, 960, 138);

    // 左：だるま実演ステージ（倒れてもぽよんと起きる物理アニメ）
    const showCut = prog(t, cue(1), 0.5) > 0.3;
    let rot = 0;
    const tRoll = t - cue(2);
    if (tRoll > 0) {
      if (tRoll < 2.2) {
        // 右へ大きく傾いてバネのように戻る
        const u = tRoll / 2.2;
        rot = 48 * Math.sin(u * Math.PI) * Math.cos(u * Math.PI * 1.5);
      } else if (tRoll < 4.5) {
        // 左へ傾いてバネのように戻る
        const u = (tRoll - 2.2) / 2.3;
        rot = -46 * Math.sin(u * Math.PI) * Math.cos(u * Math.PI * 1.5);
      } else {
        rot = Math.sin((tRoll - 4.5) * 4.5) * 8 * Math.exp(-(tRoll - 4.5) * 0.7);
      }
    } else {
      rot = Math.sin(t * 2.5) * 6;
    }

    let leftStage = card(760, 470, { stroke: C.redSoft, sw: 6 }) +
      `<line x1="-300" y1="128" x2="300" y2="128" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round"/>` +
      darumaSvg(0, 123, { s: 1.78, rot, cutaway: showCut, happy: Math.abs(rot) < 30 });
    // おもりの重力矢印（傾いたときに強調表示）
    if (showCut) {
      const rad = rot * Math.PI / 180;
      const wx = Math.sin(rad) * 30;
      const wy = 123 - Math.cos(rad) * 30;
      leftStage += arrow(wx, wy, wx, wy + 70, { color: C.blueUi, width: 9, head: 22, progress: prog(t, cue(1) + 0.5, 0.5) });
      leftStage += g(badge('おもりが したへ ひっぱる！', { fill: C.blueUi, size: 24, pad: 22 }), { x: 0, y: 192, o: prog(t, cue(1) + 0.6, 0.4) });
    }
    out += pop(leftStage, t, 0.35, 560, 435);

    // 右：しくみ解説カード
    let rightCard = card(740, 470, { stroke: C.line, sw: 4 }) +
      g(badge('おきあがる 3ステップ', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -168 });
    const steps = [
      { y: -68, col: C.redUi, bg: C.redSoft, title: '① おしりの下に「おもり」', desc: 'したの ほうが ずっしり おもいよ', st: cue(1) },
      { y: 46, col: C.blueUi, bg: C.blueSoft, title: '② ゴロンと たおれても…', desc: 'おもりが じゅうりょくで 下に ひっぱる！', st: cue(2) },
      { y: 160, col: C.accent, bg: C.accentSoft, title: '③ ぽよん！と もとどおり', desc: 'なんかい たおれても まっすぐ おきるよ', st: cue(2) + 2.0 },
    ];
    steps.forEach(st => {
      const o = prog(t, st.st, 0.45);
      rightCard += g(
        `<rect x="-320" y="${st.y - 44}" width="640" height="92" rx="22" fill="${st.bg}" stroke="${st.col}" stroke-width="3"/>` +
        text(-290, st.y - 11, st.title, { size: 30, w: 900, fill: st.col, anchor: 'start' }) +
        text(-290, st.y + 23, st.desc, { size: 24, w: 700, fill: C.ink, anchor: 'start' }),
        { o }
      );
    });
    out += pop(rightCard, t, cue(1) - 0.1, 1360, 435);

    out += kidShow('S', t, 195, 865, { s: 0.48, start: cue(2) + 1.0, n: 0, bubble: false });
    out += talkBubble('S', 540, 760, 270, 755, 36);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（おとなも「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 34 }), t, 0.2, 960, 145);

    // 左カード：7と8は「とても たくさん」の意味
    const leftCard = card(730, 445, { stroke: C.goldSoft, sw: 6 }) +
      g(badge('むかしの かず の ひみつ', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      text(0, -68, '「七」や「八」＝ とても たくさん！', { size: 36, w: 900, fill: C.ochre }) +
      `<rect x="-295" y="-12" width="275" height="110" rx="20" fill="${C.blueSoft}"/>` +
      text(-158, 24, '七色のにじ', { size: 30, w: 900, fill: C.blueUi }) +
      text(-158, 66, 'たくさんの いろ', { size: 22, w: 700, fill: C.muted }) +
      `<rect x="20" y="-12" width="275" height="110" rx="20" fill="${C.accentSoft}"/>` +
      text(158, 24, '八百屋（やおや）', { size: 30, w: 900, fill: C.accent }) +
      text(158, 66, 'たくさんの やさい', { size: 22, w: 700, fill: C.muted }) +
      text(0, 152, 'なんかい しっぱいしても なんどでも！', { size: 28, w: 900, fill: C.redUi });
    out += pop(leftCard, t, 0.4, 540, 455);

    // 右カード：福島・会津の「起き上がり小法師」
    const rightCard = card(730, 445, { stroke: C.redSoft, sw: 6 }) +
      g(badge('にほんの えんぎもの', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      darumaSvg(-150, 26, { s: 0.86, rot: Math.sin(t * 3) * 10 }) +
      darumaSvg(0, 34, { s: 0.68, rot: -Math.sin(t * 3 + 1) * 12 }) +
      darumaSvg(130, 34, { s: 0.68, rot: Math.sin(t * 3 + 2) * 10 }) +
      rubyText(0, 128, '起き上がり小法師', 'おきあがり こぼし', { size: 36, rubySize: 20, fill: C.ink }) +
      text(0, 182, 'ふくしま県 会津で 400ねん以上 つたわる おまもり', { size: 23, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2), 1370, 455);

    out += kidShow('K', t, 1730, 845, { s: 0.60, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1315, 735, 1660, 725, 36);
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
      let a = pop(card(1380, 190) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconBabyStand(-450, 4, 0.9) +
        text(-348, 2, 'さいしょに 1かい もう 立って いるから', { size: 48, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['さいしょの 1かいを たす', C.gold], ['だるまの ように おきる', C.redUi], ['なんどでも チャレンジ！', C.accent]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'うまく いかなくても、にっこり もう1かい ちょうせんしよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1
      b += pop(card(660, 360, { stroke: C.blueSoft, sw: 6 }) +
        iconJumpRope(0, -64, 1.15) +
        text(0, 46, '① できなくても もう1かい！', { size: 36, w: 900, fill: C.ink }) +
        text(0, 108, 'じてんしゃ・なわとび・くつひも むすび', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.2, 575, 480);
      // チャレンジカード2
      b += pop(card(660, 360, { stroke: C.redSoft, sw: 6 }) +
        darumaSvg(0, -12, { s: 0.78, rot: Math.sin(t * 4) * 14 }) +
        text(0, 46, '② 「だるまさん パワー！」で 立つ', { size: 34, w: 900, fill: C.ink }) +
        text(0, 108, 'ころんでも にっこり たちあがろう！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 1345, 480);
      b += kidShow('S', t, 155, 835, { s: 0.46, start: cue(1) + 0.7, n: 0, pose: 'wave', eyes: 'smile', bubble: false });
      b += kidShow('B', t, 1765, 835, { s: 0.46, start: cue(2) + 0.3, n: 1, pose: 'cheer', eyes: 'smile', bubble: false });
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
    out += g(badge(EPISODE_NO + ' ｜ ななころびやおき', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
