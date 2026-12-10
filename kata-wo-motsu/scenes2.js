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

const DEEP_TOPIC = 'かたをもつ';

function carryPoleSvg(x, y, t, sc = 1) {
  const bob = Math.sin(t * 3.5) * 4;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${sc})">
    <line x1="-155" y1="-22" x2="155" y2="-22" stroke="#8b5a2b" stroke-width="14" stroke-linecap="round"/>
    <line x1="0" y1="-22" x2="0" y2="8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="-54" y="8" width="108" height="72" rx="14" fill="${C.ochre}" stroke="${C.ink}" stroke-width="4.5"/>
    <text x="0" y="52" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">40kg</text>
    <g transform="translate(-115 -42)">
      <circle cx="0" cy="-22" r="20" fill="#ffd9bc" stroke="${C.ink}" stroke-width="4"/>
      <rect x="-18" y="0" width="36" height="58" rx="12" fill="${C.accent}" stroke="${C.ink}" stroke-width="4"/>
      <text x="0" y="84" text-anchor="middle" font-size="21" font-weight="900" fill="${C.accent}">20kg</text>
    </g>
    <g transform="translate(115 -42)">
      <circle cx="0" cy="-22" r="20" fill="#ffd9bc" stroke="${C.ink}" stroke-width="4"/>
      <rect x="-18" y="0" width="36" height="58" rx="12" fill="${C.blueUi}" stroke="${C.ink}" stroke-width="4"/>
      <text x="0" y="84" text-anchor="middle" font-size="21" font-weight="900" fill="${C.blueUi}">20kg</text>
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
    o += carryPoleSvg(710, 475, t, 1.25);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '味方するとき', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜ「肩を持つ」？', { size: 34, w: 900, fill: C.ochre }) +
        ctext(0, 56, '江戸のかご担ぎ語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '重さが半分になる物理！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '江戸時代、大荷物を運ぶとき「肩を持つ」とはどんな助け方？', [
      ['1', '疲れた肩をトントンもむ', 'マッサージで応援する？'],
      ['2', '重い棒を一緒に担いで支える', '重さを分け合って運ぶ！'],
      ['3', '肩をつかんで一列で歩く', '迷子防止の行列ワザ？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：江戸のかご担ぎ＆棒運びのチームワーク！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('江戸の力仕事', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      carryPoleSvg(0, 26, t, 1.15),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('味方する「肩を持つ」へ！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '1人じゃ無理な大荷物も…', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 14, '相棒が肩で支えてくれれば', { size: 25, w: 800, fill: C.accent }) +
        ctext(0, 58, 'スイスイ前へ進める！', { size: 25, w: 800, fill: C.accent }) +
        ctext(0, 128, '「味方になって支える」言葉に！', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：重さが半分になる「力の分散」の物理＆心の共感！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('物理の法則：力の分散', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -54, '40kg ÷ 2人 ＝ 1人20kg！', { size: 32, w: 900, fill: C.blueUi }) +
      ctext(0, 18, '棒の両端で支え合うと', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '負担がキッチリ半分になる！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 130, '橋や建物も同じ力の分散を使うよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fff8ec', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('心の重荷も半分に！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -54, '「ぼくが味方だよ！」', { size: 32, w: 900, fill: C.redUi }) +
        ctext(0, 18, '1人で悩むと重たい不安も', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '誰かが寄り添うとグッと軽く！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '共感は心の「肩を持つ」魔法', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：「肩入れ」と「どちらの肩も持たない」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('肩入れする（応援！）', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, '棒の下に肩を入れる！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, 24, '困っている仲間や推しを', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 68, '全力で応援するやさしい言葉', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 132, '「肩を持つ」と同じ語源だよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('どちらの肩も持たない', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -45, 'ルールを守る公平さ！', { size: 30, w: 900, fill: C.ochre }) +
        ctext(0, 24, '試合の審判や話し合いでは', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 68, 'えこひいきせず両方よく聞く！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 132, '優しさと公平さの使い分けが大事', { size: 21, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 重い棒を一緒に担いで、重さを分け合って支える！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '荷物も悩みも、2人で分け合えば負担は半分になる素敵なことわざ！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '重い荷物や困りごとを持つ人に「半分持つよ！」と声をかけよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '重さが半分になる瞬間、きっとステキな笑顔が生まれるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かたをもつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
