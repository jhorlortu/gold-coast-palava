# Edition 5 synthesized effects (seeded): heavy rain bed, fire-meeting-water hiss, distant thunder, key in a lock,
# cassette click + tape hiss, car door thunk, boots on wet concrete, a single bulb buzz.
import numpy as np, wave, os
SR = 48000; OUT = '/home/user/gcp/ed5/media/sfx'; rng = np.random.default_rng(5)
def save(n, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(os.path.join(OUT, n), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def lp(x, a): y = np.zeros_like(x); s = 0.0
def onepole(x, a):
    y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y
t = lambda d: np.arange(int(SR * d)) / SR
# heavy rain: filtered noise + dense drops, 12 s loopable
n = rng.standard_normal(int(SR * 12)); bed = onepole(n, 0.25) - onepole(n, 0.02)
drops = np.zeros_like(n)
for p in rng.uniform(0, 12, 5000):
    i = int(p * SR); L = 300; drops[i:i + L] += rng.uniform(.1, .6) * np.exp(-np.arange(min(L, len(drops) - i)) / 40) * rng.standard_normal(min(L, len(drops) - i))
x = bed * 0.6 + drops; f = int(SR * 0.5); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); save('rain-heavy.wav', x)
tt = t(3.0); hiss = rng.standard_normal(len(tt)) * np.exp(-tt * 0.9) * (1 - np.exp(-tt * 30)); save('hiss.wav', hiss - onepole(hiss, 0.05))
tt = t(4.0); th = onepole(rng.standard_normal(len(tt)), 0.004) * np.exp(-tt * 0.8) * (1 - np.exp(-tt * 6)); save('thunder.wav', th)
def click(f, d, a=1): tt = t(d); return a * (np.sin(2 * np.pi * f * tt) + 0.6 * rng.standard_normal(len(tt))) * np.exp(-tt * 140)
k = np.zeros(int(SR * 0.7)); 
for off, f_ in [(0.0, 2600), (0.12, 1900), (0.33, 1400), (0.45, 900)]: c = click(f_, 0.06); i = int(off * SR); k[i:i + len(c)] += c
save('key-lock.wav', k)
c = np.zeros(int(SR * 2.0)); c[:2880] += click(1800, 0.06); tape = rng.standard_normal(len(c)) * 0.06; tape[:4000] = 0; save('cassette.wav', c + tape - onepole(tape, 0.1))
tt = t(0.6); door = np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 12) + 0.3 * rng.standard_normal(len(tt)) * np.exp(-tt * 40); save('car-door.wav', door)
b = np.zeros(int(SR * 2.4))
for j in range(5): i = int((0.1 + j * 0.45) * SR); s_ = onepole(rng.standard_normal(4800), 0.2) * np.exp(-np.arange(4800) / 700); b[i:i + 4800] += s_ + 0.4 * click(300, 0.1)[:4800]
save('boots-wet.wav', b)
tt = t(3.0); save('bulb.wav', 0.3 * np.sign(np.sin(2 * np.pi * 100 * tt)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * tt)) + 0.05 * rng.standard_normal(len(tt)))
print('ok')
