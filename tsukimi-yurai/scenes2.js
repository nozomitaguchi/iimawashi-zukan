// ------------------------------------------------------------
// おつきみ の ひみつ（深掘り図解版：楕円軌道・芋名月・世界の月の模様）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function moonDiscSvg(x, y, r = 72, wax = 1.0, showRabbit = true) {
  const clip = wax < 0.99 ? `<ellipse cx="${(r * 0.72).toFixed(1)}" cy="0" rx="${(r * (1 - wax) * 1.8).toFixed(1)}" ry="${r}" fill="#23314d" opacity="0.92"/>` : '';
  const rabbit = showRabbit ? `
    <g opacity="0.22" fill="#8b6914">
      <ellipse cx="-16" cy="-14" rx="18" ry="11" transform="rotate(-25 -16 -14)"/>
      <ellipse cx="-2" cy="-26" rx="14" ry="8" transform="rotate(15 -2 -26)"/>
      <circle cx="-18" cy="14" r="18"/>
      <ellipse cx="22" cy="18" rx="16" ry="14"/>
    </g>` : '';
  return `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="0" r="${r + 14}" fill="#f6d56f" opacity="0.24"/>
    <circle cx="0" cy="0" r="${r}" fill="#f8d873" stroke="#c99527" stroke-width="4"/>
    ${rabbit}
    ${clip}
  </g>`;
}

// だえん軌道アニメ図解
function orbitDiagramSvg(x, y, t, s = 1) {
  const ang = t * 0.9;
  const mx = Math.cos(ang) * 230;
  const my = Math.sin(ang) * 115;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-320" y="-175" width="640" height="350" rx="28" fill="#1e2b45" stroke="#4f6c96" stroke-width="4"/>
    <circle cx="-250" cy="-120" r="2.5" fill="#fff" opacity="0.7"/>
    <circle cx="230" cy="-130" r="3" fill="#fff" opacity="0.8"/>
    <circle cx="260" cy="110" r="2.5" fill="#fff" opacity="0.6"/>
    <circle cx="-230" cy="125" r="2.5" fill="#fff" opacity="0.7"/>
    <ellipse cx="0" cy="0" rx="230" ry="115" fill="none" stroke="#8ab7e8" stroke-width="4.5" stroke-dasharray="12 10"/>
    <!-- 地球（少し左に偏った焦点） -->
    <circle cx="-55" cy="0" r="40" fill="#4f9dc7" stroke="#b8e2f8" stroke-width="4"/>
    <path d="M -72 -14 Q -52 -24 -38 -6 Q -48 16 -68 12 Z" fill="#63b574"/>
    <text x="-55" y="64" font-size="22" font-weight="900" fill="#d9eefc" text-anchor="middle">地球</text>
    <text x="-220" y="-138" font-size="21" font-weight="800" fill="#ffd97a" text-anchor="start">近い＝速い！</text>
    <text x="220" y="-138" font-size="21" font-weight="800" fill="#9cd0f5" text-anchor="end">遠い＝ゆっくり！</text>
    <!-- 動く月 -->
    <g transform="translate(${mx.toFixed(1)} ${my.toFixed(1)})">
      <circle cx="0" cy="0" r="22" fill="#f8d873" stroke="#fff" stroke-width="3"/>
      <text x="0" y="-32" font-size="20" font-weight="900" fill="#fff" text-anchor="middle">月</text>
    </g>
  </g>`;
}

// ススキ＆おだんごアイコン
function dangoSusukiSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 62 56 Q 76 -8 96 -52 M 72 56 Q 94 -12 126 -38" fill="none" stroke="#85744a" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="98" cy="-54" rx="22" ry="9" transform="rotate(-35 98 -54)" fill="#e7d6a5" stroke="#a68f56" stroke-width="2.5"/>
    <ellipse cx="126" cy="-38" rx="20" ry="8" transform="rotate(-22 126 -38)" fill="#e7d6a5" stroke="#a68f56" stroke-width="2.5"/>
    <rect x="-78" y="28" width="116" height="28" rx="6" fill="#dfb37b" stroke="#8a5a2b" stroke-width="3.5"/>
    <rect x="-52" y="56" width="64" height="16" rx="4" fill="#c7955c" stroke="#8a5a2b" stroke-width="3"/>
    <circle cx="-48" cy="14" r="16" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
    <circle cx="-20" cy="14" r="16" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
    <circle cx="8" cy="14" r="16" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
    <circle cx="-34" cy="-12" r="16" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
    <circle cx="-6" cy="-12" r="16" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
    <circle cx="-20" cy="-36" r="16" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
  </g>`;
}

function qCloudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${moonDiscSvg(-12, -10, 34, 1.0, false)}
    <ellipse cx="16" cy="14" rx="44" ry="22" fill="#d9e5f0" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="-2" cy="2" r="20" fill="#d9e5f0"/>
    <circle cx="24" cy="0" r="22" fill="#d9e5f0"/>
  </g>`;
}
function qOrbitIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-66" y="-44" width="132" height="88" rx="16" fill="#1e2b45"/>
    <ellipse cx="0" cy="0" rx="52" ry="26" fill="none" stroke="#8ab7e8" stroke-width="3.5" stroke-dasharray="6 5"/>
    <circle cx="-16" cy="0" r="13" fill="#4f9dc7"/>
    <circle cx="50" cy="-6" r="10" fill="#f8d873"/>
  </g>`;
}
function qCalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-38" width="84" height="76" rx="12" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
    <rect x="-42" y="-38" width="84" height="22" rx="8" fill="${C.ochre}"/>
    <text x="0" y="14" font-size="30" font-weight="900" fill="${C.ink}" text-anchor="middle">15</text>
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
      g(badge('きょうの しぜん・ぎょうじ', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'おつきみ の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '「十五夜」なのに 満月じゃない年がある！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#1e2b45', stroke: '#4c6790', sw: 5, rx: 32 }) +
      `<circle cx="-580" cy="-140" r="3" fill="#fff" opacity="0.7"/><circle cx="-180" cy="-150" r="2.5" fill="#fff" opacity="0.8"/><circle cx="340" cy="-130" r="3" fill="#fff" opacity="0.7"/><circle cx="590" cy="-100" r="2.5" fill="#fff" opacity="0.6"/>` +
      moonDiscSvg(-360, -18, 92, 0.88, true) +
      ctext(-360, 128, '十五夜（少しだけ欠けている年も！）', { size: 25, w: 900, fill: '#ffd97a' }) +
      arrow(-175, -18, 175, -18, { color: '#9cd0f5', width: 10, head: 24, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('1〜2日ズレることも！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -82 }) +
      moonDiscSvg(360, -18, 92, 1.0, true) +
      ctext(360, 128, 'ほんとの まんまる満月（16日・17日）', { size: 25, w: 900, fill: '#fff' }),
      { x: 960, y: 555, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：十五夜と満月が1〜2日ズレるわけは？', { fill: C.accent, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qCloudIcon, title: '秋の雲で端っこがかくれるから', sub: '雲のせいで丸く見えない？', col: C.blueUi },
      { n: '2', icon: qOrbitIcon, title: '月の通り道が「だえん形」だから', sub: '速さが変わって日数がズレる！？', col: C.redUi },
      { n: '3', icon: qCalIcon, title: '1日が毎年すこし短くなるから', sub: 'カレンダーがずれている？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.35) +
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

// ---------- 4. ヒミツ①：楕円軌道と満月のズレ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：月の通り道は「だえん形」だから満月まで日数が変わる！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kOrb = back(clamp((t - cue(0)) / 0.5));
    o += g(orbitDiagramSvg(0, 0, t, 1.18), { x: 600, y: 475, s: Math.max(kOrb, 0.001) });

    const kR = back(clamp((t - cue(1)) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(680, 440, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('新月 → 満月までの日数', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -165 }) +
        ctext(0, -56, '約 13.9日 〜 15.6日 とバラバラ！', { size: 32, w: 900, fill: C.redUi }) +
        `<rect x="-270" y="6" width="540" height="72" rx="18" fill="${C.blueSoft}"/>` +
        ctext(0, 42, 'だから旧暦15日＝十五夜と1〜2日ズレる！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 140, '※ズレても十五夜の月はちゃんと美しい「中秋の名月」', { size: 21, w: 700, fill: C.muted }),
        { x: 1410, y: 475, s: kR }
      );
    }
    o += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. ヒミツ②：芋名月＆ススキ＝稲穂の身代わり（harvest） ----------
SCENES.push({
  id: 'harvest',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：なぜ「おだんご」と「ススキ」を飾るの？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① もとは秋の収穫祭「芋名月」', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      `<g transform="translate(0 -15) scale(1.25)">
        <ellipse cx="-68" cy="18" rx="40" ry="28" fill="#8f6b49" stroke="#5c422a" stroke-width="3.5"/>
        <ellipse cx="-24" cy="24" rx="34" ry="24" fill="#9e7854" stroke="#5c422a" stroke-width="3.5"/>
        ${moonDiscSvg(62, -18, 48, 1.0, false)}
      </g>` +
      ctext(0, 130, 'サトイモや丸いだんごで満月に感謝！', { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 186, 'お米やイモがたくさん採れた喜びをお供えしたよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② ススキ＝「稲穂の身代わり」', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        dangoSusukiSvg(-10, -8, 1.35) +
        ctext(0, 130, '稲刈り前の時期だからススキで代用！', { size: 32, w: 900, fill: C.accent }) +
        ctext(0, 186, '鋭い葉っぱには悪いものを払う「魔除け」の力も', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('B', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：世界の月の模様＆十三夜） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界の月の模様＆日本の「十三夜」', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#1e2b45', stroke: '#4f6c96', sw: 4.5, rx: 30 }) +
      g(badge('① 国によって違う「月の模様」', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      moonDiscSvg(0, -24, 96, 1.0, true) +
      ctext(0, 130, '日本＝うさぎ ／ 欧州＝カニ・読書する人', { size: 29, w: 900, fill: '#ffd97a' }) +
      ctext(0, 186, '正体は昔流れた溶岩の暗い平地（月の海）だよ！', { size: 22, w: 700, fill: '#d9eefc' }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: '#fdf6ea', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② 1か月後の「十三夜（じゅうさんや）」', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        moonDiscSvg(-115, -24, 68, 1.0, false) +
        ctext(-115, 76, '十五夜', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, -24, '＋', { size: 48, w: 900, fill: C.ochre }) +
        moonDiscSvg(115, -24, 68, 0.80, false) +
        ctext(115, 76, '十三夜', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 140, '少し欠けた月も美しいと愛でる日本の心！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 192, '両方見ると縁起が良いと言われているよ', { size: 22, w: 700, fill: C.muted }),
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
        qOrbitIcon(-345, 0, 1.0) +
        text(-170, -18, '月の通り道が「だえん形」だから', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '地球との距離で速さが変わり満月までの日数がズレる！', { size: 27, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['月の楕円軌道', C.blueUi],
        ['ススキ＝稲穂の代役', C.accent],
        ['世界の月の模様', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ お月見探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#1e2b45', stroke: '#4f6c96', sw: 4.5, rx: 28 }) +
          g(badge('① うさぎ？ カニ？ 模様を探そう！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          moonDiscSvg(0, -12, 92, 1.0, true) +
          ctext(0, 152, 'おうちの人と何に見えるか話してみよう！', { size: 26, w: 800, fill: '#ffd97a' }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 2日つづけて形を見くらべよう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          moonDiscSvg(-145, -14, 62, 0.88, false) +
          ctext(-145, 78, '十五夜', { size: 24, w: 900, fill: C.ink }) +
          arrow(-55, -14, 55, -14, { color: C.redUi, width: 9, head: 22 }) +
          moonDiscSvg(145, -14, 62, 1.0, false) +
          ctext(145, 78, '次の日', { size: 24, w: 900, fill: C.redUi }) +
          ctext(0, 152, 'どっちが真ん丸か空を見上げて確かめてね！', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('おつきみ の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
