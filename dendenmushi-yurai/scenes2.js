// ------------------------------------------------------------
// でんでんむし の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function snailShellIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 12 L 16 12 Q 22 12 20 6 Q 18 2 10 4 L -16 4 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.6"/>
    <circle cx="-4" cy="-2" r="12" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.8"/>
    <path d="M -4 -2 m -6 0 a 6 6 0 1 1 10 4 a 4 4 0 1 1 -6 -5" fill="none" stroke="#4a3529" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="14" y1="4" x2="18" y2="-6" stroke="#4a3529" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="18" y1="5" x2="23" y2="-3" stroke="#4a3529" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}
function callOutIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-14" width="40" height="24" rx="12" fill="#fffaf0" stroke="#4a3529" stroke-width="2.8"/>
    <text x="0" y="3" text-anchor="middle" font-size="11" font-weight="900" fill="${C.accent}">でよ!</text>
  </g>`;
}
function trainMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-10" width="36" height="20" rx="5" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="-12" y="-5" width="10" height="7" fill="#fff"/>
    <rect x="2" y="-5" width="10" height="7" fill="#fff"/>
  </g>`;
}
function sparkMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="2,-16 -10,2 0,2 -4,16 12,-4 2,-4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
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
      g(badge('きょうの いきもの', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'でんでんむし の ひみつ', { size: 54, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「でんでんむし」とも呼ぶの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(snailShellIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「でんでんむし」の「でんでん」って なに？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '電車みたいに長いから', sub: 'でんしゃ の 「でん」？', icon: trainMiniIcon(0, -48, 0.98) },
      { n: '2', title: '電気みたいに光るから', sub: 'ピカピカ ひかるの？', icon: sparkMiniIcon(0, -48, 0.98) },
      { n: '3', title: '殻から「出よ出よ」と呼ぶ声', sub: '「出でよ虫」→でんでんむし！', icon: snailShellIcon(0, -48, 0.98) }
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
    o += pop(badge('「出でよ、出でよ、虫！」→「ででむし」→「でんでんむし」！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「出でよ、出でよ！」の呼びかけ', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        callOutIcon(0, -14, 1.48) +
        text(0, 92, '殻に隠れた顔を出してほしくて', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の こども たち の あそびうた から 名前 に なったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「虫」だけど実は貝の仲間！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        snailShellIcon(0, -14, 1.48) +
        text(0, 92, '生まれた時から殻と一緒', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'さざえ や あさり と おなじ 「なんたいどうぶつ」 なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（shell） ----------
SCENES.push({
  id: 'shell',
  draw(t) {
    let o = paperBg();
    o += pop(badge('4本の角とうずまきの殻！かたつむりの体のひみつ', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 大きな角に目、小さな角は鼻', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        snailShellIcon(0, -14, 1.48) +
        text(0, 92, '「つのだせ やりだせ あたまだせ」', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'め は あかるい・くらい を かんじて、におい で ごはん を さがすよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 殻はカルシウムで大きくなる', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        callOutIcon(0, -14, 1.48) +
        text(0, 92, 'ブロック塀にいるのはお食事中！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'コンクリ の カルシウム を なめて じょうぶ な 殻 に するんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('「かたつむり」も昔の言葉から', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        snailShellIcon(0, -16, 1.48) +
        text(0, 92, '「笠つぶり（小さな笠）」説など', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'ちほう に よって 「まいまい」 や 「だいろ」 とも よばれるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('見つけたら観察のあとは手洗い', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        callOutIcon(0, -16, 1.48) +
        text(0, 92, 'やさしく見るのがおすすめ！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'あめ の ひ の おさんぽ で さがす と たのしい 生きもの だね', { size: 19, w: 700, fill: C.muted });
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
        snailShellIcon(-425, 0, 0.88) +
        text(70, 4, '「殻の中から『出よ 出よ』と呼びかけた言葉」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['出でよ虫→でんでんむし', C.accent],
        ['実は貝の仲間', C.blueUi],
        ['角は4本！', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あめの ひに かたつむりを みつけたら、角の かずや 殻の うずまきを かんさつ してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          snailShellIcon(0, -56, 1.32) +
          text(0, 62, '① 角4本を数えてみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ながい つの 2ほん に 目、みじかい つの 2ほん は 鼻 だよ！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          callOutIcon(0, -56, 1.32) +
          text(0, 62, '② 観察したら石けんで手洗い', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'さわらず そっと みる か、さわったら きれいに あらおうね！', { size: 20, w: 700, fill: C.muted });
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
