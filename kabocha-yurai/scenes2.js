// ------------------------------------------------------------
// かぼちゃ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function pumpkinIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="3" rx="19" ry="14" fill="${C.accent}" stroke="#4a3529" stroke-width="2.6"/>
    <ellipse cx="0" cy="3" rx="10" ry="14" fill="none" stroke="#4a3529" stroke-width="2.2"/>
    <path d="M -2 -11 Q 0 -19 5 -18" fill="none" stroke="${C.ochre}" stroke-width="3.6" stroke-linecap="round"/>
  </g>`;
}
function shipRouteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 6 L 18 6 L 12 14 L -12 14 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M -2 6 L -2 -14 L 12 2 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M -20 17 Q -10 13 0 17 Q 10 21 20 17" fill="none" stroke="${C.blueUi}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}
function globeSouthIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="15" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.6"/>
    <path d="M -8 -6 Q 0 -2 -2 8 Q -10 4 -8 -6 Z" fill="${C.accent}"/>
  </g>`;
}
function towerMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -10 14 L 0 -16 L 10 14 M -6 4 L 6 4" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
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
      g(badge('きょうの たべもの', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'かぼちゃ の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '実は国の名前からきたってホント！？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(pumpkinIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「かぼちゃ」の もとに なった 国は？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '東南アジアの「カンボジア」', sub: 'カンボジア→かぼちゃ！', icon: pumpkinIcon(0, -48, 0.98) },
      { n: '2', title: '南アメリカの「ブラジル」', sub: 'とおい 国 かな？', icon: globeSouthIcon(0, -48, 0.98) },
      { n: '3', title: 'ヨーロッパの「フランス」', sub: 'おしゃれな 国？', icon: towerMiniIcon(0, -48, 0.98) }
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
    o += pop(badge('「カンボジア」から伝来→「かぼちゃ」！南から来た「南瓜」！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('カンボジア → かぼちゃ！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        shipRouteIcon(0, -14, 1.48) +
        text(0, 92, '約450年前にポルトガル船で渡来', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '「カンボジア の うり」 が 言いやすく 短くなって 「かぼちゃ」！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('漢字で書くと「南瓜」！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        pumpkinIcon(0, -14, 1.48) +
        text(0, 92, '日本の南から届いたウリ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'すいか の 「西瓜」 と ペア で おぼえる と おもしろいね！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（nanban） ----------
SCENES.push({
  id: 'nanban',
  draw(t) {
    let o = paperBg();
    o += pop(badge('夏にとれて冬まで長もち！冬至にかぼちゃを食べる知恵', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ビタミンたっぷりの保存食', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        pumpkinIcon(0, -14, 1.48) +
        text(0, 92, '硬い皮が中身をずっと守る！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'やさい が すくない ふゆ に げんき を くれる 宝もの だったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 地方で呼び方がちがう！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        shipRouteIcon(0, -14, 1.48) +
        text(0, 92, '「なんきん」「ぼうぶら」とも呼ぶ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ポルトガル語 の 「アボボラ」 が 「ぼうぶら」 に なったんだね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('冬至に「ん」がつく食べ物', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        pumpkinIcon(0, -16, 1.48) +
        text(0, 92, 'なんきん・れんこん・にんじん！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, '「ん」 が 2つ つく と 「運（うん）」 が つく と よろこばれたよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ハロウィンのオレンジかぼちゃ', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        shipRouteIcon(0, -16, 1.48) +
        text(0, 92, 'ペポかぼちゃという別の仲間！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'せかいじゅう で いろんな 色 や かたち の かぼちゃ が あるよ', { size: 19, w: 700, fill: C.muted });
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
        pumpkinIcon(-425, 0, 0.88) +
        text(70, 4, '「東南アジアの国『カンボジア』」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['カンボジア→かぼちゃ', C.ochre],
        ['南のウリ＝南瓜', C.accent],
        ['冬至の元気野菜', C.redUi]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'せかい地図で カンボジアを さがして、かぼちゃの 旅の ルートを たどってみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          shipRouteIcon(0, -56, 1.32) +
          text(0, 62, '① 地図でカンボジアを探そう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'にほん の みなみ に ある から 「南瓜」 なんだね！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          pumpkinIcon(0, -56, 1.32) +
          text(0, 62, '② 東西南北のウリを覚えよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'すいか は 西瓜、かぼちゃ は 南瓜、とうがん は 冬瓜 だよ！', { size: 20, w: 700, fill: C.muted });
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
