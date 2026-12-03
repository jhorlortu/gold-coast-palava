# Long-term average spectrum of voiced frames, 1/3-octave bands, normalised at 1 kHz.
import numpy as np, subprocess, sys
B = [63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000]
def ltas(p, dur=300):
    x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-t",str(dur),"-i",p,"-ac","1","-ar","44100","-f","f32le","-"],capture_output=True).stdout,np.float32)
    N=4096; f=np.fft.rfftfreq(N,1/44100); S=np.zeros(len(f)); k=0
    for i in range(0,len(x)-N,N//2):
        fr=x[i:i+N]
        if np.sqrt(np.mean(fr**2))<10**(-40/20): continue
        S+=np.abs(np.fft.rfft(fr*np.hanning(N)))**2; k+=1
    S/=max(k,1)
    out=[]
    for b in B:
        m=(f>=b/2**(1/6))&(f<b*2**(1/6)); out.append(10*np.log10(S[m].mean()+1e-20))
    out=np.array(out); return out-out[B.index(1000)]
if __name__=="__main__":
    print("band   "+" ".join(f"{b:>6}" for b in B))
    for p in sys.argv[1:]:
        print(f"{p.split('/')[-1][:12]:12}"+" ".join(f"{v:6.1f}" for v in ltas(p)))
