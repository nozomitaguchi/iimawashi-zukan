// ------------------------------------------------------------
// こがらし（深掘り図解版：落葉樹の冬ごもり・木枯らし1号4条件・春一番対比）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    o += g(
      card(530, 480, { fill: '#fff', stroke: col, sw: 4.5, rx: 30 }) +
      `<circle cx="0" cy="-130" r="56" fill="${col}"/>` +
      ctext(0, -126, num, { size: 58, w: 900, fill: '#fff' }) +
      ctext(0, 20, head, { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 110, sub, { size: 24, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}

// 北風と舞う落ち葉の木
function kogarashiTreeSvg(x, y, t, s = 1) {
  const drift = (t * 75) % 140;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 木の幹と枝 -->
    <path d="M -95 105 L -80 -55 M -80 -10 L -130 -62 M -80 -28 L -28 -78 M -80 -55 L -95 -105" fill="none" stroke="#7c5228" stroke-width="14" stroke-linecap="round"/>
    <!-- 残った紅葉 -->
    <circle cx="-130" cy="-68" r="24" fill="${C.ochre}" opacity="0.85"/>
    <circle cx="-96" cy="-102" r="22" fill="${C.redUi}" opacity="0.85"/>
    <!-- 風のライン -->
    <path d="M -155 -20 Q -60 -36 45 -18 Q 115 -6 145 -32" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -125 32 Q -30 16 75 34 Q 130 42 155 18" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    <!-- 舞う落ち葉3枚 -->
    ${[[-10, -45, C.redUi], [45, 5, C.ochre], [95, -55, '#d97706']].map(([lx, ly, col], i) => {
      const dx = (lx + drift + i * 25) % 160 - 20;
      const dy = ly + Math.sin(t * 4 + i) * 14;
      return `<ellipse cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" rx="16" ry="9" fill="${col}" transform="rotate(${(25 + i * 22).toFixed(0)} ${dx.toFixed(1)} ${dy.toFixed(1)})"/>`;
    }).join('')}
  </g>`;
}

// 気象庁「木枯らし1号」4条件＆西高東低気圧配置図
function winterPressureSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：西高東低マップ -->
    <g transform="translate(-260 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.blueUi}">西高東低の冬型！</text>
      <!-- 西：高気圧 -->
      <circle cx="-95" cy="-12" r="58" fill="#ffe4d6" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="-95" y="-2" text-anchor="middle" font-size="42" font-weight="900" fill="${C.redUi}">高</text>
      <text x="-95" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">西（大陸）</text>
      <!-- 東：低気圧 -->
      <circle cx="95" cy="-12" r="58" fill="#d4ebff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="95" y="-2" text-anchor="middle" font-size="42" font-weight="900" fill="${C.blueUi}">低</text>
      <text x="95" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">東（太平洋）</text>
      <!-- 北西の冷たい風矢印 -->
      <line x1="-32" y1="-22" x2="32" y2="-2" stroke="${C.blueUi}" stroke-width="7"/>
      <polygon points="44,2 22,-10 18,12" fill="${C.blueUi}"/>
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">冷たい北西風が日本へ！</text>
    </g>
    <!-- 右：4条件チェックリスト -->
    <g transform="translate(225 5)">
      <rect x="-220" y="-175" width="440" height="350" rx="22" fill="#fffaf0" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.redUi}">木枯らし1号の4条件</text>
      ${[
        [-68, '① 10月半ば〜11月末のあいだ', C.ink],
        [-8,  '② 西高東低の冬型の気圧配置', C.blueUi],
        [52,  '③ 北よりの風・秒速 8m 以上！', C.redUi],
        [112, '④ 発表は 東京 と 近畿 だけ！', C.accent],
      ].map(([cy, txt, col]) => `
        <rect x="-192" y="${cy - 24}" width="384" height="48" rx="12" fill="#fff" stroke="${col}" stroke-width="2.5"/>
        <text x="-174" y="${cy + 8}" font-size="23" font-weight="900" fill="${col}">${txt}</text>`).join('')}
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('こがらしの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 420);
    out += pop(kogarashiTreeSvg(0, 15, t, 1.48), t, 0.45, 700, 430);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'ただ寒い風だけじゃ', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, '「木枯らし1号」に', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 72, 'ならない！？', { size: 46, w: 900, fill: C.blueUi }),
      t, 0.8, 1260, 420);
    out += kidShow('S', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1300, 790, 1690, 800, 26);

    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「木枯らし1号」と発表される\n風の強さの条件は どれ？', [
      ['1', '秒速 2メートル 以上', 'そよ風 ぐらいの 強さ？'],
      ['2', '秒速 5メートル 以上', '自転車 ぐらいの 強さ？'],
      ['3', '秒速 8メートル 以上', '傘が さしにくい 強風！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：木は枯れてない！省エネ冬ごもり戦略', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('名前の由来', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      kogarashiTreeSvg(0, 18, t, 1.05) +
      text(0, 165, '葉を吹き飛ばし「木を枯らす風」', { size: 25, w: 900, fill: C.ink }),
      t, 0.3, 620, 425);
    out += g(arrowH(110, C.accent), { x: 910, y: 425, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('じつは かしこい戦略！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -52, '冬は日光＆水が不足', { size: 34, w: 900, fill: C.ink }) +
      text(0, 22, 'あえて葉を落として', { size: 36, w: 900, fill: C.accent }) +
      text(0, 96, '「省エネ冬ごもり」！', { size: 44, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 425);
    out += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 気象条件（weather） ----------
SCENES.push({
  id: 'weather',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：気象庁「木枯らし1号」の4条件', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(winterPressureSvg(0, 0, t, 1.22), t, 0.3, 960, 425);
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });

    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：風の向きで季節がスイッチ！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('冬のスイッチ', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -48, '木枯らし 1号', { size: 52, w: 900, fill: C.blueUi }) +
      text(0, 32, '北から吹く 冷たい強風', { size: 32, w: 900, fill: C.ink }) +
      text(0, 102, '10月半ば〜11月末', { size: 28, w: 700, fill: C.blueUi }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('春のスイッチ', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -48, '春一番', { size: 52, w: 900, fill: C.redUi }) +
      text(0, 32, '南から吹く 温かい強風', { size: 32, w: 900, fill: C.ink }) +
      text(0, 102, '立春〜春分のあいだ', { size: 28, w: 700, fill: C.redUi }),
      t, 0.9, 1300, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 3ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '③ 傘がさしにくい 秒速 8メートル 以上！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '西高東低＋北よりの風＋秒速8m以上が そろった最初の日！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '落ち葉が飛ぶ 向きを見て、北風か 南風か チェックしよう！', { size: 35, w: 900, fill: C.ink }) +
      text(0, 68, '風の向きと冷たさを感じると、小さな お天気はかせになれるよ！', { size: 28, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('こがらし', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
