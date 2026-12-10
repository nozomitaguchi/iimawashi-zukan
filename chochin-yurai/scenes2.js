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

const DEEP_TOPIC = 'ちょうちんのゆらい';

function lanternDraftSvg(x, y, t, sc = 1) {
  const glow = 0.72 + 0.28 * Math.sin(t * 5);
  const rise = (t * 42) % 45;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-46" y="-82" width="92" height="16" rx="6" fill="#2d3436"/>
    <rect x="-46" y="54" width="92" height="16" rx="6" fill="#2d3436"/>
    <ellipse cx="0" cy="-6" rx="68" ry="64" fill="#fff1d0" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M-64 -26 Q0 -14 64 -26 M-68 -4 Q0 8 68 -4 M-64 18 Q0 30 64 18 M-52 38 Q0 48 52 38" fill="none" stroke="${C.redUi}" stroke-width="3" opacity="0.65"/>
    <path d="M0 -24 Q14 -6 0 12 Q-14 -6 0 -24 Z" fill="${C.redUi}" opacity="${glow.toFixed(2)}"/>
    <path d="M0 -14 Q7 -3 0 8 Q-7 -3 0 -14 Z" fill="#ffd230"/>
    <path d="M-16 96 L-16 74 M16 96 L16 74" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-14 ${(-90 - rise * 0.4).toFixed(1)} L-14 ${(-112 - rise * 0.4).toFixed(1)} M14 ${(-90 - rise * 0.4).toFixed(1)} L14 ${(-112 - rise * 0.4).toFixed(1)}" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round" opacity="${(1 - rise / 55).toFixed(2)}"/>
    <text x="0" y="116" text-anchor="middle" font-size="19" font-weight="900" fill="${C.blueUi}">下から吸気→上から排気（煙突効果）</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += lanternDraftSvg(705, 480, t, 0.96);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'ペタンコにたためて', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '火も消えない物理！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '竹バネ工学×煙突効果＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '宇宙衛星パネルへのヒント！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '提灯の上と下の両方に大きな穴があいている科学の理由は？', [
      ['1', '雨の水をすぐ抜くため', '水はけをよくするため？'],
      ['2', '空気を流し火を燃やすため', '下から吸い上へ逃がす煙突効果！'],
      ['3', 'ホタルを飛び立たせるため', '虫かごのかわり？'],
    ]);
  }
});

// 3. ヒミツ1：手に提げる灯り＆竹ひごバネ（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「手に提げる灯り」＆竹ひごらせんバネ！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('漢字のひみつ「提灯」', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「提（さ）げる」＋「灯（あかり）」', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, '室町時代に中国から伝来！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 62, '最初はたためないカゴ型だったけど', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 118, '日本の職人が大発明を起こしたよ！', { size: 25, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('竹ひごらせんバネの発明！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'パッと開きペタンコに収納！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 16, '1本の細い竹ひごをコイル状に巻き', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '丈夫な和紙を貼る超軽量デザイン！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 120, '江戸の夜道を支えた携帯ライトだよ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：煙突効果の熱力学（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：上下の穴が生む上昇気流「煙突効果」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('自動換気する空気の流れ', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      lanternDraftSvg(0, 36, t, 0.85),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜ火が消えず紙も燃えにくい？', { fill: C.accent, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 炎で温まった空気が軽くなり上へ抜ける', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, -12, '② 下の穴から冷たい新鮮な酸素を自動吸入', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 48, '③ 熱がこもらず和紙も燃えにくくなる！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 114, '風が吹いても炎を守る最強の熱力学設計！', { size: 23, w: 800, fill: C.ink }),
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
    o += g(badge('はかせの まめちしき：小田原提灯＆宇宙衛星への応用！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '江戸の旅人グッズ「小田原提灯」は懐にスッと収まる超名品！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '上下のフタをパチンと閉じると丸いお弁当箱みたいにコンパクト！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'さらに提灯のじゃばら展開構造は、宇宙衛星のパネル設計にも大活躍！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '日本の伝統の提灯は、竹の工学と熱物理が融合したスーパーデザインだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 下から空気を吸って上へ逃がし、火を燃やし続けるため！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 38, '竹ひごらせんバネ工学＋煙突効果の熱力学＋宇宙衛星への展開ヒント！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'お祭りで提灯を見かけたら、らせんの竹ひごと上下の穴を探そう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '下から上へ空気が流れる煙突効果の仕組みも、親子で想像してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ちょうちんのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
