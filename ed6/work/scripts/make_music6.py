# Edition 6 "The Soul of a Nation" — the music the edition talks about, synthesized in code (house rule: score and
# SFX made in code; never the real recordings named in the script, never ElevenLabs). Every style is ORIGINAL: an
# original melody and groove in the manner of the period, so the audience hears what highlife, swing, a brass welcome,
# Ghanaian drumming, 1950s light orchestra, soul, gospel, hiplife, Azonto, Afrobeat (Fela's) and Afrobeats sound like.
# Each style is a pure function of (seconds, seed): a re-plan re-renders identical audio.
#   python3 make_music6.py <outdir> [style ...]       -> <outdir>/<style>.wav, 48 kHz stereo, 40 s each (three: 8 s)
import numpy as np, sys, os, subprocess
from scipy.signal import lfilter, butter, sosfilt

SR = 48000
def rng(s): return np.random.default_rng(s)
def midi(m): return 440.0 * 2 ** ((m - 69) / 12)
def T(n): return np.arange(n) / SR
def bp(x, lo, hi, order=2):
    sos = butter(order, [lo / (SR / 2), min(hi, SR / 2 - 100) / (SR / 2)], btype="band", output="sos"); return sosfilt(sos, x).astype(np.float32)
def lp(x, f, order=2): sos = butter(order, f / (SR / 2), output="sos"); return sosfilt(sos, x).astype(np.float32)
def hp(x, f, order=2): sos = butter(order, f / (SR / 2), btype="high", output="sos"); return sosfilt(sos, x).astype(np.float32)
def env(n, a=0.005, d=0.0, s=1.0, r=0.05):
    e = np.ones(n, np.float32) * s; a_, d_, r_ = int(a * SR), int(d * SR), int(r * SR)
    a_ = min(a_, n); e[:a_] = np.linspace(0, 1, a_) if a_ else e[:0]
    if d_: k = min(d_, n - a_); e[a_:a_ + k] = np.linspace(1, s, k)
    r_ = min(r_, n);
    if r_: e[-r_:] *= np.linspace(1, 0, r_)
    return e
def expd(n, rate): return np.exp(-T(n) * rate).astype(np.float32)
def place(buf, x, t, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= len(buf) or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    m = min(len(x), len(buf) - i)
    gl, gr = g * np.sqrt((1 - pan) / 2) * 1.414, g * np.sqrt((1 + pan) / 2) * 1.414
    buf[i:i + m, 0] += x[:m] * gl; buf[i:i + m, 1] += x[:m] * gr

# ---------------- instruments ----------------
def ks(f, dur, bright=0.7, damp=0.996, seed=0, pick=0.18):
    """Karplus–Strong string, vectorised one period at a time (fast)."""
    n = int(dur * SR); p = max(2, int(round(SR / f))); r = rng(seed)
    exc = (r.random(p) * 2 - 1).astype(np.float32)
    exc = lp(exc, 800 + 9000 * bright, 1) if bright < 0.99 else exc
    k = max(1, int(pick * p)); exc = exc - np.roll(exc, k) * 0.9        # pick-position comb
    out = np.zeros(n + p + 1, np.float32); out[:p] = exc
    i = p
    while i < n:
        j = min(i + p, n); prev = out[i - p:j - p + 1]
        out[i:j] = damp * 0.5 * (prev[:j - i] + prev[1:j - i + 1]); i = j
    return out[:n]
def guitar(f, dur, bright=0.75, seed=0, mute=False):
    x = ks(f, dur, bright, 0.9965 if not mute else 0.985, seed)
    x = x + 0.25 * ks(f * 2.002, dur, bright * 0.8, 0.993, seed + 7)
    x = hp(x, 90); return (x * env(len(x), 0.002, r=0.06) * (0.6 if mute else 1)).astype(np.float32)
def saw_bl(f, n, ph=0.0, harm=24):
    t = T(n); x = np.zeros(n, np.float32)
    for k in range(1, harm + 1):
        if f * k > 16000: break
        x += (np.sin(2 * np.pi * f * k * t + ph * k) / k).astype(np.float32)
    return x * 0.6
def vib(n, rate=5.5, depth=0.004, delay=0.15):
    t = T(n); return 1 + depth * np.sin(2 * np.pi * rate * t) * np.clip((t - delay) / 0.3, 0, 1)
def osc_saw(fv, n, ph=0.0):
    phase = np.cumsum(fv) / SR + ph; return (2 * (phase % 1.0) - 1).astype(np.float32)
def brass(f, dur, bright=0.6, seed=0, vibr=True, mute=False):
    """trumpet / horn: saw through a filter that opens on the attack (the 'blat'), breath noise, vibrato"""
    n = int(dur * SR); r = rng(seed)
    fv = f * (vib(n, 5.2 + r.random(), 0.005 if vibr else 0.0015, 0.2)) * (1 + 0.01 * np.exp(-T(n) * 30))
    x = osc_saw(fv, n, r.random()) * 0.7 + osc_saw(fv * 1.003, n, r.random()) * 0.3
    cut = (500 + (2600 + 3500 * bright) * (1 - np.exp(-T(n) * 25))) * (0.92 + 0.08 * np.exp(-T(n) * 3))
    # time-varying one-pole low-pass, in 256-sample blocks
    y = np.zeros(n, np.float32); z = 0.0
    for i in range(0, n, 256):
        a = np.exp(-2 * np.pi * cut[i] / SR); blk = x[i:i + 256]
        o, zf = lfilter([1 - a], [1, -a], blk, zi=[z * a]); y[i:i + 256] = o; z = o[-1]
    y = lp(y, 9000)
    br = bp((r.random(n) * 2 - 1).astype(np.float32), 1500, 6000) * 0.04 * np.exp(-T(n) * 8)
    out = (y + br) * env(n, 0.035, 0.12, 0.8, 0.09)
    if mute: out = bp(out, 600, 3200, 2) * 1.6          # harmon-mute colour for the slow blues
    return out.astype(np.float32)
def reed(f, dur, seed=0):
    """saxophone-ish: square/saw blend through a body band-pass"""
    n = int(dur * SR); r = rng(seed); fv = f * vib(n, 5.0, 0.006, 0.25)
    ph = np.cumsum(fv) / SR + r.random(); sq = np.sign(np.sin(2 * np.pi * ph)).astype(np.float32)
    x = lp(sq * 0.5 + (2 * (ph % 1) - 1) * 0.5, 2800) + bp((r.random(n) * 2 - 1).astype(np.float32), 1200, 4000) * 0.03
    return (x * env(n, 0.05, 0.1, 0.85, 0.1)).astype(np.float32)
def bass(f, dur, kind="upright"):
    n = int(dur * SR); t = T(n)
    if kind == "upright":
        x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
        x = x * np.exp(-t * 3.2) + 0.3 * np.sin(2 * np.pi * f * t) * np.exp(-t * 18)
        return (x * env(n, 0.006, r=0.05) * 0.8).astype(np.float32)
    if kind == "electric":
        x = osc_saw(np.full(n, f), n) * 0.5 + np.sin(2 * np.pi * f * t)
        return (lp(x, 900) * env(n, 0.004, 0.08, 0.7, 0.04)).astype(np.float32)
    if kind == "sub":   # 808-ish
        fv = f * (1 + 0.6 * np.exp(-t * 30)); x = np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(fv) / SR))
        return (x * env(n, 0.003, r=0.08) * np.exp(-t * 1.2) * 0.8).astype(np.float32)
    if kind == "tuba":
        return (lp(brass(f, dur, 0.15, vibr=False), 1200) * 1.3).astype(np.float32)
    if kind == "log":   # log drum (Afrobeats / amapiano colour): pitched thud with a glide
        fv = f * (1 + 0.25 * np.exp(-t * 18)); x = np.sin(2 * np.pi * np.cumsum(fv) / SR) + 0.2 * np.sin(6 * np.pi * np.cumsum(fv) / SR)
        return (np.tanh(1.4 * x) * np.exp(-t * 4.5) * env(n, 0.002, r=0.04) * 0.85).astype(np.float32)
