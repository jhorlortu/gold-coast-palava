import json, sys, subprocess, numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
audio = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout, np.float32)
segs, _ = m.transcribe(audio, language="en", word_timestamps=True, beam_size=5, condition_on_previous_text=False,
    initial_prompt="Gold Coast Palava. Kofi, the Editor. The Nest, Onipa Enclave, Sandpiper Loop. Chale, how the thing dey go? This gbeker tee. The thing pain me oo. Akosombo, Volta, Kitson, Nkrumah, VALCO, Kaiser, Impregilo, Tema, St Barbara's, Mepe, Battor, Kpong, GRIDCo, Tamale, Kariba, Zambezi, Tonga, Kete Krachi, Notre-Dame, Indira Gandhi, Homi Bhabha, Mont Blanc, Hanoi, Beijing, Côte d'Ivoire, Baaba, Aba, Kwame, Amo, Bunkpurugu, Half Assini.")
R = {"segments": []}
for s in segs:
    R["segments"].append({"s": s.start, "e": s.end, "text": s.text, "words": [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2), "p": round(w.probability, 2)} for w in s.words]})
    print(f"{s.start:7.2f} {s.text}", flush=True)
json.dump(R, open(out, "w"), indent=0)
