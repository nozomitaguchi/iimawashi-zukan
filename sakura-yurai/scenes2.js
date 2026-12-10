// ------------------------------------------------------------
// さくら の ひみつ（深掘り図解版：休眠打破・クローン・春の時計）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 淡く舞う桜の花びら（画面全体の季節演出）
function sakuraPetals(t, count = 14, seed = 11, opacity = 0.55) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const sx = rnd(i + seed, 1) * 1920;
    const sy0 = rnd(i + seed, 2) * 900;
    const spd = 34 + rnd(i + seed, 3) * 32;
    const x = (sx + Math.sin(t * 1.4 + i * 1.9) * 38 + t * 24) % 1980 - 30;
    const y = (sy0 + t * spd) % 860 - 20;
    const rot = (t * 48 + i * 57) % 360;
    const sc = 0.7 + rnd(i + seed, 4) * 0.65;
    out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})" opacity="${opacity}">
      <path d="M 0 -10 C 7 -10 10 -2 6 6 C 3 10 0 11 0 11 C 0 11 -3 10 -6 6 C -10 -2 -7 -10 0 -10 Z" fill="#f7b6c4" stroke="#e48aa0" stroke-width="1.2"/>
    </g>`;
  }
  return out;
}

// 大きな桜の木（bloom: 0=冬枯れつぼみ → 1=満開ピンク）
function cherryTreeSvg(x, y, { s = 1, bloom = 1, t = 0, tag = '' } = {}) {
  const sway = Math.sin(t * 1.8 + x * 0.01) * 1.8;
  const b = clamp(bloom);
  const canopyCol = mix('#d4c4b4', '#f8b7c8', b);
  const canopyHi = mix('#e4d8ca', '#ffd6e2', b);
  const blossoms = b > 0.25 ? `
    <circle cx="-46" cy="-76" r="10" fill="#fff0f4" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="38" cy="-86" r="11" fill="#fff0f4" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="8" cy="-56" r="9" fill="#ffe3ec" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="-18" cy="-102" r="9" fill="#ffe3ec" opacity="${(b*0.9).toFixed(2)}"/>
    <circle cx="52" cy="-54" r="8" fill="#fff0f4" opacity="${(b*0.9).toFixed(2)}"/>
  ` : `
    <circle cx="-36" cy="-78" r="5" fill="#9c6b5a"/><circle cx="34" cy="-82" r="5" fill="#9c6b5a"/>
    <circle cx="4" cy="-98" r="5" fill="#9c6b5a"/><circle cx="-12" cy="-64" r="5" fill="#9c6b5a"/>
  `;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="58" rx="64" ry="12" fill="#e5d9c3"/>
    <path d="M -14 56 L -10 -12 L -36 -54 M 14 56 L 10 -12 L 38 -52 M 0 -10 L 0 -58" fill="none" stroke="#6f4e37" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -16 56 Q -10 18 -10 -14 L 10 -14 Q 10 18 16 56 Z" fill="#6f4e37"/>
    <g transform="rotate(${sway.toFixed(1)} 0 -50)">
      <circle cx="-44" cy="-64" r="38" fill="${canopyCol}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      <circle cx="44" cy="-64" r="38" fill="${canopyCol}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      <circle cx="0" cy="-92" r="46" fill="${canopyHi}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      <circle cx="0" cy="-62" r="40" fill="${canopyCol}" opacity="${(0.25 + b * 0.75).toFixed(2)}"/>
      ${blossoms}
    </g>
    ${tag ? `<rect x="-66" y="70" width="132" height="34" rx="17" fill="${C.accent}"/><text x="0" y="88" font-size="20" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="middle">${esc(tag)}</text>` : ''}
  </g>`;
}

// 大きな桜の花（切れ込みつき）
function sakuraFlowerBig(x, y, s = 1, rot = 0) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = i * 72 - 90;
    petals += `<g transform="rotate(${a})">
      <path d="M 0 -6 C 14 -16 20 -36 10 -48 L 0 -41 L -10 -48 C -20 -36 -14 -16 0 -6 Z" fill="#f9bfd0" stroke="#c86b85" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${petals}
    <circle cx="0" cy="0" r="10" fill="#f2b830" stroke="#9e6d1c" stroke-width="2.2"/>
  </g>`;
}

