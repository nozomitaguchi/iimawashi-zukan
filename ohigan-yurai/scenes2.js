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

const DEEP_TOPIC = 'おひがんのゆらい';

function equinoxSunSvg(x, y, t, sc = 1) {
  const ang = Math.PI * (0.15 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.4)));
  const sx = -Math.cos(ang) * 110;
  const sy = 38 - Math.sin(ang) * 102;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-128 38 A118 110 0 0 1 128 38" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-dasharray="10 8"/>
    <line x1="-148" y1="38" x2="148" y2="38" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="26" fill="#ff9843" stroke="${C.redUi}" stroke-width="4"/>
    <text x="-125" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">真東</text>
    <text x="125" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">真西</text>
    <text x="0" y="74" text-anchor="middle" font-size="21" font-weight="900" fill="${C.accent}">昼12h ＝ 夜12h</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += equinoxSunSvg(710, 475, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '太陽が真西に沈む！', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, 'お彼岸の天文学', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 56, '「向こう岸」の語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'ぼたもちとおはぎの秘密！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, '春分と秋分の日に、地球と太陽の間で起きる特別な現象は？', [
      ['1', '真東→真西へ＆昼夜ほぼ同じ', '昼と夜が約12時間ずつ！'],
      ['2', '太陽と満月が1日中並ぶ', '空に2つずっと出ている？'],
      ['3', '地球の自転が一番速くなる', '1日が短く感じる？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：「向こう岸（彼岸）」と真西へ沈む夕日！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('此岸（しがん）vs 彼岸（ひがん）', { fill: C.ochre, color: '#fff', size: 21, pad: 15 }), { x: 0, y: -175 }) +
      ctext(0, -52, '此岸 ＝ わたしたちのこの世', { size: 26, w: 900, fill: C.ink }) +
      ctext(0, 18, '彼岸 ＝ 川の「向こう岸」！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 66, 'ご先祖さまのいる安らかな世界', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '仏教では「真西」にあると考えた', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('太陽が真西に沈む日！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, 'ご先祖さまに一番近い日！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '真西の夕日に向かって手を合わせ', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '感謝を伝えるお墓参りが誕生！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '平安時代から続く日本独自の文化', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（astronomy）
SCENES.push({
  id: 'astronomy',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：春は「ぼたもち」秋は「おはぎ」！季節の花の名前', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff5f7', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('春のお彼岸：ぼたもち', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '春の花「牡丹（ぼたん）」！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 22, '大ぶりで丸い形を牡丹の花に', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '見立てて「牡丹餅」と呼んだよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '小豆の赤は魔除けの縁起物！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('秋のお彼岸：おはぎ', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '秋の花「萩（はぎ）」！', { size: 28, w: 900, fill: C.ochre }) +
        ctext(0, 22, '小ぶりで細長い形を萩の花に', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '見立てて「お萩」と呼ぶんだよ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '同じお菓子を季節で呼び分ける粋！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：「暑さ寒さも彼岸まで」の7日間！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -135, '彼岸入り（3日前）→ 中日（春分・秋分）→ 彼岸明け（3日後）', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, -52, '春のお彼岸をすぎると冬の寒さがやわらぎ、秋のお彼岸で夏の暑さがおさまる！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, 'だから昔から「暑さ寒さも彼岸まで」という季節の目安になったんだよ！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 106, '太陽の運行とご先祖さまへの感謝がひとつになった日本の大切な節目だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 太陽が真東から昇って真西へ沈み、昼と夜がほぼ同じになる！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 38, '真西に沈む太陽の天文学＋季節の花で呼ぶ「ぼたもち＆おはぎ」！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '春分や秋分の夕方に、太陽が真西に沈む方角を確かめてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '真っ赤な夕焼けを見ながら、季節の変わり目と家族のつながりを感じよう！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('おひがんのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
