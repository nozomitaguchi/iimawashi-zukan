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

const DEEP_TOPIC = 'とけいのゆらい';

function clockSundialSvg(x, y, t, sc = 1) {
  const ang = (t * 48) % 360;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-10" r="82" fill="#fff" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="0" cy="-10" r="70" fill="none" stroke="${C.ochre}" stroke-width="2.5" stroke-dasharray="6 8"/>
    <text x="0" y="-58" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ink}">12</text>
    <text x="58" y="-4" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ink}">3</text>
    <text x="0" y="52" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ink}">6</text>
    <text x="-58" y="-4" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ink}">9</text>
    <line x1="0" y1="-10" x2="0" y2="-48" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" transform="rotate(${(ang * 0.25).toFixed(1)} 0 -10)"/>
    <line x1="0" y1="-10" x2="0" y2="-62" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round" transform="rotate(${ang.toFixed(1)} 0 -10)"/>
    <circle cx="0" cy="-10" r="7" fill="${C.ink}"/>
    <path d="M-46 -98 A92 92 0 0 1 56 -92" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="50,-102 68,-90 48,-82" fill="${C.blueUi}"/>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">北半球の日時計の影＝右回り！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += clockSundialSvg(705, 480, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '針がぜんぶ', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「右回り」の謎！', { size: 31, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '北半球の日時計「土圭」＆', { size: 23, w: 800, fill: C.ochre }) +
        ctext(0, 96, '水晶32768Hzクォーツの数学！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, '世界中の時計の針が「右回り」なのは、何の動きが元？', [
      ['1', '北極の風の回る向き', '地球の風向きから？'],
      ['2', '北半球の日時計の影', '太陽の影が右に回る！'],
      ['3', '職人が右利きばかり', '手作業のクセから？'],
    ]);
  }
});

// 3. ヒミツ1：土圭と北半球の日時計（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：語源は日時計「土圭（どけい）」と太陽の影！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('北半球の太陽と影の動き', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '太陽：東 → 南 → 西', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 16, 'すると棒の影は反対側で', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '西（左）→ 北（上）→ 東（右）へ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 120, 'これが「右回り」のルーツなんだ！', { size: 24, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('「土圭」から「時計」へ！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '昔の日時計「土圭（どけい）」', { size: 29, w: 900, fill: C.blueUi }) +
        ctext(0, 16, 'のちに機械式時計がヨーロッパから伝来！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '日時計の影と同じ右回りの針を持ち', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 118, '漢字も「時計」と書くようになったよ！', { size: 25, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：32768Hz水晶クォーツの数学（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：1秒に32,768回震える「水晶クォーツ」の数学！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('1969年日本のセイコーが世界初！', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '水晶＋電気 ＝ 超正確な振動！', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '音叉（おんさ）の形に削った水晶が', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '1秒にぴったり32,768回ブルブル震える！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 114, '人間の耳には聞こえない高い周波数だよ', { size: 22, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜ「32,768回」なの？', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '32,768 ＝ 2を15回かけた数！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 6, '電子回路で半分ずつ15回割り算すると', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, 'ちょうど「1秒に1回」のパルスが完成！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, 'これで秒針がカチッ、カチッと進むんだ！', { size: 24, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：南半球なら左回り＆江戸の和時計！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'もし時計が南半球で発明されていたら、太陽が北を通り「左回り」に！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, 'しかも江戸時代の日本の「和時計」は、季節ごとに昼夜の長さを変える超絶機構！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '世界でも日本だけの「不定時法」をからくり歯車で実現した国宝級技術だよ！', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 106, '時計の針の動きには、地球の自転と天文学と数学の知恵が詰まっているんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 北半球の「日時計」の影が動く向き（右回り）！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '日時計「土圭」の語源＋1秒32768回震える水晶クォーツ＆江戸の和時計！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '晴れた日に自分の影が朝と昼でどちらへ動くか観察してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '時計の針と同じ「右回り」に影が進んでいるのを確かめてみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('とけいのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
