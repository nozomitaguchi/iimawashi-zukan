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

const DEEP_TOPIC = 'けしごむのゆらい';

function eraserChemSvg(x, y, t, sc = 1) {
  const rub = Math.sin(t * 4.5) * 18;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-125" y="34" width="250" height="22" rx="8" fill="#f7efe1" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-70" cy="30" r="5" fill="#444"/><circle cx="-48" cy="30" r="5" fill="#444"/>
    <circle cx="-26" cy="30" r="5" fill="#444"/><circle cx="38" cy="30" r="5" fill="#444"/>
    <g transform="translate(${rub.toFixed(1)} -18) rotate(-14)">
      <rect x="-56" y="-26" width="112" height="52" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="4.5"/>
      <rect x="-24" y="-26" width="80" height="52" rx="6" fill="${C.blueUi}" stroke="${C.ink}" stroke-width="4"/>
      <rect x="-24" y="-6" width="80" height="14" fill="#fff"/>
      <text x="16" y="6" text-anchor="middle" font-size="14" font-weight="900" fill="${C.ink}">MONO型</text>
    </g>
    <circle cx="-92" cy="18" r="7" fill="#bbb" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="-78" cy="22" r="5" fill="#999"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">消しカスが黒鉛をぎゅっと包みこむ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += eraserChemSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '昔はパンで消してた！？', { size: 27, w: 900, fill: C.ochre }) +
        ctext(0, -10, '今はゴムじゃない！？', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '黒鉛を包むプラスチック化学＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '紙ケースを外さない理由！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '消しゴムが発明される前、鉛筆の字を消していた食べ物は？', [
      ['1', 'ゆでたジャガイモ', 'でんぷんで落とす？'],
      ['2', 'やわらかいパンの中身', '丸めてこすり落とした！'],
      ['3', 'カチカチのチーズ', '油分でこすり取る？'],
    ]);
  }
});

// 3. ヒミツ1：1770年とパンくず時代（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：パンくず時代から1770年の大発見！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('1770年より前のヨーロッパ', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「パンの中身」で消していた！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, 'やわらかい白いパンを指で丸め', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '鉛筆の粉をくっつけて落としたよ！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, 'でもすぐ腐ったりカビる弱点が…', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('1770年イギリスで大発見！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '天然ゴムでスッと消えた！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '科学者プリーストリーが発表し大ヒット！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, 'こする（rub）からゴムを「ラバー」と', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 118, '呼ぶ英語の語源にもなったんだよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：プラスチック消しゴムの化学（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：実はプラスチック！黒鉛を包む分子の力！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('正体は軟質塩化ビニル！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      eraserChemSvg(0, 35, t, 0.9),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('字がキレイに消える3ステップ', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① プラスチック＋やわらかくする油（可塑剤）', { size: 23, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 紙の繊維より消しゴムに黒鉛が強く吸着！', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 48, '③ 表面が削れて黒鉛を包みこみコロコロ落下！', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 114, '日本で1950年代に大改良され世界一に！', { size: 23, w: 800, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：紙ケースを外さない化学の理由！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '消しゴムの紙カバー（スリーブ）は飾りじゃなく大切なバリア！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '消しゴムの「可塑剤（油）」がプラスチック定規や筆箱へうつると…', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '定規の表面が溶けてベタッとくっついちゃう（移行現象）のを防ぐんだ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, 'パンから始まった消しゴムには、身の回りのすごい素材化学が満載だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② やわらかいパンの中身を丸めたもの！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '1770年の天然ゴム発見＋現代のプラスチック消しゴム＆紙ケース化学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '消しカスをよく見て、黒鉛の粉を包みこんでいるか観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '定規にくっつかないよう、紙ケースをつけたまま使うのも心がけてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('けしごむのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
