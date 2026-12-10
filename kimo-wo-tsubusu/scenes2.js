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

const DEEP_TOPIC = 'きもをつぶす';

function liverFactorySvg(x, y, t, sc = 1) {
  const g1 = (t * 60) % 360;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-110 -15 C-110 -78 20 -95 96 -52 C125 -34 115 24 62 34 C12 44 -20 75 -76 62 C-108 54 -110 22 -110 -15 Z" fill="#c85a48" stroke="${C.ink}" stroke-width="5"/>
    <g transform="translate(-32 -10) rotate(${g1.toFixed(1)})">
      <circle cx="0" cy="0" r="24" fill="#fff3e0" stroke="${C.ochre}" stroke-width="5" stroke-dasharray="10 6"/>
      <circle cx="0" cy="0" r="8" fill="${C.ochre}"/>
    </g>
    <g transform="translate(36 -22) rotate(${(-g1 * 1.2).toFixed(1)})">
      <circle cx="0" cy="0" r="18" fill="#e6f5ee" stroke="${C.accent}" stroke-width="4.5" stroke-dasharray="8 5"/>
      <circle cx="0" cy="0" r="6" fill="${C.accent}"/>
    </g>
    <text x="0" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">500種以上の働きをする化学工場！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += liverFactorySvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '「肝」ってどこ？', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '勇気が宿る場所！？', { size: 33, w: 900, fill: C.redUi }) +
        ctext(0, 56, '昔の人の知恵＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '500種の仕事をする肝臓！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '昔の日本の人たちは、おなかの奥の「肝」に何が宿ると考えた？', [
      ['1', 'ごはんをためる大きな倉庫', 'おいしい食べ物を入れる場所？'],
      ['2', '勇気や度胸など強い心', '心のど真ん中の大切な場所！'],
      ['3', '楽しい夢を作る工場', '夜に夢をうみだすところ？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：昔の人が「勇気と度胸」を信じた肝（きも）！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('昔の人の考え', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '肝臓・胆のう ＝ 「肝」', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 18, 'おなかの奥のいちばん大事な場所', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, 'ここに「勇気・度胸」が宿る！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 130, '心の強さのシンボルだったんだ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('ことわざ「肝を潰す」', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, 'その肝がつぶれるほど…', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 18, 'ドッキーン！と大ショック！', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 66, 'びっくり仰天する大迫力の表現', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '平安・江戸時代から続く言い回し', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('ヒミツ2：500種類以上の仕事をする「体の化学工場」！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4fbf7', stroke: C.accent, sw: 4, rx: 32 }) +
      ctext(0, -162, '現代の医学でもスゴい！肝臓の3大スーパーパワー', { size: 28, w: 900, fill: C.accent }) +
      g(card(330, 225, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '① エネルギー貯蔵', { size: 25, w: 900, fill: C.ochre }) +
        ctext(0, 16, '栄養をためて必要なとき', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 56, '全身にエネルギーを送る！', { size: 21, w: 800, fill: C.ink }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '② 解毒（げどく）', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '体に入った悪い物質を', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 56, '無害に変えて守ってくれる', { size: 21, w: 800, fill: C.ink }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '③ すごい再生力！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 16, '一部が傷ついても自分で', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 56, '元に戻るタフな臓器！', { size: 21, w: 800, fill: C.ink }), { x: 370, y: 24 }),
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
    o += g(badge('はかせの まめちしき：「肝」がつく すごい仲間たち！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -155, '大事なことも、度胸も、全部「肝（きも）」で表すよ！', { size: 28, w: 900, fill: C.blueUi }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '肝心（かんじん）', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '肝と心＝いちばん大事！', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 68, '「ここが肝心かなめ」', { size: 20, w: 700, fill: C.muted }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '肝が据わる', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 18, 'ピンチでも堂々と落ち着く', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 68, '頼もしい度胸の表現！', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '肝を冷やす', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 18, 'ヒヤッと危ない思いをする', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 68, '冷や汗が出るドキドキ', { size: 20, w: 700, fill: C.muted }), { x: 370, y: 24 }),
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
      ctext(0, -34, '② 勇気や度胸など、強い心が宿る大切な場所！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, '昔の人の直感と500種の働きをする肝臓の科学がピッタリ一致！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '大事なポイントを見つけたら「ここが肝心！」と印をつけよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '一番大切なコツをギュッとつかむ習慣で、なんでもぐんぐん上達するよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('きもをつぶす', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
