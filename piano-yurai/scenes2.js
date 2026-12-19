// ------------------------------------------------------------
// ピアノの語源（「ピアノ（piano）」はイタリア語「pianoforte（弱くも強くも弾ける楽器）」の略！音楽の授業で習う強弱記号 p・f とのつながりを解説！）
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
    <rect x="-86" y="-44" width="172" height="88" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
    <line x1="-52" y1="-44" x2="-52" y2="44" stroke="${C.ink}" stroke-width="3"/>
    <line x1="-18" y1="-44" x2="-18" y2="44" stroke="${C.ink}" stroke-width="3"/>
    <line x1="18" y1="-44" x2="18" y2="44" stroke="${C.ink}" stroke-width="3"/>
    <line x1="52" y1="-44" x2="52" y2="44" stroke="${C.ink}" stroke-width="3"/>
    <rect x="-64" y="-44" width="22" height="50" fill="${C.ink}"/><rect x="-30" y="-44" width="22" height="50" fill="${C.ink}"/>
    <rect x="6" y="-44" width="22" height="50" fill="${C.ink}"/><rect x="40" y="-44" width="22" height="50" fill="${C.ink}"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fff8ea" stroke="${C.ochre}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ochre}">p＋f＝ピアノフォルテ！「ピアノ」の語源！</text>
    <g transform="translate(-210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">piano（ピアノ）</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">🎵 弱く（p）</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">イタリア語で「静か・弱く」</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.ochre}">強弱記号の p と同じ言葉！</text>
    </g>
    <g transform="translate(210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#eef4fc" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">forte（フォルテ）</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.blueUi}">🎶 強く（f）</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">イタリア語で「強く」</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.blueUi}">pianoforte が略され「ピアノ」に！</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("ピアノ", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#fff8ea", stroke: C.ochre }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "音楽室で おなじみの 楽器「ピアノ（piano）」！", { size: 29, w: 900, fill: C.blueUi }) +
      text(0, -2, "実は もともとの 名前は「ピアノフォルテ」って 長い 名前だったんだよ！", { size: 22, w: 900, fill: C.redUi }) +
      text(0, 76, "しかも 音楽の 授業で 習う「ある 記号」が そのまま 語源！？ のぞいてみよう！", { size: 20, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("S", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "「ピアノ（もとは ピアノフォルテ）」の イタリア語での 意味は どれかな？", [
      ["1", "「白と 黒の 鍵盤\n（けんばん）」", "白黒の 話？"],
      ["2", "「弱く（ピアノ）も 強く\n（フォルテ）も 弾ける 楽器」", "イタリア語の piano（弱く）＋ forte\n（強く）！ 強弱を つけられる 大発明だったんだよ！"],
      ["3", "「木で できた 大きな 箱」", "木の箱の 話？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：イタリア語「piano（弱く）」＋「forte（強く）」の略！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("ピアノが 生まれる 前の 鍵盤楽器（チェンバロ）は、弦を ツメで はじく 仕組みで", { fill: C.ochre, size: 16, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "音を 強く 弾いたり 弱く 弾いたり するのが 難しかったんだよ！", { size: 18, w: 900, fill: C.redUi }) +
      text(0, 36, "そこで 約300年前の イタリアで、ハンマーで 弦を たたいて", { size: 19, w: 900, fill: C.ink }) +
      text(0, 110, "「弱く（piano）も 強く（forte）も 弾ける」新しい 楽器が 発明されたんだ！", { size: 16, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("正式な 名前は「クラヴィチェンバロ・コル・ピアノ・エ・フォルテ」という 超ロング名！", { fill: C.accent, size: 16, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "それが「ピアノフォルテ」に 短くなり、さらに 前の 部分だけの", { size: 18, w: 900, fill: C.accent }) +
      text(0, 36, "「ピアノ（piano）」に 縮まって 世界中に 広まったんだよ！", { size: 18, w: 900, fill: C.ink }) +
      text(0, 110, "音楽の 強弱記号「p（ピアノ＝弱く）」「f（フォルテ＝強く）」と 同じだね！", { size: 16, w: 700, fill: C.blueUi }),
      t, 0.95, 1320, 445);
    o += kidShow("B", t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 5. 図解（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ②：「p（弱く）＋f（強く）」＝「ピアノフォルテ」→「ピアノ」！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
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
    o += g(badge("はかせの まめちしき：音楽の 授業で よく 見る イタリア語の 強弱記号！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "「p（ピアノ）」＝ 弱く！ 「pp（ピアニッシモ）」＝ とても 弱く！", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -36, "「f（フォルテ）」＝ 強く！ 「ff（フォルティッシモ）」＝ とても 強く！", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 48, "ピアノを 発明したのは イタリアの バルトロメオ・クリストフォリ（1700年ごろ）だよ！", { size: 28, w: 900, fill: C.ink }) +
      text(0, 126, "日本語では むかし ピアノを「洋琴（ようきん）」と 訳していたことも あるんだね！", { size: 28, w: 900, fill: C.accent }),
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
      text(0, -28, "② 「弱く（ピアノ）も 強く（フォルテ）も 弾ける 楽器」！", { size: 40, w: 900, fill: C.redUi }) +
      text(0, 46, "イタリア語の「pianoforte」が 略されて「ピアノ」に！ 音楽の 強弱記号と 同じなんだよ！", { size: 27, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "おうちの 人に「『ピアノ』って 実は すごく 長い 名前の 略なんだって！」と クイズを 出してみよう！", { size: 24, w: 900, fill: C.ink }) +
      text(0, 68, "「『弱くも 強くも 弾ける＝ピアノフォルテ』の 略なんだよ！」と 教えてあげてね！", { size: 25, w: 700, fill: C.accent }),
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
    out += g(badge("ピアノの語源", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
