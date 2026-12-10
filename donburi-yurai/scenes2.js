// ------------------------------------------------------------
// どんぶり の ひみつ（深掘り図解版：腹掛けポケット・うな丼革命・どんぶり勘定）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 江戸職人の腹掛け（大きなポケット「どんぶり」）イラスト
function haragakeSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -52 -58 L 52 -58 L 62 56 Q 0 72 -62 56 Z" fill="#2c4466" stroke="#18273d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -38 -58 L -54 -76 M 38 -58 L 54 -76" stroke="#18273d" stroke-width="8" stroke-linecap="round"/>
    <!-- 大きなポケット -->
    <path d="M -42 -4 L 42 -4 L 38 42 Q 0 54 -38 42 Z" fill="#3c5a85" stroke="#85bfe0" stroke-width="3.5"/>
    <circle cx="-14" cy="-16" r="14" fill="${C.gold}" stroke="#8f6218" stroke-width="3"/>
    <rect x="-18" y="-20" width="8" height="8" fill="#2c4466"/>
    <circle cx="16" cy="-22" r="14" fill="${C.gold}" stroke="#8f6218" stroke-width="3"/>
    <rect x="12" y="-26" width="8" height="8" fill="#2c4466"/>
  </g>`;
}

// ほかほか丼（うな丼・フタ付き）大イラスト
function donburiBowlSvg(x, y, s = 1, t = 0, lid = false) {
  const dy = (t * 24) % 28;
  const op = Math.sin((dy / 28) * Math.PI) * 0.65;
  const lidSvg = lid ? `<path d="M -68 -14 Q 0 -64 68 -14 Z" fill="#b83b28" stroke="#6e1d11" stroke-width="3.5"/><rect x="-24" y="-50" width="48" height="12" rx="4" fill="#b83b28" stroke="#6e1d11" stroke-width="3"/>` : `
    <ellipse cx="0" cy="-12" rx="64" ry="22" fill="#fffdf6" stroke="#c9bfa8" stroke-width="3"/>
    <rect x="-46" y="-24" width="42" height="22" rx="8" fill="#8c441e" stroke="#4f230c" stroke-width="2.5"/>
    <rect x="4" y="-20" width="42" height="22" rx="8" fill="#9c4e24" stroke="#4f230c" stroke-width="2.5"/>
    <path d="M -22 ${(-34 - dy).toFixed(1)} Q -28 ${(-48 - dy).toFixed(1)} -20 ${(-60 - dy).toFixed(1)} M 18 ${(-36 - dy).toFixed(1)} Q 12 ${(-50 - dy).toFixed(1)} 20 ${(-62 - dy).toFixed(1)}" fill="none" stroke="#c8b89d" stroke-width="4" stroke-linecap="round" opacity="${op.toFixed(2)}"/>
  `;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${lidSvg}
    <path d="M -70 -10 C -68 38 -36 52 -28 52 L 28 52 C 36 52 68 38 70 -10 Z" fill="#2c3e50" stroke="#18222c" stroke-width="4"/>
    <rect x="-28" y="52" width="56" height="14" rx="4" fill="#2c3e50" stroke="#18222c" stroke-width="3.5"/>
    <path d="M -54 14 Q 0 28 54 14" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function qPlateIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="18" rx="48" ry="14" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="0" cy="2" rx="42" ry="12" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <ellipse cx="0" cy="-14" rx="36" ry="10" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
  </g>`;
}
function qLordIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="32" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3.5"/>
    <path d="M -18 -26 L 18 -26 L 8 -48 L -8 -48 Z" fill="#2b2f33"/>
    <circle cx="-10" cy="2" r="3.5" fill="#1e1d19"/><circle cx="10" cy="2" r="3.5" fill="#1e1d19"/>
  </g>`;
}
function qFastIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${donburiBowlSvg(-12, 8, 0.72, 0.5, false)}
    <circle cx="42" cy="-26" r="22" fill="#fff" stroke="${C.redUi}" stroke-width="4"/>
    <path d="M 42 -36 L 42 -26 L 50 -22" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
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
      text(0, 6, 'どんぶり の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '江戸時代は「食器」じゃなく「財布」だった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      haragakeSvg(-360, 0, 1.55) +
      ctext(-360, 134, '江戸職人の大きなポケット財布「どんぶり」', { size: 24, w: 900, fill: C.blueUi }) +
      arrow(-175, 0, 175, 0, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('深い形がそっくり！', { fill: C.redUi, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -64 }) +
      donburiBowlSvg(360, 8, 1.55, t, false) +
      ctext(360, 134, 'ほかほか「どんぶり鉢」へ大変身！', { size: 25, w: 900, fill: C.accent }),
      { x: 960, y: 555, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess：正解3番！） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：江戸で「丼めし」が大ヒットした一番のわけは？', { fill: C.accent, color: '#fff', size: 35, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qPlateIcon, title: 'お皿を買うお金がなかったから', sub: '器を1つに節約した？', col: C.blueUi },
      { n: '2', icon: qLordIcon, title: 'お殿さまがルールを決めたから', sub: '混ぜて食べる決まり？', col: C.ochre },
      { n: '3', icon: qFastIcon, title: '休憩時間にサッと温かく食べられるから', sub: '江戸のファストフード！？', col: C.redUi },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：腹掛けポケット「どんぶり」→どんぶり鉢（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：お金を「どぼん！」と入れるポケット財布が語源！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: C.blueSoft, stroke: C.blueUi, tag: '① 職人の腹掛け', tagCol: C.blueUi, title: 'おなかの大ポケット', sub: 'お金や道具を何でもポイッ', draw: haragakeSvg(0, 4, 1.15) },
      { x: 960, start: cue(1), fill: '#fff8ec', stroke: C.ochre, tag: '② 投げこむ音「どぼん」', tagCol: C.ochre, title: '財布を「どんぶり」に！', sub: '深くて何でも入るからこの名前', draw: `<circle cx="-24" cy="-16" r="24" fill="${C.gold}" stroke="#8f6218" stroke-width="3.5"/><circle cx="26" cy="6" r="24" fill="${C.gold}" stroke="#8f6218" stroke-width="3.5"/><text x="0" y="54" font-size="26" font-weight="900" fill="${C.ochre}" text-anchor="middle">どぼん→どんぶり！</text>` },
      { x: 1575, start: cue(2), fill: '#eaf6e6', stroke: C.accent, tag: '③ 深い器へ広がった', tagCol: C.accent, title: '「どんぶり鉢」誕生！', sub: 'たっぷり入る大きな食器に', draw: donburiBowlSvg(0, 10, 1.15, t, false) },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 480, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -175 }) +
        g(st.draw, { x: 0, y: -20, s: 1.1 }) +
        ctext(0, 112, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 168, st.sub, { size: 23, w: 700, fill: C.muted }),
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

// ---------- 5. ヒミツ②：歌舞伎の幕間「うな丼」ファストフード革命（fastfood） ----------
SCENES.push({
  id: 'fastfood',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：江戸のファストフード革命！歌舞伎の幕間「うな丼」', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
      g(badge('歌舞伎の休憩時間に大ヒット！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      donburiBowlSvg(0, -12, 1.55, t, false) +
      ctext(0, 130, 'あつあつご飯にうなぎを挟んで保温！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 186, '短い休憩時間でもサッと温かく食べられる大発明', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('フタで蒸らして次々大進化！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        donburiBowlSvg(0, -10, 1.55, t, true) +
        ctext(0, 130, 'うな丼 → 天丼 → 親子丼 → 牛丼・かつ丼！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 186, '片手で持てて冷めにくい日本のスーパー食器', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('K', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：どんぶり勘定との伏線回収！） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：「どんぶり勘定」も同じポケットの親戚！', { fill: C.ochre, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('①「どんぶり勘定」の意味', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      haragakeSvg(0, -20, 1.45) +
      ctext(0, 132, 'ポケットからざっくりお金を出し入れ！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 188, '細かいメモをつけず大ざっぱに計算するたとえ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 2つの「どんぶり」がつながった！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        haragakeSvg(-145, -18, 1.05) +
        ctext(0, -18, '＝', { size: 54, w: 900, fill: C.accent }) +
        donburiBowlSvg(145, -8, 1.15, t, false) +
        ctext(0, 132, '食器も計算も、もとは江戸の粋な財布！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 188, '言葉のつながりがわかると歴史っておもしろいね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer：正解3番！） ----------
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
        ctext(-540, 2, '3', { size: 68, w: 900, fill: '#fff' }) +
        qFastIcon(-345, 0, 1.0) +
        text(-170, -18, '休憩や仕事の合間にサッと温かく食べられるから', { size: 36, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '江戸のお芝居文化が生んだファストフード！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['元は職人のポケット財布', C.blueUi],
        ['江戸のうな丼革命', C.redUi],
        ['どんぶり勘定も親戚', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ どんぶり探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① フタを開けた瞬間の湯気を観察！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          donburiBowlSvg(0, -4, 1.5, t, false) +
          ctext(0, 152, '冷めにくく蒸らす「丼フタの知恵」を体感！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 江戸の「丼クイズ」を出してみよう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          haragakeSvg(0, -12, 1.35) +
          ctext(0, 152, '「昔は財布だったんだよ！」と家族に話そう', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('どんぶり の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
