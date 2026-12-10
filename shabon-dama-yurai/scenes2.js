// ------------------------------------------------------------
// しゃぼんだま の ひみつ（深掘り図解版：表面張力・光の干渉・サボン語源）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 虹色シャボン玉イラスト
function bubbleOrbSvg(x, y, r = 56, t = 0) {
  const dy = Math.sin(t * 2.2 + x * 0.01) * 7;
  return `<g transform="translate(${x} ${(y + dy).toFixed(1)})">
    <circle cx="0" cy="0" r="${r}" fill="#e9f6fc" fill-opacity="0.72" stroke="#69b5db" stroke-width="4.5"/>
    <path d="M ${(-r*0.72).toFixed(1)} ${(-r*0.2).toFixed(1)} A ${r*0.8} ${r*0.8} 0 0 1 ${(r*0.35).toFixed(1)} ${(-r*0.72).toFixed(1)}" fill="none" stroke="#f79bb6" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
    <path d="M ${(r*0.72).toFixed(1)} ${(r*0.18).toFixed(1)} A ${r*0.8} ${r*0.8} 0 0 1 ${(-r*0.3).toFixed(1)} ${(r*0.74).toFixed(1)}" fill="none" stroke="#7dd19d" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
    <path d="M ${(-r*0.58).toFixed(1)} ${(r*0.48).toFixed(1)} A ${r*0.8} ${r*0.8} 0 0 1 ${(-r*0.75).toFixed(1)} ${(-r*0.15).toFixed(1)}" fill="none" stroke="#f5ca45" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    <ellipse cx="${(-r*0.34).toFixed(1)}" cy="${(-r*0.36).toFixed(1)}" rx="${(r*0.22).toFixed(1)}" ry="${(r*0.12).toFixed(1)}" transform="rotate(-32 ${(-r*0.34).toFixed(1)} ${(-r*0.36).toFixed(1)})" fill="#fff" opacity="0.92"/>
  </g>`;
}

