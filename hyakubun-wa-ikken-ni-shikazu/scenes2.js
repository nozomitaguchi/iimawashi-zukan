// ------------------------------------------------------------
// 百聞は一見に如かず
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function eyeSeeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 0 Q 0 -34 44 0 Q 0 34 -44 0 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="16" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="0" r="7" fill="#1e1d19"/>
    <circle cx="-5" cy="-5" r="3.5" fill="#fff"/>
  </g>`;
}

function earHearIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -6 -28 C 22 -30 28 0 12 22 C 2 34 -14 30 -14 18" fill="none" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -2 -12 C 10 -12 12 4 2 12" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -28 -14 Q -36 0 -28 14 M -38 -20 Q -48 0 -38 20" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function elephantIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-20" cy="-6" rx="18" ry="22" fill="#9fb6c7" stroke="#4a3529" stroke-width="4"/>
    <circle cx="4" cy="-6" r="24" fill="#b4c9d8" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M 22 -2 Q 40 2 38 24 Q 36 32 28 28" fill="none" stroke="#b4c9d8" stroke-width="11" stroke-linecap="round"/>
    <path d="M 22 -2 Q 40 2 38 24 Q 36 32 28 28" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="12" cy="-12" r="3.5" fill="#1e1d19"/>
  </g>`;
}

function dogNumIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="26" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <polygon points="-24,-10 -30,-34 -8,-20" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="24,-10 30,-34 8,-20" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="10" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle" dominant-baseline="middle">100</text>
  </g>`;
}

function leafObserveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 20 C -36 -18 4 -34 32 -24 C 28 10 4 30 -38 20 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-4" cy="0" r="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="14" cy="-8" r="22" fill="${C.blueSoft}" fill-opacity="0.45" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="29" y1="8" x2="44" y2="24" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round"/>
  </g>`;
}

function scrollBookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-28" width="80" height="56" rx="6" fill="#fff5e0" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-48" y="-34" width="12" height="68" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="36" y="-34" width="12" height="68" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="4" font-size="28" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">漢書</text>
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
      text(-45, 14, '百聞は一見に如かず', { size: 64, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '100かいと 1かい、どっちが すごいの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(eyeSeeIcon(0, 4, 1.06), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「ひゃくぶんは いっけんに しかず」の いみは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '100かい きけば わかる', sub: 'はなし だけで ばっちり？', icon: earHearIcon(0, -50, 0.98) },
      { n: '2', title: '100かい聞くより1回見る', sub: 'ほんもの が いちばん！', icon: eyeSeeIcon(0, -50, 0.98) },
      { n: '3', title: '100びきの いぬを 数える', sub: 'ワンワン 大集合？', icon: dogNumIcon(0, -48, 0.96) },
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

// ---------- 4. 由来：100回聞く ＜ 1回見る（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('100かい きく（百聞）＜ 1かい じぶんで みる（一見）！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('百聞（100かい きく）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        earHearIcon(0, -14, 1.32) +
        text(0, 92, 'ことば だけだと イメージ しにくい…', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '「しかず」＝ かなわない・およばない の いみ だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('一見（1かい ほんものを みる！）', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        elephantIcon(0, -14, 1.32) +
        text(0, 92, 'ひとめで 大きさも すごさも わかる！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'じぶん の め で みる のが いちばん なんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 5. 見て・触って・感じる力（discover） ----------
SCENES.push({
  id: 'discover',
  draw(t) {
    let o = paperBg();
    o += pop(badge('きく だけじゃなく、みて・さわって・かんじよう！', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① じぶん で ためす チカラ', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        leafObserveIcon(0, -14, 1.32) +
        text(0, 92, 'ちかくで みると はっけん が いっぱい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'いろ・かたち・てざわり まで ぜんぶ わかるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② わくわく が あたまに のこる！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        eyeSeeIcon(0, -14, 1.32) +
        text(0, 92, 'たいけん した ことは わすれない！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'じぶん の めで たしかめる のが まなび の だいいっぽ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 34 });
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
        g(badge('れきしの ほん『漢書（かんじょ）』から！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        scrollBookIcon(0, -20, 1.32) +
        text(0, 92, 'とおい ばしょ は じっさいに いって 見る！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, '2000ねん ほど まえ の しょうぐん の ことば だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご にも にた ことわざ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('Seeing is believing（見ることは信じること）', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, 'せかいじゅう で「みる ちから」は 大事！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'じぶん の めで みる こと の 大切さ は おなじだね', { size: 22, w: 700, fill: C.muted });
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
        eyeSeeIcon(-425, 0, 0.85) +
        text(70, 4, '「100かい きくより 1かい みる ほうが わかる」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['100回聞く＜1回見る', C.accent],
        ['見て触って発見', C.blueUi],
        ['歴史書『漢書』が由来', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はっぱや むしを、ちかくで じっくり かんさつ しよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          leafObserveIcon(0, -56, 1.25) +
          text(0, 62, '① ちかくで じっくり 見よう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'しゃしん では わからない ひみつ が 見えるよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          eyeSeeIcon(0, -56, 1.25) +
          text(0, 62, '② みつけた 発見を 話そう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん の めで 見つけた ことは たからもの だよ！', { size: 23, w: 700, fill: C.muted });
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
