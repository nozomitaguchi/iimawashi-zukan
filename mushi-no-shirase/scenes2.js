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

const DEEP_TOPIC = 'むしのしらせ';

function brainRadarSvg(x, y, t, sc = 1) {
  const r1 = 26 + ((t * 42) % 66);
  const r2 = 26 + (((t + 0.8) * 42) % 66);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-12" r="${r1.toFixed(1)}" fill="none" stroke="${C.blueUi}" stroke-width="3.5" opacity="${(1 - r1 / 96).toFixed(2)}"/>
    <circle cx="0" cy="-12" r="${r2.toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="3.5" opacity="${(1 - r2 / 96).toFixed(2)}"/>
    <circle cx="0" cy="-12" r="46" fill="#fff3e0" stroke="${C.ink}" stroke-width="4.5"/>
    <text x="0" y="-18" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">ピン！</text>
    <text x="0" y="10" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ink}">無意識脳</text>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">小さな違和感を高速キャッチ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += brainRadarSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'なぜ「虫」が', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '予感を知らせる！？', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '体の中に住む虫の歴史＆', { size: 23, w: 800, fill: C.ochre }) +
        ctext(0, 96, '脳の無意識パターン認識！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「むしのしらせ」の虫とは、昔の人がどこにいると考えた？', [
      ['1', '家の庭のコオロギ', '外の草むらで鳴く虫？'],
      ['2', '空を飛ぶきれいなチョウ', '手紙を運ぶ昆虫？'],
      ['3', '人の体の中に住む虫', 'おなかや心にいる見えない虫！'],
    ]);
  }
});

// 3. ヒミツ1：体の中に住む虫（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：昔の人が信じた「体の中に住む虫」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('昔の日本人の身体観', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -64, '体の中に「虫」がいる！？', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 6, '・腹の虫がおさまらない（怒り）', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 52, '・虫の居所が悪い（機嫌）', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 106, '感情や体調を動かす存在を「虫」と呼んだよ', { size: 22, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('「虫の知らせ」の誕生！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '体の中の虫が「ピン！」', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 12, '「なんだか悪い予感がするよ」と', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 58, 'そっと教えてくれる不思議な感覚！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 118, '実は現代の脳科学で正体がわかったよ！', { size: 23, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：無意識のパターン認識（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：脳の高速「無意識パターン認識」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('気づかない間に脳が集計！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      brainRadarSvg(0, 35, t, 0.9),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「直感アラーム」のしくみ', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 声のトーン・表情・空気のわずかな変化', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 意識に上がる前に脳が過去データと照合', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 48, '③ 「いつもと違う！」と直感でアラーム！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, '理由が言葉になる前に心が察知するんだ！', { size: 23, w: 800, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：プロのひらめきと脳の高速計算！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '将棋のプロ棋士や消防士の「ひらめき」も同じ脳の高速計算！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '何千時間もの経験データが脳の奥で一瞬でつながり、危険や名手を察知！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '意識が気づくより数秒早く、手のひらに汗をかく実験結果もあるんだ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '昔の人が「虫」に例えた予感は、脳のスーパーコンピュータの力だったんだね！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1715, 1020, { s: 0.72 });
    return o;
  }
});

// 6. せいかい＆チャレンジ（answer）
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '③ 人間のおなかや心の中に住んでいる見えない虫！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '昔の身体観「腹の虫」＋脳の無意識パターン認識が生む直感アラーム！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '「虫」がつく慣用句を家族でいくつ思い出せるか競争しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '「腹の虫」「虫がいい」など、昔の人の体のとらえ方を探してみてね！', { size: 23, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('S', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('むしのしらせ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