// 四角いわっかイラスト
function squareWandSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="36" x2="0" y2="92" stroke="#4f9dc7" stroke-width="9" stroke-linecap="round"/>
    <rect x="-44" y="-52" width="88" height="88" rx="8" fill="#dceef7" fill-opacity="0.5" stroke="#4f9dc7" stroke-width="8"/>
  </g>`;
}

function qBreathIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-30" cy="0" r="24" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3.5"/>
    <path d="M 4 -12 Q 26 -18 46 -8 M 4 0 Q 28 0 50 4 M 4 12 Q 24 18 42 14" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}
function qTensionIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${bubbleOrbSvg(0, 0, 34, 0)}
    <path d="M -54 0 L -38 0 M 54 0 L 38 0 M 0 -54 L 0 -38 M 0 54 L 0 38" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function qWindTrimIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -52 -16 Q -8 -36 32 -12 M -44 12 Q 4 -6 46 18" fill="none" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="22" fill="#e9f6fc" stroke="#69b5db" stroke-width="3.5"/>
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
      g(badge('きょうの かがく・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'しゃぼんだま の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '四角いわっかで吹いても かならず丸くなる！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#f3fafe', stroke: '#b8ddf0', sw: 4, rx: 32 }) +
      squareWandSvg(-360, -10, 1.45) +
      ctext(-360, 136, '四角や三角のわっかで吹いても…', { size: 25, w: 900, fill: C.blueUi }) +
      arrow(-175, -10, 175, -10, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('ぜんぶ まんまる＆虹色！', { fill: C.redUi, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -74 }) +
      bubbleOrbSvg(350, -16, 98, t) +
      bubbleOrbSvg(495, -82, 42, t + 1) +
      ctext(360, 136, '絶対「まんまる球」になるふしぎ！', { size: 25, w: 900, fill: C.accent }),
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
    o += g(badge('3たくクイズ：四角いわっかで吹いても、まんまるになるわけは？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qBreathIcon, title: '吹く息の形が丸いから', sub: '口が丸いから丸くなる？', col: C.blueUi },
      { n: '2', icon: qTensionIcon, title: '膜が一番小さく縮むチカラのせい', sub: '表面張力（ひょうめんちょうりょく）！？', col: C.redUi },
      { n: '3', icon: qWindTrimIcon, title: '空の風が角をけずるから', sub: '飛ぶうちに丸く削れる？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 22, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：表面張力×光の干渉（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：丸くなる「表面張力」× 虹色の「光の干渉」', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 表面張力（一番小さく縮む力）', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      bubbleOrbSvg(0, -24, 78, t) +
      arrow(-145, -24, -92, -24, { color: C.redUi, width: 8, head: 18 }) +
      arrow(145, -24, 92, -24, { color: C.redUi, width: 8, head: 18 }) +
      arrow(0, -145, 0, -108, { color: C.redUi, width: 8, head: 18 }) +
      arrow(0, 98, 0, 62, { color: C.redUi, width: 8, head: 18 }) +
      ctext(0, 134, '全方向からギュッと縮む→最小面積の「球」に！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 188, 'だから四角いわっかでも絶対まんまるになるよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('② 光の干渉（表と裏の反射が重なる！）', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        // 薄膜の断面と2本の反射光
        `<rect x="-240" y="-42" width="480" height="46" rx="10" fill="#d8effa" stroke="#69b5db" stroke-width="3.5"/>` +
        `<text x="0" y="-18" font-size="22" font-weight="900" fill="${C.blueUi}" text-anchor="middle" dominant-baseline="middle">ごく薄い石けんの膜（表と裏）</text>` +
        arrow(-160, -112, -60, -44, { color: C.gold, width: 8, head: 18 }) +
        arrow(-60, -44, 65, -112, { color: C.redUi, width: 8, head: 18 }) +
        arrow(-30, 4, 125, -108, { color: C.accent, width: 8, head: 18 }) +
        ctext(0, 118, '表と裏ではね返った光がぶつかって虹色に！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 174, '膜が薄くなり透明に見えたら割れる1秒前だよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: kR }
      );
    }
    o += kidShow('K', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return o;
  }
});

// ---------- 5. ヒミツ②：ポルトガル語「サボン」＆江戸のムクロジ（etymology） ----------
SCENES.push({
  id: 'etymology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：名前の由来はポルトガル語「サボン」＆江戸の木の実！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① 400年前の南蛮貿易で伝来！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      `<rect x="-250" y="-70" width="500" height="114" rx="22" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>` +
      ctext(0, -28, 'ポルトガル語「sabão（サボン）」', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 18, '→ にほんご「しゃぼん（石けん）」！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 128, '石けんで作る玉だから「しゃぼん玉」に！', { size: 29, w: 900, fill: C.ink }) +
      ctext(0, 182, 'パンやカステラと同じ時期に海をこえてきた言葉', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 江戸時代の「しゃぼん玉売り」', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        `<circle cx="-85" cy="-20" r="34" fill="#c99e56" stroke="#7a5722" stroke-width="4"/>
         <circle cx="-42" cy="-2" r="28" fill="#b88c44" stroke="#7a5722" stroke-width="4"/>` +
        bubbleOrbSvg(95, -24, 56, t) +
        ctext(0, 128, '木の実「ムクロジ」の天然あわで飛ばした！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 182, '昔は石けんが高価だったから自然の知恵を使ったよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：割れにくいスーパー液＆凍るシャボン玉！', { fill: C.ochre, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('① 砂糖やグリセリンで割れにくく！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      bubbleOrbSvg(0, -28, 72, t) +
      ctext(0, 120, '水分の蒸発をおさえて丈夫な膜に！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 178, '手袋の上でぽよんと弾むシャボン玉も作れるよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
        g(badge('② マイナス10℃以下の「凍るシャボン玉」', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        `<circle cx="0" cy="-28" r="70" fill="#eef9ff" stroke="${C.blueUi}" stroke-width="5"/>
         <path d="M 0 -76 L 0 20 M -48 -28 L 48 -28 M -34 -62 L 34 6 M 34 -62 L -34 6" stroke="#77bde3" stroke-width="4" stroke-linecap="round"/>` +
        ctext(0, 120, '氷の結晶がスッと広がる雪の魔法！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 178, '冬の北海道や雪国で見られる幻想的な科学現象', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: k2 }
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
        qTensionIcon(-345, 0, 1.0) +
        text(-170, -18, '石けんの膜が一番小さく縮むチカラのせい', { size: 39, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '表面張力で球になり、光の干渉で虹色に光る！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['表面張力でまんまる', C.blueUi],
        ['光の干渉で虹色', C.redUi],
        ['語源はポルトガル語サボン', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ シャボン玉科学実験をしよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 四角いわっかで本当に丸くなるか実験！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -172 }) +
          squareWandSvg(-140, -16, 1.15) +
          arrow(-45, -16, 45, -16, { color: C.redUi, width: 9, head: 22 }) +
          bubbleOrbSvg(145, -16, 62, t) +
          ctext(0, 152, '三角や星形でも試してみるとおもしろいよ！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 割れる1秒前の「透明サイン」を観察！', { fill: C.redUi, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -172 }) +
          bubbleOrbSvg(-115, -16, 56, t) +
          arrow(-25, -16, 45, -16, { color: C.blueUi, width: 9, head: 22 }) +
          `<circle cx="135" cy="-16" r="56" fill="none" stroke="#b5c7d4" stroke-width="3.5" stroke-dasharray="8 6"/>` +
          ctext(0, 152, '虹色がスッと消えたらパチンと割れる合図！', { size: 26, w: 800, fill: C.redUi }),
          { x: 1395, y: 475, s: kR }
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
    out += g(badge('しゃぼんだま の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
