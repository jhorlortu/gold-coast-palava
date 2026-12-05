import json, sys, time
import numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
t0 = time.time()
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
audio = np.fromfile(src, dtype=np.int16).astype(np.float32) / 32768.0
segs, info = model.transcribe(audio, language="en", word_timestamps=True, vad_filter=False, condition_on_previous_text=False, beam_size=5,
                              initial_prompt="Gold Coast Palava. Kofi, the Editor. The Nest, Onipa Enclave, Sandpiper Loop. My squad, how you dey? Chale, the thing pain me oo. Menners, vim dey. Black Stars, Côte d'Ivoire, The Gambia, Somalia, Banjul, Comoros, Mozambique, Otto Addo, Chris Hughton, Carlos Queiroz, Kim Lars Björkegren, Opoku Nti, George Alhassan, Ali Al-Beshari, Muammar Gaddafi, Benghazi, Tripoli, Rawlings, South Georgia, Leith, Falklands, Ohene Djan, Real Republikans, Nkrumah, Emerse Faé, Kwame, Aba, Baaba, Amo, Bunkpurugu, Half Assini, Kumasi, Dakar, Luanda, Bata.")
res = []
for s in segs:
    res.append({"start": s.start, "end": s.end, "text": s.text.strip(),
                "words": [{"w": w.word, "s": w.start, "e": w.end, "p": w.probability} for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text.strip()}", flush=True)
json.dump({"duration": info.duration, "segments": res}, open(out, "w"), indent=1)
print(f"done in {time.time()-t0:.0f}s", flush=True)
