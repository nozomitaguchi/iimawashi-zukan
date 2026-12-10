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

const DEEP_TOPIC = 'まくらのゆらい';

function pillowSleepSvg(x, y, t, sc = 1) {
  const zOff = (t * 28) % 36;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-112" y="-6" width="224" height="72" rx="30" fill="#e6f2ff" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-92 14 Q0 42 92 14" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-dasharray="8 6"/>
    <circle cx="-12" cy="-36" r="34" fill="#ffe6c4" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M-24 -38 Q-18 -32 -12 -38 M-4 -38 Q2 -32 8 -38" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
    <text x="54" y="${(-46 - zOff * 0.4).toFixed(1)}" font-size="24" font-weight="900" fill="${C.blueUi}" opacity="${(1 - zOff / 45).toFixed(2)}">Z</text>
    <text x="76" y="${(-68 - zOff * 0.6).toFixed(1)}" font-size="30" font-weight="900" fill="${C.accent}" opacity="${(1 - zOff / 45).toFixed(2)}">z</text>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">首を支えて深い眠りで脳を洗浄！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += pillowSleepSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '昔の語源はなんと', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「魂の蔵」だった！？', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '首を支える睡眠科学＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '脳を洗う夜のメンテナンス！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「まくら」の語源の1つには、眠る間に何を守る蔵という意味がある？', [
      ['1', 'お金や宝物をしまう蔵', 'へそくりを守る場所？'],
      ['2', '自分の「魂」を守る蔵', '魂蔵（たまくら）説！'],
      ['3', '次の日の朝ごはんの蔵', 'お弁当を入れて寝る？'],
    ]);
  }
});

// 3. ヒミツ1：魂蔵と江戸の木製箱枕（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「魂蔵（たまくら）」＆江戸の木製箱枕！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('古代の神秘的な語源', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「魂蔵（たまくら）」説！', { size: 31, w: 900, fill: C.ochre }) +
      ctext(0, 16, '昔は眠る間に魂が抜けぬよう', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '枕に納めて守ると信じたよ！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, '手を巻く「手枕」から来た説も有名', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('江戸時代は木の「箱枕」！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '頭じゃなく「首」に当てた！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '結い上げた立派な髪型が崩れぬよう', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '木箱の上に小さな布を載せた形！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, '実は現代科学でも「首を支える」が大正解！', { size: 23, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：睡眠科学＆脳のお掃除（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：首のカーブ＆眠りながら「脳を洗う」科学！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('枕の本当の仕事', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '「首のすき間」を埋めて支える！', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '立っている時と同じ自然な背骨の角度を', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, '寝ている間もキープして呼吸を楽にする！', { size: 24, w: 900, fill: C.accent }) +
      ctext(0, 114, '高すぎ・低すぎは肩こりやいびきの元だよ', { size: 22, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('2013年サイエンス誌の大発見！', { fill: C.accent, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '深い眠りで脳をお掃除！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 6, 'ぐっすり眠ると脳脊髄液が脳を流れ', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '昼間にたまった老廃物を洗い流す！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, '記憶の整理も進む大切な夜間メンテだよ！', { size: 24, w: 800, fill: C.blueUi }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：引き出し付きの「金庫まくら」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '江戸時代の木製箱枕には「小さな引き出し」つきもあったよ！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '大切なハンコ・小判・証文をしまって頭の下で守る「寝ながら金庫」！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'さらに香料を入れていい香りで眠る「香り枕」というおしゃれ版も！', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 106, '魂を守る昔の願いと脳を洗う睡眠科学が詰まった、夜のパートナーだね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 2ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '② 自分の「たましい」をしまって守る蔵（魂蔵）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '首のすき間を支える睡眠科学＋脳を洗い流す夜間メンテナンス！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '今夜布団に入ったら、首の下のすき間が楽か確かめてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ぐっすり眠って脳をピカピカに洗うため、自分に合う高さを探してね！', { size: 23, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
    out += g(badge('まくらのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
