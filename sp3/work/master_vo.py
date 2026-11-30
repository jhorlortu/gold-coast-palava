# Master the cut VO: HPF 70 Hz, 3:1 compression, measured gain + limiter (-2.8 dB) to -14 LUFS, TP <= -1 dBTP,
# then slice per-section stems from the mastered file using edl_vo.json section times.
import json, subprocess, re
SRC = "/home/user/gold-coast-palava/sp3/src"
pre = f"{SRC}/vo_cut_pre.wav"
chain = "highpass=f=70:poles=2,afftdn=nr=12:nf=-66,agate=threshold=0.0016:ratio=3:range=0.125:attack=4:release=180:knee=4,acompressor=threshold=-32dB:ratio=3:attack=6:release=150:knee=8:makeup=1"
def meas(path):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    o = o[o.index("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+)", o).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+)", o).group(1))
G = 0.0
for it in range(6):
    af = chain + f",volume={G:.2f}dB,alimiter=limit=-2.8dB:attack=3:release=80:level=false"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", pre, "-af", af, "-ar", "48000", "-c:a", "pcm_s24le", f"{SRC}/vo_final.wav"], check=True)
    I, P = meas(f"{SRC}/vo_final.wav"); print(f"gain {G:+.2f} dB -> {I} LUFS, TP {P}")
    if abs(I + 14) < 0.15: break
    G += (-14 - I) * 1.3
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{SRC}/vo_final.wav", "-c:a", "libmp3lame", "-b:a", "320k", f"{SRC}/vo.mp3"], check=True)
R = json.load(open("/home/user/gold-coast-palava/sp3/work/edl_vo.json"))
secs = [r for r in R if "out_start" in r]
for r in secs:
    a = r["out_start"] + 0.5 - 0.25; d = r["out_dur"] + 0.25 + 0.4
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", f"{SRC}/vo_final.wav",
                    "-c:a", "pcm_s24le", f"{SRC}/vo/{r['section']}.wav"], check=True)
I, P = meas(f"{SRC}/vo_final.wav"); print("FINAL", I, "LUFS  TP", P, "dBTP")
