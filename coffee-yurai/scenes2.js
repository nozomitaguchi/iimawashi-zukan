// ------------------------------------------------------------
// コーヒーの由来（アラビア語 qahwa／エチオピアのカファ地方説×焙煎のメイラード反応で生まれる数百種の香り成分）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    const hMax = Math.max(...head.split('\n').map(x => x.length));
    const sMax = Math.max(...sub.split('\n').map(x => x.length));
    const hSz = Math.min(28, Math.max(19, Math.floor(470 / Math.max(hMax, 1))));
    const sSz = Math.min(22, Math.max(16, Math.floor(470 / Math.max(sMax, 1))));
    o += g(
      `<rect x="-257" y="-230" width="530" height="480" rx="30" fill="#dfd5c3" opacity="0.55"/>` +
      card(530, 480, { fill: '#fff', stroke: col, sw: 5, rx: 30 }) +
      `<rect x="-265" y="-240" width="530" height="22" rx="11" fill="${col}" opacity="0.22"/>` +
      `<circle cx="0" cy="-138" r="54" fill="${col}"/>` +
      ctext(0, -134, num, { size: 54, w: 900, fill: '#fff' }) +
      ctext(0, 4, head, { size: hSz, w: 900, fill: C.ink }) +
      `<line x1="-195" y1="76" x2="195" y2="76" stroke="#ede5d4" stroke-width="3"/>` +
      ctext(0, 136, sub, { size: sSz, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}

function heroSvg(x, y, t, s = 1) {
  const bob = Math.sin(t * 2.4) * 4;
  return `<g transform="translate(${x} ${y + bob}) scale(${s})">
    <ellipse cx="0" cy="24" rx="68" ry="48" fill="#d97742" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M -52 -12 Q 0 -64 52 -12" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <path d="M 62 10 L 96 -14 L 102 -2 L 66 28 Z" fill="#d97742" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="0" cy="-18" rx="34" ry="12" fill="#f3a668" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="0" cy="-32" r="9" fill="${C.ink}"/>
    <path d="M 106 -22 Q 118 -40 108 -56 M 120 -18 Q 134 -34 124 -48" fill="none" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fff8ea" stroke="${C.ochre}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ochre}">コーヒーの いい香りの 正体「焙煎」の 科学！</text>
    <g transform="translate(-280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#fff3f0" stroke="${C.redUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">① 赤い実の種</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">🍒 コーヒーチェリー</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">果肉の中の白っぽい種</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.redUi}">生ではまだ青臭い</text>
    </g>
    <path d="M -148 20 L -116 20" stroke="${C.ochre}" stroke-width="6"/><polygon points="-108,20 -122,11 -122,29" fill="${C.ochre}"/>
    <path d="M 112 20 L 144 20" stroke="${C.ochre}" stroke-width="6"/><polygon points="152,20 138,11 138,29" fill="${C.ochre}"/>
    <g transform="translate(0 20)">
      <rect x="-106" y="-102" width="212" height="204" rx="18" fill="#fff" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">② 焙煎（約200℃）</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">🔥 メイラード反応</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">糖とアミノ酸が化学変化</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ochre}">茶色くこんがり変身！</text>
    </g>
    <g transform="translate(280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#eef8f0" stroke="${C.greenUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.greenUi}">③ 香り大爆発！</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.greenUi}">☕ 数百種の香り</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">香ばしさとコクが誕生</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.greenUi}">※子どもは麦茶が安心</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("コーヒーの由来", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#fff8ea", stroke: C.ochre }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "大人が ほっと 一息つく「コーヒー」", { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -2, "もとは 白っぽい 生の 種なのに", { size: 38, w: 900, fill: C.redUi }) +
      text(0, 76, "なぜ 茶色くて いい香りに なるの？", { size: 34, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("B", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "コーヒーの 名前の 由来として 有名な 説は どれかな？", [
      ["1", "「黒い 宝石」という\nフランス語から", "見た目が 黒いから 宝石に たとえた？"],
      ["2", "アラビア語の「カフワ」や\nエチオピアの 地名", "中東や アフリカから\n世界じゅうへ 広まった！"],
      ["3", "「眠気を 吹き飛ばす」という\n英語の 略語", "英語の 頭文字を 合わせた？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：アラビア語「カフワ」＆ ヤギ飼いの 伝説！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("ことばの ルーツ（諸説あり）", { fill: C.ochre, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "アラビア語の「カフワ（qahwa）」や", { size: 31, w: 900, fill: C.redUi }) +
      text(0, 36, "原産地 エチオピアの「カファ地方」が", { size: 26, w: 900, fill: C.ink }) +
      text(0, 110, "語源と いう 説が 有名だよ！", { size: 24, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("発見の 伝説（カルディの 物語）", { fill: C.accent, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "赤い 実を 食べた ヤギが 元気に 跳ねたのを", { size: 25, w: 900, fill: C.accent }) +
      text(0, 36, "ヤギ飼いの 少年が 見つけた という お話も！", { size: 25, w: 900, fill: C.ink }) +
      text(0, 110, "オランダ語 koffie から 日本へ 伝わったよ", { size: 24, w: 700, fill: C.blueUi }),
      t, 0.95, 1320, 445);
    o += kidShow("S", t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 5. 図解（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ②：生の 豆を「焙煎」すると 香り成分が 大爆発！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(scienceSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    o += kidShow("K", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge("はかせの まめちしき：コーヒー豆は じつは「フルーツの 種」！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "コーヒーの 木には さくらんぼ みたいな「コーヒーチェリー」という 赤い 実が なるよ！", { size: 28, w: 900, fill: C.blueUi }) +
      text(0, -36, "その 中の 種を とりだして 乾かしたのが「生豆（なままめ）」で、最初は 緑がかった 白っぽい 色なんだ。", { size: 23, w: 900, fill: C.redUi }) +
      text(0, 48, "約200℃で 煎る（焙煎する）と、糖と アミノ酸が 反応する「メイラード反応」で 茶色く いい香りに！", { size: 24, w: 900, fill: C.ink }) +
      text(0, 126, "カフェインが 入っているから、子どもは 大きくなってから 楽しもうね（麦茶や デカフェなら OK！）。", { size: 24, w: 900, fill: C.accent }),
      t, 0.3, 960, 445);
    o += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return o;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-672" y="-98" width="1360" height="215" rx="28" fill="#e8d6c3" opacity="0.55"/>` +
      card(1360, 215, { fill: '#fffdf7', stroke: C.redUi, sw: 5.5 }) +
      `<text x="-620" y="-44" font-size="44" fill="#f59e0b">★</text><text x="580" y="-44" font-size="44" fill="#f59e0b">★</text>` +
      text(0, -28, "② アラビア語の「カフワ」や エチオピアの 地名（カファ）！", { size: 40, w: 900, fill: C.redUi }) +
      text(0, 46, "アフリカ・中東から ヨーロッパへ 伝わり、オランダ語の koffie が 日本の「コーヒー」に なったよ！", { size: 24, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "おうちや お店で コーヒーの 香りを かいだら、「赤い実の 種なんだよ」と 思い出してみよう！", { size: 26, w: 900, fill: C.ink }) +
      text(0, 68, "「珈琲」という 漢字を 考えた 江戸時代の 蘭学者の 工夫も 調べてみてね！", { size: 25, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    o += kidShow('S', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('B', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge("コーヒーの由来", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
