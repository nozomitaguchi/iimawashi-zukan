// ------------------------------------------------------------
// はなび の ひみつ（深掘り図解版：割玉断面・炎色反応・玉屋鍵屋・音速）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 夜空の大輪花火イラスト
function fireworkBurstSvg(x, y, r = 82, col1 = '#ff6b6b', col2 = '#ffd93d', t = 0) {
  const k = 0.78 + 0.22 * Math.sin(t * 2.5);
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30) * Math.PI / 180;
    const x1 = Math.cos(a) * r * 0.32 * k, y1 = Math.sin(a) * r * 0.32 * k;
    const x2 = Math.cos(a) * r * k, y2 = Math.sin(a) * r * k;
    rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 2 ? col1 : col2}" stroke-width="5.5" stroke-linecap="round"/>`;
    rays += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="${i % 2 ? col1 : col2}"/>`;
  }
  return `<g transform="translate(${x} ${y})">${rays}<circle cx="0" cy="0" r="10" fill="#fff"/></g>`;
}

// 花火玉（割玉）断面図
function shellCrossSvg(x, y, s = 1) {
  let starsDot = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30) * Math.PI / 180;
    const sx = Math.cos(a) * 52, sy = Math.sin(a) * 52;
    const col = i % 3 === 0 ? '#ff6b6b' : i % 3 === 1 ? '#57b8ff' : '#ffd93d';
    starsDot += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="9" fill="${col}" stroke="#fff" stroke-width="2"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="76" fill="#d9c096" stroke="#7a5932" stroke-width="6"/>
    <circle cx="0" cy="0" r="64" fill="#3a3f4a"/>
    <circle cx="0" cy="0" r="34" fill="#635a52"/>
    <text x="0" y="2" font-size="18" font-weight="900" fill="#ffd97a" text-anchor="middle" dominant-baseline="middle">割薬</text>
    ${starsDot}
  </g>`;
}

function qPaintIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="46" ry="34" fill="#f2dfc0" stroke="#9e7a48" stroke-width="4"/>
    <circle cx="-18" cy="-8" r="10" fill="#e05a47"/><circle cx="10" cy="-14" r="10" fill="#4f9dc7"/><circle cx="22" cy="8" r="10" fill="#5da657"/><circle cx="-10" cy="14" r="10" fill="#f2b830"/>
  </g>`;
}
function qMetalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-50" y="8" width="100" height="34" rx="8" fill="#47505c"/>
    <circle cx="-26" cy="-12" r="14" fill="#e05a47"/><circle cx="0" cy="-24" r="16" fill="#4f9dc7"/><circle cx="28" cy="-12" r="14" fill="#5da657"/>
    <text x="0" y="28" font-size="18" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">金属の粉</text>
  </g>`;
}
function qLightBeamIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,30 -44,-36 44,-36" fill="#ffd966" opacity="0.45"/>
    <rect x="-24" y="22" width="48" height="22" rx="6" fill="#3a3f4a"/>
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
      g(badge('きょうの かがく・なつ', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'はなび の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '赤や青の光は「金属」を燃やしてるってホント！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 192, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#1b2538', stroke: '#4c6790', sw: 5, rx: 32 }) +
      fireworkBurstSvg(-390, -24, 96, '#ff6b6b', '#ffd93d', t) +
      fireworkBurstSvg(0, -40, 108, '#57b8ff', '#9bf6ff', t + 0.8) +
      fireworkBurstSvg(390, -24, 96, '#70e088', '#ffd93d', t + 1.6) +
      ctext(-390, 130, '赤（ストロンチウム）', { size: 24, w: 900, fill: '#ff9b9b' }) +
      ctext(0, 130, '青（銅の仲間！）', { size: 25, w: 900, fill: '#8fd3ff' }) +
      ctext(390, 130, '緑（バリウム）', { size: 24, w: 900, fill: '#98f0aa' }),
      { x: 960, y: 520, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 190, s: kQ });
    o += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('B', 1320, 815, 1695, 825, 25);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：花火の赤や青の鮮やかな光は何を燃やしてる？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qPaintIcon, title: '絵の具や食紅を混ぜている', sub: 'カラフルなインクで着色？', col: C.blueUi },
      { n: '2', icon: qMetalIcon, title: '銅などの「金属の粉」を燃やす', sub: '金属ごとの炎色反応！？', col: C.redUi },
      { n: '3', icon: qLightBeamIcon, title: '下からカラフルなライトを当てる', sub: 'スポットライトで照らす？', col: C.ochre },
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

