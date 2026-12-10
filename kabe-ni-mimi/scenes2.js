// ------------------------------------------------------------
// かべにみみあり（深掘り図解版：和室断面・音波と障子の影・現代SNS）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 障子（しょうじ）イラスト（shadow: 影あり, hole: 小さな穴＆目あり）
function shojiPanelSvg(x, y, s = 1, { shadow = true, hole = false } = {}) {
  let grid = '';
  for (let gx = -56; gx <= 56; gx += 28) grid += `<line x1="${gx}" y1="-68" x2="${gx}" y2="68" stroke="#b38c5c" stroke-width="3"/>`;
  for (let gy = -68; gy <= 68; gy += 34) grid += `<line x1="-56" y1="${gy}" x2="56" y2="${gy}" stroke="#b38c5c" stroke-width="3"/>`;
  const sh = shadow ? `<ellipse cx="-8" cy="-10" rx="22" ry="26" fill="#4a4035" opacity="0.22"/><path d="M -38 66 Q -8 12 22 66 Z" fill="#4a4035" opacity="0.22"/>` : '';
  const hl = hole ? `<circle cx="14" cy="-16" r="14" fill="#2b2620"/><ellipse cx="14" cy="-16" rx="9" ry="5" fill="#fff"/><circle cx="14" cy="-16" r="3.5" fill="${C.blueUi}"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-64" y="-76" width="128" height="152" rx="6" fill="#fcf8ed" stroke="#855a2c" stroke-width="7"/>
    ${sh}${grid}${hl}
  </g>`;
}

