// ------------------------------------------------------------
// 耳が痛い
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function earOuchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -8 -22 C 12 -26 22 -8 16 10 C 12 22 0 26 -8 18 C -14 12 -10 2 -4 0 C 2 -2 4 -10 -4 -12" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -22 -14 L -14 -8 M -24 2 L -16 2 M -20 16 L -12 10" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function loudSpeakerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -4 L 4 -18 V 18 L -22 4 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 12 -12 Q 22 0 12 12 M 20 -18 Q 32 0 20 18" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function pullEarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-6" cy="0" rx="14" ry="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 10 0 H 26 M 20 -7 L 27 0 L 20 7" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function stepUpStairsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 20 H -10 V 6 H 6 V -8 H 24 V -20" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="-20" r="6" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function earNewsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-18" width="48" height="36" rx="6" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="3.5"/>
    <line x1="-14" y1="-6" x2="14" y2="-6" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <line x1="-14" y1="6" x2="8" y2="6" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function tidyBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-8" width="48" height="30" rx="6" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <circle cx="-8" cy="-14" r="7" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="4" y="-20" width="12" height="12" rx="2" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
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
      text(-45, 14, '耳が痛い', { size: 66, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, '本当に耳がズキズキ痛くなるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(earOuchIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「みみが いたい」は どんな きもち？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '大きな音を聞いてびっくり', sub: 'ドーンと おおきな おと？', icon: loudSpeakerIcon(0, -48, 0.98) },
      { n: '2', title: '弱みを言われてギクッとする', sub: 'うっ、あたってる…！', icon: earOuchIcon(0, -48, 0.98) },
      { n: '3', title: '耳を長く引っ張られた', sub: 'びよーんと のびた？', icon: pullEarIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：ズバリ言われて心がチクッとギクッ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('自分でも気づいている弱みを言われると、心がギクッ！', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('聞くのがちょっとつらい…！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        earOuchIcon(0, -14, 1.42) +
        text(0, 92, '耳がチクッと痛むみたいな気持ち', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '「ダメだったな」と おもう こと を いわれる と ドキッ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ズバリ当たっているから！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        tidyBoxIcon(0, -14, 1.42) +
        text(0, 92, '弱みをつかれた時のたとえだよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'びょうき じゃ なくて こころ の サイン の ことば なんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：ギクッとしたらステップアップのチャンス（grow） ----------
SCENES.push({
  id: 'grow',
  draw(t) {
    let o = paperBg();
    o += pop(badge('耳が痛い時は「気づけた！」という成長のチャンス！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 自分で気づいているいいサイン', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        earOuchIcon(0, -14, 1.42) +
        text(0, 92, 'ギクッとできるのはえらいこと！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'なおしたい ところ に じぶん で きづけて いるんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 「次は直そう！」で前向きに！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        stepUpStairsIcon(0, -14, 1.42) +
        text(0, 92, '一歩ステップアップできるよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'まえ を むいて なおせば もう みみ は いたく ないよ！', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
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
        g(badge('「耳にはさむ」＝ちらっと聞く！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        earNewsIcon(0, -16, 1.42) +
        text(0, 92, 'ニュースをそっと耳にはさむ！？', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ちらっと きいた はなし を たとえた おもしろい ことば だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「耳が早い」＝情報通の人！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        stepUpStairsIcon(0, -16, 1.42) +
        text(0, 92, '耳の言葉はまだまだいっぱい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'じょうほう を すぐ しる ひと を「みみ が はやい」と いうよ', { size: 20, w: 700, fill: C.muted });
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
        earOuchIcon(-425, 0, 0.88) +
        text(70, 4, '「じぶんの よわみを いわれて ギクッとする」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ズバリ言われてギクッ', C.accent],
        ['成長のいいサイン', C.blueUi],
        ['耳にはさむ・耳が早い', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'にがてな おかたづけを、きょうは さきに やってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          tidyBoxIcon(0, -56, 1.32) +
          text(0, 62, '① 苦手なことを先にやろう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'いわれる まえ に できたら かっこいい よ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          stepUpStairsIcon(0, -56, 1.32) +
          text(0, 62, '② ニコニコ自信まんまんに！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'さき に すませて げんき いっぱい あそぼうね！', { size: 22, w: 700, fill: C.muted });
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
