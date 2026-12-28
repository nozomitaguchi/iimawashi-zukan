// ------------------------------------------------------------
// かえるのこはかえる（深掘り図解版：変態4段階・しっぽ体内吸収・ことわざの2つの顔）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// オタマジャクシイラスト（legs: 0=なし, 1=後ろ足, 2=4本足＋短い尾）
function tadpoleSvg(x, y, s = 1, legs = 0, t = 0) {
  const wag = Math.sin(t * 7) * 8;
  const tailLen = legs === 2 ? 28 : 64;
  const hind = legs >= 1 ? `<path d="M 14 14 Q 26 26 18 36 M 14 -14 Q 26 -26 18 -36" fill="none" stroke="#4f8f54" stroke-width="6" stroke-linecap="round"/>` : '';
  const front = legs >= 2 ? `<path d="M -12 18 Q -22 30 -12 36 M -12 -18 Q -22 -30 -12 -36" fill="none" stroke="#4f8f54" stroke-width="5.5" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${hind}${front}
    <path d="M 18 0 Q ${(18 + tailLen * 0.5).toFixed(1)} ${wag.toFixed(1)} ${(18 + tailLen).toFixed(1)} ${(-wag * 0.6).toFixed(1)}" fill="none" stroke="#475946" stroke-width="${legs === 2 ? 7 : 10}" stroke-linecap="round"/>
    <ellipse cx="-6" cy="0" rx="28" ry="20" fill="#4f664e" stroke="#2d3d2c" stroke-width="3.5"/>
    <circle cx="-18" cy="-7" r="4" fill="#fff"/><circle cx="-19" cy="-7" r="2" fill="#1e1d19"/>
    <circle cx="-18" cy="7" r="4" fill="#fff"/><circle cx="-19" cy="7" r="2" fill="#1e1d19"/>
  </g>`;
}

