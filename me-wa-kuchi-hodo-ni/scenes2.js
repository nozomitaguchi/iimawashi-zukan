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

const DEEP_TOPIC = 'めはくちほどにものをいう';

function eyeCompareSvg(x, y, t, sc = 1) {
  const gx = Math.sin(t * 2.2) * 14;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <g transform="translate(0 -56)">
      <path d="M-115 0 Q0 -70 115 0 Q0 70 -115 0 Z" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="${gx}" cy="0" r="34" fill="#4a3728"/>
      <circle cx="${gx}" cy="0" r="16" fill="#1a1a1a"/>
      <circle cx="${gx - 10}" cy="-10" r="7" fill="#fff"/>
      <text x="0" y="64" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">人間の目（白目が広い！）</text>
    </g>
    <g transform="translate(0 74)">
      <path d="M-95 0 Q0 -52 95 0 Q0 52 -95 0 Z" fill="#6b4c35" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="0" cy="0" r="32" fill="#3b2618"/>
      <circle cx="0" cy="0" r="14" fill="#111"/>
      <circle cx="-8" cy="-8" r="5" fill="#fff"/>
      <text x="0" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="${C.muted}">サルなどの目（白目が少ない）</text>
    </g>
  </g>`;
}

function smileEyeSvg(x, y, t, sc = 1) {
  const p = 15 + Math.sin(t * 3) * 5;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <g transform="translate(-145 0)">
      <rect x="-125" y="-95" width="250" height="190" rx="22" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/>
      <text x="0" y="-58" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">興味があると拡大！</text>
      <path d="M-78 6 Q0 -44 78 6 Q0 56 -78 6 Z" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="0" cy="6" r="28" fill="#5c4033"/>
      <circle cx="0" cy="6" r="${p.toFixed(1)}" fill="#111"/>
      <circle cx="-8" cy="-3" r="6" fill="#fff"/>
      <text x="0" y="74" text-anchor="middle" font-size="19" font-weight="800" fill="${C.muted}">瞳孔が無意識に広がる</text>
    </g>
    <g transform="translate(145 0)">
      <rect x="-125" y="-95" width="250" height="190" rx="22" fill="#fff5ec" stroke="${C.redUi}" stroke-width="4"/>
      <text x="0" y="-58" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">本当の笑顔は目が笑う</text>
      <path d="M-64 12 Q-32 -26 0 12" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M16 12 Q48 -26 80 12" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M-80 22 L-68 18 M-80 32 L-66 26 M82 22 L94 18 M80 32 L94 26" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
      <text x="0" y="74" text-anchor="middle" font-size="19" font-weight="800" fill="${C.muted}">目じりが三日月形に！</text>
    </g>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 430, s: back(clamp((t - 0.2) / 0.5)) });
    o += eyeCompareSvg(710, 430, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(450, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'なぜ目だけで', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '気持ちが伝わる？', { size: 34, w: 900, fill: C.redUi }) +
        ctext(0, 56, '人間だけ白目が大きい', { size: 24, w: 800, fill: C.accent }) +
        ctext(0, 96, '進化と脳科学のヒミツ！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 430, s: k }
      );
    }
    o += kidShow('S', t, 1745, 965, { s: 0.45, start: cue(2) - 0.3, n: 0, bubble: false });
    o += talkBubble('S', 1320, 795, 1695, 805, 25);
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '動物の中で「人間だけ」大きく持つ目のヒミツは？', [
      ['1', '白目が大きくて視線がわかる', '見ている方向が一目で伝わる！'],
      ['2', '暗い夜でもピカッと光る', 'ライトみたいに照らせる？'],
      ['3', '360度うしろまで見える', '顔を動かさずぐるっと一望？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：人間だけ「白目」が大きい協力進化！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 120, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('協力的な目の仮説', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      eyeCompareSvg(0, 18, t, 0.88),
      { x: 645, y: 430, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 430, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('視線でチームワーク！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -70, '声を出さずに「あっち！」', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 0, '白目と黒目のコントラストで', { size: 24, w: 800, fill: C.accent }) +
        ctext(0, 44, '見ている方向がすぐわかる！', { size: 24, w: 800, fill: C.accent }) +
        ctext(0, 128, '助け合うために進化した人間の目', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 430, s: k }
      );
    }
    o += kidShow('B', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, n: 0, bubble: false });
    o += talkBubble('B', 600, 795, 240, 805, 25);
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：瞳孔＆本当の笑顔の脳科学！', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 120, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '目はうそをつけない！ 脳の2つのサイン', { size: 30, w: 900, fill: C.redUi }) +
      smileEyeSvg(0, 26, t, 1.52),
      { x: 960, y: 430, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('K', t, 1750, 965, { s: 0.44, start: cue(2) - 0.3, n: 0, bubble: false });
    o += talkBubble('K', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：英語の表現＆犬のうるうる目！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('英語にも同じ表現！', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -55, 'The eyes are the', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, -10, 'window to the soul', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, 62, '「目は心の窓」', { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 128, '世界じゅうで目は心の鏡！', { size: 22, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('犬の「うるうる目」進化', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -45, 'オオカミにはない筋肉！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 22, '人間と暮らすうちに', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 66, '眉を上げて甘える筋肉が発達！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 132, '目で会話する最高のパートナー', { size: 22, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '① 白目が大きくて、見ている方向がすぐわかる！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, '視線で助け合う進化＋瞳孔と目じりの脳科学＝目は口ほどに物を言う！', { size: 23, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '家族と声を出さずに「目だけで気持ち当てゲーム」をしよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, 'うれしい・びっくり・おねがい…言葉以上のメッセージが届くよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('めはくちほどにものをいう', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
