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

const DEEP_TOPIC = 'はがきのゆらい';

function tarayouLeafSvg(x, y, t, sc = 1) {
  const glow = 0.65 + 0.35 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-112 18 Q-60 -62 46 -56 Q104 -52 118 -12 Q78 58 -36 52 Q-88 48 -112 18 Z" fill="#63b56c" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-112 18 Q0 -6 112 -12" fill="none" stroke="#3c7a44" stroke-width="4"/>
    <text x="-28" y="14" text-anchor="middle" font-size="22" font-weight="900" fill="#2b1e16" opacity="${glow.toFixed(2)}" transform="rotate(-4)">こんにちは！</text>
    <rect x="52" y="-46" width="34" height="34" rx="4" fill="#fff" stroke="${C.redUi}" stroke-width="3"/>
    <text x="69" y="-24" text-anchor="middle" font-size="14" font-weight="900" fill="${C.redUi}">切手</text>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">タンニンが酸化して黒い文字に！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tarayouLeafSvg(705, 475, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '葉っぱの裏に本当に', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '文字が書ける木！？', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 56, '江戸の「端書」×タラヨウ化学＆', { size: 22, w: 800, fill: C.ochre }) +
        ctext(0, 96, 'ハガキの美しい「白銀比」！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '葉っぱの裏をなぞると本当に文字が書ける「郵便局の木」は？', [
      ['1', 'タラヨウ（多羅葉）', '本当に切手で郵送できる木！'],
      ['2', '春に咲くサクラ', '桜の葉っぱで手紙？'],
      ['3', '秋に赤いモミジ', '赤い葉っぱに書く？'],
    ]);
  }
});

// 3. ヒミツ1：端書から葉書へ（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：江戸のメモ「端書」から「葉書」へ！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('江戸時代の「端書（はしがき）」', { fill: C.ochre, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '紙の端に書くメモ「端書」！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, '「はしがき」が短く「はがき」に！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'ちょっとした連絡や覚書をさす言葉', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 120, '1873年、日本で郵便ハガキが誕生！', { size: 23, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜ「葉書」の漢字に？', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '昔の「葉っぱの手紙」伝説！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 16, '古代インドや日本で大きな葉に字を書いた', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '「タラヨウ（多羅葉）」の言い伝えと重なり', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 120, '「葉書」という漢字が大定着したんだよ！', { size: 24, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：タラヨウのタンニン酸化化学（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：葉がインクに変わる「タンニン酸化」の化学！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
      g(badge('タラヨウの葉っぱの不思議', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      tarayouLeafSvg(0, 35, t, 0.88),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('本当に郵便で届く天然ハガキ！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 葉の裏を爪楊枝や木の枝でなぞる', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 傷ついた細胞のタンニンが空気で酸化！', { size: 24, w: 900, fill: C.accent }) +
        ctext(0, 48, '③ 黒い文字がくっきり浮かび乾いても消えない！', { size: 23, w: 900, fill: C.redUi }) +
        ctext(0, 114, '※定形外切手を貼れば本当にポストで届くよ！', { size: 23, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：郵便局の木＆ハガキの「白銀比」！', { fill: C.accent, color: '#fff', size: 26, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'タラヨウは「郵便局の木」に指定され全国の大きな郵便局にあるよ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, 'しかも郵便ハガキ（100×148mm）はA判と同じ美しい「白銀比（1：√2）」！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '大きな紙を何回半分に切っても同じ形になり、紙のムダがゼロになる数学だよ！', { size: 24, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '1枚のハガキには、江戸のメモ文化と葉の化学と美しい数学が詰まってるね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① タラヨウ（多羅葉：郵便局の木）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '江戸の「端書」語源＋タンニン酸化反応の葉＋ムダゼロ「白銀比」数学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '大きな郵便局や植物園で「タラヨウ」の木を探してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '普段は書かないハガキで、おじいちゃんや友達へ手紙を送ってみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('はがきのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
