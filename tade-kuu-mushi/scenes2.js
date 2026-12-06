// ------------------------------------------------------------
// 蓼（たで）食う虫も好き好き
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function tadeBugIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 16 C -22 -14 14 -24 30 -12 C 20 14 -8 24 -28 16 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-22" y1="12" x2="20" y2="-8" stroke="#cce7dc" stroke-width="2.5"/>
    <ellipse cx="4" cy="-6" rx="10" ry="8" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="13" cy="-8" r="5" fill="#4a3529"/>
    <circle cx="2" cy="-7" r="2.2" fill="#4a3529"/>
    <circle cx="7" cy="-3" r="2.2" fill="#4a3529"/>
  </g>`;
}

function sameGrassIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 20 Q -20 -6 -28 -16 Q -10 -4 -6 20 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
    <path d="M -4 20 Q 0 -14 0 -24 Q 8 -6 4 20 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
    <path d="M 8 20 Q 16 -6 28 -16 Q 22 4 14 20 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
  </g>`;
}

function diverseHeartsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-16" cy="-4" r="13" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="16" cy="-4" r="13" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="14" r="13" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function spicyFlameIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -26 C 14 -10 22 0 18 14 C 14 24 -14 24 -18 14 C -22 0 -12 -12 0 -26 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 -8 C 8 2 10 10 6 16 C 2 20 -2 20 -6 16 C -10 10 -8 2 0 -8 Z" fill="${C.gold}"/>
  </g>`;
}

function bellPepperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -12 C -24 -4 -22 18 -10 22 C -4 24 0 20 0 20 C 0 20 4 24 10 22 C 22 18 24 -4 16 -12 C 10 -16 4 -12 0 -14 C -4 -12 -10 -16 -16 -12 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 -14 Q 2 -24 10 -24" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function ayuTadezuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 4 C -16 -12 12 -12 24 4 C 12 18 -16 18 -30 4 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="22,4 34,-6 34,14" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="-18" cy="2" r="2.5" fill="#4a3529"/>
    <ellipse cx="0" cy="-18" rx="14" ry="8" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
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
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '蓼食う虫も好き好き', { size: 58, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '「たで」って どんな草と虫のこと？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(tadeBugIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 220, 815, { s: 0.48, start: cue(2) - 0.35, side: 'right' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「たで くう むしも すきずき」は どんな いみ？', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '虫はみんな同じ草が好き', sub: 'ぜんぶ おなじ あじ？', icon: sameGrassIcon(0, -48, 0.98) },
      { n: '2', title: '好き嫌いはみんな違っていい', sub: 'ひと それぞれ の このみ！', icon: diverseHeartsIcon(0, -48, 0.98) },
      { n: '3', title: '辛いものを食べると大きくなる', sub: 'ぴりっと ぐんぐん？', icon: spicyFlameIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 24, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：ピリッと辛い「蓼（たで）」が好きな虫（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ピリッと辛い草「蓼（たで）」を好んで食べる虫がいる！', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('かむと辛い「蓼（たで）」の葉', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        tadeBugIcon(0, -14, 1.42) +
        text(0, 92, '他の虫は逃げても 大好きな虫が！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'からい はっぱ が だいすき な むし も いるんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('人の好みはみんな違う！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        diverseHeartsIcon(0, -14, 1.42) +
        text(0, 92, '「人それぞれ」のたとえだよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'すき な もの が ちがう のは とっても しぜん な こと だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：ちがう好みを楽しもう（taste） ----------
SCENES.push({
  id: 'taste',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ちがう好みがあるから、世界はおもしろい！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ピーマンが苦手？大好き？', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        bellPepperIcon(0, -14, 1.42) +
        text(0, 92, '同じ食べ物でも感じ方はいろいろ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'にがて な こ も だいすき な こ も どっち も いるよね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 「そういうのもいいね！」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        diverseHeartsIcon(0, -14, 1.42) +
        text(0, 92, 'ちがいを楽しく認め合おう！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ちがう このみ が ある から せかい は おもしろいんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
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
        g(badge('鮎の塩焼きと「蓼酢（たでず）」！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        ayuTadezuIcon(0, -16, 1.42) +
        text(0, 92, '日本料理の薬味にも使われるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'みどりいろ の さわやかな たでず が ゆうめい なんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('川辺に咲く身近な植物！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        tadeBugIcon(0, -16, 1.42) +
        text(0, 92, '小さな花を咲かせるよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'かわべ に はえる みぢかな しょくぶつ なんだね', { size: 21, w: 700, fill: C.muted });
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
        diverseHeartsIcon(-425, 0, 0.88) +
        text(70, 4, '「ひとの すききらいは みんな ちがって いい」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['辛い草「蓼」が好きな虫', C.accent],
        ['好みは人それぞれ', C.blueUi],
        ['鮎の塩焼きに蓼酢', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぞくの いちばん すきな たべものを きいて くらべてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          diverseHeartsIcon(0, -56, 1.32) +
          text(0, 62, '① 好きな食べ物を聞こう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく みんなの いちばん すき な もの は なにかな？', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          bellPepperIcon(0, -56, 1.32) +
          text(0, 62, '② ちがいも楽しく話そう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'おなじ ところ も ちがう ところ も もりあがるよ！', { size: 22, w: 700, fill: C.muted });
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
