// ------------------------------------------------------------
// かさ の ひみつ（深掘り図解版：和傘のえごま油防水・こうもり傘・日本発ビニール傘）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 和傘（蛇の目傘）イラスト
function wagasaSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -88 10 L 0 -58 L 88 10 Z" fill="#d95d39" stroke="#7a2c17" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -64 -9 L 0 -58 L 64 -9 L 48 10 L -48 10 Z" fill="#fffaf0"/>
    <path d="M -32 -33 L 0 -58 L 32 -33 L 22 10 L -22 10 Z" fill="#d95d39"/>
    <line x1="0" y1="-58" x2="-44" y2="10" stroke="#7a2c17" stroke-width="2.5"/>
    <line x1="0" y1="-58" x2="0" y2="10" stroke="#7a2c17" stroke-width="2.5"/>
    <line x1="0" y1="-58" x2="44" y2="10" stroke="#7a2c17" stroke-width="2.5"/>
    <line x1="0" y1="10" x2="0" y2="76" stroke="#855a2c" stroke-width="8" stroke-linecap="round"/>
  </g>`;
}

// こうもり傘（洋傘）イラスト
function komoriGasaSvg(x, y, s = 1, clear = false) {
  const fill = clear ? '#e8f5fc' : '#2b3440';
  const op = clear ? '0.62' : '1';
  const str = clear ? '#4f9dc7' : '#181d24';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -84 12 A 84 68 0 0 1 84 12 Q 56 0 28 12 Q 0 0 -28 12 Q -56 0 -84 12 Z" fill="${fill}" fill-opacity="${op}" stroke="${str}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 0 -56 Q -28 -24 -28 12 M 0 -56 Q 28 -24 28 12" fill="none" stroke="${str}" stroke-width="2.5"/>
    <path d="M 0 8 L 0 64 A 14 14 0 0 1 -28 64" fill="none" stroke="#5c391e" stroke-width="7" stroke-linecap="round"/>
  </g>`;
}

function qPasteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-20" width="64" height="58" rx="12" fill="#fffdf6" stroke="${C.blueUi}" stroke-width="4"/>
    <text x="0" y="14" font-size="22" font-weight="900" fill="${C.blueUi}" text-anchor="middle">のり</text>
  </g>`;
}
function qOilIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -44 C 24 -12 34 6 34 22 A 34 34 0 1 1 -34 22 C -34 6 -24 -12 0 -44 Z" fill="#f5ca45" stroke="#a67717" stroke-width="4"/>
    <text x="0" y="24" font-size="22" font-weight="900" fill="#70441d" text-anchor="middle">油</text>
  </g>`;
}
function qHoneyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-18" width="64" height="58" rx="14" fill="#f2b830" stroke="#8f5c14" stroke-width="4"/>
    <rect x="-24" y="-32" width="48" height="16" rx="4" fill="#8f5c14"/>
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
      g(badge('きょうの どうぐ・かがく', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'かさ の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '和紙なのに雨がしみないワザ＆日本発ビニール傘！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 390, { fill: '#f3fafe', stroke: '#b8ddf0', sw: 4, rx: 32 }) +
      wagasaSvg(-410, -8, 1.32) +
      ctext(-410, 128, '江戸の和傘（和紙なのに防水！）', { size: 24, w: 900, fill: C.redUi }) +
      arrow(-240, -14, -130, -14, { color: C.ochre, width: 9, head: 22, progress: eo(prog(t, 0.9, 0.7)) }) +
      komoriGasaSvg(0, -8, 1.32, false) +
      ctext(0, 128, '幕末の「こうもり傘」', { size: 24, w: 900, fill: C.ink }) +
      arrow(135, -14, 245, -14, { color: C.blueUi, width: 9, head: 22, progress: eo(prog(t, 1.5, 0.7)) }) +
      komoriGasaSvg(410, -8, 1.32, true) +
      ctext(410, 128, '1958年・日本発ビニール傘！', { size: 24, w: 900, fill: C.blueUi }),
      { x: 960, y: 515, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('S', t, 1735, 985, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('S', 1300, 790, 1690, 800, 26);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：和紙の「和傘」が雨をはじくため何を塗った？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qPasteIcon, title: 'お米の真っ白な「のり」', sub: 'のりで紙をコーティング？', col: C.blueUi },
      { n: '2', icon: qOilIcon, title: '植物の「えごま油」などの油', sub: '水と油ははじきあう！？', col: C.redUi },
      { n: '3', icon: qHoneyIcon, title: 'あまい「はちみつ」', sub: 'とろっと雨をはじく？', col: C.ochre },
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

// ---------- 4. ヒミツ①：日よけ→和紙＋えごま油防水（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：和紙なのに防水！「えごま油」×「竹の折り紙力学」', { fill: C.blueUi, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① えごま油・きり油で完全防水！', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      wagasaSvg(-95, -18, 1.2) +
      qOilIcon(110, -24, 1.15) +
      ctext(0, 128, '和紙に植物の油をしみこませて水をはじく！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 184, '大昔の日よけから、江戸で雨の道具へ大進化！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 440, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 竹の骨40本がピタッとたたまる技！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        wagasaSvg(0, -18, 1.35) +
        ctext(0, 128, 'しなる竹の骨を細く割って折り紙みたいに収納', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 184, '雨粒が和紙をたたく音も美しい伝統工芸だよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 440, s: kR }
      );
    }
    o += kidShow('K', t, 200, 975, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return o;
  }
});