def piano(f, dur, vel=0.7, seed=0):
    n = int(dur * SR); t = T(n); r = rng(seed); x = np.zeros(n, np.float32)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        if fk > 15000: break
        x += (np.sin(2 * np.pi * fk * t + r.random() * 6) * (vel ** (0.4 * k)) / k * np.exp(-t * (1.2 + 0.9 * k))).astype(np.float32)
    x += (r.random(n) * 2 - 1).astype(np.float32) * np.exp(-t * 90) * 0.05
    return (x * env(n, 0.002, r=0.12) * 0.7).astype(np.float32)
def rhodes(f, dur, seed=0):
    n = int(dur * SR); t = T(n)
    mod = np.sin(2 * np.pi * f * 1.0 * t) * 1.2 * np.exp(-t * 6)
    x = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 1.4) + 0.15 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4)
    x *= (1 + 0.08 * np.sin(2 * np.pi * 4.5 * t))
    return (x * env(n, 0.003, r=0.1) * 0.55).astype(np.float32)
def organ(notes, dur, leslie=6.5, perc=True):
    n = int(dur * SR); t = T(n); x = np.zeros(n, np.float32)
    for m in notes:
        f = midi(m)
        for k, g in [(0.5, 0.5), (1, 1.0), (2, 0.6), (3, 0.35), (4, 0.25), (6, 0.12), (8, 0.1)]:
            x += (np.sin(2 * np.pi * f * k * t) * g).astype(np.float32)
        if perc: x += (np.sin(2 * np.pi * f * 3 * t) * np.exp(-t * 9) * 0.6).astype(np.float32)
    x *= (1 + 0.12 * np.sin(2 * np.pi * leslie * t)).astype(np.float32)
    return (x / max(1, len(notes)) * env(n, 0.008, r=0.08) * 0.45).astype(np.float32)
def pad(notes, dur, kind="strings", seed=0):
    n = int(dur * SR); r = rng(seed); x = np.zeros(n, np.float32)
    for m in notes:
        for d in (-0.006, -0.002, 0.003, 0.007):
            x += osc_saw(np.full(n, midi(m) * (1 + d)) * vib(n, 5 + r.random(), 0.002, 0.3), n, r.random())
    if kind == "strings": x = bp(x, 150, 3200)
    elif kind == "choir":   # 'ooh': two formants
        x = bp(x, 250, 450) * 1.4 + bp(x, 700, 1000) * 0.6
    elif kind == "supersaw": x = lp(x, 6000)
    return (x / max(1, len(notes)) * env(n, 0.5 if kind != "supersaw" else 0.01, r=0.5) * 0.3).astype(np.float32)
def pluck_synth(f, dur):
    n = int(dur * SR); t = T(n)
    x = osc_saw(np.full(n, f), n) * 0.5 + osc_saw(np.full(n, f * 1.005), n, 0.3) * 0.5
    return (lp(x, 3500) * np.exp(-t * 9) * env(n, 0.002, r=0.03) * 0.8).astype(np.float32)
def bell_glock(f, dur):
    n = int(dur * SR); t = T(n)
    x = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + 0.2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12)
    return (x * np.exp(-t * 2.5) * env(n, 0.001, r=0.05) * 0.5).astype(np.float32)

# drums
NZ = rng(99).random(SR * 2).astype(np.float32) * 2 - 1
def kick(g=1.0, f0=55, punch=1.0):
    n = int(0.35 * SR); t = T(n); fv = f0 * (1 + 2.2 * punch * np.exp(-t * 38))
    x = np.sin(2 * np.pi * np.cumsum(fv) / SR) * np.exp(-t * 9) + NZ[:n] * np.exp(-t * 200) * 0.2
    return (x * g).astype(np.float32)
def snare(g=1.0, tone=190, snappy=1.0, brush=False):
    n = int(0.3 * SR); t = T(n)
    if brush: return (bp(NZ[:n], 1500, 7000) * env(n, 0.03, r=0.15) * np.exp(-t * 10) * g * 0.6).astype(np.float32)
    x = np.sin(2 * np.pi * tone * t) * np.exp(-t * 30) * 0.6 + hp(NZ[:n], 1800) * np.exp(-t * 22) * snappy
    return (x * g * 0.8).astype(np.float32)
def hat(g=1.0, open_=False):
    n = int((0.4 if open_ else 0.06) * SR); t = T(n)
    return (hp(NZ[1000:1000 + n], 7000) * np.exp(-t * (8 if open_ else 70)) * g * 0.5).astype(np.float32)
