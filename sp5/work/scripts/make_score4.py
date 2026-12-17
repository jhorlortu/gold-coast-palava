# Special No. 4 score and soundscapes, synthesized in code (house rule: score and SFX made in code; never ElevenLabs).
# Emotional beds, one per story beat, each a pure function of (length, seed) so a re-plan re-renders identical audio:
#   cold     drone, clock, breath (the late-night chat)
#   dawn     warm, wistful A minor -> F -> C -> G; slow kalimba, soft shaker (the Gold Coast before them)
#   hope     D major lift, kalimba arpeggio, soft kick (Nkrumah comes home, the Convention is born)
#   march    tension: low ostinato, tremolo strings, snare rolls, quickening pulse (ex-servicemen marching to the castle)
#   rise     a movement growing: marching drums, low brass pad, rising each 4 bars (the CPP, Positive Action, the vote)
#   triumph  swelling major chord, cymbal swell and bells (Independence, 6 March 1957)
#   requiem  E minor strings, slow cello line, toll (Danquah dies in Nsawam)
#   erase    dark, metallic, low pulses and reversed swells (the coup; the eraser turns the other way)
#   pulse    light, curious: pizzicato plucks + tick-tock (the apostrophe moving back and forth)
#   verdict  reflective: piano-like plucks over strings, resolving to C major (the verdict the archives allow)
# Soundscapes: wind, crowd (murmur), riot (roar + fire), cheer (independence crowd), march (boots on gravel),
#   clang (cell door), toll (bell), rumble (statue falling), heart (slow heartbeat), radio (old wireless hiss + tone)
import numpy as np, sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_score import SR, rng, env_adsr, lp_fast, hp_fast, midi, saw, sine, pluck, place, reverb, write, bed as bed3, riser, hit
from scipy.signal import lfilter, butter
def env_adsr(n, a, r):   # clamped: attack/release never longer than half the note
    e = np.ones(n, np.float32); a = min(int(a * SR), n // 2); r = min(int(r * SR), n // 2)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e

def bp(x, lo, hi, order=2):
    b, a = butter(order, [lo / (SR / 2), hi / (SR / 2)], btype="band"); return lfilter(b, a, x).astype(np.float32)
def noise(n, r): return (r.random(n) * 2 - 1).astype(np.float32)
def norm(st, peak=0.7): return st / max(1e-6, np.abs(st).max()) * peak
def stereo(L, R=None, d=240): return np.stack([L, R if R is not None else np.roll(L, d)], 1)
PL = {}
def pl(note, dur=1.6, bright=0.6):
    k = (note, dur, bright)
    if k not in PL: PL[k] = pluck(midi(note), dur, bright, note)
    return PL[k]

def pads(L, R, prog, secs, chord_len, cutoff=1100, gain=0.06, octave=0, r=None, swell=1.2):
    t, k = 0.0, 0
    while t < secs:
        ch = prog[k % len(prog)]; m = int(min(chord_len, secs - t) * SR) + int(1.5 * SR)
        pad = np.zeros(m, np.float32)
        for note in ch:
            f = midi(note + octave); pad += saw(f * 0.997, m, r.random()) + saw(f * 1.004, m, r.random())
        pad = lp_fast(pad, cutoff) * env_adsr(m, swell, 1.5) * gain
        place(L, pad, t); place(R, np.roll(pad, 300), t); t += chord_len; k += 1

def strings(L, R, prog, secs, chord_len, r, gain=0.05, trem=0.0, cutoff=1600):
    # ensemble strings: many detuned saws, slow attack, optional tremolo (amplitude at 7-9 Hz)
    t, k = 0.0, 0
    while t < secs:
        ch = prog[k % len(prog)]; m = int(min(chord_len, secs - t) * SR) + int(2.0 * SR)
        s = np.zeros(m, np.float32)
        for note in ch:
            for d in (-0.006, -0.002, 0.003, 0.007):
                s += saw(midi(note) * (1 + d), m, r.random())
        s = bp(s, 120, cutoff) * env_adsr(m, 1.6, 2.0) * gain
        if trem: s *= (0.65 + 0.35 * np.sin(2 * np.pi * trem * np.arange(m) / SR)).astype(np.float32)
        place(L, s, t); place(R, np.roll(s, 500), t); t += chord_len; k += 1

def melody(L, R, notes, start, step, gain=0.08, dur=2.4, voice="cello"):
    # bowed line: sine + saw blend with vibrato and slow attack
    t = start
    for nt in notes:
        if nt is None: t += step; continue
        m = int(dur * SR); tt = np.arange(m) / SR
        f = midi(nt) * (1 + 0.004 * np.sin(2 * np.pi * 5.2 * tt) * np.clip(tt / 0.6, 0, 1))
        ph = 2 * np.pi * np.cumsum(f) / SR
        tone = (np.sin(ph) * 0.7 + (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.18).astype(np.float32)
        tone = lp_fast(tone, 2200 if voice == "cello" else 3200) * env_adsr(m, 0.35, 0.9) * gain
        place(L, tone, t); place(R, np.roll(tone, 180), t); t += step

def kick(L, R, t, g=0.4, f=55):
    k = sine(f, int(0.3 * SR)) * np.exp(-np.arange(int(0.3 * SR)) / SR * 14); place(L, k, t, g); place(R, k, t, g)
def snare(L, R, t, g, r):
    n = int(0.18 * SR); s = hp_fast(noise(n, r), 1800) * np.exp(-np.arange(n) / SR * 26); place(L, s, t, g); place(R, s, t + 0.003, g * 0.9)
def tick(L, R, t, g, r, hpf=2500):
    n = int(0.03 * SR); s = hp_fast(noise(n, r), hpf) * np.exp(-np.arange(n) / SR * 160); place(L, s, t, g); place(R, s, t + 0.004, g * 0.85)
def finish(L, R, secs, wet=0.28, a=1.5, rel=2.5, peak=0.7):
    n = int(secs * SR); L = reverb(L[:n], wet); R = reverb(R[:n], wet, seed=5)
    f = env_adsr(n, a, rel); return norm(stereo(L * f, R * f), peak)

BEAT = 60 / 72
def bed(kind, secs, seed=1):
    if kind in ("cold", "dark", "tense", "resolve"): return bed3(kind, secs, seed)
    n = int(secs * SR) + SR; L = np.zeros(n, np.float32); R = np.zeros(n, np.float32); r = rng(seed)
    if kind == "dawn":                 # 66 bpm, Am F C G, warm
        b = 60 / 66; cl = b * 8
        pads(L, R, [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], secs, cl, 900, 0.05, -12, r, 2.0)
        strings(L, R, [[45, 52], [41, 48], [36, 43], [43, 50]], secs, cl, r, 0.03)
        seq = [69, 72, 76, 72, 65, 69, 72, 69, 64, 67, 72, 67, 67, 71, 74, 71]; t, i = cl, 0
        while t < secs:
            place(L, pl(seq[i % 16]), t, 0.06); place(R, pl(seq[i % 16]), t + 0.01, 0.05); t += b; i += 1
        t = 0.0
        while t < secs:   # shaker on the off-beat
            m = int(0.07 * SR); s = bp(noise(m, r), 4000, 9000) * np.exp(-np.arange(m) / SR * 50); place(L, s, t + b / 2, 0.05); place(R, s, t + b / 2 + 0.01, 0.05); t += b
        melody(L, R, [76, None, 74, 72, None, 71, 72, None, None, 69, None, 67, 69, None, None, None], cl * 2, b * 2, 0.04, b * 3, "violin")
    elif kind == "hope":               # 84 bpm, D A Bm G
        b = 60 / 84; cl = b * 8
        pads(L, R, [[62, 66, 69], [57, 61, 64], [59, 62, 66], [55, 59, 62]], secs, cl, 1400, 0.05, -12, r)
        strings(L, R, [[50, 57, 62], [45, 52, 57], [47, 54, 59], [43, 50, 55]], secs, cl, r, 0.035)
        arp = [62, 66, 69, 74, 69, 66]; t, i = b * 4, 0
        while t < secs: place(L, pl(arp[i % 6] + 12, 1.2, 0.7), t, 0.05); place(R, pl(arp[i % 6] + 12, 1.2, 0.7), t + 0.012, 0.05); t += b / 2; i += 1
        t = 0.0
        while t < secs: kick(L, R, t, 0.30, 52); t += b * 2
    elif kind == "march":              # 96 bpm, D minor ostinato, tremolo, snare rolls, pulse quickening
        b = 60 / 96; cl = b * 8
        strings(L, R, [[50, 53, 57], [49, 52, 57], [46, 50, 53], [45, 49, 52]], secs, cl, r, 0.04, trem=8.0, cutoff=1300)
        ost = [38, 38, 41, 38, 45, 38, 44, 41]; t, i = 0.0, 0
        while t < secs:
            m = int(0.28 * SR); tone = lp_fast(saw(midi(ost[i % 8]), m), 500) * np.exp(-np.arange(m) / SR * 6) * 0.22
            place(L, tone, t); place(R, tone, t + 0.004); t += b / 2; i += 1
        t = 0.0; k = 0
        while t < secs:
            kick(L, R, t, 0.38, 50); snare(L, R, t + b, 0.10, r)
            if k % 4 == 3:
                for q in range(6): snare(L, R, t + b + b / 6 * q, 0.04 + 0.02 * q, r)
            t += b * 2 * (1 - min(0.25, t / secs * 0.25)); k += 1   # the pulse quickens to the end
        t = 0.0
        while t < secs: tick(L, R, t, 0.08, r); t += b / 2
    elif kind == "rise":               # 100 bpm, G minor -> Bb -> Eb -> F; drums thicken each 4 bars
        b = 60 / 100; cl = b * 8
        pads(L, R, [[43, 50, 55], [46, 53, 58], [39, 46, 51], [41, 48, 53]], secs, cl, 700, 0.07, 0, r)
        strings(L, R, [[55, 58, 62], [58, 62, 65], [55, 58, 63], [57, 60, 65]], secs, cl, r, 0.03)
        t, k = 0.0, 0
        while t < secs:
            lvl = min(1.0, 0.4 + t / secs)
            kick(L, R, t, 0.36 * lvl, 48)
            snare(L, R, t + b, 0.09 * lvl, r); snare(L, R, t + b * 1.5, 0.05 * lvl, r)
            if t > secs * 0.35: snare(L, R, t + b * 0.75, 0.05 * lvl, r)
            t += b * 2; k += 1
        melody(L, R, [67, 70, 74, None, 72, 70, 69, None, 67, 70, 74, 77, 75, 74, 72, None], cl, b * 2, 0.05, b * 2.4, "violin")
    elif kind == "triumph":            # one long swell: C major -> F/C -> C, bells and cymbal
        strings(L, R, [[48, 55, 60, 64], [53, 57, 60, 65], [48, 55, 60, 64, 67]], secs, secs / 3, r, 0.06, cutoff=2400)
        pads(L, R, [[60, 64, 67], [60, 65, 69], [60, 64, 67, 72]], secs, secs / 3, 1800, 0.05, 0, r, 2.5)
        m = int(secs * 0.6 * SR); cym = hp_fast(noise(m, r), 5000) * np.linspace(0, 1, m) ** 2 * 0.12; place(L, cym, secs * 0.05); place(R, np.roll(cym, 200), secs * 0.05)
        for k, nt in enumerate([72, 76, 79, 84, 79, 76, 72, 79]):
            place(L, pl(nt, 2.4, 0.8), secs * 0.62 + k * 0.42, 0.09); place(R, pl(nt, 2.4, 0.8), secs * 0.62 + k * 0.42 + 0.02, 0.09)
        kick(L, R, secs * 0.62, 0.6, 45)
    elif kind == "requiem":            # 54 bpm, Em C Am B
        b = 60 / 54; cl = b * 8
        strings(L, R, [[52, 55, 59], [48, 52, 55], [45, 48, 52], [47, 51, 54]], secs, cl, r, 0.05, cutoff=1400)
        pads(L, R, [[40, 47], [36, 43], [33, 40], [35, 42]], secs, cl, 400, 0.06, 0, r, 2.5)
        melody(L, R, [64, None, 62, 60, 59, None, None, None, 60, None, 59, 57, 55, None, 54, None, 52, None, None, None], b * 4, b * 2, 0.07, b * 3.2)
        t = b * 2
        while t < secs:   # distant bell toll
            m = int(4 * SR); tt = np.arange(m) / SR
            bell = sum(np.sin(2 * np.pi * midi(40) * h * tt) * a for h, a in [(1, 1), (2.01, 0.5), (2.98, 0.3), (4.12, 0.2)]) * np.exp(-tt * 0.9)
            place(L, lp_fast(bell.astype(np.float32), 2500), t, 0.05); place(R, lp_fast(bell.astype(np.float32), 2500), t + 0.02, 0.05); t += b * 8
    elif kind == "erase":              # low, metallic, unsettled: C minor cluster, reversed swells, irregular pulses
        b = 60 / 70
        pads(L, R, [[36, 39, 42], [35, 38, 42], [36, 39, 43], [34, 37, 41]], secs, b * 8, 500, 0.08, 0, r, 3.0)
        t = 1.0
        while t < secs:
            m = int(2.2 * SR); sw = hp_fast(noise(m, r), 800) * np.linspace(0, 1, m) ** 3 * 0.10; place(L, sw, t); place(R, np.roll(sw, 400), t)
            kick(L, R, t + 2.2, 0.5, 40); t += b * 8
        t = 0.4
        while t < secs:
            m = int(1.5 * SR); tt = np.arange(m) / SR
            mt = sum(np.sin(2 * np.pi * f * tt + r.random() * 6) for f in [311, 466, 698, 1046]) * np.exp(-tt * 3) * 0.025
            place(L, mt.astype(np.float32), t); place(R, mt.astype(np.float32), t + 0.03); t += b * (2 + (int(t) % 3))
    elif kind == "pulse":              # 108 bpm, light and curious: pizzicato in G, tick-tock
        b = 60 / 108; cl = b * 8
        pads(L, R, [[55, 59, 62], [52, 55, 59], [48, 52, 55], [50, 54, 57]], secs, cl, 900, 0.035, -12, r)
        seq = [67, 71, 74, 71, 64, 67, 71, 67, 60, 64, 67, 64, 62, 66, 69, 66]; t, i = 0.0, 0
        while t < secs:
            if i % 8 != 7: place(L, pl(seq[i % 16], 0.5, 0.35), t, 0.08); place(R, pl(seq[i % 16], 0.5, 0.35), t + 0.01, 0.07)
            t += b / 2; i += 1
        t, i = 0.0, 0
        while t < secs: tick(L, R, t, 0.07 if i % 2 else 0.05, r, 1800 if i % 2 else 3200); t += b; i += 1
    elif kind == "verdict":            # 60 bpm, Am F C G -> C; piano-like plucks over strings
        b = 1.0; cl = b * 8
        strings(L, R, [[45, 52, 57], [41, 48, 57], [48, 55, 60], [43, 50, 59], [48, 55, 60, 64]], secs, cl, r, 0.04)
        seq = [69, 72, 76, 72, 65, 69, 72, 69, 67, 72, 76, 72, 67, 71, 74, 71]; t, i = b * 4, 0
        while t < secs: place(L, pl(seq[i % 16], 2.0, 0.75), t, 0.07); place(R, pl(seq[i % 16], 2.0, 0.75), t + 0.015, 0.06); t += b / 2; i += 1
        melody(L, R, [76, None, 77, 76, 74, None, 72, None, 71, 72, 74, None, 72, None, None, None], cl * 2, b * 2, 0.04, b * 3, "violin")
    else:
        raise SystemExit("unknown kind " + kind)
    return finish(L, R, secs)

# --------------------------------------------------------------------------------------------- soundscapes / effects
def scape(kind, secs=8.0, seed=7):
    n = int(secs * SR); r = rng(seed); t = np.arange(n) / SR
    if kind == "wind":
        g = (0.55 + 0.45 * np.sin(2 * np.pi * 0.11 * t + 1) * np.sin(2 * np.pi * 0.047 * t)).astype(np.float32)
        x = bp(noise(n, r), 180, 900) * g * 0.6 + bp(noise(n, r), 1200, 2600) * g ** 3 * 0.12
        return norm(stereo(x, bp(noise(n, r), 180, 900) * g * 0.6), 0.6)
    if kind in ("crowd", "riot", "cheer"):
        L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
        voices = 70 if kind != "crowd" else 45
        for v in range(voices):
            f0 = r.uniform(110, 260); fm = r.uniform(450, 1100)
            am = (0.5 + 0.5 * np.sin(2 * np.pi * r.uniform(1.5, 5.0) * t + r.random() * 6)) ** 2
            syl = (np.sin(2 * np.pi * r.uniform(2, 4) * t + r.random() * 6) > r.uniform(-0.2, 0.5)).astype(np.float32)
            syl = lp_fast(syl, 18)
            v_ = bp(noise(n, r), fm * 0.7, fm * 1.4) * am * syl
            if kind == "riot": v_ *= (0.6 + 0.4 * np.clip(np.sin(2 * np.pi * 0.08 * t + v), 0, 1))
            pan = r.random(); L += v_ * (1 - pan); R += v_ * pan
        if kind == "riot":     # shouts swelling, a low roar
            roar = bp(noise(n, r), 150, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t)) * 0.8
            L += roar; R += np.roll(roar, 900)
        if kind == "cheer":    # a roar rising, whistles
            sw = np.clip(t / (secs * 0.4), 0, 1).astype(np.float32); L *= sw * 1.4; R *= sw * 1.4
            for k in range(6):
                a = r.uniform(0.6, secs - 1.0); m = int(0.7 * SR); tt = np.arange(m) / SR
                w = np.sin(2 * np.pi * np.cumsum(r.uniform(1800, 2600) + 500 * np.sin(2 * np.pi * 3 * tt)) / SR) * env_adsr(m, 0.05, 0.3) * 0.08
                place(L, w.astype(np.float32), a, 1.0); place(R, w.astype(np.float32), a + 0.02, 0.6)
        return norm(stereo(reverb(L, 0.3), reverb(R, 0.3, 4)), 0.65)
    if kind == "march":        # boots on gravel, a column of men: left-right at 112 steps a minute, many feet
        L = np.zeros(n, np.float32); R = np.zeros(n, np.float32); step = 60 / 112; k = 0; tt = 0.2
        while tt < secs:
            for man in range(14):
                d = r.normal(0, 0.025); m = int(0.12 * SR)
                s = (bp(noise(m, r), 300, 4000) * np.exp(-np.arange(m) / SR * 40) * 0.5 + sine(70, m) * np.exp(-np.arange(m) / SR * 30) * 0.4)
                pan = r.random(); place(L, s, tt + d, (1 - pan) * 0.25); place(R, s, tt + d, pan * 0.25)
            tt += step; k += 1
        return norm(stereo(reverb(L, 0.2), reverb(R, 0.2, 4)), 0.6)
    if kind == "clang":        # iron cell door slamming, a bolt
        m = n; tt = t
        x = sum(np.sin(2 * np.pi * f * tt + r.random() * 6) * a for f, a in [(180, 1), (433, 0.6), (871, 0.5), (1523, 0.3), (2511, 0.2)]) * np.exp(-tt * 3.5)
        x = x + noise(n, r) * np.exp(-tt * 60) * 0.8 + sine(55, n) * np.exp(-tt * 8) * 0.8
        b = int(0.55 * SR); bolt = np.zeros(n, np.float32); bolt[b:b + int(0.08 * SR)] = hp_fast(noise(int(0.08 * SR), r), 1500) * 0.6
        x = reverb((x + bolt).astype(np.float32), 0.45)
        return norm(stereo(x), 0.9)
    if kind == "toll":         # one deep bell
        x = sum(np.sin(2 * np.pi * 98 * h * t) * a for h, a in [(0.5, 0.6), (1, 1), (1.19, 0.5), (1.5, 0.4), (2, 0.35), (2.74, 0.2), (3.0, 0.15)]) * np.exp(-t * 0.55)
        x = reverb(x.astype(np.float32) * env_adsr(n, 0.005, 1.0), 0.4)
        return norm(stereo(x, np.roll(x, 300)), 0.85)
    if kind == "rumble":       # a statue toppling: creak, groan, crash, debris
        creak = np.sin(2 * np.pi * np.cumsum(90 + 40 * np.sin(2 * np.pi * 0.7 * t)) / SR) * np.clip(1 - t / 1.4, 0, 1) * 0.3
        crash_at = int(1.4 * SR); cr = np.zeros(n, np.float32); m = n - crash_at; tc = np.arange(m) / SR
        cr[crash_at:] = (lp_fast(noise(m, r), 900) * np.exp(-tc * 2.2) * 1.2 + sine(38, m) * np.exp(-tc * 3) * 1.0).astype(np.float32)
        for k in range(28):
            a = int((1.5 + r.random() * 2.2) * SR); q = int(0.05 * SR)
            if a + q < n: cr[a:a + q] += hp_fast(noise(q, r), 1200) * np.exp(-np.arange(q) / SR * 60) * r.uniform(0.1, 0.4)
        x = reverb((creak + cr).astype(np.float32), 0.35)
        return norm(stereo(x), 0.9)
    if kind == "heart":
        L = np.zeros(n, np.float32); tt = 0.2
        while tt < secs:
            for d, g in [(0, 1), (0.26, 0.6)]:
                m = int(0.22 * SR); th = sine(46, m) * np.exp(-np.arange(m) / SR * 20); place(L, th, tt + d, g)
            tt += 1.05
        return norm(stereo(lp_fast(L, 200)), 0.8)
    if kind == "radio":        # old wireless: hiss, hum, a sweeping carrier
        x = bp(noise(n, r), 800, 3500) * 0.25 + sine(50, n) * 0.05 + np.sin(2 * np.pi * np.cumsum(1200 + 500 * np.sin(2 * np.pi * 0.3 * t)) / SR).astype(np.float32) * 0.03
        x *= (0.7 + 0.3 * np.sin(2 * np.pi * 0.6 * t)).astype(np.float32)
        return norm(stereo(x), 0.5)
    if kind == "whoosh-low":   # a deep transition swell for sub-scene changes
        x = bp(noise(n, r), 80, 600) * np.sin(np.pi * np.clip(t / secs, 0, 1)) ** 2
        return norm(stereo(x, np.roll(x, 1200)), 0.8)
    raise SystemExit("unknown scape " + kind)

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    spec = json.loads(sys.argv[2]) if len(sys.argv) > 2 else []
    for name, kind, secs in spec:
        write(f"{out}/{name}.wav", bed(kind, secs, seed=sum(map(ord, name)))); print("bed", name, kind, secs, flush=True)
    for name, kind, secs in [["wind", "wind", 20], ["crowd", "crowd", 16], ["riot", "riot", 14], ["cheer", "cheer", 10], ["march", "march", 12],
                             ["clang", "clang", 3.5], ["toll", "toll", 7], ["rumble", "rumble", 4.5], ["heart", "heart", 12], ["radio", "radio", 8], ["whoosh-low", "whoosh-low", 1.6]]:
        write(f"{out}/{name}.wav", scape(kind, secs)); print("scape", name, flush=True)
    write(f"{out}/riser.wav", riser()); write(f"{out}/hit.wav", hit()); print("riser, hit")
