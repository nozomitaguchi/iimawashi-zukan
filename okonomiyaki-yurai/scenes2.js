// ------------------------------------------------------------
// おこのみやき の ひみつ（深掘り図解版：400年進化・関西vs広島断面・かつお節科学）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 湯気アニメ
function steamSvg(x, y, t, s = 1) {
  let out = '';
  for (let i = -1; i <= 1; i++) {
    const dy = (t * 28 + (i + 1) * 14) % 34;
    const op = Math.sin((dy / 34) * Math.PI) * 0.65;
    out += `<path d="M ${(i * 26)} ${-dy.toFixed(1)} Q ${(i * 26 - 8)} ${(-dy - 14).toFixed(1)} ${(i * 26)} ${(-dy - 28).toFixed(1)}" fill="none" stroke="#c8b89d" stroke-width="4" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">${out}</g>`;
}

// お好み焼き大イラスト
function okonomiSvg(x, y, s = 1, t = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${steamSvg(0, -48, t, 1.0)}
    <ellipse cx="0" cy="24" rx="76" ry="26" fill="#44484d"/>
    <ellipse cx="0" cy="10" rx="68" ry="30" fill="#e5bd73" stroke="#9e6d2c" stroke-width="3.5"/>
    <ellipse cx="0" cy="4" rx="58" ry="23" fill="#6f361c"/>
    <path d="M -42 -2 Q -22 14 0 -4 Q 22 14 42 -2" fill="none" stroke="#fff6db" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M -36 10 Q -16 -4 6 10 Q 26 -4 40 8" fill="none" stroke="#fff6db" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-18" cy="-4" r="3.5" fill="#4f9952"/><circle cx="12" cy="4" r="3.5" fill="#4f9952"/><circle cx="24" cy="-6" r="3.5" fill="#4f9952"/>
  </g>`;
}

// 一銭洋食イラスト（うすい生地＋ねぎ＋ソース）
function issenSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="20" rx="72" ry="18" fill="#ebd5a0" stroke="#a68142" stroke-width="3.5"/>
    <ellipse cx="0" cy="16" rx="56" ry="12" fill="#7c3f21"/>
    <rect x="-26" y="10" width="12" height="5" rx="2" fill="#5ca85a"/>
    <rect x="6" y="12" width="12" height="5" rx="2" fill="#5ca85a"/>
    <rect x="-8" y="18" width="10" height="4" rx="2" fill="${C.redUi}"/>
    <circle cx="48" cy="-22" r="22" fill="${C.gold}" stroke="#9a7438" stroke-width="3"/>
    <text x="48" y="-20" font-size="18" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">1銭</text>
  </g>`;
}

// 関西混ぜ焼き vs 広島重ね焼き 断面図
function crossSectionSvg(x, y, mode = 'kansai', s = 1, lbl = true) {
  if (mode === 'kansai') {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-125" y="42" width="250" height="16" rx="6" fill="#44484d"/>
      <rect x="-108" y="-24" width="216" height="66" rx="24" fill="#ecd090" stroke="#9e6d2c" stroke-width="4"/>
      <path d="M -86 -10 L -60 4 M -44 12 L -16 -6 M 10 -8 L 42 8 M 56 -6 L 84 12 M -64 24 L -32 20 M 18 24 L 54 18" stroke="#63b567" stroke-width="6" stroke-linecap="round"/>
      <rect x="-102" y="-32" width="204" height="14" rx="7" fill="#6f361c"/>
      ${lbl ? `<text x="0" y="88" font-size="22" font-weight="900" fill="${C.ochre}" text-anchor="middle">生地＋キャベツ＋空気を混ぜる！</text>` : `<text x="0" y="88" font-size="26" font-weight="900" fill="${C.ochre}" text-anchor="middle">関西：混ぜ焼き</text>`}
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-125" y="42" width="250" height="16" rx="6" fill="#44484d"/>
    <rect x="-108" y="30" width="216" height="12" rx="6" fill="#edd195" stroke="#9e6d2c" stroke-width="3"/>
    <rect x="-102" y="-12" width="204" height="42" rx="12" fill="#8fd17d" stroke="#4f9952" stroke-width="3"/>
    <rect x="-94" y="-28" width="188" height="16" rx="6" fill="#f0c869" stroke="#b58328" stroke-width="3"/>
    <rect x="-90" y="-42" width="180" height="14" rx="7" fill="#6f361c"/>
    ${lbl ? `<text x="0" y="88" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle">うす生地→山盛りキャベツ→麺で蒸し焼き！</text>` : `<text x="0" y="88" font-size="26" font-weight="900" fill="${C.redUi}" text-anchor="middle">広島：重ね焼き</text>`}
  </g>`;
}

function qFlourIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="52" ry="18" fill="#f2dfb5" stroke="#b59457" stroke-width="4"/>
    <path d="M -24 -28 L 24 -28 L 32 10 L -32 10 Z" fill="#fffdf6" stroke="${C.blueUi}" stroke-width="3.5"/>
    <text x="0" y="-8" font-size="18" font-weight="900" fill="${C.blueUi}" text-anchor="middle">小麦粉</text>
  </g>`;
}
function qCabbageIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="42" fill="#86cc74" stroke="#3f8541" stroke-width="4"/>
    <path d="M -26 -14 Q 0 -30 26 -10 M -28 8 Q 0 -8 24 14 M -12 -28 Q 4 0 -10 28" fill="none" stroke="#daf2ce" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}
function qSauceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-12" width="48" height="58" rx="10" fill="#6f361c" stroke="#3b1b0c" stroke-width="3.5"/>
    <rect x="-12" y="-36" width="24" height="26" rx="4" fill="#6f361c" stroke="#3b1b0c" stroke-width="3.5"/>
    <rect x="-15" y="-44" width="30" height="10" rx="3" fill="${C.redUi}"/>
    <rect x="-18" y="4" width="36" height="22" rx="4" fill="#fff6db"/>
    <text x="0" y="18" font-size="13" font-weight="900" fill="#6f361c" text-anchor="middle">ソース</text>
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
      g(badge('きょうの たべもの・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'おこのみやき の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '100年まえは 子どもの「駄菓子」だったってホント！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      issenSvg(-360, 8, 1.65) +
      ctext(-360, 125, '100年まえ「一銭洋食」（駄菓子！）', { size: 26, w: 900, fill: C.ochre }) +
      arrow(-175, 0, 175, 0, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('戦後に大変身！', { fill: C.redUi, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -64 }) +
      okonomiSvg(360, 4, 1.6, t) +
      ctext(360, 125, 'いまの「お好み焼き」（ごちそう！）', { size: 26, w: 900, fill: C.accent }),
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
    o += g(badge('3たくクイズ：100年前の「一銭洋食」に入っていなかったのは？', { fill: C.accent, color: '#fff', size: 35, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qFlourIcon, title: 'うすく焼いた小麦粉の生地', sub: 'お好み焼きのベース？', col: C.blueUi },
      { n: '2', icon: qCabbageIcon, title: '山盛りのキャベツ', sub: 'じつは当時はねぎ中心！？', col: C.redUi },
      { n: '3', icon: qSauceIcon, title: '甘辛いウスターソース', sub: '洋食ふうの決め手？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.45) +
        ctext(0, 128, ch.title, { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：400年の進化タイムライン（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：和菓子 → 駄菓子 → ごちそうへ！400年の大進化', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 255, start: cue(0), fill: '#fdf0df', stroke: C.ochre, tag: '400年前・安土桃山', tagCol: C.ochre, title: '麩の焼き', sub: '千利休も愛した甘い和菓子', draw: `<ellipse cx="0" cy="4" rx="48" ry="20" fill="#e6c387" stroke="#8a5a2b" stroke-width="3.5"/><path d="M -26 4 L 26 4" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>` },
      { x: 725, start: cue(1) - 0.2, fill: C.blueSoft, stroke: C.blueUi, tag: '明治時代', tagCol: C.blueUi, title: 'もんじ焼き', sub: '鉄板に字を書くおやつ', draw: `<rect x="-46" y="-26" width="92" height="58" rx="10" fill="#44484d"/><text x="0" y="10" font-size="30" font-weight="900" fill="#f5e3b3" text-anchor="middle">あ</text>` },
      { x: 1195, start: cue(1) + 1.4, fill: '#fdebf0', stroke: C.redUi, tag: '大正〜昭和初期', tagCol: C.redUi, title: '一銭洋食', sub: 'ねぎ＋ソースの駄菓子！', draw: issenSvg(0, 0, 0.72) },
      { x: 1665, start: cue(2), fill: '#eaf6e6', stroke: C.accent, tag: '戦後〜現在', tagCol: C.accent, title: 'お好み焼き', sub: 'キャベツたっぷりで主食へ！', draw: okonomiSvg(0, 0, 0.74, t) },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(390, 470, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -170 }) +
        g(st.draw, { x: 0, y: -25, s: 1.2 }) +
        ctext(0, 96, st.title, { size: 32, w: 900, fill: C.ink }) +
        ctext(0, 152, st.sub, { size: 22, w: 700, fill: C.muted }),
        { x: st.x, y: 465, s: k }
      );
      if (i < 3) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 205, 465, steps[i + 1].x - 205, 465, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. ヒミツ②：関西混ぜ焼き vs 広島重ね焼き（styles） ----------
SCENES.push({
  id: 'styles',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：断面でくらべる！関西「混ぜ焼き」vs 広島「重ね焼き」', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(740, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('関西ふう：混ぜ焼き', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      crossSectionSvg(0, -18, 'kansai', 1.35) +
      ctext(0, 178, '空気をふくんで ふんわり・もちもち食感！', { size: 28, w: 900, fill: C.ink }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(740, 510, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('広島ふう：重ね焼き', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        crossSectionSvg(0, -18, 'hiroshima', 1.35) +
        ctext(0, 178, 'キャベツを蒸し焼きにして あまくてシャキッ！', { size: 28, w: 900, fill: C.redUi }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('K', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：名前の由来＆かつお節が踊る科学！', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('①「お好み」＝好きな具を選べる！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      okonomiSvg(0, -24, 1.5, t) +
      ctext(0, 132, '豚・イカ・エビ・チーズ…ぜんぶ自由！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 188, '自分だけの1枚を作れるから「お好み焼き」なんだ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      const wave = Math.sin(t * 7) * 14;
      o += g(
        card(730, 510, { fill: '#fff8ec', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('② かつお節がゆらゆら踊る科学', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        steamSvg(0, 12, t, 1.5) +
        `<path d="M -90 12 Q -30 ${(-16 - wave).toFixed(1)} 20 8 Q 60 ${(24 + wave).toFixed(1)} 95 -6" fill="none" stroke="#c98d63" stroke-width="16" stroke-linecap="round"/>` +
        ctext(0, 132, '下側の面だけ湯気を吸って伸び→反り返る！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 188, 'さらに上昇気流が重なって生き物みたいに踊るよ', { size: 23, w: 700, fill: C.muted }),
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
        qCabbageIcon(-345, 0, 1.05) +
        text(-170, -18, '山盛りのキャベツ（戦後から入った！）', { size: 40, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '一銭洋食のころはねぎ＆ソースのおやつだったよ！', { size: 27, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['100年前＝一銭洋食', C.ochre],
        ['戦後にキャベツ追加', C.accent],
        ['混ぜ焼き vs 重ね焼き', C.redUi],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 鉄板探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 混ぜ焼き？ 重ね焼き？ 断面チェック！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -175 }) +
          crossSectionSvg(-160, -10, 'kansai', 0.72, false) +
          crossSectionSvg(160, -10, 'hiroshima', 0.72, false) +
          ctext(0, 152, 'おうちやお店で焼き方の違いを比べてみよう！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② かつお節ダンスを観察しよう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          okonomiSvg(0, -10, 1.45, t) +
          ctext(0, 152, '熱々の湯気でどっちに反るか見てみてね！', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('おこのみやき の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
