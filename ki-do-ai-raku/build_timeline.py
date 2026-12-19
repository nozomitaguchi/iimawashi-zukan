"""ナレーション音声の長さから、場面ごとの長さとセリフの開始時刻を決めて timeline.js に書く。
絵は場面の中の「何番目のセリフが何秒に始まるか」（cue）に合わせて動く。"""
import json, re, wave, pathlib

here = pathlib.Path(__file__).parent
NAR = [l for l in json.load(open(here / 'narration.json'))['lines'] if l['who'] == 'N']

ESTIMATED = []


def dur(f, text=''):
    # 音声があればその長さ。まだなければ文字数から見つもる（平均0.4秒ほどの誤差）
    p = here / 'lines' / f
    if p.exists():
        w = wave.open(str(p))
        return w.getnframes() / w.getframerate()
    ESTIMATED.append(f)
    c = len(re.sub(r'[、。？！「」・ \n]', '', text))
    k = len(re.findall(r'[、。？！]', text))
    return max(0.8, 0.186 * c + 0.33 * k - 0.15)


def wrap(s, n=27, fit=28):
    # 長い字幕は2行に分ける（3行にしない）。「、」「！」「？」・空白・「」と」などの後ろで切る。
    # どちらの行も fit 文字以内に収まる切り方があれば、まん中に近いものを、なければ長いほうの行がいちばん短くなるものをえらぶ
    if len(s) <= n:
        return s
    cs = []
    for i, ch in enumerate(s[:-1]):
        nx = s[i + 1]
        if ch in '、。！？ ' and nx not in '」』、。！？':
            cs.append((i, 0))
        elif i and s[i - 1] in '」』' and ch in 'とはをがにで' and nx not in '、。！？':
            cs.append((i, 1))
    if not cs:
        return s
    def parts(i):
        return s[:i + 1].rstrip(), s[i + 1:].lstrip()
    def cost(c):
        i, rank = c
        a, b = parts(i)
        m = max(len(a), len(b))
        return (max(m, fit), rank, abs(i - len(s) / 2))
    i = min(cs, key=cost)[0]
    a, b = parts(i)
    return a + '\n' + b


BUB = 1.5  # 吹き出しを出しておく秒数（声はなし）
# 行： ('N', ナレーション番号, 前の間) / ('S'|'B'|'K', 吹き出しの文, 前の間)
# 各動画に合わせて SCN を書きかえる（下は「みぢかなことば図鑑」の基本構成の見本）
SCN = [
    ('opening', dict(fixed=4.5)),
    ('hook',    dict(lead=0.8, rows=[('N', 0, 0), ('N', 1, 0.6), ('S', 'どういう いみ？', 0.3), ('N', 2, 0.2)], tail=4.5)),
    ('guess',   dict(lead=0.5, rows=[('N', 3, 0), ('N', 4, 0.5), ('N', 5, 0.45), ('N', 6, 0.45), ('N', 7, 3.6)], tail=0.6)),
    ('diagram', dict(lead=0.6, rows=[('N', 8, 0), ('N', 9, 0.6), ('B', 'なるほど！', 0.3), ('N', 10, 0.4)], tail=1.2)),
    ('usage',   dict(lead=0.6, rows=[('N', 11, 0), ('N', 12, 0.6), ('K', 'まちがえやすいね', 0.3)], tail=1.0)),
    ('answer',  dict(lead=0.5, rows=[('N', 13, 0), ('N', 14, 0.8), ('N', 15, 0.6)], tail=1.4)),
    ('end',     dict(lead=2.2, rows=[('S', 'またね！', 0), ('B', 'またねー！', -0.7)], tail=3.0)),
]

out, total = [], 0.0
for sid, cfg in SCN:
    if 'fixed' in cfg:
        out.append(dict(id=sid, dur=cfg['fixed'], lines=[]))
        total += cfg['fixed']
        continue
    t, lines = cfg['lead'], []
    for k, (who, ref, gap) in enumerate(cfg['rows']):
        if k:
            t = lines[-1]['end'] + gap
        if who == 'N':
            f = f'N_{ref:02d}.wav'
            d = dur(f, NAR[ref]['text'])
            txt = wrap(NAR[ref]['text'])
        else:
            f = None
            d = BUB
            txt = ref
        lines.append(dict(who=who, file=f, text=txt, start=round(t, 3), end=round(t + d, 3)))
    sdur = round(max(l['end'] for l in lines) + cfg['tail'], 3)
    out.append(dict(id=sid, dur=sdur, lines=lines))
    total += sdur

open(here / 'timeline.js', 'w').write('window.TL = ' + json.dumps(dict(scenes=out, total=round(total, 3)), ensure_ascii=False) + ';\n')
for s in out:
    print(s['id'], s['dur'], [round(l['start'], 1) for l in s['lines']])
print('total', round(total, 1))
if ESTIMATED:
    print(f'※ ナレーションがない {len(ESTIMATED)} 行は文字数からの見つもり（下書きモード）')
open(here / 'timeline_mode.txt', 'w').write('estimated\n' if ESTIMATED else 'audio\n')
