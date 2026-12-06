// ------------------------------------------------------------
// のどから手が出る
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function treasureWantIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-8" width="68" height="40" rx="8" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -34 -8 Q 0 -30 34 -8 Z" fill="#c79546" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-8" y="-12" width="16" height="18" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -20 -30 L -16 -22 L -8 -20 L -16 -18 L -20 -10 L -24 -18 L -32 -20 L -24 -22 Z" fill="${C.gold}"/>
    <path d="M 24 -34 L 27 -27 L 34 -25 L 27 -23 L 24 -16 L 21 -23 L 14 -25 L 21 -27 Z" fill="${C.redUi}"/>
  </g>`;
}

function scarfThroatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-14" r="20" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <rect x="-24" y="4" width="48" height="16" rx="7" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="4" y="16" width="14" height="22" rx="5" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -10 -16 L -4 -12 M 10 -16 L 4 -12" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -6 -4 Q 0 -8 6 -4" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function micSingIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-14" r="18" fill="#cbd5e1" stroke="#4a3529" stroke-width="4"/>
    <line x1="-17" y1="-14" x2="17" y2="-14" stroke="#4a3529" stroke-width="3"/>
    <rect x="-8" y="4" width="16" height="30" rx="6" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <path d="M 24 -22 L 24 -6 M 24 -22 L 36 -26 L 36 -10" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="20" cy="-6" r="4.5" fill="${C.redUi}"/><circle cx="32" cy="-10" r="4.5" fill="${C.redUi}"/>
  </g>`;
}

function gulpFeastIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-8" cy="14" rx="38" ry="16" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -34 10 Q -8 -18 18 10 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-18" cy="-4" r="6" fill="${C.gold}"/>
    <circle cx="-2" cy="-8" r="6" fill="${C.accent}"/>
    <path d="M 22 -12 Q 36 -18 42 -6 Q 36 4 22 -2" fill="#fde3c8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 10 -24 Q 12 -34 18 -38 M -6 -26 Q -4 -36 2 -40" fill="none" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function fourWantsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-28" width="34" height="26" rx="6" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="8" y="-28" width="34" height="26" rx="6" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-42" y="6" width="34" height="26" rx="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="8" y="6" width="34" height="26" rx="6" fill="#fde2e2" stroke="#4a3529" stroke-width="3.5"/>
    <text x="-25" y="-12" font-size="16" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">本</text>
    <text x="25" y="-12" font-size="16" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">食</text>
    <text x="-25" y="21" font-size="16" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">遊</text>
    <text x="25" y="21" font-size="16" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">時</text>
  </g>`;
}

function planGoalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-32" width="64" height="68" rx="10" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 -14 L -10 -6 L 2 -18" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="8" y1="-12" x2="22" y2="-12" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M -18 6 L -10 14 L 2 2" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="8" y1="8" x2="22" y2="8" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="-32" r="9" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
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
      g(badge('きょうの いいまわし', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'のどから手が出る', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'ほんとうに くちから てが にょきっと？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(treasureWantIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「のどから てが でる」は どんな きもち？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'のどが いたくて こまる', sub: 'マフラー ぐるぐる？', icon: scarfThroatIcon(0, -50, 0.98) },
      { n: '2', title: 'ほしくて たまらない！', sub: 'キラキラ ほしい度MAX', icon: treasureWantIcon(0, -48, 0.98) },
      { n: '3', title: 'おおきな こえで うたう', sub: 'マイクで 熱唱？', icon: micSingIcon(0, -50, 0.98) },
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
        text(0, 62, c.title, { size: 29, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：ごちそうにゴクッ！（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ごちそうを みて ゴクッ！すぐ たべたい きもち の たとえ', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('おなか ぺこぺこ…ゴクッ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        gulpFeastIcon(0, -10, 1.32) +
        text(0, 92, 'のどの おくから 手が とびだしそう！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'いますぐ つかんで たべたい くらいの イメージだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('どうしても ほしい！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        treasureWantIcon(0, -12, 1.32) +
        text(0, 92, '「のどから手が出る」に なったよ', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ほしくて たまらない 強い きもちを あらわすんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：いろんな「ほしい！」に使える（feeling） ----------
SCENES.push({
  id: 'feeling',
  draw(t) {
    let o = paperBg();
    o += pop(badge('たべもの だけじゃなく、いろんな「ほしい！」に つかえるよ', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 本・おもちゃ・時間も！', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        fourWantsIcon(0, -14, 1.32) +
        text(0, 92, '「すごく ほしい！」の すべてに 使える', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あそぶ じかん や すてきな えほん にも ぴったり！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② にほんご の ユーモア！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        treasureWantIcon(0, -14, 1.32) +
        text(0, 92, 'あたまに 楽しい え が うかぶね！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'おおげさな たとえ で きもちが ぐっと つたわるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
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
        g(badge('にた ことばも いっぱい！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('よだれが出る ／ 指をくわえて見る', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -22 }) +
        text(0, 92, 'うらやましがる ときの たとえ だよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'ほしくて じーっと 見ている すがた が うかぶね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('からだ の パーツ で 表す', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        gulpFeastIcon(0, -16, 1.32) +
        text(0, 92, 'くち・のど・て・ゆび が 大かつやく！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'からだの パーツを つかうと イメージ が わかりやすいよ', { size: 22, w: 700, fill: C.muted });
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
        treasureWantIcon(-425, 0, 0.85) +
        text(70, 4, '「ほしくて たまらない きもち」でした！', { size: 36, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ごちそうにゴクッ！', C.accent],
        ['ほしい気持ちMAX', C.blueUi],
        ['指をくわえて見るも仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'いま やりたい ことを 1つ えらんで、けいかくを たてよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          treasureWantIcon(0, -56, 1.25) +
          text(0, 62, '① やりたいことを 1つ選ぶ', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'こころの なかで いちばん ほしい ことを 決めよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          planGoalIcon(0, -56, 1.25) +
          text(0, 62, '② できることを 家族と話す', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'コツコツ じゅんび すれば ゆめ に ちかづくよ！', { size: 22, w: 700, fill: C.muted });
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
