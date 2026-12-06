# Fit the matching EQ through the whole master chain: target LTAS = ours + 0.6*(ref - ours), iterated on a 2-minute excerpt.
import subprocess, numpy as np, re, json, sys
sys.path.insert(0, "scripts"); import vochain; vochain.AIR = ""; from vochain import chain   # fit the match without the air lift, which is added on top
T = "/tmp/claude-0/st"; REF = "../../ed4/src/vo.mp3"
subprocess.run(["ffmpeg","-v","error","-y","-ss","60","-t","150","-i","../src/vo_dfn.wav",f"{T}/ex.wav"],check=True)
def lt(a, b):
    o = subprocess.run(["python3","scripts/ltas.py",a,b],capture_output=True,text=True).stdout
    r = {}
    for l in o.splitlines()[1:]:
        p = l.split()
        if len(p) == 4 and p[3] != "nan" and 70 < float(p[0]) < 14000: r[round(float(p[0]))] = (float(p[1]), float(p[2]))
    return r
MAKEUP = 14.6
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{T}/ex.wav","-af",vochain.chain({}, MAKEUP, False),f"{T}/ex_flat.wav"],check=True)
base = lt(f"{T}/ex_flat.wav", REF)          # processed (flat EQ) vs processed reference
target = {f: o + 0.8 * (rf - o) for f, (o, rf) in base.items()}
print("flat-chain vs ref:", " ".join(f"{f}:{rf-o:+.1f}" for f, (o, rf) in base.items()))
gains = {f: 0.0 for f in base}
def smooth(g):
    f = sorted(g); v = np.array([g[k] for k in f])
    return dict(zip(f, np.convolve(np.pad(v, 1, mode="edge"), [0.25, 0.5, 0.25], "valid")))
for it in range(7):
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"{T}/ex.wav","-af",vochain.chain({str(k): v for k, v in smooth(gains).items()}, MAKEUP, False),f"{T}/ex_out.wav"],check=True)
    now = lt(f"{T}/ex_out.wav", REF)
    err = {f: target[f] - now[f][0] for f in base}
    print(f"iter {it}: max |err| {max(abs(v) for v in err.values()):.2f} dB, rms {np.sqrt(np.mean([v*v for v in err.values()])):.2f}")
    for f in gains: gains[f] = float(np.clip(gains[f] + 0.8 * err[f], -8, 8))
sm = {str(k): round(float(v), 2) for k, v in smooth(gains).items()}
json.dump(sm, open("eq_gains_smooth.json","w"), indent=0)
print(" ".join(f"{k}:{v:+.1f}" for k, v in sm.items()))
