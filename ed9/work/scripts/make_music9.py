# Edition 9 "drums" bed: a slow, heavy stadium drum pattern (low toms, kick, rim and shaker) over a distant crowd.
# Original, synthesized in code, seeded (no ElevenLabs, no recordings). 48 kHz stereo, 90 s.
#   python3 make_music9.py <outdir>
import numpy as np, sys, os, subprocess
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 90.0; BPM = 86.0; B = 60 / BPM
R = np.random.default_rng(9)
def T(n): return np.arange(n) / SR
def filt(x, f, kind): return sosfilt(butter(2, np.array(f) / (SR / 2), btype=kind, output="sos"), x).astype(np.float32)
def tom(f0, dur=0.7, g=1.0):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 0.6 * np.exp(-t * 30)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t * 5.5) + 0.15 * filt(R.standard_normal(n), [200, 2500], "band") * np.exp(-t * 40)
    return (x * g).astype(np.float32)
def kick(): return tom(52, 0.6, 1.3)
def rim():
    n = int(0.08 * SR); t = T(n); return (filt(R.standard_normal(n), [1800, 6000], "band") * np.exp(-t * 90) * 0.5 + np.sin(2 * np.pi * 820 * t) * np.exp(-t * 70) * 0.4).astype(np.float32)
def shaker():
    n = int(0.09 * SR); t = T(n); e = np.minimum(t / 0.02, 1) * np.exp(-t * 45); return (filt(R.standard_normal(n), [5000, 12000], "band") * e * 0.25).astype(np.float32)
buf = np.zeros((int(DUR * SR), 2), np.float32)
def put(x, t, g=1.0, pan=0.0):
    i = int(t * SR); m = min(len(x), len(buf) - i)
    if m <= 0: return
    buf[i:i + m, 0] += x[:m] * g * np.sqrt((1 - pan) / 2) * 1.41; buf[i:i + m, 1] += x[:m] * g * np.sqrt((1 + pan) / 2) * 1.41
bars = int(DUR / (4 * B))
for bar in range(bars):
    t0 = bar * 4 * B; hum = lambda: (R.random() - 0.5) * 0.012
    put(kick(), t0 + hum(), 0.9); put(kick(), t0 + 2.5 * B + hum(), 0.6)
    put(tom(98), t0 + 1 * B + hum(), 0.55, -0.3); put(tom(98), t0 + 3 * B + hum(), 0.55, -0.3)
    put(tom(74), t0 + 3.5 * B + hum(), 0.45, 0.3)
    if bar % 4 == 3: [put(tom(120 - 12 * k), t0 + (2 + k * 0.5) * B, 0.4, 0.4 - 0.25 * k) for k in range(4)]
    for k in range(8): put(shaker(), t0 + k * 0.5 * B + hum(), 0.5 + 0.3 * (k % 2), 0.4)
    for k in (1, 3): put(rim(), t0 + k * B + 0.02, 0.35, -0.5)
crowd = os.path.join(os.path.dirname(__file__), "../../media/sfx/crowd-bed.wav")
raw = subprocess.run(["ffmpeg", "-v", "error", "-stream_loop", "-1", "-i", crowd, "-t", str(DUR), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
cr = np.frombuffer(raw, np.float32).reshape(-1, 2)[:len(buf)]
cr = np.stack([filt(cr[:, c], 2200, "low") for c in range(2)], 1)
buf[:len(cr)] += cr * 0.35
fade = int(1.5 * SR); buf[:fade] *= np.linspace(0, 1, fade)[:, None]; buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
buf /= np.max(np.abs(buf)) / 0.89
out = os.path.join(sys.argv[1], "drums.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", out], input=buf.astype(np.float32).tobytes(), check=True)
print(out)