// 大人のカエル大イラスト
function frogBigSvg(x, y, s = 1, t = 0) {
  const hop = Math.abs(Math.sin(t * 3)) * 5;
  return `<g transform="translate(${x} ${(y - hop).toFixed(1)}) scale(${s})">
    <ellipse cx="-34" cy="24" rx="22" ry="12" fill="#5da657" stroke="#2c6329" stroke-width="3.5"/>
    <ellipse cx="34" cy="24" rx="22" ry="12" fill="#5da657" stroke="#2c6329" stroke-width="3.5"/>
    <ellipse cx="0" cy="4" rx="44" ry="34" fill="#6ec267" stroke="#2c6329" stroke-width="4"/>
    <ellipse cx="0" cy="14" rx="28" ry="18" fill="#d9f0c7"/>
    <circle cx="-22" cy="-26" r="15" fill="#6ec267" stroke="#2c6329" stroke-width="3.5"/>
    <circle cx="22" cy="-26" r="15" fill="#6ec267" stroke="#2c6329" stroke-width="3.5"/>
    <circle cx="-22" cy="-26" r="8" fill="#fff"/><circle cx="-22" cy="-26" r="4" fill="#1e1d19"/>
    <circle cx="22" cy="-26" r="8" fill="#fff"/><circle cx="22" cy="-26" r="4" fill="#1e1d19"/>
    <path d="M -18 -2 Q 0 12 18 -2" fill="none" stroke="#2c6329" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function qDropIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-26" cy="-8" rx="26" ry="18" fill="#4f664e" stroke="#2d3d2c" stroke-width="3.5"/>
    <path d="M 16 14 Q 36 22 52 10" fill="none" stroke="#475946" stroke-width="9" stroke-linecap="round"/>
    <path d="M 4 -24 L 4 8" stroke="${C.redUi}" stroke-width="4" stroke-dasharray="5 5"/>
  </g>`;
}
function qRecycleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${tadpoleSvg(-12, 0, 0.9, 2, 0)}
    <path d="M 42 -26 A 30 30 0 1 1 8 -34" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="8,-34 18,-42 18,-26" fill="${C.accent}"/>
  </g>`;
}
function qStretchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-24" cy="0" rx="24" ry="18" fill="#4f664e" stroke="#2d3d2c" stroke-width="3.5"/>
    <path d="M 0 -6 L 44 -26 M 0 6 L 44 26" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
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
      g(badge('きょうの ことわざ・いきもの', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'かえるの子はかえる', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 72, '赤ちゃんは親に1ミリも似てないのに、どうして！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#eef7f1', stroke: '#b7dec7', sw: 4, rx: 32 }) +
      `<rect x="-640" y="-125" width="460" height="250" rx="24" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>` +
      tadpoleSvg(-430, -10, 1.8, 0, t) +
      ctext(-410, 92, 'オタマジャクシ（手足ゼロ！）', { size: 24, w: 900, fill: C.blueUi }) +
      arrow(-140, 0, 140, 0, { color: C.redUi, width: 11, head: 26, progress: eo(prog(t, 1.0, 1.0)) }) +
      g(badge('どうやって大変身！？', { fill: C.redUi, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -64 }) +
      `<rect x="180" y="-125" width="460" height="250" rx="24" fill="#eaf6e6" stroke="${C.accent}" stroke-width="3.5"/>` +
      frogBigSvg(410, -10, 1.65, t) +
      ctext(410, 92, 'おとなのカエル（しっぽゼロ！）', { size: 24, w: 900, fill: C.accent }),
      { x: 960, y: 555, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：カエルに変身するとき、長い「しっぽ」はどうなる？', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qDropIcon, title: '根もとからポロッと取れる', sub: '水のなかに落ちちゃう？', col: C.blueUi },
      { n: '2', icon: qRecycleIcon, title: '体内に吸収され栄養になる', sub: '手足をつくるリサイクル！？', col: C.redUi },
      { n: '3', icon: qStretchIcon, title: '2つに割れて後ろ足になる', sub: 'しっぽが足に変わる？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.4) +
        ctext(0, 128, ch.title, { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：完全へんしん＆しっぽリサイクル（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：体も呼吸もぜんぶ大変身！「しっぽ吸収リサイクル」', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 255, start: cue(0), fill: C.blueSoft, stroke: C.blueUi, tag: '① 水の赤ちゃん', tagCol: C.blueUi, title: 'エラ呼吸で泳ぐ', sub: 'おさかなそっくりの姿', draw: tadpoleSvg(-12, 0, 1.0, 0, t) },
      { x: 725, start: cue(1) - 0.15, fill: '#eaf6e6', stroke: '#5fa464', tag: '② 後ろ足→前足', tagCol: '#488d4e', title: '肺呼吸へチェンジ', sub: '陸へ上がる準備スタート', draw: tadpoleSvg(-12, 0, 1.0, 1, t) },
      { x: 1195, start: cue(2) - 0.2, fill: '#fdebf0', stroke: C.redUi, tag: '③ しっぽを吸収！', tagCol: C.redUi, title: '体内で栄養に！', sub: 'ごはんを食べずに大変身', draw: tadpoleSvg(-6, 0, 1.05, 2, t) },
      { x: 1665, start: cue(2) + 1.4, fill: '#fff8ec', stroke: C.accent, tag: '④ おとなのカエル', tagCol: C.accent, title: '親そっくりに！', sub: 'ピョンと陸へジャンプ', draw: frogBigSvg(0, 6, 1.05, t) },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(390, 470, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -170 }) +
        g(st.draw, { x: 0, y: -25, s: 1.15 }) +
        ctext(0, 96, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 152, st.sub, { size: 22, w: 700, fill: C.muted }),
        { x: st.x, y: 465, s: k }
      );
      if (i < 3) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 205, 465, steps[i + 1].x - 205, 465, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('B', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. ヒミツ②：「蛙の子は蛙」2つの顔（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：「かえるの子はかえる」にある2つの意味！', { fill: C.accent, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('① 前向きな意味（成長のチカラ）', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      tadpoleSvg(-150, -20, 1.15, 0, t) +
      arrow(-45, -20, 45, -20, { color: C.accent, width: 9, head: 22 }) +
      frogBigSvg(145, -16, 1.25, t) +
      ctext(0, 130, '今は似てなくても、ちゃんと立派に育つ！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, 186, 'おたまじゃくしも必ずカエルになれるように', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 510, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② よくある意味（親子は似る！）', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        frogBigSvg(-115, -22, 1.35, t) +
        frogBigSvg(115, 2, 0.95, t + 1) +
        ctext(0, 130, '好きなものやクセが親とそっくりになる！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 186, '※ちょっと謙そんして使うことも多いことわざだよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: kR }
      );
    }
    o += kidShow('K', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 25 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：おたまじゃくしの語源＆反対のことわざ！', { fill: C.ochre, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 510, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('①「おたまじゃくし」の語源は料理道具！', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -195 }) +
      `<g transform="translate(-95 -20) scale(1.2)">
        <ellipse cx="-26" cy="18" rx="34" ry="20" fill="#d9dfe6" stroke="#5b6978" stroke-width="4"/>
        <line x1="2" y1="10" x2="72" y2="-48" stroke="#5b6978" stroke-width="10" stroke-linecap="round"/>
      </g>` +
      tadpoleSvg(115, -16, 1.25, 0, t) +
      ctext(0, 132, '汁をすくう「お玉（お玉杓子）」にそっくり！', { size: 29, w: 900, fill: C.ink }) +
      ctext(0, 188, '丸い頭と長い柄の形からついたユーモアのある名前', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 510, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('② 反対のことわざ「鳶が鷹を生む」', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        `<g transform="translate(0 -24) scale(1.25)">
          <path d="M -90 12 Q -45 -44 0 -10 Q 45 -44 90 12 Q 45 -6 0 18 Q -45 -6 -90 12 Z" fill="#8f5d38" stroke="#4a2e1a" stroke-width="3.5"/>
          <circle cx="0" cy="-14" r="14" fill="#fff" stroke="#4a2e1a" stroke-width="3"/>
          <polygon points="0,-10 10,-6 0,-2" fill="${C.gold}"/>
        </g>` +
        ctext(0, 132, '親をこえるすごい子が育つたとえ！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 188, '「蛙の子は蛙」とセットで覚えると楽しいよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: k2 }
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
        qRecycleIcon(-345, 0, 1.0) +
        text(-170, -18, '体内に吸収され手足をつくる栄養になる', { size: 40, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, 'ポロッと落ちるんじゃなく見事なリサイクル！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['しっぽ体内リサイクル', C.redUi],
        ['エラ→肺の大変身', C.blueUi],
        ['お玉が名前の由来', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ カエル変身探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 後ろ足だけの姿を探してみよう！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          tadpoleSvg(-16, -12, 1.65, 1, t) +
          ctext(0, 152, '図鑑や春の池で「変身とちゅう」をチェック！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 短くなったしっぽを発見しよう！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          tadpoleSvg(-10, -12, 1.65, 2, t) +
          ctext(0, 152, 'しっぽが短い子ガエルはリサイクル中だよ！', { size: 26, w: 800, fill: C.redUi }),
          { x: 1395, y: 470, s: kR }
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
    out += g(badge('かえるのこはかえる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
