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
// かんぱい（深掘り図解版：乾かす杯語源・五感＆信頼のカチン・世界の乾杯）
// ------------------------------------------------------------

// カチン！と合わせる2つのグラスSVG
function clinkGlassesSvg(x, y, t, s = 1) {
  const tilt = 10 + Math.sin(t * 4) * 5;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左グラス -->
    <g transform="translate(-58 14) rotate(${tilt.toFixed(1)})">
      <path d="M -38 -75 L -28 38 Q 0 54 28 38 L 38 -75 Z" fill="#fffaf0" stroke="${C.ochre}" stroke-width="5"/>
      <path d="M -32 -30 L -25 34 Q 0 48 25 34 L 32 -30 Z" fill="#ffd46b"/>
      <rect x="-5" y="45" width="10" height="48" fill="${C.ochre}"/>
      <ellipse cx="0" cy="95" rx="34" ry="9" fill="#d9a56b"/>
    </g>
    <!-- 右グラス -->
    <g transform="translate(58 14) rotate(${(-tilt).toFixed(1)})">
      <path d="M -38 -75 L -28 38 Q 0 54 28 38 L 38 -75 Z" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="5"/>
      <path d="M -32 -30 L -25 34 Q 0 48 25 34 L 32 -30 Z" fill="#9cd8f5"/>
      <rect x="-5" y="45" width="10" height="48" fill="${C.blueUi}"/>
      <ellipse cx="0" cy="95" rx="34" ry="9" fill="#6bb0d6"/>
    </g>
    <!-- カチン！のキラキラ -->
    <path d="M 0 -108 L 0 -82 M -28 -96 L -12 -78 M 28 -96 L 12 -78" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

// 五感ぜんぶ＋信頼の証 図解
function fiveSensesKanpaiSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：五感ぜんぶで楽しむ -->
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.ochre}">① 五感ぜんぶでお祝い！</text>
      ${[
        [-68, '目（色）・鼻（香り）', C.ink],
        [-10, '舌（味）・手（冷たさ）', C.ink],
        [52,  '＋ 耳「カチン！」の音！', C.redUi],
      ].map(([cy, txt, col]) => `
        <rect x="-160" y="${cy - 24}" width="320" height="48" rx="12" fill="#fff" stroke="${col}" stroke-width="2.5"/>
        <text x="0" y="${cy + 8}" text-anchor="middle" font-size="24" font-weight="900" fill="${col}">${txt}</text>`).join('')}
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.accent}">5つの感覚がぜんぶそろう！</text>
    </g>
    <!-- 右：毒はないよ！信頼の証 -->
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.blueUi}">② 中世ヨーロッパの信頼</text>
      ${clinkGlassesSvg(0, 6, t, 0.92)}
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.blueUi}">「毒はないよ」と信じ合う証！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('かんぱいの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 420);
    out += pop(clinkGlassesSvg(0, 12, t, 1.38), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '飲み物を飲むのに', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, 'なぜ「乾かす杯」', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 72, '（乾杯）と書くの！？', { size: 38, w: 900, fill: C.blueUi }),
      t, 0.8, 1260, 420);
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 790, 1690, 800, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '昔ヨーロッパで グラスをカチンと\nぶつけた 理由の1つは？', [
      ['1', 'グラスの丈夫さテスト', '割れないか チェック？'],
      ['2', '毒なしの安心＆音を楽しむ', '信頼と五感ぜんぶでお祝い！'],
      ['3', 'おかわりのお知らせ', 'お店の人に 合図した？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：「杯をからっぽに乾かす」中国の語源！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('漢字の意味', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -48, '乾 ＋ 杯 ＝ 乾杯', { size: 50, w: 900, fill: C.redUi }) +
      text(0, 32, '「乾」＝からっぽに乾かす！', { size: 32, w: 900, fill: C.ink }) +
      text(0, 102, '1滴も残さず 楽しく飲み干そう！', { size: 26, w: 700, fill: C.ochre }),
      t, 0.3, 620, 420);
    out += g(arrowH(110, C.accent), { x: 960, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('日本での広がり', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -48, '幕末〜明治に広まる！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 32, '今では ジュースでも 麦茶でも', { size: 30, w: 900, fill: C.ink }) +
      text(0, 102, 'みんなで祝う 笑顔の合図！', { size: 30, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 420);
    out += kidShow('S', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('S', 630, 790, 245, 800, 25);
    return out;
  }
});

// ---------- 5. カチンの秘密（sound） ----------
SCENES.push({
  id: 'sound',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：カチン！の音で五感ぜんぶ＆信頼の証', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(fiveSensesKanpaiSvg(0, 0, t, 1.24), t, 0.3, 960, 425);
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 790, 1690, 800, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：世界の乾杯＝「健康に！」', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#fffaf0', stroke: C.accent }) +
      text(0, -172, '世界の乾杯は 相手の健康と幸せを願う 魔法の言葉！', { size: 34, w: 900, fill: C.accent }),
      t, 0.25, 960, 445);
    const langs = [
      [-410, 'フランス語', 'サンテ！', '「健康に！」の意味', C.blueUi],
      [0,    'イタリア語', 'サルーテ！', '「健康・幸せに！」', C.redUi],
      [410,  '英語', 'チアーズ！', '「元気を出して！」', C.ochre],
    ];
    langs.forEach(([dx, country, word, mean, col], idx) => {
      out += pop(
        card(360, 240, { fill: '#fff', stroke: col }) +
        text(0, -68, country, { size: 24, w: 900, fill: C.muted }) +
        text(0, -4, word, { size: 42, w: 900, fill: col }) +
        text(0, 68, mean, { size: 25, w: 900, fill: C.ink }),
        t, 0.55 + idx * 0.4, 960 + dx, 485);
    });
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
      text(0, -28, '② 毒がない安心を示し、音も合わせて楽しむため！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '五感ぜんぶで祝い、人と人が信頼し合う ステキな習慣！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '夜ごはんに 家族みんなで コップを合わせて「かんぱい！」しよう！', { size: 33, w: 900, fill: C.ink }) +
      text(0, 68, '目を見てニコッと合わせるだけで いつものごはんが特別な時間に！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('かんぱい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
