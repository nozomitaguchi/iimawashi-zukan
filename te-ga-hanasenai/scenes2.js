// ------------------------------------------------------------
// 手が離せない
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function cookingPotIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-2" width="48" height="24" rx="6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -30 4 H -24 M 24 4 H 30" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M -10 -10 Q -6 -18 -10 -24 M 0 -12 Q 4 -20 0 -26 M 10 -10 Q 14 -18 10 -24" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function glueBottleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-14" y="-6" width="28" height="30" rx="5" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-10" y="-18" width="20" height="12" rx="3" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="9" r="5" fill="#fffaf0"/>
  </g>`;
}

function holdingHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-16" cy="-10" r="8" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="16" cy="-10" r="8" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -22 18 L -16 2 L 0 8 L 16 2 L 22 18" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function babyHugIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="8" rx="24" ry="15" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="0" cy="-6" r="13" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-4" cy="-7" r="2" fill="#4a3529"/>
    <circle cx="4" cy="-7" r="2" fill="#4a3529"/>
    <path d="M -3 -1 Q 0 3 3 -1" fill="none" stroke="${C.redUi}" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function patientClockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="23" fill="#fffaf0" stroke="${C.accent}" stroke-width="4"/>
    <line x1="0" y1="0" x2="0" y2="-13" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="10" y2="5" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#4a3529"/>
  </g>`;
}

function freeHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="24" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <path d="M -11 2 L -3 10 L 13 -8" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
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
      text(-45, 14, '手が離せない', { size: 64, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'ノリで手がくっついちゃったの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(cookingPotIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「てが はなせない」は どんな とき？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '作業がやめられず忙しい', sub: 'だいじな とちゅう！', icon: cookingPotIcon(0, -48, 0.98) },
      { n: '2', title: '手がノリでぺたっとくっついた', sub: 'ほんとに ベタベタ？', icon: glueBottleIcon(0, -48, 0.98) },
      { n: '3', title: '手をつないでお散歩中', sub: 'なかよし おさんぽ？', icon: holdingHandsIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：今すぐやめられない大事な作業中（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('お料理や抱っこなど、途中で止めると大変な作業中！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('おなべで料理中！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        cookingPotIcon(0, -14, 1.42) +
        text(0, 92, '手を止めると焦げちゃうよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'いますぐ はなせない だいじな とちゅう なんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('赤ちゃんを抱っこ中！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        babyHugIcon(0, -14, 1.42) +
        text(0, 92, '手を離すと危ない大事な時間！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'とちゅう で やめられない いそがしい じょうたい だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：待ってあげるやさしさ（wait） ----------
SCENES.push({
  id: 'wait',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「終わったら来てね！」と待ってあげたら素敵だね！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 少しだけ待ってあげよう！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        patientClockIcon(0, -14, 1.42) +
        text(0, 92, '「待ってるよ！」とやさしく！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'あいて の ようす を みて まてる の は すばらしいね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② おうちがもっとやさしくなる！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        freeHandsIcon(0, -14, 1.42) +
        text(0, 92, '待てることは大人の一歩だよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'おたがい に おもいあうと みんな が えがお に なるね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('終わって暇になる＝「手が空く」', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        freeHandsIcon(0, -16, 1.42) +
        text(0, 92, '休むことは「手を休める」！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'て の ことば で いそがしい か どう か が すぐ わかるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「手」の言葉は表現ゆたか！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        patientClockIcon(0, -16, 1.42) +
        text(0, 92, '暮らしのようすが一目で伝わる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おうち の なか で たくさん つかわれる みぢかな ことば だね', { size: 20, w: 700, fill: C.muted });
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
        cookingPotIcon(-425, 0, 0.88) +
        text(70, 4, '「いま やって いる ことが やめられず いそがしい」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['止められない作業中', C.accent],
        ['待ってあげる優しさ', C.blueUi],
        ['手が空く・手を休める', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'てが はなせない ときは「まって るよ！」と いおう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          patientClockIcon(0, -56, 1.32) +
          text(0, 62, '① 「待ってるよ！」と伝えよう', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'いそがしい とき に やさしく まって あげよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          freeHandsIcon(0, -56, 1.32) +
          text(0, 62, '② 「ありがとう！」とほめられる！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'きっと「たすかったよ！」と よろこんで もらえるよ！', { size: 22, w: 700, fill: C.muted });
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
