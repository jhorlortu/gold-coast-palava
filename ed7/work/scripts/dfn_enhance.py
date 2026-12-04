# DeepFilterNet3 speech enhancement (noise + some room reflection removal) on a 48 kHz mono WAV.
# Run in the isolated venv: PYTHONPATH=<torchaudio stub> /tmp/claude-0/dfenv/bin/python dfn_enhance.py in.wav out.wav [atten_db]
# Weights: huggingface.co/fal/DeepFilterNet3 (safetensors, Apache-2.0), config.ini beside them.
import sys, subprocess, numpy as np, torch
from safetensors.torch import load_file
from df.enhance import init_df, enhance
src, dst = sys.argv[1], sys.argv[2]
atten = float(sys.argv[3]) if len(sys.argv) > 3 else None
model, state, _ = init_df(model_base_dir="/tmp/claude-0/dfn3", log_level="ERROR", epoch=None)
sd = load_file("/tmp/claude-0/dfn3/model.safetensors")  # same weights as the checkpoint; asserted below
missing, unexpected = model.load_state_dict(sd, strict=False)
assert not missing, missing
model.eval()
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"],
                                 capture_output=True, check=True).stdout, np.float32).copy()
y = []
CH = 48000 * 60
for i in range(0, len(x), CH):   # minute-long blocks with 1 s overlap, crossfaded
    a = max(0, i - 48000); seg = torch.from_numpy(x[a:i + CH]).unsqueeze(0)
    out = enhance(model, state, seg, atten_lim_db=atten).squeeze(0).numpy()
    y.append((a, out))
res = np.zeros(len(x), np.float32); w = np.zeros(len(x), np.float32)
for a, out in y:
    n = len(out); win = np.ones(n, np.float32)
    if a > 0: win[:48000] = np.linspace(0, 1, 48000)
    res[a:a + n] += out * win; w[a:a + n] += win
res /= np.maximum(w, 1e-6)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "48000", "-ac", "1", "-i", "-", "-c:a", "pcm_f32le", dst],
               input=res.tobytes(), check=True)
print("enhanced", len(res) / 48000, "s")
