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

const DEEP_TOPIC = 'くちがすべる';

function polarBearMindSvg(x, y, t, sc = 1) {
  const pulse = 1 + 0.06 * Math.sin(t * 3.2);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="-14" rx="108" ry="74" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5" stroke-dasharray="10 6"/>
    <g transform="scale(${pulse.toFixed(2)})">
      <circle cx="-38" cy="-48" r="18" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="38" cy="-48" r="18" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="0" cy="-14" r="52" fill="#fff" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="-18" cy="-22" r="5" fill="${C.ink}"/><circle cx="18" cy="-22" r="5" fill="${C.ink}"/>
      <ellipse cx="0" cy="-4" rx="16" ry="11" fill="#e6eef5" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="0" cy="-8" r="5" fill="${C.ink}"/>
    </g>
    <line x1="-88" y1="-68" x2="88" y2="42" stroke="${C.redUi}" stroke-width="7" opacity="0.75"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">「考えるな」ほど浮かぶシロクマ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += polarBearMindSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '言っちゃダメほど', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'ポロッと出る謎！', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '心理学「シロクマ効果」＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '秘密を守る脳のそらしワザ！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「絶対考えるな」と思うほど頭から離れない心理現象は？', [
      ['1', 'シロクマ効果', '考えるなと言われるほど浮かぶ！'],
      ['2', 'ペンギン効果', 'みんなで飛びこむ現象？'],
      ['3', 'カメレオン効果', '周りに色を合わせる現象？'],
    ]);
  }
});

// 3. ヒミツ1：江戸からの慣用句（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：氷の上でツルッと滑るように本音がポロリ！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('うっかり秘密が…', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「あ、言っちゃった！」', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 16, '氷の上で足がツルッと滑るように', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'ブレーキが外れて秘密がポロリ！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 120, '江戸時代から使われるリアルな表現', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('なぜ秘密ほど言いたくなる？', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '「絶対ダメ！」と強く思うほど', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 8, 'なぜか頭から離れない！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 74, '実は心理学で証明された', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, '脳の監視システムの不思議なクセだよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：シロクマ効果（psychology）
SCENES.push({
  id: 'psychology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：心理学の大発見「シロクマ効果」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('ハーバード大学の有名な実験', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      polarBearMindSvg(0, 35, t, 0.88),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('脳の中で起きる皮肉なループ', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 「秘密を言うな！」と脳に命令', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 脳が「今言ってないか？」と毎回チェック', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 48, '③ チェックのたびに秘密を思い出して増幅！', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 114, '疲れた瞬間にブレーキが外れ口が滑るんだ！', { size: 23, w: 800, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：秘密を守る「脳のそらしワザ」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '「言わないぞ！」と力むより「別の楽しい話題」で頭を満たす！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '実験でも「シロクマのかわりに赤い車を想像して」と言うと大成功！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '脳の監視センサーを別方向へそらすだけで、不思議と口が滑らないよ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '口が滑るのは心の弱さじゃなく、脳の監視システムが頑張りすぎた結果だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① シロクマ効果（皮肉過程理論）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '「考えるな」ほど浮かぶ脳の監視ループ＋別話題でそらす心理テク！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '「赤いリンゴを絶対想像しないで」と家族に試してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '頭にパッと浮かんでしまうシロクマ効果のふしぎを体験してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('くちがすべる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
