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
// なっとう（深掘り図解版：納所語源・耐熱芽胞納豆菌・酒蔵納豆禁止）
// ------------------------------------------------------------

// 糸をひくネバネバ納豆イラスト
function nattoBowlSvg(x, y, t, s = 1) {
  const lift = Math.sin(t * 3) * 14;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- お椀 -->
    <path d="M -112 20 Q -104 98 0 98 Q 104 98 112 20 Z" fill="${C.redUi}" stroke="#7d2214" stroke-width="5"/>
    <ellipse cx="0" cy="20" rx="112" ry="26" fill="#fffaf0" stroke="#7d2214" stroke-width="4.5"/>
    <!-- 納豆の豆つぶ -->
    ${[[-58,14],[-26,6],[12,16],[48,10],[-38,28],[4,28],[38,24],[-6,-2]].map(([bx,by]) =>
      `<ellipse cx="${bx}" cy="${by}" rx="18" ry="12" fill="#b87a3d" stroke="#6b441d" stroke-width="2.5"/>`
    ).join('')}
    <!-- 糸をひくネバネバ線 -->
    ${[-18, 0, 18].map(ix =>
      `<line x1="${ix}" y1="6" x2="${ix * 0.6}" y2="${(-72 + lift).toFixed(1)}" stroke="#fff" stroke-width="4" stroke-dasharray="6 4"/>`
    ).join('')}
    <!-- 持ち上げた豆＋お箸 -->
    <g transform="translate(0 ${(-72 + lift).toFixed(1)})">
      <ellipse cx="0" cy="0" rx="22" ry="14" fill="#b87a3d" stroke="#6b441d" stroke-width="3"/>
      <line x1="-18" y1="-6" x2="128" y2="-46" stroke="#d9a56b" stroke-width="8" stroke-linecap="round"/>
      <line x1="-14" y1="8" x2="132" y2="-22" stroke="#d9a56b" stroke-width="8" stroke-linecap="round"/>
    </g>
  </g>`;
}

// 最強納豆菌（100℃耐熱芽胞＋ネバネバ旨味）図解
function nattoBacteriaSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">① 最強の殻「芽胞」！</text>
      <ellipse cx="0" cy="-12" rx="112" ry="54" fill="#ffd46b" stroke="${C.redUi}" stroke-width="6"/>
      <ellipse cx="0" cy="-12" rx="86" ry="34" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4"/>
      <text x="0" y="-2" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">100℃もOK!</text>
      <text x="0" y="98" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">熱湯・乾燥でも生き残る</text>
      <text x="0" y="134" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">宇宙級のタフな菌！</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.accent}">② ネバネバ＝うま味！</text>
      ${nattoBowlSvg(0, 6, t, 0.72)}
      <text x="0" y="114" text-anchor="middle" font-size="23" font-weight="900" fill="${C.accent}">正体はグルタミン酸の集合体！</text>
      <text x="0" y="146" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">よく混ぜるほどふわっと旨味UP</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('なっとうの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 420);
    out += pop(nattoBowlSvg(0, 22, t, 1.32), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'なぜ「納める豆」？', { size: 36, w: 900, fill: C.ochre }) +
      text(0, -4, 'しかも納豆菌は', { size: 34, w: 900, fill: C.ink }) +
      text(0, 72, '100℃でも生きる！？', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 420);
    out += kidShow('S', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1320, 795, 1695, 805, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '昔 わらに煮た大豆を包むと\n納豆になった 理由は？', [
      ['1', 'わらの色が染みこんだ', '黄色い色のおかげ？'],
      ['2', 'わらの「納豆菌」が発酵', '稲わらに最強菌が住んでいた！'],
      ['3', 'きつく縛ると糸が出る', 'ぎゅっと押すから？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：お寺の台所「納所（なっしょ）」＆稲わらの知恵', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('名前の由来', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '納所（なっしょ）の豆', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 34, 'お寺の台所で作った発酵豆！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, 'だから「納豆」と書くんだよ', { size: 28, w: 900, fill: C.accent }),
      t, 0.3, 620, 420);
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('稲わらの納豆伝説', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '煮た大豆 ＋ 稲わら', { size: 42, w: 900, fill: C.accent }) +
      text(0, 34, 'わらの温かさ＋納豆菌で発酵！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, '日本の発酵スーパーフード誕生！', { size: 28, w: 900, fill: C.redUi }),
      t, 0.9, 1300, 420);
    out += kidShow('K', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('K', 640, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 最強納豆菌の科学（bacteria） ----------
SCENES.push({
  id: 'bacteria',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：100℃耐熱「芽胞」＆ネバネバうま味科学！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(nattoBacteriaSvg(0, 0, t, 1.24), t, 0.3, 960, 420);
    out += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：酒蔵やパン工場は「納豆禁止」！？', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#fff5f2', stroke: C.redUi }) +
      text(0, -134, 'お酒・味噌・パン工場の見学前は「納豆NG」！', { size: 38, w: 900, fill: C.redUi }) +
      text(0, -40, '理由：納豆菌が あまりにも繁殖力 強すぎ！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 46, '1粒でも入ると 麹菌や酵母を追いだしちゃう！', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 128, 'それほどパワフルな微生物が 朝の健康を支えているんだね！', { size: 28, w: 900, fill: C.accent }),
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
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② 稲わらに住む「納豆菌」が豆を発酵させた！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '100℃でも生き残る最強菌が生んだ日本のスーパーフード！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '納豆を「10回まぜ」と「40回まぜ」で ふわふわ感をくらべよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '空気がたっぷり入って白くふわっと変わる 発酵の科学を味わってね！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('なっとう', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
