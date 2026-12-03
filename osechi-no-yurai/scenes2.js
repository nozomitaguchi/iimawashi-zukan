// ------------------------------------------------------------
// おせちのひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function jubakoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-52" y="-36" width="104" height="76" rx="10" fill="#3a2824" stroke="#221714" stroke-width="5"/>
    <rect x="-42" y="-26" width="84" height="56" rx="6" fill="${C.redUi}"/>
    <line x1="0" y1="-26" x2="0" y2="30" stroke="#3a2824" stroke-width="5"/>
    <line x1="-42" y1="2" x2="42" y2="2" stroke="#3a2824" stroke-width="5"/>
    <circle cx="-26" cy="-14" r="6" fill="#2c2420"/><circle cx="-14" cy="-10" r="6" fill="#2c2420"/>
    <circle cx="21" cy="-12" r="10" fill="${C.yellow}" stroke="${C.ochre}" stroke-width="3.5"/>
    <rect x="-34" y="10" width="24" height="12" rx="5" fill="#fff5e6"/>
    <path d="M 10 22 C 12 8 32 8 34 20" fill="none" stroke="#ff9472" stroke-width="8" stroke-linecap="round"/>
  </g>`;
}

function seasonsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="-20" r="22" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="22" cy="-20" r="22" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-22" cy="20" r="22" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="22" cy="20" r="22" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-22" cy="-20" r="8" fill="${C.redUi}"/>
    <circle cx="22" cy="-20" r="8" fill="${C.accent}"/>
    <circle cx="-22" cy="20" r="8" fill="${C.ochre}"/>
    <circle cx="22" cy="20" r="8" fill="${C.blueUi}"/>
  </g>`;
}

function shrimpIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 24 C -42 -12 -10 -40 24 -28 C 40 -22 42 4 22 14 C 8 20 -2 10 4 -2" fill="none" stroke="${C.redUi}" stroke-width="18" stroke-linecap="round"/>
    <path d="M -26 24 L -40 34 M -26 24 L -16 38" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="26" cy="-16" r="4" fill="#fff"/><circle cx="27" cy="-16" r="2" fill="#221714"/>
  </g>`;
}

function beansBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-18" width="84" height="58" rx="8" fill="#e5c48c" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-20" cy="-22" r="10" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="-26" r="10" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="20" cy="-22" r="10" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-10" cy="-14" r="9" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="12" cy="-14" r="9" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function stackedBoxesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="16" width="92" height="24" rx="5" fill="#3a2824" stroke="#221714" stroke-width="4"/>
    <rect x="-46" y="-12" width="92" height="24" rx="5" fill="${C.redUi}" stroke="#221714" stroke-width="4"/>
    <rect x="-46" y="-40" width="92" height="24" rx="5" fill="#3a2824" stroke="#221714" stroke-width="4"/>
    <line x1="-40" y1="28" x2="40" y2="28" stroke="${C.yellow}" stroke-width="3"/>
    <line x1="-40" y1="0" x2="40" y2="0" stroke="${C.yellow}" stroke-width="3"/>
    <line x1="-40" y1="-28" x2="40" y2="-28" stroke="${C.yellow}" stroke-width="3"/>
  </g>`;
}

function teacupRestIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-8" width="68" height="48" rx="14" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="5"/>
    <rect x="-34" y="6" width="68" height="12" fill="${C.accent}"/>
    <path d="M -14 -20 Q -18 -32 -12 -42 M 0 -20 Q -4 -34 2 -44 M 14 -20 Q 10 -32 16 -42" fill="none" stroke="${C.muted}" stroke-width="4.5" stroke-linecap="round"/>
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
      text(0, 14, 'おせちの ひみつ', { size: 78, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「おせち」って いうのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(jubakoIcon(0, 0, 1.05), { x: 1415, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「おせち」って もともと どんな りょうり？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'きせつの ごちそう', sub: 'おいわいの ひの りょうり！', icon: seasonsIcon(0, -52, 1.02) },
      { n: '2', title: 'えび だけの りょうり', sub: 'せなかが まるい えび？', icon: shrimpIcon(0, -52, 1.02) },
      { n: '3', title: 'せつぶんの まめ', sub: 'まめまき の まめ？', icon: beansBoxIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：御節供（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('きせつ の おいわい「御節供（おせちく）」が ゆらい！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「節（せち）」＝ きせつ の かわりめ', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        seasonsIcon(0, -22, 1.32) +
        text(0, 88, 'かみさま に そなえる「御節供」', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '「おせちく」が みじかく なって「おせち」に！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おしょうがつ が いちばん だいじ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        jubakoIcon(0, -22, 1.32) +
        text(0, 88, 'おしょうがつ の ごちそう の なまえに', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, '1ねん の はじまり を いわう とくべつな りょうり', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 重箱と願い（wishes） ----------
SCENES.push({
  id: 'wishes',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おせち には すてきな ねがい が たくさん！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('重箱（じゅうばこ）の ひみつ', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        stackedBoxesIcon(0, -20, 1.35) +
        text(0, 88, 'しあわせ を なんども かさねる！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, '「めでたさ を かさねる」ねがい が あるよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('りょうり ひとつひとつ に ねがい！', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        shrimpIcon(0, -20, 1.32) +
        text(0, 88, 'くろまめ＝げんき・えび＝ながいき', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'かずのこ や だてまき にも いみ が あるよ！', { size: 24, w: 700, fill: C.muted });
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
        g(badge('「節」の かんじ が おなじ なかま！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('御節（おせち）', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -62 }) +
        g(badge('季節（きせつ）', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: 12 }) +
        g(badge('節句（ひなまつり・七夕）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: 86 }) +
        text(0, 152, 'ぜんぶ「きせつ の ふしめ」の ことば！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('やさしい「ひもち」の くふう！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        teacupRestIcon(0, -18, 1.40) +
        text(0, 92, 'おしょうがつ は みんなで ゆっくり！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, 'ごはん を つくる ひと が やすめる ための ちえ', { size: 24, w: 700, fill: C.muted });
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
        seasonsIcon(-425, 0, 0.85) +
        text(70, 4, '「きせつの おいわいの ごちそう」でした！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['御節供（おせちく）が由来', C.accent],
        ['重箱＝幸せを重ねる', C.blueUi],
        ['お休みのための知恵', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おせち を たべる とき、どんな ねがい が あるか かぞく に きいてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          jubakoIcon(0, -64, 1.25) +
          text(0, 62, '① りょうり の いみ を きいてみよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'くろまめ や だてまき、どれが すきかな？', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          seasonsIcon(0, -64, 1.20) +
          text(0, 62, '② きせつ の ごちそう を たのしもう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'いみ を しると もっと おいしく なるよ！', { size: 25, w: 700, fill: C.muted });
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
