# Edition 10 "The Gold in the River" — emotional score, synthesized in code (seeded, no recordings, no ElevenLabs).
# Beds (48 kHz stereo, loopable lengths) and swells for the listening pauses:
#   sorrow.wav   — D minor string pad (Dm Bb F C / Gm Dm A) with a slow, sparse piano melody, 60 bpm, 128 s
#   suspense.wav — low drone, heartbeat pulse, tremolo high strings that thicken, 96 s
#   lament.wav   — solo cello-like line over a soft pad (A minor), 96 s
#   history.wav  — distant kete-like low drums under a single sustained note (the script's lead-story bed), 96 s
#   swell-N.wav  — 6-9 s pauses: crescendo into a full chord (rise), then a slow sigh down (the "high and low" moments)
#   python3 make_score10.py <outdir>
import numpy as np, sys, os, subprocess
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
R = np.random.default_rng(10)
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
def T(n): return np.arange(n) / SR
def filt(x, f, kind, o=2): return sosfilt(butter(o, np.array(f) / (SR / 2), btype=kind, output="sos"), x).astype(np.float32)
NOTE = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}
def hz(n):  # 'D4'
    name, octv = n[:-1], int(n[-1]); return 440.0 * 2 ** ((NOTE[name] + 12 * (octv + 1) - 69) / 12)

# reverb: exponentially decaying stereo noise IR (hall, ~3.2 s)
def ir(sec=3.2, pre=0.02):
    n = int(sec * SR); t = T(n); out = []
    for c in range(2):
        x = R.standard_normal(n) * np.exp(-t * 6.9 / sec); x = filt(x, 6500, 'low'); x[:int(pre * SR)] = 0; out.append(x / np.sqrt((x ** 2).sum()))
    return out
IR = ir()
def verb(st, wet=0.35):
    return np.stack([st[:, c] * (1 - wet) + fftconvolve(st[:, c], IR[c])[:len(st)] * wet * 6 for c in range(2)], 1).astype(np.float32)

def string_voice(f, dur, att=1.2, rel=1.8, vib=0.004, bright=2600, n_det=5):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k in range(n_det):
        d = 1 + (k - n_det // 2) * 0.0025; ph0 = R.random() * 6.28
        fv = f * d * (1 + vib * np.sin(2 * np.pi * (4.8 + 0.3 * k) * t + ph0))
        ph = 2 * np.pi * np.cumsum(fv) / SR
        x += sum(np.sin(ph * h) / h * (0.92 ** h) for h in range(1, 12))      # soft saw
    env = np.minimum(1, t / att) * np.minimum(1, (dur - t) / rel).clip(0)
    return filt(x * env / n_det, bright, 'low').astype(np.float32)
def piano(f, dur=3.5, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for h in range(1, 9):
        fh = f * h * np.sqrt(1 + 0.0004 * h * h)
        x += np.sin(2 * np.pi * fh * t) * np.exp(-t * (1.1 + 0.55 * h)) / h ** 1.1
    x += 0.05 * filt(R.standard_normal(n), [1500, 6000], 'band') * np.exp(-t * 60)    # hammer
    return (x * np.minimum(1, t / 0.004) * g).astype(np.float32)
def cello(f, dur, g=1.0):
    n = int(dur * SR); t = T(n)
    fv = f * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.8))
    ph = 2 * np.pi * np.cumsum(fv) / SR
    x = sum(np.sin(ph * h) / h * (0.85 ** h) for h in range(1, 14))
    x = filt(x, [90, 2200], 'band') + 0.004 * filt(R.standard_normal(n), [800, 3000], 'band')
    env = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.6).clip(0)
    return (x * env * g).astype(np.float32)

def buf(sec): return np.zeros((int(sec * SR), 2), np.float32)
def put(b, x, t, g=1.0, pan=0.0):
    i = int(t * SR); m = min(len(x), len(b) - i)
    if m <= 0: return
    b[i:i + m, 0] += x[:m] * g * np.sqrt((1 - pan) / 2) * 1.41; b[i:i + m, 1] += x[:m] * g * np.sqrt((1 + pan) / 2) * 1.41
