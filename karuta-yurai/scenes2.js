// ------------------------------------------------------------
// かるた（歌留多）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function karutaCardIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-26" width="40" height="52" rx="5" fill="#fffaf0" stroke="${C.accent}" stroke-width="3.5"/>
    <rect x="-15" y="-21" width="30" height="42" rx="3" fill="none" stroke="${C.ochre}" stroke-width="2"/>
    <circle cx="-6" cy="-10" r="6" fill="${C.redUi}"/>
    <text x="-6" y="-8" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">い</text>
    <path d="M -8 6 Q 0 -2 8 6 Q 0 14 -8 6 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="2"/>
  </g>`;
}

function handTapIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="22" ry="7" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="2.5"/>
    <path d="M -12 8 L -12 -10 C -12 -16 -6 -16 -6 -10 L -6 -2 L -2 -14 C -2 -20 4 -20 4 -14 L 4 -2 L 8 -10 C 8 -16 14 -16 14 -10 L 14 8 Z" fill="#ffd9b3" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function shipCardIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 6 H 26 L 18 20 H -18 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 0 6 V -20 L 20 -4 H 0" fill="#fff" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -2 -16 L -18 -2 H -2" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M -28 24 Q -14 18 0 24 Q 14 18 28 24" fill="none" stroke="${C.blueUi}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function crowEggIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-6" cy="-4" r="14" fill="#3a3a44" stroke="#222" stroke-width="3"/>
    <path d="M 6 -6 L 20 -2 L 6 2 Z" fill="${C.ochre}" stroke="#222" stroke-width="2.5"/>
    <circle cx="-2" cy="-7" r="2.5" fill="#fff"/>
    <ellipse cx="14" cy="14" rx="9" ry="11" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function shellPairIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 12 C -24 -8 -4 -18 2 -6 C -2 12 -14 18 -24 12 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 24 12 C 24 -8 4 -18 -2 -6 C 2 12 14 18 24 12 Z" fill="#fde2e4" stroke="#4a3529" stroke-width="3"/>
    <path d="M -14 8 L -6 -6 M 14 8 L 6 -6" stroke="${C.ochre}" stroke-width="2.2"/>
  </g>`;
}

function earListenIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -10 -18 C 8 -22 18 -8 14 6 C 11 16 2 22 -6 18 C -10 16 -8 10 -4 8 C 2 6 6 -2 2 -8 C -2 -12 -8 -10 -10 -6" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 18 -10 Q 26 0 18 10" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 24 -16 Q 34 0 24 16" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの あそびことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'かるた', { size: 64, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'じつは外国のことばってホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(karutaCardIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 210, 815, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「かるた」の もとの いみは どれ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'かるくたたく遊び', sub: 'ポンッと たたく から？', icon: handTapIcon(0, -48, 0.98) },
      { n: '2', title: 'ポルトガル語で「カード」', sub: 'うみを こえて きた！？', icon: shipCardIcon(0, -48, 0.98) },
      { n: '3', title: 'カラスが卵を探すこと', sub: 'カラス の あそび？', icon: crowEggIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 25, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：ポルトガル語の「カルタ」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('約450年前、ポルトガル語のカード「カルタ」が日本へ！', { fill: C.blueUi, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ポルトガル語「カルタ（Carta）」', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        shipCardIcon(0, -14, 1.42) +
        text(0, 92, '紙のカード遊びが海を越えて到着！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'パン や こんぺいとう と おなじ じだい に やってきたよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('そのまま日本の「かるた」に！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        karutaCardIcon(0, -14, 1.42) +
        text(0, 92, '外国の言葉が身近な遊びに大変身！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かみの カード の なまえ が そのまま にほんご に なったんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：貝合わせとの合体（fusion） ----------
SCENES.push({
  id: 'fusion',
  draw(t) {
    let o = paperBg();
    o += pop(badge('平安時代の「貝合わせ」と合体して名作が誕生！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 日本の「貝合わせ」と合体！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        shellPairIcon(0, -14, 1.42) +
        text(0, 92, 'ペアを探す遊び＋外国のカード！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'へいあんじだい の あそび と じょうず に がったい したよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 百人一首・いろはかるた誕生！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        karutaCardIcon(0, -14, 1.42) +
        text(0, 92, '日本ならではの伝統遊びに進化！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'うた や ことわざ を たのしむ めいさく が うまれたんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('英語の「カード」とも親戚！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        shipCardIcon(0, -16, 1.42) +
        text(0, 92, '漢字「歌留多」はすてきな当て字！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'おと に あわせて うた が おおく とどまる と かくんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('遊びながらことばを覚えられる！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        karutaCardIcon(0, -16, 1.42) +
        text(0, 92, 'ひらがなもことわざもバッチリ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'みんなで わいわい あそびながら まなべる すばらしい あそび だよ', { size: 20, w: 700, fill: C.muted });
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
        text(-565, 4, '2', { size: 58, w: 900, fill: '#fff' }) +
        shipCardIcon(-425, 0, 0.88) +
        text(70, 4, '「ポルトガルごで『カード』のこと」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ポルトガル語「カルタ」', C.accent],
        ['貝合わせと合体', C.blueUi],
        ['当て字は「歌留多」', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かるたでは、さいしょの 1もじを よく きいてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          earListenIcon(0, -56, 1.32) +
          text(0, 62, '① 最初の1文字に集中しよう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'よみあげる こえ を よーく きいて みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          karutaCardIcon(0, -56, 1.32) +
          text(0, 62, '② 「はいっ！」とすばやくゲット！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'はやく とれる と とっても かっこいいよ！', { size: 22, w: 700, fill: C.muted });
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
