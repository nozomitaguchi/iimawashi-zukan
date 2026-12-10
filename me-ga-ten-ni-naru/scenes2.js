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

const DEEP_TOPIC = 'めがてんになる';

function dotEyesSvg(x, y, t, sc = 1) {
  const blink = Math.sin(t * 2.2) > -0.7;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-10" r="82" fill="#ffe7c2" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="-30" cy="-18" r="${blink ? 7 : 2}" fill="${C.ink}"/>
    <circle cx="30" cy="-18" r="${blink ? 7 : 2}" fill="${C.ink}"/>
    <line x1="-22" y1="28" x2="22" y2="28" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M72 -58 Q88 -36 72 -20 Q56 -36 72 -58 Z" fill="${C.blueUi}" stroke="${C.ink}" stroke-width="3"/>
    <text x="0" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">思考停止の瞬間を「点目」で翻訳！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += dotEyesSvg(705, 470, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '江戸の言葉じゃない！？', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'マンガ発祥の慣用句！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '1980年代に辞書入りした歴史＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '予想外で固まる脳の心理学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「めがてんになる」は、じつは何の文化から生まれた言葉？', [
      ['1', '日本のマンガやアニメ', '驚いた顔の「点目」表現！'],
      ['2', '昔のそろばんの玉の形', '計算道具から生まれた？'],
      ['3', '夜空の星が点に見える姿', '星座の観察から来た？'],
    ]);
  }
});

// 3. ヒミツ1：マンガ発祥の辞書入り（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：日本のマンガの「点目」が国語辞典入り！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('1980年代のポップ文化', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '（・＿・）← 点目の発明！', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 16, '予想外の出来事にあっけにとられた', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'キャラの目をちょこんと「点」で描く！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '一目で伝わる最高のユーモア表現！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('ついに正式な日本語に！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '絵から「言葉」へ逆輸入！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 16, 'テレビや日常会話でどんどん広まり', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '現代の国語辞典にも堂々と収録！', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 120, '生きている言葉の進化そのものだね！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：脳のフリーズ心理学（psychology）
SCENES.push({
  id: 'psychology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：予想外で思考停止する「脳フリーズ」の科学！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('予想が外れた瞬間の脳', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '脳の情報処理が一瞬ストップ！', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '「えっ、どういうこと？」と計算中で', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '視線が1点に止まり表情筋がピタッ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 114, '心理学で「予期違反のフリーズ」と言うよ', { size: 22, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜ「点」だけで伝わるの？', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '人間の脳は「目」の情報を最優先！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 6, '感情のハイライトを全部消して', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, 'ただの「点」にする記号化デザインで', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 114, '思考停止のポカーンを一瞬で表現したよ！', { size: 24, w: 900, fill: C.redUi }),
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
    o += g(badge('はかせの まめちしき：世界に広がる日本のマンガ記号！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '日本のマンガが生んだ感情記号（漫符）は今や世界共通語！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '焦りの「汗マーク」・怒りの「青筋」・ショックの「縦線」も大人気！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '絵文字（Emoji）文化にもつながり、世界中の会話で使われているよ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '言葉は昔だけじゃなく、今の文化からもどんどん生まれて進化するんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 日本のマンガやアニメの顔の描き方（点目）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '1980年代マンガから辞書入り＋思考停止の脳フリーズ＆世界共通の漫符！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '紙に「びっくり」「にっこり」「目が点」の3つの顔を描いてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'たった2つの点と線の違いだけで気持ちが伝わる不思議を楽しんでね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('めがてんになる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
