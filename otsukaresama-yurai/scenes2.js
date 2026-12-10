// ------------------------------------------------------------
// おつかれさま の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function warmCupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -4 L 16 -4 L 12 18 L -12 18 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 15 0 C 23 0 23 12 13 12" fill="none" stroke="#4a3529" stroke-width="3"/>
    <path d="M -6 -10 Q -8 -16 -4 -20 M 4 -10 Q 2 -16 6 -20" fill="none" stroke="${C.ochre}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}
function smileHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 18 C -20 4 -22 -14 -9 -16 C -3 -17 0 -10 0 -10 C 0 -10 3 -17 9 -16 C 22 -14 20 4 0 18 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -6 -2 Q 0 5 6 -2" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}
function homeWelcomeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-22,0 0,-20 22,0" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-16" y="0" width="32" height="20" rx="3" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="10" r="6" fill="${C.redUi}"/>
  </g>`;
}
function sleepClockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="17" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <line x1="0" y1="0" x2="0" y2="-9" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="8" y2="3" stroke="${C.redUi}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}
function moreWorkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-10" width="36" height="24" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -7 -10 L -7 -16 L 7 -16 L 7 -10" fill="none" stroke="#4a3529" stroke-width="3"/>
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
      g(badge('きょうの あいさつ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おつかれさま の ひみつ', { size: 52, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうしてがんばった人に言う魔法の言葉なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(warmCupIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「おつかれさま」に こめられた きもちは？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const introO = win(t, 0.35, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      o += g(card(720, 310, { fill: '#fff', stroke: C.accentSoft, sw: 5 }) +
        warmCupIcon(-145, -10, 2.4) + smileHeartIcon(145, -10, 2.4) +
        g(bubble(130, 100, '？', { size: 64, fill: C.goldSoft, color: C.redUi }), { x: 280, y: -110 }) +
        text(0, 105, 'どんな きもちが こもっているかな？', { size: 34, w: 900, fill: C.muted }), { x: 960, y: 475, o: introO });
    }
    const choices = [
      { n: '1', title: 'はやく寝てとせかす', sub: 'おやすみ の あいず？', icon: sleepClockIcon(0, -48, 0.98) },
      { n: '2', title: 'もっと働いてと頼む', sub: 'まだまだ がんばって？', icon: moreWorkIcon(0, -48, 0.98) },
      { n: '3', title: '頑張ったねといたわる', sub: 'ありがとう の ねぎらい！', icon: warmCupIcon(0, -48, 0.98) }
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
    o += pop(badge('「お」＋「疲れ」＋「様」＝がんばりをいたわる挨拶！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「疲れ」を丁寧に包む言葉！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        warmCupIcon(0, -14, 1.48) +
        text(0, 92, '「お」と「様」で敬意をこめて', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'がんばって つかれた でしょう と あいて に よりそうんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('がんばりを見てくれた安心感！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        smileHeartIcon(0, -14, 1.48) +
        text(0, 92, '「ありがとう」が伝わる魔法！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ひとこと で つかれた こころ が ふっと かるく なるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（magic） ----------
SCENES.push({
  id: 'magic',
  draw(t) {
    let o = paperBg();
    o += pop(badge('相手を思いやる心が伝わるやさしい挨拶！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 仕事・勉強・家事のあとに', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        warmCupIcon(0, -14, 1.48) +
        text(0, 92, 'みんなの頑張りをたたえ合う！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おとな も こども も かけあえる すてき な あいさつ だね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 日本ならではの思いやり文化', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        smileHeartIcon(0, -14, 1.48) +
        text(0, 92, '英語に一言で訳せない表現！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'みんなで ちから を あわせて がんばる こころ が つまるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('英語にはぴったり一言がない！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        warmCupIcon(0, -16, 1.48) +
        text(0, 92, '日本独自のねぎらいの挨拶', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'あいて の たいへんさ を さっする にほんご らしい ひょうげん', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('家族にもどんどん使おう！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        homeWelcomeIcon(0, -16, 1.48) +
        text(0, 92, '「おかえり！おつかれさま！」', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'まいにち の ちいさな ひとこと が げんき の もと に なるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 470, s: k2 });
    }
    o += pop(owl(t, { holdBook: true }), t, 0.4, 1745, 845, { s: 0.54 });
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
        warmCupIcon(-425, 0, 0.88) +
        text(70, 4, '「がんばったね、ありがとうといたわる気持ち」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['お＋疲れ＋様', C.accent],
        ['労をねぎらう魔法', C.blueUi],
        ['日本独自の挨拶', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'がんばった おうちの ひとに、「おつかれさま！」と つたえてみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          homeWelcomeIcon(0, -56, 1.32) +
          text(0, 62, '① 笑顔で「おつかれさま！」', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'かえってきた とき や ごはん を つくってくれた とき に！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          smileHeartIcon(0, -56, 1.32) +
          text(0, 62, '② 相手の笑顔をみてみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'まほう の ひとこと で おうち が ぽかぽか に なるよ！', { size: 20, w: 700, fill: C.muted });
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
