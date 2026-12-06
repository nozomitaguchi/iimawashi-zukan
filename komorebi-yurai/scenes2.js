// ------------------------------------------------------------
// こもれびのひみつ（No.047）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function komorebiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-16" r="40" fill="#63b56c" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-26" cy="-4" r="24" fill="#4f9d58" stroke="#4a3529" stroke-width="4"/>
    <circle cx="26" cy="-4" r="24" fill="#82cc7c" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 -14 L -34 38 M 0 -10 L -4 42 M 18 -14 L 30 38" stroke="${C.yellow}" stroke-width="8" stroke-linecap="round" opacity="0.72"/>
    <ellipse cx="-32" cy="40" rx="12" ry="6" fill="${C.yellow}"/>
    <ellipse cx="-4" cy="44" rx="14" ry="7" fill="${C.yellow}"/>
    <ellipse cx="28" cy="40" rx="12" ry="6" fill="${C.yellow}"/>
  </g>`;
}

function birdIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="8" rx="34" ry="26" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-22" cy="-12" r="20" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <polygon points="-40,-14 -54,-8 -40,-4" fill="${C.yellow}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-28" cy="-15" r="4" fill="#4a3529"/>
    <path d="M -4 4 Q 16 -4 26 12 Q 8 20 -4 4 Z" fill="#85c4e6" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function iceCubeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-32" width="64" height="64" rx="14" fill="#d9f0fa" stroke="#4f9dc7" stroke-width="5"/>
    <path d="M -18 -16 L -4 -2 M -10 -22 L 4 -8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="26" cy="-34" r="5" fill="#7fd1ff"/><circle cx="-30" cy="34" r="4" fill="#7fd1ff"/>
  </g>`;
}

function bigTreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="0" width="24" height="44" rx="4" fill="#8a5a32" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-16" r="36" fill="#63b56c" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-24" cy="-2" r="22" fill="#4f9d58" stroke="#4a3529" stroke-width="4"/>
    <circle cx="24" cy="-2" r="22" fill="#82cc7c" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function pinholeSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-48" cy="-26" r="22" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-6" y="-44" width="12" height="32" fill="#3f8f4a" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-6" y="4" width="12" height="36" fill="#3f8f4a" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -28 -20 L 42 22 M -28 -32 L 42 6" stroke="${C.gold}" stroke-width="4.5" stroke-dasharray="6 5"/>
    <ellipse cx="48" cy="18" rx="22" ry="14" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-104, -42, 'こ', { size: 28, w: 700, fill: C.muted }) +
      text(-22, -42, 'も', { size: 28, w: 700, fill: C.muted }) +
      text(104, -42, 'び', { size: 28, w: 700, fill: C.muted }) +
      text(0, 18, '木漏れ日', { size: 86, w: 900, fill: C.accent, ls: 0.08 }) +
      text(0, 108, 'がいこくご に ない にほんご だけの ことば！？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(komorebiIcon(0, 0, 1.05), { x: 1415, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1560, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「こもれび」の「こ」って なにの こと？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ことり の こえ', sub: 'ピヨピヨ なく こえ？', icon: birdIcon(0, -52, 1.02) },
      { n: '2', title: 'こおり の つぶ', sub: 'つめたい キラキラ？', icon: iceCubeIcon(0, -52, 1.02) },
      { n: '3', title: 'おおきな「き（木）」', sub: 'はっぱが しげる き！', icon: bigTreeIcon(0, -52, 1.02) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.gold : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.gold : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 36, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.gold });
    }
    return o;
  }
});

// ---------- 4. 由来：木＋漏れる＋日（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「木（こ）」＋「漏れる（もれる）」＋「日（ひ）」！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('3つの かんじ に わけると…', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(card(140, 110, { fill: '#fff', stroke: C.accent, sw: 4 }) + text(0, -10, '木', { size: 50, w: 900, fill: C.accent }) + text(0, 34, 'こ（き）', { size: 22, w: 700, fill: C.muted }), { x: -200, y: -22 }) +
        text(-100, -22, '＋', { size: 46, w: 900, fill: C.ink }) +
        g(card(140, 110, { fill: '#fff', stroke: C.blueUi, sw: 4 }) + text(0, -10, '漏', { size: 50, w: 900, fill: C.blueUi }) + text(0, 34, 'もれる', { size: 22, w: 700, fill: C.muted }), { x: 0, y: -22 }) +
        text(100, -22, '＋', { size: 46, w: 900, fill: C.ink }) +
        g(card(140, 110, { fill: '#fff', stroke: C.gold, sw: 4 }) + text(0, -10, '日', { size: 50, w: 900, fill: C.gold }) + text(0, 34, 'たいよう', { size: 22, w: 700, fill: C.muted }), { x: 200, y: -22 }) +
        text(0, 88, 'はっぱの すきまから もれる 光！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'しぜんの けしきが そのまま ことばに なったよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
        g(badge('かぜで ゆらゆら ダンス！', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        komorebiIcon(0, -24, 1.32) +
        text(0, 88, 'じめん で ひかりが おどるよ', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'はれた ひだけの とくべつな きらめき！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 世界の KOMOREBI（world） ----------
SCENES.push({
  id: 'world',
  draw(t) {
    let o = paperBg();
    o += pop(badge('がいこくご に ない！？ せかいの「KOMOREBI」', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご だと なが〜く なる！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        text(0, -34, 'sunlight filtering', { size: 34, w: 900, fill: C.blueUi }) +
        text(0, 14, 'through the leaves', { size: 34, w: 900, fill: C.blueUi }) +
        text(0, 88, 'ひとことの たんご が ないんだよ！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'ながい ぶん で せつめい するしか ないんだ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('にほんご なら ひとこと！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('KOMOREBI !', { fill: C.accent, size: 50, pad: 42 }), { x: 0, y: -22 }) +
        text(0, 88, 'せかいの ほんや うた でも 大人気！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'しぜんの うつくしさを あらわす すてきな言葉', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.50, start: cue(2) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('どうして ひかりが まるい の？', { fill: C.ochre, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        pinholeSunIcon(0, -22, 1.38) +
        text(0, 92, 'たいよう が まるい から！', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'すきまが さんかく でも 光は まるく うつるよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('しぜん の カメラ の しくみ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        komorebiIcon(0, -22, 1.35) +
        text(0, 92, 'ピンホール こうか って いうよ', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'にちしょく の ときは みかづき形に うつるんだって！', { size: 23, w: 700, fill: C.muted });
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
        bigTreeIcon(-425, 0, 0.80) +
        text(70, 4, 'おおきな「き（木）」の こと でした！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['木＋漏れる＋日', C.accent],
        ['世界のKOMOREBI', C.blueUi],
        ['丸い光の粒', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はれた ひに、こうえんの きの したで こもれびを さがしてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          komorebiIcon(0, -64, 1.25) +
          text(0, 62, '① きの したの じめんを 見よう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'まるい ひかりの つぶが いっぱい あるよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          pinholeSunIcon(0, -64, 1.25) +
          text(0, 62, '② てのひらに うつしてみよう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'キラキラ あったかい ひかりを かんじてね！', { size: 25, w: 700, fill: C.muted });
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
