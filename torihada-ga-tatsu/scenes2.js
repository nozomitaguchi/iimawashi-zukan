// ------------------------------------------------------------
// 鳥肌（とりはだ）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function goosebumpsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 16 Q -18 4 -10 16 Q 0 2 10 16 Q 18 4 30 16 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-18" y1="8" x2="-20" y2="-10" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="0" y1="6" x2="0" y2="-14" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="18" y1="8" x2="20" y2="-10" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-18" cy="-18" r="3" fill="${C.blueUi}"/>
    <circle cx="18" cy="-18" r="3" fill="${C.blueUi}"/>
  </g>`;
}

function featherIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 22 C -14 -8 4 -24 22 -20 C 20 -2 4 14 -18 22 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-22" y1="26" x2="14" y2="-12" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function waterDropsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -12 -8 C -12 -8 -20 4 -20 10 A 8 8 0 0 0 -4 10 C -4 4 -12 -8 -12 -8 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M 10 -18 C 10 -18 0 -4 0 4 A 10 10 0 0 0 20 4 C 20 -4 10 -18 10 -18 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function fluffyCatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-18,-10 -22,-24 -8,-16" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="18,-10 22,-24 8,-16" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="0" cy="2" r="20" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-7" cy="0" r="2.8" fill="#4a3529"/>
    <circle cx="7" cy="0" r="2.8" fill="#4a3529"/>
    <path d="M -26 -2 L -20 0 M 26 -2 L 20 0 M -26 6 L -20 6 M 26 6 L 20 6" stroke="${C.ochre}" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function gooseBirdIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-2" cy="10" rx="20" ry="12" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 10 4 C 14 -6 12 -18 18 -18" fill="none" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <circle cx="18" cy="-18" r="7" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <polygon points="24,-18 32,-15 24,-12" fill="${C.gold}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function warmJacketIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -22 H 14 L 28 -4 L 18 6 L 14 -2 V 24 H -14 V -2 L -18 6 L -28 -4 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="0" y1="-22" x2="0" y2="24" stroke="#fffaf0" stroke-width="3"/>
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
      g(badge('きょうの からだことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '鳥肌（とりはだ）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '人間の腕なのに なぜ「鳥」の名前？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(goosebumpsIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1710, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：とりはだが たつ しくみは どれ？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '本当に鳥の羽が生えてくる', sub: 'パタパタ とべるかな？', icon: featherIcon(0, -48, 0.98) },
      { n: '2', title: 'お水の粒が皮膚にしみこむ', sub: 'ぷつぷつ みずてき？', icon: waterDropsIcon(0, -48, 0.98) },
      { n: '3', title: '寒さや驚きで毛穴がふくらむ', sub: 'ちいさな きんにく！', icon: goosebumpsIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：毛穴がプツプツ盛り上がり鳥の肌にそっくり（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('皮膚の小さな筋肉がギュッ！毛穴が鳥の肌にそっくり！', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('寒さ・驚きで筋肉がギュッ！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        goosebumpsIcon(0, -14, 1.42) +
        text(0, 92, 'うぶ毛がピン！毛穴がプツプツ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさな きんにく が ちぢんで もりあがるんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('鳥の羽のあとにそっくり！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        gooseBirdIcon(0, -14, 1.42) +
        text(0, 92, 'だから「鳥肌」と呼ぶんだよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'はね を とった トリ の はだ に にて いるんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：毛を立てて体を守るしくみ（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += pop(badge('毛を立てて空気のふとんを作る！体を守る反応だよ', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 動物は毛で空気のふとん！', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        fluffyCatIcon(0, -14, 1.42) +
        text(0, 92, 'あたたかくしたり 大きく見せたり！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ネコちゃん が け を さかだてる の と おなじ しくみ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 人間にも残るすごい仕組み！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        goosebumpsIcon(0, -14, 1.42) +
        text(0, 92, '「寒いよ！」の体からのサイン！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし から の からだ を まもる はたらき が のこって いるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('英語は「グースバンプス」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        gooseBirdIcon(0, -16, 1.42) +
        text(0, 92, '英語でもガチョウの肌にたとえる！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'せかいじゅう で トリ の はだ に たとえる の が おもしろいね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('感動した時にも鳥肌が立つ！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        goosebumpsIcon(0, -16, 1.42) +
        text(0, 92, 'すてきな歌にゾクッと感動！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'さむさ だけ じゃ なく かんどう した とき にも でるんだよ', { size: 20, w: 700, fill: C.muted });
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
        goosebumpsIcon(-425, 0, 0.88) +
        text(70, 4, '「さむさや おどろきで けあなが ふくらむから」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['毛穴が鳥の肌にそっくり', C.accent],
        ['体を守る空気のふとん', C.blueUi],
        ['英語もガチョウの肌', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'とりはだが たったら、あったかい うわぎを きよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          goosebumpsIcon(0, -56, 1.32) +
          text(0, 62, '① 体のサインに気づこう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ぷつぷつ は「さむいよ！」の たいせつな サイン だよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          warmJacketIcon(0, -56, 1.32) +
          text(0, 62, '② 上着を羽織ってポカポカ！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'かぜ を ひかない ように あたたかく すごそうね！', { size: 22, w: 700, fill: C.muted });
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