def ride(g=1.0):
    n = int(0.9 * SR); t = T(n)
    x = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate([3010, 4170, 5230, 6890])) * 0.12 + hp(NZ[:n], 6000) * 0.3
    return (x * np.exp(-t * 4.5) * g * 0.5).astype(np.float32)
def clap(g=1.0):
    n = int(0.25 * SR); t = T(n); e = np.zeros(n, np.float32)
    for k, d in enumerate([0, 0.011, 0.022, 0.031]): i = int(d * SR); e[i:] += np.exp(-T(n - i) * (120 if k < 3 else 22))
    return (bp(NZ[3000:3000 + n], 900, 5000) * e * g * 0.6).astype(np.float32)
def shaker(g=1.0, n_=0.07):
    n = int(n_ * SR); return (bp(NZ[5000:5000 + n], 4000, 11000) * env(n, 0.015, r=0.04) * g * 0.45).astype(np.float32)
def clave(g=1.0, f=2500):
    n = int(0.08 * SR); t = T(n); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 60) * g * 0.6).astype(np.float32)
def rim(g=1.0): return (clave(g, 1700) * 0.7 + hp(NZ[:int(0.08 * SR)], 3000) * np.exp(-T(int(0.08 * SR)) * 120) * 0.3 * g).astype(np.float32)
def gankogui(low=False, g=1.0):
    """Ewe/Ga iron double bell: inharmonic metal partials"""
    n = int(0.5 * SR); t = T(n); f = 720 if low else 1050
    x = sum(np.sin(2 * np.pi * f * k * t) * a for k, a in [(1, 1), (2.32, 0.5), (3.98, 0.3), (5.6, 0.15)])
    return (x * np.exp(-t * 9) * g * 0.35).astype(np.float32)
def conga(f=200, slap=False, g=1.0):
    n = int(0.35 * SR); t = T(n); fv = f * (1 + 0.25 * np.exp(-t * 40))
    x = np.sin(2 * np.pi * np.cumsum(fv) / SR) * np.exp(-t * (14 if not slap else 30))
    if slap: x += hp(NZ[:n], 2000) * np.exp(-t * 60) * 0.8
    return (x * g * 0.7).astype(np.float32)
def cowbell(g=1.0):
    n = int(0.25 * SR); t = T(n); x = (np.sign(np.sin(2 * np.pi * 562 * t)) + np.sign(np.sin(2 * np.pi * 845 * t))) * 0.5
    return (bp(x.astype(np.float32), 500, 3000) * np.exp(-t * 18) * g * 0.35).astype(np.float32)

# ---------------- groove helpers ----------------
class Song:
    def __init__(s, secs, bpm, seed=1, swing=0.0):
        s.n = int(secs * SR); s.buf = np.zeros((s.n, 2), np.float32); s.bpm = bpm; s.b = 60 / bpm; s.r = rng(seed); s.swing = swing; s.secs = secs
    def at(s, bar, beat, sub=0.0):          # time of bar/beat (+ 16th subdivisions, swung)
        x = beat + sub
        frac = x % 0.5
        if s.swing and abs(frac - 0.25) < 1e-6: x += s.swing * 0.25
        return (bar * 4 + x) * s.b
    def hum(s, t, j=0.006): return t + (s.r.random() - 0.5) * j
    def bars(s): return int(np.ceil(s.secs / (4 * s.b))) + 1
    def add(s, x, t, g=1.0, pan=0.0): place(s.buf, x, s.hum(t), g, pan)
def master(buf, wet=0.22, lo=40, hi=16000, peak=0.85, rt=1.0):
    L, R = buf[:, 0].copy(), buf[:, 1].copy()
    def verb(x, seed):
        out = x.copy(); r = rng(seed)
        for d, g in [(0.029, .5), (0.043, .45), (0.067, .4), (0.101, .35), (0.149, .3), (0.211, .25), (0.293, .2)]:
            k = int(d * SR * rt * (0.9 + 0.2 * r.random())); y = np.zeros_like(x); y[k:] = x[:-k] * g; out += lp(y, 4200, 1) * wet
        return out
    L, R = verb(L, 3), verb(R, 7)
    st = np.stack([L, R], 1); st = hp(st.T, lo).T if lo else st
    st = np.stack([bp(st[:, 0], lo, hi), bp(st[:, 1], lo, hi)], 1) if hi < 16000 else st
    st = np.tanh(st / max(1e-6, np.abs(st).max()) * 1.4) ; return (st / np.abs(st).max() * peak).astype(np.float32)
def chord_notes(root, kind="maj"):
    iv = {"maj": [0, 4, 7], "min": [0, 3, 7], "7": [0, 4, 7, 10], "m7": [0, 3, 7, 10], "maj7": [0, 4, 7, 11], "6": [0, 4, 7, 9], "sus": [0, 5, 7], "add9": [0, 4, 7, 14]}[kind]
    return [root + i for i in iv]

