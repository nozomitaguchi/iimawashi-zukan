// ------------------------------------------------------------
// 花火（はなび）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function fireworkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="32" fill="#1e3a5f" stroke="#4a3529" stroke-width="3.8"/>
    <line x1="0" y1="-22" x2="0" y2="22" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
    <line x1="-22" y1="0" x2="22" y2="0" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <line x1="-16" y1="-16" x2="16" y2="16" stroke="#fff5e0" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="16" y1="-16" x2="-16" y2="16" stroke="${C.blueSoft}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="6" fill="#fff"/>
  </g>`;
}

function burnFlowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -28 C 18 -10 24 8 0 26 C -24 8 -18 -10 0 -28 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.8"/>
    <circle cx="0" cy="6" r="10" fill="${C.gold}"/>
    <circle cx="-18" cy="-14" r="7" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function scentFlowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="4" r="10" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="10" cy="4" r="10" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-8" r="10" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="14" r="10" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="4" r="7" fill="${C.gold}"/>
    <path d="M 22 -14 Q 32 -20 26 -30 M 30 -4 Q 40 -10 34 -20" fill="none" stroke="${C.accent}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function lanternPairIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-22" cy="2" rx="18" ry="24" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.8"/>
    <text x="-22" y="4" font-size="16" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">玉</text>
    <ellipse cx="22" cy="2" rx="18" ry="24" fill="${C.accent}" stroke="#4a3529" stroke-width="3.8"/>
    <text x="22" y="4" font-size="16" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">鍵</text>
  </g>`;
}

function hanabiShellIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="30" fill="#e5c088" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="0" r="20" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-dasharray="6 6"/>
    <circle cx="0" cy="0" r="8" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function bloomingFlowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-16" r="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="16" cy="0" r="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="16" r="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-16" cy="0" r="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="0" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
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
      text(-45, 14, '花火（はなび）', { size: 70, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'どうして「火の花」じゃなくて「花火」？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(fireworkIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「はなび」という なまえの イメージは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '夜空に咲く花みたいな火', sub: 'まんかい の きれいさ！', icon: fireworkIcon(0, -48, 0.98) },
      { n: '2', title: 'おはなを 燃やして作る火', sub: 'めらめら 炎？', icon: burnFlowerIcon(0, -48, 0.98) },
      { n: '3', title: 'はなの 香りがする火', sub: 'いい におい が ふわっ？', icon: scentFlowerIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：夜空に咲く満開の花（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('よぞらに パッと ひらいて ちる まんかいの おはな！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしは「火の花（ひのはな）」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        fireworkIcon(0, -14, 1.35) +
        text(0, 92, '美しさから「花火」が 広まった！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'まっくらな 夜空に 咲く きれいな ひかり だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('きく・ぼたん の 名前も！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        bloomingFlowerIcon(0, -14, 1.32) +
        text(0, 92, 'ほんものの おはなの 名前が あるよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '夜空の おはなばたけ みたいで とっても すてきだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 34 });
    return o;
  }
});

// ---------- 5. 深掘り：「たまや〜！」「かぎや〜！」（tamaya） ----------
SCENES.push({
  id: 'tamaya',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「たまや〜！」「かぎや〜！」は 江戸の はなびやさん！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 江戸で 大人気の 2つのお店', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        lanternPairIcon(0, -14, 1.35) +
        text(0, 92, '「玉屋（たまや）」と「鍵屋（かぎや）」', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '両国橋 で うつくしさ を きそい合ったんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 職人さんへの 応援コール！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        fireworkIcon(0, -14, 1.32) +
        text(0, 92, 'おみせの 名前を 呼んで 大かつさい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いまでも 楽しい かけごえ として 残っているんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('どこから 見ても まあるい ひみつ', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        hanabiShellIcon(0, -16, 1.35) +
        text(0, 92, 'たまの中に 火薬を まるく 並べる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'にほん の 花火職人 ならではの すごい わざ だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご との ちがいも 面白い！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('Fireworks（火の技） vs 花火（花）', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, 'にほんご は「花」に たとえたんだね', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'きせつ の うつくしさ を 大事にする 名前だよ', { size: 22, w: 700, fill: C.muted });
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
        fireworkIcon(-425, 0, 0.85) +
        text(70, 4, '「よぞらに さく はな みたいに きれいな ひ」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['夜空に咲く満開の花', C.accent],
        ['玉屋・鍵屋はお店の名', C.blueUi],
        ['丸く開く職人の技', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はなびを みたら、どんな おはなに みえるか はなしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          bloomingFlowerIcon(0, -56, 1.25) +
          text(0, 62, '① どんなお花に見えるかな？', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'きく・ぼたん・ひまわり… かぞくで 見つけよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          lanternPairIcon(0, -56, 1.25) +
          text(0, 62, '②「たまや〜！」と応援しよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'げんきに かけごえ を かけると もっと 楽しいよ！', { size: 22, w: 700, fill: C.muted });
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
