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

const DEEP_TOPIC = 'かぼちゃのゆらい';

function pumpkinSvg(x, y, t, sc = 1) {
  const bob = Math.sin(t * 2.2) * 5;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${sc})">
    <path d="M-8 -58 Q0 -96 22 -84" fill="none" stroke="#6b4b2a" stroke-width="11" stroke-linecap="round"/>
    <ellipse cx="-48" cy="6" rx="46" ry="62" fill="#2e6f40" stroke="${C.ink}" stroke-width="4.5"/>
    <ellipse cx="48" cy="6" rx="46" ry="62" fill="#2e6f40" stroke="${C.ink}" stroke-width="4.5"/>
    <ellipse cx="0" cy="8" rx="52" ry="66" fill="#3a854e" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-14 -56 Q-26 8 -14 70 M14 -56 Q26 8 14 70" fill="none" stroke="#1f4d2c" stroke-width="3.5"/>
    <path d="M44 12 L110 -12 A64 64 0 0 1 106 58 Z" fill="#ffb82e" stroke="${C.ink}" stroke-width="4"/>
    <text x="0" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">デンプン→糖の「追熟」で甘さUP！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += pumpkinSvg(705, 475, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '名前の正体はなんと', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「外国の国名」！？', { size: 31, w: 900, fill: C.ochre }) +
        ctext(0, 56, '戦国ポルトガル船の大航海＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '冬至に甘くなる追熟の化学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「かぼちゃ」の名前の由来になった東南アジアの国はどれ？', [
      ['1', 'カンボジア', 'カンボジアうり→かぼちゃ！'],
      ['2', 'インドネシア', '海の島から来た名前？'],
      ['3', 'マレーシア', '南国の港から来た？'],
    ]);
  }
});

// 3. ヒミツ1：カンボジアうりの語源（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：16世紀ポルトガル船×「カンボジアうり」！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('16世紀・戦国時代の大航海', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '中南米 → カンボジア → 大分', { size: 27, w: 900, fill: C.ochre }) +
      ctext(0, 16, 'ポルトガル船がカンボジア経由で', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '九州の大分県（豊後）へ伝来！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 120, '「カンボジアうり」→「かぼちゃ」に！', { size: 24, w: 900, fill: C.accent }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('地方でちがう呼び名も！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '関西では「なんきん（南京）」', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 16, '東北では「とうなす（唐茄子）」', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 62, '漢字「南瓜」＝南から来たうり！', { size: 26, w: 900, fill: C.ochre }) +
        ctext(0, 120, 'どれも海の旅のルートが残ってるよ！', { size: 23, w: 700, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：追熟とベータカロテン（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：冬至に一番甘くなる「追熟」＆栄養の化学！', { fill: C.redUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fffcf2', stroke: C.ochre, sw: 4.5, rx: 28 }) +
      g(badge('収穫は夏なのに冬がおいしい！', { fill: C.ochre, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '1〜2か月寝かせる「追熟」！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 6, 'とれたてはデンプンが多くて甘さ控えめ', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, '保存中に酵素がデンプンを「糖」に変換！', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 114, '冬の冬至のころに甘さマックスになるよ！', { size: 24, w: 800, fill: C.accent }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('冬に風邪を防ぐ栄養パワー！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, 'ベータカロテン＆ビタミンE！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 6, '体の中でビタミンAになり、のどや鼻の', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '粘膜を守って冬の風邪をブロック！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, '昔からの冬至の習慣は科学でも大正解！', { size: 24, w: 800, fill: C.blueUi }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：わた・種の栄養＆油で吸収率アップ！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'かぼちゃの「わた」や「種」には、果肉より多くの栄養が詰まってるよ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '種を洗ってフライパンで炒めると、香ばしくて栄養満点のおやつに変身！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'ベータカロテンは脂溶性だから、天ぷら・炒め物など油と食べると吸収率UP！', { size: 24, w: 900, fill: C.ochre }) +
      ctext(0, 106, '大航海時代から届くかぼちゃは、冬に甘さと栄養を届けるスーパー野菜だね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '① カンボジア（「カンボジアうり」→「かぼちゃ」）！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '戦国ポルトガル船の大航海＋冬至に甘くなる追熟＆脂溶性栄養の化学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '地図帳や地球儀で「カンボジア」から日本までの海の旅をたどろう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '冬至にかぼちゃを食べたら、ホクホク甘くなる追熟の化学を思い出してね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かぼちゃのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
