// ------------------------------------------------------------
// 金平糖の語源（「金平糖（こんぺいとう）」は和菓子っぽいけど、実はポルトガル語 confeito（砂糖菓子）が語源！戦国時代に織田信長にも献上された南蛮語！）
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
    <circle cx="0" cy="0" r="64" fill="#38bdf8" stroke="${C.blueUi}" stroke-width="5"/>
    <ellipse cx="0" cy="0" rx="28" ry="64" fill="none" stroke="#fff" stroke-width="3.5"/>
    <line x1="-64" y1="0" x2="64" y2="0" stroke="#fff" stroke-width="3.5"/>
    <line x1="-54" y1="-30" x2="54" y2="-30" stroke="#fff" stroke-width="3"/>
    <line x1="-54" y1="30" x2="54" y2="30" stroke="#fff" stroke-width="3"/>
    <path d="M 38 -56 L 84 -42 L 38 -28 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="3"/>
    <line x1="38" y1="-58" x2="38" y2="-6" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fff8ea" stroke="${C.ochre}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ochre}">戦国時代のポルトガル語！「金平糖」の 語源！</text>
    <g transform="translate(-210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">ポルトガル語 confeito</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">⭐ 砂糖菓子の意味</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">1569年・織田信長に献上！</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.ochre}">音に合わせて「金平糖」と当て字</text>
    </g>
    <g transform="translate(210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#eef4fc" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">同じ時代のポルトガル語</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.blueUi}">🚢 パン・ボタン・カルタ</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">カステラ・合羽（かっぱ）も仲間</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.blueUi}">大航海時代の言葉のプレゼント！</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("金平糖", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#fff8ea", stroke: C.ochre }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "星みたいに かわいい 昔ながらの お菓子「金平糖（こんぺいとう）」！", { size: 20, w: 900, fill: C.blueUi }) +
      text(0, -2, "漢字で 書くから 純日本生まれと 思いきや…", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 76, "じつは 約450年前の ポルトガル語が 語源の 外来語だった！", { size: 23, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("S", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "「金平糖（こんぺいとう）」の もとに なった 外国語は どれかな？", [
      ["1", "英語の candy（キャンディ）", "英語の 言葉？"],
      ["2", "ポルトガル語の confeito\n（コンフェイト＝砂糖菓子）", "戦国時代に ポルトガル人が 伝えて、\n日本人が 漢字を 当てたんだよ！"],
      ["3", "フランス語の\nbonbon（ボンボン）", "フランス語の 言葉？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：ポルトガル語「confeito（コンフェイト）」＋ 江戸の 当て字「金平糖」！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("約450年前の 戦国時代、ポルトガルの 宣教師が", { fill: C.ochre, size: 23, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "日本へ 伝えた 砂糖菓子「confeito（コンフェイト）」！", { size: 20, w: 900, fill: C.redUi }) +
      text(0, 36, "1569年には 宣教師ルイス・フロイスが", { size: 26, w: 900, fill: C.ink }) +
      text(0, 110, "織田信長に ガラスの びんに 入れて プレゼントしたと 伝わるよ！", { size: 17, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("日本人は「コンフェイト」の 音に 合わせて、", { fill: C.accent, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "「金平糖（こんぺいとう）」という ステキな 漢字を 当てたんだ！", { size: 18, w: 900, fill: C.accent }) +
      text(0, 36, "さらに 日本の 職人たちが 長い 時間を かけて 作る", { size: 21, w: 900, fill: C.ink }) +
      text(0, 110, "かわいい トゲトゲの 星型へ 進化させたんだよ！", { size: 23, w: 700, fill: C.blueUi }),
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
    o += g(badge("ヒミツ②：戦国〜江戸時代に 伝わった「ポルトガル語由来の 日本語」は いっぱい あるよ！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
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
    o += g(badge("はかせの まめちしき：じつは ポルトガル語だった 身近な 言葉 4選！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "「金平糖（こんぺいとう）」＝ ポルトガル語 confeito（砂糖菓子）！", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -36, "「カステラ」＝ スペインの カスティーリャ王国（ポルトガル語 Castela）が 語源！", { size: 30, w: 900, fill: C.redUi }) +
      text(0, 48, "「パン」「天ぷら」「ボタン」「カルタ」「かっぱ（合羽）」も ぜんぶ ポルトガル語由来と されるよ！", { size: 24, w: 900, fill: C.ink }) +
      text(0, 126, "漢字で 書く 言葉の 中にも、大航海時代の 世界との 出会いが 隠れているんだね！", { size: 28, w: 900, fill: C.accent }),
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
      text(0, -28, "② ポルトガル語の confeito（コンフェイト＝砂糖菓子）！", { size: 40, w: 900, fill: C.redUi }) +
      text(0, 46, "戦国時代に 織田信長へ 贈られた ポルトガル語に、日本人が「金平糖」と 当て字したんだよ！", { size: 27, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "「パン・ボタン・カルタ・金平糖」など、ポルトガル語由来の 言葉を おうちの 人と いくつ 見つけられるか 探してみよう！", { size: 20, w: 900, fill: C.ink }) +
      text(0, 68, "「金平糖は 織田信長も 食べたって 伝わる ポルトガル語なんだって！」と 話してみてね！", { size: 25, w: 700, fill: C.accent }),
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
    out += g(badge("金平糖の語源", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
