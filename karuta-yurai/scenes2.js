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

const DEEP_TOPIC = 'かるたのゆらい';

function karutaCardSvg(x, y, t, sc = 1) {
  const tilt = Math.sin(t * 2.4) * 4;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <g transform="translate(-52 8) rotate(-8)">
      <rect x="-56" y="-82" width="112" height="164" rx="12" fill="#fff" stroke="${C.accent}" stroke-width="5"/>
      <rect x="-46" y="-72" width="92" height="144" rx="8" fill="#f7fcf9" stroke="${C.accent}" stroke-width="2.5"/>
      <text x="0" y="-26" text-anchor="middle" font-size="38" font-weight="900" fill="${C.redUi}">い</text>
      <text x="0" y="24" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">いぬも</text>
      <text x="0" y="50" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">あるけば</text>
    </g>
    <g transform="translate(56 -4) rotate(${(8 + tilt).toFixed(1)})">
      <rect x="-56" y="-82" width="112" height="164" rx="12" fill="#fffdf7" stroke="${C.ochre}" stroke-width="5"/>
      <rect x="-46" y="-72" width="92" height="144" rx="8" fill="#fff9ec" stroke="${C.ochre}" stroke-width="2.5"/>
      <text x="0" y="-20" text-anchor="middle" font-size="30" font-weight="900" fill="${C.ochre}">carta</text>
      <text x="0" y="24" text-anchor="middle" font-size="19" font-weight="900" fill="${C.ink}">ポルトガル語</text>
      <text x="0" y="52" text-anchor="middle" font-size="17" font-weight="700" fill="${C.muted}">紙・カード</text>
    </g>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += karutaCardSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '日本の伝統あそびなのに', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '実は外国語だった！？', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 56, '戦国時代の伝来語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '0.1秒で取る脳科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「かるた」は約450年前にどの国の言葉から日本へ伝わった？', [
      ['1', 'イギリスの英語「カード」', 'カードがなまってかるたに？'],
      ['2', 'ポルトガル語の「カルタ」', '紙やトランプを意味する言葉！'],
      ['3', '中国の昔の遊び「かるだ」', 'そのまま日本語になった？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：ポルトガル語「carta」× 平安の「貝合わせ」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('戦国ポルトガル伝来', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      karutaCardSvg(0, 22, t, 0.96),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('日本の「貝合わせ」と合体！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '和と洋のミラクル合体！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 18, '平安の「和歌を合わせる貝」＋', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, 'ポルトガルのカード文化が合体！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '百人一首やいろはかるたが誕生', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：最初の1〜3音で0.1秒反応！「決まり字」の脳科学', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#fff8f4', stroke: C.redUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '競技かるた＝「畳の上の格闘技」を支える超人脳システム！', { size: 28, w: 900, fill: C.redUi }) +
      g(card(310, 210, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '① 15分で全部暗記', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '50枚の札の場所を', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 56, '空間マップとして記憶！', { size: 22, w: 800, fill: C.ink }), { x: -375, y: 20 }) +
      g(arrowH(56, C.ochre), { x: -188, y: 20 }) +
      g(card(310, 210, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '② 決まり字を聞く', { size: 25, w: 900, fill: C.ochre }) +
        ctext(0, 16, '「む」「す」「め」など', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 56, '最初の1音で札が確定！', { size: 22, w: 900, fill: C.redUi }), { x: 0, y: 20 }) +
      g(arrowH(56, C.redUi), { x: 188, y: 20 }) +
      g(card(310, 210, { fill: '#fff3ef', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '③ 0.1秒でパシッ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 16, '音と空間記憶が直結し', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 56, '瞬時に手が飛び出す！', { size: 22, w: 900, fill: C.accent }), { x: 375, y: 20 }) +
      ctext(0, 174, '記憶力・集中力・反射神経をいっぺんに鍛える最高の頭脳スポーツ！', { size: 23, w: 800, fill: C.ink }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('K', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：江戸と京都でちがう「いろはかるた」！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('江戸いろはかるた「い」', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, '犬も歩けば棒に当たる', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, 26, 'ユーモアたっぷりで軽快な', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 68, '江戸の町人のことわざが中心！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, '今も全国で一番おなじみの版', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('上方（京都）かるた「い」', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -45, '一寸先は闇（やみ）', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 26, '京都・大阪で生まれた元祖版は', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 68, '人生の教訓がつまった名言ぞろい！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '地域ごとの言葉の個性が楽しいね', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
      ctext(0, -34, '② ポルトガル語で紙やトランプを意味する「カルタ（carta）」！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'ポルトガルのカード文化×日本の貝合わせ＝世界でも唯一の言葉あそび！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '家族とかるたで遊び、最初の1音で反応する「決まり字」に挑戦しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '耳をすませてパッと手が出た瞬間のスッキリ感は、やみつきになるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かるたのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
