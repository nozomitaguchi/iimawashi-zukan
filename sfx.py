"""みぢかなことば図鑑の「ほどほど・絵本風」効果音ライブラリ（numpy だけで合成・著作権の心配なし）。
各動画の mix.py から import sfx して使う。

  python3 sfx.py        → 効果音の一覧を表示
  python3 sfx.py demo   → sfx_demo.wav を書き出して試聴する
"""
import sys
import numpy as np


def hz(midi):
    return 440.0 * 2.0 ** ((midi - 69) / 12.0)


def _t(dur, sr):
    return np.arange(max(1, int(round(dur * sr)))) / float(sr)


def _fade(y, attack=0.008, release=0.03, sr=44100):
    n = len(y)
    if n == 0:
        return y
    out = y.copy()
    a = min(n // 2, max(1, int(attack * sr)))
    r = min(n // 2, max(1, int(release * sr)))
    out[:a] *= np.linspace(0.0, 1.0, a)
    out[-r:] *= np.linspace(1.0, 0.0, r)
    return out


def _bandpass(x, f_lo, f_hi, sr=44100):
    """やわらかいロールオフの FFT バンドパス（耳に刺さる高音を削る）。"""
    n = len(x)
    if n < 4:
        return x
    freqs = np.fft.rfftfreq(n, 1.0 / sr)
    spec = np.fft.rfft(x)
    lo = 1.0 / (1.0 + (f_lo / np.maximum(freqs, 1e-6)) ** 4) if f_lo > 0 else 1.0
    hi = 1.0 / (1.0 + (freqs / max(f_hi, 1.0)) ** 4) if f_hi > 0 else 1.0
    return np.fft.irfft(spec * lo * hi, n=n)


def _add(buf, start, y, sr=44100):
    i = int(round(start * sr))
    if i >= len(buf) or i + len(y) <= 0:
        return
    src0 = max(0, -i)
    dst0 = max(0, i)
    length = min(len(buf) - dst0, len(y) - src0)
    if length > 0:
        buf[dst0:dst0 + length] += y[src0:src0 + length]


# ---------- 基本の絵本楽器 ----------

def marimba(f, dur=0.55, amp=0.22, sr=44100):
    """あたたかい木琴の音。"""
    t = _t(dur, sr)
    env = np.exp(-t * 6.5) * np.minimum(1.0, t / 0.003)
    y = (np.sin(2 * np.pi * f * t)
         + 0.32 * np.sin(2 * np.pi * 4.0 * f * t) * np.exp(-t * 28)
         + 0.10 * np.sin(2 * np.pi * 2.0 * f * t) * np.exp(-t * 14))
    return _fade(amp * env * y, 0.002, 0.02, sr)


def bell(f, dur=1.2, amp=0.16, sr=44100):
    """やさしい鉄琴・すずの音（高音がきつくならないよう抑えめ）。"""
    t = _t(dur, sr)
    env = np.exp(-t * 2.8) * np.minimum(1.0, t / 0.004)
    y = (np.sin(2 * np.pi * f * t)
         + 0.35 * np.sin(2 * np.pi * 2.0 * f * t) * np.exp(-t * 5.5)
         + 0.14 * np.sin(2 * np.pi * 3.0 * f * t) * np.exp(-t * 9.0))
    return _fade(amp * env * y, 0.003, 0.05, sr)


def woodblock(f=760.0, amp=0.22, sr=44100):
    """ころんとした木の音（足音・カウントダウン用）。"""
    t = _t(0.11, sr)
    env = np.exp(-t * 36.0) * np.minimum(1.0, t / 0.002)
    y = (np.sin(2 * np.pi * f * t)
         + 0.45 * np.sin(2 * np.pi * 1.48 * f * t) * np.exp(-t * 48))
    return _fade(amp * env * y, 0.001, 0.015, sr)


def ocarina(f, dur=0.28, amp=0.18, sr=44100):
    """まるくやさしい笛・オカリナ風の音（ふくろうのはかせ用）。"""
    t = _t(dur, sr)
    vib = 1.0 + 0.008 * np.sin(2 * np.pi * 5.2 * t)
    phase = 2 * np.pi * np.cumsum(f * vib) / sr
    env = np.minimum(1.0, t / 0.035) * np.minimum(1.0, (dur - t) / 0.07)
    y = np.sin(phase) + 0.18 * np.sin(2 * phase)
    return _fade(amp * np.maximum(0.0, env) * y, 0.02, 0.05, sr)


# ---------- 絵本・クイズのリアクション効果音 ----------

def pop_soft(f0=520.0, amp=0.22, sr=44100):
    """カードや絵が出るときのやさしい「ぽんっ」。"""
    t = _t(0.13, sr)
    f = f0 * (1.0 + 1.35 * (t / 0.13) ** 0.7)
    env = np.exp(-t * 24.0) * np.minimum(1.0, t / 0.004)
    return _fade(amp * np.sin(2 * np.pi * np.cumsum(f) / sr) * env, 0.003, 0.02, sr)


def page_turn(amp=0.16, sr=44100, rng=None):
    """絵本をパタッとめくる、やさしい紙の音（場面の切りかえ用）。"""
    rng = rng or np.random.default_rng(11)
    dur = 0.26
    t = _t(dur, sr)
    raw = rng.standard_normal(len(t))
    paper = _bandpass(raw, 700, 2600, sr)
    paper /= np.abs(paper).max() + 1e-9
    env = (np.sin(np.pi * t / dur) ** 1.6) * (0.65 + 0.35 * np.sin(2 * np.pi * t / dur - 0.6))
    # ページが閉じる軽い木琴の余韻をほんの少し添える
    tap = marimba(hz(72), 0.18, amp * 0.30, sr)
    out = amp * env * paper
    _add(out, 0.11, tap, sr)
    return _fade(out, 0.015, 0.04, sr)


def quiz_start(amp=0.24, sr=44100):
    """クイズ開始のたのしい「ででん♪」（木琴＋すず）。"""
    out = np.zeros(int(1.2 * sr))
    _add(out, 0.00, marimba(hz(67), 0.32, amp * 0.85, sr), sr)
    _add(out, 0.14, marimba(hz(72), 0.35, amp * 0.90, sr), sr)
    _add(out, 0.28, marimba(hz(76), 0.65, amp * 1.00, sr), sr)
    _add(out, 0.28, bell(hz(84), 0.85, amp * 0.45, sr), sr)
    return out


def quiz_tick(step=0, amp=0.20, sr=44100):
    """考え中のやさしいウッドブロック「コッ、コッ、コッ」。"""
    f = 840.0 if step % 2 == 0 else 690.0
    return woodblock(f, amp, sr)


def quiz_done(amp=0.20, sr=44100):
    """考えタイム終了のやさしい「チーン♪」。"""
    out = np.zeros(int(1.2 * sr))
    _add(out, 0.00, bell(hz(79), 0.9, amp * 0.85, sr), sr)
    _add(out, 0.09, bell(hz(84), 1.0, amp * 0.70, sr), sr)
    return out


def sparkle(amp=0.18, sr=44100):
    """ひらめき・発見のやさしい「きらきら〜ん♪」。"""
    out = np.zeros(int(1.4 * sr))
    for k, m in enumerate([72, 76, 79, 84, 88]):
        _add(out, k * 0.065, bell(hz(m), 0.85, amp * (0.75 - k * 0.08), sr), sr)
    return out


def correct_fanfare(amp=0.25, sr=44100):
    """せいかい！のあたたかい「ピンポーン♪」＋木琴ファンファーレ。"""
    out = np.zeros(int(1.8 * sr))
    # ピン・ポーン（鉄琴）
    _add(out, 0.00, bell(hz(76), 0.55, amp * 0.95, sr), sr)
    _add(out, 0.16, bell(hz(72), 0.95, amp * 0.80, sr), sr)
    # ぱぱぱぱーん♪（明るい木琴＋すず）
    for k, m in enumerate([72, 76, 79, 84]):
        _add(out, 0.36 + k * 0.08, marimba(hz(m), 0.55, amp * 0.72, sr), sr)
    _add(out, 0.60, bell(hz(84), 1.1, amp * 0.55, sr), sr)
    _add(out, 0.68, bell(hz(88), 1.0, amp * 0.40, sr), sr)
    return out


def uhoh_wobble(amp=0.20, sr=44100):
    """船がゆれて止まる・ハプニングのコミカルでやさしい「おっとっと…」。"""
    out = np.zeros(int(1.0 * sr))
    for k, m in enumerate([74, 71, 67, 64]):
        _add(out, k * 0.11, marimba(hz(m), 0.32, amp * (0.85 - k * 0.08), sr), sr)
    t = _t(0.45, sr)
    f = 420.0 * np.exp(-t * 1.1) * (1.0 + 0.06 * np.sin(2 * np.pi * 11 * t))
    wob = 0.45 * amp * np.sin(2 * np.pi * np.cumsum(f) / sr) * np.sin(np.pi * t / 0.45)
    _add(out, 0.25, wob, sr)
    return out


def char_blip(who, amp=0.24, sr=44100):
    """キャラクターの吹き出し音（S=うさぎのみみ、B=しばいぬのまめ、K=ふくろうのはかせ）。"""
    if who == 'S':
        # うさぎのみみ：軽やかにぴょん♪と弾む2音
        out = np.zeros(int(0.32 * sr))
        _add(out, 0.00, pop_soft(660.0, amp * 0.85, sr), sr)
        _add(out, 0.08, marimba(hz(81), 0.20, amp * 0.65, sr), sr)
        return out
    if who == 'B':
        # しばいぬのまめ：まるくて元気な「ぽんっ」
        out = np.zeros(int(0.28 * sr))
        _add(out, 0.00, pop_soft(460.0, amp * 0.90, sr), sr)
        _add(out, 0.07, woodblock(620.0, amp * 0.55, sr), sr)
        return out
    # ふくろうのはかせ：おだやかな「ほっほー♪」
    out = np.zeros(int(0.55 * sr))
    _add(out, 0.00, ocarina(hz(67), 0.16, amp * 0.80, sr), sr)
    _add(out, 0.17, ocarina(hz(64), 0.30, amp * 0.90, sr), sr)
    return out


# ---------- やさしい自然・情景音（絵本タッチ） ----------

def water_ripple(dur=3.0, amp=0.16, sr=44100, rng=None):
    """おだやかな湖の「ちゃぷちゃぷ」水音。"""
    rng = rng or np.random.default_rng(21)
    t = _t(dur, sr)
    raw = rng.standard_normal(len(t))
    bed = _bandpass(raw, 260, 1200, sr)
    bed /= np.abs(bed).max() + 1e-9
    sway = 0.55 + 0.45 * np.sin(2 * np.pi * 0.65 * t)
    out = amp * 0.45 * sway * bed
    # やさしい水滴・ちゃぷん音を数回ちりばめる
    n_drops = max(3, int(dur * 2.2))
    for k in range(n_drops):
        t0 = 0.18 + (dur - 0.45) * (k + rng.uniform(0.1, 0.85)) / n_drops
        dt = _t(0.11, sr)
        f0 = rng.uniform(420, 740)
        f = f0 * (1.0 + 1.15 * dt / 0.11)
        drop = amp * 0.52 * np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-dt * 28) * np.minimum(1.0, dt / 0.005)
        _add(out, t0, drop, sr)
    return _fade(out, 0.25, 0.45, sr)


def wind_gust(dur=3.4, amp=0.20, sr=44100, rng=None):
    """びゅ〜っと吹く、やさしく耳に痛くない絵本風の風音。"""
    rng = rng or np.random.default_rng(31)
    t = _t(dur, sr)
    raw = rng.standard_normal(len(t))
    body = _bandpass(raw, 180, 620, sr)
    airy = _bandpass(rng.standard_normal(len(t)), 520, 1350, sr)
    body /= np.abs(body).max() + 1e-9
    airy /= np.abs(airy).max() + 1e-9
    # うねる風（2回のふくらみ）
    swell = np.sin(np.pi * t / dur) ** 1.1 * (0.65 + 0.35 * np.sin(2 * np.pi * 0.55 * t - 0.4))
    # ほんのり笛のような風のうなり（ひゅ〜）
    whistle_f = 420.0 + 130.0 * np.sin(2 * np.pi * 0.45 * t)
    whistle = 0.12 * np.sin(2 * np.pi * np.cumsum(whistle_f) / sr) * (swell ** 1.5)
    out = amp * (0.72 * body * swell + 0.34 * airy * (swell ** 1.3) + whistle)
    return _fade(out, 0.35, 0.55, sr)


def waves_rough(dur=3.2, amp=0.18, sr=44100, rng=None):
    """ざざ〜んとゆれる波の音（嵐の湖用、角を取ったやさしい音）。"""
    rng = rng or np.random.default_rng(41)
    t = _t(dur, sr)
    raw = rng.standard_normal(len(t))
    wave_bed = _bandpass(raw, 150, 950, sr)
    wave_bed /= np.abs(wave_bed).max() + 1e-9
    surge = 0.45 + 0.55 * (np.sin(2 * np.pi * 0.55 * t) ** 2)
    out = amp * wave_bed * surge
    return _fade(out, 0.25, 0.50, sr)


def footsteps(count=10, step_sec=0.34, amp=0.22, sr=44100, rng=None):
    """橋をトコトコ歩くかわいい足音（ウッドブロック＋やさしい低み）。"""
    rng = rng or np.random.default_rng(51)
    dur = count * step_sec + 0.3
    out = np.zeros(int(dur * sr))
    for k in range(count):
        t0 = k * step_sec + rng.uniform(-0.012, 0.012)
        base_f = (520.0 if k % 2 == 0 else 440.0) * rng.uniform(0.96, 1.04)
        vol = amp * (0.95 if k % 2 == 0 else 0.78) * rng.uniform(0.92, 1.05)
        _add(out, max(0.0, t0), woodblock(base_f, vol, sr), sr)
    return _fade(out, 0.01, 0.12, sr)


def boing_soft(amp=0.20, sr=44100):
    """ぽよん♪とやさしく弾む音（ジャンプ・ずっこけ・つるっとすべる場面用）。"""
    dur = 0.38
    t = _t(dur, sr)
    f = 240.0 + 280.0 * (1.0 - np.exp(-t * 14.0)) + 45.0 * np.sin(2 * np.pi * 16.0 * t) * np.exp(-t * 6.0)
    env = np.exp(-t * 6.2) * np.minimum(1.0, t / 0.008)
    y = np.sin(2 * np.pi * np.cumsum(f) / sr) + 0.18 * np.sin(4 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 10)
    return _fade(amp * env * y, 0.005, 0.05, sr)


def drip_slow(f0=480.0, amp=0.20, sr=44100):
    """とろ〜り落ちるしずく「ぽたっ」（油・井戸の水滴用）。"""
    dur = 0.18
    t = _t(dur, sr)
    f = f0 * (1.0 + 1.45 * (t / dur) ** 0.8)
    env = np.exp(-t * 20.0) * np.minimum(1.0, t / 0.006)
    return _fade(amp * np.sin(2 * np.pi * np.cumsum(f) / sr) * env, 0.004, 0.03, sr)


def whoosh_soft(dur=0.65, amp=0.16, sr=44100, rng=None):
    """ふわっ・しゅっ と広がるやさしい風きり音（ズームアウト・光・かけっこ用）。"""
    rng = rng or np.random.default_rng(61)
    t = _t(dur, sr)
    raw = rng.standard_normal(len(t))
    air = _bandpass(raw, 300, 1800, sr)
    air /= np.abs(air).max() + 1e-9
    env = np.sin(np.pi * t / dur) ** 1.5
    return _fade(amp * env * air, 0.04, 0.10, sr)


def count_pip(step=0, amp=0.19, sr=44100):
    """数をかぞえたりハートやドングリがぽんぽん増えるときの木琴ピッ。"""
    scale = [65, 67, 69, 72, 74, 77, 79, 81, 84]
    m = scale[step % len(scale)]
    return marimba(hz(m), 0.24, amp, sr)


# ---------- オープニング サウンドロゴ（みぢかなことば図鑑 オリジナル） ----------

def opening_logo(add_fn, sr=44100, rng=None):
    """絵本がひらいて文字がはずむ、あたたかいサウンドロゴ（み・ぢ・か・な・こ・と・ば → 図鑑）。"""
    # 最初に本がひらく音
    add_fn(0.15, page_turn(0.15, sr, rng))
    # み・ぢ・か・な・こ・と・ば（あたたかい木琴＋ほのかな鉄琴、Fメジャーペンタトニック7音）
    notes = [65, 67, 69, 72, 74, 77, 79]  # F4 G4 A4 C5 D5 F5 G5
    for k, m in enumerate(notes):
        t0 = 0.42 + 0.13 * k
        add_fn(t0, marimba(hz(m), 0.50, 0.22, sr))
        add_fn(t0, bell(hz(m + 12), 0.45, 0.075, sr))
    # 図鑑！（ぽんと着地＋あたたかい和音＋きらきら）
    add_fn(1.46, marimba(hz(53), 1.6, 0.22, sr))
    for k, m in enumerate([65, 69, 72, 77]):
        add_fn(1.46 + k * 0.035, bell(hz(m), 1.9, 0.13, sr))
    add_fn(1.62, sparkle(0.14, sr))


CATALOG = {
    'marimba': 'あたたかい木琴',
    'bell': 'やさしい鉄琴・すず',
    'woodblock': 'ころんとした木の音',
    'ocarina': 'まるい笛（ふくろう用）',
    'pop_soft': 'カード・絵が出る「ぽんっ」',
    'page_turn': '絵本をめくる「パタッ」',
    'quiz_start': 'クイズ開始「ででん♪」',
    'quiz_tick': '考え中「コッ、コッ」',
    'quiz_done': '考えタイム終了「チーン♪」',
    'sparkle': 'ひらめき「きらきら〜ん♪」',
    'correct_fanfare': 'せいかい「ピンポーン♪」',
    'uhoh_wobble': 'ハプニング「おっとっと…」',
    'char_blip': 'キャラ吹き出し音（みみ・まめ・はかせ）',
    'water_ripple': 'おだやかな水音「ちゃぷちゃぷ」',
    'wind_gust': 'やさしい風音「びゅ〜っ」',
    'waves_rough': 'ゆれる波音「ざざ〜ん」',
    'footsteps': 'とことこ歩く足音',
    'boing_soft': 'ぽよん♪と弾む・すべる音',
    'drip_slow': 'とろ〜り落ちるしずく「ぽたっ」',
    'whoosh_soft': 'ふわっと広がるズーム・風きり音',
    'count_pip': '数え・積み上げの木琴ピッ',
    'opening_logo': 'みぢかなことば図鑑 サウンドロゴ',
}


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'demo':
        import wave
        SR = 44100
        rng = np.random.default_rng(7)
        buf = np.zeros(int(24 * SR))
        def put(t0, y):
            _add(buf, t0, y, SR)
        opening_logo(put, SR, rng)
        put(3.2, page_turn(0.18, SR, rng))
        put(4.0, quiz_start(0.24, SR))
        for k in range(3):
            put(5.5 + k * 0.55, quiz_tick(k, 0.20, SR))
        put(7.2, quiz_done(0.20, SR))
        put(8.5, water_ripple(2.6, 0.18, SR, rng))
        put(11.4, wind_gust(3.0, 0.22, SR, rng))
        put(11.6, waves_rough(2.8, 0.18, SR, rng))
        put(14.8, uhoh_wobble(0.20, SR))
        put(16.0, footsteps(7, 0.30, 0.22, SR, rng))
        put(18.5, char_blip('S', 0.24, SR))
        put(19.2, char_blip('B', 0.24, SR))
        put(19.9, char_blip('K', 0.24, SR))
        put(21.0, correct_fanfare(0.25, SR))
        buf /= max(1.0, np.abs(buf).max() / 0.9)
        with wave.open('sfx_demo.wav', 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((buf * 32767).astype('<i2').tobytes())
        print('ok sfx_demo.wav')
    else:
        for k, v in CATALOG.items():
            print(f'{k:18s} {v}')
