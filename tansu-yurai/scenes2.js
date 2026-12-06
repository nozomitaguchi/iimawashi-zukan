// ------------------------------------------------------------
// たんす（箪笥）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function tansuChestIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-22" width="48" height="44" rx="4" fill="#d9a066" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-24" y1="-7" x2="24" y2="-7" stroke="#4a3529" stroke-width="3"/>
    <line x1="-24" y1="8" x2="24" y2="8" stroke="#4a3529" stroke-width="3"/>
    <rect x="-6" y="-16" width="12" height="4" rx="2" fill="#4a3529"/>
    <rect x="-6" y="-1" width="12" height="4" rx="2" fill="#4a3529"/>
    <rect x="-6" y="14" width="12" height="4" rx="2" fill="#4a3529"/>
  </g>`;
}

function bambooBasketIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -4 H 22 L 17 20 H -17 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -14 -4 C -14 -20 14 -20 14 -4" fill="none" stroke="${C.accent}" stroke-width="3.5"/>
    <line x1="-19" y1="6" x2="19" y2="6" stroke="${C.ochre}" stroke-width="2.5"/>
    <line x1="-18" y1="13" x2="18" y2="13" stroke="${C.ochre}" stroke-width="2.5"/>
    <line x1="-6" y1="-4" x2="-4" y2="20" stroke="${C.ochre}" stroke-width="2.2"/>
    <line x1="6" y1="-4" x2="4" y2="20" stroke="${C.ochre}" stroke-width="2.2"/>
  </g>`;
}

function fieldDeskIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-12" width="48" height="10" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <line x1="-18" y1="-2" x2="-18" y2="18" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="18" y1="-2" x2="18" y2="18" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M -26 20 Q 0 14 26 20" fill="none" stroke="${C.accent}" stroke-width="3.5"/>
  </g>`;
}

function tanukiBurrowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 18 C -24 -12 24 -12 24 18 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -12 18 C -12 0 12 0 12 18 Z" fill="#4a3529"/>
    <circle cx="-4" cy="10" r="2.2" fill="${C.gold}"/>
    <circle cx="4" cy="10" r="2.2" fill="${C.gold}"/>
  </g>`;
}

function wheelTansuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-22" width="44" height="34" rx="4" fill="#d9a066" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-22" y1="-6" x2="22" y2="-6" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-13" cy="18" r="7" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <circle cx="13" cy="18" r="7" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function foldedClothesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="4" width="44" height="14" rx="4" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <rect x="-20" y="-10" width="40" height="14" rx="4" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
    <rect x="-18" y="-22" width="36" height="12" rx="4" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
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
      g(badge('きょうの せいかつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'たんす（箪笥）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして漢字に「竹」がつくの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(tansuChestIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：おおむかしの「たんす」は どんな もの？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '竹で編んだ持ち運びの箱', sub: 'かるい たけ の カゴ！', icon: bambooBasketIcon(0, -48, 0.98) },
      { n: '2', title: '田んぼに置くつくえ', sub: 'たんぼ の まんなか？', icon: fieldDeskIcon(0, -48, 0.98) },
      { n: '3', title: 'たぬきの巣あな', sub: 'たぬき の おうち？', icon: tanukiBurrowIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 25, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：竹の丸箱「箪」＋四角い箱「笥」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔は竹の丸箱「箪」と四角い箱「笥」のことだったよ！', { fill: C.blueUi, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('丸い竹箱「箪」＋四角い竹箱「笥」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        bambooBasketIcon(0, -14, 1.42) +
        text(0, 92, '食べ物や道具を入れる軽いカゴ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'もちはこび できる たけ の はこ が もともと の「たんす」だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('だから2文字とも「竹かんむり」！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        text(0, -12, '箪 笥', { size: 78, w: 900, fill: C.accent, ls: 0.12 }) +
        text(0, 92, '漢字に昔の姿がのこっているね！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'き の かぐ に かわっても、たけかんむり が ついて いるんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：江戸時代の引き出し箪笥＆車箪笥（drawer） ----------
SCENES.push({
  id: 'drawer',
  draw(t) {
    let o = paperBg();
    o += pop(badge('引き出しつきの着物だんすは江戸時代の日本で誕生！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 江戸時代に引き出し箪笥が登場', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -136 }) +
        tansuChestIcon(0, -14, 1.42) +
        text(0, 92, '着物をきれいにしまえる木の家具！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'いま の ような ひきだし つき は えどじだい に できたんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② タイヤつきの「車だんす」も！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        wheelTansuIcon(0, -14, 1.42) +
        text(0, 92, '火事のときにゴロゴロ運べる知恵！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'だいじな きもの を すぐ に もちだせる よう くふう したんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 30 });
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
        g(badge('虫から守る「桐だんす」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        tansuChestIcon(0, -16, 1.42) +
        text(0, 92, '1つ閉めると別のがプッと出る！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'すきま が ない ほど ピッタリ つくられる すごい わざ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('日本の職人のすごい技術！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        wheelTansuIcon(0, -16, 1.42) +
        text(0, 92, '湿気や火事から大切な衣類を守る！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'ながく だいじ に つかえる ちえ が つまって いるんだよ', { size: 20, w: 700, fill: C.muted });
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
        text(-565, 4, '1', { size: 58, w: 900, fill: '#fff' }) +
        bambooBasketIcon(-425, 0, 0.88) +
        text(70, 4, '「たけで あんだ もちはこびの はこ」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['竹の箱「箪・笥」', C.accent],
        ['江戸の引き出し家具', C.blueUi],
        ['職人の桐だんす', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ようふくの ひきだしを あけて、きれいに たたもう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          foldedClothesIcon(0, -56, 1.32) +
          text(0, 62, '① 引き出しの中をきれいに整頓！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'おようふく を たたんで ならべて みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          tansuChestIcon(0, -56, 1.32) +
          text(0, 62, '② 朝の着替えがらくちんに！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'どこに なにが あるか パッと わかるよ！', { size: 22, w: 700, fill: C.muted });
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
