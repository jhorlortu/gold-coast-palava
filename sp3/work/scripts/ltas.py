# Long-term average spectrum (speech frames only) in 1/3-octave bands, for matching EQ to a reference voice.
import sys, subprocess, numpy as np
def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",p,"-ac","1","-ar","44100","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
def ltas(x):
    n=4096; hop=2048; win=np.hanning(n); P=[]
    fr_rms=np.array([np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,len(x)-n,hop)])
    thr=fr_rms.max()*10**(-50/20)                       # every frame except near-silence; mean of power spectra = energy-weighted
    for k,i in enumerate(range(0,len(x)-n,hop)):
        f=x[i:i+n]
        if fr_rms[k]<thr: continue
        P.append(np.abs(np.fft.rfft(f*win))**2)
    P=np.mean(P,0); fr=np.fft.rfftfreq(n,1/44100)
    cs=[50*2**(k/3) for k in range(0,29)]
    return cs,[10*np.log10(P[(fr>=c/2**(1/6))&(fr<c*2**(1/6))].mean()+1e-20) for c in cs]
cs,a=ltas(load(sys.argv[1])); _,b=ltas(load(sys.argv[2]))
a=np.array(a); b=np.array(b); band=(np.array(cs)>300)&(np.array(cs)<3000)
a-=a[band].mean(); b-=b[band].mean()
print(" Hz     ours   ref   ref-ours")
for c,x,y in zip(cs,a,b): print(f"{c:7.0f} {x:6.1f} {y:6.1f} {y-x:6.1f}")
