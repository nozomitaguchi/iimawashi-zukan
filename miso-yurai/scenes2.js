// ------------------------------------------------------------
// おみそ（味噌）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function misoBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 2 H 28 C 24 24 12 28 0 28 C -12 28 -24 24 -28 2 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="2" rx="28" ry="8" fill="#c9853b" stroke="#4a3529" stroke-width="3"/>
    <rect x="-10" y="-1" width="9" height="7" rx="1.5" fill="#fffaf0" stroke="#4a3529" stroke-width="1.8"/>
    <circle cx="9" cy="2" r="4" fill="${C.accent}"/>
    <path d="M -8 -12 Q -12 -20 -6 -26 M 8 -12 Q 4 -20 10 -26" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function greenSauceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-14" y="-22" width="28" height="44" rx="8" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-8" y="-30" width="16" height="10" rx="3" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="2" r="8" fill="${C.greenSoft}"/>
  </g>`;
}

function threePlatesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-16" cy="-8" rx="14" ry="8" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <ellipse cx="16" cy="-8" rx="14" ry="8" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <ellipse cx="0" cy="14" rx="16" ry="9" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
  </g>`;
}

function misoBarrelIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -22 H 22 L 26 24 H -26 Z" fill="#c98d4b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-23" y1="-8" x2="23" y2="-8" stroke="#5d4037" stroke-width="4.5"/>
    <line x1="-25" y1="10" x2="25" y2="10" stroke="#5d4037" stroke-width="4.5"/>
    <ellipse cx="0" cy="-22" rx="22" ry="6" fill="#8d4b24" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function misoGradientIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="4" r="14" fill="#f3dfa2" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="4" r="14" fill="#c9853b" stroke="#4a3529" stroke-width="3"/>
    <circle cx="24" cy="4" r="14" fill="#6b2d1b" stroke="#4a3529" stroke-width="3"/>
    <path d="M -26 -16 H 26" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
    <polygon points="30,-16 20,-22 20,-10" fill="${C.ochre}"/>
  </g>`;
}

function soyBottleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -8 H 14 L 18 24 H -18 Z" fill="#4a2618" stroke="#2c160d" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-8" y="-24" width="16" height="16" rx="3" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-10" y="2" width="20" height="14" rx="2" fill="#fffaf0"/>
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
      g(badge('きょうの たべものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おみそ（味噌）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「まだの味」って 書くの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(misoBowlIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「みそ」の もとの言葉は どれ？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'みどりいろのソースだから', sub: 'みどり＋ソース で みそ？', icon: greenSauceIcon(0, -48, 0.98) },
      { n: '2', title: 'みっつのお皿に入れるから', sub: '3まい の おさら？', icon: threePlatesIcon(0, -48, 0.98) },
      { n: '3', title: 'しょうゆになる途中の「未醤」', sub: '「みしょう」が かわった！', icon: misoBarrelIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：未醤（みしょう）→みそ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('お醤油になる途中の「未醤（みしょう）」→「みそ」！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('大豆の発酵途中「未醤」', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        misoBarrelIcon(0, -14, 1.38) +
        text(0, 92, '液体になる前の「未（まだ）醤」！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '「みしょう」が かわって「みそ」に なったんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おみそと醤油は 兄弟！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        soyBottleIcon(0, -14, 1.38) +
        text(0, 92, 'どちらも同じ 大豆の発酵食品！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'にほん の しょくたく を ささえる だいじ な きょうだい だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：熟成時間で白みそ〜赤みそへ（colors） ----------
SCENES.push({
  id: 'colors',
  draw(t) {
    let o = paperBg();
    o += pop(badge('寝かせる時間で、白みそから赤みそまで色が変わるよ！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 大豆・塩・こうじを熟成', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        misoBarrelIcon(0, -14, 1.38) +
        text(0, 92, '長い時間 ゆっくり寝かせて作る！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'こうじきん の ちから で おいしさ が ふかまるよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 短い→白みそ／長い→赤みそ', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        misoGradientIcon(0, -14, 1.38) +
        text(0, 92, '時間がたつほど 濃い色に変化！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あまめ の しろみそ、こく の ある あかみそ いろいろ だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('日本じゅうの ご当地みそ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        misoGradientIcon(0, -16, 1.38) +
        text(0, 92, '京都の白・信州・名古屋の豆みそ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'ちいき ごと に じまん の おみそ が たくさん あるんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('小さな こうじ菌のパワー！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        misoBowlIcon(0, -16, 1.38) +
        text(0, 92, 'おいしさと栄養が ぎゅっと誕生！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'からだ を あたためて くれる まいにち の みかた だね', { size: 21, w: 700, fill: C.muted });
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
        misoBarrelIcon(-425, 0, 0.85) +
        text(70, 4, '「しょうゆに なる とちゅうの『みしょう』」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['未醤(みしょう)が由来', C.accent],
        ['醤油と大豆の兄弟', C.blueUi],
        ['熟成で白→赤へ変化', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちの おみそが しろっぽいか あかっぽいか みてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          misoGradientIcon(0, -56, 1.32) +
          text(0, 62, '① おうちのおみその色を観察', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'しろっぽい？ あかっぽい？ くらべて みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          misoBowlIcon(0, -56, 1.32) +
          text(0, 62, '② いい香りと大豆の変身！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ほかほか おみそしる を 味わって ね！', { size: 23, w: 700, fill: C.muted });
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
