// ------------------------------------------------------------
// 大福（だいふく）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function daifukuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="30" ry="22" fill="#fff" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="8" rx="17" ry="11" fill="#5d3a2e" opacity="0.9"/>
    <path d="M -22 0 Q 0 -10 22 0" fill="none" stroke="#eee5d3" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-12" cy="-6" r="2.2" fill="#d9cbb3"/>
    <circle cx="14" cy="-4" r="2.2" fill="#d9cbb3"/>
  </g>`;
}

function bigBagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -10 -24 L -26 6 C -28 24 28 24 26 6 L 10 -24 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-12" y1="-16" x2="12" y2="-16" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <text x="0" y="10" font-size="16" font-weight="900" fill="${C.ochre}" text-anchor="middle">袋</text>
  </g>`;
}

function fullBellyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="26" fill="#fff" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="6" r="16" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <path d="M -7 4 Q 0 11 7 4" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-24" cy="-16" r="4" fill="${C.gold}"/>
    <circle cx="24" cy="-16" r="4" fill="${C.gold}"/>
  </g>`;
}

function miniOwlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="22" ry="24" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-8" cy="-4" r="7" fill="#fff" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="8" cy="-4" r="7" fill="#fff" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-8" cy="-4" r="2.8" fill="#4a3529"/>
    <circle cx="8" cy="-4" r="2.8" fill="#4a3529"/>
    <polygon points="0,1 -5,8 5,8" fill="${C.gold}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function luckySignIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-22" width="64" height="44" rx="8" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-25" y="-15" width="50" height="30" rx="4" fill="#fffaf0"/>
    <text x="0" y="6" font-size="20" font-weight="900" fill="${C.redUi}" text-anchor="middle">大福</text>
  </g>`;
}

function ichigoDaifukuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="28" ry="18" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 -22 C 12 -12 12 4 0 8 C -12 4 -12 -12 0 -22 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -8 -18 L 0 -14 L 8 -18" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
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
      g(badge('きょうの たべものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '大福（だいふく）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'むかしは 違う漢字だったって ホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(daifukuIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「だいふく」の もとの漢字は どれ？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '大きな袋の「大袋」', sub: 'おおぶくろ の こと？', icon: bigBagIcon(0, -48, 0.98) },
      { n: '2', title: 'おなかがいっぱい「大腹」', sub: 'ぽんぽん ふくれる おもち！', icon: fullBellyIcon(0, -48, 0.98) },
      { n: '3', title: '大きなふくろう「大梟」', sub: 'ふくろう の なかま？', icon: miniOwlIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 26, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：腹太餅→大腹餅（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('江戸時代の「腹太餅」→「大腹餅（だいふくもち）」が由来！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うずら餅を大きくして「腹太餅」', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        fullBellyIcon(0, -14, 1.38) +
        text(0, 92, '食べると おなかがいっぱいに！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おなか が ふくれる から「だいふく（大腹）もち」', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('もとは「腹（おなか）」の漢字！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        daifukuIcon(0, -14, 1.38) +
        text(0, 92, '腹もちがいい 大きなお餅だった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'しあわせ の「福」じゃ なくて「腹」だったんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：縁起のいい「大福」にチェンジ！（lucky） ----------
SCENES.push({
  id: 'lucky',
  draw(t) {
    let o = paperBg();
    o += pop(badge('同じ読みの「大きな幸せ（大福）」に変えて大ヒット！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 大腹 → 大福 にチェンジ！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        luckySignIcon(0, -14, 1.42) +
        text(0, 92, '「大きな幸せ」のほうが縁起いい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おなじ よみ の おめでたい かんじ に かえたんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 江戸の町で 大人気に！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        daifukuIcon(0, -14, 1.38) +
        text(0, 92, 'すてきな名前で みんな笑顔に！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おみやげ や おいわい にも よろこばれる おかし に なったよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 31 });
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
        g(badge('昔は「塩味」あんこが主流！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        daifukuIcon(0, -16, 1.38) +
        text(0, 92, '砂糖が高価で 塩でうまみUP！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あずき の おいしさ を しお で ひきだして いたんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('進化し続ける いちご大福など！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        ichigoDaifukuIcon(0, -16, 1.42) +
        text(0, 92, 'いちご大福・クリーム大福も大人気！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'いまも どんどん あたらしい だいふく が うまれて いるよ', { size: 20, w: 700, fill: C.muted });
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
        fullBellyIcon(-425, 0, 0.85) +
        text(70, 4, '「おなかが いっぱいに なる『おおはら』」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['もとは「大腹餅」', C.accent],
        ['縁起よく「大福」へ', C.blueUi],
        ['昔は塩大福が定番', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'だいふくを たべる とき、おなかも こころも ふくを かんじよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          daifukuIcon(0, -56, 1.32) +
          text(0, 62, '① ふわふわお餅を味わおう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'おなか ぽんぽん、まんぷく の しあわせ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          luckySignIcon(0, -56, 1.32) +
          text(0, 62, '② 大きな幸せぽかぽか！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく と わけて たべると もっと うれしいよ！', { size: 22, w: 700, fill: C.muted });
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
