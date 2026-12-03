// みぢかなことば図鑑：場面の書き方見本（scenes2.js のひな形）
// 1. かならず cue(k) / cueE(k) に合わせて絵を出す（秒を決め打ちにしない）。
// 2. 字幕は下（y 850〜1050）に出るので、大事な図解やキャラは y 850 より上に置く。
// 3. 6歳の子が楽しく見られるよう、画面の文はひらがな中心＋漢字には大きなふりがな（rubyText）。
// 4. helpers.js のコード図解道具（arrow / loopArrow / routeLine / scaleBalance / compareCard / rubyText）を使う。

// 1. つかみ（ありがちな疑問・誤解のフック）
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1260, 270, { stroke: C.accentSoft, sw: 6 }) +
      rubyText(0, -10, '「きょうの ことば」', 'きょうのことば', { size: 84, rubySize: 30, fill: C.accent }) +
      text(0, 88, 'ほんとうの いみ、しってるかな？', { size: 42, w: 700, fill: C.muted }), t, cue(0), 960, 410);
    // S=うさぎのみみ, B=しばいぬのまめ, K=ふくろうのはかせ
    out += kidShow('S', t, 280, 830, { s: 0.56, start: cue(1), n: 0 });
    return out;
  },
});

// 2. 予想（3択クイズ：ありがちな誤解を混ぜる）
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：ほんとうの いみは どれ？', { fill: C.accent, size: 44, pad: 40 }), t, 0.2, 960, 175);
    const cur = curLine();
    const choices = [
      ['1', 'よくある ごかいの せんたくし'],
      ['2', 'ほんらいの いみの せんたくし'],
      ['3', 'ありそうな べつの せんたくし'],
    ];
    choices.forEach(([num, label], i) => {
      const active = cur === i + 1;
      const y = 340 + i * 155;
      const box = card(1360, 126, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 8 : 3 }) +
        `<circle cx="-580" cy="0" r="42" fill="${active ? C.redUi : C.accent}"/>` +
        text(-580, 3, num, { size: 48, w: 900, fill: '#fff' }) +
        text(-495, 2, label, { size: 44, w: 900, anchor: 'start', fill: C.ink });
      out += pop(box, t, cue(i + 1) - 0.15, 960, y);
    });
    const cd = prog(t, cueE(3), 3.3);
    if (cd > 0 && cd < 1) out += countdownBar(960, 775, 920, 22, 1 - cd, { color: C.gold });
    return out;
  },
});

// 3. 図解でみるしくみ（空間・動き・因果関係のコード図解）
SCENES.push({
  id: 'diagram',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('しくみを えで みてみよう', { fill: C.blueUi, size: 44, pad: 40 }), t, 0.2, 960, 165);
    const p1 = eo(prog(t, cue(0) + 0.3, 1.8));
    out += loopArrow(560, 490, 210, 155, { progress: p1, color: C.accent, width: 14 });
    out += pop(text(0, 0, 'ぐるっと もどる', { size: 42, w: 900, fill: C.accent }), t, cue(0) + 0.9, 560, 490);

    const p2 = eo(prog(t, cue(1), 1.6));
    out += arrow(1120, 560, 1540, 360, { progress: p2, color: C.redUi, width: 14 });
    out += arrow(1120, 560, 1540, 680, { progress: p2, color: C.blueUi, width: 14 });
    out += kidShow('B', t, 1660, 830, { s: 0.56, start: cue(1) + 0.4, n: 0 });
    return out;
  },
});

// 4. 誤用との比較・語源の豆知識（親も「へえ！」となる場面）
SCENES.push({
  id: 'usage',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(compareCard(680, 380, {
      tag: 'まちがえやすい いみ', tagColor: C.redUi, title: 'つい こう おもいがち', sub: 'でも ほんとうは ちがうよ', border: C.redSoft,
    }), t, cue(0), 540, 470);
    out += pop(compareCard(680, 380, {
      tag: 'ほんとうの いみ', tagColor: C.accent, title: 'ただしい いみ', sub: 'えで みた とおりの しくみ', border: C.accentSoft,
    }), t, cue(1), 1380, 470);
    out += kidShow('K', t, 230, 840, { s: 0.68, start: cue(1) + 0.3, n: 0 });
    return out;
  },
});

// 5. 正解と「きょうのチャレンジ」
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1260, 170) + `<circle cx="-540" cy="0" r="50" fill="${C.accent}"/>` +
      text(-540, 3, '2', { size: 56, w: 900, fill: '#fff' }) +
      text(-442, 2, 'ほんらいの いみの せんたくし', { size: 52, w: 900, anchor: 'start' }), t, 0.3, 960, 360);
    const ring = prog(t, 1.0, 0.5);
    out += g(`<circle r="64" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
      text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }), { x: 420, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
    out += chipsRow([['ほんとうの いみ', C.accent], ['えの イメージ', C.blueUi], ['きょうの チャレンジ', C.gold]], t, 960, 610, { start: cue(1), step: 0.6 });
    return out;
  },
});

// 6. おわり
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(TOPIC, { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  },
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
  // 1行が長い字幕（28文字こえ）は、2行のまま収まるように文字を少し小さくする（3行にしない）
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
