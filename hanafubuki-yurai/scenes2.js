// ------------------------------------------------------------
// 花吹雪（はなふぶき）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function sakuraBlizzardIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 -8 Q -6 -22 26 -8" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
    <path d="M -32 14 Q 2 0 34 14" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
    <ellipse cx="-16" cy="-16" rx="11" ry="6.5" fill="#f7a098" stroke="#4a3529" stroke-width="3" transform="rotate(-24 -16 -16)"/>
    <ellipse cx="14" cy="-22" rx="10" ry="6" fill="#fbc4c0" stroke="#4a3529" stroke-width="3" transform="rotate(18 14 -22)"/>
    <ellipse cx="6" cy="4" rx="11.5" ry="6.5" fill="#f7a098" stroke="#4a3529" stroke-width="3" transform="rotate(-14 6 4)"/>
    <ellipse cx="-20" cy="18" rx="9.5" ry="5.5" fill="#fbc4c0" stroke="#4a3529" stroke-width="3" transform="rotate(28 -20 18)"/>
    <ellipse cx="24" cy="20" rx="9.5" ry="5.5" fill="#f7a098" stroke="#4a3529" stroke-width="3" transform="rotate(-30 24 20)"/>
  </g>`;
}

function frozenFlowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="-28" width="56" height="56" rx="10" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="0" cy="-10" r="8" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="10" cy="0" r="8" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="10" r="8" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-10" cy="0" r="8" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="0" r="5" fill="${C.gold}"/>
    <path d="M -20 -18 L -8 -22 M 12 20 L 22 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function flowerSnowmanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="14" r="22" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="-12" r="15" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-12" cy="-24" r="6" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="-29" r="6" fill="#fbc4c0" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="12" cy="-24" r="6" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-5" cy="-14" r="2.2" fill="#4a3529"/>
    <circle cx="5" cy="-14" r="2.2" fill="#4a3529"/>
    <path d="M -4 -8 Q 0 -4 4 -8" fill="none" stroke="${C.redUi}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

function snowBlizzardIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 -10 H 12 A 8 8 0 1 0 12 -26" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -32 10 H 22 A 8 8 0 1 1 22 26" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-16" cy="-22" r="6" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="24" cy="-6" r="7" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-10" cy="22" r="6.5" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="10" cy="0" r="5" fill="#fff" stroke="${C.blueUi}" stroke-width="2.5"/>
  </g>`;
}

function sakuraCarpetIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="22" rx="40" ry="12" fill="#fbc4c0" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-7" y="-12" width="14" height="32" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-14" cy="-16" r="14" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="14" cy="-16" r="14" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-26" r="15" fill="#fbc4c0" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="-22" cy="22" rx="6" ry="3.5" fill="#f7a098"/>
    <ellipse cx="18" cy="20" rx="6" ry="3.5" fill="#f7a098"/>
  </g>`;
}

function hanaIkadaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-16" width="80" height="44" rx="12" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <path d="M -32 16 Q -16 8 0 16 T 32 16" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="-18" cy="-2" rx="11" ry="6" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="0" cy="2" rx="12" ry="6.5" fill="#fbc4c0" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="18" cy="-2" rx="11" ry="6" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="-6" cy="-10" rx="9" ry="5" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="10" cy="-10" rx="9" ry="5" fill="#fbc4c0" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function catchPetalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 16 C -24 4 -8 4 8 6 L 26 4 C 32 4 32 14 24 18 L 4 24 C -10 28 -26 24 -28 16 Z" fill="#f6d2b8" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="2" cy="-12" rx="13" ry="7.5" fill="#f7a098" stroke="#4a3529" stroke-width="3" transform="rotate(-18 2 -12)"/>
    <path d="M 18 -24 L 22 -28 M -14 -22 L -18 -26 M 2 -28 L 2 -33" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round"/>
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
      text(-45, 14, '花吹雪（はなふぶき）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '春なのに どうして「吹雪」なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(sakuraBlizzardIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「はなふぶき」とは どんな けしきのこと？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '桜の花びらが雪みたいに舞う', sub: 'ひらひら ピンクの ふぶき！', icon: sakuraBlizzardIcon(0, -48, 0.98) },
      { n: '2', title: '冬にお花が凍ってしまうこと', sub: 'こおりの なかの おはな？', icon: frozenFlowerIcon(0, -48, 0.98) },
      { n: '3', title: '花の形のゆきだるま', sub: 'おはな みたく つくった？', icon: flowerSnowmanIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：雪吹雪に見立てた花吹雪（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('春の風で舞う桜の花びらを「冬の雪吹雪」に見立てたよ！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('冬の「吹雪（ふぶき）」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        snowBlizzardIcon(0, -14, 1.38) +
        text(0, 92, '風で 雪が ひらひら 舞い上がる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'まっしろ な ゆき が よこ に とぶ けしき だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('春の「花吹雪（はなふぶき）」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        sakuraBlizzardIcon(0, -14, 1.38) +
        text(0, 92, 'まるで ピンクの 雪みたいだね！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'はなびら を ゆき に みたてた うつくしい ことば', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：一斉に散るピンクのじゅうたん（spring） ----------
SCENES.push({
  id: 'spring',
  draw(t) {
    let o = paperBg();
    o += pop(badge('桜がいっせいに咲いて散るから、すてきな景色になるよ！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① いっせいに 舞い散る桜', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        sakuraBlizzardIcon(0, -14, 1.38) +
        text(0, 92, 'そら いっぱい に ピンクの 花びら！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'はるかぜ に のって ひらひら おどる みたい', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 地面は ピンクのじゅうたん！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        sakuraCarpetIcon(0, -14, 1.35) +
        text(0, 92, 'あしもと まで ふわふわ きれい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'あるく だけ で わくわく して くるね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('川に浮かぶ「花筏（はないかだ）」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        hanaIkadaIcon(0, -16, 1.38) +
        text(0, 92, 'いかだ みたいに 帯状に ながれる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あおい かわ と ピンク の たいひ が うつくしいね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('桜をあらわす 日本語の豊かさ', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        sakuraCarpetIcon(0, -16, 1.35) +
        text(0, 92, '花吹雪・花筏・桜吹雪…', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'きせつ の けしき を たのしむ こころ が つまって いるよ', { size: 22, w: 700, fill: C.muted });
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
        sakuraBlizzardIcon(-425, 0, 0.85) +
        text(70, 4, '「さくらのはなびらが ゆきみたいに まいちる けしき」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['花びらを雪に見立てた', C.accent],
        ['地面はピンクのじゅうたん', C.blueUi],
        ['川に浮かぶと「花筏」', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はるに まいちる さくらの はなびらを キャッチ してみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          catchPetalIcon(0, -56, 1.32) +
          text(0, 62, '① 舞い散る桜を 1枚キャッチ！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ひらひら おちる はなびら を てのひら に！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sakuraBlizzardIcon(0, -56, 1.28) +
          text(0, 62, '②「はなふぶき だね！」と言おう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく に つたえたら ちょっと おとな みたいだよ！', { size: 22, w: 700, fill: C.muted });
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
