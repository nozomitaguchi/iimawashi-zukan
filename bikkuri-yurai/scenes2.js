// ------------------------------------------------------------
// びっくり の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function surpriseBurstIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-24 6,-9 22,-12 11,0 22,12 6,9 0,24 -6,9 -22,12 -11,0 -22,-12 -6,-9" fill="${C.gold}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="-3" y="-11" width="6" height="13" rx="2.5" fill="${C.redUi}"/>
    <circle cx="0" cy="8" r="3.4" fill="${C.redUi}"/>
  </g>`;
}
function chestnutIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -20 C 16 -12 20 6 12 16 L -12 16 C -20 6 -16 -12 0 -20 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -12 10 L 12 10 L 10 18 L -10 18 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}
function spinningTopIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-3" y="-22" width="6" height="12" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="0" cy="-6" rx="22" ry="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <polygon points="-18,-2 18,-2 0,20" fill="${C.redUi}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}
function heartBeatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 18 C -20 4 -22 -14 -9 -16 C -3 -17 0 -10 0 -10 C 0 -10 3 -17 9 -16 C 22 -14 20 4 0 18 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -26 -4 Q -30 0 -26 4 M 26 -4 Q 30 0 26 4" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function mimeticWordsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-18" width="26" height="18" rx="9" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="2.8"/>
    <rect x="-2" y="2" width="26" height="18" rx="9" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2.8"/>
    <circle cx="-11" cy="-9" r="3" fill="${C.accent}"/>
    <circle cx="11" cy="11" r="3" fill="${C.blueUi}"/>
  </g>`;
}
function kindVoiceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="19" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -8 -3 Q -5 -7 -2 -3 M 2 -3 Q 5 -7 8 -3" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M -7 5 Q 0 12 7 5" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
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
      text(-45, 14, 'びっくり の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして体がびくっとふるえる音なのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(surpriseBurstIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「びっくり」は なにから うまれた ことば？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '大きな栗が落ちる音', sub: 'あき の くり の み？', icon: chestnutIcon(0, -48, 0.98) },
      { n: '2', title: 'くるくる回るコマ', sub: 'おしょうがつ の コマ？', icon: spinningTopIcon(0, -48, 0.98) },
      { n: '3', title: '体がビクリとふるえる様子', sub: 'ビクッ と おどろく！', icon: surpriseBurstIcon(0, -48, 0.98) }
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
    o += pop(badge('体が「びくり」とふるえる様子＋「っ」で「びっくり」！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('肩がビクッとふるえる様子！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        surpriseBurstIcon(0, -14, 1.48) +
        text(0, 92, 'もとは「びくり」という擬態語', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'きゅう な おと に からだ が ビクッ と うごく ようす', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('小さい「っ」で勢いアップ！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        heartBeatIcon(0, -14, 1.48) +
        text(0, 92, '「びくり」から「びっくり！」へ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさい「っ」が はいると おどろき が ぐっと つたわるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（heart） ----------
SCENES.push({
  id: 'heart',
  draw(t) {
    let o = paperBg();
    o += pop(badge('体の「びくっ」と心の「どきっ」をひとことで！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ドキドキ・目がぱちっ！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        heartBeatIcon(0, -14, 1.48) +
        text(0, 92, '心と体がすぐ反応するサイン', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'もしも の とき に すぐ うごける ように じゅんび するんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② イメージが浮かぶ日本語！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        mimeticWordsIcon(0, -14, 1.48) +
        text(0, 92, '聞いただけで様子がわかる！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'からだ の うごき を おと に する すてきな ひょうげん だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('「〇〇っ〇り」の仲間がいっぱい！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        mimeticWordsIcon(0, -16, 1.48) +
        text(0, 92, 'にっこり・すっきり・うっかり！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'ちいさい「っ」と「り」で ようす を あらわす なかま たち', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('江戸時代から愛される言葉！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        kindVoiceIcon(0, -16, 1.48) +
        text(0, 92, '日本語は擬態語の宝庫！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'きもち や うごき を やさしく つたえる わざ が たくさん あるよ', { size: 19, w: 700, fill: C.muted });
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
        surpriseBurstIcon(-425, 0, 0.88) +
        text(70, 4, '「驚いて体がビクリとふるえる様子」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ビクリ＋っ＝びっくり', C.accent],
        ['心のドキドキを表す', C.blueUi],
        ['にっこり・すっきり仲間', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, '「びっくり」の なかまの ことばを、おうちの ひとと さがしてみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          mimeticWordsIcon(0, -56, 1.32) +
          text(0, 62, '① 「っ＋り」の言葉を3つ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'にっこり・ゆっくり・ばっちり など いくつ でるかな？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kindVoiceIcon(0, -56, 1.32) +
          text(0, 62, '② 動きといっしょに言ってみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'からだ で まね すると ことば の ひびき が たのしいよ！', { size: 20, w: 700, fill: C.muted });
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
