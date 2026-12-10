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

const DEEP_TOPIC = 'あさがおのゆらい';

function morningGlorySvg(x, y, t, sc = 1) {
  const bloom = 0.88 + 0.12 * (0.5 + 0.5 * Math.sin(t * 2.2));
  return `<g transform="translate(${x} ${y}) scale(${(sc * bloom).toFixed(3)})">
    <circle cx="0" cy="0" r="82" fill="#5e7ce2" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 -72 L12 -14 L70 -20 L18 10 L44 64 L0 24 L-44 64 L-18 10 L-70 -20 L-12 -14 Z" fill="#fff"/>
    <circle cx="0" cy="0" r="14" fill="#ffe066"/>
    <text x="0" y="112" text-anchor="middle" font-size="21" font-weight="900" fill="${C.blueUi}">暗くなって約10時間でパッと開花！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#f6f8ff', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += morningGlorySvg(710, 465, t, 1.08);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '朝の光じゃない！？', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '夜を測る体内時計！', { size: 31, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '奈良の薬草の語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '昼顔・夕顔・夜顔も！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '朝顔が「もうすぐ朝だ！咲こう！」と決めるタイマーは？', [
      ['1', '朝のまぶしい光が当たった瞬間', '朝日を浴びて目が覚める？'],
      ['2', '暗くなって約10時間の体内時計', '夜の長さで開花をセット！'],
      ['3', '小鳥の鳴き声の振動', 'チュンチュンで起きる？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：もとは奈良の「薬草」＆江戸の朝顔大ブーム！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('奈良時代：中国から伝来', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '最初は「薬草」だった！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 18, '種がおなかの薬として大切にされ', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '朝に咲く美しさから「朝顔」に！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '※種には強い成分があり食べちゃNG', { size: 21, w: 700, fill: C.redUi }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.blueUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('江戸時代：変わり朝顔ブーム', { fill: C.blueUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '何百種類もの珍しい花！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '江戸の園芸名人たちが品種改良し', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 62, '夏の風物詩として全国へ定着！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '小学生の自由研究の定番になったよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：「暗くなってから約10時間」の体内時計科学！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '朝顔の開花タイマー＝「暗さ」がスタートボタン！', { size: 28, w: 900, fill: C.blueUi }) +
      g(card(310, 210, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '① 夕方（暗くなる）', { size: 25, w: 900, fill: C.ochre }) +
        ctext(0, 16, '葉っぱのセンサーが', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 56, '暗さを感知しタイマーON', { size: 22, w: 800, fill: C.ink }), { x: -375, y: 20 }) +
      g(arrowH(56, C.blueUi), { x: -188, y: 20 }) +
      g(card(310, 210, { fill: '#eef3ff', stroke: C.blueUi, sw: 4, rx: 20 }) +
        ctext(0, -45, '② 約10時間カウント', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '夜の間じゅう', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 56, '花びらを開く準備！', { size: 22, w: 900, fill: C.blueUi }), { x: 0, y: 20 }) +
      g(arrowH(56, C.redUi), { x: 188, y: 20 }) +
      g(card(310, 210, { fill: '#fff3ef', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, '③ 朝にパッと開花！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 16, '夜の街灯が明るすぎると', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 56, 'タイマーがずれるよ！', { size: 21, w: 900, fill: C.redUi }), { x: 375, y: 20 }) +
      ctext(0, 174, '※だから朝顔は暗い夜がちゃんとある場所ほど元気に咲くんだ！', { size: 23, w: 800, fill: C.ink }),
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
    o += g(badge('はかせの まめちしき：1日をリレーする「〇〇顔」の仲間！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -155, '朝・昼・夕方・夜、それぞれ出番がちがう楽しい仲間たち！', { size: 28, w: 900, fill: C.accent }) +
      g(card(330, 225, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '昼顔（ひるがお）', { size: 26, w: 900, fill: C.ochre }) +
        ctext(0, 18, '太陽たっぷりの昼に', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, 'ピンクの花を咲かせる！', { size: 20, w: 700, fill: C.muted }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '夕顔（ゆうがお）', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 18, '夕方に白い花が開く！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '実はかんぴょうのウリ科', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '夜顔（よるがお）', { size: 26, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '夜に甘く香る白い花！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '夜行性の蛾が受粉係', { size: 20, w: 700, fill: C.muted }), { x: 370, y: 24 }),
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
      ctext(0, -34, '② 暗くなってから約10時間たつ「夜の長さ」の体内時計！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '暗さをスイッチにする植物の時計＋昼顔・夕顔・夜顔の楽しい仲間！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '朝顔を育てたら、何時に開いて何時にしぼむか時計で記録しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '夜の暗さが朝顔のスイッチになっていることを、ぜひ毎日観察してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('あさがおのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
