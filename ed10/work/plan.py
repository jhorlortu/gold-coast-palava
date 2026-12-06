# Master timeline for Gold Coast Palava, Edition 10 — "The Gold in the River" (Season 1 finale).
# Cold open (the Nest, no music) -> COMBO1 -> "Chale, how the thing dey go?" -> segments with stings; Lead Story /
# Team Aside / Letters Page are headings. The voice is the approved master (src/vo_final.wav); each section plays as
# one continuous piece, except LISTENING BREAKS (client, Ed6: "generate identical and similar sounds … when specific
# music styles are mentioned so that we can get the experience"): the voice holds for a few seconds while the style
# just named plays up front. Music under the voice ("beds") follows the words that name each style. All music is
# original, synthesized in code (work/scripts/make_music6.py); never the real recordings.
import json, sys, numpy as np
sys.path.insert(0, "/home/user/gcp/ed10/work/scripts")
from cue import find
W = "/home/user/gcp/ed10/work"
R = json.load(open(f"{W}/edl_vo.json"))
SECS = {("cold-open" if r["section"] == "the-nest" else r["section"]): (r["out_start"] + 0.5, r["out_dur"]) for r in R if "out_start" in r}
GAP_AFTER = {"cold-open": "combo1", "welcome": "sting:Front Page", "front-page": "head:LEAD STORY", "lead-story": "sting:The Wire",
             "wire": "sting:The Palava Desk", "palava-desk": "sting:Then v Now", "then-v-now": "head:THE TEAM ASIDE",
             "team-aside": "sting:Editor's Note", "editors-note": "head:LETTERS PAGE", "letters": "sting:Dispatch", "dispatch": "outro"}
STING = {"Front Page": 5.04, "The Wire": 6.552, "The Palava Desk": 6.024, "Then v Now": 6.552, "Editor's Note": 5.04, "Dispatch": 7.032}
PRE, POST, HEAD = 0.8, 0.9, 1.6
COLD_IN, COMBO1, OUTRO, CREDITS = 0.4, 14.0, 17.0, 6.6
GALLERY = 15.0   # Ed10: the Nest team gallery (Canva portraits) between the Dispatch and the outro banner

x = np.fromfile(f"{W}/vo16k.raw", np.int16).astype(np.float32)
db = 20 * np.log10(np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, "same")[::160] + 1e-9) + 1e-9)
def quiet_after(phrase):
    """the quietest 10 ms between the phrase's last word and the next word (a cut that never clips a sibilant)"""
    e = find(phrase)[1]; i0 = int((e + 0.04) * 100); i1 = i0 + 30
    return round((i0 + int(np.argmin(db[i0:i1]))) / 100, 3)

# Ed10 (client: "suspenseful, sad and sorrowful instrumental with some pauses for audio high and lowering effects"):
# EMOTIONAL BREAKS — the voice holds after a key line while a swell (crescendo -> low hit + piano -> sigh) peaks in the
# pause, then falls back under the next words. (cut after phrase, hold s, name, swell)
SPLIT = {
 "lead-story": [(quiet_after("was open for business"), 2.6, "business", "swell-dark"), (quiet_after("now knows galamsey"), 2.6, "galamsey", "swell-dm")],
 "palava-desk": [(quiet_after("no verdict from this desk"), 2.2, "verdict", "swell-dark"), (quiet_after("the pits go quiet"), 2.2, "pits", "swell-bb")],
 "then-v-now": [(quiet_after("watching for years"), 3.0, "years", "swell-am"), (quiet_after("were worth more"), 3.0, "worth", "swell-dark"), (quiet_after("a glass of water"), 4.6, "glass", "swell-dm")],
 "team-aside": [(quiet_after("under the lake"), 2.6, "lake", "swell-bb")],
 "editors-note": [(quiet_after("it is just noise"), 2.6, "noise", "swell-dark"), (quiet_after("who gets up"), 4.2, "up", "swell-am")],
}
EDL = [{"id": k, "vo_in": round(a - 0.12, 3), "vo_out": round(a + d + 0.15, 3), "gap_after": GAP_AFTER[k]} for k, (a, d) in SECS.items()]
json.dump(EDL, open(f"{W}/edl.json", "w"), indent=1)

