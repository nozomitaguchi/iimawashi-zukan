// ------------------------------------------------------------
// こくばん の ひみつ（深掘り図解版：曲面黒板・3大工夫・ホタテチョーク）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 曲面黒板（上から見たカーブ図解）
function curvedBoardSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -115 -34 Q 0 -64 115 -34" fill="none" stroke="#2c6345" stroke-width="18" stroke-linecap="round"/>
    <path d="M -115 -34 Q 0 -64 115 -34" fill="none" stroke="#8fd1a6" stroke-width="4" stroke-linecap="round"/>
    <!-- 窓からの光と反射 -->
    <line x1="-110" y1="36" x2="-40" y2="-38" stroke="#f5ca45" stroke-width="4.5" stroke-dasharray="6 5"/>
    <line x1="-40" y1="-38" x2="10" y2="20" stroke="#f5ca45" stroke-width="4.5"/>
    <!-- 端の席の生徒 -->
    <circle cx="-92" cy="48" r="14" fill="${C.blueUi}"/><circle cx="0" cy="54" r="14" fill="${C.accent}"/><circle cx="92" cy="48" r="14" fill="${C.redUi}"/>
    <text x="0" y="92" font-size="20" font-weight="900" fill="${C.accent}" text-anchor="middle">ゆるやかカーブで端の席もまぶしくない！</text>
  </g>`;
}

// 緑の黒板大イラスト
function greenBoardSvg(x, y, s = 1, black = false) {
  const fill = black ? '#2b2f33' : '#265c42';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-108" y="-60" width="216" height="120" rx="8" fill="${fill}" stroke="#9a6b3b" stroke-width="10"/>
    <line x1="-74" y1="-16" x2="54" y2="-16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <line x1="-74" y1="12" x2="18" y2="12" stroke="#ffd97a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="72" cy="24" r="10" fill="${C.redUi}" stroke="#fff" stroke-width="2.5"/>
    <rect x="-112" y="56" width="224" height="12" rx="4" fill="#b3804d"/>
  </g>`;
}

