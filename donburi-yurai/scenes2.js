// ------------------------------------------------------------
// どんぶり の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function donburiBowlIcon(x, y, s = 1, t = 0) {
  const st = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -46 Q -20 -58 -12 -68 M 14 -46 Q 18 -58 10 -68" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" opacity="0.65" transform="translate(0 ${st})"/>
    <path d="M -38 -8 C -30 -34 30 -34 38 -8 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="-10" cy="-16" rx="14" ry="8" fill="${C.yellow}" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="14" cy="-14" rx="14" ry="7" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -46 -8 H 46 C 42 26 24 38 14 40 V 48 H -14 V 40 C -24 38 -42 26 -46 -8 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -38 8 H 38" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>
  </g>`;
}

function acornIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="26" ry="28" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -30 -4 C -30 -28 30 -28 30 -4 Z" fill="#6b4b32" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="0" y1="-24" x2="0" y2="-38" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function calendarSatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-32" width="68" height="68" rx="10" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-34" y="-32" width="68" height="22" rx="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <text x="0" y="14" font-size="34" font-weight="900" fill="${C.blueUi}" text-anchor="middle" dominant-baseline="middle">土</text>
  </g>`;
}

function bowlCompareIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -52 6 H -14 C -16 24 -24 30 -33 32 H -33 C -42 30 -50 24 -52 6 Z" fill="#fffdf5" stroke="#4a3529" stroke-width="4"/>
    <path d="M 4 -12 H 58 C 54 22 40 34 31 36 C 22 34 8 22 4 -12 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -4 -12 V 36" stroke="${C.redUi}" stroke-width="4" stroke-dasharray="5 5"/>
  </g>`;
}

function kanjiDonIcon(x, y, s = 1, t = 0) {
  const drop = (Math.sin(t * 2.8) * 0.5 + 0.5) * 10;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-36" width="84" height="76" rx="14" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4.5"/>
    <line x1="-26" y1="-12" x2="26" y2="-12" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <line x1="-26" y1="10" x2="26" y2="10" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <line x1="-12" y1="-26" x2="-12" y2="26" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <line x1="12" y1="-26" x2="12" y2="26" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="${-2 + drop * 0.4}" r="7" fill="${C.redUi}"/>
  </g>`;
}

function theaterIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-30" width="88" height="62" rx="6" fill="#fffdf5" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-44" y="-30" width="22" height="62" fill="${C.accent}"/>
    <rect x="-22" y="-30" width="22" height="62" fill="${C.ochre}"/>
    <rect x="0" y="-30" width="22" height="62" fill="#2b2f33"/>
    <rect x="22" y="-30" width="22" height="62" fill="${C.accent}"/>
    <rect x="-44" y="-30" width="88" height="62" rx="6" fill="none" stroke="#4a3529" stroke-width="4.5"/>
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
      text(-45, 14, 'どんぶり の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「どんぶり」って いうのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(donburiBowlIcon(0, 4, 1.05, t), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「どんぶり」の はじまりは どれ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ふかくて おおきな うつわ', sub: 'どんぶりばち の なまえ！', icon: donburiBowlIcon(0, -48, 0.92, t) },
      { n: '2', title: 'どんぐり を いれて たべた', sub: 'もり の きのみ？', icon: acornIcon(0, -50, 0.98) },
      { n: '3', title: 'どようび だけに たべた', sub: 'しゅうまつ ごはん？', icon: calendarSatIcon(0, -50, 0.96) },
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

// ---------- 4. 由来：深い鉢「どんぶり鉢」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('えどじだいの ふかい はち「どんぶりばち」が はじまり！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('おちゃわん vs どんぶりばち', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        bowlCompareIcon(0, -14, 1.35) +
        text(0, 92, 'ごはん と おかず が 1つに おさまる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ふかくて おおきい から さっと たべられて べんり', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('うつわ → りょうりの なまえへ！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        donburiBowlIcon(0, -10, 1.24, t) +
        text(0, 92, 'ぎゅうどん・かつどん・てんぷらどん！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'その うつわで だす りょうりも「どんぶり」に なったよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 5. 漢字「丼」のひみつ（kanji） ----------
SCENES.push({
  id: 'kanji',
  draw(t) {
    let o = paperBg();
    o += pop(badge('かんじの「丼」＝ いど（井）に いし（・）が どぶん！', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「井」の まんなかに てん「・」が 1つ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        kanjiDonIcon(0, -14, 1.32, t) +
        text(0, 92, 'いどに いしが「どぶん！」と おちる おと！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'その 音 の かんじ を「どんぶり」に あてた せつ だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('かんじ の へんしん！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('井（いど）＋ ・（いし）＝ 丼！', { fill: C.ochre, color: '#fff', size: 32, pad: 26 }), { x: 0, y: -22 }) +
        text(0, 88, 'みみで きいた おと が かんじに なった！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'おみせ の かんばん で「丼」を みつけてみてね', { size: 23, w: 700, fill: C.muted });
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
        g(badge('さいしょ の どんぶり は「うなどん」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        theaterIcon(0, -20, 1.32) +
        text(0, 92, 'えど の しばいごや で うまれた 工夫！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おしばい の あいま に さっと 食べられる ように したよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えど の ファーストフード！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        donburiBowlIcon(0, -14, 1.24, t) +
        text(0, 92, 'いそがしい ひとの だいすき な みかた！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'はやくて おいしくて おなか まんぷく の ちえ だね', { size: 23, w: 700, fill: C.muted });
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
        donburiBowlIcon(-425, 4, 0.78, t) +
        text(70, 4, '「ふかくて おおきな うつわの なまえ」でした！', { size: 38, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['江戸のどんぶり鉢', C.accent],
        ['井＋点＝丼（どぶん）', C.blueUi],
        ['最初はうな丼', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'どんぶりと おちゃわんの ふかさを くらべてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          bowlCompareIcon(0, -56, 1.28) +
          text(0, 62, '① ふかさ を ならべて くらべよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ごはんと おかずが たっぷり はいる くふう！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kanjiDonIcon(0, -56, 1.18, t) +
          text(0, 62, '②「丼」のかんじを さがそう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'いどに ぽちゃん！ の イメージ を 思い出すよ', { size: 23, w: 700, fill: C.muted });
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
