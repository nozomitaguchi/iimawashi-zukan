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

const DEEP_TOPIC = 'ざぶとんのゆらい';

function zabutonSvg(x, y, t, sc = 1) {
  const sq = 1 + 0.04 * Math.sin(t * 2.6);
  return `<g transform="translate(${x} ${y}) scale(${sc} ${(sc / sq).toFixed(3)})">
    <path d="M-128 -26 Q0 -62 128 -26 L138 38 Q0 74 -138 38 Z" fill="#c94b4b" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-116 -14 Q0 -44 116 -14" fill="none" stroke="#f5d7a1" stroke-width="4" stroke-dasharray="10 8"/>
    <circle cx="0" cy="4" r="9" fill="#f5d7a1" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="-128" cy="-26" r="10" fill="${C.ochre}"/><circle cx="128" cy="-26" r="10" fill="${C.ochre}"/>
    <circle cx="-138" cy="38" r="10" fill="${C.ochre}"/><circle cx="138" cy="38" r="10" fill="${C.ochre}"/>
    <text x="0" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">縫い目のない辺が「正面」だよ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += zabutonSvg(710, 470, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '江戸時代に誕生した', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'ふかふか座布団！', { size: 33, w: 900, fill: C.redUi }) +
        ctext(0, 56, '圧力分散の物理＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'おもてなし正面マナー！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '座布団が生まれる前、昔の人が座るときに使っていた敷物は？', [
      ['1', 'わらを丸く編んだ「円座」', 'ガマの葉や藁の丸いマット！'],
      ['2', '干した大きなハスの葉っぱ', '自然の葉っぱそのまま？'],
      ['3', '重ねて貼った竹の皮', 'ツルツルした竹のシート？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：わらの「円座」から江戸の木綿「座布団」へ！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('平安〜室町：円座（えんざ）', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, 'わらやガマの葉の丸マット！', { size: 27, w: 900, fill: C.ochre }) +
      ctext(0, 18, 'まだ木綿が貴重だった時代', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, 'うすい円座で冷たさを防いだ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '昔話の絵巻物にもよく登場するよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('江戸時代：座布団が誕生！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '木綿が広まりふかふかに！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '「座るための布団」＝座布団', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'あたたかくて大人気アイテムに！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '和室の暮らしを一気に快適にした', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('ヒミツ2：なぜラクなの？「圧力分散」の物理！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f6f9', stroke: '#8c99a8', sw: 4, rx: 28 }) +
      g(badge('硬い床に直接座ると…', { fill: '#8c99a8', color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '狭い「点」に重さが集中！', { size: 28, w: 900, fill: '#5b6775' }) +
      ctext(0, 22, '面積がせまいほど圧力UP！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 66, '骨のまわりがすぐ痛くなるよ', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '圧力 ＝ 重さ ÷ 面積', { size: 22, w: 800, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('座布団に座ると…', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '広い「面」に重さを分散！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 22, 'ふかふかの綿が体の形にフィット', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '圧力が小さくなり長時間ラク！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 130, 'スノーシューが雪に沈まないのと同じ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：座布団の「前と後ろ」おもてなしマナー！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 30 }) +
      ctext(0, -135, '座布団の4辺のうち「縫い目がない1辺」が正面（前）！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, -52, '1枚の布を2つ折りにして3辺を縫うから、折り返しの1辺だけツルッと綺麗！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'その一番きれいな辺をお客さまへ向けて差し出すのが日本のおもてなし！', { size: 26, w: 900, fill: C.accent }) +
      ctext(0, 106, '※角のフサや柄の上下も合わせて並べるとさらにバッチリだよ！', { size: 23, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '① わらやガマの葉を丸く編んだ「円座（えんざ）」！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '江戸の木綿で座布団に進化＋圧力分散の物理＆おもてなしの知恵！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'おうちの座布団を見て、縫い目のない「正面」を探してみよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, 'お客さまが来たときに正面を向けて並べられたら、おもてなし名人だよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ざぶとんのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
