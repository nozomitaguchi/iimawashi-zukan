// ------------------------------------------------------------
// けんだま の ひみつ（深掘り図解版：仏ビルボケ→広島日月ボール・ひざの物理）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// フランスのビルボケ（皿なし）イラスト
function bilboquetSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -8 58 L -6 -22 L 0 -58 L 6 -22 L 8 58 Z" fill="#c99e63" stroke="#755226" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 6 0 Q 34 42 48 6" fill="none" stroke="#8c7a62" stroke-width="3"/>
    <circle cx="48" cy="-14" r="24" fill="#d95d39" stroke="#7a2c17" stroke-width="3.5"/>
  </g>`;
}

// 日本のけん玉（3つの皿つき）大イラスト
function kendamaBigSvg(x, y, s = 1, t = 0) {
  const dy = Math.sin(t * 3) * 8;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -9 64 L -7 -16 L 0 -56 L 7 -16 L 9 64 Z" fill="#e0bc84" stroke="#7a5628" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- 大皿・小皿 -->
    <rect x="-46" y="-12" width="92" height="14" rx="5" fill="#e0bc84" stroke="#7a5628" stroke-width="3.5"/>
    <ellipse cx="-48" cy="-5" rx="14" ry="22" fill="#d1a666" stroke="#7a5628" stroke-width="3.5"/>
    <ellipse cx="48" cy="-5" rx="11" ry="18" fill="#d1a666" stroke="#7a5628" stroke-width="3.5"/>
    <path d="M 0 18 Q 36 56 58 ${(12 + dy).toFixed(1)}" fill="none" stroke="#8c7a62" stroke-width="3"/>
    <circle cx="58" cy="${(-14 + dy).toFixed(1)}" r="26" fill="${C.redUi}" stroke="#7a2c17" stroke-width="3.5"/>
    <circle cx="50" cy="${(-22 + dy).toFixed(1)}" r="6" fill="#fff" opacity="0.45"/>
  </g>`;
}

