// ------------------------------------------------------------
// 節分（せつぶん）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function beanBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-6" width="36" height="24" rx="3" fill="#e8c38e" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="-8" cy="-8" r="5" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2.2"/>
    <circle cx="0" cy="-12" r="5" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2.2"/>
    <circle cx="9" cy="-8" r="5" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2.2"/>
    <line x1="-18" y1="2" x2="18" y2="2" stroke="${C.ochre}" stroke-width="2.5"/>
  </g>`;
}

function snowDayIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -20 V 20 M -20 0 H 20 M -14 -14 L 14 14 M 14 -14 L -14 14" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="5" fill="#fff" stroke="${C.blueUi}" stroke-width="2.5"/>
  </g>`;
}

function fourSeasonsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-20" width="18" height="18" rx="4" fill="#f7b7c3" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="2" y="-20" width="18" height="18" rx="4" fill="#82cf8c" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="-20" y="2" width="18" height="18" rx="4" fill="#f0a85b" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="2" y="2" width="18" height="18" rx="4" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.6"/>
  </g>`;
}

function oniMaskIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-11,-12 -15,-22 -4,-15" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="11,-12 15,-22 4,-15" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="0" cy="2" r="16" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="-6" cy="-1" r="2.5" fill="#fff"/>
    <circle cx="6" cy="-1" r="2.5" fill="#fff"/>
    <path d="M -7 8 Q 0 4 7 8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

function calendarFebIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-18" width="40" height="38" rx="5" fill="#fffaf0" stroke="#4a3529" stroke-width="3.2"/>
    <rect x="-20" y="-18" width="40" height="12" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <text x="0" y="9" font-size="18" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">2/2·3</text>
  </g>`;
}

function springBudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="20" x2="0" y2="-4" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="-10" r="9" fill="#f7a8b8" stroke="${C.redUi}" stroke-width="2.8"/>
    <path d="M 0 6 C -14 4 -14 -4 -4 -2 Z" fill="#77c37c" stroke="${C.accent}" stroke-width="2.5"/>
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
      g(badge('きょうの きせつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '節分（せつぶん）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'じつは1年に4回あったってホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(beanBoxIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「せつぶん」とは もともと どんな ひ？', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '雪が降りだす寒い日', sub: 'ふゆ の はじまり？', icon: snowDayIcon(0, -48, 0.98) },
      { n: '2', title: '季節を分ける変わり目の日', sub: 'はる・なつ・あき・ふゆ！', icon: fourSeasonsIcon(0, -48, 0.98) },
      { n: '3', title: '鬼さんと運動会をする日', sub: 'かけっこ たいかい？', icon: oniMaskIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：春夏秋冬を分ける日（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「節分」＝春夏秋冬の「季節を分ける日」だよ！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('立春・立夏・立秋・立冬の前日！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        fourSeasonsIcon(0, -14, 1.48) +
        text(0, 92, 'もともとは1年に4回あったよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '4つ の きせつ の かわりめ ぜんぶ が「せつぶん」だったんだ', { size: 18, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('特に大切な「立春の前日（2月）」！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        springBudIcon(0, -14, 1.48) +
        text(0, 92, '春を迎えるおおみそかみたいな日！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'あたらしい はる が はじまる 2がつ を いちばん いわったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り：悪いものを払う豆まき（mame） ----------
SCENES.push({
  id: 'mame',
  draw(t) {
    let o = paperBg();
    o += pop(badge('季節の変わり目に元気を願うのが「豆まき」だよ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 風邪や悪いことを「鬼」に例えた！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        oniMaskIcon(0, -14, 1.48) +
        text(0, 92, '「鬼は外！」で悪いものを追い払う！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 140, 'きせつ の かわりめ に げんき で いられる よう に ねがったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 「福は内！」で豆をまく！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        beanBoxIcon(0, -14, 1.48) +
        text(0, 92, '健康としあわせを呼ぶおまじない！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かぞく みんな の えがお を ねがう すてき な ぎょうじ だね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1735, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('2月2日になる年もあるんだよ！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        calendarFebIcon(0, -16, 1.48) +
        text(0, 92, '地球の公転リズムで日付が動く！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'りっしゅん の ひ が すこし ずれる から なんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('炒った豆を使うのにも理由が！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        beanBoxIcon(0, -16, 1.48) +
        text(0, 92, '悪いことから芽が出ない願い！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'まめ を いる こと で まいた あと め が でない ように するよ', { size: 18, w: 700, fill: C.muted });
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
        fourSeasonsIcon(-425, 0, 0.88) +
        text(70, 4, '「季節と季節を分ける変わり目の日」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['もともとは年に4回', C.accent],
        ['立春の前日が特別に', C.blueUi],
        ['元気を願う豆まき', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'せつぶんの ころに、はるの ちいさな めを さがしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          springBudIcon(0, -56, 1.32) +
          text(0, 62, '① 梅のつぼみや新芽を探そう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'さむい なか にも はる の サイン が かくれて いるよ', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          fourSeasonsIcon(0, -56, 1.32) +
          text(0, 62, '② こよみの上ではもうすぐ春！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'げんき に きせつ の かわりめ を たのしもう ね！', { size: 20, w: 700, fill: C.muted });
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
