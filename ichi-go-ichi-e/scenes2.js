// ------------------------------------------------------------
// いちごいちえ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function matchaBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 -12 H 46 C 46 26 26 38 0 38 C -26 38 -46 26 -46 -12 Z" fill="#3f3a36" stroke="#221714" stroke-width="5"/>
    <ellipse cx="0" cy="-12" rx="46" ry="12" fill="${C.accent}" stroke="#221714" stroke-width="4.5"/>
    <ellipse cx="0" cy="-12" rx="34" ry="7" fill="#5fb48f"/>
    <path d="M -14 -30 Q -18 -42 -12 -50 M 0 -32 Q -4 -44 2 -52 M 14 -30 Q 10 -42 16 -50" fill="none" stroke="${C.muted}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function strawberryIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 -14 C -36 12 -14 40 0 42 C 14 40 36 12 32 -14 C 24 -26 -24 -26 -32 -14 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -20 -20 L 0 -34 L 20 -20 L 8 -14 L 0 -22 L -8 -14 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-12" cy="0" r="3" fill="${C.yellow}"/><circle cx="12" cy="0" r="3" fill="${C.yellow}"/>
    <circle cx="0" cy="14" r="3" fill="${C.yellow}"/><circle cx="-8" cy="24" r="3" fill="${C.yellow}"/><circle cx="8" cy="24" r="3" fill="${C.yellow}"/>
  </g>`;
}

function numbers15Icon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-28" width="92" height="56" rx="12" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <text x="0" y="6" text-anchor="middle" font-size="38" font-weight="900" fill="${C.blueUi}">1〜5</text>
  </g>`;
}

function lifetimeHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="40" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M 0 22 C -26 4 -28 -18 -12 -18 C -4 -18 0 -10 0 -10 C 0 -10 4 -18 12 -18 C 28 -18 26 4 0 22 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function teaRoomIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-48" y="-34" width="96" height="70" rx="8" fill="#f7eedc" stroke="#4a3529" stroke-width="5"/>
    <line x1="-16" y1="-34" x2="-16" y2="36" stroke="${C.ochre}" stroke-width="4"/>
    <line x1="16" y1="-34" x2="16" y2="36" stroke="${C.ochre}" stroke-width="4"/>
    <line x1="-48" y1="2" x2="48" y2="2" stroke="${C.ochre}" stroke-width="4"/>
    <circle cx="0" cy="-16" r="10" fill="${C.accent}"/>
  </g>`;
}

function oldBookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-36" width="76" height="72" rx="8" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <line x1="-22" y1="-36" x2="-22" y2="36" stroke="#4a3529" stroke-width="4"/>
    <rect x="-8" y="-22" width="32" height="44" rx="4" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="8" y1="-12" x2="8" y2="12" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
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
      g(badge('きょうの よじじゅくご', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-40, 14, 'いちごいちえ の ひみつ', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'くだものの イチゴ の こと じゃないの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(matchaBowlIcon(0, 0, 1.02), { x: 1475, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「いちごいちえ」の「いちご」は なんのこと？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'くだものの イチゴ', sub: 'あかくて あまい たべもの？', icon: strawberryIcon(0, -52, 1.02) },
      { n: '2', title: '1から 5の すうじ', sub: 'かずを かぞえる こと？', icon: numbers15Icon(0, -52, 1.02) },
      { n: '3', title: 'ひとの いっしょう', sub: 'うまれてから いっしょう！', icon: lifetimeHeartIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：一期＋一会（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「一期（一生）」＋「一会（1度きりの出会い）」！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ことば を わけて みよう！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('一期＝いっしょう', { fill: C.ochre, color: '#fff', size: 30, pad: 22 }), { x: -165, y: -22 }) +
        text(0, -20, '＋', { size: 38, w: 900, fill: C.blueUi }) +
        g(badge('一会＝1どきり', { fill: C.blueUi, size: 30, pad: 22 }), { x: 165, y: -22 }) +
        text(0, 88, 'いっしょうに 1どきり の であい！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'かけがえ の ない たいせつな じかん の こと', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('こころ を こめて たいせつに！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        lifetimeHeartIcon(0, -22, 1.32) +
        text(0, 88, 'であえた「いま」を たいせつに！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'ひとりひとり と まごころ で むきあう おしえ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 茶道のこころ（tea） ----------
SCENES.push({
  id: 'tea',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おちゃ を たてる「茶道（さどう）」の こころ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('茶道（さどう）から ひろまった！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        matchaBowlIcon(0, -18, 1.32) +
        text(0, 88, 'こころ を こめて いっぱい の おちゃ', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'おきゃくさま を おもてなし する たいせつな こころ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('また あえる あいて でも…！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        teaRoomIcon(0, -20, 1.32) +
        text(0, 88, '「きょう の いま」は にどと こない！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'だから きょう できる さいこう の おもてなし を するよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('井伊直弼（いいなおすけ）の本！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        oldBookIcon(0, -22, 1.38) +
        text(0, 92, 'えどじだい に ほん で ひろまったよ', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, '千利休（せんのりきゅう）の 弟子 の おしえ が ルーツ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('まいにち も「一期一会」！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        lifetimeHeartIcon(0, -22, 1.38) +
        text(0, 92, 'かぞく や ともだち と わらう きょう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 142, 'あたりまえ の まいにち も かけがえのない たからもの', { size: 23, w: 700, fill: C.muted });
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
        lifetimeHeartIcon(-425, 0, 0.85) +
        text(70, 4, '「ひとりの ひとの いっしょう の こと」でした！', { size: 38, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['一期＝一生・一会＝1度きり', C.accent],
        ['茶道のこころ', C.blueUi],
        ['きょうの今を大切に', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ともだち や かぞく と あう とき、ニコッと えがお で むきあってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          lifetimeHeartIcon(0, -64, 1.25) +
          text(0, 62, '① ニコッと えがお で あいさつ', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'あいて の め を みて はなすと うれしいよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          matchaBowlIcon(0, -64, 1.22) +
          text(0, 62, '②「きょう」を たのしもう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'いっしょ の じかん が とくべつな おもいでに！', { size: 25, w: 700, fill: C.muted });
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