function qCraftIcon(x, y, s = 1) { return kendamaBigSvg(x - 10, y, s * 0.72, 0); }
function qNinjaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-42 12,-12 42,0 12,12 0,42 -12,12 -42,0 -12,-12" fill="#47505c" stroke="#1e2226" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="8" fill="#fff"/>
  </g>`;
}
function qCircusIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-48,28 0,-40 48,28" fill="${C.redUi}" stroke="#7a2c17" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="-18,28 0,-40 18,28" fill="#fffaf0"/>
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
      g(badge('きょうの あそび・れきし', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'けんだま の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, 'じつは400年前・フランスの王さまの遊びだった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 192, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 390, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      bilboquetSvg(-370, -4, 1.45) +
      ctext(-355, 134, '16世紀フランス「ビルボケ」（皿なし！）', { size: 24, w: 900, fill: C.blueUi }) +
      arrow(-165, -8, 155, -8, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('日本で皿を大発明！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: -5, y: -72 }) +
      kendamaBigSvg(340, -4, 1.45, t) +
      ctext(360, 134, '日本の「けん玉」→ 世界へ大ブーム！', { size: 24, w: 900, fill: C.accent }),
      { x: 960, y: 525, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 192, s: kQ });
    o += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('B', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess：正解1番！） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：左右に皿がついた今の「けん玉」を発明したのは？', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qCraftIcon, title: '大正時代・広島の職人さん', sub: '子ども向けに改造「日月ボール」！？', col: C.redUi },
      { n: '2', icon: qNinjaIcon, title: '戦国時代の忍者', sub: '手裏剣の練習用だった？', col: C.blueUi },
      { n: '3', icon: qCircusIcon, title: 'アメリカのサーカス団', sub: 'ショーのために考えた？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 22, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：仏ビルボケ→長崎→広島で皿を発明（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：フランス → 長崎 → 大正・広島で大変身！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: C.blueSoft, stroke: C.blueUi, tag: '① 16世紀・フランス', tagCol: C.blueUi, title: '王さまの「ビルボケ」', sub: '皿なし！棒にさすだけの難ゲーム', draw: bilboquetSvg(-14, 0, 1.15) },
      { x: 960, start: cue(1), fill: '#fff8ec', stroke: C.ochre, tag: '② 江戸時代・長崎', tagCol: C.ochre, title: '海をこえて日本へ！', sub: 'おとなの座敷あそびとして流行', draw: `<path d="M -56 12 Q -36 36 36 36 L 56 12 Z" fill="#8b5a2b" stroke="#4a2e1a" stroke-width="3.5"/><polygon points="0,-46 -32,8 28,8" fill="#fffaf0" stroke="${C.ochre}" stroke-width="3.5"/>` },
      { x: 1575, start: cue(2), fill: '#fdeef3', stroke: C.redUi, tag: '③ 1919年・広島県', tagCol: C.redUi, title: '「日月ボール」誕生！', sub: '左右に皿をつけて今のけん玉に！', draw: kendamaBigSvg(-14, 0, 1.1, t) },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 480, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -175 }) +
        g(st.draw, { x: 0, y: -16, s: 1.1 }) +
        ctext(0, 118, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 172, st.sub, { size: 23, w: 700, fill: C.muted }),
        { x: st.x, y: 435, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 435, steps[i + 1].x - 265, 435, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 25 });
    return o;
  }
});

// ---------- 5. ヒミツ②：ひざクッションの物理！（physics） ----------
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：急にうまくなる物理のコツ「ひざのクッション」！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 480, { fill: '#fff3f0', stroke: C.redUi, sw: 4.5, rx: 30 }) +
      g(badge('× 腕だけでヒョイッと上げる', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -182 }) +
      `<path d="M -90 22 Q 0 -92 90 12" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-dasharray="10 8"/>
       <circle cx="0" cy="-34" r="32" fill="${C.redUi}" stroke="#7a2c17" stroke-width="4"/>
       <path d="M -38 -64 A 46 46 0 0 1 38 -64" fill="none" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>` +
      ctext(0, 122, '玉がグルグル回って穴がズレ＆はね返る！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 176, 'お皿に当たってもポーンと飛び出しやすいんだ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 435, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 480, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('◎ ひざを使ってまっすぐ＆衝撃吸収！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -182 }) +
        arrow(-80, 32, -80, -76, { color: C.accent, width: 10, head: 22 }) +
        arrow(80, -76, 80, 32, { color: C.blueUi, width: 10, head: 22 }) +
        `<circle cx="0" cy="-24" r="34" fill="${C.accent}" stroke="#226b54" stroke-width="4"/>` +
        ctext(0, 122, '真上に上げて、ひざを沈めてピタッと吸収！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 176, '衝撃を逃がすから玉が吸い付くように止まるよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 435, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 965, { s: 0.46, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('S', 1300, 775, 1690, 795, 25);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界へ逆輸出！「KENDAMA」ワールドカップ！', { fill: C.ochre, color: '#fff', size: 31, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① フランス→日本→世界じゅうへ！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      `<circle cx="0" cy="-28" r="64" fill="#4f9dc7" stroke="#2c6c91" stroke-width="4"/>
       <path d="M -36 -32 Q -10 -48 18 -24 Q 10 4 -24 2 Z M 18 10 Q 38 0 44 24 Q 20 38 10 20 Z" fill="#6ec267"/>` +
      ctext(0, 98, '英語でもそのまま「KENDAMA」！', { size: 32, w: 900, fill: C.blueUi }) +
      ctext(0, 154, 'スケボーみたいにクールなストリート競技に進化', { size: 24, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② 毎年・広島県廿日市市で世界大会！', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
        kendamaBigSvg(-16, -24, 1.35, t) +
        ctext(0, 128, '発祥の地・広島に世界中の名人が大集合！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 184, '工夫を重ねた日本のおもちゃが世界をつなぐね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 480, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer：正解1番！） ----------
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
        ctext(-540, 2, '1', { size: 68, w: 900, fill: '#fff' }) +
        qCraftIcon(-345, 0, 1.0) +
        text(-170, -18, '大正時代に広島県の職人さんが改造して発明', { size: 38, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '仏ビルボケに左右の皿をつけて世界へ羽ばたいた！', { size: 27, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['ルーツは仏ビルボケ', C.blueUi],
        ['大正・広島で皿を発明', C.redUi],
        ['ひざクッションの物理', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ ひざクッション実験をしよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('①「腕だけ」vs「ひざを使う」比べ！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          kendamaBigSvg(-16, -12, 1.3, t) +
          ctext(0, 152, 'けん玉や紙コップ＋丸めた紙玉でも試せるよ！', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② キャッチの瞬間にひざをスッと沈める！', { fill: C.redUi, color: '#fff', size: 26, pad: 18 }), { x: 0, y: -172 }) +
          arrow(0, -64, 0, 56, { color: C.redUi, width: 12, head: 26 }) +
          ctext(0, 152, '玉がピタッと止まる物理の気持ちよさを体感！', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('けんだま の ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
