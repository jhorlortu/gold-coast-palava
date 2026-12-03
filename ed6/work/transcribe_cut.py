import json, sys, subprocess, numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
audio = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout, np.float32)
segs, _ = m.transcribe(audio, language="en", word_timestamps=True, beam_size=5, condition_on_previous_text=False,
    initial_prompt="Chale, Onipa Enclave, Kofi, Amo, Aba, Kwame, Tempos, E.T. Mensah, Ussher Town, Sekondi, Nkrumah, Ajax Bukana, Achimota, Moxon, Lugano, Lys Assia, Busia, Mosks, Kwaa Mensah, Reggie Rockstone, Azonto, Abrantee, Ice Prince, Opoku-Agyemang, Hallyu, Olaiya, Fela Kuti, Bunkpurugu, Half Assini, Menners, vim dey.")
R = {"segments": []}
for s in segs:
    R["segments"].append({"s": s.start, "e": s.end, "text": s.text, "words": [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2), "p": round(w.probability, 2)} for w in s.words]})
    print(f"{s.start:7.2f} {s.text}", flush=True)
json.dump(R, open(out, "w"), indent=0)
