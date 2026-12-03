# The Special No. 3 voice master chain, shared by fit_eq.py and master_vo.py.
# Order: HPF -> matching EQ -> de-ess -> pre-gain (to ~-20 LUFS) -> 2 gentle compressors -> make-up -> light limiter -> 44.1 kHz.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
PRE_GAIN = 4.0      # sp4 dfn cut measures ~-24 LUFS; brings speech to ~-20 before the compressors

def eq(gains):
    g = gains or {"1000": 0.0}
    return "firequalizer=gain_entry='" + ";".join(f"entry({k},{v:.2f})" for k, v in sorted(g.items(), key=lambda x: float(x[0]))) + "':delay=0.05"

def chain(gains, makeup, resample=True):
    c = ("highpass=f=75:poles=2," + eq(gains) + ","
         "deesser=i=0.3:m=0.5:f=0.45:s=o,"
         f"volume={PRE_GAIN}dB,"
         "acompressor=threshold=-26dB:ratio=3.5:attack=2:release=90:knee=6:makeup=1,"     # peak control
         "acompressor=threshold=-20dB:ratio=1.8:attack=25:release=400:knee=8:makeup=1,"   # slow leveller (ride)
         f"volume={makeup:.2f}dB,alimiter=limit=-3.0dB:attack=3:release=80:level=false")
    if resample: c += ",aresample=44100:resampler=soxr:precision=28:dither_method=triangular"
    return c

def saved_gains():
    p = os.path.join(HERE, "..", "eq_gains_smooth.json")
    return json.load(open(p)) if os.path.exists(p) else {}
