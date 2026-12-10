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

const DEEP_TOPIC = 'つくしのゆらい';

function tsukushiSporeSvg(x, y, t, sc = 1) {
  const flex = Math.sin(t * 3.5) * 14;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-125" y="42" width="250" height="22" rx="8" fill="#8f6b48" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M-56 54 Q0 68 58 54" fill="none" stroke="#5c3d22" stroke-width="8" stroke-linecap="round"/>
    <line x1="-56" y1="54" x2="-56" y2="-38" stroke="#e6be8a" stroke-width="14" stroke-linecap="round"/>
    <ellipse cx="-56" cy="-58" rx="20" ry="30" fill="#a87c4f" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="-70,-12 -56,-26 -42,-12" fill="#7d5936"/>
    <polygon points="-70,18 -56,4 -42,18" fill="#7d5936"/>
    <line x1="58" y1="54" x2="58" y2="-48" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"/>
    <path d="M58 -32 L24 -48 M58 -32 L92 -48 M58 -4 L20 -18 M58 -4 L96 -18 M58 22 L26 10 M58 22 L90 10" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(0 -56)">
      <circle cx="0" cy="0" r="14" fill="#63b56c" stroke="${C.ink}" stroke-width="3"/>
      <path d="M-12 -6 Q-28 ${(-24 + flex).toFixed(1)} -34 -8 M12 -6 Q28 ${(-24 + flex).toFixed(1)} 34 -8 M-12 6 Q-28 ${(24 - flex).toFixed(1)} -34 8 M12 6 Q28 ${(24 - flex).toFixed(1)} 34 8" fill="none" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">地下でつながるツクシ＆スギナ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tsukushiSporeSvg(705, 480, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, 'じつはスギナと', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '同じ植物だった！？', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 56, '4本ヒゲで跳ねるミクロ胞子＆', { size: 22, w: 800, fill: C.ochre }) +
        ctext(0, 96, '3億年前の巨大森の生きた化石！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'ツクシと地下でつながっている「まったく同じ植物」はどれ？', [
      ['1', '黄色いタンポポ', '春に一緒に咲く花？'],
      ['2', '緑の草「スギナ」', '光合成専門の相棒チーム！'],
      ['3', '四つ葉のクローバー', '野原に広がる草？'],
    ]);
  }
});

// 3. ヒミツ1：ツクシとスギナの役割分担（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「土筆」の由来＆ツクシとスギナの分業！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('春：ツクシ（胞子茎）', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「土筆」＝土から出る筆！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, '茶色だから光合成はせず', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '子孫の「胞子」を風に乗せる専門！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '役目が終わるとすぐ枯れてバトンタッチ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('初夏：スギナ（栄養茎）', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '地下茎でつながった同一株！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 16, '緑の葉でたっぷり太陽を浴びて', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '地下に栄養を貯めて来年のツクシを準備！', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 120, '2つの姿を使い分ける頭脳派植物だよ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：4本ヒゲでジャンプする胞子（biology）
SCENES.push({
  id: 'biology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：4本ヒゲでピョンピョン跳ねるミクロ胞子！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('顕微鏡で見る胞子の4本足', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '「弾糸（だんし）」が4本！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '乾くとバネみたいにパッと広がり', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '湿るとクルッと丸まって縮む！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 114, '息を吹きかけるだけでウネウネ動くよ！', { size: 23, w: 800, fill: C.redUi }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('2013年大発見のジャンプ機構！', { fill: C.accent, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '自分の大きさの200倍ジャンプ！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 6, '風が吹かない日でも湿度変化のバネで', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 58, '地面をピョンピョン跳ねて新天地へ！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 114, 'マイクロロボット研究のお手本にも！', { size: 24, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：3億年前は高さ20mの巨大な森！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'ツクシ（トクサ類）は恐竜より古い「3億年以上前の生きた化石」！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '石炭紀の地球には高さ20mもの巨大ツクシ（カラミテス）の森があったよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, 'その古代の森が長い年月で地中に埋もれ、今の「石炭」になったんだ！', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 106, '春の土手の小さなツクシに、3億年の地球史と跳ねる胞子の科学が満載だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 細い葉が広がる緑の草「スギナ」！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '地下茎でつながる役割分担＋4本ヒゲで跳ねる胞子＆3億年前の巨大森！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '春にツクシを見つけたら、すぐそばにスギナが生えているか探そう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ツクシの頭を紙の上でそっとトントンすると、緑の胞子の粉が見えるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('つくしのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
