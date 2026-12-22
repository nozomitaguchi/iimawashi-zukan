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
// かきごおり（深掘り図解版：枕草子と氷室・0℃フワフワ科学・キーン頭痛）
// ------------------------------------------------------------

// ふわふわかき氷イラスト
function kakigoriSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- ふわふわ氷山 -->
    <path d="M -98 18 Q -96 -95 0 -108 Q 96 -95 98 18 Z" fill="#f0f9ff" stroke="${C.blueUi}" stroke-width="5"/>
    <!-- いちごシロップ -->
    <path d="M -68 -48 Q -42 -96 0 -106 Q 42 -96 68 -48 Q 48 -28 24 -42 Q 0 -22 -24 -42 Q -48 -28 -68 -48 Z" fill="${C.redUi}" opacity="0.88"/>
    <!-- ガラスの器 -->
    <path d="M -104 16 L -74 72 L 74 72 L 104 16 Z" fill="#d9eefc" stroke="${C.blueUi}" stroke-width="4.5"/>
    <rect x="-14" y="72" width="28" height="28" fill="#b8dff7" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="0" cy="102" rx="56" ry="12" fill="#d9eefc" stroke="${C.blueUi}" stroke-width="4"/>
  </g>`;
}

// -18℃ジャリジャリ vs 0℃近くフワフワ科学図解
function fluffyIceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.blueUi}">冷凍庫すぐ（-18℃）</text>
      <rect x="-80" y="-65" width="160" height="100" rx="12" fill="#a8daf7" stroke="${C.blueUi}" stroke-width="4"/>
      <text x="0" y="-6" text-anchor="middle" font-size="28" font-weight="900" fill="#1e3a5f">カチンコチン</text>
      <text x="0" y="96" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">刃が当たると 砕けて</text>
      <text x="0" y="132" text-anchor="middle" font-size="26" font-weight="900" fill="${C.blueUi}">ジャリジャリ氷に！</text>
    </g>
    <g transform="translate(-40 5)">${arrowH(88, C.redUi)}</g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f8" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">0℃近くまで少し温める！</text>
      ${kakigoriSvg(0, -14, t, 0.74)}
      <text x="0" y="114" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">うす〜く リボン状に削れて</text>
      <text x="0" y="146" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">雪みたいに フワフワ！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('かきごおりの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 425);
    out += pop(kakigoriSvg(0, 8, t, 1.38), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '冷蔵庫がない', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, -4, '1000年まえの平安から', { size: 36, w: 900, fill: C.ink }) +
      text(0, 72, '食べていた！？', { size: 46, w: 900, fill: C.redUi }),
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
    return quizScene(t, '1000年まえの平安貴族は\nかき氷に 何をかけて 食べた？', [
      ['1', 'いちご シロップ', 'まっかで 甘くて 定番！'],
      ['2', 'チョコレート ソース', 'あま〜い 洋風スイーツ？'],
      ['3', 'あまづら（植物のシロップ）', 'ツタを煮つめた 昔の高級シロップ！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：『枕草子』の削り氷＆山の「氷室」の知恵！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('1000年まえの『枕草子』', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, '「削り氷に あまづら」', { size: 40, w: 900, fill: C.ochre }) +
      text(0, 34, '清少納言も「上品でステキ！」', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, 'と大絶賛した 平安スイーツ！', { size: 28, w: 700, fill: C.redUi }),
      t, 0.3, 620, 425);
    out += pop(
      card(560, 450, { fill: '#eef7fc', stroke: C.blueUi }) +
      g(badge('夏まで氷を守る「氷室」', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, '冬の天然氷 → 山の地下室', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 34, 'おがくず等で包んで夏まで保存！', { size: 28, w: 900, fill: C.ink }) +
      text(0, 106, '「欠き氷」→「かき氷」に！', { size: 30, w: 900, fill: C.accent }),
      t, 0.9, 1300, 425);
    out += kidShow('S', t, 200, 990, { s: 0.52, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('S', 665, 770, 225, 795, 28);
    return out;
  }
});

// ---------- 5. フワフワ科学（fluffy） ----------
SCENES.push({
  id: 'fluffy',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：0℃近くで削る「フワフワ氷」の科学', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(fluffyIceSvg(0, 0, t, 1.24), t, 0.3, 960, 425);
    out += kidShow('B', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1320, 770, 1715, 815, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：頭キーン！「アイスクリーム頭痛」', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#fff5f2', stroke: C.redUi }) +
      text(0, -134, '冷たい氷を早食い → のどの神経がビックリ！', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, -40, '↓ 神経の道がつながっていて…', { size: 28, w: 900, fill: C.ink }) +
      text(0, 44, '脳が「おでこが痛い！」とかんちがい！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 128, 'ゆっくり食べれば キーンを防いで おいしく涼めるよ！', { size: 28, w: 900, fill: C.accent }),
      t, 0.3, 960, 445);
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
      text(0, -28, '③ 植物のつるを煮つめたシロップ「あまづら」！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '1000年まえの平安時代から愛された夏の高級スイーツ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '冷たい氷やアイスを食べるとき、ゆっくり口で温めて食べよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, 'キーンを防ぎながら フワッと溶けるおいしさを味わえるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('かきごおり', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
