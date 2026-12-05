// ------------------------------------------------------------
// 手を貸して
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function carryBoxTogetherIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-18" width="48" height="42" rx="6" fill="#d9a66b" stroke="#4a3529" stroke-width="4"/>
    <line x1="-24" y1="-2" x2="24" y2="-2" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-36" cy="4" r="11" fill="#fde3c8" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="36" cy="4" r="11" fill="#fde3c8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -6 -28 L 0 -36 L 6 -28" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function mittensIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 24 V -8 C -28 -24 -4 -24 -4 -8 V 24 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -4 4 C 6 -4 10 8 -4 14" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 8 24 V -8 C 8 -24 32 -24 32 -8 V 24 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-30" y="18" width="28" height="10" rx="4" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="6" y="18" width="28" height="10" rx="4" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function jankenHandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="0" width="40" height="30" rx="12" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <line x1="-10" y1="2" x2="-16" y2="-26" stroke="#4a3529" stroke-width="8" stroke-linecap="round"/>
    <line x1="-10" y1="2" x2="-16" y2="-26" stroke="#fde3c8" stroke-width="4" stroke-linecap="round"/>
    <line x1="10" y1="2" x2="16" y2="-26" stroke="#4a3529" stroke-width="8" stroke-linecap="round"/>
    <line x1="10" y1="2" x2="16" y2="-26" stroke="#fde3c8" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function fourHandsPowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="34" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <text x="0" y="2" font-size="30" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">2+2</text>
    <circle cx="-30" cy="-24" r="7" fill="${C.gold}"/>
    <circle cx="32" cy="-22" r="6" fill="${C.redUi}"/>
    <circle cx="30" cy="24" r="6" fill="${C.blueUi}"/>
  </g>`;
}

function joinHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 4 H -6 Q 4 4 4 14 Q 4 22 -6 22 H -38 Z" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M 38 -6 H 6 Q -4 -6 -4 4 Q -4 12 6 12 H 38 Z" fill="#f6cfa6" stroke="#4a3529" stroke-width="4"/>
    <path d="M 0 -30 L 4 -20 L 14 -18 L 6 -12 L 8 -2 L 0 -7 L -8 -2 L -6 -12 L -14 -18 L -4 -20 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
  </g>`;
}

function dishesHelpIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="38" ry="12" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="2" rx="32" ry="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="-10" rx="26" ry="8" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="28" cy="-22" r="5" fill="${C.gold}"/>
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
      text(-45, 14, '手を貸して！', { size: 74, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'ほんとうに 手を はずして 貸すの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(carryBoxTogetherIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「てを かす」は どんな いみの ことば？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'あいてを 手伝って助ける', sub: '2人で 力をあわせる！', icon: carryBoxTogetherIcon(0, -48, 0.98) },
      { n: '2', title: 'てぶくろを 貸してあげる', sub: 'ぽかぽか 冬じたく？', icon: mittensIcon(0, -48, 0.96) },
      { n: '3', title: 'じゃんけんで かちを譲る', sub: 'チョキを 出してあげる？', icon: jankenHandIcon(0, -48, 0.96) },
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

// ---------- 4. 由来：2本の手が4本になってラクラク（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('じぶんの 手の ちからを あいての ために つかう こと！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('1人（2本）→ 2人（4本）！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        fourHandsPowerIcon(0, -14, 1.32) +
        text(0, 92, '重い 荷物も 2人なら ラクラク！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ちからを わけてあげる ことを「手を貸す」と言うよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('あたたかい たすけあい！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        carryBoxTogetherIcon(0, -14, 1.32) +
        text(0, 92, '「おてつだい するよ！」の意味', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'やさしさ が こもった すてきな にほんご なんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：小さな手でも大きな力（helping） ----------
SCENES.push({
  id: 'helping',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ちいさな てでも、あわせれば おおきな ちからに なるよ！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('①「てを かそうか？」の声かけ', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        joinHandsIcon(0, -14, 1.32) +
        text(0, 92, 'こまっている ひとに そっと 一言！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'じぶんから 声を かけられたら とても かっこいいよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② たすけあいの 心 が 広がる', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        dishesHelpIcon(0, -14, 1.32) +
        text(0, 92, 'おさら運び も 片づけ も 楽しい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'みんな で いっしょに やると えがお が ふえるね', { size: 22, w: 700, fill: C.muted });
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
        g(badge('「手を借りる」「手を取り合う」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        joinHandsIcon(0, -18, 1.32) +
        text(0, 92, '貸す・借りる・取り合う が 仲間！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'みんなで 協力して すすむ ときの 表現 だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご にも おなじ ことば！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('lend a hand（ハンドを かす）', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -22 }) +
        text(0, 92, 'せかいじゅう で「手を貸す」は 共通！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'たすけあう 気もち は どの くに でも おなじだね', { size: 22, w: 700, fill: C.muted });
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
        carryBoxTogetherIcon(-425, 0, 0.85) +
        text(70, 4, '「あいてを てつだって たすける こと」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['2本の手が4本に', C.accent],
        ['たすけあいの言葉', C.blueUi],
        ['英語も lend a hand', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちで 1かい、「てを かすよ！」と おてつだい してみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          dishesHelpIcon(0, -56, 1.25) +
          text(0, 62, '①「手を貸すよ！」と言おう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'しょっき運び や にもつ持ち を おてつだい！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          joinHandsIcon(0, -56, 1.25) +
          text(0, 62, '② おうちの人が大よろこび！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ありがとう が いっぱい の 1日に なるよ！', { size: 23, w: 700, fill: C.muted });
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
