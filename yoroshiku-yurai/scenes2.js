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
// ------------------------------------------------------------
// よろしく（深掘り図解版：古語よろし・英語に訳せない万能性・よしなに）
// ------------------------------------------------------------

// 万能ことば「よろしく」3場面イラスト
function yoroshikuHubSvg(x, y, t, s = 1) {
  const pulse = 0.92 + 0.08 * Math.sin(t * 3.5);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="0" x2="-150" y2="-70" stroke="${C.blueUi}" stroke-width="5" stroke-dasharray="8 6"/>
    <line x1="0" y1="0" x2="150" y2="-70" stroke="${C.redUi}" stroke-width="5" stroke-dasharray="8 6"/>
    <line x1="0" y1="0" x2="0" y2="95" stroke="${C.ochre}" stroke-width="5" stroke-dasharray="8 6"/>
    <g transform="translate(-150 -70)">
      <rect x="-92" y="-32" width="184" height="64" rx="16" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="8" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">はじめまして</text>
    </g>
    <g transform="translate(150 -70)">
      <rect x="-92" y="-32" width="184" height="64" rx="16" fill="#fff5f2" stroke="${C.redUi}" stroke-width="3.5"/>
      <text x="0" y="8" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">おねがい！</text>
    </g>
    <g transform="translate(0 95)">
      <rect x="-96" y="-32" width="192" height="64" rx="16" fill="#fffaf0" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="8" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">つたえてね！</text>
    </g>
    <circle cx="0" cy="0" r="${(72 * pulse).toFixed(1)}" fill="${C.accent}" stroke="#fff" stroke-width="5"/>
    <text x="0" y="9" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">よろしく</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('よろしくの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 118, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.accent }), t, 0.25, 960, 420);
    out += pop(yoroshikuHubSvg(0, 0, t, 1.18), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '毎日つかう', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, '「よろしく」は', { size: 44, w: 900, fill: C.accent }) +
      text(0, 72, '英語に訳せない！？', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 420);
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1120, 790, 1650, 860, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「よろしく」のもとになった\n古い言葉「よろし」の 意味は？', [
      ['1', 'よろこんで走る', 'うれしくて ダッシュ？'],
      ['2', 'ちょうどよい・ぐあいがよい', 'ほどよく いい感じ！'],
      ['3', '夜にしか使えない', 'こんばんはの 仲間？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：平安の古語「よろし（ちょうどよい）」！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 118, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('平安時代の古語', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, '宜し（よろし）', { size: 52, w: 900, fill: C.ochre }) +
      text(0, 34, '＝ ちょうどよい・ほどよい', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, 'よいぐあいに どうぞ！', { size: 30, w: 900, fill: C.accent }),
      t, 0.3, 620, 420);
    out += g(arrowH(110, C.redUi), { x: 960, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('相手を信じる思いやり', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, 'よろしく お願いします', { size: 42, w: 900, fill: C.accent }) +
      text(0, 34, '相手を信じて まかせる', { size: 32, w: 900, fill: C.ink }) +
      text(0, 106, '日本ならではの やさしい表現！', { size: 28, w: 700, fill: C.redUi }),
      t, 1.0, 1300, 420);
    out += kidShow('S', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('S', 760, 790, 290, 855, 28);
    return out;
  }
});

// ---------- 5. 英語とのちがい（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：英語では場面ごとに何通りにも変わる！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 118, o: prog(t, 0.1, 0.3) });
    const rows = [
      [-430, 'はじめまして', 'Nice to meet you!', '会えてうれしいよ', C.blueUi],
      [0,    'おねがいごと', 'Please / Thank you!', 'どうぞよろしくね', C.redUi],
      [430,  'でんごん', 'Say hello to ...', 'よろしく伝えてね', C.ochre],
    ];
    rows.forEach(([dx, sc, en, jp, col], idx) => {
      out += pop(
        card(390, 400, { fill: '#fff', stroke: col, sw: 4.5 }) +
        g(badge(sc, { fill: col, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        ctext(0, -10, en, { size: 34, w: 900, fill: col }) +
        ctext(0, 88, jp, { size: 28, w: 900, fill: C.ink }),
        t, 0.35 + idx * 0.4, 960 + dx, 425);
    });
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1150, 790, 1650, 860, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：江戸の「よしなに」と心のカギ', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('江戸時代の仲間ことば', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '「よしなに」', { size: 54, w: 900, fill: C.ochre }) +
      text(0, 42, '＝ よいように どうぞ！', { size: 32, w: 900, fill: C.ink }) +
      text(0, 108, '「よろしく」の先輩表現だよ', { size: 26, w: 700, fill: C.muted }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('4もじの魔法のカギ', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, 'よろしく！', { size: 54, w: 900, fill: C.accent }) +
      text(0, 42, 'これからも 仲良く協力しよう', { size: 30, w: 900, fill: C.ink }) +
      text(0, 108, '心をひらく ステキな約束！', { size: 28, w: 700, fill: C.redUi }),
      t, 0.9, 1300, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② ちょうどよい・ぐあいがよい（古語「よろし」）', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '「よいぐあいにどうぞ」と相手を信頼する日本の思いやり表現！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '頼みごとをするとき「よろしくね、ありがとう！」とセットで言おう！', { size: 32, w: 900, fill: C.ink }) +
      text(0, 68, '感謝のひとことを添えるだけで 相手の笑顔がぐっと大きくなるよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('よろしく', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
