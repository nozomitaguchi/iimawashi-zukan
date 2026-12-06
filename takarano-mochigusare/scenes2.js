// ------------------------------------------------------------
// 宝の持ち腐れ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function dustyChestIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-4" width="40" height="22" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -20 -4 C -20 -18 20 -18 20 -4 Z" fill="${C.line}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-5" y="-5" width="10" height="10" rx="2" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4"/>
    <path d="M -16 -16 L -10 -10 M -10 -16 L -16 -10" stroke="${C.muted}" stroke-width="2.2" stroke-linecap="round"/>
  </g>`;
}
function shiningGemIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-12,-14 12,-14 22,-2 0,20 -22,-2" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <polyline points="-22,-2 22,-2" stroke="#4a3529" stroke-width="2.2"/>
    <path d="M 0 -24 L 0 -19 M -20 -18 L -15 -14 M 20 -18 L 15 -14" stroke="${C.redUi}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}
function appleBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-6" width="36" height="24" rx="4" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-6" r="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6"/>
    <path d="M 0 -16 Q 4 -22 8 -18" fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function seaChestIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-16" y="-4" width="32" height="18" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.8"/>
    <path d="M -24 -12 Q -12 -18 0 -12 Q 12 -6 24 -12" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -24 18 Q -12 12 0 18 Q 12 24 24 18" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}
function crayonSparkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-30)">
    <rect x="-18" y="-7" width="28" height="14" rx="2" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <polygon points="10,-7 22,0 10,7" fill="${C.gold}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="-10" y1="-7" x2="-10" y2="7" stroke="#fff" stroke-width="3"/>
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
      text(-45, 14, '宝の持ち腐れ', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'せっかくの宝物がどうしてくさっちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(shiningGemIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「たからの もちぐされ」は どんな こと？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '宝箱にりんごを忘れる', sub: 'たべもの が いたむ？', icon: appleBoxIcon(0, -48, 0.98) },
      { n: '2', title: '海の底に沈んでいる', sub: 'かいぞく の たから？', icon: seaChestIcon(0, -48, 0.98) },
      { n: '3', title: 'すごい物を使わずにいる', sub: 'しまいこんで もったいない！', icon: dustyChestIcon(0, -48, 0.98) }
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
    o += pop(badge('使わずにしまいこむと、せっかくの価値がムダに！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ビフォー：箱にしまいっぱなし', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        dustyChestIcon(0, -14, 1.48) +
        text(0, 92, 'せっかくの宝がねむったまま…', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'つかわない と どんな すごい どうぐ も やくに たたないよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('アフター：使ってピカッと輝く！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        shiningGemIcon(0, -14, 1.48) +
        text(0, 92, '活かしてこそ本当の宝物！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'どんどん つかって あげる と すてき な ちから が でるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（shine） ----------
SCENES.push({
  id: 'shine',
  draw(t) {
    let o = paperBg();
    o += pop(badge('道具も自分の得意なことも活かして輝く！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 道具は使ってあげてこそ！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        crayonSparkIcon(0, -14, 1.48) +
        text(0, 92, '絵を描いて自転車で走ろう！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'しまいこむ より たのしく つかう ほう が どうぐ も うれしいね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 得意なことも宝物！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        shiningGemIcon(0, -14, 1.48) +
        text(0, 92, 'やってみるほどキラキラ成長！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'じぶん の よい ところ も どんどん いかして みよう', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('「持ち腐れ」はもったいない比喩！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        dustyChestIcon(0, -16, 1.48) +
        text(0, 92, '本当に腐るわけではないよ', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'もっている だけ で いかさない ようす を わかりやすく たとえたんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('才能や知恵にも使うことわざ！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        shiningGemIcon(0, -16, 1.48) +
        text(0, 92, 'おとなもよく使う定番のことわざ', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'すごい とくぎ や アイデア も いかして こそ かがやくんだね', { size: 19, w: 700, fill: C.muted });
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
        dustyChestIcon(-425, 0, 0.88) +
        text(70, 4, '「せっかくのすごいものを使わずにいること」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['使わずにしまいこむ', C.accent],
        ['活かして輝く宝', C.blueUi],
        ['才能にも使うたとえ', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おへやに ねむっている たからものを みつけて いかしてみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          dustyChestIcon(0, -56, 1.32) +
          text(0, 62, '① ねむっている物を1つ探そう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ひさしぶり の くれよん や えほん が ある かも？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          crayonSparkIcon(0, -56, 1.32) +
          text(0, 62, '② 今日さっそく使ってみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'たのしく つかったら 宝物 が ピカッと かがやくよ！', { size: 20, w: 700, fill: C.muted });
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
