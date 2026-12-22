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
// ------------------------------------------------------------
// いしばしをたたいてわたる（深掘り図解版：石橋×打音検査科学×叩きすぎ注意）
// ------------------------------------------------------------

// アーチ石橋＋コンコン点検イラスト
function stoneBridgeSvg(x, y, t, s = 1) {
  const tap = Math.sin(t * 6) * 8;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 川 -->
    <rect x="-155" y="45" width="310" height="58" rx="12" fill="#9cd8f5"/>
    <!-- 石橋アーチ -->
    <path d="M -145 55 L -145 -22 Q 0 -76 145 -22 L 145 55 L 92 55 Q 0 -32 -92 55 Z" fill="#b8b2a6" stroke="#59534a" stroke-width="5"/>
    <!-- 石の目地線 -->
    <line x1="-80" y1="-44" x2="-68" y2="12" stroke="#59534a" stroke-width="3"/>
    <line x1="0" y1="-52" x2="0" y2="-4" stroke="#59534a" stroke-width="3"/>
    <line x1="80" y1="-44" x2="68" y2="12" stroke="#59534a" stroke-width="3"/>
    <!-- コンコン波紋 -->
    <g transform="translate(0 ${(-64 + tap * 0.4).toFixed(1)})">
      <path d="M -28 -10 Q 0 -32 28 -10" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
      <text x="0" y="-36" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">コンコン！</text>
    </g>
  </g>`;
}

// 打音検査（高い音カンカン＝安全 vs 低い音ボコボコ＝空洞）図解
function tapSoundScienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.accent}">中身ぎっしり（安全！）</text>
      <rect x="-110" y="-42" width="220" height="88" rx="10" fill="#b8b2a6" stroke="#59534a" stroke-width="4"/>
      <!-- 細かい高い音波 -->
      <path d="M -95 -68 Q -80 -94 -65 -68 T -35 -68 T -5 -68 T 25 -68 T 55 -68 T 85 -68" fill="none" stroke="${C.accent}" stroke-width="5"/>
      <text x="0" y="96" text-anchor="middle" font-size="30" font-weight="900" fill="${C.accent}">カンカン！（高い音）</text>
      <text x="0" y="136" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">しっかり固くて異常なし！</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">中にヒビ・空洞あり！</text>
      <rect x="-110" y="-42" width="220" height="88" rx="10" fill="#b8b2a6" stroke="#59534a" stroke-width="4"/>
      <ellipse cx="0" cy="4" rx="54" ry="24" fill="#3a352e"/>
      <!-- ゆっくり低い音波 -->
      <path d="M -95 -68 Q -45 -98 5 -68 T 105 -68" fill="none" stroke="${C.redUi}" stroke-width="6"/>
      <text x="0" y="96" text-anchor="middle" font-size="30" font-weight="900" fill="${C.redUi}">ボコボコ…（低い音）</text>
      <text x="0" y="136" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">見えない危険を音でキャッチ！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('いしばしをたたいてわたる', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.accent }), t, 0.25, 960, 425);
    out += pop(stoneBridgeSvg(0, 16, t, 1.32), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '石橋をコンコン叩く', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, 'じつは 新幹線も使う', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 72, 'すごい科学ワザ！？', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 425);
    out += kidShow('B', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1315, 770, 1715, 815, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '新幹線のトンネルを プロがハンマーで\n叩いて調べる 理由は？', [
      ['1', '壁のほこりを落とす', 'おそうじのため？'],
      ['2', '動物を驚かせてどかす', '安全に走らせるため？'],
      ['3', '音の高さでヒビ・空洞を発見', '目に見えない異常がわかる！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：念には念を入れる慎重さのことわざ！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('ことわざの場面', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      stoneBridgeSvg(0, 14, t, 0.95) +
      text(0, 152, '丈夫そうな石橋も コンコン確認！', { size: 27, w: 900, fill: C.ink }),
      t, 0.3, 620, 425);
    out += g(arrowH(110, C.accent), { x: 960, y: 425, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('じつは科学でも大正解！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, '用心ぶかく確かめる心', { size: 38, w: 900, fill: C.accent }) +
      text(0, 34, '＝ 現代のプロの点検技術', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, '「打音検査」と同じ原理だよ！', { size: 30, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 425);
    out += kidShow('S', t, 200, 990, { s: 0.52, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('S', 665, 770, 225, 795, 28);
    return out;
  }
});

// ---------- 5. 打音検査の科学（sound） ----------
SCENES.push({
  id: 'sound',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：新幹線も守る「打音検査」の科学！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(tapSoundScienceSvg(0, 0, t, 1.24), t, 0.3, 960, 425);
    out += kidShow('K', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('K', 1275, 770, 1715, 840, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：「叩きすぎ」には気をつけよう！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('やりすぎ注意！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '石橋を叩きすぎて割る', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 38, '石橋を叩いて渡らない', { size: 38, w: 900, fill: C.ochre }) +
      text(0, 112, '慎重すぎてチャンスを逃す戒め！', { size: 26, w: 700, fill: C.ink }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('本当の知恵', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, 'しっかり確認したら', { size: 38, w: 900, fill: C.ink }) +
      text(0, 38, '勇気を出して一歩！', { size: 44, w: 900, fill: C.accent }) +
      text(0, 112, '準備とチャレンジのバランスが大事！', { size: 26, w: 700, fill: C.blueUi }),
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
      text(0, -28, '③ 中身のヒビや空洞で 音の高さが変わり異常がわかる！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 46, '昔のことわざと現代の「打音検査」は同じ音の科学だった！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '水が入ったボトルと 空のボトルを指で叩いて 音をくらべよう！', { size: 33, w: 900, fill: C.ink }) +
      text(0, 68, '中身のちがいで響きが変わる「打音検査」の科学を聴いてみてね！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 965, { s: 0.48, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 965, { s: 0.48, start: 0.7, bubble: false });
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
    out += g(badge('いしばしをたたいてわたる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
