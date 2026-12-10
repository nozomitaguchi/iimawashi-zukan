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

const DEEP_TOPIC = 'つららのゆらい';

function icicleSvg(x, y, t, sc = 1) {
  const dropY = 82 + ((t * 45) % 36);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-155" y="-102" width="310" height="26" rx="8" fill="#8b5a2b" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M-155 -102 Q-80 -126 0 -104 Q80 -124 155 -102 Z" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <polygon points="-110,-76 -72,-76 -91,26" fill="#d8f3ff" stroke="${C.blueUi}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="-32,-76 32,-76 0,78" fill="#bfeaff" stroke="${C.blueUi}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="70,-76 114,-76 92,38" fill="#d8f3ff" stroke="${C.blueUi}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="0" cy="${dropY.toFixed(1)}" r="7" fill="${C.blueUi}"/>
    <text x="0" y="-128" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">昼に溶けて→夜に凍る！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#f6fbff', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += icicleSvg(710, 485, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '冬の氷の剣「つらら」', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜ先がツンと尖る？', { size: 31, w: 900, fill: C.blueUi }) +
        ctext(0, 56, 'ピカピカ光る古語語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '氷の成長物理をのぞこう！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「つらら」という名前は、大昔の日本語のどんな意味から生まれた？', [
      ['1', '寒くて顔がツラそうだから', '凍えてつらいから「つらら」？'],
      ['2', 'ピカピカ光る「つらつら」', 'つるつる光って連なる氷！'],
      ['3', '屋根で氷がクルクル回る音', '風で回る音からついた？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：平安の「つらつら（ピカピカ光る）」が語源！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('平安時代：つらつら', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, 'つるつる・ピカピカ光る！', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, 18, '太陽の光を受けてキラキラ輝く', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '氷の美しさを表した古語だよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '昔は池の薄い氷もつららと呼んだ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('江戸〜現代：氷柱（つらら）', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '軒下に垂れ下がる氷の柱！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 18, '漢字でも「氷の柱」と書いて', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '冬の風物詩の名前として定着！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, 'キラキラした響きがキレイだね', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：なぜニンジン形に尖る？氷の成長物理！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '太陽の「溶かす力」× 冬の「凍らせる力」のコラボ！', { size: 28, w: 900, fill: C.blueUi }) +
      icicleSvg(-255, 42, t, 1.0) +
      g(card(480, 260, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 22 }) +
        ctext(0, -76, '先が細く尖る3ステップ', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, -18, '① 屋根の雪が太陽で溶けて流れる', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 24, '② 表面を伝い先端でしずくが凍る', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 66, '③ 凍る熱が上へ昇り、上ほど太く', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 104, '　下ほど細くツンと尖る！', { size: 22, w: 900, fill: C.blueUi }), { x: 285, y: 20 }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('B', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：全国でこんなに違うつららの方言！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 430, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 30 }) +
      ctext(0, -155, '雪国にはユニークでかわいい呼び方がいっぱい！', { size: 28, w: 900, fill: C.ochre }) +
      g(card(330, 225, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '北海道：しがま', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '凍りつく「しが」から', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '生まれた力強い響き！', { size: 20, w: 700, fill: C.muted }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '東北：たろひ', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 18, '「垂れ氷（たれひ）」が', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, 'なまった古い呼び方！', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '新潟ほか：あめんぼう', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 18, 'おいしそうな水あめの', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '棒に見立てた名前だよ！', { size: 20, w: 700, fill: C.muted }), { x: 370, y: 24 }),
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
      ctext(0, -34, '② ツルツル・ピカピカ光って連なる様子「つらつら」！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '太陽で溶け・冷気で凍る物理が生み出す、冬の氷のアート！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '冬の朝につららを見つけたら、下へ入らず遠くから形を観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '※落ちてくると危ないので、安全に距離をとって氷の芸術を楽しんでね！', { size: 23, w: 700, fill: C.redUi }),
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
    out += g(badge('つららのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