// ホタテの貝殻→チョークイラスト
function scallopChalkSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- ホタテ貝殻 -->
    <g transform="translate(-95 0)">
      <path d="M 0 38 L -48 -14 Q -24 -48 0 -46 Q 24 -48 48 -14 Z" fill="#f7ead7" stroke="#b5946b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 0 34 L -26 -30 M 0 34 L 0 -40 M 0 34 L 26 -30" stroke="#cfb18c" stroke-width="3"/>
    </g>
    ${arrow(-30, 0, 35, 0, { color: C.accent, width: 9, head: 20 })}
    <!-- チョーク3本 -->
    <g transform="translate(105 0)">
      <rect x="-42" y="-34" width="84" height="16" rx="5" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
      <rect x="-42" y="-8" width="84" height="16" rx="5" fill="#ffd97a" stroke="#c99527" stroke-width="3"/>
      <rect x="-42" y="18" width="84" height="16" rx="5" fill="#ff9b9b" stroke="${C.redUi}" stroke-width="3"/>
    </g>
  </g>`;
}

function qTiltIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="rotate(14)">${greenBoardSvg(0, 0, 0.52, false)}</g>
  </g>`;
}
function qCurveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -56 -16 Q 0 -44 56 -16" fill="none" stroke="#265c42" stroke-width="14" stroke-linecap="round"/>
    <circle cx="-44" cy="28" r="10" fill="${C.blueUi}"/><circle cx="0" cy="34" r="10" fill="${C.accent}"/><circle cx="44" cy="28" r="10" fill="${C.redUi}"/>
  </g>`;
}
function qWaveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -56 0 Q -28 -28 0 0 Q 28 28 56 0" fill="none" stroke="#265c42" stroke-width="14" stroke-linecap="round"/>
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
      g(badge('きょうの がっこう・かがく', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'こくばん の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, 'じつは「真っ直ぐじゃない」＆3つの隠し工夫！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#eef7f1', stroke: '#b7dec7', sw: 4, rx: 32 }) +
      greenBoardSvg(-365, -8, 1.3, true) +
      ctext(-365, 132, '明治：本当に真っ黒（まぶしい！）', { size: 24, w: 900, fill: C.ink }) +
      arrow(-175, -8, 175, -8, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('3大ハイテク進化！', { fill: C.redUi, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -72 }) +
      greenBoardSvg(365, -8, 1.3, false) +
      ctext(365, 132, 'いま：深緑＋カーブ＋凸凹＋鉄板！', { size: 24, w: 900, fill: C.accent }),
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
    o += g(badge('3たくクイズ：横から見ると平らじゃない黒板、どんな形にしてる？', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qTiltIcon, title: '全体がナナメに傾いている', sub: 'チョークの粉が落ちるよう？', col: C.blueUi },
      { n: '2', icon: qCurveIcon, title: 'ゆるやかに「カーブ」している', sub: '端の席でも光が反射しない！？', col: C.redUi },
      { n: '3', icon: qWaveIcon, title: '波みたいにデコボコしている', sub: '先生の手が届きやすいよう？', col: C.ochre },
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

// ---------- 4. ヒミツ①：3つの隠し工夫（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：みんな気づかない！学校の黒板「3つの隠し工夫」', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: '#eaf6e6', stroke: C.accent, tag: '工夫① 目にやさしい深緑', tagCol: C.accent, title: '黒→JISの深緑へ！', sub: '光の反射をカットして疲れにくい', draw: greenBoardSvg(0, 0, 0.92, false) },
      { x: 960, start: cue(1), fill: C.blueSoft, stroke: C.blueUi, tag: '工夫② ゆるやか曲面カーブ', tagCol: C.blueUi, title: '端の席からもくっきり', sub: '窓の光が反射しにくい角度！', draw: curvedBoardSvg(0, -8, 0.92) },
      { x: 1575, start: cue(2), fill: '#fdeef3', stroke: C.redUi, tag: '工夫③ 細かな凸凹＋鉄板', tagCol: C.redUi, title: '書きやすく磁石もピタッ', sub: 'ザラザラがチョークの粉をキャッチ', draw: `<rect x="-86" y="-42" width="172" height="84" rx="10" fill="#265c42" stroke="#9a6b3b" stroke-width="6"/><path d="M -70 -10 L -50 -20 L -30 -10 L -10 -20 L 10 -10 L 30 -20 L 50 -10 L 70 -20" fill="none" stroke="#9ff0ca" stroke-width="4"/><circle cx="0" cy="18" r="14" fill="${C.redUi}" stroke="#fff" stroke-width="3"/>` },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 480, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -175 }) +
        g(st.draw, { x: 0, y: -16, s: 1.0 }) +
        ctext(0, 122, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 174, st.sub, { size: 22, w: 700, fill: C.muted }),
        { x: st.x, y: 480, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 480, steps[i + 1].x - 265, 480, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return o;
  }
});

// ---------- 5. ヒミツ②：ホタテ貝殻のエコチョーク（chalk） ----------
SCENES.push({
  id: 'chalk',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：日本のチョークは「ホタテの貝殻」から作るエコ発明！', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('捨てられる貝殻を再利用！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      scallopChalkSvg(0, -18, 1.35) +
      ctext(0, 128, '北海道のホタテの貝殻（炭酸カルシウム）！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 184, '海のごみを減らして学校で大活躍するリサイクル', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('重みがあって粉が舞いにくい！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        greenBoardSvg(0, -24, 1.3, false) +
        ctext(0, 128, '手が荒れにくく、くっきり書ける日本製！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 184, '黒板とチョークのペアで教室の空気も守っているよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: kR }
      );
    }
    o += kidShow('B', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：緑でも「黒板」＆英語ではチョークボード！', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('① 日本は「黒板」の名前が定着！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      greenBoardSvg(0, -24, 1.3, false) +
      ctext(0, 124, '明治の「ブラックボード」の訳がそのまま残った', { size: 27, w: 900, fill: C.ink }) +
      ctext(0, 180, '色が変わっても親しみのある名前を大事にしたんだ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
        g(badge('② 英語は「チョークボード」へ！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        `<rect x="-250" y="-70" width="500" height="114" rx="22" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/>` +
        ctext(0, -28, 'Blackboard → Chalkboard！', { size: 31, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '（緑でも使える呼び方へ変化）', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 124, '言葉も道具と一緒に時代にあわせて変わるよ', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 180, '教室の前に広がるやさしい発明に感謝だね！', { size: 23, w: 700, fill: C.muted }),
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
        qCurveIcon(-345, 0, 1.05) +
        text(-170, -18, '光が反射しにくいようゆるやかにカーブしている', { size: 37, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '深緑・曲面・凸凹・鉄板のすごい工夫の結晶！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['曲面カーブで反射防止', C.blueUi],
        ['細かな凸凹＋鉄板', C.accent],
        ['ホタテ貝殻チョーク', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 教室の黒板探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 一番端の席からカーブをチェック！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          curvedBoardSvg(0, -12, 1.15) +
          ctext(0, 152, '横からすかして見るとゆるやかなカーブがわかるよ', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 細かなザラザラ＆ホタテチョーク！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          scallopChalkSvg(0, -14, 1.25) +
          ctext(0, 152, '指でそっと触ってザラザラの秘密を確かめてね', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('こくばん の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
