import numpy as np, sys
pcm=np.fromfile("vo16.pcm",np.int16).astype(np.float32)
fr=160; rms=np.sqrt(np.convolve(pcm**2,np.ones(fr)/fr,"same")[::fr]+1e-9)
db=20*np.log10(rms/32768+1e-12)
np.save("rms_db.npy",db)
print("noise floor p10 %.1f  p50 %.1f p90 %.1f"%tuple(np.percentile(db,[10,50,90])))
a,b=float(sys.argv[1]),float(sys.argv[2]); thr=float(sys.argv[3]) if len(sys.argv)>3 else -45
sp=db>thr; runs=[];i=int(a*100)
while i<int(b*100):
    if sp[i]:
        j=i
        while j<int(b*100) and (sp[j:j+25].any()): j+=1
        runs.append((i/100,j/100)); i=j
    i+=1
for r in runs: print("%.2f-%.2f (%.2f)"%(r[0],r[1],r[1]-r[0]))
