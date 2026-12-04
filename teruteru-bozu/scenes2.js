// ------------------------------------------------------------
// てるてるぼうずのひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function teruteruIcon(x, y, s = 1, smile = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-54" x2="0" y2="-36" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -18 -2 L -34 40 Q -16 32 0 42 Q 16 32 34 40 L 18 -2 Z" fill="#fff" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-16" r="24" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-18" y="2" width="36" height="9" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    ${smile ? `<circle cx="-8" cy="-18" r="3" fill="#4a3529"/><circle cx="8" cy="-18" r="3" fill="#4a3529"/><path d="M -7 -10 Q 0 -3 7 -10" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>` : ''}
  </g>`;
}

function sunBrightIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="26" fill="${C.yellow}" stroke="${C.redUi}" stroke-width="5"/>
    <path d="M 0 -46 V -34 M 0 34 V 46 M -46 0 H -34 M 34 0 H 46 M -32 -32 L -24 -24 M 24 24 L 32 32 M 32 -32 L 24 -24 M -24 24 L -32 32" stroke="${C.redUi}" stroke-width="5.5" stroke-linecap="round"/>
  </g>`;
}

function shyFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="34" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-12" cy="-6" r="4" fill="#4a3529"/><circle cx="12" cy="-6" r="4" fill="#4a3529"/>
    <circle cx="-20" cy="4" r="7" fill="${C.redUi}" opacity="0.55"/><circle cx="20" cy="4" r="7" fill="${C.redUi}" opacity="0.55"/>
    <path d="M -8 10 Q 0 16 8 10" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function rainCloudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 8 C -48 8 -48 -14 -30 -16 C -26 -34 4 -38 14 -20 C 36 -22 46 8 28 8 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -20 20 L -24 34 M 0 20 L -4 34 M 20 20 L 16 34" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function broomDollIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="-16" r="18" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -28 34 L -10 2 L 8 34 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="12" y1="-26" x2="32" y2="26" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 22 24 L 44 20 L 40 38 L 22 36 Z" fill="${C.yellow}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function upsideDownTeruIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(180)">
    ${teruteruIcon(0, 0, 1, false)}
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
      text(-40, 14, 'てるてるぼうず の ひみつ', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして はれを ねがう おにんぎょう なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(teruteruIcon(0, 0, 1.05, true), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「てるてるぼうず」の「てるてる」の いみは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'はずかしくて てれる', sub: 'かぜに ゆれて てれちゃう？', icon: shyFaceIcon(0, -52, 1.02) },
      { n: '2', title: 'あめの おとの こと', sub: 'ぽつぽつ ふる おと？', icon: rainCloudIcon(0, -52, 1.02) },
      { n: '3', title: 'おひさまが てる こと', sub: 'ぴかぴか かがやく たいよう！', icon: sunBrightIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 34, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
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

// ---------- 4. 由来：照る＋坊主（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「照る（おひさま）」＋「坊主（まるいあたま）」が ゆらい！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('「てるてる」＝ 照る（てる）', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sunBrightIcon(0, -22, 1.32) +
        text(0, 88, 'おひさまが ぴかぴか かがやく こと！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, '「あした も はれます ように」の ねがい', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「ぼうず」＝ まるい おにんぎょう', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        teruteruIcon(0, -22, 1.32, true) +
        text(0, 88, 'えどじだい から つづく お天気ねがい！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'つるんと まるい あたま の かわいい すがた', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. つくりかたとならわし（custom） ----------
SCENES.push({
  id: 'custom',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかし の ならわし：はれてから かお を かく！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ねがう とき（まえの ひ）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        teruteruIcon(0, -20, 1.35, false) +
        text(0, 88, 'しろい かみ や ぬの を まるめて つるす', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'はじめ は かお を かかない ことも あったよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('はれた とき（おれい）', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        teruteruIcon(0, -20, 1.35, true) +
        text(0, 88, '「ありがとう！」と ニコニコの かおを かく', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'おひさま を よんで くれた おれい の しるし！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('ちゅうごく の「掃晴娘（そうせいじょう）」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        broomDollIcon(0, -20, 1.38) +
        text(0, 92, 'ほうき で あまぐも を はきだす お人形！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'にほん に つたわって てるてるぼうず に なった説', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('さかさま に つるすと…！？', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        upsideDownTeruIcon(0, -18, 1.30) +
        text(0, 92, 'あめ を ねがう「ふれふれぼうず」！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, 'あめ が ほしい とき の さかさま バージョンも！', { size: 24, w: 700, fill: C.muted });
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
        sunBrightIcon(-425, 0, 0.85) +
        text(70, 4, '「おひさまが ぴかぴか てる こと」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['照る＋まるい坊主', C.accent],
        ['晴れたらお礼の笑顔', C.blueUi],
        ['さかさまは雨ねがい', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'つぎ の おでかけ の まえに、かぞく で てるてるぼうず を つくってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          teruteruIcon(0, -64, 1.25, true) +
          text(0, 62, '① かみや ティッシュ で つくろう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'リボン や わごむ で むすぶ と かんたん！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sunBrightIcon(0, -64, 1.25) +
          text(0, 62, '② はれたら「ありがとう！」', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'おそら を みあげる のが たのしく なるよ！', { size: 25, w: 700, fill: C.muted });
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
