// ------------------------------------------------------------
// 目に余る（「目に余る」は「見ていられないほどひどい・我慢できない」！「手に余る」とのスッキリ使い分けも解説！）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    const hMax = Math.max(...head.split('\n').map(x => x.length));
    const sMax = Math.max(...sub.split('\n').map(x => x.length));
    const hSz = Math.min(28, Math.max(19, Math.floor(470 / Math.max(hMax, 1))));
    const sSz = Math.min(22, Math.max(16, Math.floor(470 / Math.max(sMax, 1))));
    o += g(
      `<rect x="-257" y="-230" width="530" height="480" rx="30" fill="#dfd5c3" opacity="0.55"/>` +
      card(530, 480, { fill: '#fff', stroke: col, sw: 5, rx: 30 }) +
      `<rect x="-265" y="-240" width="530" height="22" rx="11" fill="${col}" opacity="0.22"/>` +
      `<circle cx="0" cy="-138" r="54" fill="${col}"/>` +
      ctext(0, -134, num, { size: 54, w: 900, fill: '#fff' }) +
      ctext(0, 4, head, { size: hSz, w: 900, fill: C.ink }) +
      `<line x1="-195" y1="76" x2="195" y2="76" stroke="#ede5d4" stroke-width="3"/>` +
      ctext(0, 136, sub, { size: sSz, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}

function heroSvg(x, y, t, s = 1) {
  const bob = Math.sin(t * 2.4) * 4;
  return `<g transform="translate(${x} ${y + bob}) scale(${s})">
    <ellipse cx="0" cy="0" rx="84" ry="50" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="0" cy="0" r="28" fill="#3b82f6" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="0" cy="0" r="13" fill="${C.ink}"/>
    <circle cx="-9" cy="-9" r="6" fill="#fff"/>
    <polygon points="74,-52 84,-24 112,-24 88,-6 96,22 74,6 52,22 60,-6 36,-24 64,-24" fill="#ffbe2e" stroke="${C.redUi}" stroke-width="3.5"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fdf0ec" stroke="${C.coral}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.coral}">1文字で変わる！「目に余る」vs「手に余る」！</text>
    <g transform="translate(-210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff" stroke="${C.coral}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.coral}">目に 余る</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.coral}">😣 見ていられない</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">マナー違反や態度がひどい</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.coral}">我慢の限界を超えて見過ごせない</text>
    </g>
    <g transform="translate(210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff8ea" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">手に 余る</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">💦 扱い切れない</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">自分の能力・力量を超える</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.ochre}">「手に負えない」とほぼ同じ</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("目に余る", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#fdf0ec", stroke: C.coral }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "「あの いたずらは もう 目に 余るよ！」", { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -2, "さっきの「手に 余る」と そっくりな「目に 余る（めにあまる）」！", { size: 22, w: 900, fill: C.redUi }) +
      text(0, 76, "「手」と「目」の 1文字で、意味は どう 変わるのかな？", { size: 25, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("K", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "慣用句「目に 余る（めにあまる）」の 本当の 意味は どれかな？", [
      ["1", "視力が 良すぎて 遠くまで\n見えすぎる こと", "視力の 話？"],
      ["2", "目の なかに ゴミが\n入って 涙が 出る こと", "ゴミの 話？"],
      ["3", "見て いられないほど 態度や\n行動が ひどい・我慢できない こと", "「目で 見て 我慢できる 限界を\n超えている」という 意味なんだよ！"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：「目に余る」＝ 見て我慢できる限界を 超えるほどひどい！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("「余る」は「枠や 限界を 超えて あふれ出る」こと！", { fill: C.ochre, size: 20, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "だから「目に 余る」は、", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 36, "「目で 見て いられる 限界を 超えてしまって、もう 我慢できない！」", { size: 17, w: 900, fill: C.ink }) +
      text(0, 110, "という 強い 気持ち（ひどい・見過ごせない）を 表すんだよ！", { size: 18, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("「手に 余る」は「能力を 超えて 扱い切れない」ことだけど、", { fill: C.accent, size: 17, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "「目に 余る」は「マナー違反や わがままが 見ていられないほど ひどい」こと！", { size: 18, w: 900, fill: C.accent }) +
      text(0, 36, "「目に 余る いたずら」「目に 余る 振る舞い」のように 使うんだね！", { size: 17, w: 900, fill: C.ink }) +
      text(0, 110, "どちらも 悪い・困った 場面で 使うから しっかり 使い分けよう！", { size: 17, w: 700, fill: C.blueUi }),
      t, 0.95, 1320, 445);
    o += kidShow("B", t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 5. 図解（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ②：「手に余る（扱い切れない）」vs「目に余る（見ていられない）」！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(scienceSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    o += kidShow("S", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge("はかせの まめちしき：「目」が つく 似た 慣用句も チェックしよう！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "「目に 余る」＝ マナー違反や ひどい 行いが 見ていられない・見過ごせない！", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -36, "「目に つく」＝ たくさんの 中から 自然と 視界に 入って 気にかかること！", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 48, "「目に 浮かぶ」＝ その ときの 場面が はっきり 頭に 思い浮かぶこと！", { size: 29, w: 900, fill: C.ink }) +
      text(0, 126, "「目に もの 見せる」＝ 相手に こちらの 実力を 思い知らせて やること！", { size: 28, w: 900, fill: C.accent }),
      t, 0.3, 960, 445);
    o += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return o;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-672" y="-98" width="1360" height="215" rx="28" fill="#e8d6c3" opacity="0.55"/>` +
      card(1360, 215, { fill: '#fffdf7', stroke: C.redUi, sw: 5.5 }) +
      `<text x="-620" y="-44" font-size="44" fill="#f59e0b">★</text><text x="580" y="-44" font-size="44" fill="#f59e0b">★</text>` +
      text(0, -28, "③ 見て いられないほど ひどい・我慢できない こと！", { size: 40, w: 900, fill: C.redUi }) +
      text(0, 46, "目で 見て 我慢できる 限界を 超えているから「目に 余る」と言うんだよ！", { size: 27, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "おうちの 人に「『手に 余る』と『目に 余る』の違い、わかる？」と クイズを 出してみよう！", { size: 26, w: 900, fill: C.ink }) +
      text(0, 68, "「手＝扱い切れない、目＝見ていられないほどひどい、だよ！」と 教えてあげてね！", { size: 25, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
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
    out += g(badge("目に余る", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