def chord(b, notes, t, dur, g=0.25, bright=2600):
    for k, nn in enumerate(notes): put(b, string_voice(hz(nn), dur + 1.5, bright=bright), t, g, (-0.6 + 1.2 * k / max(1, len(notes) - 1)))
def save(b, name, fade=1.5, peak=0.89, wet=0.35):
    b = verb(b, wet); f = int(fade * SR); b[:f] *= np.linspace(0, 1, f)[:, None]; b[-f:] *= np.linspace(1, 0, f)[:, None]
    b /= np.max(np.abs(b)) / peak
    p = os.path.join(OUT, name)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", p], input=b.astype(np.float32).tobytes(), check=True)
    print(p, f"{len(b) / SR:.1f}s")

# ---- sorrow: strings + sparse piano (D minor), 4 s per chord ----
PROG = [['D3', 'A3', 'F4', 'D4'], ['A#2', 'F3', 'D4', 'A#3'], ['F3', 'C4', 'A4', 'F4'], ['C3', 'G3', 'E4', 'C4'],
        ['G2', 'D3', 'A#3', 'G4'], ['D3', 'A3', 'F4', 'D4'], ['A2', 'E3', 'C#4', 'A3'], ['A2', 'E3', 'C#4', 'E4']]
MEL = [('A4', 0), ('F4', 1.5), ('E4', 2.5), ('D4', 4), ('F4', 6), ('A#4', 8), ('A4', 9.5), ('F4', 10.5), ('A4', 12), ('G4', 14),
       ('E4', 15), ('C4', 16), ('D4', 17.5), ('G4', 20), ('F4', 21.5), ('E4', 22.5), ('D4', 24), ('C#4', 26), ('E4', 28), ('A3', 30)]
b = buf(128)
for rep in range(4):
    for i, c in enumerate(PROG):
        t0 = rep * 32 + i * 4; chord(b, c, t0, 4.0, 0.2)
        put(b, string_voice(hz(c[0]) / 2, 5.5, bright=500), t0, 0.22)                  # bass
    if rep:                                                                           # piano enters on the 2nd pass
        for nn, t in MEL: put(b, piano(hz(nn), 4.0), rep * 32 + t + (R.random() - 0.5) * 0.03, 0.55 if rep % 2 else 0.4, 0.15)
save(b, 'sorrow.wav')

# ---- suspense: drone + heartbeat + tremolo strings that thicken ----
b = buf(96); n = len(b); t = T(n)
drone = sum(np.sin(2 * np.pi * f * t + R.random() * 6) * g for f, g in ((36.7, 1), (55.0, 0.6), (73.4, 0.35), (36.9, 0.8)))
drone = filt(drone * (0.75 + 0.25 * np.sin(2 * np.pi * t / 11)), 300, 'low') * 0.35
put(b, drone, 0, 1.0)
for k in range(int(96 / 1.05)):                                                      # lub-dub
    tt = k * 1.05; m = int(0.25 * SR); tl = T(m)
    hb = np.sin(2 * np.pi * 48 * tl) * np.exp(-tl * 22); put(b, hb, tt, 0.5); put(b, hb, tt + 0.28, 0.32)
for seg in range(8):                                                                  # tremolo strings, rising density
    t0 = seg * 12; nn = ['D5', 'D#5', 'D5', 'F5', 'E5', 'F5', 'G5', 'G#5'][seg]
    v = string_voice(hz(nn), 12.5, att=3, rel=3, vib=0.002, bright=5000)
    trem = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 9 * T(len(v))))
    put(b, filt(v * trem, 6000, 'low'), t0, 0.09 + 0.02 * seg, 0.4 if seg % 2 else -0.4)
    if seg >= 3: put(b, string_voice(hz(nn) / 2, 12.5, att=3, rel=3, bright=1500), t0, 0.08, -0.2)
save(b, 'suspense.wav', wet=0.3)

