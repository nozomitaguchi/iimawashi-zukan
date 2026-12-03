// ------------------------------------------------------------
// ゆびきりげんまんのひみつ（No.043）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function pinkyLinkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="52" fill="${C.redSoft}"/>
    <path d="M -42 12 C -26 12 -18 -14 -4 -14 C 10 -14 10 12 -2 12" fill="none" stroke="#f2b88d" stroke-width="16" stroke-linecap="round"/>
    <path d="M -42 12 C -26 12 -18 -14 -4 -14 C 10 -14 10 12 -2 12" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M 42 12 C 26 12 18 -14 4 -14 C -10 -14 -10 12 2 12" fill="none" stroke="#ffd4b2" stroke-width="16" stroke-linecap="round"/>
    <path d="M 42 12 C 26 12 18 -14 4 -14 C -10 -14 -10 12 2 12" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M 0 -22 C -14 -34 -16 -46 -6 -48 C -2 -49 0 -44 0 -42 C 0 -44 2 -49 6 -48 C 16 -46 14 -34 0 -22 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function fistIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-26" width="72" height="58" rx="18" fill="#f7c89c" stroke="#4a3529" stroke-width="5"/>
    <path d="M -18 -26 V 2 M 0 -26 V 2 M 18 -26 V 2" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <rect x="-30" y="2" width="46" height="18" rx="9" fill="#f7c89c" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -50 -36 L -38 -26 M 50 -36 L 38 -26 M 0 -46 V -34" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function sunSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="34" fill="${C.yellow}" stroke="#4a3529" stroke-width="5"/>
    <path d="M 0 -48 V -40 M 0 40 V 48 M -48 0 H -40 M 40 0 H 48 M -34 -34 L -28 -28 M 34 -34 L 28 -28 M -34 34 L -28 28 M 34 34 L 28 28" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-11" cy="-5" r="4" fill="#4a3529"/><circle cx="11" cy="-5" r="4" fill="#4a3529"/>
    <path d="M -12 8 Q 0 18 12 8" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function manjuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="24" rx="50" ry="12" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -38 20 C -38 -24 38 -24 38 20 Z" fill="#f2d6a2" stroke="#4a3529" stroke-width="5"/>
    <path d="M -12 -4 Q 0 -10 12 -4" fill="none" stroke="#8a5a32" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-8" cy="4" r="3" fill="#8a5a32"/><circle cx="8" cy="4" r="3" fill="#8a5a32"/>
  </g>`;
}

function pufferFishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="#f2d694" stroke="#4a3529" stroke-width="5"/>
    <path d="M -36 0 L -50 -10 M -26 -26 L -38 -36 M 0 -36 V -48 M 26 -26 L 38 -36 M 36 0 L 50 -10 M -26 26 L -38 36 M 26 26 L 38 36" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-12" cy="-6" r="5" fill="#4a3529"/><circle cx="12" cy="-6" r="5" fill="#4a3529"/>
    <circle cx="0" cy="8" r="5" fill="${C.redUi}"/>
  </g>`;
}

function promiseBadgeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="46" fill="${C.yellow}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -20 4 L -4 20 L 24 -16" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -18 42 L -28 66 L -8 56 L 0 68 L 8 56 L 28 66 L 18 42" fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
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
      g(badge('きょうの ことば', { fill: C.gold, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-120, 14, 'ゆびきり', { size: 78, w: 900, fill: C.ink, ls: 0.04 }) +
      text(185, 14, 'げんまん', { size: 82, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '「げんまん」って じつは どんな いみ なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(pinkyLinkIcon(0, 0, 1.0), { x: 1430, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1570, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ゆびきりげんまん」の「げんまん」って なに？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ゲンコツ 1まんかい！', sub: 'こぶしで 1まんかい たたく？', icon: fistIcon(0, -52, 1.05) },
      { n: '2', title: 'げんき まんてん！', sub: 'いっぱい あそぶ こと？', icon: sunSmileIcon(0, -52, 1.02) },
      { n: '3', title: 'まんじゅう 1まんこ！', sub: 'おかしを たべる やくそく？', icon: manjuIcon(0, -52, 1.02) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.gold : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.gold : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 36, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.gold });
    }
    return o;
  }
});

// ---------- 4. 由来：拳万（genman） ----------
SCENES.push({
  id: 'genman',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「拳（げん＝ゲンコツ）」＋「万（まん＝1まんかい）」！', { fill: C.redUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
        g(badge('かんじ「拳万（げんまん）」', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        fistIcon(-150, -22, 1.05) +
        text(-45, -22, '×', { size: 52, w: 900, fill: C.ink }) +
        g(badge('10,000かい！', { fill: C.redUi, size: 38, pad: 28 }), { x: 125, y: -22 }) +
        text(0, 88, 'ゲンコツ 1まんかい されてもいい！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'それくらい「ぜったい まもるよ！」の ちかい', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おまじない の うた！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        promiseBadgeIcon(0, -28, 1.15) +
        text(0, 88, 'ほんとうに たたく わけじゃないよ', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'やくそくを だいじに する やさしい おまじない！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 小指のやくそく（pinky） ----------
SCENES.push({
  id: 'pinky',
  draw(t) {
    let o = paperBg();
    o += pop(badge('どうして いちばん ちいさい「こゆび」で やくそく するの？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('かぎ みたいに ぎゅっ！', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        pinkyLinkIcon(0, -22, 1.32) +
        text(0, 88, 'こゆび どうしが しっかり つながる', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'こころと こころを むすぶ しるし なのさ！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('せかいにも おなじ しゅうかん！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('Pinky Promise !', { fill: C.accent, size: 42, pad: 36 }), { x: 0, y: -22 }) +
        text(0, 88, 'えいごでも「ピンキー・プロミス」', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'せかいの こどもも こゆびで やくそく するよ！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.50, start: cue(2) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('うみの ハリセンボン じゃない！？', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        pufferFishIcon(-30, -22, 1.25) +
        cross(95, -22, 0.65, C.redUi) +
        text(0, 92, 'おさかなの 名前 じゃないんだよ！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'おなじ ひびき だけど じつは べつの ことば', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('1000ぼんの はりの たとえ！', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        promiseBadgeIcon(0, -28, 1.15) +
        text(0, 92, 'それくらい やくそく は たいせつ！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしの ひとが やくそくを だいじにした あかし', { size: 24, w: 700, fill: C.muted });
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
        text(-565, 4, '1', { size: 58, w: 900, fill: '#fff' }) +
        fistIcon(-425, 0, 0.85) +
        text(70, 4, 'ゲンコツを 1まんかい される こと！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['拳万＝ゲンコツ1万回', C.accent],
        ['こゆびで 心をつなぐ', C.blueUi],
        ['やくそくを 守ろう', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.gold, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちの ひとや ともだちと、やくそくを 1つ まもってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          pinkyLinkIcon(0, -64, 1.15) +
          text(0, 62, '① ちいさな やくそくを きめよう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'おかたづけ や じかん を きめてみよう！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          promiseBadgeIcon(0, -70, 1.05) +
          text(0, 62, '② まもれたら ハイタッチ！', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'しんらい が どんどん ふえていくよ！', { size: 25, w: 700, fill: C.muted });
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
    out += g(badge(EPISODE_NO + ' ｜ ' + TOPIC, { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
