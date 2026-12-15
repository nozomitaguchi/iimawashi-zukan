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
// でるくいはうたれる（深掘り図解版：杭の語源・出すぎた杭は打たれない）
// ------------------------------------------------------------

// 並ぶ杭 vs 突き抜ける杭イラスト
function stakesSvg(x, y, t, s = 1, superTall = false) {
  const heights = superTall ? [80, 80, 190, 80, 80] : [80, 80, 128, 80, 80];
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-155" y="75" width="310" height="28" rx="10" fill="#c79555"/>
    ${heights.map((h, i) => {
      const sx = -110 + i * 55;
      const isMid = i === 2;
      const col = isMid ? (superTall ? C.accent : C.redUi) : '#d9a56b';
      const st = isMid ? (superTall ? '#1c6349' : '#8f2d14') : '#7c5228';
      return `<rect x="${sx - 18}" y="${75 - h}" width="36" height="${h}" rx="6" fill="${col}" stroke="${st}" stroke-width="4"/>`;
    }).join('')}
    ${superTall ? `<text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.accent}">突き抜けると最強！</text>` : ''}
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('でるくいはうたれる', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 420);
    out += pop(stakesSvg(0, 26, t, 1.18, false), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '「出る杭は打たれる」', { size: 34, w: 900, fill: C.redUi }) +
      text(0, -4, 'でも じつは…', { size: 34, w: 900, fill: C.ink }) +
      text(0, 72, '出すぎた杭は打たれない！', { size: 34, w: 900, fill: C.accent }),
      t, 0.8, 1260, 420);
    out += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1320, 795, 1695, 805, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '工事の現場で 飛び出た「杭」を\nハンマーで打つ 本当の理由は？', [
      ['1', '杭に絵をかきやすくする', 'アート作品のため？'],
      ['2', '危ないから高さをそろえる', 'つまずき防止＆きれいに並べる！'],
      ['3', '叩くと杭が伸びる', 'どんどん背が高くなる？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：地面の「杭」の高さをそろえる語源！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('工事の現場', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      stakesSvg(0, 26, t, 0.92, false) +
      text(0, 152, '1本だけ飛び出ると 危ない！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 420);
    out += g(arrowH(110, C.redUi), { x: 960, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('人の心理のたとえ', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '少し目立つと', { size: 38, w: 900, fill: C.ink }) +
      text(0, 32, 'まわりから注意されやすい', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 108, '昔からの人間観察のことわざ！', { size: 28, w: 700, fill: C.ochre }),
      t, 1.0, 1300, 420);
    out += kidShow('K', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('K', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 逆転思考（shift） ----------
SCENES.push({
  id: 'shift',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：突き抜ければ最強「出すぎた杭は打たれない！」', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('少しだけ出る', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      stakesSvg(0, 26, t, 0.92, false) +
      text(0, 152, 'まわりと比べられて 打たれやすい', { size: 26, w: 900, fill: C.redUi }),
      t, 0.3, 620, 420);
    out += g(arrowH(110, C.accent), { x: 960, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('突き抜けて個性を伸ばす！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      stakesSvg(0, 42, t, 0.88, true) +
      text(0, 158, '大発明やアートは「出る杭」から！', { size: 26, w: 900, fill: C.accent }),
      t, 1.0, 1300, 420);
    out += kidShow('S', t, 1750, 965, { s: 0.44, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：世界の同じことわざ＆個性の宝物', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -132, '英語にも「飛び出た釘は打たれる」があるよ！', { size: 38, w: 900, fill: C.blueUi }) +
      text(0, -34, 'でも みんなと違うことは 悪いことじゃない！', { size: 36, w: 900, fill: C.ink }) +
      text(0, 48, '好きなことを とことん伸ばせば「みんなの宝物」に！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 128, '「出る杭」は 新しい世界をひらく すごい才能のサイン！', { size: 28, w: 900, fill: C.redUi }),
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
      text(0, -28, '② 出っ張ると危ないから 高さをそろえるため！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, 'でも人間は杭じゃない！突き抜けて自分らしさを伸ばそう！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '自分の「人とちょっとちがう好きなこと」を1つ見つけて伸ばそう！', { size: 33, w: 900, fill: C.ink }) +
      text(0, 68, 'きみだけのステキな個性を 堂々と育てていってね！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('でるくいはうたれる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
