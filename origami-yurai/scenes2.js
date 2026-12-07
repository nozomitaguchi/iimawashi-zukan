// ------------------------------------------------------------
// おりがみ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function origamiCraneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,4 -22,-12 -4,-4" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="0,4 22,-12 4,-4" fill="#f28ca0" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="-8,4 8,4 0,18" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polyline points="-8,4 -16,-16 -22,-14" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}
function orikataWrapIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-15" y="-20" width="30" height="40" rx="3" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <line x1="-15" y1="0" x2="15" y2="0" stroke="${C.redUi}" stroke-width="4.5"/>
    <circle cx="0" cy="0" r="6" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2"/>
  </g>`;
}
function spacePanelIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-12" width="14" height="24" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.4"/>
    <rect x="-7" y="-12" width="14" height="24" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.4"/>
    <rect x="8" y="-12" width="14" height="24" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.4"/>
  </g>`;
}
function onigiriWrapIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-18 20,16 -20,16" fill="#fff" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-8" y="4" width="16" height="12" fill="${C.ink}"/>
  </g>`;
}
function umbrellaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 0 A 20 20 0 0 1 20 0 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 0 0 L 0 16 Q 0 21 -5 21" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おりがみ の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'むかしはプレゼントを包む礼儀だったの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(origamiCraneIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：むかしの おりがみは なにに つかわれた？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おにぎりを包むため', sub: 'おべんとう よう？', icon: onigiriWrapIcon(0, -48, 0.98) },
      { n: '2', title: '雨の日の傘のかわり', sub: 'あまやどり？', icon: umbrellaIcon(0, -48, 0.98) },
      { n: '3', title: '贈り物や手紙を包む礼儀', sub: 'わし の「折形」！', icon: orikataWrapIcon(0, -48, 0.98) }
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

// ---------- 4. 由来・しくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('和紙で贈り物を丁寧に包む礼儀「折形」がルーツ！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('室町時代：礼儀の「折形」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        orikataWrapIcon(0, -14, 1.48) +
        text(0, 92, '貴重な和紙で贈り物を包んだ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ていねい に おる こと で あいて へ の かんしゃ を つたえたよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('江戸時代：楽しい折り紙遊びへ', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        origamiCraneIcon(0, -14, 1.48) +
        text(0, 92, '折り鶴や兜がみんなに大人気！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かみ が みぢか に なって すてき な あそび へ ひろがったんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（crane） ----------
SCENES.push({
  id: 'crane',
  draw(t) {
    let o = paperBg();
    o += pop(badge('遊びから宇宙技術まで広がる「ORIGAMI」の力！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 1枚の紙が無限に変身！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        origamiCraneIcon(0, -14, 1.48) +
        text(0, 92, '切らずに折るだけで立体に！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'つる・かぶと・ふうせん など たくさんの かたち が できるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 世界中で「ORIGAMI」！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        spacePanelIcon(0, -14, 1.48) +
        text(0, 92, '宇宙のソーラーパネルにも応用！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさく たたんで パッと ひらく しくみ が 大活躍 なんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('ご祝儀袋に今も残る「折形」', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        orikataWrapIcon(0, -16, 1.48) +
        text(0, 92, 'おいわいの気持ちを紙で包む', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし の れいぎ が いま の くらし に いきているんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('宇宙工学でも注目される技！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        spacePanelIcon(0, -16, 1.48) +
        text(0, 92, '「ミウラ折り」など日本の発想', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'おりがみ の かたち が みらい の かがく を ささえているね', { size: 19, w: 700, fill: C.muted });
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
        orikataWrapIcon(-425, 0, 0.88) +
        text(70, 4, '「贈り物や手紙をきれいに包む礼儀」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['和紙の礼儀「折形」', C.accent],
        ['江戸で折り鶴遊びに', C.blueUi],
        ['宇宙技術にも大活躍', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かどと かどを ピタッと そろえて、おりがみを たのしんで みよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          origamiCraneIcon(0, -56, 1.32) +
          text(0, 62, '① すきな形を1つ折ってみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ひこうき・つる・かぶと、ていねい に かど を あわせよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          spacePanelIcon(0, -56, 1.32) +
          text(0, 62, '② 宇宙でも活躍してる話をしよう', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'おりがみ の ひみつ を かぞく に しょうかい してみよう！', { size: 20, w: 700, fill: C.muted });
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
