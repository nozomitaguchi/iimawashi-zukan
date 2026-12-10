// ------------------------------------------------------------
// せつぶん の ひみつ（深掘り図解版：年4回の節分・鬼「おぬ」・炒り大豆の理由）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function floatingBeans(t, count = 10, seed = 17, opacity = 0.38) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = (rnd(i + seed, 1) * 1920 + Math.sin(t * 1.1 + i) * 28) % 1920;
    const y = (rnd(i + seed, 2) * 860 + t * (22 + rnd(i + seed, 3) * 18)) % 860;
    const r = (t * 35 + i * 47) % 360;
    out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})" opacity="${opacity}">
      <ellipse cx="0" cy="0" rx="11" ry="8" fill="#ebd296" stroke="#a8803c" stroke-width="2"/>
    </g>`;
  }
  return out;
}

// 升（ます）＋豆イラスト
function masuBoxSvg(x, y, s = 1, roasted = true) {
  const beanCol = roasted ? '#e2b668' : '#e8e2be';
  const beanStr = roasted ? '#8f5f24' : '#9c9268';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-56" y="-12" width="112" height="72" rx="8" fill="#dfb37b" stroke="#8a5a2b" stroke-width="4"/>
    <path d="M -56 -12 L -38 -32 L 38 -32 L 56 -12 Z" fill="#f0cfa0" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="-24" cy="-16" rx="14" ry="10" fill="${beanCol}" stroke="${beanStr}" stroke-width="2.5"/>
    <ellipse cx="4" cy="-22" rx="14" ry="10" fill="${beanCol}" stroke="${beanStr}" stroke-width="2.5"/>
    <ellipse cx="26" cy="-14" rx="14" ry="10" fill="${beanCol}" stroke="${beanStr}" stroke-width="2.5"/>
    <ellipse cx="-8" cy="-8" rx="14" ry="10" fill="${beanCol}" stroke="${beanStr}" stroke-width="2.5"/>
    <ellipse cx="14" cy="-6" rx="14" ry="10" fill="${beanCol}" stroke="${beanStr}" stroke-width="2.5"/>
    <text x="0" y="30" font-size="30" font-weight="900" fill="#70441d" text-anchor="middle" dominant-baseline="middle">福</text>
  </g>`;
}

