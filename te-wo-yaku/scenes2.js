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

const DEEP_TOPIC = 'てをやく';

function reflexArcSvg(x, y, t, sc = 1) {
  const step = (t * 2.0) % 2;
  const pull = step > 1 ? -18 : 0;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-95 45 Q-82 -22 -54 14 Q-40 -36 -18 14 Q-4 -20 12 45 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-76 45 Q-64 8 -46 28 Q-36 2 -24 45 Z" fill="#ffd230"/>
    <g transform="translate(${(45 + pull).toFixed(1)} -12)">
      <rect x="-10" y="-12" width="95" height="34" rx="16" fill="#ffd4a8" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="-10" cy="5" r="14" fill="#ffd4a8" stroke="${C.ink}" stroke-width="4"/>
    </g>
    <path d="M35 -46 Q78 -72 118 -42" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-dasharray="8 6"/>
    <text x="72" y="-76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.blueUi}">脊髄へ直行 0.1秒！</text>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">脳に届く前にパッと引っ込む！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += reflexArcSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '熱い！と考える前に', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '手が勝手に動く！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '0.1秒の「脊髄反射」＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '指先センサーと英語表現！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '扱いに困る「てをやく」は、昔のどんな体験から生まれた？', [
      ['1', '太陽で手が日焼けした', '夏の畑仕事の体験？'],
      ['2', '火や炭でやけどして困る', '熱い火の扱いに苦労！'],
      ['3', 'おもちを焼いて食べた', 'お正月の楽しい思い出？'],
    ]);
  }
});

// 3. ヒミツ1：囲炉裏の火の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：囲炉裏や炭火の「やけど」から生まれた言葉！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('昔の暮らしは毎日が火との戦い', { fill: C.ochre, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '囲炉裏・かまど・真っ赤な炭', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 16, '火加減や熱い鍋を扱うのは超大変！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'うっかり手をやけどして「もう無理！」', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 120, 'そこから「扱いに困り果てる」意味に！', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('やけどを防ぐ体の超機能！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'もし脳で考えてから動いたら…', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 8, '反応が遅れて大やけど！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 74, 'だから体には脳をスキップする', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, '超高速のショートカット回路があるよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：脊髄反射（biology）
SCENES.push({
  id: 'biology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：脳より速い0.1秒「脊髄反射」＆指先センサー！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('指先は体で最強のセンサー！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '1cm四方に数千個の神経！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '温度・痛み・触覚のセンサーが', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '体の中でダントツに密集しているよ！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 114, 'ちょっとした熱さも瞬時にキャッチ！', { size: 23, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('脳を飛び越す「脊髄反射」', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '指先 → 背骨（脊髄） → すぐ腕の筋肉！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 6, '「熱い！」と脳が感じるより先に', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, 'わずか約0.1秒でパッと手を引っ込める！', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 114, '命を守る自動セーフティシステムだよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：英語でも「指を焼く」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '英語でも失敗して痛い目に遭うことを「指を焼く」と言うよ！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '熱い火を扱う大変さは、日本もヨーロッパもまったく同じ体験！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'そして脊髄反射は、熱い鍋から私たちを毎回守る超スピード防御！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '昔の暮らしの言葉と人体の安全装置、どちらもすごい知恵だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 熱い火や炭を扱ってやけどして困り果てた体験！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '指先の超密集センサー＋脳より速い0.1秒の脊髄反射＋英語の表現！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '温かいお茶碗と冷たいコップを、指先と腕で触り比べてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'センサーがびっしり詰まった指先がいかに敏感か体感してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('てをやく', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
