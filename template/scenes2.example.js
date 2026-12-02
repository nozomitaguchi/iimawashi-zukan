// いいまわし図鑑：場面の書き方見本（scenes2.js のひな形）
// 1. かならず cue(k) / cueE(k) に合わせて絵を出す（秒を決め打ちにしない）。
// 2. 字幕は下（y 850〜1050）に出るので、大事な図解やキャラは y 850 より上に置く。
// 3. helpers.js のコード図解道具（arrow / loopArrow / routeLine / scaleBalance / compareCard / rubyText）を積極的につかう。

// 1. つかみ（ありがちな疑問・誤解のフック）
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1260, 260, { stroke: C.accentSoft, sw: 6 }) +
      rubyText(0, -10, '「きょうのことば」', 'きょうのことば', { size: 84, rubySize: 28, fill: C.accent }) +
      text(0, 82, 'ほんとうの意味、言えるかな？', { size: 42, w: 700, fill: C.muted }), t, cue(0), 960, 410);
    out += kidShow('S', t, 260, 820, { s: 0.56, start: cue(1), n: 0 });
    return out;
  },
});

// 2. 予想（3択クイズ：ありがちな誤解を混ぜる）
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ほんとうの意味はどれ？', { fill: C.accent, size: 48, pad: 44 }), t, 0.2, 960, 175);
    const cur = curLine();
    const choices = [
      ['1', 'よくある誤解の選択肢'],
      ['2', '本来の意味の選択肢'],
      ['3', 'もっともらしい別案の選択肢'],
    ];
    choices.forEach(([num, label], i) => {
      const active = cur === i + 1;
      const y = 340 + i * 155;
      const box = card(1360, 126, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 8 : 3 }) +
        `<circle cx="-580" cy="0" r="42" fill="${active ? C.redUi : C.accent}"/>` +
        text(-580, 3, num, { size: 48, w: 900, fill: '#fff' }) +
        text(-495, 2, label, { size: 46, w: 900, anchor: 'start', fill: C.ink });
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
    out += pop(badge('しくみを図で見てみよう', { fill: C.blueUi, size: 44, pad: 40 }), t, 0.2, 960, 165);
    // 左：ループ図の例 / 右：2方向ベクトルの例（実際の回ではその言葉に合う図解を描く）
    const p1 = eo(prog(t, cue(0) + 0.3, 1.8));
    out += loopArrow(560, 490, 210, 155, { progress: p1, color: C.accent, width: 14 });
    out += pop(text(0, 0, 'めぐり戻る', { size: 42, w: 900, fill: C.accent }), t, cue(0) + 0.9, 560, 490);

    const p2 = eo(prog(t, cue(1), 1.6));
    out += arrow(1120, 560, 1540, 360, { progress: p2, color: C.redUi, width: 14 });
    out += arrow(1120, 560, 1540, 680, { progress: p2, color: C.blueUi, width: 14 });
    out += kidShow('B', t, 1660, 820, { s: 0.54, start: cue(1) + 0.4, n: 0 });
    return out;
  },
});

// 4. 誤用との比較・正しい使いかた
SCENES.push({
  id: 'usage',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(compareCard(680, 380, {
      tag: 'よくある誤解', tagColor: C.redUi, title: 'まちがえやすい意味', sub: 'つい こう思いがち', border: C.redSoft,
    }), t, cue(0), 540, 470);
    out += pop(compareCard(680, 380, {
      tag: '本来の意味', tagColor: C.accent, title: 'ただしい意味', sub: '図解のとおりのしくみ', border: C.accentSoft,
    }), t, cue(1), 1380, 470);
    out += kidShow('K', t, 230, 820, { s: 0.72, start: cue(1) + 0.3, n: 0 });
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
      text(-442, 2, '本来の意味の選択肢', { size: 56, w: 900, anchor: 'start' }), t, 0.3, 960, 360);
    const ring = prog(t, 1.0, 0.5);
    out += g(`<circle r="64" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
      text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }), { x: 420, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
    out += chipsRow([['本来の意味', C.accent], ['図解イメージ', C.blueUi], ['きょうのチャレンジ', C.gold]], t, 960, 610, { start: cue(1), step: 0.6 });
    return out;
  },
});

// 6. おわり
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(text(0, 0, 'いいまわし図鑑', { size: 120, w: 900, fill: '#fff' }), t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO, { fill: C.gold, color: C.ink, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, '知ってるつもりの ことばを、目で見て くわしく。', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 550, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, '参考資料・出典は 概要欄にまとめています', { size: 34, w: 700, fill: '#cce7dc' }), { x: 960, y: 685, o: prog(t, 1.6, 0.5) });
    const [kL, kR] = END_SWAP ? ['B', 'S'] : ['S', 'B'];
    out += kidShow(kL, t, 150, 1060, { s: 0.52, start: 0.8, n: 0, bubble: false });
    out += kidShow(kR, t, 310, 1060, { s: 0.52, start: 1.0, n: 1, bubble: false });
    out += pop(chameleon(NOW.t, { holdLens: true }), t, 1.2, 1660, 1040, { s: 0.7 });
    const headTop = w => 1060 - KID_HEAD[w][0] * 0.52, face = w => 1060 - KID_HEAD[w][2] * 0.52;
    out += talkBubble(kL, 185, headTop(kL) - 140, 165, headTop(kL) - 12) + talkBubble(kR, 575, face(kR), 372, face(kR));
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
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