// 生豆から芽が出るアイコン
function sproutBeanSvg(x, y, s = 1, t = 0) {
  const sway = Math.sin(t * 3) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="34" rx="48" ry="14" fill="#d8c3a2"/>
    <ellipse cx="0" cy="20" rx="28" ry="20" fill="#e6deb4" stroke="#998b55" stroke-width="3.5"/>
    <g transform="rotate(${sway.toFixed(1)} 0 4)">
      <path d="M 0 6 Q -4 -24 0 -46" fill="none" stroke="#4f9952" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="-18" cy="-34" rx="18" ry="10" transform="rotate(-28 -18 -34)" fill="#6ec06e" stroke="#3c7d40" stroke-width="2.5"/>
      <ellipse cx="18" cy="-36" rx="18" ry="10" transform="rotate(28 18 -36)" fill="#6ec06e" stroke="#3c7d40" stroke-width="2.5"/>
    </g>
  </g>`;
}

// 炒り大豆（フライパン＋カリッと割れ目）アイコン
function roastedBeanSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-26" cy="8" rx="24" ry="17" fill="#e0ae58" stroke="#85521d" stroke-width="3.5"/>
    <path d="M -36 4 Q -26 12 -16 4" fill="none" stroke="#85521d" stroke-width="2.5"/>
    <ellipse cx="24" cy="14" rx="24" ry="17" fill="#d9a148" stroke="#85521d" stroke-width="3.5"/>
    <path d="M 14 10 Q 24 18 34 10" fill="none" stroke="#85521d" stroke-width="2.5"/>
    <ellipse cx="0" cy="-18" rx="24" ry="17" fill="#ebc06e" stroke="#85521d" stroke-width="3.5"/>
    <path d="M -10 -22 Q 0 -14 10 -22" fill="none" stroke="#85521d" stroke-width="2.5"/>
    <path d="M -42 -34 L -34 -24 M 40 -32 L 32 -22 M 0 -48 L 0 -38" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// クイズアイコン
function qEatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-4" r="40" fill="#fff3d6" stroke="${C.ochre}" stroke-width="4"/>
    <circle cx="-14" cy="-12" r="5" fill="${C.ink}"/><circle cx="14" cy="-12" r="5" fill="${C.ink}"/>
    <path d="M -16 8 Q 0 24 16 8" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="44" cy="-24" rx="14" ry="10" fill="#e2b668" stroke="#85521d" stroke-width="2.5"/>
  </g>`;
}
function qSproutIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${sproutBeanSvg(0, 6, 0.9, 0)}
    <circle cx="38" cy="-30" r="20" fill="${C.redUi}"/>
    <path d="M 30 -38 L 46 -22 M 46 -38 L 30 -22" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function qThrowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -52 24 Q -6 -32 48 -18" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-dasharray="9 8" stroke-linecap="round"/>
    <ellipse cx="-48" cy="24" rx="13" ry="9" fill="#e2b668" stroke="#85521d" stroke-width="2.5"/>
    <ellipse cx="48" cy="-18" rx="16" ry="11" fill="#e2b668" stroke="#85521d" stroke-width="3"/>
    <path d="M 24 -26 L 38 -22 M 26 -8 L 38 -12" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 2. 導入（hook：年4回の節分＋生豆NGの謎） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += floatingBeans(t, 10, 5, 0.34);
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ぎょうじ・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'せつぶん の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '投げる豆は「生じゃ絶対ダメ」ってホント！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    // 中央ドーン！4つの季節カード＋生豆 vs 炒り豆
    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      // 左側：年4回のカレンダー
      g(card(560, 320, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 24 }) +
        g(badge('実は年に 4回あった！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -120 }) +
        `<rect x="-220" y="-62" width="100" height="110" rx="14" fill="#fdebf0" stroke="${C.redUi}" stroke-width="3.5"/><text x="-170" y="-12" font-size="28" font-weight="900" fill="${C.redUi}" text-anchor="middle">2月</text><text x="-170" y="24" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立春前</text>` +
        `<rect x="-105" y="-62" width="100" height="110" rx="14" fill="#eaf6e6" stroke="#5fa464" stroke-width="3"/><text x="-55" y="-12" font-size="28" font-weight="900" fill="#488d4e" text-anchor="middle">5月</text><text x="-55" y="24" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立夏前</text>` +
        `<rect x="10" y="-62" width="100" height="110" rx="14" fill="#fdf0df" stroke="${C.ochre}" stroke-width="3"/><text x="60" y="-12" font-size="28" font-weight="900" fill="${C.ochre}" text-anchor="middle">8月</text><text x="60" y="24" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立秋前</text>` +
        `<rect x="125" y="-62" width="100" height="110" rx="14" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/><text x="175" y="-12" font-size="28" font-weight="900" fill="${C.blueUi}" text-anchor="middle">11月</text><text x="175" y="24" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立冬前</text>` +
        ctext(0, 96, '季節を分ける日＝すべて「節分」！', { size: 24, w: 800, fill: C.ink }),
        { x: -340, y: 10 }) +
      // 右側：生豆NG・炒り豆OK
      g(card(620, 320, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 24 }) +
        g(badge('さらに…豆には絶対ルール！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -120 }) +
        sproutBeanSvg(-145, 2, 1.0, t) +
        ctext(-145, 92, '生の大豆 ×', { size: 26, w: 900, fill: C.redUi }) +
        roastedBeanSvg(145, 10, 1.05) +
        ctext(145, 92, '火で炒った豆 ◎', { size: 26, w: 900, fill: C.accent }),
        { x: 325, y: 10 }),
      { x: 960, y: 555, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) {
      o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    }
    o += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：節分の豆をかならず「火で炒る」わけは？', { fill: C.accent, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qEatIcon, title: 'そのまま食べておいしいから', sub: 'おなかがこわれないため？', col: C.blueUi },
      { n: '2', icon: qSproutIcon, title: '落とした豆から「芽」を出さないため', sub: '悪いことが復活しちゃう！？', col: C.redUi },
      { n: '3', icon: qThrowIcon, title: 'かたくして遠くまで飛ばすため', sub: 'おににしっかり当てるため？', col: C.ochre },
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
    if (t >= thinkStart) {
      o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    }
    return o;
  }
});

