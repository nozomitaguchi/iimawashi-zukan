// ------------------------------------------------------------
// すみませんのひみつ（No.045）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function threeBubblesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-56" y="-44" width="60" height="32" rx="14" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4"/>
    <text x="-26" y="-23" font-size="16" font-weight="900" fill="${C.redUi}" text-anchor="middle">ごめん</text>
    <rect x="-4" y="-12" width="64" height="32" rx="14" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4"/>
    <text x="28" y="9" font-size="15" font-weight="900" fill="${C.accent}" text-anchor="middle">ありがと</text>
    <rect x="-46" y="18" width="62" height="32" rx="14" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4"/>
    <text x="-15" y="39" font-size="16" font-weight="900" fill="${C.blueUi}" text-anchor="middle">あのね</text>
  </g>`;
}

function cornerHideIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 38 V -36 H 38" fill="none" stroke="#8a6c4e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-12" cy="14" r="24" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-19" cy="10" r="3.5" fill="#4a3529"/><circle cx="-5" cy="10" r="3.5" fill="#4a3529"/>
    <path d="M -18 22 Q -12 18 -6 22" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function calmHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="50" fill="${C.greenSoft}"/>
    <path d="M 0 30 C -40 4 -46 -30 -20 -38 C -6 -42 0 -28 0 -20 C 0 -28 6 -42 20 -38 C 46 -30 40 4 0 30 Z"
      fill="${C.accent}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -14 -4 L -2 8 L 18 -14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function inkStoneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-12" width="92" height="50" rx="12" fill="#4a4e54" stroke="#222" stroke-width="4.5"/>
    <ellipse cx="-6" cy="12" rx="30" ry="14" fill="#1e2024"/>
    <rect x="8" y="-44" width="22" height="44" rx="4" transform="rotate(14 19 -22)" fill="#2b2e33" stroke="#111" stroke-width="4"/>
  </g>`;
}

function magicWandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-38" y1="36" x2="12" y2="-14" stroke="#7a5a3a" stroke-width="11" stroke-linecap="round"/>
    <polygon points="22,-42 28,-22 48,-22 32,-10 38,10 22,-2 6,10 12,-10 -4,-22 16,-22"
      fill="${C.yellow}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="-18" cy="-26" r="5" fill="${C.blueUi}"/><circle cx="44" cy="20" r="5" fill="${C.redUi}"/>
  </g>`;
}

function thankFlowerIcon(x, y, s = 1) {
  let o = `<g transform="translate(${x} ${y}) scale(${s})">`;
  for (let i = 0; i < 6; i++) {
    const a = i * 60;
    o += `<ellipse cx="0" cy="-28" rx="14" ry="20" transform="rotate(${a})" fill="${i % 2 === 0 ? '#f7b2b7' : C.redSoft}" stroke="#4a3529" stroke-width="4"/>`;
  }
  o += `<circle cx="0" cy="0" r="18" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5"/>`;
  o += `<circle cx="-6" cy="-3" r="3" fill="#4a3529"/><circle cx="6" cy="-3" r="3" fill="#4a3529"/>`;
  o += `<path d="M -6 5 Q 0 11 6 5" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
  o += `</g>`;
  return o;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1160, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-120, -42, 'す', { size: 28, w: 700, fill: C.muted }) +
      text(-120, 18, '済', { size: 86, w: 900, fill: C.accent }) +
      text(58, 22, 'みません', { size: 74, w: 900, fill: C.ink, ls: 0.04 }) +
      text(0, 108, 'どうして「ありがとう」の ときにも つかうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(threeBubblesIcon(0, 0, 1.10), { x: 1415, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1565, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「すみません」の「すみ（すむ）」の いみは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'すみっこに かくれる', sub: 'へやの すみに ちょこん？', icon: cornerHideIcon(0, -52, 1.05) },
      { n: '2', title: 'きもちが おちつく', sub: 'きちんと おわる こと！', icon: calmHeartIcon(0, -54, 0.96) },
      { n: '3', title: 'くろい すみを する', sub: 'しゅうじの すみ の こと？', icon: inkStoneIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：済みません（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「済む（おちつく）」＋「ません」＝ きもちが おさまらない！', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('かんじ「済む（すむ）」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        calmHeartIcon(0, -22, 1.25) +
        text(0, 88, 'おわる・きもちが おちつく', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, '「しゅくだいが すんだ」の「すむ」と おなじ！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('「すみません」に なると…', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        threeBubblesIcon(0, -22, 1.35) +
        text(0, 88, '「このままじゃ きが すまない！」', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'あいてへの やさしい きづかい が こもってるよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.50, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 3つのつかいかた（uses） ----------
SCENES.push({
  id: 'uses',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ひとことで 3つの ばめん に つかえる！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const items = [
      { title: '① あやまる とき', sub: 'まちがえて もうしわけない！', col: C.redUi, bg: C.redSoft, tag: 'ごめんね', st: 0.45 },
      { title: '② おれいの とき', sub: 'おれいを いわなきゃ きがすまない！', col: C.accent, bg: C.greenSoft, tag: 'ありがとう', st: cue(0) + 1.8 },
      { title: '③ よびかける とき', sub: 'ちょっと おせわを かけます！', col: C.blueUi, bg: C.blueSoft, tag: 'あのね！', st: cue(1) - 0.1 },
    ];
    items.forEach((it, i) => {
      const k = back(clamp((t - it.st) / 0.52));
      if (k <= 0.01) return;
      const body = card(460, 365, { fill: it.bg, stroke: it.col, sw: 5 }) +
        g(badge(it.title, { fill: it.col, size: 28, pad: 22 }), { x: 0, y: -125 }) +
        g(badge(it.tag, { fill: '#fff', color: it.col, size: 40, pad: 34 }), { x: 0, y: -16 }) +
        text(0, 102, it.sub, { size: 25, w: 900, fill: C.ink });
      o += g(body, { x: 430 + i * 530, y: 420, s: k });
    });

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('えいご だと 3つの ことば！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('Sorry（ごめんね）', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -62 }) +
        g(badge('Thank you（ありがとう）', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: 12 }) +
        g(badge('Excuse me（あのね）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: 86 }) +
        text(0, 152, 'ばめん に あわせて べつの ことば を つかうよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('にほんご の まほうのことば！', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        magicWandIcon(0, -24, 1.35) +
        text(0, 92, 'ひとことで 3つの きもち！', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'がいこくの ひとも びっくりする べんりな 言葉だよ', { size: 24, w: 700, fill: C.muted });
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
        calmHeartIcon(-425, 0, 0.72) +
        text(70, 4, 'きもちが おちついて、きちんと おわる こと！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['済む＝おちつく', C.accent],
        ['3つの場面で使える', C.blueUi],
        ['まほうの日本語', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.gold, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'うれしい ときは、ニコッと「ありがとう！」を つたえてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          thankFlowerIcon(0, -64, 1.25) +
          text(0, 62, '① ニコッと「ありがとう！」', { size: 35, w: 900, fill: C.ink }) +
          text(0, 118, 'うれしい きもちが まっすぐ とどくよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          threeBubblesIcon(0, -64, 1.20) +
          text(0, 62, '② ばめんで つかいわけよう', { size: 35, w: 900, fill: C.ink }) +
          text(0, 118, 'あやまる・よぶ・おれい、どれも たいせつだね！', { size: 24, w: 700, fill: C.muted });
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
