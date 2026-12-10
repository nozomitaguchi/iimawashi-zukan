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

const DEEP_TOPIC = 'てがはなせない';

function taskSwitchSvg(x, y, t, sc = 1) {
  const sw = Math.sin(t * 4) > 0;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-155" y="-110" width="310" height="220" rx="24" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
    <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">脳の切り替え実験！</text>
    <rect x="-130" y="-42" width="110" height="82" rx="16" fill="${sw ? '#ffe8e0' : '#f4f4f4'}" stroke="${sw ? C.redUi : '#ccc'}" stroke-width="4"/>
    <text x="-75" y="6" text-anchor="middle" font-size="24" font-weight="900" fill="${sw ? C.redUi : C.muted}">仕事A</text>
    <rect x="20" y="-42" width="110" height="82" rx="16" fill="${!sw ? '#e6f3ff' : '#f4f4f4'}" stroke="${!sw ? C.blueUi : '#ccc'}" stroke-width="4"/>
    <text x="75" y="6" text-anchor="middle" font-size="24" font-weight="900" fill="${!sw ? C.blueUi : C.muted}">仕事B</text>
    <text x="0" y="6" text-anchor="middle" font-size="28" font-weight="900" fill="${C.ochre}">⇄</text>
    <text x="0" y="84" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ink}">行ったり来たりで脳がヘトヘト！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += taskSwitchSvg(710, 465, t, 1.2);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '2つ同時はムリ！？', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '脳の集中パワー', { size: 34, w: 900, fill: C.redUi }) +
        ctext(0, 56, '「手が離せない」語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '1つずつが速い脳科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '2つのことを同時にやろうとすると、脳の中で何が起きている？', [
      ['1', '右脳と左脳が別々に同時処理', '2倍のスピードで終わる？'],
      ['2', '超高速で切り替えミスが増える', '切り替えるたびエネルギー消費！'],
      ['3', '指が20本に増えた気分になる', '手が増えたように動く？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：安全と大事なしごとを守る「手が離せない」！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('途中でやめられない瞬間', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -56, '・料理で火を使っている！', { size: 27, w: 900, fill: C.redUi }) +
      ctext(0, 8, '・赤ちゃんを抱っこしている！', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, 72, '・細かい工作を接着中！', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 134, '離すと危ない・失敗する場面', { size: 22, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('大切な「ちょっと待って」', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '「今はこれに集中！」の合図', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 22, '安全とクオリティを守るため', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 66, 'きちんと区切りをつける言葉！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '終わったらゆっくり話を聞こうね', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：脳科学「スイッチング・コスト」の正体！', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('ながら作業（マルチタスク）', { fill: C.redUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, 'A → B → A → B と高速切替', { size: 27, w: 900, fill: C.redUi }) +
      ctext(0, 18, '毎回「どこまでやったっけ？」', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, 'と切り替えロスが発生！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '時間も増えてミスもしやすい', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('1つずつ集中（シングルタスク）', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, 'Aを完了！ → つぎにB！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 18, '切り替えロスがゼロだから', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'ずっと速くてミスも激減！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '脳がいちばん得意な進め方だよ', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：「手」がつく協力のことわざ！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('猫の手も借りたい', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, 'だれでもいいから手伝って！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 24, 'ふだん役に立たない猫の手まで', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 68, '借りたいほど超忙しいようす！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, 'ユニークな江戸からのたとえ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('手を貸す・手を組む', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -45, '手は脳と直結するすごい道具！', { size: 27, w: 900, fill: C.blueUi }) +
        ctext(0, 24, '助け合うときも協力するときも', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 68, '日本語では「手」が大活躍！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '困ったときは「手を貸して！」', { size: 21, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 脳が超高速で切り替えをくり返し、かえってミスが増える！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '切り替えロスを減らすには、1つずつ集中するシングルタスクが最強！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '宿題やお手伝いは、1つ終わらせてから次へ進んでみよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '「今はこれだけ！」と集中すると、びっくりするほどスッキリ終わるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('てがはなせない', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
