// ------------------------------------------------------------
// さわり（「話のさわりだけ教えて」の「さわり」は最初の方ではない！？本来は浄瑠璃の「一番の聞きどころ・サビ」のこと！）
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
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#f5eefc" stroke="${C.purple}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.purple}">最初じゃない！？「さわり」の 本来の意味！</text>
    <g transform="translate(-210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff" stroke="${C.purple}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.purple}">本来の意味（浄瑠璃）</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.purple}">🎵 一番のサビ・見せ場</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">江戸の義太夫節の聴かせどころ</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.purple}">クライマックス・要点のこと！</text>
    </g>
    <g transform="translate(210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff8ea" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">よくある誤用</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">🚪 最初の導入部分</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">「ちょっと触る」からの誤解</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.ochre}">入口は「冒頭・あらすじ」が◎</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("話のさわり", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#f5eefc", stroke: C.purple }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "「映画の さわりだけ 教えて！」", { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -2, "「最初の ちょっとだけ」と 思って いない？", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 76, "じつは 本来の 意味は まったく 逆の アレ だった！？", { size: 26, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("S", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "「話の さわり」の 本来の 意味として 正しいのは どれかな？", [
      ["1", "お話の いちばん\n最初の 導入部分", "「ちょっと 触る」から\n勘違いされやすいんだ！"],
      ["2", "歌や 物語の なかで、いちばん\n盛り上がる「聞きどころ・サビ・見せ場」", "江戸時代の 浄瑠璃（じょうるり）の 一番\n泣ける クライマックスが 語源だよ！"],
      ["3", "お話が 終わった\nあとの エンディング", "最後の おまけの こと？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：江戸の 芸能「義太夫節（浄瑠璃）」の いちばん 盛り上がる「聴かせどころ」！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("江戸時代の 人形浄瑠璃（義太夫節）が ルーツ！", { fill: C.ochre, size: 23, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "物語の 一番 クライマックスで、別の ジャンルの", { size: 23, w: 900, fill: C.redUi }) +
      text(0, 36, "美しい メロディに「触（さわ）る＝似ている」部分を", { size: 21, w: 900, fill: C.ink }) +
      text(0, 110, "「さわり（触り）」と 呼んで 大人気に なったんだよ！", { size: 20, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("だから 本来は 歌の「サビ」・物語の「一番の見せ場」！", { fill: C.accent, size: 19, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "「話のさわり」＝「一番 おもしろい クライマックス」！", { size: 20, w: 900, fill: C.accent }) +
      text(0, 36, "でも「ちょっと 触る（入口だけ）」と 勘違い されて、", { size: 20, w: 900, fill: C.ink }) +
      text(0, 110, "「最初の 少しだけ」と いう 使い方も 広まったんだ！", { size: 21, w: 700, fill: C.blueUi }),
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
    o += g(badge("ヒミツ②：「ネタバレしないで さわりだけ！」と言うと 本来は 矛盾しちゃう！？", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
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
    o += g(badge("はかせの まめちしき：使い分けの コツを 覚えよう！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "本来の 使い方：「この 曲の さわり（サビ）だけ 歌って！」＝ いちばん 盛り上がる 部分。", { size: 27, w: 900, fill: C.blueUi }) +
      text(0, -36, "※映画の ネタバレを 避けたい ときに「さわりだけ 教えて」と 言うと、本来の 意味を 知っている 人は「え、クライマックス 言っちゃって いいの！？」と 驚くかも！", { size: 19, w: 900, fill: C.redUi }) +
      text(0, 48, "入口だけ 聞きたい ときは「あらすじ」や「冒頭（ぼうとう）だけ」と 言うと ばっちり 伝わるよ！", { size: 25, w: 900, fill: C.ink }) +
      text(0, 126, "江戸時代の 伝統芸能が 現代の 日常語に 残っているのが おもしろいね！", { size: 28, w: 900, fill: C.accent }),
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
      text(0, -28, "② 歌や 物語の なかで、いちばん 盛り上がる「聞きどころ・サビ・見せ場」！", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 46, "江戸の 浄瑠璃の 一番の 聴かせどころが 語源で、「最初の 導入」と 勘違い されやすい 言葉だよ！", { size: 25, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "好きな 曲の サビを 歌うときに、「これが この曲の 本来の さわり なんだよ！」と 話してみよう！", { size: 25, w: 900, fill: C.ink }) +
      text(0, 68, "「最初だけ 聞きたい ときは 冒頭って 言うんだよ！」と 教えてあげてね！", { size: 25, w: 700, fill: C.accent }),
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
    out += g(badge("さわり", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
