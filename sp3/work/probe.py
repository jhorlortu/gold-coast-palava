import numpy as np, sys
from faster_whisper import WhisperModel
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
pcm=np.fromfile("vo16.pcm",np.int16).astype(np.float32)/32768
a,b=float(sys.argv[1]),float(sys.argv[2])
for p in sys.argv[3:]:
    segs,_=m.transcribe(pcm[int(a*16000):int(b*16000)],language="en",word_timestamps=True,beam_size=5,initial_prompt=p)
    print("PROMPT",p[:40]); [print(" ".join(f"{w.word.strip()}({w.probability:.2f})" for w in s.words)) for s in segs]
