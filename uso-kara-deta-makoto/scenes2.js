// ------------------------------------------------------------
// うそから出た実（まこと）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function sparkTrueIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 -8 Q -28 -26 0 -26 Q 28 -26 28 -8 Q 28 10 8 10 L -2 22 L -6 10 Q -28 10 -28 -8 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 -18 L 4 -10 L 13 -9 L 6 -3 L 8 6 L 0 1 L -8 6 L -6 -3 L -13 -9 L -4 -10 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function nutTreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-5" y="4" width="10" height="22" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-6" r="20" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <circle cx="-8" cy="-8" r="4" fill="${C.redUi}"/>
    <circle cx="8" cy="-2" r="4" fill="${C.redUi}"/>
    <circle cx="0" cy="-16" r="4" fill="${C.redUi}"/>
  </g>`;
}

function magnifyingBoyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-4" cy="-4" r="16" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4"/>
    <line x1="8" y1="8" x2="22" y2="22" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <text x="-4" y="2" font-size="18" font-weight="900" fill="${C.blueUi}" text-anchor="middle">？</text>
  </g>`;
}

function iceCreamSurpriseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-13,2 13,2 0,28" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-8" r="15" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-8" cy="-4" r="7" fill="#f7c8d0"/>
    <circle cx="8" cy="-4" r="7" fill="${C.greenSoft}"/>
    <path d="M -24 -16 L -18 -12 M 24 -16 L 18 -12 M 0 -30 V -24" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function dreamVoiceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -4 L 4 -18 V 18 L -22 4 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-28" y="-5" width="8" height="10" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 14 -12 Q 22 0 14 12 M 22 -18 Q 32 0 22 18" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function gourdHorseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-8" cy="10" r="15" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <circle cx="-8" cy="-10" r="10" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <path d="M 8 -14 C 14 -24 24 -20 24 -10 C 24 -2 14 -2 10 4" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="18" cy="-14" r="2.5" fill="#4a3529"/>
    <path d="M -2 -20 L 4 -26 M 10 -24 L 14 -30" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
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
      text(-45, 14, 'うそから出た実', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '「まこと」って どんな意味なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(sparkTrueIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「うそから でた まこと」は どんな こと？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'うそをつくと木の実がなる', sub: 'ほんとに み が なるの？', icon: nutTreeIcon(0, -48, 0.98) },
      { n: '2', title: 'まこと君がうそを見破る', sub: 'おともだち の なまえ？', icon: magnifyingBoyIcon(0, -48, 0.98) },
      { n: '3', title: '冗談が本当になること', sub: 'ぐうぜん ホント に！？', icon: sparkTrueIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：冗談が偶然本当になる（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('冗談のつもりが、偶然「本当（まこと）」になっちゃった！', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('たとえば「きょうアイスあるかも！」', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        iceCreamSurpriseIcon(0, -14, 1.42) +
        text(0, 92, '冗談で言ったら 本当にあった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'じょうだん の つもり が ぐうぜん あたっちゃったよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「実（まこと）」＝本当のこと！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        sparkTrueIcon(0, -14, 1.42) +
        text(0, 92, 'びっくりする偶然のたとえ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'うそ や じょうだん から ほんとう が うまれる こと だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：前向きな言葉の力（honest） ----------
SCENES.push({
  id: 'honest',
  draw(t) {
    let o = paperBg();
    o += pop(badge('わるいうそはダメ！でも前向きな夢は声に出してみよう', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 困らせるうそはダメだよ！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        cross(0, -14, 0.52, C.redUi) +
        text(0, 92, '人を傷つけるうそは つかないでね', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'だれか を こまらせる わるい うそ は ついちゃ だめ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 「きっとできる！」と声に出そう', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        dreamVoiceIcon(0, -14, 1.42) +
        text(0, 92, '前向きな言葉が 夢を引き寄せる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'まえむきな ゆめ なら ほんとう に なったら うれしいね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('「ひょうたんから駒」も仲間！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        gourdHorseIcon(0, -16, 1.42) +
        text(0, 92, 'ひょうたんから馬が出る！？', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おもいがけない ぐうぜん を あらわす すてきな ことわざ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('昔の人のユーモアがいっぱい！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        sparkTrueIcon(0, -16, 1.42) +
        text(0, 92, 'びっくりを楽しく言葉に！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし の ひと は できごと を おもしろく ことば に したんだね', { size: 20, w: 700, fill: C.muted });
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
        sparkTrueIcon(-425, 0, 0.88) +
        text(70, 4, '「じょうだんで いった ことが ほんとうに なる」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['「実」＝本当のこと', C.accent],
        ['偶然ホントになる', C.blueUi],
        ['前向きな夢を言おう', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かなえたい ゆめを「いつか できるぞ！」と こえに だしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          dreamVoiceIcon(0, -56, 1.32) +
          text(0, 62, '① 夢を声に出してみよう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, '「いつか できるぞ！」と げんき に いって みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sparkTrueIcon(0, -56, 1.32) +
          text(0, 62, '② 叶える力がわいてくるよ！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ことば に すると やるき も ぐんぐん わいて くるね！', { size: 22, w: 700, fill: C.muted });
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