// 薄い壁＋通り抜ける音波イラスト
function wallSoundSvg(x, y, t, s = 1) {
  const pulse = (t * 2.2) % 1;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="-78" width="24" height="156" rx="4" fill="#d9c6a3" stroke="#8c724c" stroke-width="4"/>
    <circle cx="-68" cy="0" r="24" fill="#f6d6bd" stroke="#6b4b32" stroke-width="3.5"/>
    <path d="M -34 -18 Q -22 0 -34 18 M -20 -28 Q -4 0 -20 28" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M ${(18 + pulse * 14).toFixed(1)} -22 Q ${(34 + pulse * 14).toFixed(1)} 0 ${(18 + pulse * 14).toFixed(1)} 22 M ${(36 + pulse * 14).toFixed(1)} -34 Q ${(56 + pulse * 14).toFixed(1)} 0 ${(36 + pulse * 14).toFixed(1)} 34" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- 耳マーク -->
    <path d="M 86 -20 C 108 -20 108 18 90 22 C 80 24 78 12 84 6" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function qRainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${shojiPanelSvg(-10, 4, 0.55, { shadow: false })}
    <path d="M 28 -32 L 18 -12 M 46 -28 L 36 -8 M 36 4 L 26 24" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function qLightIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${shojiPanelSvg(0, 0, 0.62, { shadow: true, hole: true })}
  </g>`;
}
function qMuteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-42" width="64" height="84" rx="8" fill="#8f8a82" stroke="#4a4845" stroke-width="4"/>
    <line x1="-42" y1="-34" x2="42" y2="34" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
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
      g(badge('きょうの ことわざ・くらし', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, '壁に耳あり 障子に目あり', { size: 54, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 72, '昔の日本の家は 音も影も丸見えだった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      g(card(580, 320, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 24 }) +
        wallSoundSvg(0, -14, t, 1.15) +
        ctext(0, 110, '薄い土壁 ＝ 話し声が筒抜け！', { size: 26, w: 900, fill: C.blueUi }),
        { x: -335, y: 10 }) +
      g(card(580, 320, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 24 }) +
        shojiPanelSvg(0, -18, 1.05, { shadow: true, hole: true }) +
        ctext(0, 110, '和紙1枚の障子 ＝ 影や穴から見える！', { size: 26, w: 900, fill: C.redUi }),
        { x: 335, y: 10 }),
      { x: 960, y: 555, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：昔の家の「しょうじ」の特徴はどれ？', { fill: C.accent, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qRainIcon, title: '水をはじいて雨に強い', sub: '雨の日に窓として使う？', col: C.blueUi },
      { n: '2', icon: qLightIcon, title: '光を通すが影や穴から見える', sub: '和紙1枚でできている！？', col: C.redUi },
      { n: '3', icon: qMuteIcon, title: '分厚くて声が聞こえない', sub: '防音ばっちりの仕切り？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：日本家屋の風通し×薄い仕切り（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：日本の夏を乗り切る「風通し構造」が生んだことわざ！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('①「壁に耳あり」＝薄い土壁とふすま', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -195 }) +
      wallSoundSvg(0, -16, t, 1.45) +
      ctext(0, 130, '風通しのいい家は、声もスッと抜ける！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 186, 'となりの部屋へ秘密の声が届きやすかったんだ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('②「障子に目あり」＝和紙1枚の明るさ', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -195 }) +
        shojiPanelSvg(0, -20, 1.3, { shadow: true, hole: true }) +
        ctext(0, 130, '光を通すかわり、影や穴からのぞけた！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 186, '指でツンと開けた小さな穴から丸見えだったよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. ヒミツ②：現代のSNS・公共の場でも同じ！（modern） ----------
SCENES.push({
  id: 'modern',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：スマホ・SNSの時代でもそのまま使える一生の教訓！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('昔：薄い壁・障子の向こう側', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      shojiPanelSvg(-105, -20, 0.9, { shadow: true, hole: true }) +
      wallSoundSvg(115, -18, t, 0.95) +
      ctext(0, 130, '「ここだけの話」は外へもれやすい！', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 186, '誰もいないと思っても油断しちゃダメだよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('いま：電車・お店・スマホのSNS！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        // スマホ＋拡散マーク
        `<g transform="translate(0 -20) scale(1.25)">
          <rect x="-42" y="-58" width="84" height="116" rx="14" fill="#2b2f33"/>
          <rect x="-34" y="-44" width="68" height="86" rx="6" fill="#e8f5ee"/>
          <rect x="-24" y="-28" width="48" height="14" rx="7" fill="${C.accent}"/>
          <rect x="-24" y="-6" width="38" height="14" rx="7" fill="${C.blueUi}"/>
          <path d="M 52 -32 Q 74 -16 52 0 M 66 -44 Q 96 -16 66 12" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
        </g>` +
        ctext(0, 130, '文字や声はあっという間に広がっちゃう！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 186, '誰に聞かれても胸をはれる言葉を使いたいね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('K', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界共通のことわざ＆障子の語源！', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 英語にもそっくりな言葉が！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      `<circle cx="0" cy="-24" r="68" fill="#4f9dc7" stroke="#2c6c91" stroke-width="4"/>
       <path d="M -38 -28 Q -10 -46 18 -20 Q 10 8 -26 6 Z M 18 14 Q 38 4 46 28 Q 22 42 10 24 Z" fill="#6ec267"/>` +
      ctext(0, 96, '「Walls have ears」（壁には耳がある）', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, 152, '国がちがっても人の悩みは同じなんだね！', { size: 24, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('②「障子」は「さえぎる仕切り」の意味', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -195 }) +
        shojiPanelSvg(0, -24, 1.15, { shadow: false }) +
        ctext(0, 118, '昔はふすまもまとめて「障子」と呼んだよ', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 174, '光を通す和紙の「明かり障子」が今の障子に！', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: k2 }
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
        qLightIcon(-345, 0, 1.0) +
        text(-170, -18, '光を通すかわり影や穴から見えやすい', { size: 40, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '日本の風通し建築から生まれたことわざ！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['薄い壁は声が通る', C.blueUi],
        ['和紙1枚の障子', C.redUi],
        ['英語にも同じことわざ', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 音の伝わり実験をしよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① ドア閉め vs ドア開け 実験！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          wallSoundSvg(0, -14, t, 1.35) +
          ctext(0, 152, 'となりの部屋へどれだけ声が届くか試そう！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 聞かれてうれしい言葉を使おう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          `<circle cx="0" cy="-16" r="64" fill="#fdebf0" stroke="${C.redUi}" stroke-width="4"/>` +
          ctext(0, -14, 'ありがとう！', { size: 28, w: 900, fill: C.redUi }) +
          ctext(0, 152, 'だれが聞いていても安心な言葉をえらぼうね！', { size: 26, w: 800, fill: C.redUi }),
          { x: 1395, y: 470, s: kR }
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
    out += g(badge('かべにみみあり', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