// クイズ用：1 根っこネットワークアイコン
function quizRootsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-82" y="14" width="164" height="54" rx="14" fill="#e9d8be" stroke="#b99c72" stroke-width="3"/>
    <path d="M -46 14 L -46 -32 M 46 14 L 46 -32" stroke="#6f4e37" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-46" cy="-42" r="22" fill="#f7b6c8"/><circle cx="46" cy="-42" r="22" fill="#f7b6c8"/>
    <path d="M -46 14 Q -24 52 0 42 Q 24 52 46 14" fill="none" stroke="#8a5a32" stroke-width="6" stroke-linecap="round"/>
    <path d="M -20 42 L 20 42" stroke="${C.gold}" stroke-width="5" stroke-dasharray="6 6" stroke-linecap="round"/>
  </g>`;
}

// クイズ用：2 1本→クローン木アイコン
function quizCloneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-54" cy="-26" r="26" fill="#f59eb6" stroke="#c86b85" stroke-width="3"/>
    <rect x="-59" y="-2" width="10" height="36" fill="#6f4e37"/>
    <path d="M -22 -10 L 14 -26 M -22 4 L 14 22" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="46" cy="-32" r="19" fill="#f9bfd0" stroke="#c86b85" stroke-width="2.5"/>
    <rect x="42" y="-14" width="8" height="22" fill="#6f4e37"/>
    <circle cx="46" cy="20" r="19" fill="#f9bfd0" stroke="#c86b85" stroke-width="2.5"/>
    <rect x="42" y="38" width="8" height="20" fill="#6f4e37"/>
    <text x="-54" y="54" font-size="18" font-weight="900" fill="${C.ink}" text-anchor="middle">1本</text>
  </g>`;
}

// クイズ用：3 春一番の風アイコン
function quizWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -76 -22 Q -24 -44 18 -22 Q 44 -8 30 -32" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -68 6 Q -10 -12 36 8 Q 62 20 44 34" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -52 34 Q -8 24 20 40" fill="none" stroke="#85bfe0" stroke-width="6" stroke-linecap="round"/>
    <circle cx="62" cy="-24" r="12" fill="#f7b6c8"/><circle cx="72" cy="8" r="9" fill="#ffd6e2"/>
  </g>`;
}

// 花びら比較アイコン（ウメ・モモ・サクラ）
function petalCompareSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-205 0)">
      <path d="M 0 28 C -26 20 -30 -24 0 -32 C 30 -24 26 20 0 28 Z" fill="#f6c7d4" stroke="#b95a76" stroke-width="3"/>
      <text x="0" y="60" font-size="22" font-weight="900" fill="${C.ink}" text-anchor="middle">ウメ（丸い）</text>
    </g>
    <g transform="translate(-10 0)">
      <path d="M 0 28 C -26 16 -24 -12 0 -38 C 24 -12 26 16 0 28 Z" fill="#f9b5c8" stroke="#b95a76" stroke-width="3"/>
      <text x="0" y="60" font-size="22" font-weight="900" fill="${C.ink}" text-anchor="middle">モモ（とがる）</text>
    </g>
    <g transform="translate(200 0)">
      <path d="M 0 28 C -28 16 -30 -18 -14 -34 L 0 -22 L 14 -34 C 30 -18 28 16 0 28 Z" fill="#ffd1df" stroke="${C.redUi}" stroke-width="4"/>
      <text x="0" y="60" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle">サクラ（切れ込み）</text>
    </g>
  </g>`;
}

// ---------- 2. 導入（hook：並木道がいっせいに咲くふしぎ） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 12, 5, 0.48);

    // 上部タイトルバナー
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの しぜん・ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, 'さくらの ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, 'どうして 日本じゅうで「いっせいに」満開になるの？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    // 中央ドーン！並んだ3本の桜が同時にパッと満開になるビジュアル
    const bloomP = eo(prog(t, 1.0, 2.2));
    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 410, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      `<rect x="-670" y="135" width="1340" height="44" rx="22" fill="#dfeccf"/>` +
      cherryTreeSvg(-400, 65, { s: 1.25, bloom: bloomP, t, tag: '公園の桜' }) +
      cherryTreeSvg(0, 65, { s: 1.25, bloom: bloomP, t, tag: '学校の桜' }) +
      cherryTreeSvg(400, 65, { s: 1.25, bloom: bloomP, t, tag: '川べりの桜' }),
      { x: 960, y: 555, o: kStage }
    );

    // 同期バッジ＆「？」ふきだし
    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) {
      o += g(badge('ぜんぶ同じタイミングで満開！？', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 392, s: kQ });
      o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    }

    o += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 27 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess：本気で迷う3択） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 8, 9, 0.32);
    o += g(badge('3たくクイズ：ソメイヨシノがいっせいに咲くわけは？', { fill: C.accent, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });

    const choices = [
      { n: '1', icon: quizRootsIcon, title: '土の下で根っこがつながっている', sub: '地下で咲く合図をおくる？', col: C.blueUi },
      { n: '2', icon: quizCloneIcon, title: '1本の木から増えた「クローン」', sub: 'みんな同じ遺伝子！？', col: C.redUi },
      { n: '3', icon: quizWindIcon, title: '春一番の強い風が開かせる', sub: '風の合図でパッと開花？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      const cx = 360 + idx * 600;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.35) +
        ctext(0, 128, ch.title, { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: cx, y: 470, s: k }
      );
    });

    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) {
      o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    }
    return o;
  }
});

