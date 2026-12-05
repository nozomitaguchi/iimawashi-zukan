// ------------------------------------------------------------
// 肩の荷が下りる
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function furoshikiBundleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="8" rx="34" ry="26" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -10 -16 L -22 -32 L -4 -22 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 10 -16 L 22 -32 L 4 -22 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-18" r="8" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-12" cy="8" r="4" fill="#fffaf0"/><circle cx="12" cy="12" r="4" fill="#fffaf0"/><circle cx="2" cy="0" r="4" fill="#fffaf0"/>
  </g>`;
}

function schoolBagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-26" width="52" height="58" rx="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -26 -4 H 26" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-6" y="-4" width="12" height="14" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -14 -26 Q 0 -40 14 -26" fill="none" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function reliefSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="30" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -14 -6 Q -9 -12 -4 -6 M 4 -6 Q 9 -12 14 -6" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M -8 8 Q 0 16 8 8" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M 28 -18 Q 38 -24 44 -14 M 30 -6 Q 40 -8 44 0" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function shoulderTapIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="-14" r="16" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -32 32 Q -10 4 14 32 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <line x1="18" y1="-26" x2="6" y2="6" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="22" cy="-26" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function balanceScaleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-26" x2="0" y2="28" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <line x1="-24" y1="28" x2="24" y2="28" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <line x1="-36" y1="-16" x2="36" y2="-28" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -46 6 H -26 L -36 -16 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 26 -6 H 46 L 36 -28 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
  </g>`;
}

function breatheSparkleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 -6 Q -12 -22 12 -6 T 38 -6" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -30 10 Q -8 -4 14 10 T 34 10" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-24" cy="-22" r="5" fill="${C.gold}"/>
    <circle cx="24" cy="-24" r="5.5" fill="${C.gold}"/>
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
      g(badge('きょうの いいまわし', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '肩の荷が下りる', { size: 70, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'ランドセルじゃない「にもつ」って なに？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(furoshikiBundleIcon(0, 6, 1.06), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「かたの にが おりる」は どんな きもち？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おもい カバンを 忘れた', sub: 'あれ？ どこに置いた？', icon: schoolBagIcon(0, -48, 0.96) },
      { n: '2', title: '役目が 終わって ホッ！', sub: 'しんぱい が ふっと軽く', icon: reliefSmileIcon(0, -50, 0.98) },
      { n: '3', title: 'かたこりが なおった', sub: 'トントン マッサージ？', icon: shoulderTapIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 29, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：重い荷物を下ろすホッ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おもい にもつを 下ろした みたいに、ふわりと ホッとする！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ずっしり おもい にもつ', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        furoshikiBundleIcon(0, -14, 1.32) +
        text(0, 92, 'かついで あるくのは たいへん！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ドキドキ や だいじな やくめ は 重い 荷物みたい', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('どさっと 下ろして あんしん！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        reliefSmileIcon(0, -14, 1.32) +
        text(0, 92, 'からだが ふわりと 軽くなる！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'やりとげた あとの ホッとする 気もちの たとえだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：がんばった自分をほめよう（relief） ----------
SCENES.push({
  id: 'relief',
  draw(t) {
    let o = paperBg();
    o += pop(badge('かたの にが おりるのは、それだけ がんばった しょうこ！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① おつかい・はっぴょうかい', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        breatheSparkleIcon(0, -14, 1.32) +
        text(0, 92, 'ぶじに おわって ふぅ〜っと 一息！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ドキドキ しながら いっしょうけんめい やりとげたね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② じぶんを いっぱい ほめよう', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        reliefSmileIcon(0, -14, 1.32) +
        text(0, 92, 'がんばった あとの ホッは 格別！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, '「よく やったね！」って じぶん に 声をかけよう', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 34 });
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
        g(badge('はんたい「肩の荷が重い」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        balanceScaleIcon(0, -18, 1.32) +
        text(0, 92, 'だいじな 役目で きんちょう する時！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, '重い（プレッシャー）⇔ 下りる（安心）が セットだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしの 運びかた から！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        furoshikiBundleIcon(0, -16, 1.32) +
        text(0, 92, 'むかしは 荷物を かたに かついだ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'てんびん棒や 風呂敷を かついだ 暮らしの 知恵だよ', { size: 22, w: 700, fill: C.muted });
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
        reliefSmileIcon(-425, 0, 0.85) +
        text(70, 4, '「しんぱいや やくめが おわって ホッとする」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['重い荷物を下ろす安心', C.accent],
        ['がんばった証', C.blueUi],
        ['反対は「肩の荷が重い」', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'がんばりおえたら、大きく しんこきゅう して じぶんを ほめよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          breatheSparkleIcon(0, -56, 1.25) +
          text(0, 62, '① 大きく 深呼吸しよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ふぅ〜っと 息を はくと かたが ふわっと 軽いよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          reliefSmileIcon(0, -56, 1.25) +
          text(0, 62, '② 肩をポンポン労わろう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, '「よく がんばった！」と じぶんを ほめてあげてね', { size: 22, w: 700, fill: C.muted });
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
