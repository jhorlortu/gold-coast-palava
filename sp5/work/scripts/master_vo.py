# Special 5: master the cut VO with the Edition 6-8 chain (vochain.py) (after DeepFilterNet3): shared chain in scripts/vochain.py (HPF, matching EQ toward the client's
# ElevenLabs VO, de-ess, two gentle compressors, light limiter), make-up gain iterated to -14 LUFS, 44.1 kHz / 24-bit.
import json, subprocess, re, sys
sys.path.insert(0, "/home/user/gold-coast-palava/sp5/work/scripts")
from vochain import chain, saved_gains
SRC = "/home/user/gold-coast-palava/sp5/src"
pre = f"{SRC}/vo_dfn_nb.wav"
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
json.dump({"makeup": G}, open("/home/user/gold-coast-palava/sp5/work/master_makeup.json", "w"))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{SRC}/vo_final.wav", "-c:a", "libmp3lame", "-b:a", "320k", f"{SRC}/vo.mp3"], check=True)
I, P = meas(f"{SRC}/vo_final.wav"); print("FINAL", I, "LUFS  TP", P, "dBTP")
