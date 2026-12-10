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

const DEEP_TOPIC = 'くじらのゆらい';

function whaleSvg(x, y, t, sc = 1) {
  const bob = Math.sin(t * 2.2) * 8;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${sc})">
    <path d="M-38 -52 Q-46 -98 -74 -102 M-32 -52 Q-24 -98 4 -102" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M-118 22 C-118 -46 18 -64 78 -12 C98 4 114 -16 134 -26 C128 8 112 22 92 24 C112 36 126 52 130 66 C98 56 80 40 62 36 C12 58 -118 58 -118 22 Z" fill="#4f8cc9" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-112 24 C-68 48 10 48 48 34 L-40 20 Z" fill="#d9eeff"/>
    <circle cx="-72" cy="-2" r="8" fill="${C.ink}"/><circle cx="-75" cy="-5" r="3" fill="#fff"/>
    <text x="0" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="${C.blueUi}">魚＋京（超大きい）＝鯨！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#f4faff', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += whaleSvg(710, 470, t, 1.08);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '魚じゃないのに「鯨」！？', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '昔は陸を歩いてた！', { size: 31, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '漢字「京」の意味＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '横向き尾びれの進化！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'クジラの漢字「鯨」の右側の「京」は、もともとどんな意味？', [
      ['1', '丘みたいに「すごく大きい」', '1兆の次の数も「京」！'],
      ['2', '京都の海に住んでいた', '昔の都の近くで見た？'],
      ['3', 'とても頭がいいこと', 'かしこい生きものの印？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：漢字「鯨」＝ 海の生きもの「魚」＋ 超大きい「京」！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('魚へん ＋ 京 ＝ 鯨', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '魚へん ＝ 海にすむ生きもの', { size: 26, w: 900, fill: C.blueUi }) +
      ctext(0, 18, '京 ＝ 丘のように超大きい！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 68, '（1万・1億・1兆の次も「京」！）', { size: 22, w: 800, fill: C.ink }) +
      ctext(0, 130, '昔は見た目で海の生きものを分類', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('音「くじら」の語源説', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '「くちびろ（大きな口）」説！', { size: 27, w: 900, fill: C.ochre }) +
        ctext(0, 18, 'または「黒白（くろしろ）」が', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, 'なまって「くじら」になった説も！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '昔の人も大きさにびっくりしたんだ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（evolution）
SCENES.push({
  id: 'evolution',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：5000万年前に陸を歩いた進化＆「横向き尾びれ」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('魚：たて向きの尾びれ', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '左右にクネクネ泳ぐ！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, 22, 'ずっと水中で進化した魚は', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, 'エラ呼吸＆たて向きの尻尾！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, 'マグロもサメも全部たて向きだよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('クジラ：よこ向きの尾びれ！', { fill: C.blueUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -48, '上下にバタンバタン泳ぐ！', { size: 29, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '陸を4本足で走ったほ乳類の名残！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '肺呼吸＆赤ちゃんをお乳で育てる', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '実はカバに一番近い親せきなんだ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：恐竜より大きい地球最大の生きもの！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -135, 'シロナガスクジラ：体長 約30m・重さ 約150トン以上！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, -52, '海の浮力が体を支えてくれるから、陸の恐竜よりずっと大きく進化できた！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'さらに水中では音が速く遠くへ届くため、何百km先の仲間と歌で会話するよ！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 106, 'クジラは地球史上もっとも壮大な進化をとげた、海のやさしい巨人だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 丘みたいに「すごく 大きい」という意味（魚＋京＝鯨）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '陸を歩いたほ乳類が海へ戻った進化＝横向き尾びれ＆地球最大の巨人！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '図鑑や水族館で、魚のたて尾びれとクジラのよこ尾びれを比べよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '尻尾の向き1つにも、5000万年の進化の物語が残っているのを見つけよう！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('くじらのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
