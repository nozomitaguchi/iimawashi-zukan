// ------------------------------------------------------------
// かくれんぼ の ひみつ（深掘り図解版：平安かくれ遊び・坊の語源・鬼の視点脳トレ）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 柱の後ろからチラッとのぞく子＆鬼の視線コーン図解
function hidePeekSvg(x, y, t, s = 1) {
  const peek = Math.sin(t * 2.5) * 6;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 鬼の視界コーン -->
    <polygon points="-135,-10 120,-85 120,65" fill="${C.gold}" opacity="0.22"/>
    <!-- 鬼 -->
    <circle cx="-145" cy="-10" r="30" fill="#f6d6bd" stroke="${C.redUi}" stroke-width="4"/>
    <text x="-145" y="-8" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle" dominant-baseline="middle">鬼</text>
    <!-- 柱（木） -->
    <rect x="-26" y="-76" width="48" height="148" rx="10" fill="#8f5d38" stroke="#4a2e1a" stroke-width="4"/>
    <!-- 後ろにかくれる子 -->
    <g transform="translate(${(54 + peek).toFixed(1)} -14)">
      <circle cx="0" cy="0" r="26" fill="#fff8ec" stroke="${C.accent}" stroke-width="4"/>
      <circle cx="-8" cy="-4" r="3.5" fill="#1e1d19"/><circle cx="6" cy="-4" r="3.5" fill="#1e1d19"/>
    </g>
    <text x="34" y="56" font-size="19" font-weight="900" fill="${C.accent}" text-anchor="start">ここなら死角！</text>
  </g>`;
}

function qStickIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-42" y1="32" x2="42" y2="-32" stroke="#8f5d38" stroke-width="14" stroke-linecap="round"/>
  </g>`;
}
function qBoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-12" r="30" fill="#f6d6bd" stroke="${C.redUi}" stroke-width="4"/>
    <path d="M -32 42 Q 0 4 32 42 Z" fill="${C.accent}" stroke="#226b54" stroke-width="3.5"/>
    <text x="0" y="-10" font-size="24" font-weight="900" fill="${C.redUi}" text-anchor="middle" dominant-baseline="middle">坊</text>
  </g>`;
}
function qHatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 14 A 38 34 0 0 1 38 14 Z" fill="${C.blueUi}" stroke="#275c7a" stroke-width="4"/>
    <ellipse cx="0" cy="14" rx="54" ry="12" fill="${C.blueUi}" stroke="#275c7a" stroke-width="4"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの あそび・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'かくれんぼ の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, '1000年前の貴族の遊び＆「ぼ」はお坊さんの坊！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 192, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      hidePeekSvg(-240, 0, t, 1.35) +
      g(card(520, 270, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        g(badge('かくれん「ぼ」のナゾ', { fill: C.redUi, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -96 }) +
        ctext(0, -14, '平安時代から1000年！', { size: 34, w: 900, fill: C.ink }) +
        ctext(0, 46, 'さいごの「ぼ」って何の意味？', { size: 26, w: 800, fill: C.redUi }),
        { x: 370, y: 0 }),
      { x: 960, y: 520, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 190, s: kQ });
    o += kidShow('S', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('S', 1320, 815, 1695, 825, 25);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：「かくれんぼ」の「ぼ」は何の言葉から生まれた？', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qStickIcon, title: '握りしめる木の「棒（ぼう）」', sub: 'かくれて待つときの棒？', col: C.ochre },
      { n: '2', icon: qBoIcon, title: 'お坊さん・坊やの「坊（ぼう）」', sub: 'あまえん坊と同じ仲間！？', col: C.redUi },
      { n: '3', icon: qHatIcon, title: '大きな「帽子（ぼうし）」', sub: 'すっぽり隠れる帽子？', col: C.blueUi },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 23, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：平安のかくれ遊び→江戸のかくれん坊（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：平安時代の「かくれ遊び」→ 江戸の「かくれん坊」！', { fill: C.blueUi, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: '#fdeef3', stroke: C.redUi, tag: '① 1000年前・平安時代', tagCol: C.redUi, title: '貴族の「かくれ遊び」', sub: 'お屋敷で大人が楽しんでいた！', draw: `<rect x="-64" y="-42" width="128" height="84" rx="14" fill="#fff" stroke="${C.redUi}" stroke-width="4"/><text x="0" y="2" font-size="28" font-weight="900" fill="${C.redUi}" text-anchor="middle" dominant-baseline="middle">平安貴族</text>` },
      { x: 960, start: cue(1), fill: '#fff8ec', stroke: C.ochre, tag: '② 江戸時代', tagCol: C.ochre, title: '「かくれん坊」誕生！', sub: 'かくれる人のあだ名「坊」がついた', draw: qBoIcon(0, 0, 1.2) },
      { x: 1575, start: cue(2), fill: '#eaf6e6', stroke: C.accent, tag: '③ 同じ「坊」の仲間！', tagCol: C.accent, title: 'あまえん坊・おこりん坊', sub: 'なまって今の「かくれんぼ」へ！', draw: `<rect x="-110" y="-44" width="220" height="88" rx="18" fill="#fff" stroke="${C.accent}" stroke-width="4"/><text x="0" y="-12" font-size="22" font-weight="900" fill="${C.accent}" text-anchor="middle">あまえん坊</text><text x="0" y="22" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle">かくれん坊 → ぼ！</text>` },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 480, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -175 }) +
        g(st.draw, { x: 0, y: -16, s: 1.15 }) +
        ctext(0, 118, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 172, st.sub, { size: 23, w: 700, fill: C.muted }),
        { x: st.x, y: 430, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 430, steps[i + 1].x - 265, 430, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('B', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    o += talkBubble('B', 620, 795, 240, 805, 26);
    return o;
  }
});

