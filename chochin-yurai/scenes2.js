// ------------------------------------------------------------
// ちょうちん の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function chochinIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-8" y="-17" width="16" height="5" rx="2" fill="#4a3529"/>
    <rect x="-8" y="13" width="16" height="5" rx="2" fill="#4a3529"/>
    <ellipse cx="0" cy="0" rx="15" ry="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6"/>
    <path d="M -13 -5 Q 0 -2 13 -5 M -15 0 Q 0 3 15 0 M -13 5 Q 0 8 13 5" fill="none" stroke="#4a3529" stroke-width="1.8"/>
  </g>`;
}
function foldSpringIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -12 L 14 -6 L -14 0 L 14 6 L -14 12" fill="none" stroke="${C.ochre}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}
function butterflyMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-9" cy="-4" rx="8" ry="10" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4"/>
    <ellipse cx="9" cy="-4" rx="8" ry="10" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4"/>
    <line x1="0" y1="-12" x2="0" y2="12" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}
function bellMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -12 10 C -12 -10 12 -10 12 10 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.6"/>
    <line x1="-15" y1="10" x2="15" y2="10" stroke="#4a3529" stroke-width="3"/>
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
      g(badge('きょうの どうぐ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'ちょうちん の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうしてぺたんこにたためるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(chochinIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「提灯（ちょうちん）」の 漢字の 意味は？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ちょうちょが集まる道具', sub: 'ちょうちょ の 「ちょう」？', icon: butterflyMiniIcon(0, -48, 0.98) },
      { n: '2', title: 'お寺のかねを鳴らす道具', sub: 'チーン と 鳴る？', icon: bellMiniIcon(0, -48, 0.98) },
      { n: '3', title: '手にさげて持ち歩くあかり', sub: '「提げる」＋「灯り」！', icon: chochinIcon(0, -48, 0.98) }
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
    o += pop(badge('「提（手にさげる）」＋「灯（あかり）」＝昔の懐中電灯！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「提灯」＝手にさげる灯り', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        chochinIcon(0, -14, 1.48) +
        text(0, 92, '江戸時代の便利な携帯ライト！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'でんき が ない むかし、よるみち を てらして 歩いたんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('日本で進化した「たためる構造」', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        foldSpringIcon(0, -14, 1.48) +
        text(0, 92, '細い竹ひごのバネ＋じょうぶな和紙', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '使わない とき は ぺたんこ に して 懐 に しまえたんだね！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（fold） ----------
SCENES.push({
  id: 'fold',
  draw(t) {
    let o = paperBg();
    o += pop(badge('どうして和紙なのに燃えないの？驚きの設計！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 上下の穴で熱い空気を逃がす', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        chochinIcon(0, -14, 1.48) +
        text(0, 92, '風も防いで火が消えにくい！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'した から 空気 を すい、うえ から 熱 を にがす しくみ だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② いろんな形のおもしろ提灯', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        foldSpringIcon(0, -14, 1.48) +
        text(0, 92, '弓張・小田原・高張ちょうちん', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おまつり や 旅 など 使いみち に あわせて 形 を くふう したよ', { size: 19, w: 700, fill: C.muted });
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
        g(badge('旅人に大人気「小田原提灯」', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        foldSpringIcon(0, -16, 1.48) +
        text(0, 92, 'ぺたんこにたためる大ヒット商品', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'えど の 旅人 が みんな もち歩いた べんり グッズ だったんだ！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「提灯に釣り鐘」のことわざ', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        chochinIcon(0, -16, 1.48) +
        text(0, 92, '重さも大きさも全くつり合わない例', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'かるい ちょうちん と おもい つりがね を くらべた 言葉 だよ', { size: 19, w: 700, fill: C.muted });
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
        chochinIcon(-425, 0, 0.88) +
        text(70, 4, '「手にさげて持ち歩くあかり（提＋灯）」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['提げる＋灯り＝提灯', C.redUi],
        ['竹ひごバネでたためる', C.ochre],
        ['昔の携帯ライト', C.accent]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おまつりや おみせで ちょうちんを みかけたら、しましまの 骨組みを かんさつ してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          chochinIcon(0, -56, 1.32) +
          text(0, 62, '① しましまの骨を見よう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ほそい 竹ひご が ぐるぐる まいて ある から たためるんだよ！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          foldSpringIcon(0, -56, 1.32) +
          text(0, 62, '② 光のやさしさを感じよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'わし を 通す と ぽわっと やさしい あかり に なるね！', { size: 20, w: 700, fill: C.muted });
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
