import numpy as np, json
from faster_whisper import WhisperModel
db=np.load("rms_db.npy"); pcm=np.fromfile("vo16.pcm",np.int16).astype(np.float32)/32768
sp=db>-46
# speech runs, bridging gaps <0.30s
runs=[];i=0;n=len(sp)
while i<n:
    if sp[i]:
        j=i;last=i
        while j<n and j-last<30:
            if sp[j]: last=j
            j+=1
        runs.append([i/100,(last+1)/100]); i=last+1
    else: i+=1
runs=[r for r in runs if r[1]-r[0]>0.12]
# merge runs into chunks <=7s
ch=[]
for r in runs:
    if ch and r[0]-ch[-1][1]<0.45 and r[1]-ch[-1][0]<7: ch[-1][1]=r[1]
    else: ch.append(list(r))
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
out=[]
for a,b in ch:
    seg=pcm[int((a-0.1)*16000):int((b+0.15)*16000)]
    segs,_=m.transcribe(seg,language="en",word_timestamps=True,beam_size=5,condition_on_previous_text=False,vad_filter=False,
        initial_prompt="My people, what dey go on? Chale, we go crosh. Kofi, Aba, Amo, Kwame, Baaba, Onipa Enclave, Sandpiper Loop, Alhaji Ali Baba, Shehu Shagari, Ibadan, Kano, Aflao, Lomé, Kofi Abrefa Busia, Aliens Compliance Order, Upper Volta, Nigeriens, Nkrumah, Apollo 12, Pete Conrad, Alan Bean, Antigua and Barbuda, Saint Kitts and Nevis, Grenada, Afrobarometer, Kwame Nkrumah Circle, Idi Amin, Türkenkoffer, Guyanese Samsonite, Bunkpurugu, Half Assini, harmattan.")
    ws=[{"w":w.word.strip(),"s":round(a-0.1+w.start,2),"e":round(a-0.1+w.end,2),"p":round(w.probability,2)} for s in segs for w in s.words]
    t=" ".join(w["w"] for w in ws)
    out.append({"a":a,"b":b,"text":t,"words":ws})
    print(f"{a:8.2f}-{b:8.2f} | {t}",flush=True)
json.dump(out,open("phrases.json","w"),indent=0)
print("DONE")
