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

const DEEP_TOPIC = 'みみがいたい';

function earAlarmSvg(x, y, t, sc = 1) {
  const pulse = 1 + 0.08 * Math.sin(t * 5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-32 -88 C45 -105 92 -42 74 28 C60 82 14 106 -16 86 C-42 70 -30 34 -4 34 C16 34 32 14 26 -14 C20 -42 -8 -54 -32 -36" fill="#ffd9bc" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <path d="M-10 -54 C24 -60 46 -26 36 10" fill="none" stroke="#c8835c" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(-75 -20) scale(${pulse.toFixed(3)})">
      <polygon points="0,-34 10,-10 34,-12 14,4 22,28 0,14 -22,28 -14,4 -34,-12 -10,-10" fill="${C.redUi}"/>
      <text x="0" y="6" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">!</text>
    </g>
    <text x="-75" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">ドキッ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += earAlarmSvg(720, 470, t, 1.45);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(460, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '図星を突かれると', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜチクリとする？', { size: 34, w: 900, fill: C.redUi }) +
        ctext(0, 56, '心の痛みと脳のしくみ＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '心理学の成長アラーム！', { size: 22, w: 700, fill: C.muted }),
        { x: 1225, y: 465, s: k }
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
    return quizScene(t, '弱点をズバリ言われたとき、心の中で起きている現象は？', [
      ['1', '大声で鼓膜がビリビリする', '音の大きさで本当に痛い？'],
      ['2', '理想とのズレで心がチクリ', '脳が成長アラームを鳴らす！'],
      ['3', '耳あかが急に増えてかゆい', '中がムズムズするから？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：心のショックは「体の痛み」と同じ脳がキャッチ！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('弱点をズバリ！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      earAlarmSvg(20, 22, t, 1.15),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('脳科学のヒミツ', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -58, '「心の痛み」＝「体の痛み」', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 12, '脳の同じ場所が反応するから', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 56, '本当に「痛い！」と感じるんだ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 128, '思わず耳をふさぎたくなる理由', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（mind）
SCENES.push({
  id: 'mind',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：心理学「認知的不協和」は成長アラーム！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4fbf7', stroke: C.accent, sw: 4, rx: 32 }) +
      ctext(0, -162, '理想の自分 vs 現実の自分 のズレ＝認知的不協和！', { size: 28, w: 900, fill: C.accent }) +
      g(card(310, 210, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '理想の自分', { size: 26, w: 900, fill: C.blueUi }) +
        ctext(0, 14, '「ちゃんとしてる！」', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 64, 'と思いたい心', { size: 20, w: 700, fill: C.muted }), { x: -375, y: 18 }) +
      ctext(-188, 18, 'VS', { size: 34, w: 900, fill: C.redUi }) +
      g(card(310, 210, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -45, 'ズバリ指摘！', { size: 26, w: 900, fill: C.ochre }) +
        ctext(0, 14, '「ここ忘れてるよ」', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 64, 'ズレに気づいてチクリ', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 18 }) +
      g(arrowH(56, C.accent), { x: 188, y: 18 }) +
      g(card(310, 210, { fill: '#fff8ec', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '成長アラーム！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 14, '「直せばもっと伸びる！」', { size: 22, w: 900, fill: C.ink }) +
        ctext(0, 64, 'レベルアップの合図', { size: 20, w: 700, fill: C.accent }), { x: 375, y: 18 }) +
      ctext(0, 174, '耳が痛いと感じるのは、自分をもっと良くしたい証拠なんだ！', { size: 23, w: 800, fill: C.ink }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('K', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：英語「真実は痛い」＆良薬口に苦し！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('英語にも同じ表現！', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -48, 'The truth hurts.', { size: 36, w: 900, fill: C.blueUi }) +
      ctext(0, 22, '「真実は痛い」', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 74, '本当のことほど心に刺さる！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, '世界中で共感される心の法則', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('良薬は口に苦し', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -48, 'よく効く薬ほど苦い！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 22, '耳が痛いアドバイスほど', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 66, '自分を成長させる宝物だよ！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 132, 'ドキッとしたらチャンスの合図', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
      ctext(0, -34, '② 理想の自分と現実のズレに気づき、心がチクリとする！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '心理学の「認知的不協和」は、もっと良くなるための成長アラーム！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '耳が痛い注意を聞いたら「成長のヒント！」と心で唱えよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ふさぎたくなる気持ちを味方に変えて、どんどんレベルアップしよう！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('みみがいたい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
