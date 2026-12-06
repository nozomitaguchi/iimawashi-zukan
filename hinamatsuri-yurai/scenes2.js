// ------------------------------------------------------------
// ひなまつり の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function chickIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="16" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-5" cy="1" r="2.4" fill="#4a3529"/>
    <circle cx="5" cy="1" r="2.4" fill="#4a3529"/>
    <polygon points="0,4 -4,9 4,9" fill="${C.redUi}" stroke="#4a3529" stroke-width="2" stroke-linejoin="round"/>
    <path d="M -3 -12 Q 0 -19 3 -12" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function hinaDollIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-10" r="10" fill="#fffaf0" stroke="#4a3529" stroke-width="2.8"/>
    <path d="M -10 -12 Q 0 -23 10 -12" fill="#4a3529"/>
    <path d="M -16 20 L -9 0 L 9 0 L 16 20 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -6 0 L 0 9 L 6 0" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.2"/>
    <circle cx="-3" cy="-9" r="1.4" fill="#4a3529"/><circle cx="3" cy="-9" r="1.4" fill="#4a3529"/>
  </g>`;
}
function castleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-18,20 -12,4 12,4 18,20" fill="${C.line}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-12" y="-10" width="24" height="14" fill="#fff" stroke="#4a3529" stroke-width="2.8"/>
    <polygon points="-18,-10 0,-22 18,-10" fill="${C.accent}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
  </g>`;
}
function peachFlowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-11" r="8" fill="#f7b2c4" stroke="#4a3529" stroke-width="2.4"/>
    <circle cx="11" cy="-3" r="8" fill="#f7b2c4" stroke="#4a3529" stroke-width="2.4"/>
    <circle cx="7" cy="10" r="8" fill="#f7b2c4" stroke="#4a3529" stroke-width="2.4"/>
    <circle cx="-7" cy="10" r="8" fill="#f7b2c4" stroke="#4a3529" stroke-width="2.4"/>
    <circle cx="-11" cy="-3" r="8" fill="#f7b2c4" stroke="#4a3529" stroke-width="2.4"/>
    <circle cx="0" cy="0" r="6" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2"/>
  </g>`;
}
function hishimochiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,0 22,8 0,16 -22,8" fill="${C.accent}" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="0,-8 22,0 0,8 -22,0" fill="#fff" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="0,-16 22,-8 0,0 -22,-8" fill="#f7b2c4" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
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
      text(-45, 14, 'ひなまつり の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '「ひな」って、ちいさくてかわいいものって意味？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(hinaDollIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：ひなまつりの「ひな」は どんな いみ？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '大きなおしろのこと', sub: 'りっぱ な たてもの？', icon: castleIcon(0, -48, 0.98) },
      { n: '2', title: 'ももの花のこと', sub: 'ピンク の はなびら？', icon: peachFlowerIcon(0, -48, 0.98) },
      { n: '3', title: '小さくてかわいいもの', sub: 'ひなどり の「ひな」！', icon: chickIcon(0, -48, 0.98) }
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
        text(0, 62, c.title, { size: 25, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来・しくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「ひな（雛）」＝小さくてかわいいもの！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('鳥の赤ちゃんも「ひな」！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        chickIcon(0, -14, 1.48) +
        text(0, 92, '小さくてかわいいものを表す！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさくて かわいらしい もの を「ひな」と よんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('平安時代の「ひいな遊び」！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        hinaDollIcon(0, -14, 1.48) +
        text(0, 92, '小さな人形のおままごと！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かみ の にんぎょう で あそぶ たいせつな あそび だったんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（hiina） ----------
SCENES.push({
  id: 'hiina',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「ひいな遊び」と3月3日のお祝いが合体！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 1000年前からの人形遊び', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        hinaDollIcon(0, -14, 1.48) +
        text(0, 92, '平安時代から愛された遊び', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさな おにんぎょう を だいじ に かざって あそんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 元気な成長を願うお祭りへ', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        peachFlowerIcon(0, -14, 1.48) +
        text(0, 92, '江戸時代にひなまつりが広まる！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'こども が げんき に そだちますように の ねがい が こもるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('桃の花は魔よけのパワー！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        peachFlowerIcon(0, -16, 1.48) +
        text(0, 92, '「もものせっく」とも呼ばれるよ', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'わるい もの を おいはらう ふしぎ な ちから と しんじられたんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ひしもちの3色にも秘密！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        hishimochiIcon(0, -16, 1.48) +
        text(0, 92, 'ピンク＝桃・白＝雪・緑＝若草', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'はる の けしき と げんき の ねがい が かさなっているんだよ', { size: 19, w: 700, fill: C.muted });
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
        chickIcon(-425, 0, 0.88) +
        text(70, 4, '「小さくてかわいいもののこと」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ひな＝小さくてかわいい', C.accent],
        ['平安のひいな遊び', C.blueUi],
        ['桃の花とひしもち', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ひなまつりの かざりに こめられた ねがいを さがしてみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          hinaDollIcon(0, -56, 1.32) +
          text(0, 62, '① おひなさまをじっくり見よう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ちいさな どうぐ や きもの の もよう を はっけん しよう！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          hishimochiIcon(0, -56, 1.32) +
          text(0, 62, '② 3色のひみつを話してみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ピンク・しろ・みどり の いみ を かぞく に おしえてあげよう！', { size: 20, w: 700, fill: C.muted });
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
