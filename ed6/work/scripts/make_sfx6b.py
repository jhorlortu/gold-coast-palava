# Ed6 revision SFX: flag-flap (cloth flutter) and flash (camera flash pop + whine). Seeded noise (mulberry32).
import numpy as np, wave
SR = 44100; OUT = '/home/user/gcp/ed6/media/sfx/'
def mulberry32(seed):
    a = seed & 0xFFFFFFFF
    def r():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xFFFFFFFF; t = a
        t = ((t ^ (t >> 15)) * (t | 1)) & 0xFFFFFFFF
        t ^= (t + (((t ^ (t >> 7)) * (t | 61)) & 0xFFFFFFFF)) & 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296
    return r
def noise(n, seed): r = mulberry32(seed); return np.array([r() * 2 - 1 for _ in range(n)])
def onepole(x, a):
    y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89
    d = (np.clip(x, -1, 1) * 32767).astype('<i2'); st = np.repeat(d[:, None], 2, axis=1)
    with wave.open(OUT + name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
# flag-flap: band-limited noise gated by 3 quick flutters with decaying amplitude
n = int(0.7 * SR); t = np.arange(n) / SR; x = noise(n, 606)
x = onepole(x, 0.35) - onepole(x, 0.02)
gate = np.zeros(n)
for k, t0 in enumerate([0.0, 0.12, 0.22, 0.33]): gate += np.exp(-((t - t0) / 0.035) ** 2) * (0.9 ** k) + np.exp(-np.maximum(t - t0, 0) / 0.05) * (t >= t0) * 0.35 * 0.8 ** k
save('flag-flap.wav', x * gate)
# flash: bright click + short rising whine, fast decay
n = int(0.5 * SR); t = np.arange(n) / SR
click = noise(n, 707) * np.exp(-t / 0.006)
whine = np.sin(2 * np.pi * (2400 * t + 3000 * t * t)) * np.exp(-t / 0.12) * 0.25
save('flash.wav', onepole(click, 0.6) + whine)
print('ok')
