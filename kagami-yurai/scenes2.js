// ------------------------------------------------------------
// かがみのひみつ（No.046）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function handMirrorIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-8" y="24" width="16" height="34" rx="7" fill="${C.gold}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-10" r="38" fill="${C.gold}" stroke="#4a3529" stroke-width="5"/>
    <circle cx="0" cy="-10" r="28" fill="#d9f0fa" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -14 -24 L 4 -6 M -6 -28 L 12 -10" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
    <circle cx="28" cy="-36" r="5" fill="${C.yellow}"/>
  </g>`;
}

function waterMirrorIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="56" ry="26" fill="#9bd4f0" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="14" rx="38" ry="14" fill="none" stroke="#fff" stroke-width="3" opacity="0.7"/>
    <circle cx="0" cy="-24" r="18" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="14" rx="18" ry="8" fill="${C.yellow}" opacity="0.7"/>
  </g>`;
}

function bronzeMirrorIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="44" fill="#d9a86c" stroke="#4a3529" stroke-width="5"/>
    <circle cx="0" cy="0" r="32" fill="#f3d49b" stroke="#8a5a32" stroke-width="4"/>
    <circle cx="0" cy="0" r="10" fill="#d9a86c" stroke="#8a5a32" stroke-width="3.5"/>
    <path d="M -18 -20 L -6 -8 M -10 -24 L 2 -12" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.8"/>
  </g>`;
}

function kagamiMochiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-48" y="24" width="96" height="16" rx="5" fill="#d9a86c" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="12" rx="44" ry="18" fill="#fffaf0" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="-12" rx="30" ry="14" fill="#fffaf0" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-32" r="13" fill="#f08c2e" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="9" cy="-42" rx="9" ry="4" transform="rotate(-24 9 -42)" fill="#3f8f4a"/>
  </g>`;
}

function biteFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="38" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-12" cy="-10" r="4.5" fill="#4a3529"/><circle cx="12" cy="-10" r="4.5" fill="#4a3529"/>
    <ellipse cx="0" cy="12" rx="18" ry="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -12 4 L -6 10 L 0 4 L 6 10 L 12 4" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function crouchLookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="-16" r="18" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -26 2 Q -38 26 -14 32 H 20" fill="none" stroke="#4a3529" stroke-width="8" stroke-linecap="round"/>
    <circle cx="24" cy="16" r="14" fill="#d9f0fa" stroke="#4a3529" stroke-width="4"/>
    <path d="M -2 -10 L 12 2" stroke="${C.gold}" stroke-width="4" stroke-dasharray="5 5"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1160, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.ochre, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(0, -44, 'か が み', { size: 28, w: 700, fill: C.muted, ls: 0.14 }) +
      text(0, 18, '鏡', { size: 92, w: 900, fill: C.accent }) +
      text(0, 108, 'むかしは「かげを みる」どうぐ だったの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(handMirrorIcon(0, 0, 1.05), { x: 1415, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1560, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「かがみ」は もともと どんな ことば？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'かげみ（影見）', sub: 'ひかりや すがたを みる！', icon: handMirrorIcon(0, -52, 0.96) },
      { n: '2', title: 'かおがみ', sub: 'かおを がぶっと みる？', icon: biteFaceIcon(0, -52, 1.02) },
      { n: '3', title: 'かがみみ', sub: 'かがんで のぞきこむ？', icon: crouchLookIcon(0, -52, 1.05) },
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
        text(0, 62, c.title, { size: 38, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：影見（kagemi） ----------
SCENES.push({
  id: 'kagemi',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「かげ（光・すがた）」＋「み（見る）」＝「かげみ」→「かがみ」！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしの「かげ（影）」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        handMirrorIcon(0, -20, 1.25) +
        text(0, 88, 'ひかり や うつった すがた！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'くろい かげ だけじゃ なかったんだよ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おとが かわって へんしん！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('かげみ', { fill: C.ochre, size: 42, pad: 32 }), { x: -155, y: -22 }) +
        arrow(-50, -22, 50, -22, { color: C.accent, width: 10, head: 22 }) +
        g(badge('かがみ', { fill: C.accent, size: 42, pad: 32 }), { x: 155, y: -22 }) +
        text(0, 88, 'いいやすい おとに かわったよ', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'すがたを うつして みる だいじな どうぐ！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.50, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 昔の水鏡と銅鏡（ancient） ----------
SCENES.push({
  id: 'ancient',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ガラスが なかった むかしは なにを かがみ に したの？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('① しずかな「みずかがみ」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        waterMirrorIcon(0, -22, 1.32) +
        text(0, 88, 'いけ や おけ の みずに うつす！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'しぜん の みずが いちばん さいしょの かがみ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
        g(badge('② ピカピカの「どうきょう」', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        bronzeMirrorIcon(0, -22, 1.32) +
        text(0, 88, 'まるい どう（銅）の いたを みがく！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'きんぞくを ピカピカにして たからものに したよ', { size: 24, w: 700, fill: C.muted });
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
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('むかしの まるい かがみ', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        bronzeMirrorIcon(0, -22, 1.38) +
        text(0, 92, 'まるくて だいじな たからもの！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'かみさまが やどる と しんじられて いたよ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('おしょうがつの「かがみもち」！', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        kagamiMochiIcon(0, -22, 1.38) +
        text(0, 92, 'まるい かがみに にているから！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'おもち と かがみ が つながって いたんだね！', { size: 25, w: 700, fill: C.muted });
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
        handMirrorIcon(-425, 0, 0.78) +
        text(70, 4, 'かげ（すがた）を みる「かげみ」でした！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['影見→かがみ', C.accent],
        ['水鏡と銅鏡', C.blueUi],
        ['かがみもちの由来', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かがみの まえで、とびきりの えがお を つくってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          handMirrorIcon(0, -64, 1.15) +
          text(0, 62, '① ニコニコ えがお で チェック！', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'かがみの じぶんも にっこり してくれるよ', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          waterMirrorIcon(0, -64, 1.25) +
          text(0, 62, '② みずたまり の「みずかがみ」', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'そらや くもが うつるか のぞいてみよう！', { size: 25, w: 700, fill: C.muted });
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
