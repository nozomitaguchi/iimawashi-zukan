const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    o += g(
      card(530, 480, { fill: '#fff', stroke: col, sw: 4.5, rx: 30 }) +
      `<circle cx="0" cy="-130" r="56" fill="${col}"/>` +
      ctext(0, -126, num, { size: 58, w: 900, fill: '#fff' }) +
      ctext(0, 20, head, { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 110, sub, { size: 24, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}
// ------------------------------------------------------------
// おみくじ（深掘り図解版：古語くし・アドバイス＆凶の伸びしろ・結ぶvs持ち帰り）
// ------------------------------------------------------------

// おみくじ筒＋紙イラスト
function omikujiBoxSvg(x, y, t, s = 1) {
  const shake = Math.sin(t * 7) * 5;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 六角形の木筒 -->
    <g transform="translate(-70 15) rotate(${(-14 + shake).toFixed(1)})">
      <rect x="-42" y="-105" width="84" height="200" rx="12" fill="#d9a56b" stroke="#7c5228" stroke-width="5"/>
      <rect x="-42" y="-105" width="84" height="28" rx="6" fill="#c79555" stroke="#7c5228" stroke-width="4"/>
      <rect x="-8" y="-152" width="16" height="58" rx="4" fill="#fffaf0" stroke="#7c5228" stroke-width="3"/>
      <text x="0" y="16" text-anchor="middle" font-size="28" font-weight="900" fill="#4a2e10">みくじ</text>
    </g>
    <!-- おみくじの紙 -->
    <g transform="translate(82 6)">
      <rect x="-56" y="-108" width="112" height="216" rx="8" fill="#fff" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-44" text-anchor="middle" font-size="44" font-weight="900" fill="${C.redUi}">大吉</text>
      <line x1="-36" y1="-12" x2="36" y2="-12" stroke="${C.line}" stroke-width="4"/>
      <line x1="-34" y1="18" x2="34" y2="18" stroke="${C.accent}" stroke-width="5"/>
      <line x1="-34" y1="44" x2="22" y2="44" stroke="${C.accent}" stroke-width="5"/>
      <line x1="-34" y1="70" x2="30" y2="70" stroke="${C.accent}" stroke-width="5"/>
    </g>
  </g>`;
}

// 凶＝伸びしろグラフ図解
function kyoRiseSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：アドバイス欄が主役 -->
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.accent}">① 本当の主役は下！</text>
      <rect x="-125" y="-92" width="250" height="190" rx="14" fill="#fff" stroke="${C.line}" stroke-width="3.5"/>
      <text x="0" y="-48" text-anchor="middle" font-size="30" font-weight="900" fill="${C.muted}">大吉・小吉・凶</text>
      <rect x="-108" y="-12" width="216" height="94" rx="10" fill="#eef8f3" stroke="${C.accent}" stroke-width="4"/>
      <text x="0" y="26" text-anchor="middle" font-size="26" font-weight="900" fill="${C.accent}">和歌＆アドバイス</text>
      <text x="0" y="62" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ink}">ここが一番大事！</text>
      <text x="0" y="140" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">行動のヒントが書いてある！</text>
    </g>
    <!-- 右：凶はあとは上がるだけ！ -->
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.redUi}">② 凶＝あとは上がるだけ！</text>
      <!-- 右肩上がりグラフ -->
      <path d="M -135 66 Q -45 62 25 -4 T 135 -82" fill="none" stroke="${C.redUi}" stroke-width="8" stroke-linecap="round"/>
      <polygon points="146,-90 120,-84 134,-64" fill="${C.redUi}"/>
      <circle cx="-135" cy="66" r="24" fill="${C.blueUi}"/>
      <text x="-135" y="74" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">凶</text>
      <text x="20" y="42" text-anchor="middle" font-size="28" font-weight="900" fill="${C.redUi}">のびしろMAX！</text>
      <text x="0" y="140" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">気をつければ運気アップ！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('おみくじの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.redUi }), t, 0.25, 960, 445);
    out += pop(omikujiBoxSvg(0, 12, t, 1.32), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '「凶」が 出ても', { size: 38, w: 900, fill: C.blueUi }) +
      text(0, -4, 'じつは ラッキー！？', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 72, '本当の読みかたとは', { size: 34, w: 900, fill: C.ink }),
      t, 0.8, 1260, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'おみくじの「くじ」は\n昔のどんな言葉から 生まれた？', [
      ['1', 'クジラみたいな幸運', '海のように 大きな運？'],
      ['2', '不思議な力「くし」', '神さまへの くじ引き！'],
      ['3', '朝9じのおまいり', '時間から 来た言葉？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：古語「くし（奇し）」＆神さまのくじ引き！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('言葉のなりたち', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -52, '奇し（くし）＝不思議な力', { size: 36, w: 900, fill: C.ochre }) +
      text(0, 26, 'お ＋ み ＋ くじ', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 102, '神さまの意思を聞くくじ引き！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += g(arrowH(110, C.redUi), { x: 960, y: 445, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('大昔から江戸へ！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -48, '昔：国の大切な決めごと', { size: 34, w: 900, fill: C.ink }) +
      text(0, 26, '↓ 江戸時代に広まる', { size: 28, w: 900, fill: C.accent }) +
      text(0, 102, 'みんなのアドバイスおみくじ！', { size: 32, w: 900, fill: C.accent }),
      t, 1.0, 1300, 445);
    out += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 本当の読みかた（order） ----------
SCENES.push({
  id: 'order',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：アドバイスが主役＆「凶」ののびしろ！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(kyoRiseSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：結ぶ？持ち帰る？どっちが正解？', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('結んで帰る', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '神さまとの ご縁を結ぶ！', { size: 36, w: 900, fill: C.accent }) +
      text(0, 44, '専用の「おみくじ結び所」へ', { size: 30, w: 900, fill: C.ink }) +
      text(0, 108, '（木の枝は傷めないようにね）', { size: 24, w: 700, fill: C.muted }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('持ち帰る（おすすめ！）', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, 'どちらも オーケー！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 44, '大切なアドバイスを', { size: 32, w: 900, fill: C.ink }) +
      text(0, 108, 'ときどき読み返して活かそう！', { size: 28, w: 700, fill: C.accent }),
      t, 0.9, 1300, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② 不思議な力を表す「くし」・神さまのくじ引き！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '大吉でも凶でも 下のメッセージが 毎日のヒントになるよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'つぎに おみくじを引いたら 下のメッセージを じっくり読もう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, 'きょうの自分に ピッタリの 応援アドバイスが きっと見つかるよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('おみくじ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