// ---------- 4. ヒミツ①：年4回の節分＆鬼の正体「おぬ」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：年4回の「季節の分かれ目」＆鬼の正体「おぬ」', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: '#eaf6e6', stroke: C.accent, tag: '① 年4回の「節分」', tagCol: C.accent, title: '季節を分ける前日', sub: '立春・立夏・立秋・立冬の前日', draw: `<circle cx="-68" cy="-8" r="24" fill="#f7b6c4"/><circle cx="-22" cy="-8" r="24" fill="#82c97e"/><circle cx="24" cy="-8" r="24" fill="#e6a756"/><circle cx="70" cy="-8" r="24" fill="#85bfe0"/><text x="-68" y="-6" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">春</text><text x="-22" y="-6" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">夏</text><text x="24" y="-6" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">秋</text><text x="70" y="-6" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">冬</text>` },
      { x: 960, start: cue(1), fill: '#fdf0df', stroke: C.ochre, tag: '② 2月が特別なわけ', tagCol: C.ochre, title: '立春＝昔の新年！', sub: '前日の節分は「大みそか」だった', draw: `<rect x="-62" y="-44" width="124" height="88" rx="16" fill="#fff" stroke="${C.ochre}" stroke-width="4"/><rect x="-62" y="-44" width="124" height="26" rx="10" fill="${C.redUi}"/><text x="0" y="14" font-size="30" font-weight="900" fill="${C.ink}" text-anchor="middle">立春</text>` },
      { x: 1575, start: cue(2), fill: '#fdebf0', stroke: C.redUi, tag: '③ 鬼の正体「おぬ」', tagCol: C.redUi, title: '目に見えない災い', sub: '季節の変わり目の病気・寒さなど', draw: `<ellipse cx="0" cy="0" rx="52" ry="38" fill="#5b4d68" opacity="0.82"/><circle cx="-18" cy="-6" r="6" fill="#ffd966"/><circle cx="18" cy="-6" r="6" fill="#ffd966"/><text x="0" y="54" font-size="20" font-weight="900" fill="${C.redUi}" text-anchor="middle">「隠（おぬ）」→ おに</text>` },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 480, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -175 }) +
        g(st.draw, { x: 0, y: -25, s: 1.3 }) +
        ctext(0, 108, st.title, { size: 32, w: 900, fill: C.ink }) +
        ctext(0, 165, st.sub, { size: 23, w: 700, fill: C.muted }),
        { x: st.x, y: 470, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 470, steps[i + 1].x - 265, 470, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. ヒミツ②：生豆（芽が出る×）vs 炒り大豆（芽が出ない◎）（beans） ----------
SCENES.push({
  id: 'beans',
  draw(t) {
    let o = paperBg();
    o += floatingBeans(t, 10, 31, 0.35);
    o += g(badge('ヒミツ②：もし「生の大豆」を投げるとどうなる？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    // 左：生の大豆（拾い忘れる→芽が出る＝災いが復活！）
    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff3f0', stroke: C.redUi, sw: 4.5, rx: 30 }) +
      g(badge('生の大豆をまくと… ×', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      sproutBeanSvg(0, -18, 1.8, t) +
      ctext(0, 130, '拾い忘れた豆から「芽」がニョキッ！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 186, '追い払った悪いことが また芽生えるようで縁起が悪い！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    // 右：火で炒った大豆（福豆）
    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('火でしっかり炒った「福豆」 ◎', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        roastedBeanSvg(-115, -18, 1.35) +
        masuBoxSvg(115, -14, 1.25, true) +
        ctext(0, 130, 'もう絶対に「芽が出ない」から安心！', { size: 32, w: 900, fill: C.accent }) +
        ctext(0, 186, '厄を封じこめる昔の人の深い知恵だったんだね', { size: 23, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：節分のダブルガード＆語呂合わせ！', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('①「豆を炒る」＝「魔の目を射る」', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      masuBoxSvg(0, -20, 1.5, true) +
      ctext(0, 132, '「まめ」＝「魔を滅する（まめつ）」！', { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 188, '年の数だけ食べて新しい1年の元気をとりこむよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef5fb', stroke: C.blueUi, sw: 4.5, rx: 30 }) +
        g(badge('② 玄関のガード「柊鰯（ひいらぎいわし）」', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        // 柊の葉＋焼いた鰯イラスト
        `<g transform="translate(0 -20) scale(1.3)">
          <path d="M -85 20 L -35 -36 L -15 -14 L 5 -36 L 20 -4 L -25 32 Z" fill="#3f8f4a" stroke="#24572c" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M 15 0 Q 65 -28 96 0 Q 65 28 15 0 Z" fill="#88a4bd" stroke="#39526b" stroke-width="3.5"/>
          <circle cx="34" cy="-4" r="4" fill="#1e1d19"/>
          <path d="M 48 -36 Q 56 -52 48 -66 M 68 -32 Q 76 -48 68 -62" fill="none" stroke="#999" stroke-width="3" stroke-linecap="round"/>
        </g>` +
        ctext(0, 132, 'トゲ（柊）＋強いにおい（焼いた鰯）！', { size: 32, w: 900, fill: C.ink }) +
        ctext(0, 188, '悪いものが家に入らないようにする昔のダブルガード', { size: 23, w: 700, fill: C.muted }),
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
    o += floatingBeans(t, 12, 41, 0.35);
    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        qSproutIcon(-345, 0, 1.0) +
        text(-170, -18, '落とした豆から「芽」が出ないようにするため', { size: 38, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '追いだした悪いことが復活しないための知恵！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['節分は年4回', C.accent],
        ['鬼＝見えない「おぬ」', C.blueUi],
        ['芽を出さない炒り豆', C.redUi],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 節分探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 福豆の「炒ったあと」を観察！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          roastedBeanSvg(0, -12, 1.65) +
          ctext(0, 148, '皮の小さなひび＆香ばしいにおいをチェック！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 4つの節分をカレンダーで探そう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          `<rect x="-240" y="-65" width="110" height="115" rx="14" fill="#fdebf0" stroke="${C.redUi}" stroke-width="3"/><text x="-185" y="-12" font-size="26" font-weight="900" fill="${C.redUi}" text-anchor="middle">2月</text><text x="-185" y="26" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立春前</text>` +
          `<rect x="-115" y="-65" width="110" height="115" rx="14" fill="#eaf6e6" stroke="#5fa464" stroke-width="3"/><text x="-60" y="-12" font-size="26" font-weight="900" fill="#488d4e" text-anchor="middle">5月</text><text x="-60" y="26" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立夏前</text>` +
          `<rect x="10" y="-65" width="110" height="115" rx="14" fill="#fdf0df" stroke="${C.ochre}" stroke-width="3"/><text x="65" y="-12" font-size="26" font-weight="900" fill="${C.ochre}" text-anchor="middle">8月</text><text x="65" y="26" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立秋前</text>` +
          `<rect x="135" y="-65" width="110" height="115" rx="14" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/><text x="190" y="-12" font-size="26" font-weight="900" fill="${C.blueUi}" text-anchor="middle">11月</text><text x="190" y="26" font-size="20" font-weight="800" fill="${C.ink}" text-anchor="middle">立冬前</text>` +
          ctext(0, 148, '「季節を分ける日」をぜんぶ見つけてみてね！', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('せつぶん の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
