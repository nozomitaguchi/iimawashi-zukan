// ------------------------------------------------------------
// 目から鱗が落ちる
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function fogEyeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="0" r="7" fill="${C.muted}"/>
    <circle cx="-8" cy="-4" r="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2" opacity="0.85"/>
    <circle cx="8" cy="4" r="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2" opacity="0.85"/>
  </g>`;
}
function clearSparkleEyeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="0" r="8" fill="${C.accent}"/>
    <circle cx="-2.5" cy="-2.5" r="2.8" fill="#fff"/>
    <path d="M 0 -22 L 0 -15 M -16 -16 L -11 -11 M 16 -16 L 11 -11" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function fishScaleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-2" cy="0" rx="18" ry="11" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
    <polygon points="14,0 24,-9 24,9" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="-11" cy="-2" r="2.2" fill="#4a3529"/>
    <path d="M -3 -5 A 5 5 0 0 1 -3 5 M 4 -5 A 5 5 0 0 1 4 5" fill="none" stroke="${C.blueUi}" stroke-width="2.4"/>
  </g>`;
}
function sleepyEyeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 2 Q 0 14 20 2" fill="none" stroke="#4a3529" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M 6 -16 C 0 -14 0 -4 8 -2 C 12 -4 14 -10 10 -14 C 16 -14 16 -2 6 0 C -4 0 -4 -16 6 -16 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}
function oldBookLightIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -10 Q -11 -14 0 -8 Q 11 -14 22 -10 L 22 14 Q 11 10 0 16 Q -11 10 -22 14 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <line x1="0" y1="-8" x2="0" y2="16" stroke="#4a3529" stroke-width="2.5"/>
    <path d="M 0 -22 L 0 -15 M -12 -19 L -8 -14 M 12 -19 L 8 -14" stroke="${C.ochre}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}
function bulbAhaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-4" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-7" y="10" width="14" height="9" rx="2" fill="${C.line}" stroke="#4a3529" stroke-width="2.6"/>
    <path d="M 0 -24 L 0 -20 M -18 -14 L -14 -11 M 18 -14 L 14 -11" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの かんようく', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '目から鱗が落ちる', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「なるほど！」って意味になるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(clearSparkleEyeIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「めから うろこが おちる」は どんな とき？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'モヤが晴れて「なるほど！」', sub: 'ハッと クリア に みえる！', icon: clearSparkleEyeIcon(0, -48, 0.98) },
      { n: '2', title: '魚のうろこが目に入る', sub: 'チクッと なみだ が でる？', icon: fishScaleIcon(0, -48, 0.98) },
      { n: '3', title: '眠くて目が閉じる', sub: 'ぐっすり おやすみ タイム？', icon: sleepyEyeIcon(0, -48, 0.98) }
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
    o += pop(badge('モヤのふたがポロッと落ちて世界がクリアに見える！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('わからない時はモヤモヤ…', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        fogEyeIcon(0, -14, 1.48) +
        text(0, 92, 'うろこのフタでぼんやり状態', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'なぞ が とけず に めのまえ が くもっている みたい', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「あっ、そうか！」でポロッ！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        clearSparkleEyeIcon(0, -14, 1.48) +
        text(0, 92, '世界がパッと明るくクリアに！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'モヤ が はれて しくみ が すっきり みえる しゅんかん！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（clearview） ----------
SCENES.push({
  id: 'clearview',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「なるほど！」のひらめきを伝えるたとえ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① モヤモヤからスッキリへ！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        bulbAhaIcon(0, -14, 1.48) +
        text(0, 92, '急にひらめく気持ちよさ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'いままで みえなかった こたえ が パッと ひかるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 学ぶ楽しさをあらわす言葉！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        clearSparkleEyeIcon(0, -14, 1.48) +
        text(0, 92, '新しい見方が広がるサイン！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'しらなかった こと を しる と せかい が ひろがるね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('古い本『聖書』のお話が由来！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        oldBookLightIcon(0, -16, 1.48) +
        text(0, 92, '目からうろこが落ちて見えた故事', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'しんやくせいしょ の おはなし から うまれた ひょうげん だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('世界中の言葉にも同じ表現！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        bulbAhaIcon(0, -16, 1.48) +
        text(0, 92, '英語や日本語にも広まった！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'せかい の ひと が おなじ イメージ で つかっているんだね', { size: 19, w: 700, fill: C.muted });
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
        clearSparkleEyeIcon(-425, 0, 0.88) +
        text(70, 4, '「モヤが晴れてハッと『なるほど！』とわかるとき」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['モヤが晴れてスッキリ', C.accent],
        ['『聖書』の故事が由来', C.blueUi],
        ['世界共通のたとえ', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ふしぎに おもった ことを きいて、「なるほど！」を たいけん してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          fogEyeIcon(0, -56, 1.32) +
          text(0, 62, '① 「なんで？」と質問しよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ふしぎ に おもった こと を おうち の ひと に きいてみよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          clearSparkleEyeIcon(0, -56, 1.32) +
          text(0, 62, '② わかったら「うろこ落ちた！」', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'なるほど！ と スッキリ した きもち を つたえてみよう！', { size: 20, w: 700, fill: C.muted });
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
