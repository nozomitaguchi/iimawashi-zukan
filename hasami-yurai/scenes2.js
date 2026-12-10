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

const DEEP_TOPIC = 'はさみのゆらい';

function scissorsLeverSvg(x, y, t, sc = 1) {
  const open = 10 + 12 * (0.5 + 0.5 * Math.sin(t * 2.6));
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <g transform="rotate(${(-open).toFixed(1)})">
      <path d="M-110 -10 L135 -10 L115 10 L-110 10 Z" fill="#d0dae3" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="-116" cy="-16" r="24" fill="none" stroke="${C.redUi}" stroke-width="10"/>
    </g>
    <g transform="rotate(${open.toFixed(1)})">
      <path d="M-110 -10 L135 -10 L115 10 L-110 10 Z" fill="#e5edf5" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="-116" cy="16" r="24" fill="none" stroke="${C.redUi}" stroke-width="10"/>
    </g>
    <circle cx="0" cy="0" r="10" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="-112" y="76" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">力点</text>
    <text x="0" y="76" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">支点</text>
    <text x="54" y="-56" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">ここが最強!</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += scissorsLeverSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '硬い紙がスパッと切れる', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'てこの原理の秘密！', { size: 32, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '日本の握りばさみ歴史＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '刃の微妙な反りの科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '硬いダンボールをはさみで切るとき、一番強い力が出る場所は？', [
      ['1', '刃のいちばん先っぽ', '細くてピンポイントだから？'],
      ['2', 'ネジに近い「刃の根元」', '支点に近いほどパワー倍増！'],
      ['3', 'どこで切っても全部同じ', '刃の長さは関係ない？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：「挟む」語源＆日本の伝統「握りばさみ」！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('和ばさみ（握りばさみ）', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, 'U字型のバネでパチン！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 18, '2枚の刃で「挟む」→ はさみ', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '裁縫や生け花で今も大活躍！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '1本の金属を折り曲げた職人技', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.blueUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('洋ばさみ（ねじ交差型）', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '幕末〜明治に全国へ広まる！', { size: 27, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '真ん中のネジを軸にして交差', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'てこの力で厚紙もスパスパ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 130, '文房具の王さまに進化したよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：支点に近いほどパワー倍増「てこの原理」！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '支点（ネジ）と作用点（切る場所）の距離がカギ！', { size: 28, w: 900, fill: C.blueUi }) +
      scissorsLeverSvg(-255, 22, t, 1.05) +
      g(card(480, 260, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 22 }) +
        ctext(0, -76, '使い分けのプロワザ！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, -16, '◎ 刃の根元（支点に近い）', { size: 23, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '　→ 力が何倍にも！硬い紙向き', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 68, '◎ 刃の先っぽ（支点から遠い）', { size: 23, w: 900, fill: C.accent }) +
        ctext(0, 104, '　→ 細かく正確に切りたいとき向き', { size: 21, w: 800, fill: C.ink }), { x: 285, y: 20 }),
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
    o += g(badge('はかせの まめちしき：刃がまっすぐじゃない！？曲線のヒミツ', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'よく見ると、はさみの刃はほんの少し「内側へ反っている」！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, 'まっすぐだと刃の間に隙間ができて、薄い紙がぐにゃっと曲がっちゃう！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'わずかな反りで2枚の刃が常に「1点」でピッタリ当たり、スパッと切れる！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 106, '文房具1本にも、ミクロの曲線設計と物理の知恵が隠れているんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 真ん中のネジ（支点）に近い「刃の根元」！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'てこの原理で力が何倍にも増える＋刃のわずかな反りでスパッと切れる！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '少し厚めの紙を、刃の先っぽと根元で切り比べて軽さを確かめよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '支点に近づけるだけでパワーが変わるてこの物理を手で体感してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('はさみのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