# ---------------- styles ----------------
def highlife(secs, seed=1, lofi=True):
    """1950s dance-band highlife (Tempos-style): bell timeline, congas, maracas, interlocking guitar, brass riff in
    thirds, walking-root bass. C major, I–IV–I–V, 118 bpm. Original melody."""
    s = Song(secs, 118, seed); prog = [(48, "maj"), (53, "maj"), (48, "maj"), (55, "7")]
    BELL = [0, 0.75, 1.5, 2.0, 2.5, 3.0, 3.5]              # highlife bell (3-3-2 over the bar)
    riff = [(0, 76, 0.5), (0.5, 79, 0.5), (1.5, 76, 0.5), (2, 74, 0.5), (2.5, 72, 1.0),   # call (bar 1) …
            (4, 77, 0.5), (4.5, 81, 0.5), (5.5, 77, 0.5), (6, 76, 0.5), (6.5, 74, 1.0),
            (8, 76, 0.5), (8.5, 79, 0.5), (9.5, 81, 0.5), (10, 79, 0.5), (10.5, 76, 0.75), (11.5, 74, 0.25),
            (12, 74, 0.5), (12.5, 71, 0.5), (13.5, 74, 0.5), (14, 72, 1.5)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root + 12, kind)
        for b in BELL: s.add(clave(0.5), s.at(bar, b), pan=0.5)
        for b in [0, 1, 2, 3]: s.add(shaker(0.8), s.at(bar, b)); s.add(shaker(0.5), s.at(bar, b, 0.5))
        for b, f, sl in [(0.5, 210, False), (1.5, 165, False), (2.5, 210, True), (3.0, 165, False), (3.5, 210, False)]: s.add(conga(f, sl, 0.7), s.at(bar, b), pan=-0.4)
        s.add(kick(0.5), s.at(bar, 0)); s.add(kick(0.4), s.at(bar, 2.5)); s.add(snare(0.25, brush=True), s.at(bar, 1)); s.add(snare(0.25, brush=True), s.at(bar, 3))
        # bass: root, fifth, approach
        for b, iv in [(0, 0), (1.5, 7), (2, 12), (3, 7), (3.5, 5 if kind == "7" else 4)]: s.add(bass(midi(root - 12 + iv), 0.45 * s.b * 2), s.at(bar, b), 0.9)
        # guitar: broken-chord ostinato, 8ths (the highlife 'palm-wine' figure)
        fig = [ch[0], ch[2], ch[1] + 12, ch[2], ch[0] + 12, ch[2], ch[1] + 12, ch[2]]
        for k, m in enumerate(fig): s.add(guitar(midi(m), 0.9, 0.8, seed=bar * 8 + k), s.at(bar, k * 0.5), 0.33, pan=-0.35)
        # second guitar: off-beat chord chops
        for b in [0.5, 1.5, 2.5, 3.5]:
            for m in ch: s.add(guitar(midi(m + 12), 0.25, 0.9, seed=m + bar, mute=True), s.at(bar, b), 0.12, pan=0.4)
    # brass section: riff in thirds (trumpet + sax a third below), every 4 bars, from bar 0
    for rep in range(0, s.bars(), 4):
        for (b, m, d) in riff:
            t = s.at(rep, b); s.add(brass(midi(m), d * s.b * 0.95, 0.55, seed=int(b * 10)), t, 0.22, pan=0.15)
            s.add(reed(midi(m - 4), d * s.b * 0.95, seed=int(b * 7)), t, 0.12, pan=-0.15)
    out = master(s.buf, 0.25)
    return shellac(out, crackle=0.0, band=(90, 9000)) if lofi else out
def swing(secs, seed=2):
    """Lagos ballroom swing (1950s): ride cymbal swing, walking bass, piano comping, a sax section; Bb, ii–V–I, 138 bpm"""
    s = Song(secs, 138, seed, swing=0.33); prog = [(48, "m7"), (53, "7"), (46, "maj7"), (46, "6")]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root + 12, kind)
        for b in [0, 1, 1.66, 2, 3, 3.66]: s.add(ride(0.55 if b % 1 == 0 else 0.35), (bar * 4 + b) * s.b, pan=0.4)   # ding, ding-a-ding (swung)
        for b in [1, 3]: s.add(hat(0.4), s.at(bar, b), pan=0.3); s.add(snare(0.2, brush=True), s.at(bar, b))
        walk = [root - 12, root - 12 + 4, root - 12 + 7, root - 12 + (9 if kind != "m7" else 10)]
        for b, m in enumerate(walk): s.add(bass(midi(m), s.b * 1.1), s.at(bar, b), 0.9)
        for b in [1, 2.66]:
            for m in ch: s.add(piano(midi(m), 0.6, 0.5, seed=m), (bar * 4 + b) * s.b, 0.12, pan=-0.2)
        for m in ch: s.add(reed(midi(m), 4 * s.b * 0.95, seed=m + bar), s.at(bar, 0), 0.06, pan=0.1)
    return shellac(master(s.buf, 0.3), crackle=0.0, band=(100, 8000))
def brass_band(secs, seed=3):
    """the brass welcome on the tarmac (1956): street-band march, snare and bass drum, tuba, trumpet lead with a
    trombone answer; F major, 112 bpm, original tune"""
    s = Song(secs, 112, seed, swing=0.18); prog = [(53, "maj"), (53, "maj"), (48, "7"), (53, "maj"), (58, "maj"), (53, "maj"), (48, "7"), (53, "maj")]
    mel = [(0, 72, 1), (1, 74, 0.5), (1.5, 76, 0.5), (2, 77, 1), (3, 76, 1), (4, 74, 1), (5, 72, 0.5), (5.5, 70, 0.5), (6, 72, 2),
           (8, 69, 1), (9, 70, 0.5), (9.5, 72, 0.5), (10, 74, 1), (11, 72, 1), (12, 70, 1), (13, 69, 1), (14, 72, 2),
           (16, 77, 1), (17, 76, 0.5), (17.5, 74, 0.5), (18, 72, 1.5), (19.5, 69, 0.5), (20, 70, 1), (21, 72, 1), (22, 74, 2),
           (24, 72, 1), (25, 70, 0.5), (25.5, 69, 0.5), (26, 67, 1), (27, 72, 1), (28, 65, 3)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 8]
        s.add(kick(0.6, 60), s.at(bar, 0)); s.add(kick(0.5, 60), s.at(bar, 2))
        for b in [1, 3]: s.add(snare(0.5), s.at(bar, b))
        for b in [0.5, 1.5, 2.5, 3.5, 3.75]: s.add(snare(0.18), s.at(bar, int(b), b % 1), pan=0.2)
        s.add(cowbell(0.3), s.at(bar, 0), pan=-0.5)
        for b, iv in [(0, 0), (1, 7), (2, 0), (3, 7)]: s.add(bass(midi(root - 24 + iv), s.b * 0.9, "tuba"), s.at(bar, b), 0.55)
        for b in [1, 3]:   # horn chord pushes on the off-beat
            for m in chord_notes(root + 7, kind)[:3]: s.add(brass(midi(m), s.b * 0.45, 0.35, seed=m, vibr=False), s.at(bar, b), 0.07, pan=-0.3)
    for rep in range(0, s.bars(), 8):
        for b, m, d in mel:
            s.add(brass(midi(m), d * s.b * 0.9, 0.85, seed=int(b * 3)), s.at(rep, b), 0.3, pan=0.15)
            if d >= 1: s.add(brass(midi(m - 12 - 3), d * s.b * 0.8, 0.4, seed=int(b * 5)), s.at(rep, b + 0.5), 0.12, pan=-0.25)   # trombone answer
    return shellac(master(s.buf, 0.3), crackle=0.0, band=(80, 10000))