// ---------- 5. ヒミツ②：和傘 vs こうもり傘（types） ----------
SCENES.push({
  id: 'types',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：和傘 vs 幕末に伝わった「こうもり傘」の違い！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
      g(badge('日本の和傘（番傘・蛇の目傘）', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      wagasaSvg(0, -18, 1.4) +
      ctext(0, 128, '竹の骨が約40本！ 和紙＋えごま油', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 184, '骨が多いから風を受けても美しい丸みになるよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 440, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
        g(badge('西洋の洋傘（こうもり傘）', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        komoriGasaSvg(0, -18, 1.4, false) +
        ctext(0, 128, '黒い布＋8本の鉄骨＝コウモリの羽そっくり！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 184, '軽くて丈夫で、あっという間に全国へ広まったよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 440, s: kR }
      );
    }
    o += kidShow('B', t, 1735, 975, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：日本発ビニール傘！） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：透明「ビニール傘」は1958年の日本発明！', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 1958年・東京で世界初誕生！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      komoriGasaSvg(0, -18, 1.45, true) +
      ctext(0, 128, '前がよく見えるから人ごみでもぶつかりにくい！', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, 184, '東京オリンピックをきっかけに世界へ広まったよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 雨の日の安全を守る日本の工夫', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        wagasaSvg(-115, -18, 1.05) +
        komoriGasaSvg(115, -18, 1.05, true) +
        ctext(0, 128, '子ども用の透明窓つき傘もこのアイデアから！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 184, '伝統の和傘からハイテク傘までずっと進化中だね', { size: 23, w: 700, fill: C.muted }),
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
        qOilIcon(-345, 0, 1.05) +
        text(-170, -18, '植物からしぼった「えごま油」などの油', { size: 40, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '水と油の科学で和紙の和傘を防水にしたよ！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['和紙＋えごま油防水', C.ochre],
        ['幕末のこうもり傘', C.blueUi],
        ['ビニール傘は日本発', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 傘のしくみ探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 下から骨の「関節」を観察しよう！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          komoriGasaSvg(0, -14, 1.35, true) +
          ctext(0, 152, 'ゆっくり開いて骨が連動するしくみを見よう！', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 骨の本数を数えてみよう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -172 }) +
          wagasaSvg(0, -14, 1.3) +
          ctext(0, 152, '自分の傘は8本？16本？和傘は40本もあるよ', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('かさ の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
