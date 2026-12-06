// ------------------------------------------------------------
// 座布団（ざぶとん）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function zabutonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -10 Q 0 -18 24 -10 Q 28 4 22 14 Q 0 22 -22 14 Q -28 4 -24 -10 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -14 -4 Q 0 -10 14 -4" fill="none" stroke="#ffd6cc" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="0" cy="2" r="3.5" fill="${C.gold}"/>
    <circle cx="-23" cy="-9" r="3" fill="${C.gold}"/>
    <circle cx="23" cy="-9" r="3" fill="${C.gold}"/>
    <circle cx="-21" cy="14" r="3" fill="${C.gold}"/>
    <circle cx="21" cy="14" r="3" fill="${C.gold}"/>
  </g>`;
}

function crunchSoundIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 8 L -12 -10 L -2 8 L 8 -10 L 18 8" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="-12" cy="-16" r="3.5" fill="${C.redUi}"/>
    <circle cx="8" cy="-16" r="3.5" fill="${C.redUi}"/>
  </g>`;
}

function crayfishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="14" ry="18" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -12 -6 C -24 -14 -24 -22 -14 -20 C -10 -18 -14 -14 -10 -12" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.8"/>
    <path d="M 12 -6 C 24 -14 24 -22 14 -20 C 10 -18 14 -14 10 -12" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.8"/>
    <circle cx="-5" cy="-6" r="2.2" fill="#fff"/>
    <circle cx="5" cy="-6" r="2.2" fill="#fff"/>
  </g>`;
}

function strawMatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="25" ry="16" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <ellipse cx="0" cy="4" rx="16" ry="10" fill="none" stroke="${C.ochre}" stroke-width="2.5"/>
    <ellipse cx="0" cy="4" rx="7" ry="4" fill="none" stroke="${C.ochre}" stroke-width="2.2"/>
  </g>`;
}

function rakugoFanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="22" ry="9" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -10 2 L 14 -18 L 20 -10 L -4 6 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-8" cy="-12" r="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2.8"/>
  </g>`;
}

function seamCheckIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-16" width="44" height="32" rx="6" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <line x1="-18" y1="16" x2="18" y2="16" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-18" y1="-16" x2="18" y2="-16" stroke="#4a3529" stroke-width="3" stroke-dasharray="5 4"/>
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
      g(badge('きょうの せいかつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '座布団（ざぶとん）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'いつごろ日本に生まれたの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(zabutonIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 210, 815, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ざぶとん」の なまえの いみは どれ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ざくざく音がするふとん', sub: 'ざくざく おと が する？', icon: crunchSoundIcon(0, -48, 0.98) },
      { n: '2', title: '座るための小さなふとん', sub: 'すわる「ざ」＋「ふとん」！', icon: zabutonIcon(0, -48, 0.98) },
      { n: '3', title: 'ザリガニの形のふとん', sub: 'まっか な ハサミ？', icon: crayfishIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：円座から江戸の「座＋布団」へ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('平安のわら「円座」→江戸時代に綿が広まり「座布団」へ！', { fill: C.blueUi, size: 28, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('平安時代はわらの「円座（えんざ）」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        strawMatIcon(0, -14, 1.42) +
        text(0, 92, 'むかしは丸い敷物に座っていたよ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'わら を あんだ しきもの が おきゃくさま よう だったんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('江戸時代に「座＋布団」が誕生！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        zabutonIcon(0, -14, 1.42) +
        text(0, 92, '綿が広まりふかふかに大進化！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'すわる「ざ」と「ふとん」で「ざぶとん」に なったんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：おもてなしと落語の大活躍（rakugo） ----------
SCENES.push({
  id: 'rakugo',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おもてなしの道具＆落語ではいろんなものに変身！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① お客さまを迎えるおもてなし！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -136 }) +
        zabutonIcon(0, -14, 1.42) +
        text(0, 92, '和室でくつろいでもらう心づかい', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'たいせつ な おきゃくさま に さっと だす どうぐ なんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 落語では枕や荷物に変身！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        rakugoFanIcon(0, -14, 1.42) +
        text(0, 92, '1枚でいろんな小道具に見立てる！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'たたんで まくら や にもつ に する すごい わざ が あるんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('座布団には「前」と「後ろ」がある！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        seamCheckIcon(0, -16, 1.42) +
        text(0, 92, '縫い目のないツルッとした辺が前！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'ぬいめ の ある ほう が うしろ に なる しくみ なんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('お客さまに出すときのやさしいマナー', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        zabutonIcon(0, -16, 1.42) +
        text(0, 92, '前を向けて出すととってもスマート！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'しって いる と ちょっと じまん できる わしつ の マナー だよ', { size: 20, w: 700, fill: C.muted });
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
        zabutonIcon(-425, 0, 0.88) +
        text(70, 4, '「すわる ための ちいさな ふとん」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['座る「座」＋「布団」', C.accent],
        ['落語でも大活躍', C.blueUi],
        ['縫い目のない辺が前', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ざぶとんの ぬいめが ない「まえ」を さがしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          seamCheckIcon(0, -56, 1.32) +
          text(0, 62, '① 4つの辺をさわってチェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ぬいめ が ない ツルッと した へん が まえ だよ', { size: 21, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          zabutonIcon(0, -56, 1.32) +
          text(0, 62, '② おうちの人に教えてあげよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'きっと「よく しってるね！」と びっくり するよ！', { size: 21, w: 700, fill: C.muted });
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
