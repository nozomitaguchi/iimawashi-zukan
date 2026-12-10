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

const DEEP_TOPIC = 'くるまのゆらい';

function wheelFrictionSvg(x, y, t, sc = 1) {
  const rot = (t * 90) % 360;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <line x1="-130" y1="54" x2="130" y2="54" stroke="${C.ink}" stroke-width="5"/>
    <g transform="translate(0 -12) rotate(${rot.toFixed(1)})">
      <circle cx="0" cy="0" r="64" fill="#ffe6c4" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="0" cy="0" r="48" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4"/>
      <line x1="-48" y1="0" x2="48" y2="0" stroke="${C.ochre}" stroke-width="5"/>
      <line x1="0" y1="-48" x2="0" y2="48" stroke="${C.ochre}" stroke-width="5"/>
      <line x1="-34" y1="-34" x2="34" y2="34" stroke="${C.ochre}" stroke-width="4"/>
      <line x1="-34" y1="34" x2="34" y2="-34" stroke="${C.ochre}" stroke-width="4"/>
      <circle cx="0" cy="0" r="14" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4"/>
    </g>
    <circle cx="0" cy="52" r="8" fill="${C.blueUi}"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">接地面を点にして摩擦力を1/100に！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += wheelFrictionSvg(705, 475, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '語源は「くる輪」＆', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '摩擦1/100の物理！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '5500年前の人類最大の発明＆', { size: 22, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '最初は乗り物じゃなかった！？', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '人類最大の発明「車輪」が、重い荷物をラクに運べる物理の理由は？', [
      ['1', '地球の重力を半分に消す', '丸い形が無重力にする？'],
      ['2', '車輪が風を起こして進む', '風力発電みたいに動く？'],
      ['3', 'ころがり摩擦で抵抗激減', '地面との摩擦を大幅カット！'],
    ]);
  }
});

// 3. ヒミツ1：くる輪＆象形文字「車」（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「くるくる回る輪」＆象形文字「車」！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('日本語「くるま」の語源', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「くるくる」＋「輪（わ）」', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 16, '「くる輪」が「くるま」になったよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '牛車・水車・風車・糸車…', { size: 26, w: 900, fill: C.accent }) +
      ctext(0, 120, '回る輪っか全部を「くるま」と呼んだよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('漢字「車」は上から見た絵！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -48, '「 車 」', { size: 56, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '上下の横棒＝左右の2つの車輪', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 66, '真ん中の「日」＝荷台と車軸！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 120, '馬車を真上から見た象形文字なんだよ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：摩擦力を激減させる物理（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：すべり摩擦→ころがり摩擦で力1/100！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
      g(badge('× そのまま引きずる（すべり摩擦）', { fill: C.redUi, color: '#fff', size: 20, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '底面ぜんぶが地面とこすれる！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 6, 'ミクロの凹凸どうしが引っかかり', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '巨大なブレーキ力（摩擦）が発生！', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 114, '重い荷物を運ぶのは超たいへん…', { size: 23, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('◎ 車輪で転がす（ころがり摩擦）', { fill: C.accent, color: '#fff', size: 20, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '地面と触れるのは「ほんの1点」！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 6, 'こすれ合わず次々と新しい面が接地し', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '引っ張る力が1/10〜1/100に激減！', { size: 26, w: 900, fill: C.blueUi }) +
        ctext(0, 114, '電車や自転車もこの物理学の賜物だよ！', { size: 24, w: 800, fill: C.redUi }),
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
    o += g(badge('はかせの まめちしき：自然界にない発明＆最初はろくろ！', { fill: C.accent, color: '#fff', size: 26, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '鳥の翼をまねた飛行機とちがい、自然界に「車輪の動物」はいない！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '車輪は人間の頭脳だけで生み出した、完全オリジナルの超発明なんだ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'しかも紀元前3500年ごろ最初は荷車より先「ろくろ（陶器作り）」に使われた説も！', { size: 24, w: 900, fill: C.ochre }) +
      ctext(0, 106, '「くる輪」という小さな言葉に、人類史を変えた摩擦の物理が輝いているね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '③ すべり摩擦をころがり摩擦に変えて抵抗を激減させるから！', { size: 31, w: 900, fill: C.redUi }) +
      ctext(0, 38, '「くる輪」の語源＋摩擦力1/100の車輪物理＋ろくろ発祥の歴史！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '重い本を机でそのまま押すのと、鉛筆を並べて転がすのを比べよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '指1本でスーッと動くころがり摩擦のすごさを、おうちで実験してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('くるまのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
