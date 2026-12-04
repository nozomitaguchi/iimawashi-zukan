// ------------------------------------------------------------
// にじ の かんじ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function rainbowArcIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -48 24 A 48 48 0 0 1 48 24" fill="none" stroke="${C.redUi}" stroke-width="11" stroke-linecap="round"/>
    <path d="M -36 24 A 36 36 0 0 1 36 24" fill="none" stroke="${C.yellow}" stroke-width="11" stroke-linecap="round"/>
    <path d="M -24 24 A 24 24 0 0 1 24 24" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
    <path d="M -12 24 A 12 12 0 0 1 12 24" fill="none" stroke="${C.blueUi}" stroke-width="10" stroke-linecap="round"/>
  </g>`;
}

function beetleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="26" ry="28" fill="#5e3a28" stroke="#221714" stroke-width="4.5"/>
    <line x1="0" y1="-16" x2="0" y2="38" stroke="#221714" stroke-width="4"/>
    <path d="M 0 -18 L 0 -38 M -10 -34 L 0 -26 L 10 -34" fill="none" stroke="#4a3529" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function butterflyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-24" cy="-12" rx="22" ry="18" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="24" cy="-12" rx="22" ry="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="-20" cy="16" rx="16" ry="14" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="20" cy="16" rx="16" ry="14" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-5" y="-22" width="10" height="48" rx="5" fill="#4a3529"/>
  </g>`;
}

function skyDragonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 24 C -36 -26 24 -32 40 -4" fill="none" stroke="${C.accent}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="38" cy="-8" r="16" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="43" cy="-12" r="3.5" fill="#fff"/><circle cx="44" cy="-12" r="1.8" fill="#221714"/>
    <path d="M 28 -22 L 22 -36 M 38 -24 L 38 -38" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -46 24 L -56 14 M -46 24 L -56 32" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function prismDropIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-54" y1="0" x2="-14" y2="0" stroke="${C.yellow}" stroke-width="8" stroke-linecap="round"/>
    <path d="M 0 -34 C 24 0 24 32 0 32 C -24 32 -24 0 0 -34 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="5"/>
    <line x1="16" y1="-12" x2="52" y2="-24" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <line x1="18" y1="0" x2="54" y2="0" stroke="${C.yellow}" stroke-width="6" stroke-linecap="round"/>
    <line x1="16" y1="12" x2="52" y2="24" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function sunBehindLookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-32" cy="-14" r="16" fill="${C.yellow}" stroke="${C.redUi}" stroke-width="4"/>
    <circle cx="0" cy="14" r="16" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <path d="M 22 -24 A 26 26 0 0 1 48 6" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 22 -14 A 18 18 0 0 1 38 6" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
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
      g(badge('きょうの かんじ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-40, 14, 'にじ（虹）の ひみつ', { size: 70, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「むし」が ついて いるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(rainbowArcIcon(0, 0, 1.02), { x: 1475, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：むかしの ひとは にじを なにだと おもった？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おおきな カブトムシ', sub: 'そらを とぶ こんちゅう？', icon: beetleIcon(0, -52, 1.02) },
      { n: '2', title: '7いろの チョウチョ', sub: 'きれいな はね の むし？', icon: butterflyIcon(0, -52, 1.02) },
      { n: '3', title: 'おおきな りゅう', sub: 'そらを わたる 長い りゅう！', icon: skyDragonIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 33, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：虫＋工＝虹（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「虫（りゅう・ヘビ）」＋「工（そらをつらぬく）」＝ 虹！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('かんじ「虹」を わけると…', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('虫＝りゅう・ヘビ', { fill: C.ochre, color: '#fff', size: 28, pad: 20 }), { x: -165, y: -22 }) +
        text(0, -20, '＋', { size: 38, w: 900, fill: C.blueUi }) +
        g(badge('工＝つらぬく', { fill: C.blueUi, size: 28, pad: 20 }), { x: 165, y: -22 }) +
        text(0, 88, 'そら と じめん を つなぐ かたち！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'むかし の「虫」は ながい いきもの も 表したよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('そら を わたる おおきな りゅう！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        skyDragonIcon(0, -20, 1.35) +
        text(0, 88, 'おおきな りゅう に みえたんだね！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'むかしの ひと の ゆたかな そうぞうりょく！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 科学のひみつ（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ほんとう の しくみ：ひかり と みずのつぶ の マジック！', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('たいよう の ひかり × みず の つぶ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        prismDropIcon(0, -20, 1.38) +
        text(0, 88, 'しろい ひかり が 7いろ に わかれる！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'あめあがり の くうき に のこった 水てき が カギ！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('そら に うかぶ 7いろ の アーチ！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        rainbowArcIcon(0, -14, 1.35) +
        text(0, 88, 'あか・だいだい・き・みどり・あお…', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'ぜんぶ の いろ が あわさって たいよう の 光 だよ', { size: 23, w: 700, fill: C.muted });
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
        g(badge('くに に よって いろ の かず が ちがう！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('日本：7いろ', { fill: C.redUi, size: 28, pad: 22 }), { x: 0, y: -62 }) +
        g(badge('アメリカ：6いろ', { fill: C.blueUi, size: 28, pad: 22 }), { x: 0, y: 12 }) +
        g(badge('5いろ と かぞえる 地域も！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: 86 }) +
        text(0, 152, 'おなじ にじ でも かぞえかた が ちがうんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('にじ を みつける コツ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        sunBehindLookIcon(0, -18, 1.42) +
        text(0, 92, 'たいよう を せなか に して みよう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 142, 'あめあがり の はんたいがわ の そら に でるよ！', { size: 23, w: 700, fill: C.muted });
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
        skyDragonIcon(-425, 0, 0.85) +
        text(70, 4, '「そらに うかぶ おおきな りゅう」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['虫＝竜やヘビ', C.accent],
        ['光と水の粒で7色', C.blueUi],
        ['国で色数がちがう', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あめあがり に はれたら、たいよう の はんたい の そら を みてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          sunBehindLookIcon(0, -64, 1.25) +
          text(0, 62, '① たいよう を せなか に して 探そう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'あめあがり の ゆうがた が チャンス だよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          rainbowArcIcon(0, -54, 1.25) +
          text(0, 62, '② なんいろ みえるか かぞえよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'おおきな 7いろ の りゅう に あえるかな？', { size: 25, w: 700, fill: C.muted });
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
