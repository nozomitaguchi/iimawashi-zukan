// ------------------------------------------------------------
// たこあげ（凧）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function kiteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-28" width="52" height="40" rx="4" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="-8" r="11" fill="${C.redUi}"/>
    <path d="M -20 12 Q -26 26 -14 34 M 20 12 Q 26 26 14 34" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 0 12 Q -2 24 4 36" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function takoyakiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 10 H 36 L 26 26 H -26 Z" fill="#e5c088" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="-14" cy="0" r="13" fill="#c77a3a" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="14" cy="0" r="13" fill="#c77a3a" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -22 -4 Q -14 -12 -6 -4 M 6 -4 Q 14 -12 22 -4" fill="none" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function squidOctoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,-24 -38,-4 -10,-4" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-32" y="-4" width="16" height="22" rx="6" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -4 2 H 8 L 4 -4 M 8 2 L 4 8" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="-4" r="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 16 10 Q 12 22 18 24 M 24 10 V 24 M 32 10 Q 36 22 30 24" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function mountainHighIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-36,24 0,-26 36,24" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="-12,-10 0,-26 12,-10 4,-4 0,-8 -4,-4" fill="#fffdf8" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
  </g>`;
}

function kanjiTakoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-34" width="68" height="68" rx="12" fill="#fffdf8" stroke="${C.accent}" stroke-width="4"/>
    <text x="0" y="5" font-size="48" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">凧</text>
  </g>`;
}

function windStreamIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 -12 H 16 A 10 10 0 1 0 16 -32" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -30 4 H 30 A 9 9 0 1 1 30 22" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -22 18 H 6" fill="none" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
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
      text(-45, 14, 'たこあげ（凧）', { size: 70, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'どうして うみの タコと おなじ なまえ？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(kiteIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：そらの「たこ」の なまえの ひみつは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'たこやきを食べて上げた', sub: 'あつあつ おやつ？', icon: takoyakiIcon(0, -48, 0.98) },
      { n: '2', title: '昔の「いか」が変わった', sub: 'イカ → タコ に変身！', icon: squidOctoIcon(0, -48, 0.98) },
      { n: '3', title: 'たかい所にあるから', sub: 'おやま の うえ？', icon: mountainHighIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：いかのぼり → タコ！（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしは「いかのぼり」！ 江戸のとんちで「たこ」に変身！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしは「いかのぼり」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        squidOctoIcon(0, -14, 1.38) +
        text(0, 92, 'ひらひら すがたが イカに そっくり！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '江戸時代に はやりすぎて 禁止に なったんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「イカじゃない、タコだよ！」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        kiteIcon(0, -14, 1.35) +
        text(0, 92, 'よびかたを 変えた お話が 有名！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'とんち みたいな おもしろい 歴史が あるんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：日本の漢字「凧」（kanji） ----------
SCENES.push({
  id: 'kanji',
  draw(t) {
    let o = paperBg();
    o += pop(badge('かんじの「凧」は、「風」＋「巾（布）」の にほんの かんじ！', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('①「風」の中に「巾（ぬの）」', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        kanjiTakoIcon(0, -14, 1.35) +
        text(0, 92, 'かぜを 受けて のぼる すがた！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'にほん で うまれた オリジナル漢字（国字）だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 1もじ で イメージ ばっちり', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        kiteIcon(0, -14, 1.32) +
        text(0, 92, 'そらへ ぐんぐん あがる ようす！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ユーモア と くふう が つまった すてきな 1文字だね', { size: 22, w: 700, fill: C.muted });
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
        g(badge('関西では 今も「いか」と呼ぶ地域も！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        squidOctoIcon(0, -16, 1.38) +
        text(0, 92, '関東「たこ」⇔ 関西の一部「いか」', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ちいき の 呼びかた に 昔の歴史が 残っているよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('風の ちから を つかう 科学！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        windStreamIcon(0, -16, 1.35) +
        text(0, 92, 'むかしは ニュースの 合図にも 使用！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'かぜ を うまく つかまえる りっぱな 科学の 遊びだよ', { size: 22, w: 700, fill: C.muted });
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
        squidOctoIcon(-425, 0, 0.85) +
        text(70, 4, '「むかしは『いか』と よんでいたのが かわった」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['昔は「いかのぼり」', C.accent],
        ['風＋巾＝漢字「凧」', C.blueUi],
        ['風を使う科学の遊び', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぜの ひに、そらの くもや かぜの むきを みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          windStreamIcon(0, -56, 1.25) +
          text(0, 62, '① 風の向きを かんじよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'くも の 動き や 木の ゆれ を 見てみよう！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kiteIcon(0, -56, 1.25) +
          text(0, 62, '② 風に向かって 走ろう！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'たこあげ は 風に むかって 走ると うまく 上がるよ！', { size: 22, w: 700, fill: C.muted });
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
