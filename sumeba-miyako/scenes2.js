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
// すめばみやこ（深掘り図解版：わが家の街・単純接触効果・英語表現）
// ------------------------------------------------------------

// ほっこりおうち＆まち並みイラスト
function cozyTownSvg(x, y, t, s = 1) {
  const pulse = 1 + 0.05 * Math.sin(t * 3.5);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 地面と緑 -->
    <ellipse cx="0" cy="82" rx="150" ry="26" fill="#cce7dc"/>
    <!-- おうち -->
    <rect x="-74" y="-12" width="148" height="90" rx="8" fill="#fffaf0" stroke="${C.ochre}" stroke-width="5"/>
    <polygon points="-92,-12 0,-86 92,-12" fill="${C.redUi}" stroke="#8f2d14" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-20" y="24" width="40" height="54" rx="6" fill="#d9a56b" stroke="#7c5228" stroke-width="4"/>
    <rect x="-56" y="10" width="24" height="24" rx="4" fill="#9cd8f5" stroke="${C.blueUi}" stroke-width="3"/>
    <rect x="32" y="10" width="24" height="24" rx="4" fill="#9cd8f5" stroke="${C.blueUi}" stroke-width="3"/>
    <!-- 木 -->
    <rect x="-118" y="34" width="14" height="44" fill="#7c5228"/>
    <circle cx="-111" cy="14" r="30" fill="#4fa86c"/>
    <rect x="104" y="34" width="14" height="44" fill="#7c5228"/>
    <circle cx="111" cy="14" r="30" fill="#4fa86c"/>
    <!-- ハート -->
    <g transform="translate(0 -106) scale(${pulse.toFixed(2)})">
      <path d="M 0 18 C -22 0 -26 -18 -12 -22 C -4 -24 0 -16 0 -12 C 0 -16 4 -24 12 -22 C 26 -18 22 0 0 18 Z" fill="${C.redUi}"/>
    </g>
  </g>`;
}

// 単純接触効果（1日目→30日目で安心＆好きUP！）図解
function exposureGraphSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fffaf0" stroke="${C.accent}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="30" font-weight="900" fill="${C.accent}">脳の心理学「単純接触効果」でホームに変わる！</text>
    <!-- 3ステップ -->
    <g transform="translate(-285 6)">
      <rect x="-125" y="-92" width="250" height="178" rx="18" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4"/>
      <text x="0" y="-44" text-anchor="middle" font-size="26" font-weight="900" fill="${C.blueUi}">1日目</text>
      <text x="0" y="6" text-anchor="middle" font-size="34" font-weight="900" fill="${C.ink}">ドキドキ…</text>
      <text x="0" y="54" text-anchor="middle" font-size="21" font-weight="700" fill="${C.muted}">まだ知らない景色</text>
    </g>
    <g transform="translate(-135 6)">${arrowH(55, C.ochre)}</g>
    <g transform="translate(0 6)">
      <rect x="-112" y="-92" width="224" height="178" rx="18" fill="#fff5e6" stroke="${C.ochre}" stroke-width="4"/>
      <text x="0" y="-44" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ochre}">毎日見る！</text>
      <text x="0" y="6" text-anchor="middle" font-size="32" font-weight="900" fill="${C.ochre}">安心感UP</text>
      <text x="0" y="54" text-anchor="middle" font-size="21" font-weight="700" fill="${C.ink}">顔なじみが増える</text>
    </g>
    <g transform="translate(135 6)">${arrowH(55, C.redUi)}</g>
    <g transform="translate(285 6)">
      <rect x="-125" y="-92" width="250" height="178" rx="18" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-44" text-anchor="middle" font-size="26" font-weight="900" fill="${C.accent}">慣れてくると</text>
      <text x="0" y="6" text-anchor="middle" font-size="36" font-weight="900" fill="${C.redUi}">最高の都！</text>
      <text x="0" y="54" text-anchor="middle" font-size="21" font-weight="900" fill="${C.accent}">居心地バツグン！</text>
    </g>
    <text x="0" y="138" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">くり返し会うほど好きになる 脳のやさしい適応パワー！</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('すめばみやこ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef8f3', stroke: C.accent }), t, 0.25, 960, 445);
    out += pop(cozyTownSvg(0, 26, t, 1.25), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '新しい場所でも', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, -4, 'いつのまにか大好きに！', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 72, '脳の適応パワーとは？', { size: 36, w: 900, fill: C.accent }),
      t, 0.8, 1260, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「住めば都」の「都」は\nもともと どんな 場所 の こと？', [
      ['1', '天皇の宮殿がある中心のまち', '京都や奈良みたいな 憧れの地！'],
      ['2', 'お寺の屋根の鐘つき堂', 'ゴーンと 鐘が 鳴る場所？'],
      ['3', '山のてっぺんの小屋', '空にちかい 高い場所？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：みんなが憧れた「都（宮処）」の語源！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('昔の「都（みやこ）」', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '宮処（みやこ）', { size: 50, w: 900, fill: C.ochre }) +
      text(0, 34, '天皇の宮殿がある 華やかなまち！', { size: 28, w: 900, fill: C.ink }) +
      text(0, 106, '昔の人が一番憧れた場所だよ', { size: 27, w: 700, fill: C.muted }),
      t, 0.3, 620, 445);
    out += g(arrowH(110, C.accent), { x: 960, y: 445, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('どんな場所でも都に！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      cozyTownSvg(0, 20, t, 0.85) +
      text(0, 152, '暮らして慣れれば最高の居場所！', { size: 28, w: 900, fill: C.accent }),
      t, 1.0, 1300, 445);
    out += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 心理学の科学（brain） ----------
SCENES.push({
  id: 'brain',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：毎日見ると好きになる「単純接触効果」！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(exposureGraphSvg(0, 0, t, 1.32), t, 0.3, 960, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：英語の「心ある場所がわが家」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -132, '英語のステキな言葉：Home is where the heart is', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, -34, '「心のある場所が、あなたのわが家（ホーム）」', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 48, '場所だけじゃなく「いい所を見つける目」が都をつくる！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 128, '新しい環境へ進むときも 自分の適応パワーを信じよう！', { size: 28, w: 900, fill: C.accent }),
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
    out += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '① 天皇の宮殿がある にぎやかな中心のまち！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '毎日見る景色に安心感が増す脳科学で どこも「都」になるよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '自分の住むまちや学校で「ここが好き！」を3つ見つけよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, 'お気に入りを見つけるだけで いつもの毎日がキラキラの都に！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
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
    out += g(badge('すめばみやこ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
