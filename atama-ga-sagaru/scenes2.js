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

const DEEP_TOPIC = 'あたまがさがる';

function bowAngleSvg(x, y, deg, label, sub, col) {
  return `<g transform="translate(${x} ${y})">
    <rect x="-155" y="-130" width="310" height="260" rx="22" fill="#fff" stroke="${col}" stroke-width="4"/>
    <text x="0" y="-88" text-anchor="middle" font-size="25" font-weight="900" fill="${col}">${label}</text>
    <g transform="translate(-10 42)">
      <line x1="0" y1="0" x2="0" y2="54" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <line x1="0" y1="-90" x2="0" y2="0" stroke="#ddd" stroke-width="4" stroke-dasharray="6 6"/>
      <g transform="rotate(${deg})">
        <line x1="0" y1="0" x2="0" y2="-62" stroke="${col}" stroke-width="10" stroke-linecap="round"/>
        <circle cx="0" cy="-84" r="21" fill="${col}"/>
      </g>
      <text x="58" y="-36" font-size="30" font-weight="900" fill="${col}">${deg}°</text>
    </g>
    <text x="0" y="106" text-anchor="middle" font-size="20" font-weight="800" fill="${C.muted}">${sub}</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    const deg = 15 + 25 * (0.5 + 0.5 * Math.sin(t * 2));
    o += bowAngleSvg(710, 465, Math.round(deg), '自然とお辞儀！', '頭を下げてリスペクト', C.accent);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, 'なぜすごい人を見ると', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, '頭が下がるの？', { size: 36, w: 900, fill: C.ochre }) +
        ctext(0, 56, '大昔からの信頼の合図と', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'お辞儀の角度のヒミツ！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'お辞儀で頭を下げる動作に込められた大昔からのメッセージは？', [
      ['1', '相手のくつをチェック中', 'ピカピカかどうか見てる？'],
      ['2', '急所の首を見せて信頼を示す', '「敵じゃない・尊敬してるよ！」'],
      ['3', '頭が重たくて支えられない', 'つかれてガクッと下がった？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：急所の首を見せる「敵意なし＆尊敬」の科学！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('動物行動学のサイン', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -56, '急所の「首の後ろ」を', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, -4, '相手に見せるポーズ！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 68, '戦う気ゼロ＝あなたを信頼！', { size: 24, w: 800, fill: C.accent }) +
      ctext(0, 128, '犬やオオカミも信頼相手に頭を低く', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('ことわざ「頭が下がる」', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '立派な行いに心から感心！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 22, '思わず自然と頭が下がる', { size: 26, w: 800, fill: C.ink }) +
        ctext(0, 68, '最大のリスペクト表現に！', { size: 26, w: 800, fill: C.ink }) +
        ctext(0, 132, '世界中で通じる「敬意のボディ言語」', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（culture）
SCENES.push({
  id: 'culture',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：気持ちの深さが表れる「お辞儀の3つの角度」！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1180, 445, { fill: '#fffcf4', stroke: C.accent, sw: 4, rx: 32 }) +
      ctext(0, -172, '日本の礼法：心の深さで角度が変わるよ！', { size: 28, w: 900, fill: C.accent }) +
      bowAngleSvg(-365, 22, 15, '会釈（えしゃく）', 'すれ違いの軽い挨拶', C.blueUi) +
      bowAngleSvg(0, 22, 30, '敬礼（けいれい）', 'ていねいな挨拶・感謝', C.accent) +
      bowAngleSvg(365, 22, 45, '最敬礼', '深い感謝・心からの敬意', C.redUi),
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
    o += g(badge('はかせの まめちしき：同じ意味の「脱帽」＆英語の「Hats off」！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('日本語：脱帽する', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -48, '帽子をとって敬意を示す！', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, 24, '「かなわない・すごい！」と', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 68, '相手をたたえる同じ仲間の言葉', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 132, '頭を守る帽子をとる＝最大の信頼', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('英語：Hats off to you!', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -48, 'あなたに脱帽です！', { size: 32, w: 900, fill: C.redUi }) +
        ctext(0, 22, '中世の騎士がカブトを脱いで', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '相手を敬ったのがはじまり！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '日本も西洋も頭・帽子でリスペクト', { size: 21, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 急所の首を見せて「敵じゃない・尊敬してるよ！」と伝える', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '世界共通の信頼ポーズ＋日本のお辞儀の角度15°・30°・45°！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'ありがとうを伝えるとき、ていねいに30度お辞儀してみよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '言葉だけじゃなく体のリスペクトもそえると、相手の笑顔が輝くよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('あたまがさがる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
