// ------------------------------------------------------------
// 目が回る
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function swirlBusyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -30 A 30 30 0 1 1 -28 10 A 20 20 0 1 1 14 14 A 10 10 0 1 1 -6 -4" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-32" cy="-18" r="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
    <line x1="-32" y1="-18" x2="-32" y2="-24" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="-32" y1="-18" x2="-27" y2="-18" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="20" y="-28" width="18" height="22" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="28" cy="24" r="9" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function pinwheelIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="0" x2="0" y2="38" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <path d="M 0 0 L -28 -6 L -12 -28 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 0 L 6 -28 L 28 -12 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 0 L 28 6 L 12 28 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 0 L -6 28 L -28 12 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="6" fill="#fffdf8" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function danceSpinIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-22" r="12" fill="#fde3c8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 -10 L -18 18 L 18 18 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -26 -4 Q 0 -18 26 -4" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="26" rx="28" ry="8" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="8 5"/>
  </g>`;
}

function checklistCalmIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-32" width="72" height="68" rx="10" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-18" cy="-14" r="9" fill="${C.accent}"/><text x="-18" y="-12" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">1</text>
    <line x1="-2" y1="-14" x2="24" y2="-14" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-18" cy="6" r="9" fill="${C.blueUi}"/><text x="-18" y="8" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">2</text>
    <line x1="-2" y1="6" x2="24" y2="6" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-18" cy="26" r="9" fill="${C.ochre}"/><text x="-18" y="28" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">3</text>
    <line x1="-2" y1="26" x2="24" y2="26" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function taikoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="30" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="0" r="22" fill="#fff5e0" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -38 -24 L -10 -4 M 38 -24 L 10 -4" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-10" cy="-4" r="5" fill="${C.redUi}"/><circle cx="10" cy="-4" r="5" fill="${C.redUi}"/>
  </g>`;
}

function helpHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 8 C -28 -10 -6 -18 0 -4 C 6 -18 28 -10 28 8 C 28 24 0 36 0 36 C 0 36 -28 24 -28 8 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -12 8 L -3 17 L 14 -2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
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
      text(-45, 14, '目が回る', { size: 78, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'ほんとうに めだまが ぐるぐる まわるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(swirlBusyIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「めが まわる」は どんな ようすの たとえ？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'かざぐるまを じっと見る', sub: 'くるくる おもちゃ？', icon: pinwheelIcon(0, -50, 0.98) },
      { n: '2', title: 'ダンスで くるくる回る', sub: 'バレエの かいてん？', icon: danceSpinIcon(0, -50, 0.98) },
      { n: '3', title: 'めまいが するほど 大忙し', sub: 'あっちも こっちも！', icon: swirlBusyIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：あっちこっち動いてくらくら（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('やる ことが いっぱいで くらくら しちゃう ほど 大忙し！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('くるくる 回った あとみたい！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        swirlBusyIcon(0, -14, 1.32) +
        text(0, 92, 'あっち こっち 動くと くらくら…', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'まわりの けしき が ぐるぐる して 見えるよね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ものすごく いそがしい！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        danceSpinIcon(0, -14, 1.32) +
        text(0, 92, '「目が回る」って 言うように なったよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '朝の じゅんび や 大そうじ の とき みたいだね！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：1つずつ落ち着いて（calm） ----------
SCENES.push({
  id: 'calm',
  draw(t) {
    let o = paperBg();
    o += pop(badge('めが まわりそうな ときは、1つずつ おちついて やろう！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① いっぺんに やろうとしない', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        swirlBusyIcon(0, -14, 1.28) +
        text(0, 92, 'まず しんこきゅう して ひとやすみ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'あわてる と ぐるぐる が とまらなく なっちゃうよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 1・2・3 と じゅんばんに！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        checklistCalmIcon(0, -14, 1.32) +
        text(0, 92, '1つずつ かたづけると スッキリ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'あたまの なか の ぐるぐる が ピタッと とまるね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 34 });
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
        g(badge('「てんてこ舞い」って しってる？', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        taikoIcon(0, -18, 1.32) +
        text(0, 92, 'おまつりの たいこ の リズム から！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'てんてこ せわしく 動きまわる ようす の ことば だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('いそがしい ことば いろいろ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('目が回る ／ てんてこ舞い ／ 猫の手も借りたい', { fill: C.ochre, color: '#fff', size: 22, pad: 18 }), { x: 0, y: -22 }) +
        text(0, 92, 'うごき で 表す のが おもしろい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, '「目が回る」は めまい の ことも あらわすんだよ', { size: 22, w: 700, fill: C.muted });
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
        swirlBusyIcon(-425, 0, 0.85) +
        text(70, 4, '「めまいが するほど おおいそがし」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['くらくらするほど大忙し', C.accent],
        ['1つずつ深呼吸', C.blueUi],
        ['てんてこ舞いも仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'いそがしそうな ひとに「てつだおうか？」と こえを かけよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          helpHandsIcon(0, -56, 1.25) +
          text(0, 62, '①「てつだおうか？」の声かけ', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'やさしい ひとことで 気もちが ふっと 軽くなるよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          checklistCalmIcon(0, -56, 1.25) +
          text(0, 62, '② いっしょに 1つずつ！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'まわっていた 目も ニコッと おちつくよ！', { size: 23, w: 700, fill: C.muted });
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
