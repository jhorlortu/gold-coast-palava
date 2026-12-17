# Teacher-forced log-probability of alternative wordings against the audio (openai-whisper, large-v3-turbo).
import sys, json, torch, numpy as np, whisper
from whisper.tokenizer import get_tokenizer
m = whisper.load_model("turbo", device="cpu")
tok = get_tokenizer(True, language="en", task="transcribe")
pcm = np.fromfile("final16.pcm", np.int16).astype(np.float32) / 32768
def score(a, b, texts):
    seg = whisper.pad_or_trim(torch.from_numpy(pcm[int(a*16000):int(b*16000)]))
    mel = whisper.log_mel_spectrogram(seg, n_mels=m.dims.n_mels)
    with torch.no_grad():
        feats = m.embed_audio(mel[None])
        out = []
        for t in texts:
            ids = list(tok.sot_sequence_including_notimestamps) + tok.encode(" " + t) + [tok.eot]
            x = torch.tensor([ids]); lg = m.logits(x[:, :-1], feats).log_softmax(-1)[0]
            n0 = len(tok.sot_sequence_including_notimestamps)
            lp = sum(lg[i, ids[i + 1]].item() for i in range(n0 - 1, len(ids) - 1))
            out.append(lp)
    return out
if __name__ == "__main__":
    for a, b, texts in json.load(open(sys.argv[1])):
        s = score(a, b, texts); best = max(s)
        print(f"[{a:.1f}-{b:.1f}]"); [print(f"   {v - best:7.2f}  {t}") for v, t in zip(s, texts)]
