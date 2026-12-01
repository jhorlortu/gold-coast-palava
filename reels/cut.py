# Reel cutter: picks voice lines by phrase from an edition's transcript, cuts them at the quietest point next to
# the words, lays them on a tight social-reel timeline (short gaps, inserted beats) and writes caption phrases.
# usage: python3 -I cut.py <reel dir with spec.json>   -> reel.json (+ voice.wav)
import json, re, subprocess, sys, os
import numpy as np
D = sys.argv[1]; S = json.load(open(f"{D}/spec.json"))
TR = json.load(open(S["transcript"])); WD = [w for sg in TR["segments"] for w in sg["words"]]
for w in WD: w["w"] = w["w"].strip()
# glue split numbers/contractions back on ("10" ",000." -> "10,000.")
_m = []
for w in WD:
    if _m and w["w"][:1] in ",'.%" and len(w["w"]) > 1 and w["s"] - _m[-1]["e"] < 0.15: _m[-1] = {**_m[-1], "w": _m[-1]["w"] + w["w"], "e": w["e"]}
    else: _m.append(w)
WD = _m
norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
NW = [norm(w["w"]) for w in WD]
# spelling fixes from the edition's subtitle script (FIX = [...] block only)
src = open(S["subs"]).read(); i = src.index("FIX = ["); j = src.index("]\n", i) + 1
ns = {"re": re}; exec(src[i:j], ns); FIX = ns["FIX"] + [tuple(x) for x in S.get("fix_extra", [])]
def fix(s):
    for a, b in FIX: s = re.sub(a, b, s)
    return s
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", S["vo"], "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout, np.int16).astype(np.float32)
def quiet(a, b):
    i0, i1 = int(a * 16000), int(b * 16000); best, bt = 1e18, (a + b) / 2
    for k in range(i0, max(i0 + 1, i1 - 320), 80):
        e = float(np.mean(pcm[k:k + 320] ** 2))
        if e < best: best, bt = e, (k + 160) / 16000
    return round(bt, 3)
# energy in 10 ms frames, for silence-based cuts
_E = 20 * np.log10(np.sqrt(np.convolve(pcm ** 2, np.ones(160) / 160, "same")[::160] + 1e-9) / 32768)
SIL_DB, SIL_RUN = -46.0, 8          # silence: below -46 dBFS for >= 80 ms
def _silent(i): return (_E[max(0, i):i + SIL_RUN] < SIL_DB).all()
def _runs(a, b):
    """silence runs (>= 80 ms below SIL_DB) inside [a, b] seconds, as (start, end) frame indices"""
    out, i, i1 = [], max(0, int(a * 100)), int(b * 100)
    while i < i1:
        if _E[i] < SIL_DB:
            j = i
            while j < len(_E) and _E[j] < SIL_DB: j += 1
            if j - i >= SIL_RUN: out.append((i, j))
            i = j
        else: i += 1
    return out
def sil_in(t):
    """start of a line: the end of the real pause nearest the first word's start (word times can be off), -40 ms of room"""
    r = _runs(t - 0.8, t + 1.0)
    late = [q for q in r if q[1] / 100 >= t - 0.15]          # the pause that ends at (or after) the word's start
    if late or r:
        i, j = min(late or r, key=lambda q: abs(q[1] / 100 - t)); return round(max(i, j - 4) / 100, 3)
    k = int((t - 0.3) * 100) + int(np.argmin(_E[int((t - 0.3) * 100):int((t + 0.05) * 100)]))   # no pause: deepest dip between words
    if _E[k] < -30: return round(k / 100, 3)
    raise SystemExit(f"no silence before {t:.2f}: pick a line that starts after a pause")
def sil_out(t):
    """end of a line: the start of the real pause nearest the last word's end, +60 ms of room"""
    r = _runs(t - 0.6, t + 1.0)
    if r:
        i, j = min(r, key=lambda q: abs(q[0] / 100 - t)); return round(min(j, i + 6) / 100, 3)
    k = int((t - 0.1) * 100) + int(np.argmin(_E[int((t - 0.1) * 100):int((t + 0.3) * 100)]))
    if _E[k] < -30: return round(k / 100, 3)
    raise SystemExit(f"no silence after {t:.2f}: pick a line that ends at a pause")
