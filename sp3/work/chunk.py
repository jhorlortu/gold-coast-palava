import numpy as np, sys
from faster_whisper import WhisperModel
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
pcm=np.fromfile("vo16.pcm",np.int16).astype(np.float32)/32768
for spec in sys.argv[1:]:
    a,b=map(float,spec.split(":"))
    segs,_=m.transcribe(pcm[int(a*16000):int(b*16000)],language="en",word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    print("==",spec)
    for s in segs: print(" ".join(f"{w.word.strip()}@{a+w.start:.2f}" for w in s.words))