# ---- lament: cello line over a soft pad, A minor ----
b = buf(96)
PAD = [['A2', 'E3', 'C4'], ['F2', 'C3', 'A3'], ['C3', 'G3', 'E4'], ['G2', 'D3', 'B3'], ['A2', 'E3', 'C4'], ['D3', 'A3', 'F4'], ['E2', 'B2', 'G#3'], ['A2', 'E3', 'A3']]
CEL = [('E3', 0, 3), ('C3', 3, 1), ('D3', 4, 2), ('E3', 6, 2), ('A2', 8, 3), ('C3', 11, 1), ('B2', 12, 2), ('G2', 14, 2),
       ('A2', 16, 2), ('C3', 18, 2), ('E3', 20, 2), ('F3', 22, 2), ('E3', 24, 3), ('D3', 27, 1), ('B2', 28, 2), ('G#2', 30, 2)]
for rep in range(3):
    for i, c in enumerate(PAD): chord(b, c, rep * 32 + i * 4, 4.0, 0.12, bright=1800)
    for nn, t0, d in CEL: put(b, cello(hz(nn), d + 0.4), rep * 32 + t0, 0.5, -0.1)
save(b, 'lament.wav', wet=0.4)

# ---- history: low kete-like drums + one sustained note (lead-story bed) ----
b = buf(96)
def drum(f0, g=1.0, d=0.6):
    m = int(d * SR); tl = T(m); fr = f0 * (1 + 0.5 * np.exp(-tl * 35)); ph = 2 * np.pi * np.cumsum(fr) / SR
    return ((np.sin(ph) * np.exp(-tl * 6) + 0.2 * filt(R.standard_normal(m), [150, 1800], 'band') * np.exp(-tl * 30)) * g).astype(np.float32)
B = 60 / 72
for bar in range(int(96 / (4 * B))):
    t0 = bar * 4 * B; h = lambda: (R.random() - 0.5) * 0.02
    put(b, drum(62, 0.9), t0 + h(), 1, -0.2); put(b, drum(62, 0.5), t0 + 1.5 * B + h(), 1, -0.2)
    put(b, drum(96, 0.45, 0.4), t0 + 2 * B + h(), 1, 0.3); put(b, drum(96, 0.35, 0.4), t0 + 3 * B + h(), 1, 0.3)
    put(b, drum(130, 0.25, 0.3), t0 + 3.5 * B + h(), 1, 0.5)
put(b, string_voice(hz('D3'), 96, att=6, rel=6, bright=1200), 0, 0.35)
put(b, string_voice(hz('A3'), 96, att=8, rel=6, bright=1200), 0, 0.18, 0.3)
save(b, 'history.wav', wet=0.3)

# ---- swells: rise into a full chord, hold, sigh down (for the listening pauses) ----
SW = {'swell-dm': (['D2', 'A2', 'D3', 'F3', 'A3', 'D4', 'F4', 'A4'], 8.0),
      'swell-bb': (['A#1', 'F2', 'A#2', 'D3', 'F3', 'A#3', 'D4', 'F4'], 7.0),
      'swell-am': (['A1', 'E2', 'A2', 'C3', 'E3', 'A3', 'C4', 'E4'], 9.0),
      'swell-dark': (['D2', 'G#2', 'D3', 'F3', 'G#3', 'D4'], 7.0)}
for name, (notes, dur) in SW.items():
    b = buf(dur + 3); n = int(dur * SR); t = T(n)
    peak = 0.55 * dur
    env = np.where(t < peak, (t / peak) ** 2.2, np.exp(-(t - peak) / (dur * 0.22)))
    for k, nn in enumerate(notes):
        v = string_voice(hz(nn), dur, att=0.05, rel=0.5, bright=3200); put(b, v * env, 0, 0.16, -0.7 + 1.4 * k / (len(notes) - 1))
    nz = filt(R.standard_normal(n), [3000, 12000], 'band') * np.where(t < peak, (t / peak) ** 3, np.exp(-(t - peak) * 3)) * 0.05   # cymbal swell
    put(b, nz, 0, 1.0)
    m = int(2.5 * SR); tl = T(m); boom = np.sin(2 * np.pi * 41 * tl) * np.exp(-tl * 2.2)     # low hit at the peak
    put(b, boom, peak - 0.02, 0.45)
    if name != 'swell-dark':
        for k, nn in enumerate(notes[3:7]): put(b, piano(hz(nn) * 2, 4.5), peak + k * 0.18, 0.28, 0.2)
    save(b, name + '.wav', fade=0.6, wet=0.45)