def find(phrase, after=0.0):
    t = [norm(x) for x in phrase.split() if norm(x)]
    for k in range(len(WD)):
        if WD[k]["s"] >= after - 0.01 and NW[k:k + len(t)] == t: return k, k + len(t) - 1
    raise SystemExit(f"not found: {phrase!r} after {after}")
T, pieces, beats, caps = S.get("lead_in", 0.25), [], [], []
for it in S["items"]:
    if "beat" in it:
        beats.append({"id": it["id"], "kind": it["beat"], "T0": round(T, 3), "dur": it["dur"]}); T += it["dur"]; continue
    a0, _ = find(it["vo"][0], it.get("near", 0)); _, b1 = find(it["vo"][1], WD[a0]["s"])
    prev_e = WD[a0 - 1]["e"] if a0 else 0; nxt_s = WD[b1 + 1]["s"] if b1 + 1 < len(WD) else WD[b1]["e"] + 0.4
    LL = S.get("cap_lead", 0.0)
    if S.get("cut") == "silence":
        # Special No. 3: cut in the REAL silence around the line (energy, not word timestamps), so a piece never
        # carries the tail of the previous word or loses the end of its own last word.
        vin, vout = sil_in(WD[a0]["s"]), sil_out(WD[b1]["e"])
    else:
        vin = quiet(WD[a0]["s"] - 0.25 - 2 * S.get("cap_lead", 0.0), WD[a0]["s"] - 0.01)
        vout = quiet(WD[b1]["e"] + 0.01 - LL, max(min(nxt_s, WD[b1]["e"] + 0.3), WD[b1]["e"] + 0.05) + LL) if (nxt_s - WD[b1]["e"] > 0.04 or LL) else WD[b1]["e"]
    p = {"id": it["id"], "kind": "vo", "T0": round(T, 3), "vo_in": round(vin, 3), "vo_out": round(vout, 3), "dur": round(vout - vin, 3)}
    pieces.append(p)
    # captions: fix spellings on the whole line, align fixed words back to spoken times, then cut into phrases
    import difflib
    ws = WD[a0:b1 + 1]
    fx = fix(" ".join(w["w"] for w in ws)).split(); fx[0] = fx[0][:1].upper() + fx[0][1:]
    sm = difflib.SequenceMatcher(None, [norm(w["w"]) for w in ws], [norm(x) for x in fx], autojunk=False)
    tim = [None] * len(fx)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        for q in range(j2 - j1):
            src_i = min(i1 + (q * max(1, i2 - i1)) // max(1, j2 - j1), max(i1, i2 - 1)) if i2 > i1 else max(0, i1 - 1)
            tim[j1 + q] = (ws[src_i]["s"], ws[min(src_i, len(ws) - 1)]["e"])
    toks = [{"w": x, "s": t[0], "e": t[1]} for x, t in zip(fx, tim)]
    cur = []
    def flush():
        if not cur: return
        L = S.get("cap_lead", 0.0)   # Whisper starts run late on some recordings (Special No. 1: ~0.38 s)
        caps.append({"T0": round(max(T - 0.05, T + cur[0]["s"] - vin - L), 3), "T1": round(T + cur[-1]["e"] - vin - L, 3), "words": [{"w": w["w"], "t": round(max(T - 0.05, T + w["s"] - vin - L), 3)} for w in cur]}); cur.clear()
    for w in toks:
        if cur and (len(cur) >= 4 or len(" ".join(x["w"] for x in cur + [w])) > 22): flush()
        cur.append(w)
        if w["w"][-1:] in ".,?!;:": flush()
    flush()
    T += p["dur"] + it.get("gap", S.get("gap", 0.35))
total = round(T + S.get("tail", 0.0), 3)
# captions hold until the next one starts (max 0.6 s after the last word)
for a, b in zip(caps, caps[1:]): a["T1"] = round(min(b["T0"], a["T1"] + 0.6), 3)
caps[-1]["T1"] = round(caps[-1]["T1"] + 0.6, 3)
json.dump({"total": total, "pieces": pieces, "beats": beats, "captions": caps}, open(f"{D}/reel.json", "w"), indent=1)
for p in pieces + beats: print(f"{p['T0']:7.2f} +{p['dur']:5.2f} {p['id']}")
print(f"TOTAL {total:.1f}s = {int(total // 60)}:{total % 60:04.1f}, {len(caps)} caption phrases")
