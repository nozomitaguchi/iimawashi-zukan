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

const DEEP_TOPIC = 'かえるのつらにみず';

function frogEyeSvg(x, y, t, sc = 1) {
  const blink = Math.max(0, Math.sin(t * 2.1));
  const lidY = (1 - blink) * 26;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="22" rx="108" ry="68" fill="#63b56c" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="-54" cy="-42" r="34" fill="#63b56c" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="54" cy="-42" r="34" fill="#63b56c" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="-54" cy="-42" r="24" fill="#fff7cc" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="54" cy="-42" r="24" fill="#fff7cc" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="-54" cy="-42" rx="12" ry="8" fill="${C.ink}"/>
    <ellipse cx="54" cy="-42" rx="12" ry="8" fill="${C.ink}"/>
    <rect x="-78" y="${(-42 + lidY - 12).toFixed(1)}" width="48" height="${(34 - lidY).toFixed(1)}" rx="10" fill="${C.blueUi}" opacity="0.38"/>
    <rect x="30" y="${(-42 + lidY - 12).toFixed(1)}" width="48" height="${(34 - lidY).toFixed(1)}" rx="10" fill="${C.blueUi}" opacity="0.38"/>
    <path d="M-56 26 Q0 52 56 26" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-92" cy="-70" r="7" fill="${C.blueUi}"/><circle cx="96" cy="-64" r="6" fill="${C.blueUi}"/>
    <text x="0" y="114" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">透明な「第3のまぶた（瞬膜）」！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += frogEyeSvg(705, 470, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '顔に水をかけても', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '本当に平気なの！？', { size: 31, w: 900, fill: C.accent }) +
        ctext(0, 56, '天然ゴーグル「瞬膜」＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '皮膚で水を飲む体の科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'カエルが顔に水をかけられても目を開けたまま平気な理由は？', [
      ['1', '目が見えていないから', '音だけで動いている？'],
      ['2', '透明な第3のまぶたがある', '水中ゴーグルみたい！'],
      ['3', '水がかかるとすぐ眠る', 'びっくりして寝ちゃう？'],
    ]);
  }
});

// 3. ヒミツ1：ことわざの意味と観察眼（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：江戸時代から使われる「観察眼」のことわざ！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('ことわざの意味', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「かえるの つらに みず」', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 18, 'どれだけ注意や批判をされても', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'まったく気にせずケロッと平気！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, '「つら」＝昔のことばで「顔」だよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('昔の人のすごい観察力！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '人ならバシャッと驚くのに', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 4, 'カエルは目も閉じず平気！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 76, 'そこには両生類ならではの', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, 'すごい体のメカニズムがあったよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：瞬膜＆皮膚給水（biology）
SCENES.push({
  id: 'biology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：天然ゴーグル「瞬膜」＆皮膚で水を飲む体！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('装備① 透明な第3のまぶた「瞬膜」', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '下からスッと閉じる透明膜！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '水中ゴーグルのように目を守りつつ', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '前がちゃんと見えるスーパー機能！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 110, '水がかかっても一瞬でガードするよ', { size: 23, w: 700, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('装備② 口で飲まず皮膚で水を吸う！', { fill: C.accent, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '水しぶきはカエルに大歓迎！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 6, 'おなかや全身の皮膚から水分を吸収！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '皮膚が乾くと「皮膚呼吸」できないため', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 110, '水をかけられるとむしろ嬉しいんだ！', { size: 24, w: 800, fill: C.ink }),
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
    o += g(badge('はかせの まめちしき：英語では「アヒルの背中の水」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '英語で同じ意味のことわざは「アヒルの背中の水」！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, 'アヒルの羽は脂（あぶら）で水をコロコロはじくから、水がかかっても平気！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '日本＝皮膚で水を吸うカエル ／ 英語圏＝羽で水をはじくアヒル！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '国によって選んだ動物と科学のしくみがちがって面白いね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 目を守る透明な「第3のまぶた（瞬膜）」があるから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '天然ゴーグル瞬膜＋皮膚から水を吸収する体＋英語のアヒル比較！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '図鑑や水族館でカエルのまぶたが下から動くか探してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '英語の「アヒルの背中の水」とどっちが面白いかな？家族と話してね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かえるのつらにみず', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
