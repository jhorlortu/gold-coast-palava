# Edition 10 (bass +3.0, client asked for a bit more bass) uses the Edition 6-8 voice master chain unchanged except PRE_GAIN. Edition 6 voice master chain (Special No. 4 chain + the client's Ed6 ask: "let the voice have the high end ... then
# balance it with some bass"). Order: HPF -> matching EQ toward the Edition 4 house voice (fit_eq.py) -> TONE (air shelf,
# a little presence, low-shelf warmth) -> de-ess -> pre-gain -> 2 gentle compressors -> make-up -> light limiter -> 44.1 kHz.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
PRE_GAIN = 2.3      # Ed10: dfn cut measures -22.3 LUFS; brings speech to ~-20 before the compressors
TONE = ("bass=g=3.0:f=120:w=0.6,"                    # warmth / body
        "equalizer=f=280:t=q:w=1.2:g=-1.0,"         # keep the low-mids clean so the bass lift does not turn boxy
        "equalizer=f=3800:t=q:w=0.9:g=1.5,"         # presence: consonants and diction
        "treble=g=5.5:f=9000:w=0.5")                # air: the "high end" sparkle (Ed9: +5.5, client asked again for more high end; Ed6-8 used +4)

def eq(gains):
    g = gains or {"1000": 0.0}
    return "firequalizer=gain_entry='" + ";".join(f"entry({k},{v:.2f})" for k, v in sorted(g.items(), key=lambda x: float(x[0]))) + "':delay=0.05"

def chain(gains, makeup, resample=True, tone=True):
    c = ("highpass=f=75:poles=2," + eq(gains) + "," + (TONE + "," if tone else "") +
         "deesser=i=0.35:m=0.5:f=0.5:s=o,"
         f"volume={PRE_GAIN}dB,"
         "acompressor=threshold=-26dB:ratio=3.5:attack=2:release=90:knee=6:makeup=1,"     # peak control
         "acompressor=threshold=-20dB:ratio=1.8:attack=25:release=400:knee=8:makeup=1,"   # slow leveller (ride)
         f"volume={makeup:.2f}dB,alimiter=limit=-3.0dB:attack=3:release=80:level=false")
    if resample:   # the main limiter overshoots after resampling (Ed6: -0.6 dBTP); a final 4x-oversampled safety limiter holds ~-1.3 dBTP
        c += (",aresample=176400:resampler=soxr:precision=28,alimiter=limit=-1.6dB:attack=1:release=60:level=false,"
              "aresample=44100:resampler=soxr:precision=28:dither_method=triangular")
    return c

def saved_gains():
    p = os.path.join(HERE, "..", "eq_gains_smooth.json")
    return json.load(open(p)) if os.path.exists(p) else {}