// ---------- 4. 1段目：4季節サイクル＆冬の「休眠打破」タイマー（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：冬の寒さが目覚まし時計！「休眠打破（きゅうみんだは）」', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 255, start: cue(0), fill: '#eaf6e6', stroke: '#5fa464', tag: '前の年の 夏', tagCol: '#488d4e', title: 'つぼみ誕生！', sub: 'もう花の赤ちゃんが完成', icon: `<circle cx="0" cy="0" r="34" fill="#74b967"/><circle cx="0" cy="-4" r="14" fill="#d97b66"/>` },
      { x: 725, start: cue(1) - 0.2, fill: '#fdf0df', stroke: '#d68f3c', tag: 'あたたかい 秋', tagCol: C.ochre, title: 'ぐっすり休眠', sub: '間違えて咲かないよう待機', icon: `<circle cx="0" cy="4" r="30" fill="#e9b26b"/><text x="0" y="6" font-size="28" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">Zzz</text>` },
      { x: 1195, start: cue(1) + 1.4, fill: C.blueSoft, stroke: C.blueUi, tag: 'つめたい 冬', tagCol: C.blueUi, title: '寒さで目覚めON！', sub: '冷えこみが目覚まし時計', icon: `<circle cx="0" cy="0" r="34" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/><path d="M 0 -22 L 0 22 M -22 0 L 22 0 M -15 -15 L 15 15 M 15 -15 L -15 15" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>` },
      { x: 1665, start: cue(2), fill: '#fdebf0', stroke: C.redUi, tag: 'あたたかい 春', tagCol: C.redUi, title: '暖かさを数え満開！', sub: '温度タイマーでパッと開花', icon: sakuraFlowerBig(0, 0, 0.78, (t * 25) % 360) },
    ];

    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(390, 470, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -170 }) +
        g(st.icon, { x: 0, y: -35, s: 1.35 }) +
        ctext(0, 96, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 152, st.sub, { size: 22, w: 700, fill: C.muted }),
        { x: st.x, y: 465, s: k }
      );
      if (i < 3) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) {
          o += arrow(st.x + 205, 465, steps[i + 1].x - 205, 465, { color: st.tagCol, width: 10, head: 24, progress: ka });
        }
      }
    });

    o += kidShow('B', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. 2段目：江戸の1本 → 接ぎ木クローン → 全員同じタイマー（clone） ----------
SCENES.push({
  id: 'clone',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 12, 23, 0.45);
    o += g(badge('ヒミツ②：江戸時代のたった1本から「接ぎ木」で増えたクローン！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    // 左：江戸・染井村のたった1本の原木
    const kLeft = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(540, 520, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('江戸時代・東京「染井村」', { fill: C.ochre, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -200 }) +
      cherryTreeSvg(0, 15, { s: 1.35, bloom: 1, t }) +
      ctext(0, 155, 'たった 1本の「原木」', { size: 34, w: 900, fill: C.ink }) +
      ctext(0, 206, '枝を切って別の木につなぐ「接ぎ木」', { size: 23, w: 700, fill: C.muted }),
      { x: 410, y: 475, s: Math.max(kLeft, 0.001) }
    );

    // 中央：接ぎ木で広がる3本の矢印
    const kArr = prog(t, cue(0) + 1.8, 0.9);
    if (kArr > 0.02) {
      o += arrow(700, 440, 1020, 345, { color: C.redUi, width: 10, head: 24, progress: kArr });
      o += arrow(700, 475, 1020, 475, { color: C.redUi, width: 10, head: 24, progress: kArr });
      o += arrow(700, 510, 1020, 605, { color: C.redUi, width: 10, head: 24, progress: kArr });
      o += g(badge('枝をわけて増殖！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 860, y: 270, s: back(kArr) });
    }

    // 右：日本じゅうのソメイヨシノ（同じ遺伝子＝同じタイマーで一斉満開！）
    const kRight = back(clamp((t - cue(1) + 0.25) / 0.5));
    const syncBloom = eo(prog(t, cue(1) + 0.4, 1.3));
    if (kRight > 0.01) {
      o += g(
        card(740, 520, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('全国に広がる「同じ遺伝子」の双子たち', { fill: C.redUi, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -200 }) +
        cherryTreeSvg(-210, 18, { s: 1.05, bloom: syncBloom, t, tag: '同じタイマー' }) +
        cherryTreeSvg(0, 18, { s: 1.05, bloom: syncBloom, t, tag: '同じタイマー' }) +
        cherryTreeSvg(210, 18, { s: 1.05, bloom: syncBloom, t, tag: '同じタイマー' }) +
        ctext(0, 198, 'だから 同じ日に いっせいに 満開になる！', { size: 30, w: 900, fill: C.redUi }),
        { x: 1410, y: 475, s: kRight }
      );
    }

    o += kidShow('S', t, 1735, 845, { s: 0.46, start: cue(2) - 0.3, side: 'left', size: 26 });
    return o;
  }
});

// ---------- 6. 3段目：伏線回収！春の時計＝語源「さ・くら」（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 12, 37, 0.42);
    o += g(badge('はかせの まめちしき：だから桜は「春の時計」だった！', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 960, y: 112, s: back(clamp((t - 0.15) / 0.45)) });

    // 左：田の神「さ」＋座る場所「くら」＝さくら（田植えカレンダー）
    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(740, 510, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
      g(badge('説①：田の神「さ」＋ 座「くら」', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
      // 田んぼ＋桜イラスト
      `<rect x="-260" y="18" width="520" height="72" rx="18" fill="#cde6b5" stroke="#7fb264" stroke-width="3"/>` +
      `<path d="M -180 54 L -140 54 M -60 54 L -20 54 M 60 54 L 100 54 M 180 54 L 220 54" stroke="#5b9342" stroke-width="5" stroke-linecap="round"/>` +
      cherryTreeSvg(0, -15, { s: 0.95, bloom: 1, t }) +
      ctext(0, 145, '桜が咲いたら「田植えの合図」！', { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 198, '五月・早苗の「さ」＝田の神さまが降りてくる座（くら）', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 475, s: Math.max(k1, 0.001) }
    );

    // 右：「咲く」＋たくさん「ら」＝さくら
    const k2 = back(clamp((t - cue(2) + 0.35) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(740, 510, { fill: '#fdf0f4', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('説②：花が「咲く」＋ たくさん「ら」', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -195 }) +
        sakuraFlowerBig(-125, -40, 0.95, 10) +
        sakuraFlowerBig(0, -68, 1.15, -8) +
        sakuraFlowerBig(125, -35, 0.95, 22) +
        sakuraFlowerBig(-60, 26, 0.85, 35) +
        sakuraFlowerBig(68, 28, 0.85, -24) +
        ctext(0, 145, '枝いっぱいに 群れて咲く姿！', { size: 32, w: 900, fill: C.ink }) +
        ctext(0, 198, '「うららか」「ほがらか」のように美しさをあらわす説も', { size: 22, w: 700, fill: C.muted }),
        { x: 1400, y: 475, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆春の探偵チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += sakuraPetals(t, 16, 53, 0.52);

    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        quizCloneIcon(-345, -2, 0.9) +
        text(-170, -18, 'たった1本の木から増えた「クローン」', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, 'だから 同じ冬タイマーで 一斉に満開になる！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['冬の寒さタイマー', C.blueUi],
        ['1本の木からクローン', C.redUi],
        ['田植えの春時計', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }

    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 春の桜探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 118 }) +
        g(
          card(720, 460, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 花だけ先？ 葉っぱと一緒？', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          cherryTreeSvg(-175, 18, { s: 0.85, bloom: 1, t, tag: '花だけ先！' }) +
          // ヤマザクラ風（花＋赤茶/緑の葉）
          `<g transform="translate(175 18) scale(0.85)">
            <ellipse cx="0" cy="58" rx="64" ry="12" fill="#e5d9c3"/>
            <path d="M -14 56 L -10 -12 L -36 -54 M 14 56 L 10 -12 L 38 -52" fill="none" stroke="#6f4e37" stroke-width="14" stroke-linecap="round"/>
            <circle cx="-40" cy="-64" r="34" fill="#f9bfd0"/><circle cx="40" cy="-64" r="34" fill="#f9bfd0"/>
            <circle cx="0" cy="-90" r="42" fill="#ffd6e2"/>
            <ellipse cx="-38" cy="-42" rx="18" ry="9" transform="rotate(-25 -38 -42)" fill="#78a65a"/>
            <ellipse cx="38" cy="-44" rx="18" ry="9" transform="rotate(25 38 -44)" fill="#78a65a"/>
            <ellipse cx="0" cy="-58" rx="16" ry="8" fill="#a8684d"/>
            <rect x="-66" y="70" width="132" height="34" rx="17" fill="${C.ochre}"/>
            <text x="0" y="88" font-size="20" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="middle">葉と同時！</text>
          </g>` +
          ctext(0, 168, 'ソメイヨシノは花だけ一気に咲くよ！', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 470, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 460, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 花びらの先っぽをチェック！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
          petalCompareSvg(0, -15, 1.0) +
          ctext(0, 168, '小さな切れ込みを見つけたらサクラのしるし！', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('さくらの ひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
