// ------------------------------------------------------------
// つばめ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function swallowFlyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -4 Q -6 -14 0 -4 Q 6 -14 22 -4 Q 8 2 2 2 L 10 14 L 0 7 L -10 14 L -2 2 Q -8 2 -22 -4 Z" fill="#3a4c6b" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="0" cy="-2" r="3" fill="${C.redUi}"/>
  </g>`;
}
function swallowNestIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 0 Q 0 20 18 0 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.6"/>
    <circle cx="-6" cy="-4" r="5" fill="#fffaf0" stroke="#4a3529" stroke-width="2.2"/>
    <circle cx="6" cy="-4" r="5" fill="#fffaf0" stroke="#4a3529" stroke-width="2.2"/>
    <polygon points="-6,-5 -3,-2 -9,-2" fill="${C.gold}"/>
    <polygon points="6,-5 9,-2 3,-2" fill="${C.gold}"/>
  </g>`;
}
function chatMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-12" width="36" height="22" rx="10" fill="#fff" stroke="#4a3529" stroke-width="2.6"/>
    <circle cx="-7" cy="-1" r="2.2" fill="${C.blueUi}"/><circle cx="0" cy="-1" r="2.2" fill="${C.blueUi}"/><circle cx="7" cy="-1" r="2.2" fill="${C.blueUi}"/>
  </g>`;
}
function shopFoodIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 -2 L 18 -2 C 16 14 -16 14 -18 -2 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6"/>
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
      text(-45, 14, 'つばめ の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうしておうちの軒下に巣を作るの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(swallowFlyIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：つばめが 人の 近くに 巣を 作る わけは？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '人のおしゃべりが好きだから', sub: 'おしゃべり 聞きたい？', icon: chatMiniIcon(0, -48, 0.98) },
      { n: '2', title: 'カラスやヘビが近寄れないから', sub: '人間がガードマン！', icon: swallowNestIcon(0, -48, 0.98) },
      { n: '3', title: 'お店のごはんをもらうため', sub: 'ごはん を わけてもらう？', icon: shopFoodIcon(0, -48, 0.98) }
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
    o += pop(badge('人通りの多い軒下＝カラスやヘビからヒナを守る安全基地！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('人間をガードマンに！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        swallowNestIcon(0, -14, 1.48) +
        text(0, 92, '天敵が苦手な人通りのある場所', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おみせ や えき の のきした は 雨風 も ふせげて 安心 だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('田んぼを守るうれしい味方', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        swallowFlyIcon(0, -14, 1.48) +
        text(0, 92, '飛びながら虫をキャッチ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし から 縁起 の いい とり と して 大事 に されて きたんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（journey） ----------
SCENES.push({
  id: 'journey',
  draw(t) {
    let o = paperBg();
    o += pop(badge('海をこえて数千キロ！つばめのすごい渡り鳥パワー', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 南の国から春に大旅行！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        swallowFlyIcon(0, -14, 1.48) +
        text(0, 92, '東南アジアから日本へ飛来', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'しっぽ の わかれた つばさ で スイスイ じょうず に 飛ぶよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 泥と枯れ草で丈夫な巣作り', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        swallowNestIcon(0, -14, 1.48) +
        text(0, 92, 'お父さん・お母さん協力プレイ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'なんびゃっかい も どろ を はこんで しっかり 作るんだね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('「つばめが低く飛ぶと雨」？', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        swallowFlyIcon(0, -16, 1.48) +
        text(0, 92, '湿気で虫が低く飛ぶのを追う！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'しぜん の 天気予報 を おしえて くれる すごい とり だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('昔の言葉では「つばくらめ」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        swallowNestIcon(0, -16, 1.48) +
        text(0, 92, '黒い姿や土を食べる様子など諸説', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'にほん の 春 を つげる だいすき な おきゃくさま だね！', { size: 19, w: 700, fill: C.muted });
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
        swallowNestIcon(-425, 0, 0.88) +
        text(70, 4, '「こわいカラスやヘビが人の近くに来にくいから」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['人間＝最強ガードマン', C.blueUi],
        ['数千kmの渡り鳥', C.accent],
        ['そっと見守ろう', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はるに 駅や おみせで つばめの 巣を みつけたら、おどろかせずに そっと 見守ろう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          swallowNestIcon(0, -56, 1.32) +
          text(0, 62, '① 巣の場所をチェックしよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'あめ が あたらなくて 人 が とおる ばしょ に 作ってるよ！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          swallowFlyIcon(0, -56, 1.32) +
          text(0, 62, '② 飛び方も観察してみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'しっぽ が 2つ に わかれた Vじ が つばめ の マーク だよ！', { size: 20, w: 700, fill: C.muted });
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
