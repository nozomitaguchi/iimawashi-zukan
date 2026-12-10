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

const DEEP_TOPIC = 'あまがえるのゆらい';

function amagaeruSvg(x, y, t, sc = 1) {
  const hop = Math.abs(Math.sin(t * 2.5)) * 10;
  return `<g transform="translate(${x} ${(y - hop).toFixed(1)}) scale(${sc})">
    <ellipse cx="0" cy="48" rx="118" ry="26" fill="#9cd68d" stroke="${C.accent}" stroke-width="4"/>
    <ellipse cx="0" cy="4" rx="74" ry="52" fill="#63b85b" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="0" cy="24" rx="48" ry="24" fill="#d9f2cc"/>
    <circle cx="-38" cy="-38" r="22" fill="#63b85b" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="-38" cy="-38" r="13" fill="#fff"/><circle cx="-38" cy="-38" r="7" fill="${C.ink}"/>
    <circle cx="38" cy="-38" r="22" fill="#63b85b" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="38" cy="-38" r="13" fill="#fff"/><circle cx="38" cy="-38" r="7" fill="${C.ink}"/>
    <path d="M-26 -2 Q0 12 26 -2" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-54" cy="46" r="10" fill="#63b85b" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="54" cy="46" r="10" fill="#63b85b" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="0" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="${C.blueUi}">湿度UPでゲコゲコ天気予報！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#f5fbf5', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += amagaeruSvg(710, 465, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '雨のまえに鳴きだす！', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, '天気予報センサー！？', { size: 31, w: 900, fill: C.accent }) +
        ctext(0, 56, '忍者変色＆ガラスに張り付く', { size: 22, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '吸盤の表面張力の科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'アマガエルが雨のまえに鳴くのは、空気の何を感じ取るから？', [
      ['1', '雲が暗くなったのを見る', '空を見上げてチェック中？'],
      ['2', '湿度UPと気圧低下を皮膚で', '皮膚呼吸だから超敏感！'],
      ['3', '遠くの雷の音を聞いている', '耳がすごくいいから？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：「雨蛙」の語源＆忍者みたいな変色ワザ！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('緑の葉の上 → 緑色！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '雨が近いと大合唱＝雨蛙！', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, 22, '草や葉の上にいるときは', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, 'あざやかな黄緑色にチェンジ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '目から入った色で変身するよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(86, C.ochre), { x: 960, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) });
      o += g(
        card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('木の幹の上 → 茶色！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '色素細胞を動かして変身！', { size: 27, w: 900, fill: C.ochre }) +
        ctext(0, 22, '茶色やグレーのまだら模様に', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '変わって鳥から身を隠すよ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, 'カメレオン顔負けの忍者ワザ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：皮膚の天気センサー＆吸盤の「表面張力」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('① 皮膚呼吸の湿度センサー', { fill: C.blueUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -48, '湿気UP＆気圧ダウンを感知！', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 22, '乾燥が苦手なアマガエルにとって', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 66, '雨の前は最高に元気な時間！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, 'だから一斉にゲコゲコ鳴くんだ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('② 吸盤の「表面張力」科学', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -48, 'ぬれたガラスがくっつく力！', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, 22, '指先の細かい溝から出る粘液で', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 66, '垂直な窓ガラスもスイスイ登る！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, 'ロボット開発でも研究される技術', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：触ったら必ず手洗い！皮膚の防御ワザ', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#fff8f4', stroke: C.redUi, sw: 4, rx: 30 }) +
      ctext(0, -135, 'かわいいアマガエルの皮膚には「身を守る弱い毒」がある！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, -52, '鳥やヘビに食べられないよう、ぬめりに苦くて刺激のある成分を出しているよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '触った手で目や口をこするとヒリヒリするから、必ず石けんで手を洗おう！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 106, '小さな体で生きぬくための、自然のすごい防御システムなんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 湿度のアップと気圧の低下を、皮膚で感じている！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '天気センサー×忍者変色×吸盤の表面張力＝自然のハイテク忍者！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'ゲコゲコ聞こえたら、空の雲や空気のしめり気を確かめてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '生きもののサインから天気の変化に気づくと、自然観察がもっと楽しいよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('あまがえるのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
