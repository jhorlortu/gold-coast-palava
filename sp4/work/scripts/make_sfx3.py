# Special No. 3 extra SFX, synthesized (house rule): a distant convoy siren and a C-130 four-prop drone.
import numpy as np, subprocess
SR = 48000; OUT = "/home/user/gcp/sp4/media/sfx"
rng = np.random.default_rng(31)
def wr(name, x):
    x = x / max(1e-6, np.abs(x).max()) * 0.8
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", f"{OUT}/{name}"], input=x.astype(np.float32).tobytes(), check=True)
def lp(x, fc):
    from scipy.signal import butter, lfilter
    b, a = butter(2, fc / (SR / 2)); return lfilter(b, a, x)
t = np.arange(int(5.0 * SR)) / SR
# siren: wail between 650 and 1250 Hz (slow sweep), a second car a little behind, doppler-ish level swell, far away (low-passed)
def wail(phase, rate):
    f = 950 + 300 * np.sin(2 * np.pi * rate * t + phase)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sign(np.sin(ph)) * 0.3 + np.sin(ph) * 0.7
s = wail(0, 0.55) + 0.6 * wail(1.7, 0.6)
s = lp(s, 2200) * (0.35 + 0.65 * np.sin(np.pi * t / t[-1]) ** 1.5)
s += lp(rng.standard_normal(len(t)) * 0.05, 600)
wr("siren.wav", s)
# props: four engines (blade-pass ~ 70 Hz with harmonics, slight detune -> beating) + turbine whine + wind
t = np.arange(int(6.0 * SR)) / SR
p = sum(np.sin(2 * np.pi * (68 + d) * k * t + k * d) / k for d in (0, 0.7, 1.3, 2.1) for k in (1, 2, 3, 4))
p *= 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 34 * t))
p += 0.25 * np.sin(2 * np.pi * 2900 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t))
p += lp(rng.standard_normal(len(t)), 900) * 0.6
p = lp(p, 3000) * np.minimum(1, t / 1.2) * np.minimum(1, (t[-1] - t) / 1.5)
wr("props.wav", p)
print("siren.wav props.wav")
