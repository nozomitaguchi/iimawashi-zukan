// ------------------------------------------------------------
// げたばこ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function getaShoeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-8" width="72" height="14" rx="5" fill="#d9a66b" stroke="#4a3529" stroke-width="4"/>
    <rect x="-24" y="6" width="12" height="20" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="12" y="6" width="12" height="20" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -22 -8 Q 0 -28 22 -8" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function sneakerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -34 18 V -8 L -14 -14 L 4 0 H 26 Q 36 0 36 18 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-36" y="16" width="74" height="10" rx="4" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-8" y1="-6" x2="2" y2="-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <line x1="-2" y1="-1" x2="8" y2="3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function drumBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-12" width="60" height="42" rx="8" fill="#d9a66b" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 -30 L -6 -14 M 18 -30 L 6 -14" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-6" cy="-14" r="5" fill="${C.redUi}"/><circle cx="6" cy="-14" r="5" fill="${C.redUi}"/>
  </g>`;
}

function shoeShelfIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-30" width="76" height="62" rx="6" fill="#e5c088" stroke="#4a3529" stroke-width="4"/>
    <line x1="-38" y1="0" x2="38" y2="0" stroke="#4a3529" stroke-width="4"/>
    <line x1="0" y1="-30" x2="0" y2="32" stroke="#4a3529" stroke-width="4"/>
    <rect x="-28" y="-18" width="18" height="10" rx="3" fill="${C.blueUi}"/>
    <rect x="10" y="-18" width="18" height="10" rx="3" fill="${C.redUi}"/>
    <rect x="-28" y="12" width="18" height="10" rx="3" fill="${C.accent}"/>
    <rect x="10" y="12" width="18" height="10" rx="3" fill="${C.ochre}"/>
  </g>`;
}

function pencilCaseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-16" width="76" height="36" rx="10" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-22" y1="2" x2="18" y2="2" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
    <polygon points="18,-2 28,2 18,6" fill="#fde3c8" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function puddleGetaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="26" rx="40" ry="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <rect x="-32" y="-10" width="64" height="12" rx="4" fill="#d9a66b" stroke="#4a3529" stroke-width="3.8"/>
    <rect x="-20" y="2" width="10" height="22" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <rect x="10" y="2" width="10" height="22" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -18 -10 Q 0 -26 18 -10" fill="none" stroke="${C.redUi}" stroke-width="5.5" stroke-linecap="round"/>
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
      g(badge('きょうの みぢかなことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'げたばこ（下駄箱）', { size: 64, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'くつを 入れるのに どうして「げた」なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(shoeShelfIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「げたばこ」と よぶ わけは どれ？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'げんきに たたく はこ', sub: 'トントン たいこ みたい？', icon: drumBoxIcon(0, -48, 0.98) },
      { n: '2', title: '昔はみんな下駄を履いた', sub: 'きの はきもの を しまった！', icon: getaShoeIcon(0, -48, 0.98) },
      { n: '3', title: 'げたみたいな形の箱', sub: 'は の ついた たな？', icon: shoeShelfIcon(0, -48, 0.96) },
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
        text(0, 62, c.title, { size: 28, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：昔は下駄→今はスニーカー（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかし みんな「げた」を はいていた 名残が 残っているよ！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしの げんかん', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        getaShoeIcon(0, -14, 1.38) +
        text(0, 92, 'おとなも こどもも 木の「げた」！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'げんかん で しまう たなを「げたばこ」と呼んだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('いまの げんかん', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sneakerIcon(0, -14, 1.38) +
        text(0, 92, 'くつに 変わっても 呼びかたは そのまま！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ことば の なかに れきし が のこって いるんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：下駄の2本の「歯」の知恵（geta） ----------
SCENES.push({
  id: 'geta',
  draw(t) {
    let o = paperBg();
    o += pop(badge('げた の したの 2ほんの「は」には、すごい くふうが！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① たかい 2ほんの「歯（は）」', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        puddleGetaIcon(0, -14, 1.35) +
        text(0, 92, 'どろ や 水たまり が つきにくい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'あめの ひ の ながぐつ みたいな 役わり だったよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② かぜとおし バツグン！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        getaShoeIcon(0, -14, 1.35) +
        text(0, 92, 'あつい なつも すずしく はける！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'にほんの きこう に ぴったりな むかしの 知恵だね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('「ふでばこ」も おなじ なごり！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        pencilCaseIcon(0, -16, 1.38) +
        text(0, 92, 'いまは えんぴつを 入れるのに「筆箱」！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし ふで を 入れていた 名前が 残っているよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('さいきん の 呼びかた も！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('げたばこ ／ くつばこ ／ シューズボックス', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -22 }) +
        text(0, 92, 'ことば は 時代と いっしょに 変わるね', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おうちや 学校 では なんて よんで いるかな？', { size: 22, w: 700, fill: C.muted });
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
        getaShoeIcon(-425, 0, 0.85) +
        text(70, 4, '「むかしは みんな『げた』を はいて いたから」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['昔の下駄の名残', C.accent],
        ['2本の歯で泥よけ', C.blueUi],
        ['筆箱も同じ仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'げんかんで じぶんの くつを ピシッと きれいに そろえよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          sneakerIcon(0, -56, 1.28) +
          text(0, 62, '① かかとを ピシッと揃える', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ぬいだ あとに そっと 向きを なおしてみよう！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          shoeShelfIcon(0, -56, 1.25) +
          text(0, 62, '② あしたのお出かけも快適！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'げんかん が きれいだと 気もち も スッキリ だよ', { size: 22, w: 700, fill: C.muted });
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
