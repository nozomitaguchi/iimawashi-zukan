// ------------------------------------------------------------
// ラムネ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function ramuneBottleIcon(x, y, s = 1, t = 0) {
  const b1 = -((t * 24) % 28);
  const b2 = -((t * 24 + 14) % 28);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -48 H 14 V -32 L 10 -22 L 16 -14 L 24 0 V 42 C 24 46 20 48 16 48 H -16 C -20 48 -24 46 -24 42 V 0 L -16 -14 L -10 -22 L -14 -32 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="-18" y="-54" width="36" height="9" rx="4" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="-37" r="9.5" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-3" cy="-40" r="3" fill="#fff"/>
    <rect x="-18" y="4" width="36" height="36" rx="4" fill="${C.blueUi}" opacity="0.28"/>
    <circle cx="-7" cy="${32 + b1}" r="3.5" fill="#fff"/>
    <circle cx="8" cy="${34 + b2}" r="4" fill="#fff"/>
    <circle cx="0" cy="${22 + b1 * 0.7}" r="3" fill="#fff"/>
  </g>`;
}

function lemonGlassIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-28,-22 28,-22 22,36 -22,36" fill="#fff6c4" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="20" cy="-22" r="18" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="20" cy="-22" r="11" fill="#fff9db"/>
    <line x1="-10" y1="-42" x2="-4" y2="24" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function camelIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -34 12 C -32 -14 -14 -24 -4 -8 C 6 -24 24 -14 26 12 H -34 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 22 4 L 34 -22 L 44 -20" fill="none" stroke="#4a3529" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="42" cy="-22" r="8" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-22" y1="12" x2="-22" y2="36" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <line x1="14" y1="12" x2="14" y2="36" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function trumpetIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 4 H 8 L 36 -22 V 30 L 8 4" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="-42" y="-3" width="12" height="14" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 42 -12 L 54 -18 M 44 4 H 56 M 42 20 L 54 26" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function marbleSealIcon(x, y, s = 1, t = 0) {
  const push = Math.sin(t * 4) * 2;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -48 V -14 L -32 8 V 44 H 32 V 8 L 22 -14 V -48" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-24" y="-44" width="48" height="10" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="${-24 + push}" r="14" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-4" cy="${-28 + push}" r="4" fill="#fff"/>
    <path d="M 0 34 V 0" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <polygon points="0,-10 -10,6 10,6" fill="${C.redUi}"/>
    <circle cx="-14" cy="24" r="4" fill="#fff"/>
    <circle cx="15" cy="18" r="4.5" fill="#fff"/>
  </g>`;
}

function bottleNotchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) rotate(-32) scale(${s})">
    <path d="M -14 -48 H 14 V -30 L 8 -20 L 16 -10 L 24 4 V 44 H -24 V 4 L -16 -10 L -8 -20 L -14 -30 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-12" r="10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-3" cy="-15" r="3" fill="#fff"/>
    <path d="M -18 -20 L -6 -20 M 6 -20 L 18 -20" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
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
      text(-45, 14, 'ラムネ の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'なまえ と ビーだま の ふしぎ を みてみよう！', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(ramuneBottleIcon(0, 2, 1.12, t), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 895, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('S', 1120, 625, 1650, 745, 32);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ラムネ」の もとの ことばは どれ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'レモネード', sub: 'すっぱい レモン の のみもの！', icon: lemonGlassIcon(0, -52, 0.98) },
      { n: '2', title: 'らくだ の ミルク', sub: 'さばく の のみもの？', icon: camelIcon(0, -50, 0.96) },
      { n: '3', title: 'らっぱ の おと の みず', sub: 'ぷっぷー と なる みず？', icon: trumpetIcon(0, -50, 0.96) },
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
        text(0, 62, c.title, { size: 31, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：レモネード→ラムネ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('えいごの「レモネード」が へんしんして「ラムネ」に！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('もとの のみもの「レモネード」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        lemonGlassIcon(0, -16, 1.32) +
        text(0, 92, 'えいご で レモン の のみもの だよ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'lemonade（レモネード）が むかし にほんへ やってきた', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おと の へんしん！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('レモネード → ラムネ！', { fill: C.ochre, color: '#fff', size: 36, pad: 28 }), { x: 0, y: -22 }) +
        text(0, 88, 'だから レモンや ライムの さわやかな 香り！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'しゅわしゅわ していて なつに ピッタリ だね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, bubble: false });
    o += talkBubble('B', 1100, 775, 1630, 860, 32);
    return o;
  }
});

// ---------- 5. ビー玉のひみつ（marble） ----------
SCENES.push({
  id: 'marble',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ビーだまは おもちゃじゃない！ あわの ちからで「フタ」をする！', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('びん の だんめんず', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        marbleSealIcon(0, -14, 1.32, t) +
        text(0, 92, 'あわ が 下から ビーだま を ぎゅっ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ゴムの ふち に おしつけて しっかり 密閉 するよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('ポンッ と おして あける！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        ramuneBottleIcon(0, -16, 1.25, t) +
        text(0, 92, 'ビーだま を 落とすと しゅわ〜っ と 開く！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'たんさんガス の あつりょく を いかした かがくの ちえ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('K', 860, 775, 315, 860, 30);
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
        g(badge('のむ ときに じゃま しない ひみつ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        bottleNotchIcon(0, -20, 1.28) +
        text(0, 92, 'びんの くぼみに ビーだまが カチッ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'びんを つくる ときに さきに ビーだまを 入れるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('150ねん まえ の イギリス の 大発明！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('イギリス生まれ → 日本のお祭りの定番', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -22 }) +
        text(0, 92, 'コッドさん という 人が はつめい した びん！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'めいじ じだい から にほん で だいすきな のみものに', { size: 23, w: 700, fill: C.muted });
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
        lemonGlassIcon(-425, 0, 0.85) +
        text(70, 4, '「レモネード という のみもの」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['レモネード→ラムネ', C.accent],
        ['泡の力でビー玉がフタ', C.blueUi],
        ['くぼみで飲みやすく', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'びんの くぼみに ビーだまを ひっかけて のんでみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          bottleNotchIcon(0, -56, 1.22) +
          text(0, 62, '① くぼみ を 下にして かたむけよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ビーだまが カチッと とまって のみやすいよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          ramuneBottleIcon(0, -56, 1.22, t) +
          text(0, 62, '② カラン♪ の おとを 楽しもう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'しゅわしゅわ の あわ の ちから を 感じてね！', { size: 23, w: 700, fill: C.muted });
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