// ---------- 5. ヒミツ②：鬼の目線を想像するすごい脳トレ！（brain） ----------
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：なぜ子どもは大好き？鬼の視点を想像する脳トレ！', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('①「鬼からどう見える？」を想像！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      hidePeekSvg(0, -16, t, 1.35) +
      ctext(0, 134, '相手の視点を考える「心の理論」がぐんぐん育つ', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, 188, 'じつは高度な空間認識＋想像力トレーニング！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 430, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('②「もういいかい？」「まあだだよ！」', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        g(bubble(270, 82, 'もういいかい？', { size: 30, fill: '#fff', color: C.redUi }), { x: -120, y: -64 }) +
        g(bubble(270, 82, 'まあだだよ！', { size: 30, tail: 'right', fill: '#fff', color: C.accent }), { x: 120, y: 24 }) +
        ctext(0, 134, '声だけで合図を交わし、じっと待つ力も育つ！', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 188, 'ドキドキのスリルと見つかった安心感が楽しいね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 430, s: kR }
      );
    }
    o += kidShow('K', t, 1750, 965, { s: 0.44, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('K', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界の「Hide and Seek」＆缶けりへ進化！', { fill: C.ochre, color: '#fff', size: 31, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 世界じゅうに同じ遊びがある！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      `<circle cx="0" cy="-30" r="64" fill="#4f9dc7" stroke="#2c6c91" stroke-width="4"/>
       <path d="M -36 -34 Q -10 -50 18 -26 Q 10 2 -24 0 Z M 18 8 Q 38 -2 44 22 Q 20 36 10 18 Z" fill="#6ec267"/>` +
      ctext(0, 88, '英語：Hide and Seek（隠れて探す）', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, 146, 'どこの国の子どもも「いないいないばあ」から大好き', { size: 24, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('② かくれんぼ＋鬼ごっこ＝「缶けり」！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        `<rect x="-34" y="-62" width="68" height="92" rx="12" fill="#e67e5c" stroke="#8f2d14" stroke-width="4"/>
         <ellipse cx="0" cy="-62" rx="34" ry="10" fill="#f7e7c8" stroke="#8f2d14" stroke-width="3.5"/>
         <text x="0" y="-12" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">缶</text>` +
        ctext(0, 118, '仲間を助けだすルールが加わって大進化！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 174, '1000年ずーっと遊びつがれる名作あそびだね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        qBoIcon(-345, 0, 1.0) +
        text(-170, -18, 'お坊さん・坊やを表す「坊（ぼう）」がなまった', { size: 37, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, 'あまえん坊と同じ！平安から1000年つづく遊び！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['平安のかくれ遊び', C.redUi],
        ['かくれん「坊」が語源', C.ochre],
        ['鬼の視点を育てる脳トレ', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 鬼の目線チェックをしよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 足や影がはみ出てないか確認！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          hidePeekSvg(0, -12, t, 1.25) +
          ctext(0, 152, '「鬼が立ったらどう見える？」と考えて隠れよう', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('②「〇〇坊」のことばを探してみよう！', { fill: C.redUi, color: '#fff', size: 26, pad: 18 }), { x: 0, y: -172 }) +
          qBoIcon(0, -14, 1.45) +
          ctext(0, 152, 'あまえん坊・けちん坊…いくつ見つかるかな？', { size: 25, w: 800, fill: C.redUi }),
          { x: 1395, y: 475, s: kR }
        ) : '') +
        g(rabbit(t, { pose: 'cheer', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 120, y: 845, s: 0.45 }) +
        g(shiba(t, { pose: 'wave', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 1805, y: 845, s: 0.44 }),
        { o: kChallenge }
      );
    }
    return o;
  }
});

// ---------- 8. エンディング（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('かくれんぼ の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  }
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
