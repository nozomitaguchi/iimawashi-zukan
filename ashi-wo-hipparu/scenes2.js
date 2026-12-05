// ------------------------------------------------------------
// 足を引っ張る
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function pullBackArrowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 -12 H 26 L 16 -24 M 26 -12 L 16 0" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 32 14 H -26 L -16 2 M -26 14 L -16 26" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function sockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -12 -30 H 12 V 6 L 28 18 Q 34 26 22 32 L -4 24 Q -14 20 -12 8 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <line x1="-12" y1="-18" x2="12" y2="-18" stroke="${C.redUi}" stroke-width="5"/>
  </g>`;
}

function medalFirstIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -32 L -4 -6 H 4 L 16 -32 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="12" r="22" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
    <text x="0" y="15" font-size="24" font-weight="900" fill="#4a3529" text-anchor="middle" dominant-baseline="middle">1</text>
  </g>`;
}

function pushBackCheerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -34 0 H 28 L 12 -18 M 28 0 L 12 18" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-26" cy="-20" r="6" fill="${C.gold}"/>
    <circle cx="24" cy="-24" r="5" fill="${C.redUi}"/>
    <circle cx="28" cy="22" r="5" fill="${C.blueUi}"/>
  </g>`;
}

function lightStepIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-16" cy="16" rx="14" ry="8" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" transform="rotate(-15 -16 16)"/>
    <ellipse cx="18" cy="-4" rx="14" ry="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" transform="rotate(-15 18 -4)"/>
    <path d="M -32 -16 L -22 -24 M 26 -24 L 36 -18" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function cheerMegaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 -6 L 20 -26 V 26 L -28 6 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-36" y="-8" width="12" height="16" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 28 -14 L 40 -22 M 30 0 L 44 0 M 28 14 L 40 22" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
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
      text(-45, 14, '足を引っ張る', { size: 74, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'ほんとうに だれかの 足を つかむの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(pullBackArrowIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「あしを ひっぱる」は どんな ときの ことば？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'くつしたを ぬぐ手伝い', sub: 'よいしょっと ぬがす？', icon: sockIcon(0, -48, 0.98) },
      { n: '2', title: 'かけっこで 1ばんになる', sub: 'ゴールで きんメダル？', icon: medalFirstIcon(0, -48, 0.98) },
      { n: '3', title: 'がんばる人の じゃまをする', sub: 'すすむのを とめちゃう！', icon: pullBackArrowIcon(0, -48, 1.0) },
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

// ---------- 4. 由来：後ろに引き戻されるイメージ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('まえに すすみたい のに、うしろへ ひかれる イメージ！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うしろから ぐいっ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        pullBackArrowIcon(0, -14, 1.38) +
        text(0, 92, 'まえへ あるけなく なっちゃう！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'せっかく がんばっているのに 引きもどされる ようす', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('チームの じゃまに なること', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        cheerMegaIcon(0, -14, 1.25) +
        text(0, 92, '「足を引っ張る」と いうように！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'みんなで きをつけて 助けあいたい ときの ことばだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 34 });
    return o;
  }
});

// ---------- 5. 深掘り：反対は「背中を押す」（support） ----------
SCENES.push({
  id: 'support',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ぎゃくに がんばる 人を おうえん するのは「せなかを おす」！', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 足を引っ張る（うしろ向き）', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        pullBackArrowIcon(0, -14, 1.32) +
        text(0, 92, 'じゃまをして ゴールが とおくに…', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ちからを 出しにくくなって しまうよね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 背中を押す（まえ向き応援！）', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        pushBackCheerIcon(0, -14, 1.35) +
        text(0, 92, 'そっと おうえん する なかまに！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, '「がんばれ！」の ひとことが ゆうきを くれるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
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
        g(badge('「足取りが軽い」＝ ウキウキ♪', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        lightStepIcon(0, -18, 1.35) +
        text(0, 92, 'うれしくて かるく スキップ みたい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'たのしい ときは あし も 軽く すすむよね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「足踏みする」＝ とまって悩む', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('足を引っ張る ／ 足取りが軽い ／ 足踏み', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -22 }) +
        text(0, 92, 'あしの 動きで すすみ具合を たとえる', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'まえに 進む・止まる が ひとめで わかるね！', { size: 23, w: 700, fill: C.muted });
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
        pullBackArrowIcon(-425, 0, 0.85) +
        text(70, 4, '「がんばる ひとの じゃまを して しまうこと」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['進むのを邪魔する', C.accent],
        ['反対は「背中を押す」', C.blueUi],
        ['足の言葉はいろいろ', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぞくや ともだちに「がんばれ！」と せなかを おしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          cheerMegaIcon(0, -56, 1.25) +
          text(0, 62, '①「がんばれ！」と応援しよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'やさしい おうえん で せなかを そっと おそう！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          pushBackCheerIcon(0, -56, 1.25) +
          text(0, 62, '② 元気がいつもの2倍に！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'みんなで たすけあう チーム は さいきょう だよ！', { size: 22, w: 700, fill: C.muted });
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