def drums(secs, seed=4):
    """a Ghanaian dancing ground (Achimota): gankogui bell timeline in 12/8, axatse rattle, supporting drums
    interlocking, a master drum calling and varying"""
    s = Song(secs, 126, seed); P = s.b / 3     # 12/8: one beat = 3 pulses
    BELL = [0, 2, 4, 5, 7, 9, 11]              # the standard bell pattern (12 pulses)
    nbar = int(secs / (12 * P)) + 1
    for bar in range(nbar):
        t0 = bar * 12 * P
        for k in BELL: s.add(gankogui(k in (0, 7), 0.8), t0 + k * P, pan=0.4)
        for k in range(12): s.add(shaker(0.7 if k % 3 == 0 else 0.4, 0.05), t0 + k * P, pan=-0.4)
        for k in [2, 5, 8, 11]: s.add(conga(260, False, 0.55), s.hum(t0 + k * P), pan=0.25)       # kidi
        for k in [3, 4, 9, 10]: s.add(conga(330, k % 2 == 0, 0.45), s.hum(t0 + k * P), pan=-0.2)  # kaganu
        r = s.r.random()
        pat = [0, 3, 6, 7, 9] if r < 0.4 else ([0, 1, 2, 6, 8, 10] if r < 0.75 else [0, 4, 6, 8, 9, 10, 11])
        for k in pat: s.add(conga(130 if k % 4 else 105, s.r.random() < 0.3, 0.9), s.hum(t0 + k * P, 0.01), pan=0.0)   # master drum
        s.add(kick(0.35, 50, 0.4), t0)
    return master(s.buf, 0.35, rt=1.3)
def blues(secs, seed=5):
    """a slow blues ballad (Opera Cinema, 1956): muted trumpet singing an original melody, soft piano, brushed
    snare, upright bass; Eb, 66 bpm"""
    s = Song(secs, 66, seed, swing=0.3); prog = [(51, "maj7"), (56, "7"), (51, "maj7"), (58, "7")]
    mel = [(0.5, 70, 1.0), (1.5, 72, 0.5), (2, 75, 1.5), (4, 73, 1.0), (5, 72, 0.5), (5.5, 70, 2.0),
           (8.5, 67, 0.5), (9, 70, 1.0), (10, 72, 0.5), (10.5, 70, 1.0), (12, 67, 0.75), (12.75, 65, 0.25), (13, 63, 2.5)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root, kind)
        for b in [0, 1, 2, 3]: s.add(snare(0.35, brush=True), s.at(bar, b), pan=0.3)
        for b, iv in [(0, 0), (1, 4), (2, 7), (3, 9)]: s.add(bass(midi(root - 12 + iv), s.b * 1.05), s.at(bar, b), 0.8)
        for m in ch: s.add(piano(midi(m), 3.0, 0.45, seed=m + bar), s.at(bar, 0) + 0.02 * (m % 3), 0.12, pan=-0.25)
        for m in ch[1:]: s.add(piano(midi(m + 12), 1.0, 0.35, seed=m), s.at(bar, 2.66), 0.06, pan=-0.25)
    for rep in range(0, s.bars(), 4):
        for b, m, d in mel: s.add(brass(midi(m), d * s.b * 1.05, 0.5, seed=int(b * 9), mute=True), s.at(rep, b), 0.35, pan=0.1)
    return shellac(master(s.buf, 0.4, rt=1.4), crackle=0.0, band=(90, 9000))
def chanson(secs, seed=6):
    """1956 light orchestra / chanson as on early European television: a lilting waltz, strings, harp arpeggios, a
    celesta melody; heard through a 1950s TV set (band-limited, a little hum). G major, 3/4, 92 bpm. Original tune."""
    s = Song(secs, 92, seed); bar_len = 3 * s.b; prog = [(55, "maj"), (60, "maj"), (62, "7"), (55, "maj"), (52, "min"), (57, "min"), (62, "7"), (55, "maj")]
    mel = [(0, 79, 2), (2, 78, 1), (3, 76, 3), (6, 74, 2), (8, 72, 1), (9, 71, 3), (12, 72, 2), (14, 74, 1), (15, 76, 2), (17, 74, 1), (18, 72, 3), (21, 71, 3)]
    nbar = int(secs / bar_len) + 1
    for bar in range(nbar):
        t0 = bar * bar_len; root, kind = prog[bar % 8]; ch = chord_notes(root, kind)
        s.add(bass(midi(root - 12), s.b * 1.2), t0, 0.7)
        for b in (1, 2):
            for m in ch: s.add(pluck_synth(midi(m + 12), 0.5) * 0.4, t0 + b * s.b, 0.12, pan=0.2)
        for k, m in enumerate([ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1]]): s.add(guitar(midi(m + 12), 1.2, 0.95, seed=k + bar), t0 + k * s.b / 2, 0.09, pan=-0.4)   # harp
        s.add(pad(ch, bar_len + 0.6, "strings", seed=bar), t0, 0.5)
    for rep in range(0, nbar, 8):
        for b, m, d in mel: s.add(bell_glock(midi(m), d * s.b + 0.6), rep * bar_len + b * s.b, 0.35, pan=0.1)
    out = master(s.buf, 0.35, rt=1.5)
    hum = np.sin(2 * np.pi * 50 * T(len(out))).astype(np.float32) * 0.01
    out = out + hum[:, None]
    return shellac(out, crackle=0.0, band=(220, 5200), hiss=0.008)
