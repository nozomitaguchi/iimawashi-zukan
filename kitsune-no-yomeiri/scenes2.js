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

const DEEP_TOPIC = 'きつねのよめいり';

function sunShowerSvg(x, y, t, sc = 1) {
  const dropY = (t * 95) % 90;
  let drops = '';
  for (let i = 0; i < 6; i++) {
    const dx = -85 + i * 36 + (dropY * 0.45);
    const dy = -15 + ((dropY + i * 28) % 95);
    drops += `<line x1="${dx.toFixed(1)}" y1="${dy.toFixed(1)}" x2="${(dx + 8).toFixed(1)}" y2="${(dy + 18).toFixed(1)}" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="95" cy="-62" r="36" fill="#ffd230" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M-135 -42 Q-145 -82 -102 -84 Q-82 -114 -45 -96 Q-12 -108 6 -76 Q32 -72 28 -44 Z" fill="#9fb6cc" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-35 -36 L45 -36" stroke="${C.redUi}" stroke-width="5" stroke-dasharray="10 6"/>
    <text x="15" y="-48" text-anchor="middle" font-size="18" font-weight="900" fill="${C.redUi}">上空の強風→</text>
    ${drops}
    <path d="M-30 92 Q45 10 120 92" fill="none" stroke="${C.redUi}" stroke-width="6" opacity="0.65"/>
    <path d="M-20 92 Q45 22 110 92" fill="none" stroke="${C.ochre}" stroke-width="6" opacity="0.65"/>
    <path d="M-10 92 Q45 34 100 92" fill="none" stroke="${C.blueUi}" stroke-width="6" opacity="0.65"/>
    <text x="0" y="124" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">晴れ＋雨＝虹が出やすい！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += sunShowerSvg(710, 465, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'ピカピカ晴れなのに', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '急に雨が降る謎！', { size: 31, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '上空の強風×消える雨雲＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '夜の山の「狐火」の正体！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '晴れているのに雨が降る「天気雨」は、なぜ起きる？', [
      ['1', '太陽の熱で空気が水に', '強い光が水滴を作る？'],
      ['2', '遠くの雲から風で運ばれる', 'または小さな雲がすぐ消える！'],
      ['3', '鳥の群れが水をこぼす', '空から水を落としている？'],
    ]);
  }
});

// 3. ヒミツ1：昔話の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：晴れ間にこっそり「きつねの嫁入り行列」', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('不思議な天気の正体は…', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      `<circle cx="0" cy="-22" r="56" fill="#f3a652" stroke="${C.ink}" stroke-width="4.5"/>` +
      `<polygon points="-48,-58 -24,-108 -8,-62" fill="#f3a652" stroke="${C.ink}" stroke-width="4"/>` +
      `<polygon points="48,-58 24,-108 8,-62" fill="#f3a652" stroke="${C.ink}" stroke-width="4"/>` +
      `<circle cx="-18" cy="-28" r="5" fill="${C.ink}"/><circle cx="18" cy="-28" r="5" fill="${C.ink}"/>` +
      `<polygon points="-10,-10 10,-10 0,4" fill="${C.ink}"/>` +
      ctext(0, 86, '晴れ＋雨の珍しい現象を', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 126, '「きつねのしわざ」と想像！', { size: 25, w: 900, fill: C.ochre }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('全国に広がる呼び名！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -68, '人に見られないよう', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -14, '晴れの日にこっそり嫁入り！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '地域によっては「いたちのよめいり」や', { size: 24, w: 800, fill: C.accent }) +
        ctext(0, 102, '「たぬきのよめいり」とも呼ぶよ！', { size: 24, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：気象科学の2つの理由（weather）
SCENES.push({
  id: 'weather',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：天気雨が起きる「2つの気象トリック」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('理由① 小さな雨雲が消える！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -66, '雨粒が地上へ落ちるには', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, -10, '数分〜十数分かかる！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 62, '届く前に小さな雲が消滅して', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 106, '晴天から降るように見えるよ！', { size: 24, w: 900, fill: C.accent }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('理由② 上空の強い横風で流される！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -66, '遠くの雨雲から落ちた雨粒が', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '強い風で数キロ先へ運ばれる！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 62, '晴れた場所の頭上から雨粒が降り', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 106, '太陽の光が当たって「虹」が出やすいよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：夜の山の「もう一つの嫁入り」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '夜の山に提灯みたいな光が並ぶ「狐火（きつねび）」もそう呼ぶよ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '正体は湿地のメタンガスが燃える現象や、', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '遠くの明かりが冷たい空気の層でゆらぐ「しんきろう（大気光学）」！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '昔話のロマンと空の科学が重なり合う、美しい日本のことばだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 遠くの雨雲から風で運ばれる・雲が消えたから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '晴れと雨が重なる気象トリック＋夜の山の狐火は大気光学のふしぎ！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '次に天気雨に出会ったら、太陽の反対側の空を見上げよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '雨粒に太陽の光が当たって、くっきりきれいな虹が出るチャンスだよ！', { size: 23, w: 700, fill: C.blueUi }),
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
    out += g(badge('きつねのよめいり', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
