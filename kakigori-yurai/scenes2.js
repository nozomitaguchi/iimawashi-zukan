// ------------------------------------------------------------
// かき氷（かきごおり）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function kakigoriIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 4 C -24 -26 24 -26 26 4 Z" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -20 -6 C -14 -24 14 -24 20 -6 Q 10 2 0 -4 Q -10 2 -20 -6 Z" fill="${C.redUi}"/>
    <path d="M -24 4 H 24 L 14 22 H -14 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-14" y1="26" x2="14" y2="26" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function persimmonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="26" ry="20" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -12 -14 L 0 -22 L 12 -14 L 0 -10 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="0" y1="-22" x2="0" y2="-28" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function iceShaveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-26" width="40" height="32" rx="6" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <path d="M -12 -18 L -2 -22 M 6 -6 L 14 -14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <line x1="-28" y1="10" x2="28" y2="10" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-12" cy="20" r="3.5" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2"/>
    <circle cx="0" cy="24" r="4" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2"/>
    <circle cx="12" cy="20" r="3.5" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2"/>
  </g>`;
}

function oysterShellIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 6 C -24 -18 24 -18 26 6 C 18 22 -18 22 -26 6 Z" fill="#d9d2c5" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -16 4 C -12 -8 12 -8 16 4 C 10 14 -10 14 -16 4 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="4" r="5" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="2"/>
  </g>`;
}

function himuroIceHouseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 22 C -30 -18 30 -18 32 22 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-14" y="-2" width="28" height="24" rx="4" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <rect x="-8" y="4" width="16" height="14" rx="2" fill="#fff" stroke="${C.blueUi}" stroke-width="2.5"/>
  </g>`;
}

function scrollBookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-20" width="52" height="40" rx="4" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-32" y="-24" width="10" height="48" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <rect x="22" y="-24" width="10" height="48" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <line x1="-10" y1="-10" x2="-10" y2="10" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="0" y1="-10" x2="0" y2="10" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="10" y1="-10" x2="10" y2="8" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの たべものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'かき氷（かきごおり）', { size: 60, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「かき」氷って 呼ぶの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(kakigoriIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「かきごおり」の「かき」の意味は？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '秋のくだものの「柿」を入れる', sub: 'あまい カキ が はいってる？', icon: persimmonIcon(0, -48, 0.98) },
      { n: '2', title: '氷を細く削って「かく」から', sub: 'シャリシャリ うすく けずる！', icon: iceShaveIcon(0, -48, 0.98) },
      { n: '3', title: '海の貝がらの「牡蠣」に似てる', sub: 'かいがら みたいな かたち？', icon: oysterShellIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 24, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：氷を薄く削る「かく」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「かく」＝ かたいものを薄く削りとる という意味！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('大きな氷を シャリシャリ削る！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        iceShaveIcon(0, -14, 1.38) +
        text(0, 92, '氷を「かく」から かき氷！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'くだもの の 柿（かき）じゃ なかったんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('薄く削るほど ふわふわ！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        kakigoriIcon(0, -14, 1.38) +
        text(0, 92, '口の中で ふわっと溶ける食感！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'うすく けずる わざ が おいしさ の ひみつ なんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：1000年前の平安時代の「削り氷」（heian） ----------
SCENES.push({
  id: 'heian',
  draw(t) {
    let o = paperBg();
    o += pop(badge('なんと 1000年前の平安時代にも「削り氷」があったよ！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 冬の氷を「氷室（ひむろ）」に保存', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        himuroIceHouseIcon(0, -14, 1.38) +
        text(0, 92, '冷蔵庫のない時代の すごい知恵！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ふゆ の こおり を 夏 まで たいせつ に とって おいたんだ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 甘い汁をかけて贅沢デザート！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        kakigoriIcon(0, -14, 1.38) +
        text(0, 92, '夏に削って「あまづら」をかけたよ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の ひと も なつ の すずしさ を たのしんだんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('清少納言『枕草子』にも登場！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        scrollBookIcon(0, -16, 1.38) +
        text(0, 92, '「あてなるもの（上品なもの）」！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'とても すてきな ごちそう として しょうかい されたんだ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('7月25日は「かき氷の日」！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        kakigoriIcon(0, -16, 1.38) +
        text(0, 92, '「な(7)つ(2)ご(5)おり」の語呂合わせ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, '1000ねん いじょう あいされる なつ の めいぶつ だよ', { size: 21, w: 700, fill: C.muted });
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
        iceShaveIcon(-425, 0, 0.85) +
        text(70, 4, '「こおりを ほそく けずって『かく』から」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['氷を薄く削る「かく」', C.accent],
        ['1000年前の「削り氷」', C.blueUi],
        ['『枕草子』にも登場', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かきごおりは キーンと しないよう ゆっくり たべよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          kakigoriIcon(0, -56, 1.32) +
          text(0, 62, '① ゆっくりふわっと味わおう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ちいさく すくって たべると キーン しにくいよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          scrollBookIcon(0, -56, 1.32) +
          text(0, 62, '② 1000年前と同じ涼しさ！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'へいあんじだい の ひと と おなじ デザート だね！', { size: 22, w: 700, fill: C.muted });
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
