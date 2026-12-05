// ------------------------------------------------------------
// シャボン玉
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function rainbowBubbleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-6" cy="4" r="26" fill="${C.blueSoft}" fill-opacity="0.7" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M -22 -4 A 18 18 0 0 1 -6 -16" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <path d="M -16 18 A 18 18 0 0 0 10 12" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="24" cy="-18" r="12" fill="#fde2e2" fill-opacity="0.8" stroke="${C.redUi}" stroke-width="3.5"/>
    <circle cx="26" cy="18" r="8" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <circle cx="-12" cy="-6" r="4" fill="#fff"/>
  </g>`;
}

function cameraIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-16" width="64" height="44" rx="8" fill="#64748b" stroke="#4a3529" stroke-width="4"/>
    <path d="M -14 -16 L -8 -28 H 8 L 14 -16 Z" fill="#64748b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="6" r="14" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="6" r="6" fill="#1e1d19"/>
  </g>`;
}

function shamojiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-12" rx="22" ry="24" fill="#e5c088" stroke="#4a3529" stroke-width="4"/>
    <rect x="-6" y="8" width="12" height="28" rx="5" fill="#d9a66b" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function soapFoamIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-10" width="60" height="34" rx="14" fill="#f7a098" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="7" rx="18" ry="8" fill="none" stroke="#fff" stroke-width="3"/>
    <circle cx="-22" cy="-16" r="10" fill="#fffdf8" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-4" cy="-22" r="12" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="18" cy="-16" r="9" fill="#fffdf8" stroke="${C.blueUi}" stroke-width="3"/>
  </g>`;
}

function lightReflectIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="6" r="24" fill="${C.blueSoft}" fill-opacity="0.6" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M -36 -26 L -12 -6 M 0 -32 L 0 -18 M 36 -26 L 12 -6" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -14 14 Q 0 2 14 14" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <path d="M -12 20 Q 0 10 12 20" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function edoStrawIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-34" y1="24" x2="6" y2="-4" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="20" cy="-14" r="16" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.8"/>
    <circle cx="4" cy="-28" r="8" fill="#fde2e2" stroke="${C.redUi}" stroke-width="3"/>
    <circle cx="26" cy="14" r="9" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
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
      text(-45, 14, 'シャボン玉', { size: 74, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, '「シャボン」って どういう いみなの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(rainbowBubbleIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「シャボン」とは もともと なにのこと？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'しゃしん の こと', sub: 'パシャッと カメラ？', icon: cameraIcon(0, -48, 0.96) },
      { n: '2', title: 'しゃもじ の こと', sub: 'ごはんを よそう道具？', icon: shamojiIcon(0, -48, 0.96) },
      { n: '3', title: '外国語で「せっけん」', sub: 'あわあわ 手洗い！', icon: soapFoamIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：ポルトガル語「サボン」＝石けん（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ポルトガル語の「サボン（せっけん）」から「シャボン」！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('サボン（sabão）→ シャボン', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        soapFoamIcon(0, -14, 1.35) +
        text(0, 92, '400年ほど まえに 日本へ 伝わった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ポルトガルや スペインで せっけん の ことだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('シャボン玉 ＝ せっけんの玉！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        rainbowBubbleIcon(0, -14, 1.35) +
        text(0, 92, 'あわ で つくる きれいな たま！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'だから「シャボン玉」って 名前 に なったんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：虹色に光るひみつ（rainbow） ----------
SCENES.push({
  id: 'rainbow',
  draw(t) {
    let o = paperBg();
    o += pop(badge('にじいろに ひかるのは、うすい まく と ひかりの まほう！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① うすい まく に 光が 反射', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        lightReflectIcon(0, -14, 1.35) +
        text(0, 92, 'おもて と うら で 光が はねかえる', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'とうめい なのに キラキラ 光る ひみつ だよ！', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② あつさ が 変わると 色も変化！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        rainbowBubbleIcon(0, -14, 1.35) +
        text(0, 92, '赤・青・黄色 と くるくる 変わる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'かがく の ふしぎ が つまった 美しい たまだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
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
        g(badge('江戸時代の「シャボン玉売り」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        edoStrawIcon(0, -16, 1.35) +
        text(0, 92, 'むくろじ の 実 で 泡を つくった！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'さといも の くき で ふいて 遊んでいたんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしから 大人気の あそび', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('おとな も こども も みんな 大すき！', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, '何百年も つづく やさしい 遊び！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'ポルトガル語 の 名前 も ずっと 残っているんだね', { size: 22, w: 700, fill: C.muted });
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
        soapFoamIcon(-425, 0, 0.85) +
        text(70, 4, '「外国の ことばで『せっけん』の こと」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ポルトガル語サボンが由来', C.accent],
        ['光の反射で虹色に！', C.blueUi],
        ['江戸時代から人気', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'シャボンだまを とばしたら、どんな いろが みえるか かんさつしよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          rainbowBubbleIcon(0, -56, 1.25) +
          text(0, 62, '① 色の変化を よく見よう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'あか・あお・きいろ、何色が 見えるかな？', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          lightReflectIcon(0, -56, 1.25) +
          text(0, 62, '② 空に浮かぶ 虹色の玉！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ひみつ を 知ると もっと きれいに 見えるよ！', { size: 23, w: 700, fill: C.muted });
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
