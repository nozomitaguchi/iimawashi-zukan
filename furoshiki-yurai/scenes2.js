// ------------------------------------------------------------
// ふろしきのひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function furoshikiBundleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 6 Q -44 42 0 42 Q 44 42 44 6 L 28 -18 H -28 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -22 -16 C -42 -42 -10 -46 -2 -20" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 22 -16 C 42 -42 10 -46 2 -20" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-16" r="10" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-18" cy="14" r="5" fill="#fffaf0" opacity="0.8"/><circle cx="16" cy="20" r="5" fill="#fffaf0" opacity="0.8"/><circle cx="4" cy="4" r="4" fill="#fffaf0" opacity="0.8"/>
  </g>`;
}

function bathTubIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-48" y="0" width="96" height="40" rx="8" fill="#d9a86c" stroke="#4a3529" stroke-width="5"/>
    <rect x="-52" y="-12" width="104" height="14" rx="5" fill="#c89250" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -22 -24 Q -28 -36 -18 -46 M 0 -26 Q -6 -38 4 -48 M 22 -24 Q 16 -36 26 -46" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function towelWashIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-28" width="80" height="58" rx="12" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <line x1="-40" y1="14" x2="40" y2="14" stroke="${C.blueUi}" stroke-width="6"/>
    <circle cx="28" cy="-30" r="11" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="-30" cy="-34" r="8" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
  </g>`;
}

function matClothIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-58,28 -32,-20 58,-20 32,28" fill="${C.redUi}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-12" cy="4" r="6" fill="#fffaf0" opacity="0.8"/><circle cx="14" cy="4" r="6" fill="#fffaf0" opacity="0.8"/>
    <ellipse cx="-14" cy="-30" rx="10" ry="6" fill="#f7c89c" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="14" cy="-28" rx="10" ry="6" fill="#f7c89c" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function shapesWrapIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-46" cy="8" r="24" fill="#63b56c" stroke="#4a3529" stroke-width="4"/>
    <path d="M -52 -14 Q -46 8 -52 30 M -40 -14 Q -46 8 -40 30" fill="none" stroke="#2d6e35" stroke-width="3.5"/>
    <rect x="-8" y="-32" width="22" height="64" rx="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-3" y="-42" width="12" height="14" rx="3" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="26" y="-8" width="42" height="40" rx="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <line x1="26" y1="12" x2="68" y2="12" stroke="${C.redUi}" stroke-width="5"/>
  </g>`;
}

function ecoGiftIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-20" width="88" height="60" rx="12" fill="${C.redSoft}" stroke="#4a3529" stroke-width="5"/>
    <line x1="-44" y1="10" x2="44" y2="10" stroke="${C.accent}" stroke-width="10"/>
    <line x1="0" y1="-20" x2="0" y2="40" stroke="${C.accent}" stroke-width="10"/>
    <path d="M 0 -20 C -26 -46 -32 -18 -6 -20 M 0 -20 C 26 -46 32 -18 6 -20" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-78, -42, 'ふ ろ', { size: 28, w: 700, fill: C.muted, ls: 0.12 }) +
      text(74, -42, 'し き', { size: 28, w: 700, fill: C.muted, ls: 0.12 }) +
      text(0, 18, '風呂敷', { size: 88, w: 900, fill: C.accent, ls: 0.12 }) +
      text(0, 108, 'どうして「おふろ の しきもの」って かくの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(furoshikiBundleIcon(0, 0, 1.05), { x: 1415, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：むかし おふろで「ふろしき」を なにに つかった？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ふくを つつんで しいた', sub: 'きがえ の しきもの に！', icon: furoshikiBundleIcon(0, -54, 0.98) },
      { n: '2', title: 'ゆぶねの ふた にした', sub: 'おゆが さめない ように？', icon: bathTubIcon(0, -52, 1.02) },
      { n: '3', title: 'からだを あらった', sub: 'ごしごし タオル がわり？', icon: towelWashIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 35, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：昔のお風呂屋さん（bath） ----------
SCENES.push({
  id: 'bath',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかし の おふろやさん で 2やく かつやく！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('① きものを キュッと つつむ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        furoshikiBundleIcon(0, -24, 1.32) +
        text(0, 88, 'じぶんの ふくが すぐ わかる！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ひとの きものと まちがえない ちえ だよ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('② あしの したに しいて きがえる！', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        matClothIcon(0, -20, 1.32) +
        text(0, 88, 'おふろで しいた から「風呂敷」！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'そのまま べんりな つつみ として ひろまったよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. どんな形も包めるエコバッグ（magic） ----------
SCENES.push({
  id: 'magic',
  draw(t) {
    let o = paperBg();
    o += pop(badge('しかくい 1まい の ぬのが、なんでも つつめる！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('まる・ながい・しかく ぜんぶOK！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        shapesWrapIcon(0, -22, 1.35) +
        text(0, 88, 'スイカも ビンも はこも つつめる', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'なかみに あわせて かたちを かえる まほうの ぬの', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('たたむと ペタンコ！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 0, y: -136 }) +
        furoshikiBundleIcon(0, -24, 1.30) +
        text(0, 88, 'なんどでも つかえる エコバッグ！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'ポケットに しまえて ゴミも でないんだね', { size: 25, w: 700, fill: C.muted });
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
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, color: '#fff', size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかいで 大人気 の FUROSHIKI！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('FUROSHIKI !', { fill: C.accent, size: 48, pad: 40 }), { x: 0, y: -22 }) +
        text(0, 92, 'そのまま せかいで つうじるよ', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'にほんの エコな ぶんか として ちゅうもく されてるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('ゴミに ならない プレゼント！', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        ecoGiftIcon(0, -24, 1.35) +
        text(0, 92, 'つつんだ ぬのも そのまま つかえる', { size: 33, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしの ちえが ちきゅうを まもっているんだね！', { size: 24, w: 700, fill: C.muted });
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
        `<circle cx="-575" cy="0" r="56" fill="${C.green}"/>` +
        text(-575, 4, '1', { size: 58, w: 900, fill: '#fff' }) +
        furoshikiBundleIcon(-455, 0, 0.78) +
        text(95, 4, 'ぬいだ きものを つつんだり、あしの したに しいた！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['おふろの敷き物', C.accent],
        ['どんな形も包める', C.blueUi],
        ['世界のFUROSHIKI', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ハンカチや タオルで、すきな ものを キュッと つつんでみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          furoshikiBundleIcon(0, -64, 1.25) +
          text(0, 62, '① おべんとう や ほん を つつもう', { size: 33, w: 900, fill: C.ink }) +
          text(0, 118, 'かど と かど を キュッと むすんでみよう！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          ecoGiftIcon(0, -64, 1.22) +
          text(0, 62, '② エコバッグ に へんしん！', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'しかくい ぬの の ひみつ を たいけん しよう！', { size: 24, w: 700, fill: C.muted });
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
