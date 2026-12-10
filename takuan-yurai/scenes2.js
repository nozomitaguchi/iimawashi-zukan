// ------------------------------------------------------------
// たくあん の ひみつ（深掘り図解版：寒風干し×米ぬか発酵・沢庵和尚・江戸の栄養）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 生の大根イラスト
function daikonSvg(x, y, s = 1, dried = false) {
  if (!dried) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M -18 -58 Q -28 -86 -8 -84 Q 0 -96 8 -84 Q 28 -86 18 -58 Z" fill="#5da657" stroke="#387034" stroke-width="3"/>
      <path d="M -22 -58 C -26 -14 -20 42 0 66 C 20 42 26 -14 22 -58 Z" fill="#fffdf6" stroke="#b8ae99" stroke-width="3.5"/>
      <path d="M -12 -18 L 6 -18 M -8 10 L 10 10" stroke="#d9d1c0" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -54 Q -22 -76 -6 -74 Q 0 -84 6 -74 Q 22 -76 14 -54 Z" fill="#7c9652" stroke="#4f6331" stroke-width="3"/>
    <path d="M -14 -54 C -16 -10 -4 26 24 54 C 34 46 14 14 14 -54 Z" fill="#f3e6c3" stroke="#b39b66" stroke-width="3.5"/>
    <path d="M -8 -22 L 8 -20 M -4 2 L 10 6 M 4 22 L 16 28" stroke="#c4ad7a" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

// たくあんスライス大イラスト
function takuanSlicesSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-26" cy="14" rx="44" ry="26" fill="#f5ca45" stroke="#b8841a" stroke-width="4"/>
    <ellipse cx="-26" cy="14" rx="34" ry="18" fill="#fae078"/>
    <ellipse cx="26" cy="-4" rx="44" ry="26" fill="#f5ca45" stroke="#b8841a" stroke-width="4"/>
    <ellipse cx="26" cy="-4" rx="34" ry="18" fill="#fae078"/>
    <ellipse cx="4" cy="30" rx="44" ry="26" fill="#f2be35" stroke="#b8841a" stroke-width="4"/>
    <ellipse cx="4" cy="30" rx="34" ry="18" fill="#fae078"/>
  </g>`;
}

// 大根干しやぐら（寒風）
function dryingRackSvg(x, y, t, s = 1) {
  const sw = Math.sin(t * 2.5) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-110" y1="-48" x2="110" y2="-48" stroke="#7d5630" stroke-width="9" stroke-linecap="round"/>
    <line x1="-95" y1="-56" x2="-95" y2="66" stroke="#7d5630" stroke-width="8" stroke-linecap="round"/>
    <line x1="95" y1="-56" x2="95" y2="66" stroke="#7d5630" stroke-width="8" stroke-linecap="round"/>
    <g transform="rotate(${sw.toFixed(1)} -50 -48)">${daikonSvg(-50, 12, 0.7, true)}</g>
    <g transform="rotate(${(-sw).toFixed(1)} 0 -48)">${daikonSvg(0, 12, 0.7, true)}</g>
    <g transform="rotate(${sw.toFixed(1)} 50 -48)">${daikonSvg(50, 12, 0.7, true)}</g>
    <path d="M -135 -18 Q -105 -28 -82 -16 M -130 16 Q -100 6 -78 18" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function qCarryIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-8" width="92" height="54" rx="10" fill="#d9b482" stroke="#855a2c" stroke-width="3.5"/>
    <line x1="-46" y1="8" x2="46" y2="8" stroke="#855a2c" stroke-width="4"/>
    <line x1="-46" y1="28" x2="46" y2="28" stroke="#855a2c" stroke-width="4"/>
    <path d="M 0 -46 L 0 -16 M -12 -32 L 0 -46 L 12 -32" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}
function qCrunchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${takuanSlicesSvg(0, 0, 0.95)}
    <path d="M -52 -32 L -38 -22 M 54 -34 L 40 -22 M 0 -46 L 0 -32" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}
function qSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-6" r="28" fill="#f5ca45" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M 0 -52 L 0 -40 M 0 28 L 0 40 M -46 -6 L -34 -6 M 34 -6 L 46 -6 M -32 -38 L -24 -30 M 24 -30 L 32 -38" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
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
      text(0, 6, 'たくあん の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '生の大根をそのまま漬けても作れないってホント！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      daikonSvg(-430, 0, 1.45, false) +
      ctext(-430, 132, '生の大根（95%が水分！）', { size: 24, w: 900, fill: C.blueUi }) +
      arrow(-305, 0, -145, 0, { color: C.blueUi, width: 10, head: 24, progress: eo(prog(t, 0.9, 0.7)) }) +
      dryingRackSvg(0, 6, t, 1.15) +
      ctext(0, 132, '冬の寒風で2週間干す！', { size: 25, w: 900, fill: C.ochre }) +
      arrow(155, 0, 305, 0, { color: C.redUi, width: 10, head: 24, progress: eo(prog(t, 1.5, 0.7)) }) +
      takuanSlicesSvg(445, 4, 1.35) +
      ctext(445, 132, 'ポリポリ黄金たくあん！', { size: 25, w: 900, fill: C.accent }),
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
    o += g(badge('3たくクイズ：たくあんの前に大根を2週間「干す」一番のわけは？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qCarryIcon, title: 'かるくして運びやすくするため', sub: 'おけに入れやすくする工夫？', col: C.blueUi },
      { n: '2', icon: qCrunchIcon, title: '甘みを濃縮＆ポリポリ食感にするため', sub: '水分をぬくと大変身！？', col: C.redUi },
      { n: '3', icon: qSunIcon, title: '太陽の光で黄色く染めるため', sub: '日焼けで黄金色になる？', col: C.ochre },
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
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：水分95%→寒風干し→米ぬか乳酸発酵（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：寒風干し × 米ぬか乳酸発酵のダブル科学！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: C.blueSoft, stroke: C.blueUi, tag: '① 生の大根は95%が水', tagCol: C.blueUi, title: 'そのままはぐにゃっ', sub: '水分が多すぎて日持ちしない', draw: daikonSvg(0, 0, 1.15, false) },
      { x: 960, start: cue(1), fill: '#fff8ec', stroke: C.ochre, tag: '② 冬の寒風で干す！', tagCol: C.ochre, title: '甘み濃縮＆ポリポリ！', sub: '水が抜けて繊維がギュッと締まる', draw: dryingRackSvg(0, 8, t, 0.92) },
      { x: 1575, start: cue(2), fill: '#eaf6e6', stroke: C.accent, tag: '③ 米ぬか＋塩で発酵', tagCol: C.accent, title: '乳酸菌でコクUP！', sub: '保存がきいて美味しい漬物に完成', draw: takuanSlicesSvg(0, 4, 1.15) },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 480, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -175 }) +
        g(st.draw, { x: 0, y: -20, s: 1.1 }) +
        ctext(0, 112, st.title, { size: 31, w: 900, fill: C.ink }) +
        ctext(0, 168, st.sub, { size: 23, w: 700, fill: C.muted }),
        { x: st.x, y: 470, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 470, steps[i + 1].x - 265, 470, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('K', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. ヒミツ②：沢庵和尚と将軍・徳川家光の物語（history） ----------
SCENES.push({
  id: 'history',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：沢庵和尚と3代将軍・徳川家光の名づけ物語！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('江戸時代のお坊さん「沢庵宗彭」', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      // お寺の和尚さん＆お漬物おけ
      `<g transform="translate(0 -24) scale(1.25)">
        <circle cx="-68" cy="-16" r="28" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3.5"/>
        <path d="M -96 42 Q -68 6 -40 42 Z" fill="#5e5a54" stroke="#333" stroke-width="3"/>
        <circle cx="-78" cy="-18" r="3" fill="#1e1d19"/><circle cx="-58" cy="-18" r="3" fill="#1e1d19"/>
        <path d="M -76 -4 Q -68 4 -60 -4" fill="none" stroke="#6b4b32" stroke-width="3" stroke-linecap="round"/>
        ${takuanSlicesSvg(58, 4, 0.85)}
      </g>` +
      ctext(0, 130, '将軍に「貯え漬け」をふるまって大好評！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 186, '3代将軍・徳川家光が夢中になったと伝わるよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('「たくわえ」→「たくあん漬け」へ！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        `<rect x="-250" y="-75" width="500" height="118" rx="22" fill="#fff" stroke="${C.accent}" stroke-width="4"/>` +
        ctext(0, -30, '「たくわえ漬け ではなく', { size: 28, w: 800, fill: C.ink }) +
        ctext(0, 14, '沢庵漬け と呼ぶがよい！」', { size: 32, w: 900, fill: C.redUi }) +
        ctext(0, 130, '※お墓の丸い石が漬物石に似ていた説もあるよ', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 186, 'お坊さんの名前が国民食になった珍しい言葉！', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：ビタミンB1＆クチナシの黄色） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：江戸っ子を守った栄養＆黄色のヒミツ！', { fill: C.ochre, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('① 米ぬかの「ビタミンB1」が命を救う！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -195 }) +
      `<g transform="translate(0 -24)">
        <path d="M -84 22 C -84 62 84 62 84 22 Z" fill="#fffdf6" stroke="${C.accent}" stroke-width="4"/>
        <ellipse cx="0" cy="18" rx="76" ry="24" fill="#fff"/>
        <circle cx="0" cy="-34" r="36" fill="${C.redUi}"/>
        <text x="0" y="-32" font-size="24" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">B1</text>
      </g>` +
      ctext(0, 132, '白米だけの江戸っ子を栄養不足からガード！', { size: 29, w: 900, fill: C.ink }) +
      ctext(0, 188, '米ぬかの栄養が大根にしみこむすごい発酵食品', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② きれいな黄色のヒミツ', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        takuanSlicesSvg(-95, -18, 1.15) +
        `<g transform="translate(110 -18) scale(1.2)">
          <ellipse cx="0" cy="0" rx="26" ry="34" fill="#e68c2e" stroke="#9e5311" stroke-width="3.5"/>
          <path d="M -12 -34 L -16 -48 M 0 -36 L 0 -52 M 12 -34 L 16 -48" stroke="#5da657" stroke-width="4" stroke-linecap="round"/>
          <text x="0" y="54" font-size="18" font-weight="900" fill="${C.ochre}" text-anchor="middle">クチナシの実</text>
        </g>` +
        ctext(0, 132, '長い熟成の黄金色 ＋ クチナシの自然色素！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 188, '見た目からもおいしさを引き出す昔の知恵だね', { size: 23, w: 700, fill: C.muted }),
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
        qCrunchIcon(-345, 0, 1.0) +
        text(-170, -18, '水分をぬいて甘みとポリポリ食感を生むため', { size: 38, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '寒風干し×米ぬか発酵のダブルの知恵！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['水分95%→寒風干し', C.blueUi],
        ['米ぬか乳酸発酵', C.accent],
        ['沢庵和尚＆徳川家光', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ たくあん探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 生大根 vs たくあん 食べくらべ！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          daikonSvg(-155, 0, 1.25, false) +
          ctext(0, 0, 'VS', { size: 38, w: 900, fill: C.ochre }) +
          takuanSlicesSvg(155, 4, 1.2) +
          ctext(0, 152, 'みずみずしさ vs ポリポリ濃い味をくらべよう！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 干したしるし「皮のシワ」を探そう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          daikonSvg(0, -4, 1.45, true) +
          ctext(0, 152, 'まわりの小さなシワを見つけたら本物の干し大根！', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('たくあん の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