def soul(secs, seed=7):
    """1971 soul revue (Soul to Soul, Black Star Square): tight backbeat, 16th hats, a syncopated bass, chicken-scratch
    guitar, horn stabs, Hammond organ; E minor-ish vamp E9 / A9, 104 bpm. Original riff."""
    s = Song(secs, 104, seed, swing=0.06)
    for bar in range(s.bars()):
        root = 52 if (bar // 2) % 2 == 0 else 57
        for k in range(16): s.add(hat(0.35 if k % 2 else 0.5, open_=(k == 14)), s.at(bar, k // 4, (k % 4) / 4), pan=0.35)
        for b in [0, 1.75, 2.5]: s.add(kick(0.9), s.at(bar, int(b), b % 1))
        for b in [1, 3]: s.add(snare(0.8, 200), s.at(bar, b))
        s.add(snare(0.15), s.at(bar, 2, 0.75)); s.add(clap(0.25), s.at(bar, 3))
        bl = [(0, 0, 0.5), (0.75, 0, 0.25), (1.5, 12, 0.25), (1.75, 10, 0.25), (2, 7, 0.5), (2.75, 10, 0.25), (3.5, 12, 0.25), (3.75, 7, 0.25)]
        for b, iv, d in bl: s.add(bass(midi(root - 12 + iv), d * s.b * 1.4, "electric"), s.at(bar, int(b), b % 1), 0.8)
        for k in [1, 3, 5, 6, 9, 11, 13, 14]:
            for m in chord_notes(root + 12, "7")[1:]: s.add(guitar(midi(m), 0.12, 0.95, seed=k, mute=True), s.at(bar, k // 4, (k % 4) / 4), 0.07, pan=-0.45)
        s.add(organ([root + 12, root + 16, root + 19, root + 22], 4 * s.b, perc=False), s.at(bar, 0), 0.18, pan=0.2)
        if bar % 2 == 1:
            for b, d in [(2.5, 0.25), (3, 0.5)]:
                for m in [root + 19, root + 22, root + 26]: s.add(brass(midi(m), d * s.b * 1.2, 0.85, seed=m, vibr=False), s.at(bar, int(b), b % 1), 0.09, pan=0.1)
    return master(s.buf, 0.2, lo=35)
def gospel(secs, seed=8):
    """gospel at dawn (the Voices of East Harlem closed the night): Hammond organ, choir 'ooh', piano, slow 12/8, claps;
    Ab major, 64 bpm"""
    s = Song(secs, 64, seed); prog = [(56, "maj"), (61, "maj"), (56, "maj"), (63, "7")]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root, kind)
        s.add(organ([n_ for n_ in ch] + [root - 12], 4 * s.b + 0.3, leslie=5.5), s.at(bar, 0), 0.4)
        s.add(pad([n_ + 12 for n_ in ch], 4 * s.b + 0.8, "choir", seed=bar), s.at(bar, 0), 0.9)
        for k in range(12):
            if k % 3 == 0: s.add(piano(midi(ch[(k // 3) % len(ch)] + 12), 1.2, 0.5, seed=k), bar * 4 * s.b + k * s.b / 3, 0.09, pan=-0.2)
        for b in [1, 3]: s.add(clap(0.35), s.at(bar, b), pan=0.3)
        s.add(bass(midi(root - 12), 4 * s.b), s.at(bar, 0), 0.6)
    return master(s.buf, 0.45, rt=1.6)
def hiplife(secs, seed=9):
    """1990s hiplife: a boom-bap beat with a looped highlife guitar figure, deep bass; 92 bpm, A minor"""
    s = Song(secs, 92, seed, swing=0.22); prog = [(57, "min"), (53, "maj"), (48, "maj"), (55, "maj")]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root, kind)
        for b in [0, 1.75, 2.25]: s.add(kick(1.0, 52), s.at(bar, int(b), b % 1))
        for b in [1, 3]: s.add(snare(0.9, 180), s.at(bar, b)); s.add(clap(0.3), s.at(bar, b))
        for k in range(8): s.add(hat(0.4 if k % 2 else 0.55), s.at(bar, k // 2, (k % 2) / 2), pan=0.3)
        fig = [ch[0] + 12, ch[2], ch[1] + 12, ch[2], ch[0] + 12, ch[1], ch[2], ch[1] + 12]
        for k, m in enumerate(fig): s.add(guitar(midi(m), 0.7, 0.85, seed=k), s.at(bar, k // 2, (k % 2) / 2), 0.3, pan=-0.3)
        s.add(bass(midi(root - 24), 2 * s.b, "sub"), s.at(bar, 0), 0.8); s.add(bass(midi(root - 24), s.b, "sub"), s.at(bar, 2, 0.25), 0.6)
    out = master(s.buf, 0.18)
    return out
def azonto(secs, seed=10):
    """2011 Azonto: bouncy electro-afro beat, claps on 2 and 4, synth stabs, shaker, a playful synth hook; 124 bpm"""
    s = Song(secs, 124, seed); prog = [(57, "min"), (55, "maj"), (53, "maj"), (55, "maj")]
    hook = [(0, 81), (0.5, 79), (0.75, 81), (1.5, 76), (2, 79), (2.75, 76), (3.25, 74)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root, kind)
        for b in [0, 0.75, 1.5, 2, 2.75, 3.5]: s.add(kick(0.95, 50), s.at(bar, int(b), b % 1))
        for b in [1, 3]: s.add(clap(0.8), s.at(bar, b))
        for k in range(16): s.add(shaker(0.6 if k % 2 else 0.35), s.at(bar, k // 4, (k % 4) / 4), pan=0.3)
        for b in [0.5, 1.25, 2.5, 3.25]:
            for m in ch: s.add(pluck_synth(midi(m + 12), 0.2), s.at(bar, int(b), b % 1), 0.09, pan=-0.2)
        s.add(bass(midi(root - 24), s.b * 1.5, "sub"), s.at(bar, 0), 0.8); s.add(bass(midi(root - 24), s.b, "sub"), s.at(bar, 2, 0.75), 0.6)
        if bar % 2 == 0:
            for b, m in hook: s.add(pluck_synth(midi(m), 0.25), s.at(bar, int(b), b % 1), 0.2, pan=0.15)
    return master(s.buf, 0.15)
def afrobeats(secs, seed=11):
    """Afrobeats (2010s on): tresillo rims, swung 16th shaker, syncopated kick, log-drum bass, warm keys, a plucked
    synth lead; A minor, Am–F–C–G, 104 bpm"""
    s = Song(secs, 104, seed, swing=0.12); prog = [(57, "m7"), (53, "maj7"), (48, "add9"), (55, "maj")]
    lead = [(0.5, 76), (1, 74), (1.5, 72), (2.25, 74), (2.75, 76), (3.5, 79)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root, kind)
        for b in [0, 1.5, 2.5]: s.add(kick(0.85, 52), s.at(bar, int(b), b % 1))
        for b in [0, 0.75, 1.5, 2.5, 3.25]: s.add(rim(0.55), s.at(bar, int(b), b % 1), pan=-0.3)   # tresillo-ish 3-3-2 + push
        s.add(clap(0.45), s.at(bar, 1)); s.add(clap(0.45), s.at(bar, 3))
        for k in range(16): s.add(shaker(0.55 if k % 2 else 0.3), s.at(bar, k // 4, (k % 4) / 4), pan=0.35)
        for b, iv in [(0, 0), (0.75, 0), (1.5, 7), (2.5, 3), (3.25, 5)]: s.add(bass(midi(root - 24 + iv), s.b * 0.7, "log"), s.at(bar, int(b), b % 1), 0.75)
        for b in [0, 2.5]:
            for m in ch: s.add(rhodes(midi(m), 1.4, seed=m), s.at(bar, int(b), b % 1), 0.13, pan=-0.15)
        if bar % 2 == 1:
            for b, m in lead: s.add(pluck_synth(midi(m), 0.3), s.at(bar, int(b), b % 1), 0.17, pan=0.2)
    return master(s.buf, 0.2, lo=30)
def afrobeat(secs, seed=12):
    """Afrobeat (Fela, late 1960s–70s): open-and-closed hi-hat drive with a syncopated kick and ghost notes, a tenor
    guitar picking a tight ostinato, a rhythm guitar scratching, an ostinato bass, a unison horn riff, organ stabs;
    D minor (dorian) vamp, 112 bpm. Original riff."""
    s = Song(secs, 112, seed, swing=0.08)
    horn = [(0, 62, 0.5), (0.5, 65, 0.25), (0.75, 67, 0.75), (2, 69, 0.5), (2.5, 67, 0.25), (2.75, 65, 0.5), (3.5, 62, 0.5),
            (4, 60, 0.5), (4.5, 62, 0.5), (5.5, 65, 0.5), (6, 67, 0.25), (6.25, 65, 0.25), (6.5, 62, 1.0)]
    gtr = [74, 77, 74, 72, 74, 77, 79, 77, 74, 77, 74, 72, 69, 72, 74, 72]
    for bar in range(s.bars()):
        root = 50 if bar % 4 < 3 else 55
        for k in range(16):
            op = k in (2, 10); s.add(hat(0.5 if k % 2 == 0 else 0.3, open_=op), s.at(bar, k // 4, (k % 4) / 4), pan=0.3)
        for b in [0, 0.75, 1.5, 2.25, 3.5]: s.add(kick(0.75, 55), s.at(bar, int(b), b % 1))
        for b in [1, 3]: s.add(snare(0.55, 210), s.at(bar, b))
        for b in [0.5, 1.75, 2.75, 3.25]: s.add(snare(0.12), s.at(bar, int(b), b % 1))
        for k, m in enumerate(gtr): s.add(guitar(midi(m + (0 if root == 50 else 5)), 0.2, 0.9, seed=k, mute=True), s.at(bar, k // 4, (k % 4) / 4), 0.22, pan=-0.45)
        for k in [2, 6, 10, 14]:
            for m in [root + 12, root + 15, root + 19]: s.add(guitar(midi(m + 12), 0.1, 0.95, seed=k + m, mute=True), s.at(bar, k // 4, (k % 4) / 4), 0.06, pan=0.45)
        for b, iv in [(0, 0), (0.75, 0), (1.5, 10), (2, 12), (2.75, 10), (3.25, 7), (3.5, 5)]: s.add(bass(midi(root - 12 + iv), s.b * 0.5, "electric"), s.at(bar, int(b), b % 1), 0.85)
        s.add(organ([root + 12, root + 15, root + 19, root + 22], s.b * 0.4), s.at(bar, 1, 0.5), 0.12, pan=0.2)
        s.add(organ([root + 12, root + 15, root + 19, root + 22], s.b * 0.4), s.at(bar, 3, 0.5), 0.12, pan=0.2)
    for rep in range(1, s.bars(), 2):
        for b, m, d in horn:
            s.add(brass(midi(m), d * s.b * 1.0, 0.8, seed=m), s.at(rep, b), 0.17, pan=0.1)
            s.add(reed(midi(m - 12), d * s.b * 1.0, seed=m), s.at(rep, b), 0.14, pan=-0.1)    # baritone sax doubling
    return master(s.buf, 0.15, lo=35)
def kpop(secs, seed=13):
    """a burst of K-pop: four-on-the-floor, supersaw stabs, a bright hook, claps, side-chain pump; 126 bpm, E minor"""
    s = Song(secs, 126, seed); prog = [(52, "min"), (60, "maj"), (55, "maj"), (62, "maj")]
    hook = [(0, 83), (0.5, 83), (0.75, 81), (1, 79), (1.5, 81), (2, 83), (2.5, 86), (3, 83)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root + 12, kind)
        for b in range(4): s.add(kick(1.0, 50), s.at(bar, b)); s.add(hat(0.5, open_=True), s.at(bar, b, 0.5), pan=0.3)
        for b in [1, 3]: s.add(clap(0.8), s.at(bar, b)); s.add(snare(0.4), s.at(bar, b))
        for b in [0, 0.75, 1.5, 2.5, 3.25]: s.add(pad(ch, s.b * 0.45, "supersaw", seed=bar), s.at(bar, int(b), b % 1), 0.5, pan=-0.1)
        s.add(bass(midi(root - 12), s.b * 3.6, "sub"), s.at(bar, 0), 0.7)
        for b, m in hook: s.add(pluck_synth(midi(m), 0.3), s.at(bar, int(b), b % 1), 0.25, pan=0.15)
    st = s.buf; pump = np.ones(s.n, np.float32)      # side-chain on every beat
    for k in range(int(s.secs / s.b) + 1):
        i = int(k * s.b * SR); m = min(int(0.22 * SR), s.n - i)
        if m > 0: pump[i:i + m] = 0.45 + 0.55 * np.linspace(0, 1, m) ** 0.7
    st *= pump[:, None]
    return master(st, 0.15, lo=30)
def trumpet_line(secs, seed=14):
    """the 1% item's 'one trumpet line': a solo highlife trumpet melody over a quiet guitar figure (C major, 118 bpm)"""
    s = Song(secs, 118, seed); prog = [(48, "maj"), (53, "maj"), (48, "maj"), (55, "7")]
    mel = [(0, 79, 1.5), (1.5, 76, 0.5), (2, 79, 0.5), (2.5, 81, 1.5), (4, 79, 0.5), (4.5, 77, 0.5), (5, 76, 1), (6, 74, 2),
           (8, 76, 0.5), (8.5, 77, 0.5), (9, 79, 1), (10, 84, 1.5), (11.5, 83, 0.5), (12, 81, 1), (13, 79, 0.5), (13.5, 76, 0.5), (14, 72, 2)]
    for bar in range(s.bars()):
        root, kind = prog[bar % 4]; ch = chord_notes(root + 12, kind)
        fig = [ch[0], ch[2], ch[1] + 12, ch[2], ch[0] + 12, ch[2], ch[1] + 12, ch[2]]
        for k, m in enumerate(fig): s.add(guitar(midi(m), 0.9, 0.75, seed=k), s.at(bar, k * 0.5), 0.18, pan=-0.3)
        for b in [0, 0.75, 1.5, 2, 2.5, 3, 3.5]: s.add(clave(0.25), s.at(bar, b), pan=0.4)
        s.add(bass(midi(root - 12), s.b * 1.8), s.at(bar, 0), 0.6); s.add(bass(midi(root - 5), s.b * 1.8), s.at(bar, 2), 0.5)
    for rep in range(0, s.bars(), 4):
        for b, m, d in mel: s.add(brass(midi(m), d * s.b, 0.75, seed=int(b * 11)), s.at(rep, b), 0.42, pan=0.05)
    return shellac(master(s.buf, 0.3), crackle=0.0, band=(90, 10000))

# ---------------- period colour ----------------
def shellac(st, crackle=0.004, band=(300, 4200), hiss=0.004, seed=21, mono=True):
    """old-record / old-radio colour: band-limited, mono-ish, hiss, surface crackle"""
    r = rng(seed); n = len(st); x = st.mean(1) if mono else st
    x = bp(x, *band, 2) if mono else np.stack([bp(x[:, 0], *band), bp(x[:, 1], *band)], 1)
    noise = bp((r.random(n) * 2 - 1).astype(np.float32), 800, 8000) * hiss
    cr = np.zeros(n, np.float32)
    if crackle:
        idx = r.integers(0, n, int(n / SR * 140)); cr[idx] = (r.random(len(idx)) * 2 - 1) * 3
        cr = hp(cr, 1500) * crackle * 40
    if mono: x = x + noise + cr; out = np.stack([x, x], 1)
    else: out = x + (noise + cr)[:, None]
    return (out / max(1e-6, np.abs(out).max()) * 0.85).astype(np.float32)
def cassette(st, seed=22):
    """tape: wow and flutter (pitch wobble via a modulated delay), hiss, a gentle top roll-off"""
    n = len(st); t = T(n); d = (0.0025 + 0.0012 * np.sin(2 * np.pi * 0.7 * t) + 0.0003 * np.sin(2 * np.pi * 9 * t)) * SR
    idx = np.clip(np.arange(n) - d, 0, n - 1); i0 = idx.astype(int); fr = (idx - i0)[:, None]
    i1 = np.minimum(i0 + 1, n - 1); y = st[i0] * (1 - fr) + st[i1] * fr
    y = np.stack([bp(y[:, 0], 60, 10000), bp(y[:, 1], 60, 10000)], 1)
    y += (bp((rng(seed).random(n) * 2 - 1).astype(np.float32), 2000, 12000) * 0.01)[:, None]
    return (y / np.abs(y).max() * 0.85).astype(np.float32)
def phone(st):
    """a phone's small speaker: 550 Hz–6 kHz, a little saturation, mono"""
    x = bp(st.mean(1), 550, 6000, 3); x = np.tanh(x * 2.2)
    return (np.stack([x, x], 1) / np.abs(x).max() * 0.85).astype(np.float32)
def three(secs=8.0):
    """Amo's listening test (Team Aside): the shellac Tempos record, a hiplife cassette, an Afrobeats track on a phone —
    one after the other (1.6 s each), then all three together; it stops dead at the end"""
    n = int(secs * SR); out = np.zeros((n, 2), np.float32)
    a = shellac(highlife(6, 31, lofi=False), crackle=0.006, band=(350, 3800), hiss=0.006)
    b = cassette(hiplife(6, 32)); c = phone(afrobeats(6, 33))
    seg = 1.6
    for k, x in enumerate([a, b, c]):
        i = int(k * seg * SR); m = int(seg * SR); fade = int(0.04 * SR)
        y = x[int(0.3 * SR):int(0.3 * SR) + m].copy(); y[:fade] *= np.linspace(0, 1, fade)[:, None]; y[-fade:] *= np.linspace(1, 0, fade)[:, None]
        out[i:i + m] += y
    i = int(3 * seg * SR); m = n - i - int(1.2 * SR)     # together, then a dead stop with 1.2 s of air
    for x in (a, b, c):
        y = x[int(2.0 * SR):int(2.0 * SR) + m].copy() * 0.7; y[-int(0.02 * SR):] *= np.linspace(1, 0, int(0.02 * SR))[:, None]
        out[i:i + m] += y
    return (out / np.abs(out).max() * 0.85).astype(np.float32)

STYLES = {"highlife": highlife, "swing": swing, "brass": brass_band, "drums": drums, "blues": blues, "chanson": chanson,
          "soul": soul, "gospel": gospel, "hiplife": hiplife, "azonto": azonto, "afrobeats": afrobeats, "afrobeat": afrobeat,
          "kpop": kpop, "trumpet": trumpet_line}

def write(path, st):
    pcm = (np.clip(st, -1, 1) * 32767).astype(np.int16)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", path], input=pcm.tobytes(), check=True)

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    names = sys.argv[2:] or list(STYLES) + ["three"]
    import time
    for nm in names:
        t0 = time.time()
        x = three(8.0) if nm == "three" else STYLES[nm](40.0)
        write(f"{out}/{nm}.wav", x); print(f"{nm:10} {len(x)/SR:5.1f}s  in {time.time()-t0:4.1f}s", flush=True)
