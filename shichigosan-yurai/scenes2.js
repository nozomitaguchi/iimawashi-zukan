// ------------------------------------------------------------
// 七五三（しちごさん）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function chitoseAmeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-14" width="44" height="44" rx="6" fill="#fff" stroke="${C.redUi}" stroke-width="4"/>
    <path d="M -10 -14 V -24 A 10 10 0 0 1 10 -24 V -14" fill="none" stroke="${C.redUi}" stroke-width="3.5"/>
    <rect x="-12" y="-30" width="9" height="24" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="3" y="-30" width="9" height="24" rx="4" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="8" r="9" fill="${C.redUi}"/>
    <circle cx="0" cy="8" r="4" fill="${C.gold}"/>
  </g>`;
}

function growthStepsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="10" width="18" height="20" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-9" y="-4" width="18" height="34" rx="4" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <rect x="14" y="-20" width="18" height="50" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <text x="-23" y="23" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">3</text>
    <text x="0" y="15" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">5</text>
    <text x="23" y="6" font-size="14" font-weight="900" fill="#fff" text-anchor="middle">7</text>
  </g>`;
}

function candyCountIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="-8" r="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="16" cy="-12" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="12" r="10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -28 -8 L -34 -14 M -28 -8 L -34 -2 M 26 -12 L 32 -18 M 26 -12 L 32 -6" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function kimonoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -24 L -32 -8 L -24 6 L -16 0 L -18 28 H 18 L 16 0 L 24 6 L 32 -8 L 14 -24 Z" fill="#f7a098" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -10 -24 L 0 -6 L 10 -24" fill="none" stroke="#fffaf0" stroke-width="4"/>
    <rect x="-16" y="-2" width="32" height="10" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function craneTurtleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 -4 Q -18 -24 -4 -8 Q -16 4 -30 -4 Z" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-22" cy="-14" r="3" fill="${C.redUi}"/>
    <path d="M 0 18 C 0 0 28 0 28 18 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="32" cy="12" r="6" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <line x1="-2" y1="22" x2="30" y2="22" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function photoAlbumIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-22" width="64" height="46" rx="8" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-24" y="-14" width="22" height="30" rx="3" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="2" y="-14" width="22" height="30" rx="3" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-13" cy="-2" r="6" fill="#f7a098"/>
    <circle cx="13" cy="-2" r="6" fill="${C.blueUi}"/>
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
      g(badge('きょうの きせつ・ぶんかことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '七五三（しちごさん）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして 3・5・7歳で お祝いするの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(chitoseAmeIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：3・5・7歳で お祝いする わけは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'あめを3・5・7こ食べるから', sub: 'あまくて おいしい かず？', icon: candyCountIcon(0, -48, 0.98) },
      { n: '2', title: '子どもの成長の大切な節目', sub: 'ぐんぐん 大きくなる ステップ！', icon: growthStepsIcon(0, -48, 0.98) },
      { n: '3', title: '着物がそのサイズだけだった', sub: 'ほかに サイズが ない？', icon: kimonoIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：3歳・5歳・7歳の成長の節目（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('大人へ向かう 大切な3つのステップをお祝いしたよ！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('3歳・髪／5歳・袴／7歳・帯', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        growthStepsIcon(0, -14, 1.38) +
        text(0, 92, '成長の節目を 神さまに感謝！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ぐんぐん おおきく なったね と おいわい するんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('奇数は 縁起のいい数字！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        kimonoIcon(0, -14, 1.38) +
        text(0, 92, '3・5・7 は おめでたい数！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'むかしから きすう は えんぎ が いい と されたんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：千歳飴に込めた長い願い（candy） ----------
SCENES.push({
  id: 'candy',
  draw(t) {
    let o = paperBg();
    o += pop(badge('細長い「千歳飴（ちとせあめ）」にも すてきな願い！', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('①「ちとせ」＝ 1000年！', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        chitoseAmeIcon(0, -14, 1.38) +
        text(0, 92, '紅白の 細長いお祝いのあめ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'げんき で ながいき してね の ねがい が こもっているよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 細く長く 元気に！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        growthStepsIcon(0, -14, 1.35) +
        text(0, 92, 'あめみたいに 長く元気に育ってね', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かぞく の やさしい ねがい が ぎゅっと つまって いるんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('袋に描かれた ツルとカメ', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        craneTurtleIcon(0, -16, 1.42) +
        text(0, 92, 'どちらも 長生きのしるし！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'あめ は たべやすく わって たべても だいじょうぶ だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('11月15日が 七五三の日', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        chitoseAmeIcon(0, -16, 1.38) +
        text(0, 92, '昔とても縁起がいい日だった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いまは 10がつ〜11がつ に かぞく で おまいり するよ', { size: 21, w: 700, fill: C.muted });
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
        growthStepsIcon(-425, 0, 0.85) +
        text(70, 4, '「こどもの せいちょうの たいせつな ふしめ」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['3・5・7歳は成長の節目', C.accent],
        ['千歳飴＝1000年の願い', C.blueUi],
        ['ツルとカメは長生き', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ちいさい ころの しゃしんを かぞくと みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          photoAlbumIcon(0, -56, 1.32) +
          text(0, 62, '① アルバムを見返そう！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'あかちゃん の ころ と くらべて びっくり！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          growthStepsIcon(0, -56, 1.28) +
          text(0, 62, '② 毎日の成長がお祝い！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'げんき に そだって いる ことが いちばん うれしいね！', { size: 22, w: 700, fill: C.muted });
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
