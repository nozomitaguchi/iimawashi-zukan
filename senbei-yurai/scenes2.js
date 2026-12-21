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
// ------------------------------------------------------------
// せんべい（深掘り図解版：中国語源・草加宿の団子大逆転・2大ファミリー）
// ------------------------------------------------------------

// しょうゆせんべい＋海苔イラスト
function senbeiSvg(x, y, t, s = 1) {
  const wiggle = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${wiggle.toFixed(1)})">
    <circle cx="0" cy="0" r="102" fill="#d98a3c" stroke="#854b14" stroke-width="6"/>
    <circle cx="0" cy="0" r="88" fill="#e69e4e" opacity="0.7"/>
    <!-- 焼き目のぶつぶつ -->
    ${[[-42,-36],[38,-44],[-54,18],[46,24],[0,-58],[-18,48],[26,52]].map(([bx,by]) =>
      `<circle cx="${bx}" cy="${by}" r="5.5" fill="#9e5a1b" opacity="0.65"/>`
    ).join('')}
    <!-- 海苔 -->
    <rect x="-48" y="22" width="96" height="82" rx="6" fill="#233024" stroke="#111a12" stroke-width="4"/>
    <text x="0" y="-12" text-anchor="middle" font-size="34" font-weight="900" fill="#fffaf0">パリッ!</text>
  </g>`;
}

// 団子 → ペタンコ乾燥 → パリパリせんべい図解
function dangoToSenbeiSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：江戸の売れ残り団子 -->
    <g transform="translate(-285 5)">
      <rect x="-155" y="-165" width="310" height="330" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-122" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">① 売れ残った団子</text>
      <line x1="-65" y1="0" x2="80" y2="0" stroke="#8c6134" stroke-width="8" stroke-linecap="round"/>
      <circle cx="-35" cy="0" r="24" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
      <circle cx="15" cy="0" r="24" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
      <circle cx="65" cy="0" r="24" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
      <text x="0" y="96" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">もったいない！</text>
      <text x="0" y="132" text-anchor="middle" font-size="22" font-weight="900" fill="${C.muted}">平たくつぶして干そう</text>
    </g>
    <g transform="translate(-105 5)">${arrowH(70, C.redUi)}</g>
    <!-- 中：水分を飛ばして焼く -->
    <g transform="translate(35 5)">
      <rect x="-120" y="-165" width="240" height="330" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-122" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">② 乾燥＋焼き！</text>
      <circle cx="0" cy="-12" r="56" fill="#ffd46b" stroke="${C.redUi}" stroke-width="4"/>
      <text x="0" y="-2" text-anchor="middle" font-size="26" font-weight="900" fill="${C.redUi}">水分オフ</text>
      <text x="0" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ink}">でんぷんが</text>
      <text x="0" y="132" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">ガラス状に固まる！</text>
    </g>
    <g transform="translate(185 5)">${arrowH(70, C.accent)}</g>
    <!-- 右：草加せんべい誕生！ -->
    <g transform="translate(325 5)">
      <rect x="-135" y="-165" width="270" height="330" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-122" text-anchor="middle" font-size="25" font-weight="900" fill="${C.accent}">③ 草加せんべい！</text>
      ${senbeiSvg(0, 6, t, 0.72)}
      <text x="0" y="132" text-anchor="middle" font-size="23" font-weight="900" fill="${C.accent}">日持ち＆パリパリ！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('せんべいの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 425);
    out += pop(senbeiSvg(0, 0, t, 1.38), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'モチモチじゃなく', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, 'パリパリなのに', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 72, 'なぜ「煎餅」！？', { size: 46, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 425);
    out += kidShow('S', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1315, 770, 1715, 795, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'しょうゆ味の パリッとせんべいが\n広まった 江戸の宿場まちは？', [
      ['1', '埼玉の 草加（そうか）', '江戸のとなりの 宿場まち！'],
      ['2', '北海道の 函館', '北の 海の まち？'],
      ['3', '沖縄の 那覇', '南の 島の まち？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：中国の漢字「煎（いる）＋餅（平たい粉菓子）」', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('昔の中国の「餅」', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '餅（へい）', { size: 54, w: 900, fill: C.ochre }) +
      text(0, 38, '穀物の粉をねって 平たく焼く！', { size: 28, w: 900, fill: C.ink }) +
      text(0, 108, '（月餅・焼餅なども同じ仲間！）', { size: 24, w: 700, fill: C.muted }),
      t, 0.3, 620, 425);
    out += g(text(0, 0, '＋', { size: 78, w: 900, fill: C.redUi }), { x: 960, y: 425, o: prog(t, 0.85, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('香ばしく「煎る」！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '煎 ＋ 餅 ＝ 煎餅', { size: 50, w: 900, fill: C.redUi }) +
      text(0, 38, '鍋や鉄板で カリッと焼く！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 108, 'だから パリパリでも「餅」なんだ', { size: 26, w: 700, fill: C.accent }),
      t, 1.0, 1300, 425);
    out += kidShow('B', t, 200, 990, { s: 0.52, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('B', 630, 770, 225, 815, 28);
    return out;
  }
});

// ---------- 5. パリパリ科学（crunch） ----------
SCENES.push({
  id: 'crunch',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：草加宿の団子大逆転＆パリパリ食感の科学', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(dangoToSenbeiSvg(0, 0, t, 1.18), t, 0.3, 960, 425);
    out += kidShow('K', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('K', 1300, 770, 1715, 840, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：日本には2大せんべいファミリー！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('お米の しょうゆせんべい', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '草加せんべい（関東）', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 44, 'うるち米＋しょうゆの香ばしさ', { size: 29, w: 900, fill: C.ink }) +
      text(0, 108, 'パリッと塩味で お茶にピッタリ！', { size: 26, w: 700, fill: C.accent }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('小麦粉の 甘いせんべい', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '瓦せんべい・南部せんべい', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 44, '小麦粉＋砂糖やごま・ピーナッツ', { size: 28, w: 900, fill: C.ink }) +
      text(0, 108, '関西や東北で 独自に大進化！', { size: 26, w: 700, fill: C.blueUi }),
      t, 0.9, 1300, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '① 江戸のとなりの宿場まち、埼玉の草加（そうか）！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '団子をペタンコにして干して焼いた知恵から全国へ広まったよ！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'せんべいを食べるとき「パリッ！」と弾ける音を じっくり聞こう！', { size: 33, w: 900, fill: C.ink }) +
      text(0, 68, '水分が抜けた小さな空気の部屋が割れる おいしい音の科学だよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 965, { s: 0.48, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 965, { s: 0.48, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('せんべい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
