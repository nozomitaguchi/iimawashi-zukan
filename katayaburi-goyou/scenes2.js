// ------------------------------------------------------------
// 型破り（「型破り」はルール無視じゃない！基本の「型」を身につけた人がさらに超えること。基本がないのは「型なし」（中村勘三郎の名言））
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
    <rect x="-86" y="-56" width="172" height="112" rx="14" fill="#fff7e6" stroke="${C.ochre}" stroke-width="5"/>
    <rect x="-98" y="-64" width="18" height="128" rx="8" fill="#8b5a2b" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="80" y="-64" width="18" height="128" rx="8" fill="#8b5a2b" stroke="${C.ink}" stroke-width="3.5"/>
    <line x1="-56" y1="-22" x2="56" y2="-22" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-56" y1="6" x2="56" y2="6" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-56" y1="34" x2="22" y2="34" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fff3f0" stroke="${C.redUi}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.redUi}">日本の成長の知恵！「守・破・離」3ステップ！</text>
    <g transform="translate(-280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#f0f7ff" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">① 守（しゅ）</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">📘 基本を守る</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">お手本や型を徹底練習</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.blueUi}">ここが大事！（ないと型なし）</text>
    </g>
    <path d="M -148 20 L -116 20" stroke="${C.redUi}" stroke-width="6"/><polygon points="-108,20 -122,11 -122,29" fill="${C.redUi}"/>
    <path d="M 112 20 L 144 20" stroke="${C.redUi}" stroke-width="6"/><polygon points="152,20 138,11 138,29" fill="${C.redUi}"/>
    <g transform="translate(0 20)">
      <rect x="-106" y="-102" width="212" height="204" rx="18" fill="#fff" stroke="${C.redUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">② 破（は）</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">⚡ 型を破る！</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">基本を土台に新しい工夫</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.redUi}">→ これが「型破り」！</text>
    </g>
    <g transform="translate(280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#eef8f0" stroke="${C.greenUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.greenUi}">③ 離（り）</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.greenUi}">🌟 オリジナル</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">型から離れて自分の道へ</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.greenUi}">世界に1つのスタイル完成</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("型破り", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#fff3f0", stroke: C.redUi }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "すごい アイデアを「型破り！」って ほめるよね", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -2, "ルールを 無視する ことだと 思ったら", { size: 37, w: 900, fill: C.redUi }) +
      text(0, 76, "じつは 全然 ちがう 言葉だった！？", { size: 34, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("B", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "歌舞伎の 名人・中村勘三郎さんが 語った「型破り」と「型なし」の 大事な ちがいは？", [
      ["1", "「型破り」は 紙を 破ること、\n「型なし」は 紙が ないこと", "工作の 道具の ちがい？"],
      ["2", "基本の「型」を しっかり\n身につけてから 超えるのが「型破り」", "基本が ないまま 好き勝手するのは\n「型なし（形無し）」！"],
      ["3", "どちらも まったく\n同じ ほめ言葉", "自由なら なんでも 型破り？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：「型（基本）」がある人だけが「型を 破れる」！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("型破り（かたやぶり）", { fill: C.ochre, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "基本の「型（ルール・技術）」を しっかり マスターし", { size: 21, w: 900, fill: C.redUi }) +
      text(0, 36, "その 枠を 突き破って 新しい すごさを 生み出す！", { size: 22, w: 900, fill: C.ink }) +
      text(0, 110, "だから「かっこいい ほめ言葉」なんだよ！", { size: 24, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("形無し（かたなし）", { fill: C.accent, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "基本の 型が まだ ないまま 好き勝手 やって", { size: 25, w: 900, fill: C.accent }) +
      text(0, 36, "ぐちゃぐちゃに なってしまう こと！", { size: 26, w: 900, fill: C.ink }) +
      text(0, 110, "まずは「守破離（しゅはり）」の「守」から！", { size: 24, w: 700, fill: C.blueUi }),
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
    o += g(badge("ヒミツ②：日本の 成長 3ステップ「守・破・離（しゅはり）」！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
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
    o += g(badge("はかせの まめちしき：スポーツも 絵も 音楽も「守・破・離」が 最強！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "日本の 武道や 茶道には「守破離（しゅはり）」という 有名な 成長の 言葉が あるよ！", { size: 29, w: 900, fill: C.blueUi }) +
      text(0, -36, "① 守（基本の 型を しっかり 守る）→ ② 破（型を 破って 工夫する）→ ③ 離（自分だけの スタイルを つくる）！", { size: 21, w: 900, fill: C.redUi }) +
      text(0, 48, "ピカソも すごい 個性的な 絵を 描く 前に、写真みたいに リアルな 基本の デッサンが 超うまかったんだよ！", { size: 23, w: 900, fill: C.ink }) +
      text(0, 126, "基本を 大切に するからこそ、自由な アイデアが もっと かっこよく 輝くんだね！", { size: 28, w: 900, fill: C.accent }),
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
      text(0, -28, "② 基本の「型」を しっかり 身につけてから 超えるのが「型破り」！", { size: 36, w: 900, fill: C.redUi }) +
      text(0, 46, "基本が ないまま 好き勝手するのは「型なし（形無し）」！ まず 基本を 覚えるのが カッコよさの 近道だよ！", { size: 23, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "スポーツや 勉強、絵などで、まず「基本の 型」を 1つ ていねいに 練習してみよう！", { size: 30, w: 900, fill: C.ink }) +
      text(0, 68, "「型破りと 型なしの ちがい、知ってる？」と 家族に 話してみてね！", { size: 25, w: 700, fill: C.accent }),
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
    out += g(badge("型破り", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