// ---------- 4. ヒミツ①：割玉の断面図×金属の炎色反応（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：丸く開く「割玉」の断面図 × 金属の炎色反応！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 120, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① 花火玉（割玉）の中身', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      shellCrossSvg(-125, -20, 1.1) +
      arrow(-18, -20, 48, -20, { color: C.redUi, width: 9, head: 22 }) +
      `<circle cx="155" cy="-20" r="82" fill="#1b2538"/>` +
      fireworkBurstSvg(155, -20, 68, '#ff6b6b', '#57b8ff', t) +
      ctext(0, 128, '外周に「星」を均等に並べるから360°まんまる！', { size: 27, w: 900, fill: C.ink }) +
      ctext(0, 184, 'ハートやニコちゃんも星の並べ方でデザインするよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 430, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#1b2538', stroke: '#4c6790', sw: 4.5, rx: 30 }) +
        g(badge('② 金属の「炎色反応」カラー表', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        `<circle cx="-210" cy="-32" r="36" fill="#ff6b6b"/><text x="-210" y="-30" font-size="26" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">赤</text><text x="-210" y="32" font-size="18" font-weight="800" fill="#ffb8b8" text-anchor="middle">ストロンチウム</text>` +
        `<circle cx="-70" cy="-32" r="36" fill="#f5ca45"/><text x="-70" y="-30" font-size="26" font-weight="900" fill="#1e1d19" text-anchor="middle" dominant-baseline="middle">黄</text><text x="-70" y="32" font-size="18" font-weight="800" fill="#ffe699" text-anchor="middle">ナトリウム</text>` +
        `<circle cx="70" cy="-32" r="36" fill="#5fd17a"/><text x="70" y="-30" font-size="26" font-weight="900" fill="#1e1d19" text-anchor="middle" dominant-baseline="middle">緑</text><text x="70" y="32" font-size="18" font-weight="800" fill="#b8f5c7" text-anchor="middle">バリウム</text>` +
        `<circle cx="210" cy="-32" r="36" fill="#57b8ff"/><text x="210" y="-30" font-size="26" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">青</text><text x="210" y="32" font-size="18" font-weight="800" fill="#b8e2ff" text-anchor="middle">銅（どう）</text>` +
        ctext(0, 128, '金属を燃やすと決まった色に光る科学！', { size: 29, w: 900, fill: '#ffd97a' }) +
        ctext(0, 184, '特に銅の「青色」は一番むずかしい職人の技だよ', { size: 23, w: 700, fill: '#d9eefc' }),
        { x: 1400, y: 430, s: kR }
      );
    }
    o += kidShow('K', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    o += talkBubble('K', 660, 795, 240, 805, 25);
    return o;
  }
});

// ---------- 5. ヒミツ②：江戸の隅田川「玉屋vs鍵屋」（edo） ----------
SCENES.push({
  id: 'edo',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：江戸の隅田川「たまや〜！かぎや〜！」のライバル物語', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#1b2538', stroke: '#4c6790', sw: 4.5, rx: 30 }) +
      g(badge('1733年・江戸の隅田川（両国川開き）', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      fireworkBurstSvg(-95, -55, 62, '#ffd93d', '#ff6b6b', t) +
      fireworkBurstSvg(95, -55, 62, '#57b8ff', '#70e088', t + 1) +
      `<rect x="-280" y="18" width="560" height="58" rx="14" fill="#2c4f78"/>` +
      ctext(0, 128, '災いを払い、みんなを元気にする祈りの花火！', { size: 28, w: 900, fill: '#ffd97a' }) +
      ctext(0, 184, 'これが今の日本の花火大会のルーツなんだよ', { size: 23, w: 700, fill: '#d9eefc' }),
      { x: 520, y: 430, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#fff8ec', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('二大花火師が技をきそった！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        `<rect x="-250" y="-76" width="215" height="126" rx="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>` +
        ctext(-142, -26, '鍵屋', { size: 42, w: 900, fill: C.blueUi }) +
        ctext(-142, 22, 'かぎや（元祖）', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, -14, 'VS', { size: 36, w: 900, fill: C.ochre }) +
        `<rect x="35" y="-76" width="215" height="126" rx="20" fill="#fdebf0" stroke="${C.redUi}" stroke-width="4"/>` +
        ctext(142, -26, '玉屋', { size: 42, w: 900, fill: C.redUi }) +
        ctext(142, 22, 'たまや（のれん分け）', { size: 20, w: 800, fill: C.ink }) +
        ctext(0, 128, '応援のかけ声が今も残る「たまや〜！かぎや〜！」', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 184, '切磋琢磨したから日本の花火は世界一になったんだ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 430, s: kR }
      );
    }
    o += kidShow('S', t, 1750, 965, { s: 0.44, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('S', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：光と音の速さ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：光と音の速さで「花火までの距離」がわかる！', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 光は一瞬！ 音は1秒に約340m', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      gaugeCompare(-270, -68, 540, [
        { label: '光の速さ（一瞬！）', val: 1.0, color: C.redUi, text: '秒速30万km' },
        { label: '音の速さ（ゆっくり）', val: 0.28, color: C.blueUi, text: '秒速340m' },
      ], eo(prog(t, cue(0), 1.0))) +
      ctext(0, 146, 'だからピカッと光ってから遅れてドーンと届く！', { size: 27, w: 900, fill: C.ink }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 距離の計算ワザ！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        `<rect x="-250" y="-76" width="500" height="122" rx="22" fill="#fff" stroke="${C.accent}" stroke-width="4"/>` +
        ctext(0, -32, 'ピカッ → 1・2・3秒 → ドーン！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 18, '340m × 3秒 ＝ 約 1キロ先！', { size: 32, w: 900, fill: C.redUi }) +
        ctext(0, 128, '秒数を数えるだけで打ち上げ場所がわかるよ', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 184, '夏の花火大会でぜひおうちの人と試してみてね', { size: 23, w: 700, fill: C.muted }),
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
        qMetalIcon(-345, 0, 1.0) +
        text(-170, -18, '銅などの「金属の粉」を燃やしている', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '炎色反応と割玉の工夫が生んだ夜空のアート！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['割玉で360°まんまる', C.ochre],
        ['金属の炎色反応', C.redUi],
        ['江戸の玉屋・鍵屋', C.blueUi],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 花火の距離当て探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#1b2538', stroke: '#4c6790', sw: 4.5, rx: 28 }) +
          g(badge('① 光ってから音まで秒数を数えよう！', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          fireworkBurstSvg(0, -18, 76, '#57b8ff', '#ffd93d', t) +
          ctext(0, 148, '3秒なら約1キロ、6秒なら約2キロ先！', { size: 27, w: 800, fill: '#ffd97a' }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 難しい「青色」を探してみよう！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          shellCrossSvg(0, -14, 1.05) +
          ctext(0, 148, '銅のきれいな青を見たら職人さんに拍手！', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('はなび の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
