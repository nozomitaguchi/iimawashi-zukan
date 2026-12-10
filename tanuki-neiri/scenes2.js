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

const DEEP_TOPIC = 'たぬきねいり';

function tanukiFreezeSvg(x, y, t, sc = 1) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="24" rx="96" ry="52" fill="#9c7a5c" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="-48" cy="-22" r="20" fill="#7a5b40" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="48" cy="-22" r="20" fill="#7a5b40" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="0" cy="12" rx="68" ry="44" fill="#b59272" stroke="${C.ink}" stroke-width="4.5"/>
    <ellipse cx="-26" cy="8" rx="22" ry="15" fill="#4a3829"/>
    <ellipse cx="26" cy="8" rx="22" ry="15" fill="#4a3829"/>
    <path d="M-36 10 Q-26 18 -16 10 M16 10 Q26 18 36 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="28" rx="14" ry="10" fill="#fff"/>
    <circle cx="0" cy="24" r="6" fill="${C.ink}"/>
    <text x="72" y="-36" font-size="24" font-weight="900" fill="${C.blueUi}" opacity="${pulse.toFixed(2)}">ピタッ…</text>
    <text x="0" y="104" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">恐怖で本当に気絶する防衛本能「擬死」</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tanukiFreezeSvg(705, 475, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, 'ウソ寝じゃなく', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '本当に気絶してた！？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '命を守る防衛本能「擬死」＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '英語「オポッサムを演じる」！', { size: 21, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '敵に会ったタヌキが目を閉じて動かなくなる本当の正体は？', [
      ['1', '敵をだますいたずら演技', 'ウソ寝で笑っている？'],
      ['2', '本当に気絶する防衛本能', '死んだふりで命を守る！'],
      ['3', 'たまたま昼寝を始めた', 'おなかがいっぱいで眠い？'],
    ]);
  }
});

// 3. ヒミツ1：誤解されたタヌキ（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：猟師の鉄砲から生まれた「誤解」の由来！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('昔の山の出来事', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, 'バーン！大きな鉄砲の音', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 16, '弾は当たってないのにタヌキがバタッ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '猟師が油断したすきにパッと逃走！', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 120, '「ずる賢く寝たふりしたぞ！」と誤解', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('動物行動学でわかった真実！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'タヌキは超ビビり＆マジ気絶！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 16, 'ウソ寝の演技をする余裕なんてなく', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '強い恐怖で脳が自動で電源オフ！', { size: 26, w: 900, fill: C.blueUi }) +
        ctext(0, 120, 'それが「擬死」という命を守る技だよ！', { size: 24, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：擬死のサバイバル科学（biology）
SCENES.push({
  id: 'biology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：命を守るサバイバル本能「擬死（ぎし）」！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('なぜ死んだふりで助かる？', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '肉食動物の習性を突く！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '① 動く獲物にしか反応しない敵が多い', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, '② 病気で死んだ動物は危険で避ける！', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 114, 'ピタッと止まるだけで襲われにくくなるよ', { size: 23, w: 800, fill: C.accent }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('タヌキ以外の擬死マスター！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '・テントウムシ（足をたたんで落下）', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, -4, '・オポッサム（よだれまで出して気絶）', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 56, '・シシバナヘビ（お腹を見せて死んだふり）', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 118, '自然界で大成功した最強の護身術だね！', { size: 24, w: 900, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：英語では「オポッサムを演じる」！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '英語で死んだふり・寝たふりは「プレイ・ポッサム（オポッサムを演じる）」！', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, -52, 'アメリカ大陸の有袋類オポッサムも、敵に会うと最長数時間も気絶する名人！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '日本のタヌキと同じ現象を見て、アメリカでもそっくりな言葉が生まれたんだ！', { size: 24, w: 900, fill: C.ochre }) +
      ctext(0, 106, 'ずる賢いイメージの狸寝入りは、自然界を生き抜く命がけのすごい本能だね！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1715, 1020, { s: 0.72 });
    return o;
  }
});

// 6. せいかい＆チャレンジ（answer）
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 2ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '② 驚いて本当に気絶し、死んだふりで命を守る本能！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '動物行動学「擬死（ぎし）」のサバイバル技＋英語のオポッサム比較！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '公園でテントウムシをそっと見たら、驚くと固まるか観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '※虫を傷つけないようやさしく見守って、擬死の知恵を親子で話してね！', { size: 22, w: 700, fill: C.redUi }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('B', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('たぬきねいり', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
