// ------------------------------------------------------------
// こんぺいとう の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function konpeitoPiece(cx, cy, r, fill, rot = 0) {
  let pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.68;
    pts.push(`${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <polygon points="${pts.join(' ')}" fill="${fill}" stroke="#4a3529" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="${-r * 0.22}" cy="${-r * 0.22}" r="${r * 0.16}" fill="#fff" opacity="0.7"/>
  </g>`;
}

function konpeitoClusterIcon(x, y, s = 1, t = 0) {
  const r = Math.sin(t * 2) * 8;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${konpeitoPiece(-22, -16, 22, '#f5a8b8', r)}
    ${konpeitoPiece(24, -14, 21, '#8ecae6', -r)}
    ${konpeitoPiece(-18, 22, 20, '#a8e0b8', -r * 0.7)}
    ${konpeitoPiece(20, 22, 22, '#fde08d', r * 0.8)}
    ${konpeitoPiece(0, 2, 24, '#fffdf5', r * 0.5)}
  </g>`;
}

function craftsmanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-22" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-24" y="-38" width="48" height="10" rx="5" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -28 36 C -28 4 28 4 28 36 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="20" r="8" fill="#fff"/>
  </g>`;
}

function mountainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-46,32 -12,-34 22,32" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="-8,32 22,-22 48,32" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="-22,-14 -12,-34 -2,-14" fill="#fff"/>
  </g>`;
}

function sailShipIcon(x, y, s = 1, t = 0) {
  const bob = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y + bob}) scale(${s})">
    <path d="M -42 12 H 42 L 30 34 H -30 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="0" y1="12" x2="0" y2="-38" stroke="#4a3529" stroke-width="5"/>
    <path d="M 0 -34 Q 34 -18 32 4 H 0 Z" fill="#fffdf5" stroke="#4a3529" stroke-width="4"/>
    <path d="M 0 -28 Q -24 -16 -22 4 H 0 Z" fill="${C.redSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -48 36 Q -24 28 0 36 T 48 36" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function rotatingPanIcon(x, y, s = 1, t = 0) {
  const rot = (t * 45) % 360;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="46" ry="38" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="6"/>
    <ellipse cx="0" cy="4" rx="36" ry="29" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <g transform="rotate(${rot})">
      ${konpeitoPiece(-12, -8, 12, '#f5a8b8', 0)}
      ${konpeitoPiece(12, -4, 12, '#8ecae6', 20)}
      ${konpeitoPiece(0, 12, 13, '#fde08d', 40)}
    </g>
    <path d="M -52 -16 A 56 56 0 0 1 -28 -44" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="-24,-48 -36,-46 -28,-35" fill="${C.redUi}"/>
  </g>`;
}

function giftBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-22" width="76" height="58" rx="8" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="0" y1="-22" x2="0" y2="36" stroke="${C.redUi}" stroke-width="8"/>
    <line x1="-38" y1="6" x2="38" y2="6" stroke="${C.redUi}" stroke-width="8"/>
    <circle cx="0" cy="6" r="9" fill="${C.yellow}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function magnifierIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="16" y1="16" x2="40" y2="40" stroke="${C.ochre}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="-4" cy="-6" r="28" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    ${konpeitoPiece(-4, -6, 15, '#f5a8b8', 15)}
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
      text(-45, 14, 'こんぺいとう の ひみつ', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして トゲトゲで ふしぎな なまえ？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(konpeitoClusterIcon(0, 4, 1.08, t), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 220, 805, { s: 0.48, start: cue(2) - 0.35, side: 'right' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「こんぺいとう」の なまえは どこから きた？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'こんぺいさん が つくった', sub: 'めいじん の なまえ？', icon: craftsmanIcon(0, -52, 0.98) },
      { n: '2', title: 'こんぺいの やま で とれた', sub: 'おかし の やま？', icon: mountainIcon(0, -52, 0.98) },
      { n: '3', title: 'とおい 外国の おかし', sub: 'ふねで やってきた！', icon: sailShipIcon(0, -52, 0.96, t) },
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
        text(0, 62, c.title, { size: 30, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：ポルトガル語コンフェイト（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ポルトガルから やってきた「コンフェイト」→「こんぺいとう」！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ポルトガル の さとうがし', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sailShipIcon(0, -16, 1.28, t) +
        text(0, 92, '400ねん いじょう まえに ふねで 伝来！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ポルトガルご で「コンフェイト（confeito）」だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おと の へんしん！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('コンフェイト → こんぺいとう', { fill: C.ochre, color: '#fff', size: 32, pad: 26 }), { x: 0, y: -22 }) +
        text(0, 88, 'にほんじんの みみに こう きこえたんだね！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'うみを わたって すっかり にほん の おかし に', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 38 });
    return o;
  }
});

// ---------- 5. ツノのひみつ（horns） ----------
SCENES.push({
  id: 'horns',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おほしさま みたいな ツノは、じぶんで にょきにょき できる！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('かたに いれて つくるわけじゃ ない！', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        rotatingPanIcon(0, -14, 1.32, t) +
        text(0, 92, '大きな なべを ぐるぐる まわしながら…', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさな つぶに すこしずつ さとうみつ を かけるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('なんと 2しゅうかん も かけて 完成！', { fill: C.redUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        konpeitoClusterIcon(0, -14, 1.30, t) +
        text(0, 92, 'じっくり そだてると ツノが にょきにょき！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ころがり ながら さとう が かさなって ふしぎな 形に', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 36 });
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
        g(badge('おとのさま への 特別な プレゼント！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        giftBoxIcon(0, -22, 1.32) +
        text(0, 92, 'むかしは とても めずらしい 宝物 だったよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'しょくにんさんは おとや てざわり で 調整 するんだ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('かがくしゃ も 研究 する ふしぎ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        magnifierIcon(0, -20, 1.32) +
        text(0, 92, 'ツノが できる しくみ は じつは 超おもしろい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, '物理学 の けんきゅう テーマ にも なっているよ', { size: 23, w: 700, fill: C.muted });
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
        sailShipIcon(-425, 0, 0.85, t) +
        text(70, 4, '「とおい 外国の おかしの なまえ」でした！', { size: 39, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ポルトガル語コンフェイト', C.accent],
        ['2週間まわしてツノ成長', C.blueUi],
        ['科学者も研究する形', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'こんぺいとうを みたら、ツノが いくつ あるか かぞえてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          konpeitoClusterIcon(0, -58, 1.25, t) +
          text(0, 62, '① ツノの かず を かぞえよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ひとつぶに 20〜30こ くらい あることも！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          magnifierIcon(0, -58, 1.22) +
          text(0, 62, '② かたち を じっくり くらべよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ひとつずつ ぜんぶ ちがう 世界に1つの 星だよ！', { size: 23, w: 700, fill: C.muted });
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
