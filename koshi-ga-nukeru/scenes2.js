// ------------------------------------------------------------
// 腰が抜ける
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function shockBurstIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-28 7,-12 24,-18 14,-2 28,8 10,10 14,26 0,14 -14,26 -10,10 -28,8 -14,-2 -24,-18 -7,-12" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5" stroke-linejoin="round"/>
    <text x="0" y="9" font-size="24" font-weight="900" fill="${C.redUi}" text-anchor="middle">!</text>
  </g>`;
}

function looseBeltIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="-8" width="56" height="16" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-8" y="-11" width="16" height="22" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-3" y="-5" width="6" height="10" rx="1" fill="#fffaf0"/>
  </g>`;
}

function danceNoteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -8 12 V -16 L 16 -22 V 6" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-13" cy="13" r="6" fill="${C.blueUi}"/>
    <circle cx="11" cy="7" r="6" fill="${C.blueUi}"/>
  </g>`;
}

function sitPlopIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-14" r="11" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -14 14 Q 0 0 14 14 L 24 18 H -24 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -26 -6 L -18 -2 M 26 -6 L 18 -2" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function surpriseGiftIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-6" width="40" height="28" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="0" y1="-6" x2="0" y2="22" stroke="${C.gold}" stroke-width="6"/>
    <line x1="-20" y1="8" x2="20" y2="8" stroke="${C.gold}" stroke-width="6"/>
    <path d="M -18 -14 L -8 -20 M 18 -14 L 8 -20 M 0 -24 V -16" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function politeBowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-6" cy="-4" r="13" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <path d="M -20 20 C -16 8 10 8 18 20 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 14 -14 Q 24 -6 18 6" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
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
      g(badge('きょうの からだことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '腰が抜ける', { size: 64, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'びっくりすると本当に腰がとれるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(shockBurstIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 220, 815, { s: 0.48, start: cue(2) - 0.35, side: 'right' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「こしが ぬける」は どんな ようす？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ベルトがゆるんで抜ける', sub: 'するっと ぬけちゃう？', icon: looseBeltIcon(0, -48, 0.98) },
      { n: '2', title: '立てないほどすごく驚く', sub: 'ちから が ふっと ぬける！', icon: shockBurstIcon(0, -48, 0.98) },
      { n: '3', title: 'ダンスがとても上手になる', sub: 'くるくる おどれるの？', icon: danceNoteIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：足や腰の「力」がふっと抜ける（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('驚きすぎると、足や腰の「力」がふっと抜けちゃう！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('びっくりしてドキッ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        shockBurstIcon(0, -14, 1.42) +
        text(0, 92, '足や腰から「力」が抜けてへたり込む', { size: 26, w: 900, fill: C.ink }) +
        text(0, 140, 'きゅうな おおきな おと に おどろく と ちから が ぬけるね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('抜けるのは「力」のこと！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        sitPlopIcon(0, -14, 1.42) +
        text(0, 92, 'すごく驚くたとえなんだよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'こし が とれる わけ じゃ なくて ちから が ぬけるんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：うれしいサプライズでも使える（surprise） ----------
SCENES.push({
  id: 'surprise',
  draw(t) {
    let o = paperBg();
    o += pop(badge('こわい時だけじゃない！うれしいサプライズでも使えるよ', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① うれしいびっくりでもOK！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        surpriseGiftIcon(0, -14, 1.42) +
        text(0, 92, '大サプライズに「腰が抜けた！」', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'うれしい おどろき の とき にも つかえる ことば だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 驚きの大きさがパッと伝わる', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        shockBurstIcon(0, -14, 1.42) +
        text(0, 92, 'びっくり度合いがよく分かるね！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '「こしが ぬけるほど おどろいた！」と つたえて みよう', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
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
        g(badge('「腰が低い」＝丁寧でやさしい人', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        politeBowIcon(0, -16, 1.42) +
        text(0, 92, '謙虚でていねいな姿勢のたとえ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'やさしい ひと を「こし が ひくい」と ほめるんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「腰が重い」＝なかなか動かない', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        sitPlopIcon(0, -16, 1.42) +
        text(0, 92, '腰の言葉はまだまだいっぱい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'こし の うごき で ひと の ようす を あらわすんだね', { size: 21, w: 700, fill: C.muted });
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
        shockBurstIcon(-425, 0, 0.88) +
        text(70, 4, '「びっくり しすぎて たてない ほど おどろく」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['足腰の「力」が抜ける', C.accent],
        ['サプライズでも使える', C.blueUi],
        ['腰が低い・腰が重い', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'さいきん びっくり した ことを かぞくに はなそう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          surpriseGiftIcon(0, -56, 1.32) +
          text(0, 62, '① びっくり話をシェアしよう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'さいきん おどろいた できごと は あったかな？', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          shockBurstIcon(0, -56, 1.32) +
          text(0, 62, '② みんなで楽しく笑い合おう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'たのしい びっくり ばなし で もりあがるよ！', { size: 22, w: 700, fill: C.muted });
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
