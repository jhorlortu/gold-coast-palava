# Edition 9 — the Team Aside radio: an old transistor tuned to the match. AM hiss and crackle, a commentator whose
# words never come through (formant babble, excited prosody), the crowd swelling behind him, the dial drifting.
# Synthesized in code, seeded (house rule: never ElevenLabs). Writes ed9/media/sfx/radio-static.wav (48 kHz).
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, lfilter
SR = 48000; OUT = "/home/user/gcp/ed9/media/sfx"
rng = np.random.default_rng(961)
D = 12.0; N = int(D * SR); t = np.arange(N) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def reson(x, f, bw):
    r = np.exp(-np.pi * bw / SR); th = 2 * np.pi * f / SR
    return lfilter([1 - r], [1, -2 * r * np.cos(th), r * r], x)
VOW = [(730, 1090), (530, 1840), (270, 2290), (570, 840), (440, 1020), (660, 1720), (300, 870)]

def commentator(n, f0=128):
    """one fast talker: pitch rises on excited phrases, short syllables, breath gaps between phrases"""
    tt = np.arange(n) / SR
    excite = 0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * tt + 1.3) ** 2          # slow build and release
    f = f0 * (1 + 0.35 * excite + 0.06 * np.sin(2 * np.pi * 4.7 * tt))
    ph = np.cumsum(f) / SR; src = (np.diff(np.floor(ph), prepend=0) > 0).astype(float) + 0.2 * rng.standard_normal(n)
    out = np.zeros(n); k = 0
    while k < n:
        phrase = int(rng.uniform(1.2, 2.6) * SR); end = min(n, k + phrase)
        while k < end:
            L = int(rng.uniform(0.07, 0.19) * SR); a, b = VOW[rng.integers(len(VOW))]
            seg = src[k:k + L]; y = reson(seg, a, 80) + 0.7 * reson(seg, b, 110) + 0.15 * bp(rng.standard_normal(len(seg)), 2500, 5000)
            out[k:k + L] = y * np.sin(np.linspace(0, np.pi, len(seg))) ** 0.5 * rng.uniform(0.5, 1); k += L
        k += int(rng.uniform(0.15, 0.4) * SR)                               # breath
    return out * (0.6 + 0.4 * excite)

def crowd(n, nv=40):
    x = np.zeros(n)
    for _ in range(nv):
        f0 = rng.uniform(95, 260); ph = np.cumsum(f0 * (1 + 0.05 * np.sin(2 * np.pi * rng.uniform(2, 5) * t[:n]))) / SR
        s = (np.diff(np.floor(ph), prepend=0) > 0).astype(float); a, b = VOW[rng.integers(len(VOW))]
        x += reson(s, a, 120) + 0.5 * reson(s, b, 160)
    swell = 0.35 + 0.65 * np.clip(np.sin(2 * np.pi * (t[:n] - 2.0) / 9.0), 0, 1) ** 2
    return x / nv * swell

vox = bp(commentator(N) + 0.55 * crowd(N), 380, 2600, 4)                     # AM band: no lows, no highs
vox = lp(vox, 1800) * 0.9                                                    # muffled: words never resolve
# the dial drifts: slow fades of signal with heterodyne whistle in the gaps
drift = 0.55 + 0.45 * np.cos(2 * np.pi * 0.17 * t + 0.4) * np.cos(2 * np.pi * 0.051 * t)
whistle = np.sin(2 * np.pi * np.cumsum(1900 + 500 * np.sin(2 * np.pi * 0.23 * t)) / SR) * 0.05 * (1 - drift)
hiss = bp(rng.standard_normal(N), 600, 5200) * (0.22 + 0.28 * (1 - drift))
# crackle: sparse clicks and short static bursts
cr = np.zeros(N)
for _ in range(int(D * 26)):
    i = rng.integers(0, N - 400); cr[i:i + 60] += rng.standard_normal(60) * rng.uniform(0.3, 1.4) * np.exp(-np.arange(60) / 12)
for _ in range(5):
    i = rng.integers(SR, N - SR); L = int(rng.uniform(0.08, 0.25) * SR); cr[i:i + L] += bp(rng.standard_normal(L), 800, 6000) * 0.8
hum = 0.03 * np.sin(2 * np.pi * 100 * t)
y = vox * drift / (np.abs(vox).max() + 1e-9) + hiss * 0.35 + bp(cr, 500, 7000) * 0.5 + whistle + hum
y = np.tanh(1.4 * y)                                                        # small speaker overdrive
a, b = int(0.3 * SR), int(1.2 * SR); y[:a] *= np.linspace(0, 1, a); y[-b:] *= np.linspace(1, 0, b) ** 2
y = y / np.abs(y).max() * 0.7
wavfile.write(f"{OUT}/radio-static.wav", SR, (y * 32767).astype(np.int16)); print('radio-static', D)
