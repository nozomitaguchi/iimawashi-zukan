// ------------------------------------------------------------
// こころがひろい（深掘り図解版：コップvs広い器・太っ腹vsビッグハート・6秒ルール）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// せまいコップ（あふれそう）vs 広い器（ゆったり）比較イラスト
function cupVsSeaSvg(x, y, t, s = 1) {
  const dropY = -72 + ((t * 50) % 44);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：せまいコップ -->
    <g transform="translate(-165 10)">
      <path d="M -32 -42 L -24 44 L 24 44 L 32 -42 Z" fill="#fff" stroke="${C.redUi}" stroke-width="4.5"/>
      <path d="M -30 -34 L -23 42 L 23 42 L 30 -34 Z" fill="#9cd0f5"/>
      <circle cx="0" cy="${dropY.toFixed(1)}" r="7" fill="${C.blueUi}"/>
      <path d="M -36 -38 Q -46 -26 -42 -12 M 36 -38 Q 46 -26 42 -12" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
      <text x="0" y="76" font-size="20" font-weight="900" fill="${C.redUi}" text-anchor="middle">せまい器（すぐあふれる）</text>
    </g>
    <!-- 右：広い器 -->
    <g transform="translate(155 10)">
      <path d="M -98 -32 C -94 34 -46 48 0 48 C 46 48 94 34 98 -32 Z" fill="#fff" stroke="${C.accent}" stroke-width="5"/>
      <path d="M -86 0 C -82 32 -40 44 0 44 C 40 44 82 32 86 0 Z" fill="#9cd0f5"/>
      <circle cx="0" cy="${dropY.toFixed(1)}" r="7" fill="${C.blueUi}"/>
      <text x="0" y="76" font-size="20" font-weight="900" fill="${C.accent}" text-anchor="middle">広い器（ゆったり受け止める）</text>
    </g>
  </g>`;
}

function heartBigSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 36 C -48 4 -56 -36 -26 -46 C -10 -52 0 -36 0 -28 C 0 -36 10 -52 26 -46 C 56 -36 48 4 0 36 Z" fill="${C.redUi}" stroke="#8f2d14" stroke-width="4"/>
  </g>`;
}

function qHeadIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-4" r="36" fill="#f6d6bd" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="-12" cy="-8" r="4" fill="#1e1d19"/><circle cx="12" cy="-8" r="4" fill="#1e1d19"/>
  </g>`;
}
function qHeartIcon(x, y, s = 1) { return heartBigSvg(x, y + 4, s * 0.95); }
function qBellyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="44" ry="34" fill="#faecd0" stroke="${C.ochre}" stroke-width="4.5"/>
    <text x="0" y="8" font-size="22" font-weight="900" fill="${C.ochre}" text-anchor="middle" dominant-baseline="middle">おなか</text>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの かんようく・のうかがく', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, '心が広い', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '怒りのピークはたった6秒ってホント！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 390, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      cupVsSeaSvg(0, -12, t, 1.50),
      { x: 960, y: 515, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 975, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：「心が広い」の英語では、体のどこが大きいと言う？', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qHeadIcon, title: '大きな頭（ビッグ・ヘッド）', sub: 'かしこくて頭が大きい？', col: C.blueUi },
      { n: '2', icon: qHeartIcon, title: '大きな心臓（ビッグ・ハート）', sub: '大きなハートで包む！？', col: C.redUi },
      { n: '3', icon: qBellyIcon, title: '大きなお腹（ビッグ・ベリー）', sub: '日本の「太っ腹」と同じ？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 23, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：せまいコップ vs 広い器（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：見えない心を「器の広さ」にたとえる理由！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(1420, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 30 }) +
      cupVsSeaSvg(0, -30, t, 1.58) +
      ctext(0, 165, '余裕のある大きな器なら、ちょっとした失敗もやさしく許せるんだね！', { size: 30, w: 900, fill: C.accent }),
      { x: 960, y: 440, s: Math.max(kL, 0.001) }
    );
    o += kidShow('S', t, 200, 975, { s: 0.46, start: cue(3) - 0.3, bubble: false });
    o += talkBubble('S', 630, 790, 245, 800, 26);
    return o;
  }
});

// ---------- 5. ヒミツ②：日本は「太っ腹（お腹）」vs 英語は「ビッグハート（心臓）」（world） ----------
SCENES.push({
  id: 'world',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：国でちがう「心の場所」！日本はお腹、英語は心臓！', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('日本：心は「おなか（腹）」にある！', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      qBellyIcon(0, -28, 1.5) +
      ctext(0, 118, '「太っ腹」「腹が立つ」「腹を割る」！', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 176, '昔の武士はおなかの大きさで度量をあらわしたよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 440, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('英語圏：心は「心臓（ハート）」にある！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        heartBigSvg(0, -24, 1.55) +
        ctext(0, 118, '「Big-hearted（大きな心臓）」＝心が広い！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 176, '国が違っても「大きな器で包む」発想は同じだね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 440, s: kR }
      );
    }
    o += kidShow('B', t, 1735, 975, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：6秒ルール！） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：怒りのピークはたった「6秒」！脳のブレーキ！', { fill: C.ochre, color: '#fff', size: 31, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
      g(badge('① カッとなるピークはたった 6秒！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      `<circle cx="0" cy="-24" r="76" fill="#fff" stroke="${C.redUi}" stroke-width="6"/>` +
      ctext(0, -20, '6秒', { size: 54, w: 900, fill: C.redUi }) +
      ctext(0, 128, '脳の怒りスイッチが暴れるのは最初の6秒だけ！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 184, 'すぐ言い返さず6秒数えるのがプロのワザだよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 6秒深呼吸で「広い器」にもどる！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        `<rect x="-250" y="-76" width="500" height="114" rx="22" fill="#fff" stroke="${C.accent}" stroke-width="4"/>` +
        ctext(0, -30, 'すーっ（3秒）→ はーっ（3秒）', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 18, '→ 脳の理性ブレーキがON！', { size: 27, w: 900, fill: C.blueUi }) +
        ctext(0, 128, '誰でも心の器をぐっと広げられる科学の魔法！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 184, 'やさしい気持ちを育てる一生もののテクニックだね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        qHeartIcon(-345, 0, 1.0) +
        text(-200, -18, '大きな心臓「ビッグ・ハート（Big-hearted）」', { size: 34, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-200, 44, '日本は「太っ腹」、世界は「大きなハート」！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['せまい器 vs 広い器', C.blueUi],
        ['太っ腹 vs ビッグハート', C.ochre],
        ['怒りのピークは6秒', C.redUi],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 6秒深呼吸を試してみよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① イラッとしたら「6秒深呼吸」！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          `<circle cx="0" cy="-14" r="76" fill="#eef7f1" stroke="${C.accent}" stroke-width="6"/>` +
          ctext(0, -10, '6秒', { size: 52, w: 900, fill: C.accent }) +
          ctext(0, 152, 'ゆっくり息を吐くだけで気持ちがスッと落ち着くよ', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('②「まあいいか！」を口ぐせにしよう', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          heartBigSvg(0, -14, 1.45) +
          ctext(0, 152, 'ビッグハートな優しい1日を過ごしてみてね！', { size: 25, w: 800, fill: C.redUi }),
          { x: 1395, y: 475, s: kR }
        ) : '') +
        g(rabbit(t, { pose: 'cheer', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 120, y: 845, s: 0.45 }) +
        g(shiba(t, { pose: 'wave', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 1805, y: 845, s: 0.44 }),
        { o: kChallenge }
      );
    }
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
    out += g(badge('こころがひろい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
