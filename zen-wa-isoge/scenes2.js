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

const DEEP_TOPIC = 'ぜんはいそげ';

function brainSwitchSvg(x, y, t, sc = 1) {
  const pulse = 0.6 + 0.4 * Math.sin(t * 4);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-76 16 C-96 -14 -82 -68 -40 -74 C-22 -96 22 -96 40 -74 C82 -68 96 -14 76 16 C82 54 44 74 12 64 L-12 64 C-44 74 -82 54 -76 16 Z" fill="#ffe6ec" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="0" cy="-6" r="28" fill="${C.redUi}" opacity="${pulse.toFixed(2)}"/>
    <circle cx="0" cy="-6" r="14" fill="#fff"/>
    <text x="0" y="-1" text-anchor="middle" font-size="14" font-weight="900" fill="${C.redUi}">ON</text>
    <path d="M-125 -8 L-88 -8 M88 -8 L125 -8 M0 -116 L0 -88" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <text x="0" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">動くと側坐核がONになる！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += brainSwitchSvg(705, 470, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'やる気を待ってもダメ！', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '動くとスイッチON！', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '脳科学「作業興奮」の秘密＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '英語「鉄は熱いうちに打て」！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '脳科学で見ると、人間の「やる気」はいつスイッチが入る？', [
      ['1', 'じっと1時間考えたあと', '頭で考えれば湧いてくる？'],
      ['2', 'まず少し行動を始めたあと', '動いてからやる気が出る！'],
      ['3', '夜に眠る直前だけ', '寝る前しか出ない？'],
    ]);
  }
});

// 3. ヒミツ1：ことわざの由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：室町〜江戸から伝わる「即行動」の知恵！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('後回しにすると…', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「あとでやろう」', { size: 34, w: 900, fill: C.ochre }) +
      ctext(0, 16, '時間がたつと気持ちが冷めて', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'めんどうになったり忘れたり！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '人間のクセを昔の人もしっかり観察', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「善は急げ」の本当の力！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '思い立ったら今すぐ一歩！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 16, '良いことはためらわず実行すると', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'チャンスをつかみ結果も変わる！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, '実は脳の仕組みにもドンピシャだった！', { size: 23, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：作業興奮（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：動くとやる気が出る脳科学「作業興奮」！', { fill: C.redUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
      g(badge('脳のやる気スイッチ「側坐核」', { fill: C.redUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      brainSwitchSvg(0, 30, t, 0.92),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('1分だけ始める魔法の順番', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -76, '× やる気が出る → 行動する（実は逆！）', { size: 24, w: 900, fill: C.muted }) +
        ctext(0, -14, '◎ まず1分動く → 側坐核がオン！', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 48, '◎ 集中力とやる気が後から湧き出る！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 114, '心理学者クレペリンが発見した', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 148, '「作業興奮」という脳の法則だよ！', { size: 23, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：英語「鉄は熱いうちに打て」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '英語で同じ意味のことわざは「鉄は熱いうちに打て」！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, '鍛冶屋が真っ赤に熱した鉄はすぐ形を変えられるけど、冷めるとカチカチに！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '日本の「善は急げ」も世界の鍛冶屋の知恵も、タイミングが命！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '昔の知恵と最新の脳科学がピタッと一致する、頼もしいことわざだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② まず少しでも行動をはじめたあと！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '動いてからやる気が出る「作業興奮」＋英語「鉄は熱いうちに打て」！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '宿題やお片づけは「まず1分だけやる」と決めて始めてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '脳のスイッチがオンになってスイスイ進む魔法を体感してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ぜんはいそげ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
