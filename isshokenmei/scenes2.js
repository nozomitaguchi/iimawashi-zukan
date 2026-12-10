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

const DEEP_TOPIC = 'いっしょうけんめい';

function kanjiShiftSvg(x, y, t, sc = 1) {
  const glow = 0.65 + 0.35 * Math.sin(t * 2.8);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-152" y="-66" width="132" height="114" rx="20" fill="#fff3e0" stroke="${C.ochre}" stroke-width="4.5"/>
    <text x="-86" y="-26" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ochre}">鎌倉時代</text>
    <text x="-86" y="20" text-anchor="middle" font-size="38" font-weight="900" fill="${C.ink}">一<tspan fill="${C.redUi}">所</tspan></text>
    <path d="M-12 -10 L22 -10" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
    <polygon points="16,-20 34,-10 16,0" fill="${C.accent}"/>
    <rect x="40" y="-66" width="132" height="114" rx="20" fill="#e8f7ef" stroke="${C.accent}" stroke-width="4.5"/>
    <text x="106" y="-26" text-anchor="middle" font-size="18" font-weight="900" fill="${C.accent}">江戸〜現代</text>
    <text x="106" y="20" text-anchor="middle" font-size="38" font-weight="900" fill="${C.ink}" opacity="${glow.toFixed(2)}">一<tspan fill="${C.accent}">生</tspan></text>
    <text x="10" y="92" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">「1つの土地」から「一生」へ進化！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += kanjiShiftSvg(700, 470, t, 0.96);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '800年前は「一生」じゃなく', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '「一所懸命」だった！？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '鎌倉武士の領地と御恩と奉公＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '言葉が進化した歴史ミステリー！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'もとの漢字「一所懸命」の「一所」とは、何のこと？', [
      ['1', '武士が守った1つの土地', '暮らしを支える大切な領地！'],
      ['2', '毎日お祈りする1つの神社', 'お参りの場所のこと？'],
      ['3', '家族みんなで囲む1つの食卓', 'ごはんを食べる場所？'],
    ]);
  }
});

// 3. ヒミツ1：一所懸命の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：武士の命そのもの「1つの領地（一所）」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('鎌倉武士の宝物', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '先祖伝来の「一所（領地）」', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, '田んぼや畑から収穫するお米が', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '家族と家来を食べさせる命綱！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 120, '土地を奪われたら暮らしが終わる時代', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('文字どおり命を懸ける！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '「一所」＋「懸命」', { size: 36, w: 900, fill: C.redUi }) +
        ctext(0, 16, 'たった1つの土地に命を懸けて', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '全力で守り抜く覚悟の言葉！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 120, 'もともとは「いっしょけんめい」だったよ', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：御恩と奉公→一生懸命へ（history）
SCENES.push({
  id: 'history',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：「御恩と奉公」から江戸の漢字進化！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('鎌倉：御恩と奉公', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '将軍が「一所」を守る（御恩）', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '武士は戦場で命がけで戦う（奉公）', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 62, '土地＝人生そのものだったため', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 114, '「一所懸命」という言葉が大定着！', { size: 25, w: 900, fill: C.redUi }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('江戸〜現代：「一生懸命」の誕生！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '平和な江戸時代に戦がなくなる！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 6, '土地を守るより「一生をかけて頑張る」', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 62, 'イメージがピンと来るようになり', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 114, '「一生懸命」という漢字も広まったよ！', { size: 25, w: 900, fill: C.redUi }),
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
    o += g(badge('はかせの まめちしき：辞書には両方載っている！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '今の国語辞典には「一所懸命」も「一生懸命」も両方ちゃんと載ってるよ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, 'しかも「懸命」の「懸」は、命をそこにぶら下げるほど強く結ぶ意味！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 22, '時代に合わせて言葉が変化しながら、熱い気持ちはずっと残ったんだね！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 106, '800年前の武士の覚悟が、今の私たちの応援の言葉に生きているよ！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 武士が命をかけて守った、たった1つの土地！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '鎌倉時代の「一所懸命」が江戸時代に「一生懸命」へ進化した歴史！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '国語辞典で「一所懸命」と「一生懸命」を引き比べてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '1つのことに集中する「一所」の気持ちも、家族と話してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('いっしょうけんめい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
