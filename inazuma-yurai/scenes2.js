// ------------------------------------------------------------
// いなずま の ひみつ（深掘り図解版：雷の窒素固定・稲の妻語源・安全ルール）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 雷雲→稲妻→田んぼ（天然肥料）サイクル図解
function lightningCycleSvg(x, y, t, s = 1) {
  const flash = 0.65 + 0.35 * Math.abs(Math.sin(t * 4.5));
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-310" y="-175" width="620" height="350" rx="28" fill="#23334d" stroke="#53729e" stroke-width="4"/>
    <!-- 雷雲 -->
    <ellipse cx="-20" cy="-108" rx="115" ry="38" fill="#5b6d8a"/>
    <ellipse cx="55" cy="-100" rx="85" ry="32" fill="#4f617d"/>
    <!-- イナズマ -->
    <polygon points="10,-80 -32,-12 4,-12 -24,62 42,-28 6,-28 38,-80" fill="#ffd94a" opacity="${flash.toFixed(2)}"/>
    <!-- 空気の窒素→肥料ラベル -->
    <rect x="-280" y="-44" width="215" height="62" rx="14" fill="#324a6e" stroke="#85bfe0" stroke-width="3"/>
    <text x="-172" y="-18" font-size="20" font-weight="900" fill="#a8d8f7" text-anchor="middle">空気の約8割＝窒素</text>
    <text x="-172" y="6" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">雷の電気で変身！</text>
    <rect x="65" y="-44" width="215" height="62" rx="14" fill="#2b5c49" stroke="#7fd4ae" stroke-width="3"/>
    <text x="172" y="-18" font-size="20" font-weight="900" fill="#9ff0ca" text-anchor="middle">天然の肥料（硝酸）</text>
    <text x="172" y="6" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">雨と一緒に田んぼへ！</text>
    <!-- 田んぼと黄金の稲穂 -->
    <rect x="-290" y="95" width="580" height="64" rx="16" fill="#4f8f54"/>
    <path d="M -210 112 Q -195 62 -170 74 M -120 112 Q -105 62 -80 74 M -30 112 Q -15 62 10 74 M 60 112 Q 75 62 100 74 M 150 112 Q 165 62 190 74" fill="none" stroke="#f5ca45" stroke-width="7" stroke-linecap="round"/>
  </g>`;
}

// 黄金の稲穂イラスト
function riceEarSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 52 Q -14 -24 28 -48" fill="none" stroke="#c99527" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="4" cy="-26" rx="14" ry="8" transform="rotate(-35 4 -26)" fill="#f5ca45" stroke="#a67717" stroke-width="2.5"/>
    <ellipse cx="22" cy="-38" rx="14" ry="8" transform="rotate(-20 22 -38)" fill="#f5ca45" stroke="#a67717" stroke-width="2.5"/>
    <ellipse cx="28" cy="-16" rx="14" ry="8" transform="rotate(15 28 -16)" fill="#f5ca45" stroke="#a67717" stroke-width="2.5"/>
    <ellipse cx="-6" cy="-4" rx="14" ry="8" transform="rotate(-40 -6 -4)" fill="#f5ca45" stroke="#a67717" stroke-width="2.5"/>
    <ellipse cx="14" cy="4" rx="14" ry="8" transform="rotate(10 14 4)" fill="#f5ca45" stroke="#a67717" stroke-width="2.5"/>
  </g>`;
}

function qSoundGrowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${riceEarSvg(16, 4, 0.85)}
    <path d="M -42 -14 Q -24 0 -42 14 M -26 -24 Q -4 0 -26 24" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function qFertilizerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-46 -22,-4 2,-4 -14,38 26,-16 2,-16 20,-46" fill="#f5ca45" stroke="#b58318" stroke-width="3"/>
    <circle cx="-36" cy="14" r="10" fill="#4f9dc7"/><circle cx="34" cy="18" r="10" fill="#5da657"/>
  </g>`;
}
function qNightSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-4" r="36" fill="#23334d"/>
    <polygon points="4,-28 -14,2 2,2 -10,28 18,-6 2,-6 14,-28" fill="#ffd94a"/>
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
      g(badge('きょうの しぜん・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'いなずま（稲妻）の ひみつ', { size: 54, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 72, '雷が鳴るとお米が育つって、科学的にホント！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 192, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 390, { fill: '#23334d', stroke: '#53729e', sw: 5, rx: 32 }) +
      `<polygon points="-370,-120 -420,-20 -376,-20 -408,76 -324,-38 -368,-38 -332,-120" fill="#ffd94a"/>` +
      ctext(-360, 128, '秋の空にピカッと雷！', { size: 26, w: 900, fill: '#ffd97a' }) +
      arrow(-195, -10, 195, -10, { color: '#7fd4ae', width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('昔の言い伝えが科学で大正解！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -74 }) +
      riceEarSvg(340, -14, 1.65) +
      riceEarSvg(430, -4, 1.4) +
      ctext(380, 128, '田んぼのお米がぐんぐん豊作に！', { size: 25, w: 900, fill: '#9ff0ca' }),
      { x: 960, y: 525, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 192, s: kQ });
    o += kidShow('S', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('S', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：雷が多い年にお米がよく育つ科学的なわけは？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qSoundGrowIcon, title: '雷の大きな音で稲が伸びる', sub: 'ドーンとびっくりして成長？', col: C.blueUi },
      { n: '2', icon: qFertilizerIcon, title: '空気が「天然の肥料」に変わる', sub: '雷の電気×雨で田んぼへ！？', col: C.redUi },
      { n: '3', icon: qNightSunIcon, title: '雷の光で夜も光合成する', sub: 'ピカッと太陽のかわり？', col: C.ochre },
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

// ---------- 4. ヒミツ①：雷の電気で窒素固定（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：雷のすごい電気で空気の窒素が「天然の肥料」に変身！', { fill: C.blueUi, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kOrb = back(clamp((t - cue(0)) / 0.5));
    o += g(lightningCycleSvg(0, 0, t, 1.18), { x: 600, y: 440, s: Math.max(kOrb, 0.001) });

    const kR = back(clamp((t - cue(1)) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(680, 440, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('空の化学工場「窒素固定」', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -165 }) +
        ctext(0, -56, '① 空気の約8割は「窒素（ちっそ）」', { size: 29, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '② 雷の電気で「硝酸イオン（肥料）」に変身！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 88, '③ 雨にとけて田んぼへ降りそそぐ！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 154, 'だから雷の多い年は本当にお米がよく育つんだ！', { size: 23, w: 700, fill: C.muted }),
        { x: 1410, y: 440, s: kR }
      );
    }
    o += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return o;
  }
});

// ---------- 5. ヒミツ②：昔の観察力が生んだ語源「稲のつま」（etymology） ----------
SCENES.push({
  id: 'etymology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：現代化学を知らない昔の人が見抜いた「稲のつま」！', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 480, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① 古語「つま」＝大切なパートナー', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -182 }) +
      `<rect x="-325" y="-72" width="650" height="114" rx="22" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>` +
      ctext(0, -30, '稲（いね）＋ 夫・妻（つま＝パートナー）', { size: 26, w: 900, fill: C.ink }) +
      ctext(0, 16, '→ 稲を実らせる「いなづま（稲妻）」！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 122, '昔は夫も妻もまとめて「つま」と呼んだよ', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 176, '雷と稲が結ばれてお米が実ると考えたんだね', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 435, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 480, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 観察だけで科学の大正解へ！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -182 }) +
        riceEarSvg(-95, -24, 1.3) +
        `<polygon points="78,-78 46,-18 76,-18 54,40 112,-34 80,-34 104,-78" fill="#f5ca45" stroke="#b58318" stroke-width="3"/>` +
        ctext(0, 122, '何百年もの田んぼ観察が生んだすごい言葉！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 176, '身近な漢字には昔の人の発見が詰まっているよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 435, s: kR }
      );
    }
    o += kidShow('B', t, 1735, 965, { s: 0.46, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('B', 1310, 775, 1695, 795, 25);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：「かみなり」の語源＆安全な避難ルール！', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('①「かみなり」＝「神鳴り（神が鳴る）」', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      `<circle cx="0" cy="-28" r="56" fill="#d95d39" stroke="#7a2c17" stroke-width="5"/>
       <circle cx="0" cy="-28" r="42" fill="#f7e7c8"/>
       <circle cx="-12" cy="-28" r="7" fill="#1e1d19"/><circle cx="12" cy="-28" r="7" fill="#1e1d19"/>` +
      ctext(0, 118, '雲の上で雷神さまが太鼓をドンドン！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 176, '自然の大きな力を神さまの姿にたとえたんだね', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('② 雷が鳴ったらすぐ建物や車の中へ！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        tree(-145, 22, 1.35, '#4f8f54') +
        cross(-145, -24, 1.4, C.redUi) +
        house(130, 26, 1.35, '#fffdf6', C.accent) +
        checkMark(130, -48, 1.4, C.accent) +
        ctext(0, 118, '高い木の下は危険！すぐ屋内へ避難しよう', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 176, 'ゴロゴロ聞こえたら安全第一で行動してね！', { size: 23, w: 700, fill: C.muted }),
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
        qFertilizerIcon(-345, 0, 1.05) +
        text(-170, -18, '雷の電気で空気が「天然の肥料」に変わるから', { size: 37, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '昔の言い伝え「稲妻」は科学的に大正解だった！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['雷の電気で窒素固定', C.blueUi],
        ['雨で田んぼへ天然肥料', C.accent],
        ['稲のパートナー＝稲妻', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 安全な室内で雷探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 安全な建物の中で秒数を数えよう！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          house(0, 54, 1.18, '#eef7f1', C.accent) +
          ctext(0, 152, 'ピカッ→ゴロゴロの秒数で雷の距離がわかるよ', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('②「空で天然肥料ができた！」と想像しよう', { fill: C.redUi, color: '#fff', size: 26, pad: 18 }), { x: 0, y: -172 }) +
          riceEarSvg(0, -14, 1.55) +
          ctext(0, 152, 'おいしいお米を育てる自然のチカラを感じてね', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('いなずま の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
