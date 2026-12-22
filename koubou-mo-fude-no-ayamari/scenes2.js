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
// こうぼうもふでのあやまり（深掘り図解版：応天門額・筆投げリカバリー）
// ------------------------------------------------------------

// 応天門の看板＋飛ぶ筆イラスト
function otenmonSignSvg(x, y, t, s = 1, fixed = false) {
  const fly = Math.sin(t * 4) * 10;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 額縁 -->
    <rect x="-132" y="-92" width="264" height="170" rx="14" fill="#3a2820" stroke="#c79555" stroke-width="6"/>
    <rect x="-116" y="-76" width="232" height="138" rx="8" fill="#fffaf0"/>
    <!-- 應 / 応天門の文字 -->
    <text x="0" y="14" text-anchor="middle" font-size="66" font-weight="900" fill="${C.ink}">応 天 門</text>
    ${fixed
      ? `<circle cx="-72" cy="-34" r="14" fill="${C.redUi}" opacity="0.28"/><circle cx="-72" cy="-34" r="7" fill="${C.redUi}"/>`
      : `<circle cx="-72" cy="-34" r="16" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-dasharray="6 4"/>
         <text x="-72" y="-56" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">点がない!?</text>`}
    <!-- 下から飛ぶ筆 -->
    <g transform="translate(${(-105 + fly * 0.5).toFixed(1)} ${(96 - fly).toFixed(1)}) rotate(-38)">
      <rect x="-6" y="-42" width="12" height="72" rx="4" fill="#d9a56b" stroke="#6b441d" stroke-width="3"/>
      <path d="M -8 -42 Q 0 -68 8 -42 Z" fill="#1e1d19"/>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('こうぼうもふでのあやまり', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 425);
    out += pop(otenmonSignSvg(0, 6, t, 1.32, false), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '1200年まえの京都で', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, -4, '書の天才・空海が', { size: 36, w: 900, fill: C.ink }) +
      text(0, 72, 'まさかの点忘れ！？', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 425);
    out += kidShow('S', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1275, 770, 1715, 795, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '弘法大師が門の看板で\nうっかり書き忘れた パーツは？', [
      ['1', '「応」の一番上の てん', 'ポツンと大事な1画！'],
      ['2', '自分の名前の最後の1文字', 'サインを 忘れちゃった？'],
      ['3', '漢字のぜんぶの横線', '縦線だけに なっちゃった？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：日本一の書の達人・空海もミスをした！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('平安の超達人・空海', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '弘法大師 ＝ 空海', { size: 46, w: 900, fill: C.ochre }) +
      text(0, 34, '日本一の習字の名人（三筆）！', { size: 29, w: 900, fill: C.ink }) +
      text(0, 106, '京都の立派な「応天門」を揮毫！', { size: 27, w: 700, fill: C.accent }),
      t, 0.3, 620, 425);
    out += pop(
      card(560, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('まさかのハプニング！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      otenmonSignSvg(0, -6, t, 0.92, false) +
      text(0, 152, 'どんな達人にもうっかりはある！', { size: 27, w: 900, fill: C.redUi }),
      t, 0.9, 1300, 425);
    out += kidShow('B', t, 200, 990, { s: 0.52, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('B', 665, 770, 225, 815, 28);
    return out;
  }
});

// ---------- 5. 筆投げリカバリー（history） ----------
SCENES.push({
  id: 'history',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：伝説の「筆投げ」カッコいいリカバリー！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('門にかけたあと気づく！', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      otenmonSignSvg(0, -6, t, 0.92, false) +
      text(0, 152, 'あわわ！一番上の点がない！', { size: 28, w: 900, fill: C.ochre }),
      t, 0.3, 620, 425);
    out += g(arrowH(110, C.redUi), { x: 960, y: 425, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('筆をポーンと投げて命中！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      otenmonSignSvg(0, -6, t, 0.92, true) +
      text(0, 152, '見事にリカバリーした伝説！', { size: 28, w: 900, fill: C.accent }),
      t, 1.0, 1300, 425);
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
    out += g(badge('はかせの まめちしき：達人も失敗する3兄弟ことわざ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -168, '失敗しない人より「失敗から立て直せる人」が本当の達人！', { size: 34, w: 900, fill: C.blueUi }),
      t, 0.25, 960, 445);
    const trio = [
      [-410, '弘法も筆の誤り', '習字の達人のミス', C.redUi],
      [0,    '猿も木から落ちる', '木登り名人のミス', C.ochre],
      [410,  '河童の川流れ', '泳ぎのプロのミス', C.accent],
    ];
    trio.forEach(([dx, title, sub, col], idx) => {
      out += pop(
        card(360, 230, { fill: '#fff', stroke: col }) +
        text(0, -34, title, { size: 34, w: 900, fill: col }) +
        text(0, 46, sub, { size: 26, w: 900, fill: C.ink }),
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
    out += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '① 「応天門」の「応」の一番上の てん！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, 'うっかり忘れても 筆を投げて見事に立て直した空海の伝説！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '字や絵でミスしても「どう直そう？」と工夫して立て直そう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '空海みたいな前向きリカバリーで 失敗を成長へ変えていこうね！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 965, { s: 0.48, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 965, { s: 0.48, start: 0.7, bubble: false });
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
    out += g(badge('こうぼうもふでのあやまり', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
