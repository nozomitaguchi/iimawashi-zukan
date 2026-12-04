// ------------------------------------------------------------
// ちゃわんむし の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function chawanmushiIcon(x, y, s = 1, t = 0) {
  const st = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 -46 Q -24 -58 -14 -70 M 0 -50 Q 6 -62 -2 -74 M 18 -46 Q 24 -58 14 -70" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" opacity="0.65" transform="translate(0 ${st})"/>
    <ellipse cx="0" cy="-14" rx="34" ry="12" fill="#f9e28c" stroke="#4a3529" stroke-width="4"/>
    <path d="M -12 -14 C -4 -22 6 -22 10 -14 Z" fill="#f5a8b8" stroke="${C.redUi}" stroke-width="2.5"/>
    <circle cx="14" cy="-12" r="5" fill="${C.accent}"/>
    <path d="M -34 -14 H 34 L 26 32 C 24 38 14 42 0 42 C -14 42 -24 38 -26 32 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -28 8 H 28 M -25 20 H 25" stroke="${C.blueUi}" stroke-width="3.5"/>
    <g transform="translate(26 -30) rotate(22)">
      <ellipse cx="0" cy="0" rx="22" ry="8" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-6" y="-11" width="12" height="6" rx="3" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.5"/>
    </g>
  </g>`;
}

function teaLeafIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 24 C -28 -16 6 -34 32 -26 C 28 8 8 30 -28 24 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -28 24 Q 0 0 22 -18" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -34 -8 C -18 -26 2 -24 -4 -4 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
  </g>`;
}

function brownBugIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="26" ry="20" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-18" r="13" fill="#6b4b32" stroke="#4a3529" stroke-width="4"/>
    <path d="M -8 -28 L -18 -40 M 8 -28 L 18 -40" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="0" y1="-10" x2="0" y2="26" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function steamerIcon(x, y, s = 1, t = 0) {
  const st = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 -44 Q -24 -56 -14 -66 M 0 -48 Q 6 -60 -2 -70 M 20 -44 Q 24 -56 14 -66" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round" transform="translate(0 ${st})"/>
    <rect x="-40" y="-12" width="80" height="44" rx="8" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-40" y1="8" x2="40" y2="8" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M -44 -12 C -38 -34 38 -34 44 -12 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-32" r="7" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function eggMagicIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-24" cy="4" rx="18" ry="24" fill="#fffdf5" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-24" cy="8" r="9" fill="${C.yellow}"/>
    <text x="2" y="8" font-size="28" font-weight="900" fill="${C.redUi}" text-anchor="middle">→</text>
    <path d="M 18 22 C 18 -14 48 -14 48 22 Z" fill="#f9e28c" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="33" cy="22" rx="18" ry="5" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function puddingIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="26" rx="44" ry="12" fill="#fff" stroke="${C.line}" stroke-width="4"/>
    <path d="M -30 24 L -22 -16 H 22 L 30 24 Z" fill="#f9df7b" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -22 -16 C -22 -24 22 -24 22 -16 C 18 -6 -18 -6 -22 -16 Z" fill="#7c4724" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="-28" r="7" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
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
      text(-45, 14, 'ちゃわんむし の ひみつ', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「ちゃわん」むし って いうのかな？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(chawanmushiIcon(0, 6, 1.05, t), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「ちゃわんむし」の なまえの わけは どれ？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おちゃの はっぱを いれる', sub: 'おちゃ の かおり？', icon: teaLeafIcon(0, -50, 0.98) },
      { n: '2', title: 'おちゃわんに いれて むす', sub: 'うつわ＋りょうり法！', icon: chawanmushiIcon(0, -46, 0.92, t) },
      { n: '3', title: 'ちゃいろい むし が すき', sub: 'カブトムシ かな？', icon: brownBugIcon(0, -50, 0.98) },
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
        text(0, 62, c.title, { size: 30, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：お茶碗＋蒸す（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('フタつき「おちゃわん」＋ ゆげで「むす」＝ ちゃわんむし！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('フタつきの おちゃわん に いれる！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        chawanmushiIcon(0, -10, 1.24, t) +
        text(0, 92, 'たまご・だし・ぐざい を いっしょに！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'そのまま 食べられる べんりな うつわ だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おゆの ゆげ で やさしく「むす」！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        steamerIcon(0, -10, 1.25, t) +
        text(0, 92, '「ちゃわん」で「むす」→ ちゃわんむし！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'つくりかた が そのまま なまえ に なったんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 38 });
    return o;
  }
});

// ---------- 5. ぷるぷるの科学（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += pop(badge('さらさらの たまごが ぷるぷるに かたまる ひみつ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('たまごと だし を あたためると…', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        eggMagicIcon(0, -16, 1.38) +
        text(0, 92, 'たまご が だし を ぎゅっと かかえこむ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ゆげ で やさしく あたためる と やわらかく なるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('ぷるぷる なめらか の 完成！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        chawanmushiIcon(0, -10, 1.25, t) +
        text(0, 92, 'くちどけ ふわっと だし の うまみ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'たまご と ゆげ が つくる 料理 の かがく だね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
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
        g(badge('ながさき で うまれたと いわれるよ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        steamerIcon(0, -16, 1.24, t) +
        text(0, 92, 'ちゅうごく 料理 が ヒント の 歴史！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'えどじだい に ながさき から 全国へ ひろまったよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('あまい「プリン」も おなじ なかま！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        puddingIcon(0, -18, 1.30) +
        text(0, 92, 'たまごを むして かためる しくみ が 一緒！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'だし なら ちゃわんむし、ぎゅうにゅう と さとう なら プリン', { size: 21, w: 700, fill: C.muted });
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
        chawanmushiIcon(-425, 4, 0.78, t) +
        text(70, 4, '「おちゃわんに いれて むしたから」でした！', { size: 39, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['お茶碗で蒸す料理', C.accent],
        ['卵と湯気でぷるぷる', C.blueUi],
        ['プリンと同じ仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ちゃわんむしの ぐざいを さがして たべてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          chawanmushiIcon(0, -52, 1.18, t) +
          text(0, 62, '① どんな ぐざいが 出てくるかな？', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'しいたけ・えび・かまぼこ…たからさがし みたい！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          puddingIcon(0, -56, 1.22) +
          text(0, 62, '② プリンと ぷるぷる くらべ！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'おなじ たまご の むし料理 って おもしろいね！', { size: 23, w: 700, fill: C.muted });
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
