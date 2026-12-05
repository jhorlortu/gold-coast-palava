# Master the cut VO (already DeepFilterNet3-enhanced in edl_vo.py): chain in scripts/vochain.py (HPF, matching EQ toward the
# Edition 4 house voice, clarity/warmth tone, de-ess, two gentle compressors, light limiter), make-up to -14 LUFS, 44.1 kHz / 24-bit.
# Then slice per-section stems from the master using edl_vo.json section times (times are sample-rate independent).
import json, subprocess, re, sys
sys.path.insert(0, "/home/user/gold-coast-palava/ed8/work/scripts")
from vochain import chain, saved_gains
SRC = "/home/user/gold-coast-palava/ed8/src"
pre = f"{SRC}/vo_cut_pre.wav"
def meas(path):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    o = o[o.index("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+)", o).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+)", o).group(1))
G = float(sys.argv[1]) if len(sys.argv) > 1 else 4.0
gains = saved_gains()
for it in range(6):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", pre, "-af", chain(gains, G), "-c:a", "pcm_s24le", f"{SRC}/vo_final.wav"], check=True)
    I, P = meas(f"{SRC}/vo_final.wav"); print(f"make-up {G:+.2f} dB -> {I} LUFS, TP {P}")
    if abs(I + 14) < 0.15: break
    G += (-14 - I) * 1.2
json.dump({"makeup": G}, open("/home/user/gold-coast-palava/ed8/work/master_makeup.json", "w"))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{SRC}/vo_final.wav", "-c:a", "libmp3lame", "-b:a", "320k", f"{SRC}/vo.mp3"], check=True)
R = json.load(open("/home/user/gold-coast-palava/ed8/work/edl_vo.json"))
for r in [r for r in R if "out_start" in r]:
    a = r["out_start"] + 0.5 - 0.25; d = r["out_dur"] + 0.25 + 0.4
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", f"{SRC}/vo_final.wav",
                    "-c:a", "pcm_s24le", f"{SRC}/vo/{r['section']}.wav"], check=True)
I, P = meas(f"{SRC}/vo_final.wav"); print("FINAL", I, "LUFS  TP", P, "dBTP")
