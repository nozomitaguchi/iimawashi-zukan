// ------------------------------------------------------------
// おみくじ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function omikujiBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-16,-22 16,-22 22,26 -22,26" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="0" y1="-22" x2="0" y2="-34" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="-34" r="4" fill="${C.redUi}"/>
    <rect x="-12" y="-6" width="24" height="22" rx="3" fill="#fff" stroke="${C.redUi}" stroke-width="2.5"/>
    <text x="0" y="9" font-size="14" font-weight="900" fill="${C.redUi}" text-anchor="middle">吉</text>
  </g>`;
}

function shopLotteryIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,-14 24,-14 30,0 24,14 -24,14 -30,0" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="6" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <path d="M -14 14 L -20 28 H 20 L 14 14" fill="none" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function waterKujiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-22" width="48" height="44" rx="6" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <path d="M 0 -14 C 10 0 12 10 0 14 C -12 10 -10 0 0 -14 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
  </g>`;
}

function shrineToriiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-22" width="64" height="8" rx="3" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-26" y="-8" width="52" height="6" rx="2" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="-20" y="-14" width="8" height="42" rx="2" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="12" y="-14" width="8" height="42" rx="2" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function omikujiPaperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-28" width="40" height="56" rx="4" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="-12" font-size="14" font-weight="900" fill="${C.redUi}" text-anchor="middle">大吉</text>
    <line x1="-11" y1="-2" x2="11" y2="-2" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
    <line x1="-11" y1="8" x2="11" y2="8" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
    <line x1="-11" y1="18" x2="5" y2="18" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="16" cy="14" r="10" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <line x1="23" y1="21" x2="31" y2="29" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function omikoshiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 -8 Q 0 -30 26 -8 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-18" y="-8" width="36" height="22" rx="3" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-36" y1="18" x2="36" y2="18" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-24" r="5" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1180, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの きせつ・ぶんかことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おみくじ', { size: 68, w: 900, fill: C.accent, ls: 0.08 }) +
      text(0, 108, 'どうして「み」が つくのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(omikujiBoxIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「おみくじ」は もともと どんなもの？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'お店のくじびきのこと', sub: 'ガラガラ ふくびき？', icon: shopLotteryIcon(0, -48, 0.98) },
      { n: '2', title: 'お水をかけて読むくじ', sub: 'みず で うかぶ くじ？', icon: waterKujiIcon(0, -48, 0.98) },
      { n: '3', title: '神さまからのアドバイス', sub: 'たいせつな ヒント を ひく！', icon: omikujiBoxIcon(0, -48, 0.98) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.ochre : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.ochre : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 26, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.ochre });
    }
    return o;
  }
});

// ---------- 4. 由来：神さまの「み」＋くじ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「み」は 神さまに関係するものを ていねいに呼ぶ言葉！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('神さまの「み」＋ くじ', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        shrineToriiIcon(0, -14, 1.38) +
        text(0, 92, '大切なことを 神さまに相談！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし は くじ で かみさま の こえ を きいたんだ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('お ＋ み ＋ くじ ＝ おみくじ', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        omikujiBoxIcon(0, -14, 1.38) +
        text(0, 92, 'ていねいな「お」もついて完成！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かんじ で かくと「御神籤（おみくじ）」だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：下のアドバイス欄が大事！（advice） ----------
SCENES.push({
  id: 'advice',
  draw(t) {
    let o = paperBg();
    o += pop(badge('大吉もうれしいけど、いちばん大事なのは下の言葉！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 下に書いてあるメッセージ', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        omikujiPaperIcon(0, -14, 1.38) +
        text(0, 92, '「あわてずに」「やさしく」など', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'まいにち を すてき に する ヒント が つまって いるよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② いい1年のガイドブック！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        omikujiBoxIcon(0, -14, 1.38) +
        text(0, 92, 'ヒントを読めば いつでも大丈夫！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'きもち を まえむき に して くれる たいせつな ことば だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 31 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, color: '#fff', size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('「おみこし」の「み」も同じ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        omikoshiIcon(0, -16, 1.38) +
        text(0, 92, 'どちらも 神さまを表す「み」！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おまつり の おみこし も かみさま の のりもの なんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('結んでも、持ち帰ってもOK！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        omikujiPaperIcon(0, -16, 1.38) +
        text(0, 92, '持ち帰って読み返してもいいよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いい 1ねん に するため の ガイドブック みたいに つかおう', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 470, s: k2 });
    }
    return o;
  }
});

// ---------- 7. 正解とチャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const t2 = cue(1) - 0.2;
    const o1 = clamp((t2 - t) / 0.45);
    if (o1 > 0.01) {
      let p1 = '';
      p1 += text(380, 215, 'せいかい！', { size: 54, w: 900, fill: C.redUi });
      p1 += g(
        card(1360, 185, { fill: '#fff', stroke: C.green, sw: 6 }) +
        `<circle cx="-565" cy="0" r="56" fill="${C.green}"/>` +
        text(-565, 4, '3', { size: 58, w: 900, fill: '#fff' }) +
        omikujiBoxIcon(-425, 0, 0.85) +
        text(70, 4, '「かみさま からの アドバイスを ひく くじ」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['「み」は神さまの丁寧語', C.accent],
        ['下のアドバイスが大事', C.blueUi],
        ['おみこしの「み」も同じ', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おみくじを ひいたら、かいてある ことばを よんで もらおう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          omikujiPaperIcon(0, -56, 1.32) +
          text(0, 62, '① 親子でじっくり読もう！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'だいきち の した に だいじな ヒント が あるよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          shrineToriiIcon(0, -56, 1.28) +
          text(0, 62, '②「なるほど！」を発見！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'うれしい 1ねん の ヒント が きっと みつかるよ！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c2, { x: 1340, y: 500, s: k2 });
      }
      p2 += kidShow('S', t, 145, 800, { s: 0.40, start: cue(1), bubble: false, pose: 'cheer' });
      p2 += kidShow('B', t, 1775, 805, { s: 0.42, start: cue(2), bubble: false, pose: 'wave' });
      o += `<g opacity="${o2}">${p2}</g>`;
    }
    return o;
  }
});

// ---------- 8. おわり（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(TOPIC, { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  },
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
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
