// ------------------------------------------------------------
// けん玉
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function kendamaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -6 -28 L 0 -38 L 6 -28 L 8 34 H -8 Z" fill="#e5c088" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <ellipse cx="-24" cy="-6" rx="12" ry="8" fill="#d9a66b" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="24" cy="-6" rx="10" ry="7" fill="#d9a66b" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-14" y1="-6" x2="16" y2="-6" stroke="#4a3529" stroke-width="5"/>
    <circle cx="24" cy="-22" r="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.8"/>
    <path d="M 0 18 Q 22 30 24 -8" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-dasharray="4 3"/>
  </g>`;
}

function boyKenIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-6" r="24" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -22 -14 Q 0 -34 22 -14 Z" fill="#4a3529"/>
    <circle cx="-8" cy="-4" r="3.5" fill="#1e1d19"/><circle cx="8" cy="-4" r="3.5" fill="#1e1d19"/>
    <path d="M -7 7 Q 0 14 7 7" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-20" y="18" width="40" height="16" rx="6" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function hopscotchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="14" r="12" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="0" cy="-6" r="12" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <circle cx="22" cy="14" r="12" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <path d="M -18 2 Q -8 -24 0 -18 Q 8 -24 18 2" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-dasharray="5 4"/>
  </g>`;
}

function shipRouteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 10 H 32 L 22 26 H -22 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <line x1="0" y1="10" x2="0" y2="-26" stroke="#4a3529" stroke-width="4"/>
    <polygon points="0,-24 26,-4 0,-4" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -36 30 Q -18 24 0 30 T 36 30" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function sunMoonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="0" r="18" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.8"/>
    <path d="M 22 -18 A 18 18 0 1 0 22 18 A 12 12 0 1 1 22 -18 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function kneeBounceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-22" r="12" fill="#fde3c8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 -10 V 10 L -14 22 L -6 34 M 0 10 L 14 22 L 6 34" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 24 -12 V 12 M 18 6 L 24 12 L 30 6 M 18 -6 L 24 -12 L 30 -6" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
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
      g(badge('きょうの みぢかなことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'けん玉', { size: 78, w: 900, fill: C.accent, ls: 0.08 }) +
      text(0, 108, 'じつは 外国から やってきた あそびなの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(kendamaIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「けんだま」の なまえの ゆらいは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'けんちゃんが 発明した', sub: 'おとこのこの 名前？', icon: boyKenIcon(0, -48, 0.98) },
      { n: '2', title: 'けんけん しながら遊ぶ', sub: 'ぴょんぴょん けんけんぱ？', icon: hopscotchIcon(0, -48, 0.98) },
      { n: '3', title: 'つるぎの「剣」と「玉」', sub: 'とがった先 と 丸い玉！', icon: kendamaIcon(0, -48, 0.96) },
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

// ---------- 4. 由来：剣（つるぎ）と玉（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('とがった「剣（けん）」に まるい「玉（たま）」を さす！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('剣（つるぎ）＋ 玉（たま）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        kendamaIcon(0, -14, 1.35) +
        text(0, 92, 'あなの あいた 玉を さすから「剣玉」！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かっこいい どうぐ の 名前が はいって いたんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('3つの おさら が 大かつやく！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('大皿 ／ 小皿 ／ 中皿 ＋ 剣先', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -18 }) +
        text(0, 92, 'いろんな わざ が できる しくみ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'もしかめ や とめけん など 楽しい わざが いっぱい', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：フランスから日本へ進化（history） ----------
SCENES.push({
  id: 'history',
  draw(t) {
    let o = paperBg();
    o += pop(badge('フランスの「ビルボケ」が にほんで 3つざらに しんか！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ヨーロッパ → 長崎へ！', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        shipRouteIcon(0, -14, 1.32) +
        text(0, 92, '江戸時代に 海を わたって きたよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'フランスの あそび「ビルボケ」が もと に なったんだ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 日本の 職人が パワーアップ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        kendamaIcon(0, -14, 1.35) +
        text(0, 92, '3つの おさら を つけて 大しんか！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'せかい の あそび が にほん で 生まれ変わったんだね', { size: 22, w: 700, fill: C.muted });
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
        g(badge('広島生まれの「日月（にちげつ）ボール」', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        sunMoonIcon(0, -16, 1.38) +
        text(0, 92, '100年ほど まえに 今の かたちに！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, '玉＝お日さま、お皿＝三日月 に みたてた 名前だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('世界中で「KENDAMA」大会！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('KENDAMA（せかいの 共通語！）', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, '外国から来て、また 世界へ 人気に！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いまでは 世界中の ひとが 楽しむ スポーツ だよ', { size: 22, w: 700, fill: C.muted });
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
        kendamaIcon(-425, 0, 0.85) +
        text(70, 4, '「つるぎの『けん』と まるい『たま』」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['剣と玉が名前の由来', C.accent],
        ['フランスから日本へ進化', C.blueUi],
        ['世界中でKENDAMA人気', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'けんだまは ひざを やわらかく つかって のせてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          kneeBounceIcon(0, -56, 1.25) +
          text(0, 62, '① ひざを やわらかく使う', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'て だけじゃなく ひざの バネ が コツ だよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kendamaIcon(0, -56, 1.25) +
          text(0, 62, '② カコン！と大皿キャッチ', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'のった ときの うれしさは さいこう だよ！', { size: 23, w: 700, fill: C.muted });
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
