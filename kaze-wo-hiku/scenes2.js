// ------------------------------------------------------------
// かぜをひくのひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function coldWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -52 -16 H 18 C 34 -16 34 -36 18 -36 C 8 -36 4 -28 8 -22" fill="none" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round"/>
    <path d="M -42 6 H 38 C 52 6 52 26 36 26 C 24 26 20 18 24 12" fill="none" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round"/>
    <path d="M -32 28 H 8" fill="none" stroke="#6aa5cf" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-46" cy="24" r="6" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
  </g>`;
}

function ropePullIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -56 0 Q -28 -12 0 0 Q 28 12 56 0" fill="none" stroke="${C.ochre}" stroke-width="14" stroke-linecap="round"/>
    <path d="M -44 -2 L -36 6 M -16 -6 L -8 4 M 12 -4 L 20 6 M 38 -6 L 46 4" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <polygon points="0,-16 -8,-30 8,-30" fill="${C.redUi}"/>
  </g>`;
}

function windIntoBodyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="22" cy="-20" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -4 34 C -4 4 48 4 48 34 Z" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -52 -12 C -30 -18 -24 6 -6 4" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
    <polygon points="-4,4 -16,-4 -14,12" fill="${C.blueUi}"/>
    <path d="M -46 14 C -28 12 -22 22 -8 20" fill="none" stroke="#6aa5cf" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function pianoKeysIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-50" y="-32" width="100" height="68" rx="8" fill="#fff" stroke="#4a3529" stroke-width="5"/>
    <line x1="-25" y1="-32" x2="-25" y2="36" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="0" y1="-32" x2="0" y2="36" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="25" y1="-32" x2="25" y2="36" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-34" y="-32" width="16" height="38" rx="3" fill="#4a3529"/>
    <rect x="-8" y="-32" width="16" height="38" rx="3" fill="#4a3529"/>
    <rect x="18" y="-32" width="16" height="38" rx="3" fill="#4a3529"/>
  </g>`;
}

function virusScopeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-8" cy="-8" r="34" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <line x1="18" y1="18" x2="44" y2="44" stroke="#4a3529" stroke-width="11" stroke-linecap="round"/>
    <circle cx="-14" cy="-12" r="10" fill="${C.redUi}"/>
    <circle cx="4" cy="-2" r="7" fill="${C.accent}"/>
    <circle cx="-18" cy="8" r="6" fill="${C.ochre}"/>
  </g>`;
}

function washHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-20" cy="4" r="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4.5"/>
    <circle cx="16" cy="-14" r="16" fill="#fff" stroke="${C.blueUi}" stroke-width="4.5"/>
    <circle cx="24" cy="18" r="13" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="-4" cy="-26" r="10" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M -26 -2 C -26 -10 -16 -10 -16 -2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function warmScarfIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-26" width="88" height="28" rx="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="5"/>
    <path d="M 8 2 H 36 V 38 H 8 Z" fill="${C.redSoft}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <line x1="14" y1="38" x2="14" y2="48" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="22" y1="38" x2="22" y2="48" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="30" y1="38" x2="30" y2="48" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="-30" y1="-12" x2="30" y2="-12" stroke="${C.yellow}" stroke-width="5" stroke-linecap="round"/>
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
      text(-40, 14, 'かぜをひく の ひみつ', { size: 70, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「ひく」って いうのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(coldWindIcon(0, 0, 1.02), { x: 1460, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1600, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：どうして「かぜを ひく」って いうの？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'つなひき みたいに', sub: 'そとの かぜを ひっぱる？', icon: ropePullIcon(0, -52, 1.02) },
      { n: '2', title: 'からだに ひきこむ', sub: 'わるい かぜ が はいる！', icon: windIntoBodyIcon(0, -52, 1.02) },
      { n: '3', title: 'ぴあの みたいに', sub: 'かぜの おとを かなでる？', icon: pianoKeysIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：風邪（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしの イメージ：「わるい かぜ」を からだに ひきこむ！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('からだに「ひきこむ」イメージ', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        windIntoBodyIcon(0, -22, 1.38) +
        text(0, 88, 'つめたい かぜが からだの なかへ！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '「ひきこんで しまう」→「かぜを ひく」', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('かんじ「風邪」の ひみつ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('風（かぜ）', { fill: C.blueUi, size: 34, pad: 24 }), { x: -155, y: -22 }) +
        text(0, -20, '＋', { size: 44, w: 900, fill: C.accent }) +
        g(badge('邪（わるい）', { fill: C.redUi, size: 34, pad: 24 }), { x: 155, y: -22 }) +
        text(0, 88, '「わるい かぜ」を かんじで 書くよ！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'むかしの ひと の かんがえ が のこってるね', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. ウイルスと寒さ（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ほんとう の げんいん と、むかしの ひと の かんさつ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('いま わかっている こと', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        virusScopeIcon(0, -20, 1.32) +
        text(0, 88, 'めに見えない ウイルス が げんいん！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'とても ちいさな つぶ が のどや はな から 入るよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('さむさ・かんそう に きをつけて！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        coldWindIcon(0, -18, 1.35) +
        text(0, 88, 'ひえると からだ の まもり が よわく！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'むかしの ひと の「さむいとかぜ」は 大せいかい！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 40 });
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
        g(badge('えいご でも おなじ イメージ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('catch a cold', { fill: C.blueUi, size: 46, pad: 36 }), { x: 0, y: -22 }) +
        text(0, 92, '「つめたさ を つかまえる」！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'にほんご の「かぜを ひく」と そっくり だよ！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかい じゅう の ことば！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('日本：風邪をひく', { fill: C.accent, size: 30, pad: 26 }), { x: 0, y: -44 }) +
        g(badge('英語：catch a cold', { fill: C.ochre, color: '#fff', size: 30, pad: 26 }), { x: 0, y: 34 }) +
        text(0, 118, 'つめたい くうき と びょうき を つなげて 考えたよ', { size: 24, w: 700, fill: C.muted });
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
        windIntoBodyIcon(-425, 0, 0.85) +
        text(70, 4, '「わるい かぜを からだに ひきこむから」でした！', { size: 38, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['風＋邪＝わるい風', C.accent],
        ['からだに引き込む', C.blueUi],
        ['英語もcatch a cold', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'そとから かえったら、てあらい・うがい と あったかく するのを わすれずに！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          washHandsIcon(0, -64, 1.25) +
          text(0, 62, '① てあらい・うがい を しよう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'ウイルス を すっきり あらいながそう！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          warmScarfIcon(0, -64, 1.20) +
          text(0, 62, '② おなか・くび を あったかく', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'さむい ひ も げんき いっぱい に すごそう！', { size: 25, w: 700, fill: C.muted });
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