parts, T = [], COLD_IN
for k, sp in enumerate(EDL):
    cuts = [(sp["vo_in"], None)] + [(c, (hold, name, style)) for c, hold, name, style in sorted(SPLIT.get(sp["id"], []))]
    for j, (a, extra) in enumerate(cuts):
        b = cuts[j + 1][0] if j + 1 < len(cuts) else sp["vo_out"]
        if extra:
            parts.append({"id": f"break-{extra[1]}", "kind": "break", "T0": round(T, 3), "dur": extra[0], "style": extra[2]})
            T += extra[0]
        pid = sp["id"] if not extra else f"{sp['id']}~{extra[1]}"
        if b - a < 0.15: continue        # Ed10: a break after the section's last words — nothing left to play
        parts.append({"id": pid, "kind": "vo", "T0": round(T, 3), "dur": round(b - a, 3), "vo_in": round(a, 3), "vo_out": round(b, 3)})
        T += b - a
    g = sp["gap_after"]
    if g == "combo1":
        T += 0.5; parts.append({"id": "combo1", "kind": "intro", "T0": round(T, 3), "dur": COMBO1}); T += COMBO1
    elif g.startswith("sting:"):
        title = g[6:]; sd = STING[title]; gg = PRE + sd + POST
        parts.append({"id": f"sting-{EDL[k + 1]['id']}", "kind": "sting", "title": title, "T0": round(T, 3), "dur": gg, "sting_at": round(T + PRE, 3), "sting_dur": sd}); T += gg
    elif g.startswith("head:"):
        parts.append({"id": f"head-{EDL[k + 1]['id']}", "kind": "head", "title": g[5:], "T0": round(T, 3), "dur": HEAD}); T += HEAD
    elif g == "outro":
        T += 0.4; parts.append({"id": "gallery", "kind": "gallery", "T0": round(T, 3), "dur": GALLERY}); T += GALLERY
        parts.append({"id": "outro", "kind": "outro", "T0": round(T, 3), "dur": OUTRO}); T += OUTRO
        parts.append({"id": "credits", "kind": "credits", "T0": round(T, 3), "dur": CREDITS}); T += CREDITS
TOTAL = round(T, 3)
P = {p["id"]: p for p in parts}
VO = [p for p in parts if p["kind"] == "vo"]
def toT(t):
    for p in VO:
        if p["vo_in"] - 1e-6 <= t <= p["vo_out"] + 1e-6: return p["T0"] + t - p["vo_in"]
    raise ValueError(t)
st = lambda ph, after=0: toT(find(ph, after)[0])
en = lambda ph, after=0: toT(find(ph, after)[1])

# Soundtrack (Gonje theme): none under the cold open; plays from COMBO1, ducks under the welcome, leaves before the
# Front Page sting, returns quietly at the Letters Page (Ed10), rises for COMBO2 (ending aligned to the outro's end).
ST_LEN_END = 387.30
c1 = P["combo1"]["T0"]; out_at = P["sting-front-page"]["T0"]; back_at = P["head-letters"]["T0"] + 0.4   # Ed10: the score carries the Editor's Note; the theme returns at the Letters Page
END = P["credits"]["T0"]; end_vo = P["gallery"]["T0"]   # the theme rises under the team gallery and carries COMBO2
seg2_src = ST_LEN_END - (END - back_at)
DUCK, QUIET = -21.0, -24.0
env = [(0, -60), (c1 - 0.05, -60), (c1, 0), (c1 + COMBO1 - 1.0, 0), (c1 + COMBO1 + 0.6, DUCK),
       (out_at - 2.5, DUCK), (out_at + 0.3, -60), (back_at, -60), (back_at + 2.5, QUIET), (end_vo - 0.5, QUIET),
       (end_vo + 2.5, 0), (TOTAL, 0)]   # client (Ed10): the theme plays loud to its own natural ending, no fade-out

