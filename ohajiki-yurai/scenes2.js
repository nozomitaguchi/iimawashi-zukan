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

const DEEP_TOPIC = 'おはじきのゆらい';

function elasticCollisionSvg(x, y, t, sc = 1) {
  const ph = (t * 0.9) % 1;
  const x1 = ph < 0.5 ? -135 + ph * 2 * 105 : -30;
  const x2 = ph < 0.5 ? 24 : 24 + (ph - 0.5) * 2 * 115;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <line x1="-165" y1="36" x2="165" y2="36" stroke="${C.line}" stroke-width="5"/>
    <circle cx="${x1.toFixed(1)}" cy="0" r="28" fill="${C.blueUi}" opacity="0.88" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="${(x1 - 8).toFixed(1)}" cy="-9" r="7" fill="#fff" opacity="0.7"/>
    <circle cx="${x2.toFixed(1)}" cy="0" r="28" fill="${C.redUi}" opacity="0.88" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="${(x2 - 8).toFixed(1)}" cy="-9" r="7" fill="#fff" opacity="0.7"/>
    ${ph >= 0.45 && ph <= 0.62 ? `<text x="-2" y="-44" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ochre}">コチン！</text>` : ''}
    <text x="0" y="76" text-anchor="middle" font-size="21" font-weight="900" fill="${C.accent}">${ph < 0.5 ? '青がスーッと向かって…' : '青はピタッ！赤へ100%移動！'}</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 420, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 410, s: back(clamp((t - 0.2) / 0.5)) });
    o += elasticCollisionSvg(710, 415, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 265, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'おはじきに隠れた', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'ピタッと止まる物理', { size: 32, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '平安の石はじき語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '4000年前のエジプト！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 410, s: k }
      );
    }
    o += kidShow('B', t, 1680, 1040, { s: 0.56, start: cue(2) - 0.3, n: 0, size: 38 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'おはじきを正面から当てると、物理の法則で起きる現象は？', [
      ['1', '2つの玉がくっついて止まる', 'ピタッと合体して静止？'],
      ['2', '当てた玉がピタッと止まる', '勢いが100%相手へ移る！'],
      ['3', '2つの玉が上にジャンプする', 'ぽんと宙に飛び上がる？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：平安の小石＆貝殻からキラキラのガラス玉へ！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('平安時代：石弾き（いしはじき）', { fill: C.ochre, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -168 }) +
      ctext(0, -50, 'きれいな小石・貝殻・木の実！', { size: 27, w: 900, fill: C.ochre }) +
      ctext(0, 18, '指で「弾き」に「お」がついて', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '「おはじき」の名前に！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 128, '1000年以上前から親しまれた遊び', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 425, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.blueUi), { x: 960, y: 425, s: k });
      o += g(
        card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('明治時代：ガラスのおはじき誕生', { fill: C.blueUi, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -168 }) +
        ctext(0, -50, 'キラキラ透明＆重さも均一！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 18, 'ガラス工場で作られるようになり', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '美しくてよく滑る大人気おもちゃへ', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 128, '数え棒や算数のお勉強にも活躍！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 425, s: k }
      );
    }
    o += kidShow('K', t, 220, 1040, { s: 0.56, start: cue(3) - 0.3, n: 0, size: 38 });
    return o;
  }
});

// 4. ヒミツ2（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：ビリヤードと同じ「運動量保存の法則」！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 415, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -154, '同じ重さの玉を正面から当てると…完全弾性衝突！', { size: 28, w: 900, fill: C.blueUi }) +
      elasticCollisionSvg(-255, 18, t, 1.02) +
      g(card(480, 248, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 22 }) +
        ctext(0, -72, 'パワーが100%バトンタッチ！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, -14, '① 青い玉のスピード＆勢いが', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 28, '② 正面衝突で赤い玉へまるごと移動', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 70, '③ 青い玉は0になりピタッと停止！', { size: 22, w: 900, fill: C.redUi }), { x: 280, y: 18 }),
      { x: 960, y: 410, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('S', t, 1680, 1055, { s: 0.54, start: cue(2) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界最古は約4000年前のエジプト！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 30 }) +
      ctext(0, -135, '古代エジプトの遺跡から「石の玉はじき」が出土！', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, -52, 'ピラミッドの時代から、子どもたちは丸い石を弾いて遊んでいたよ！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 22, '国も時代も越えて、みんな同じ「玉を弾く物理」に夢中だったんだ！', { size: 26, w: 900, fill: C.accent }) +
      ctext(0, 106, '小さなガラス玉の「コチン！」に、4000年のロマンがつまっているね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② パワーが全部相手に移り、当てた玉がその場でピタッと止まる！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'ビリヤードやニュートンのゆりかごと同じ「運動量保存の法則」！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '10円玉かおはじきを2つ並べ、正面から弾いて止まるか試そう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, 'まっすぐ当たった瞬間の気持ちいい物理の動きを目で確かめてみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('おはじきのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
