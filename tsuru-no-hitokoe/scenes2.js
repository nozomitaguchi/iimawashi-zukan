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

const DEEP_TOPIC = 'つるのひとこえ';

function craneHornSvg(x, y, t, sc = 1) {
  const wave = (t * 60) % 45;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="-20" cy="24" rx="84" ry="44" fill="#fff" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M-84 20 Q-118 4 -128 32 Q-96 46 -64 38 Z" fill="#2d3436" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M36 4 Q58 -52 72 -84 Q78 -98 92 -92" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>
    <path d="M36 4 Q58 -52 72 -84 Q78 -98 92 -92" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="84" cy="-94" r="16" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="82" cy="-106" r="8" fill="${C.redUi}"/>
    <polygon points="98,-98 134,-90 98,-84" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3"/>
    <path d="M-38 22 C-38 -4 14 -4 14 22 C14 44 -26 44 -26 24 C-26 10 2 10 2 22" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M142 -96 Q${(156 + wave * 0.4).toFixed(1)} -90 142 -82" fill="none" stroke="${C.blueUi}" stroke-width="4" opacity="0.8"/>
    <path d="M158 -108 Q${(180 + wave * 0.6).toFixed(1)} -90 158 -70" fill="none" stroke="${C.blueUi}" stroke-width="4" opacity="0.55"/>
    <text x="-10" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">胸の中で気管がラッパ状に巻く！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += craneHornSvg(705, 480, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'なぜライオンじゃなく', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「ツル」の一声！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '胸に1mの天然トランペット＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '4km先まで届く音響の科学！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'ツルの鳴き声が4キロ先まで届くひみつは、体のどこ？', [
      ['1', '口の中に大きな鈴の玉', '鈴みたいに鳴る仕組み？'],
      ['2', '羽を打ち鳴らして響かす', '大きな拍手みたいな音？'],
      ['3', '胸の中で気管が巻く', '天然のトランペット構造！'],
    ]);
  }
});

// 3. ヒミツ1：ことわざの由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「千羽のスズメよりツルの一声」の由来！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('ガヤガヤ騒ぐ湿地でも…', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, 'スズメが千羽 鳴いても', { size: 30, w: 900, fill: C.ink }) +
      ctext(0, 10, 'ツルが一声 鳴くだけで', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 74, '空いっぱいに澄んで響き渡る！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 126, '中国の古い詩にも登場する名声だよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('そこから生まれた意味！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '意見がまとまらない場も', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 4, '力ある人の一言でピタッ！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 76, 'でも ツルの声が こんなに大きいのは', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, '体の中に特別な「楽器」があるから！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：1mの気管共鳴（acoustics）
SCENES.push({
  id: 'acoustics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：胸骨の中に1m超えの「天然トランペット」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('解剖学のビックリ構造', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      craneHornSvg(-15, 30, t, 0.85),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('音が4km届く「共鳴」の科学', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -76, '① 気管が胸骨の中でぐるぐるループ', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -18, '② 全長1m以上の長い共鳴管に変身！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 40, '③ 金管楽器と同じ原理で音が大増幅！', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 108, '低くてよく通る声が4キロ先の仲間まで', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 144, 'はっきり届くスーパー構造なんだ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：二重唱＆冬の音の科学！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'タンチョウのペアは息を合わせて「コー、カー」と二重唱！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, 'オスの声にメスがぴたりと応えて、広大な湿原のなわばりを伝えるよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, 'さらに冬の寒い朝は地面付近が冷えて音が下へ曲がり、遠くまで響く！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, 'ことわざの言葉の裏には、鳥の解剖学と音の物理学が隠れていたんだね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '③ 胸の中で気管がラッパみたいに巻いている！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '長さ1m超えの共鳴管で4km届く声＋タンチョウの二重唱＆冬の音響！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '紙を丸めてメガホンを作り、声がどれくらい響くか試してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '筒が長いほど音がまとまって届く、ツルの気管と同じ科学を体感してね！', { size: 23, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('S', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('つるのひとこえ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
