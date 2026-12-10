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

const DEEP_TOPIC = 'うでがなる';

function muscleSoundSvg(x, y, t, sc = 1) {
  const vib = Math.sin(t * 28) * 2.5;
  const wave = (t * 40) % 35;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-95 45 L-18 45 Q28 45 50 12 Q68 -18 52 -54 Q36 -74 14 -60 Q2 -32 -12 -10 Q-48 -28 -88 0 Z" fill="#ffd4a8" stroke="${C.ink}" stroke-width="5" transform="translate(${vib.toFixed(1)} 0)"/>
    <circle cx="34" cy="-64" r="24" fill="#ffd4a8" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M-55 -28 Q-30 -52 -5 -28" fill="none" stroke="${C.redUi}" stroke-width="4.5" opacity="0.85"/>
    <path d="M-72 -44 Q-30 -82 12 -44" fill="none" stroke="${C.redUi}" stroke-width="4" opacity="${(0.7 - wave / 70).toFixed(2)}"/>
    <text x="-30" y="-104" text-anchor="middle" font-size="21" font-weight="900" fill="${C.redUi}">ゴゴゴ… (約20〜30Hz)</text>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">筋線維の振動「筋音（MMG）」！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += muscleSoundSvg(705, 480, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'たとえ話じゃなく', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '腕は本当に鳴る！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '筋肉の振動音「筋音」＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '義手ロボットへの最先端応用！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '腕にギュッと力を入れたとき、筋肉から実際に発生するものは？', [
      ['1', '静電気のパチパチ火花', '小さな電気が光る？'],
      ['2', '耳を当てると聞こえる振動音', '本物の筋肉の音「筋音」！'],
      ['3', '甘い香りのする蒸気', 'ふしぎなにおいが出る？'],
    ]);
  }
});

// 3. ヒミツ1：武士の気合の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：武士の気合と実力を試したいウズウズ感！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('試合や戦の前の気合！', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「よし、やってやるぞ！」', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 16, '昔、武士が試合の前に腕をブンッと', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '振って風を切る音やみなぎる感覚！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '実力を早く発揮したい張り切り表現！', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('実は科学でも本当に鳴る！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '耳を近づけてみると…', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 6, 'ゴゴゴ…と低い音が本当に響く！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 74, '筋肉が縮むときの細かい震えが', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, '本物の音波になっているんだよ！', { size: 25, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：筋音の科学（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：筋肉の振動音「筋音（きんおん）」の科学！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('1665年イタリアの学者が発見', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      muscleSoundSvg(0, 35, t, 0.88),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('今すぐ聴ける人体実験！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 静かな部屋でこぶしを耳にそっと当てる', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 腕にギュッと力を入れてみよう！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 48, '③ ゴゴゴ…と低い雷みたいな音が聞こえる！', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 114, '数万本の筋線維が震える本物の音だよ！', { size: 24, w: 800, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：筋音センサーと義手ロボット！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '筋肉の音を読み取る「筋音図（MMG）」が医療＆スポーツで活躍中！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '疲れ具合を測ったり、かすかな筋肉の振動でロボット義手を動かしたり！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '皮膚に貼るだけで筋肉の「声」がわかる、未来のバイオセンサーなんだ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '昔のやる気表現「腕が鳴る」と最先端の医療科学がつながっていてすごいね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 耳を当てると聞こえる低い振動の音（筋音）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '武士の気合＋約20〜30Hzの本物の筋音＋ロボット義手センサーの科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '静かな部屋でこぶしを耳にそっと当て、ギュッと力を入れてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ゴゴゴと響く自分の筋肉の音「筋音」を、家族みんなで聴き比べてみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('うでがなる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
