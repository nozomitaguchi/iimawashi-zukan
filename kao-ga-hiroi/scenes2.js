// ------------------------------------------------------------
// かおがひろい（深掘り図解版：顔パスポート・6次の隔たり・顔慣用句）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 顔のネットワーク広がり図解
function faceNetworkSvg(x, y, t, s = 1) {
  const pulse = 0.85 + 0.15 * Math.sin(t * 3);
  const peers = [
    [-125, -52, C.blueUi], [125, -52, C.redUi],
    [-145, 42, C.ochre], [145, 42, C.accent],
    [0, -96, C.accent], [0, 88, C.blueUi],
  ];
  let lines = '', nodes = '';
  for (const [px, py, col] of peers) {
    lines += `<line x1="0" y1="0" x2="${px}" y2="${py}" stroke="${col}" stroke-width="4.5" stroke-dasharray="7 6" opacity="0.75"/>`;
    nodes += `<g transform="translate(${px} ${py})">
      <circle cx="0" cy="0" r="24" fill="#fff" stroke="${col}" stroke-width="4"/>
      <circle cx="-7" cy="-3" r="2.8" fill="#1e1d19"/><circle cx="7" cy="-3" r="2.8" fill="#1e1d19"/>
      <path d="M -7 6 Q 0 12 7 6" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="${(115 * pulse).toFixed(1)}" fill="${C.accentSoft}" opacity="0.45"/>
    ${lines}${nodes}
    <circle cx="0" cy="0" r="38" fill="#fff8ec" stroke="${C.redUi}" stroke-width="5"/>
    <circle cx="-11" cy="-5" r="4" fill="#1e1d19"/><circle cx="11" cy="-5" r="4" fill="#1e1d19"/>
    <path d="M -12 10 Q 0 20 12 10" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// 顔パスポートカードイラスト
function facePassSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-78" y="-52" width="156" height="104" rx="14" fill="#fff" stroke="${C.blueUi}" stroke-width="5"/>
    <rect x="-78" y="-52" width="156" height="24" rx="8" fill="${C.blueUi}"/>
    <text x="0" y="-39" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">顔パス（信用証）</text>
    <circle cx="-36" cy="12" r="24" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3"/>
    <circle cx="-43" cy="8" r="2.5" fill="#1e1d19"/><circle cx="-29" cy="8" r="2.5" fill="#1e1d19"/>
    <path d="M -42 18 Q -36 24 -30 18" fill="none" stroke="#6b4b32" stroke-width="2.5"/>
    <rect x="0" y="-6" width="58" height="10" rx="4" fill="#d9e8f5"/>
    <rect x="0" y="12" width="44" height="10" rx="4" fill="#d9e8f5"/>
    <circle cx="48" cy="30" r="13" fill="${C.accent}"/>
    <path d="M 42 30 L 46 34 L 54 25" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function qTrustIcon(x, y, s = 1) { return facePassSvg(x, y, s * 0.72); }
function qFunnyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="#f6d6bd" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M -18 -10 L -8 -4 L -18 2 M 18 -10 L 8 -4 L 18 2" fill="none" stroke="#1e1d19" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -14 14 Q 0 26 14 14" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}
function qNoseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="4" r="28" fill="#f6d6bd" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M 16 -14 Q 36 -20 48 -6 M 18 4 Q 38 0 52 12" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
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
      g(badge('きょうの かんようく・かがく', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, '顔が広い', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '昔は「顔」そのものがパスポートだった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 390, { fill: '#eef7f1', stroke: '#b7dec7', sw: 4, rx: 32 }) +
      facePassSvg(-350, -12, 1.50) +
      ctext(-350, 128, '昔の「顔」＝安心のパスポート！', { size: 25, w: 900, fill: C.blueUi }) +
      arrow(-165, -12, 145, -12, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('信用の輪が広がる！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: -10, y: -76 }) +
      faceNetworkSvg(365, -12, t, 1.06) +
      ctext(365, 128, '知り合いが街じゅうに＝「顔が広い」！', { size: 25, w: 900, fill: C.accent }),
      { x: 960, y: 515, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 975, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess：正解1番！） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：「顔が広い」の仲間「顔がきく」はどんな場面から？', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qTrustIcon, title: '顔を見せるだけで安心と通る信用力', sub: '昔のパスポートみたいな力！？', col: C.redUi },
      { n: '2', icon: qFunnyIcon, title: 'お殿さまの前で変顔がうまい人', sub: '笑わせる才能がある人？', col: C.ochre },
      { n: '3', icon: qNoseIcon, title: '遠くから鼻がきくおいしい店探し', sub: 'においがわかる特技？', col: C.blueUi },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 23, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：顔がパスポートだった江戸のくらし（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：身分証がなかった昔、「顔」がそのまま信用証だった！', { fill: C.blueUi, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 江戸時代は写真つきカードなし！', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      facePassSvg(0, -24, 1.55) +
      ctext(0, 128, '「あ、あの人なら安心だ！」と顔が通る！', { size: 29, w: 900, fill: C.ink }) +
      ctext(0, 184, '顔を覚えてもらうことが最大の信用だったんだ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 440, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 顔のサイズじゃなく「範囲の広さ」！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        faceNetworkSvg(0, -20, t, 1.05) +
        ctext(0, 128, 'いろんな分野に知り合いがいる＝顔が広い！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 184, '頼りになる人のネットワークの広さを表す言葉だよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 440, s: kR }
      );
    }
    o += kidShow('K', t, 200, 975, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return o;
  }
});

// ---------- 5. ヒミツ②：脳の顔認識パワー＆6次の隔たり（network） ----------
SCENES.push({
  id: 'network',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：脳の「顔認識エリア」＆たった6人で世界とつながる科学！', { fill: C.accent, color: '#fff', size: 31, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① 脳には「顔」専門のスーパーエリア！', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      `<circle cx="0" cy="-22" r="92" fill="#faecd0" stroke="${C.ochre}" stroke-width="5"/>` +
      ctext(0, -36, '何千人もの', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 8, '顔を記憶！', { size: 29, w: 900, fill: C.redUi }) +
      ctext(0, 128, '人間の脳は一瞬で「誰の顔か」見分けられる！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 184, '仲間と協力して生きるために進化したチカラだよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 440, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      let dots = '';
      for (let i = 0; i < 6; i++) {
        const dx = -225 + i * 90;
        if (i < 5) dots += `<line x1="${dx}" y1="-22" x2="${dx+90}" y2="-22" stroke="${C.redUi}" stroke-width="5"/>`;
        dots += `<circle cx="${dx}" cy="-22" r="24" fill="${i===0||i===5 ? C.redUi : '#fff'}" stroke="${C.redUi}" stroke-width="4"/>`;
        dots += `<text x="${dx}" y="-20" font-size="18" font-weight="900" fill="${i===0||i===5 ? '#fff' : C.redUi}" text-anchor="middle" dominant-baseline="middle">${i===0?'自分':i===5?'世界':i+'人'}</text>`;
      }
      o += g(
        card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('②「6次の隔たり」のすごい法則！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        dots +
        ctext(0, 118, '友達の友達を6人たどると世界中の誰とでも！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 174, '人のつながりって思っている以上にすごいんだね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 440, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 975, { s: 0.46, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('S', 1300, 785, 1690, 795, 26);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：日本語の「顔」はぜんぶ信用とつながり！', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('①「顔」がつく慣用句コレクション', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      ctext(0, -64, '・顔が立つ（面目・信用を保つ）', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, 2, '・顔を出す（あいさつに行く）', { size: 28, w: 900, fill: C.blueUi }) +
      ctext(0, 68, '・顔をつぶす（信用を失わせる）', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 166, 'ぜんぶ「人と人の信頼」を表しているんだよ！', { size: 26, w: 800, fill: C.ink }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② 笑顔で名前を覚えてもらおう！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        faceNetworkSvg(0, -24, t, 1.0) +
        ctext(0, 128, '「ありがとう」と笑顔が信頼のパスポート！', { size: 29, w: 900, fill: C.ochre }) +
        ctext(0, 184, 'やさしい輪をどんどん広げていこうね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer：正解1番！） ----------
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
        ctext(-540, 2, '1', { size: 68, w: 900, fill: '#fff' }) +
        qTrustIcon(-345, 0, 1.0) +
        text(-170, -18, '顔を見せるだけで安心と通る信用力', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '昔の「顔」は街じゅうのパスポートだった！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['昔の顔＝信用パスポート', C.blueUi],
        ['6人で世界とつながる', C.redUi],
        ['顔慣用句＝信頼の印', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 信頼の輪を広げよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 相手の顔を見てニコッとあいさつ！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          facePassSvg(0, -12, 1.35) +
          ctext(0, 152, '「おはよう！」「ありがとう！」が一番の魔法', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 家族の「顔が広い人」を聞いてみよう！', { fill: C.redUi, color: '#fff', size: 26, pad: 18 }), { x: 0, y: -172 }) +
          faceNetworkSvg(0, -14, t, 0.92) +
          ctext(0, 152, 'どんなつながりがあるか話すと楽しいよ！', { size: 26, w: 800, fill: C.redUi }),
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
    out += g(badge('かおがひろい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
