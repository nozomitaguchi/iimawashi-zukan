// ------------------------------------------------------------
// かくれんぼ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function treePeekIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="-4" width="24" height="40" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="-16" r="24" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="24" cy="12" r="14" fill="#fde3c8" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="20" cy="10" r="2.8" fill="#1e1d19"/><circle cx="28" cy="10" r="2.8" fill="#1e1d19"/>
    <path d="M 21 17 Q 24 20 27 17" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function capHatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 12 A 28 28 0 0 1 28 12 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -36 12 H 38 Q 42 20 28 20 H -30 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="-18" r="5" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function childBouIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-6" r="24" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -22 -14 Q 0 -36 22 -14 Q 10 -20 0 -16 Q -10 -20 -22 -14 Z" fill="#4a3529"/>
    <circle cx="-8" cy="-4" r="3.5" fill="#1e1d19"/><circle cx="8" cy="-4" r="3.5" fill="#1e1d19"/>
    <path d="M -7 7 Q 0 14 7 7" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-20" y="18" width="40" height="16" rx="6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function ballHideIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="28" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -24 -12 Q 0 6 24 -12 M -24 12 Q 0 -6 24 12" fill="none" stroke="${C.redUi}" stroke-width="4"/>
    <circle cx="0" cy="0" r="7" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function scrollHeianIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-24" width="76" height="48" rx="6" fill="#fff5e0" stroke="#4a3529" stroke-width="4"/>
    <rect x="-46" y="-30" width="10" height="60" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="36" y="-30" width="10" height="60" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="3" font-size="22" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">平安</text>
  </g>`;
}

function globePlayIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="28" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -16 -14 Q -4 -4 -10 10 Q -20 14 -24 2 Z" fill="${C.accent}"/>
    <path d="M 8 -18 Q 22 -10 18 8 Q 6 12 4 -4 Z" fill="${C.accent}"/>
    <ellipse cx="0" cy="0" rx="28" ry="11" fill="none" stroke="#4a3529" stroke-width="2.5"/>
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
      text(-45, 14, 'かくれんぼ', { size: 76, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'どうして さいごに「ぼ」が つくの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(treePeekIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「かくれんぼ」の「ぼ」は なにから きた？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ぼうしをかぶって隠れる', sub: 'おしゃれに かくれちゃう？', icon: capHatIcon(0, -48, 0.98) },
      { n: '2', title: 'こどもを表す「ぼう」', sub: 'かくれる「ぼうや」！', icon: childBouIcon(0, -48, 0.98) },
      { n: '3', title: 'ボールを隠すあそび', sub: 'どこに かくした？', icon: ballHideIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：かくれる＋ぼう（子ども）（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかし ちいさな こどもを「ぼう（坊）」と よんだよ！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('かくれる ＋ ぼう（こども）', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        childBouIcon(0, -14, 1.32) +
        text(0, 92, '「かくれんぼう」→「かくれんぼ」', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '「ぼうや」「あかんぼう」と おなじ 呼びかただよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('かくれる こどもたち！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        treePeekIcon(0, -12, 1.32) +
        text(0, 92, 'とっても かわいい なまえ だね！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, '「もういいかい？」と 遊ぶ すがた が うかぶよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：「〜んぼう」の仲間（words） ----------
SCENES.push({
  id: 'words',
  draw(t) {
    let o = paperBg();
    o += pop(badge('うしろに「ぼう」が つくと、やさしい ひびきに なるね！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('①「〜んぼう」の なかま たち', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        g(badge('あかんぼう ／ あわてんぼう ／ おこりんぼう', { fill: C.accent, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -18 }) +
        text(0, 92, 'みんな「ぼう」が つく 仲間 だよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'くいしんぼう・あまえんぼう も そうだね！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 親しみやすい ひびき', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        childBouIcon(0, -14, 1.32) +
        text(0, 92, 'むかしの よびかたが 残っている！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ことば の なかに かわいさ が いっぱい だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('へいあんじだい から の あそび！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        scrollHeianIcon(0, -16, 1.32) +
        text(0, 92, 'むかしは「かくれあそび」だった！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, '1000ねん まえ から おとなも こどもも 大すき だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかいじゅう に ある あそび！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        globePlayIcon(0, -16, 1.32) +
        text(0, 92, '英語は「Hide and Seek」！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'かくれて さがす 楽しさは 世界 どこでも おなじだね', { size: 22, w: 700, fill: C.muted });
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
        childBouIcon(-425, 0, 0.85) +
        text(70, 4, '「かくれる こども を あらわす『ぼう』」でした！', { size: 34, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['かくれる＋ぼう（子ども）', C.accent],
        ['あわてんぼうも仲間', C.blueUi],
        ['平安時代からの遊び', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, '「〜んぼう」の つく ことばを、かぞくと 3つ さがしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          childBouIcon(0, -56, 1.25) +
          text(0, 62, '①「〜んぼう」ことば探し', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'あわてんぼう・くいしんぼう・おこりんぼう！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          treePeekIcon(0, -56, 1.25) +
          text(0, 62, '② いくつ見つかるかな？', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく みんなで 言いあうと 楽しいよ！', { size: 23, w: 700, fill: C.muted });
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
