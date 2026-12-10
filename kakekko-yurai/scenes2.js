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

const DEEP_TOPIC = 'かけっこのゆらい';

function trackLoopSvg(x, y, t, sc = 1) {
  const a = -t * 2.2;
  const rx = 102, ry = 54;
  const px = Math.cos(a) * rx;
  const py = Math.sin(a) * ry - 6;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="-6" rx="116" ry="68" fill="#e87a5d" stroke="${C.ink}" stroke-width="4.5"/>
    <ellipse cx="0" cy="-6" rx="84" ry="40" fill="#74bd7d" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="0" cy="-6" rx="102" ry="54" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
    <path d="M40 -66 A106 60 0 0 0 -46 -64" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    <polygon points="-38,-74 -58,-62 -36,-54" fill="${C.blueUi}"/>
    <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="13" fill="#ffd230" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="0" y="-2" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">左回り！</text>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">世界のトラックは全部「反時計回り」！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += trackLoopSvg(705, 475, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'なぜ運動会も五輪も', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '全部「左回り」！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '江戸ことば「くらべっこ」＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '心臓重心と利き足の科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'かけっこのトラックが世界中で「左回り」に決まっている理由は？', [
      ['1', '太陽がいつも右から照らす', 'まぶしさを避けるため？'],
      ['2', '心臓の位置や利き足で楽', '人間は左に曲がりやすい！'],
      ['3', '大昔の王様が左利きだった', '歴史の気まぐれから？'],
    ]);
  }
});

// 3. ヒミツ1：江戸ことば「くらべっこ」（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「駆ける」＋「くらべっこ」の江戸ことば！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('「っこ」の楽しい仲間！', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '駆ける ＋ くらべっこ', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 16, '「にらめっこ」「鬼ごっこ」と同じ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'みんなで楽しく競い合う江戸ことば', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, '短く呼びやすくなって「かけっこ」に！', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('1912年 世界ルール統一！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '最初は右回りの大会もあった！', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 8, 'でも「左回りのほうが走りやすい！」', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 74, '1912年に国際陸連が正式決定し', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, '世界のトラックが全部左回りになったよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：心臓重心＆利き足（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：心臓の位置＆右足の蹴り出しバイオメカニクス！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('理由① 心臓と重心のバランス', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '心臓は少し左側にある！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 6, '体の重心がわずかに左へ傾きやすく', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '左カーブで遠心力に対抗しやすい！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 114, '内臓の配置まで走りに影響するんだね', { size: 22, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('理由② 軸足（左）＆蹴り足（右）', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '右足で外側からグッと蹴り出す！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 6, '多くの人は左足で体を支え（軸足）', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '強い右足で外側を蹴ると自然に左へ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, 'だから左回りが一番速くて安全なんだ！', { size: 24, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：野球もスケートも全部「左回り」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '陸上・野球のベース・スピードスケート・競輪もぜんぶ左回り！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '実際の実験でも、右回りより左回りのほうがタイムが縮む人が多いんだ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'さらには遊園地のメリーゴーランドも左回りが多いと言われているよ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, 'かけっこのルールには、江戸の楽しい言葉と人体のバランス科学が生きているね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 心臓の位置や利き足で、人間は左に曲がりやすいから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '江戸ことば「くらべっこ」＋心臓重心＆右足の蹴り出しバイオメカニクス！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '広い公園で左回りと右回りを軽く走って比べてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'どちらのカーブが体を傾けやすくてスムーズか、自分の体で体感してね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かけっこのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
