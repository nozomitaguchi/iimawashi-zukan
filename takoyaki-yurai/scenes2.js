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

const DEEP_TOPIC = 'たこやきのゆらい';

function takoyakiSvg(x, y, t, sc = 1) {
  const w = Math.sin(t * 4) * 8;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="48" rx="124" ry="32" fill="#e6cfa8" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="-48" cy="14" r="46" fill="#d98c45" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="48" cy="14" r="46" fill="#d98c45" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="0" cy="-14" r="50" fill="#e39a50" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-38 -32 Q0 -56 38 -32 Q12 -18 -14 -24 Z" fill="#5e321d"/>
    <path d="M-28 -34 L28 -26 M-24 -22 L24 -36" stroke="#fff3c4" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-16 -56 Q${(-26 + w).toFixed(1)} -88 -8 -108 M18 -54 Q${(28 - w).toFixed(1)} -86 12 -106" fill="none" stroke="#c9794c" stroke-width="6" stroke-linecap="round"/>
    <text x="0" y="106" text-anchor="middle" font-size="21" font-weight="900" fill="${C.redUi}">湯気の上昇気流でかつお節が踊る！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += takoyakiSvg(710, 470, t, 1.1);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'たこ焼きのご先祖は', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, 'タコじゃなく牛肉！？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '大阪ラジオ焼き誕生秘話＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, 'かつお節が踊る上昇気流！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'たこ焼きのご先祖「ラジオ焼き」に入っていた具材は？', [
      ['1', '甘く焼いたサツマイモ', 'ほくほくのおやつ焼き？'],
      ['2', '牛すじとこんにゃく', '甘辛く煮こんだ大阪の味！'],
      ['3', 'チーズとソーセージ', 'ハイカラな洋風おやつ？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：大阪「ラジオ焼き」からたこ焼き誕生の奇跡！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('1935年：ラジオ焼き', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '具は「牛すじ＆こんにゃく」！', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 18, '当時ハイカラだったラジオから', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '名づけられた大人気おやつ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '大阪の会津屋で生まれたよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('お客さんのひと言で大誕生！', { fill: C.redUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '「明石ではタコを入れてるよ！」', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 18, 'タコを入れたらプリッと最高！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '「たこ焼き」として全国へ大ヒット', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '会話のヒントが名物を生んだんだ', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('ヒミツ2：外カリ中トロの熱物理＆かつお節の上昇気流！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff8ec', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('① 外カリッ・中トロトロの物理', { fill: C.ochre, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -48, '丸い鉄板の熱グラデーション！', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 22, '外側：高温で水分が飛びカリッと', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 66, '中心：だし汁が閉じこもりトロトロ', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, 'くるくる回して球体にする職人技', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('② かつお節が踊るヒミツ', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '湯気の「上昇気流」＋湿気！', { size: 27, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '温められた空気が上へ昇る風と', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '片面が湿って反る力でユラユラ！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, 'アツアツの証拠を目で楽しめるよ', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：大先輩の「明石焼き（玉子焼き）」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '兵庫県明石市の名物「明石焼き（地元では玉子焼き）」！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, '江戸末期〜明治に生まれ、卵たっぷりの生地に新鮮な明石ダコを入れて焼くよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, 'ソースじゃなく温かいおだしにつけて食べる、ふわとろの大先輩グルメ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '明石焼き×大阪ラジオ焼きの出会いが、今のたこ焼きを生んだんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 甘辛く煮こんだ牛すじとこんにゃく（ラジオ焼き）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'お客さんのヒントでタコが誕生＋上昇気流でかつお節が踊る熱物理！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'たこ焼きのかつお節が湯気の風で踊る様子を観察してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '※中はとっても熱いから、フーフー冷まして上昇気流を感じながら食べてね！', { size: 22, w: 700, fill: C.redUi }),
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
    out += g(badge('たこやきのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
