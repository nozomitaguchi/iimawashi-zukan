// ------------------------------------------------------------
// じゃんけん
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function rpsTriangleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -28 L 28 20 L -28 20 Z" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-dasharray="6 4"/>
    <circle cx="0" cy="-28" r="14" fill="#9ca3af" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="-26" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">石</text>
    <circle cx="28" cy="20" r="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="28" y="22" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">鋏</text>
    <circle cx="-28" cy="20" r="14" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="-28" y="22" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">紙</text>
  </g>`;
}

function threeAnimalsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="8" r="16" fill="#c08a58" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-30" cy="-6" r="6" fill="#c08a58" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-14" cy="-6" r="6" fill="#c08a58" stroke="#4a3529" stroke-width="3"/>
    <circle cx="20" cy="8" r="16" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="14" cy="-14" rx="4.5" ry="12" fill="#fffdf8" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="26" cy="-14" rx="4.5" ry="12" fill="#fffdf8" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function threeFruitsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="10" r="16" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 4 24 Q 26 16 26 -16 Q 16 -2 4 12 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-18" cy="-8" r="4" fill="${C.accent}"/>
  </g>`;
}

function rpsHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-28" cy="6" r="16" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="-28" y="8" font-size="16" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">グ</text>
    <circle cx="0" cy="-14" r="16" fill="#fde2e2" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="-12" font-size="16" font-weight="900" fill="${C.redUi}" text-anchor="middle" dominant-baseline="middle">チ</text>
    <circle cx="28" cy="6" r="16" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="28" y="8" font-size="16" font-weight="900" fill="${C.blueUi}" text-anchor="middle" dominant-baseline="middle">パ</text>
  </g>`;
}

function mushikenIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -28 L 28 20 L -28 20 Z" fill="none" stroke="${C.accent}" stroke-width="4" stroke-dasharray="6 4"/>
    <circle cx="0" cy="-28" r="14" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="-26" font-size="13" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">蛙</text>
    <circle cx="28" cy="20" r="14" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="28" y="22" font-size="13" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">蛇</text>
    <circle cx="-28" cy="20" r="14" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="-28" y="22" font-size="12" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">蝸</text>
  </g>`;
}

function scrollHistoryIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-24" width="76" height="48" rx="6" fill="#fff5e0" stroke="#4a3529" stroke-width="4"/>
    <rect x="-46" y="-30" width="10" height="60" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="36" y="-30" width="10" height="60" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="3" font-size="24" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">石拳</text>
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
      text(-45, 14, 'じゃんけん', { size: 76, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'グー・チョキ・パーって なにの かたち？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(rpsHandsIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：グー・チョキ・パーは なにの かたち？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'いし・はさみ・かみ の勝負', sub: 'みぢかな 3つの もの！', icon: rpsTriangleIcon(0, -48, 0.98) },
      { n: '2', title: 'くま・うさぎ・きつね', sub: 'もり の どうぶつ 3びき？', icon: threeAnimalsIcon(0, -48, 0.98) },
      { n: '3', title: 'りんご・ばなな・ぶどう', sub: 'あまい くだもの 3つ？', icon: threeFruitsIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 27, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：石・はさみ・紙の三すくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('グー＝石、チョキ＝はさみ、パー＝紙 の 三すくみ！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ぐるぐる 勝ったり 負けたり！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        rpsTriangleIcon(0, -10, 1.38) +
        text(0, 92, '石→はさみ→紙→石 の ループ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'どれか 1つだけ 強い わけじゃ ないんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('だれでも 公平に 決められる！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        rpsHandsIcon(0, -14, 1.38) +
        text(0, 92, 'てだけで すぐ できる すごい ルール', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '3つが じゅんかん する「三すくみ」の 知恵だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：石拳からじゃんけんへ（sansukumi） ----------
SCENES.push({
  id: 'sansukumi',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「けん」は むかし 中国から 伝わった 手の あそび！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('①「じゃくけん（石拳）」説', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        scrollHistoryIcon(0, -14, 1.32) +
        text(0, 92, '石の「じゃく」＋ 手あそびの「けん」', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'それが なまって「じゃんけん」に なった 説が有名！', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② むかしから ずっと 続く！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        rpsHandsIcon(0, -14, 1.35) +
        text(0, 92, '江戸・明治 から いまの みんなへ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'どうぐ も いらず どこでも 遊べるから 残ったんだね', { size: 22, w: 700, fill: C.muted });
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
        g(badge('江戸時代の大人気「虫拳（むしけん）」', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        mushikenIcon(0, -12, 1.38) +
        text(0, 92, 'カエル・ナメクジ・ヘビ の 勝負！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おやゆび・こゆび・ひとさし指 で 出していたよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかいじゅう で 大人気！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('Rock・Paper・Scissors（石・紙・はさみ）', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, '日本の じゃんけんが 世界へ 広がった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'どこの 国 の おともだち とも すぐ 勝負 できるね', { size: 22, w: 700, fill: C.muted });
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
        rpsTriangleIcon(-425, 0, 0.85) +
        text(70, 4, '「いし・はさみ・かみ の 3つの 勝負」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['石・はさみ・紙の三すくみ', C.accent],
        ['江戸の「虫拳」も仲間', C.blueUi],
        ['世界中で遊ばれる！', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちの ひとと 1かい、じゃんけん しょうぶを してみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          rpsHandsIcon(0, -56, 1.28) +
          text(0, 62, '①「じゃんけんぽん！」で勝負', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'グー・チョキ・パー の どれを 出そうかな？', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          rpsTriangleIcon(0, -56, 1.28) +
          text(0, 62, '② 石・はさみ・紙を思い出そう', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'かちまけ の しくみ が もっと 楽しくなるよ！', { size: 23, w: 700, fill: C.muted });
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