# ---- Ed10 score (work/scripts/make_score10.py, media/music): beds low under the voice, swells in the breaks ----
M = []
FLEN = {"sorrow": 128.0, "suspense": 96.0, "lament": 96.0, "history": 96.0, "swell-dm": 11.0, "swell-bb": 10.0, "swell-am": 12.0, "swell-dark": 10.0}
PEAK = {k: 0.55 * v for k, v in FLEN.items() if k.startswith("swell")}
def bed(style, t0, t1, db=-28.0, fi=2.5, fo=3.0, src=0.0):
    """a bed from t0 to t1; longer than the file -> chained pieces with 4 s overlaps"""
    L = FLEN[style]; t = t0; k = 0
    while t < t1 - 0.5:
        s0 = src if k == 0 else 6.0; seg = min(t1 - t, L - s0 - 0.2)
        M.append({"style": style, "T": round(t, 3), "len": round(seg, 3), "db": db, "fadein": fi if k == 0 else 4.0, "fade": fo if t + seg >= t1 - 0.01 else 4.0, "src": s0})
        t += seg - 4.0; k += 1
        if t + 4.0 >= t1: break
def swell(style, at, db=-9.0):
    """peak lands at `at` (start of the break): crescendo under the last words, sigh under the next"""
    T = at - PEAK[style] + 0.15
    M.append({"style": style, "T": round(T, 3), "len": FLEN[style], "db": db, "fadein": 0.05, "fade": 2.5, "src": 0.0})
for p in parts:
    if p["kind"] == "break": swell(p["style"], p["T0"])
sec = lambda k: (P[k]["T0"], P[k]["T0"] + P[k]["dur"]) if k in P else None
def span(sid):   # first piece start .. last piece end of a section (breaks included)
    ps = [p for p in parts if p["id"] == sid or p["id"].startswith(sid + "~") or (p["kind"] == "break" and False)]
    return ps[0]["T0"], ps[-1]["T0"] + ps[-1]["dur"]
L0, L1 = span("lead-story"); bed("history", L0 - 0.5, L1 + 1.0, -29)
W0, W1 = span("wire"); bed("suspense", W0 + 0.3, st("the world that year") - 0.5, -30); bed("history", st("the world that year") - 2.0, W1 + 0.8, -30, src=20.0)
D0, D1 = span("palava-desk"); bed("suspense", D0 + 0.5, D1 + 0.8, -30, src=30.0)
T0_, T1_ = span("then-v-now"); cal = st("look to california")
bed("lament", T0_ + 0.3, cal + 0.5, -29); bed("sorrow", cal - 2.5, T1_ + 1.0, -29)
A0, A1 = span("team-aside"); bed("sorrow", A0 + 0.3, A1 + 0.8, -29, src=40.0)
E0, E1 = span("editors-note"); bed("lament", P["sting-editors-note"]["T0"] + P["sting-editors-note"]["dur"] - 0.6, E1 + 1.5, -28, src=20.0)
import os


plan = {"total": TOTAL, "parts": parts, "music": M, "soundtrack": {
    "segments": [{"T0": c1, "src_in": 0, "src_out": out_at - c1 + 0.5}, {"T0": back_at, "src_in": round(seg2_src, 3), "src_out": ST_LEN_END + 0.6}],   # last note rings out by itself (track at -38 dB and falling)
    "envelope_db": [(round(a, 3), b) for a, b in env]}}
json.dump(plan, open(f"{W}/timeline.json", "w"), indent=1)
for p in parts:
    if p["kind"] != "vo" or "~" not in p["id"]:
        print(f"{p['T0']:7.2f} +{p['dur']:6.2f}  {p['kind']:6} {p['id']}" + (f"  [{p.get('title', p.get('style', ''))}]" if p['kind'] in ('sting', 'head', 'break') else ""))
print(f"TOTAL {TOTAL:.2f}s = {int(TOTAL // 60)}:{TOTAL % 60:04.1f}   music cues: {len(M)}")
