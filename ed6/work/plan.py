# Master timeline for Gold Coast Palava, Edition 6 — "The Soul of a Nation".
# Cold open (the Nest, no music) -> COMBO1 -> "Chale, how the thing dey go?" -> segments with stings; Lead Story /
# Team Aside / Letters Page are headings. The voice is the approved master (src/vo_final.wav); each section plays as
# one continuous piece, except LISTENING BREAKS (client, Ed6: "generate identical and similar sounds … when specific
# music styles are mentioned so that we can get the experience"): the voice holds for a few seconds while the style
# just named plays up front. Music under the voice ("beds") follows the words that name each style. All music is
# original, synthesized in code (work/scripts/make_music6.py); never the real recordings.
import json, sys, numpy as np
sys.path.insert(0, "/home/user/gcp/ed6/work/scripts")
from cue import find
W = "/home/user/gcp/ed6/work"
R = json.load(open(f"{W}/edl_vo.json"))
SECS = {r["section"]: (r["out_start"] + 0.5, r["out_dur"]) for r in R if "out_start" in r}
GAP_AFTER = {"cold-open": "combo1", "welcome": "sting:Front Page", "front-page": "head:LEAD STORY", "lead-story": "sting:The Wire",
             "wire": "sting:The Palava Desk", "palava-desk": "sting:Then v Now", "then-v-now": "head:THE TEAM ASIDE",
             "team-aside": "sting:Editor's Note", "editors-note": "head:LETTERS PAGE", "letters": "sting:Dispatch", "dispatch": "outro"}
STING = {"Front Page": 5.04, "The Wire": 6.552, "The Palava Desk": 6.024, "Then v Now": 6.552, "Editor's Note": 5.04, "Dispatch": 7.032}
PRE, POST, HEAD = 0.8, 0.9, 1.6
COLD_IN, COMBO1, OUTRO, CREDITS = 0.4, 14.0, 17.0, 6.6

x = np.fromfile(f"{W}/vo16k.raw", np.int16).astype(np.float32)
db = 20 * np.log10(np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, "same")[::160] + 1e-9) + 1e-9)
def quiet_after(phrase):
    """the quietest 10 ms between the phrase's last word and the next word (a cut that never clips a sibilant)"""
    e = find(phrase)[1]; i0 = int((e + 0.04) * 100); i1 = i0 + 30
    return round((i0 + int(np.argmin(db[i0:i1]))) / 100, 3)

# (phrase the break follows, hold seconds, style, label) — the voice stops, the style plays up front
BREAKS = [("its jazz touch", 2.8, "highlife", "highlife"),
          ("locked by the next", 1.3, None, "padlock"),             # the padlock snaps; the music cuts dead; a held silence
          ("walked him to the cars", 2.8, "brass", "tarmac"),
          ("visibly moved", 2.4, "blues", "blackandblue"),
          ("song called Refrain", 2.2, "chanson", "lugano"),
          ("answer to Woodstock", 2.8, "soul", "woodstock"),
          ("phones and YouTube", 2.4, "azonto", "azonto"),
          ("Hallyu followed", 2.0, "kpop", "hallyu"),
          ("a name: Afrobeat", 3.0, "afrobeat", "afrobeat"),
          ("new radio show", 2.4, "afrobeats", "afrobeats"),
          ("the next begins", 6.4, "three", "listen")]              # Amo's test: shellac -> cassette -> phone -> together
SPLIT = {}
for ph, hold, style, lbl in BREAKS:
    t = quiet_after(ph); sec = next(k for k, (a, d) in SECS.items() if a <= t <= a + d)
    SPLIT.setdefault(sec, []).append((t, hold, lbl, style))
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
        T += 0.4; parts.append({"id": "outro", "kind": "outro", "T0": round(T, 3), "dur": OUTRO}); T += OUTRO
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
# Front Page sting, returns quietly under the Editor's Note, rises for COMBO2 (ending aligned to the outro's end).
ST_LEN_END = 387.30
c1 = P["combo1"]["T0"]; out_at = P["sting-front-page"]["T0"]; back_at = P["sting-editors-note"]["T0"] + PRE + 2.0
END = P["credits"]["T0"]; end_vo = P["outro"]["T0"]
seg2_src = ST_LEN_END - (END - back_at)
DUCK, QUIET = -21.0, -24.0
env = [(0, -60), (c1 - 0.05, -60), (c1, 0), (c1 + COMBO1 - 1.0, 0), (c1 + COMBO1 + 0.6, DUCK),
       (out_at - 2.5, DUCK), (out_at + 0.3, -60), (back_at, -60), (back_at + 2.5, QUIET), (end_vo - 0.5, QUIET),
       (end_vo + 2.5, 0), (end_vo + 10.0, 0), (END - 0.2, -60), (TOTAL, -60)]

# ---- music: beds under the words that name a style, breaks up front while the voice holds ----
BED, LOW = -23.0, -27.0     # under the voice (house rule: music must not compete with the narration)
M = []
def bed(style, t0, t1, db=BED, fi=1.0, fo=1.2, src=0.0):
    M.append({"style": style, "T": round(t0, 3), "len": round(t1 - t0, 3), "db": db, "fadein": fi, "fade": fo, "src": src})
# Lead Story: dance-band highlife under the story of the sound; a taste of Lagos swing and ballroom; back to highlife;
# it cuts DEAD on the padlock (script direction)
lead0 = P["lead-story"]["T0"]
bed("highlife", st("Highlife grew up") - 1.0, st("at a time when Lagos") + 0.3, fo=0.5)
bed("swing", st("at a time when Lagos") - 0.1, en("swing and ballroom") + 0.6, db=BED + 1, fi=0.4, fo=0.6)
pad = P["break-padlock"]["T0"]
bed("highlife", en("swing and ballroom") + 0.3, pad + 0.06, fi=0.6, fo=0.05, src=9.0)
b = P["break-highlife"]; bed("highlife", b["T0"] - 0.25, b["T0"] + b["dur"] + 0.7, db=-9, fi=0.25, fo=0.7, src=4.0)
# The Wire: the Tempos' brass on the tarmac; Achimota drums; a slow blues trumpet at the Opera Cinema; 1956 light orchestra
bed("brass", st("met him on the tarmac") - 0.4, P["break-tarmac"]["T0"], db=BED + 2, fo=0.3)
b = P["break-tarmac"]; bed("brass", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.8, db=-9, fi=0.1, fo=0.8, src=6.0)
bed("brass", en("walked him to the cars") + P["break-tarmac"]["dur"] + 0.3, en("Paramount club"), db=LOW, src=12.0)
bed("drums", st("At Achimota") - 0.3, en("way back") + 0.4, db=BED + 1)
bed("blues", st("at the Opera Cinema") - 0.2, P["break-blackandblue"]["T0"], db=BED, fo=0.3)
b = P["break-blackandblue"]; bed("blues", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.9, db=-10, fi=0.1, fo=0.9, src=8.0)
bed("chanson", st("on that same Thursday") - 0.3, P["break-lugano"]["T0"], db=BED, fo=0.3)
b = P["break-lugano"]; bed("chanson", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.8, db=-10, fi=0.1, fo=0.8, src=8.0)
# The Palava Desk: Soul to Soul — the soul revue, gospel at dawn; hiplife; Azonto; Afrobeats under round two
bed("soul", st("Wilson Pickett") - 0.4, en("after two in the morning") + 0.6, db=BED + 1)
bed("gospel", st("Voices of East Harlem") - 0.3, en("after the start") + 0.8, db=BED + 1)
b = P["break-woodstock"]; bed("soul", b["T0"] - 0.1, b["T0"] + b["dur"] + 0.8, db=-9, fi=0.15, fo=0.8, src=10.0)
bed("hiplife", st("hiplife rose") - 0.3, st("Azonto spread") + 0.2, db=BED + 1, fo=0.4)
bed("azonto", st("Azonto spread") - 0.1, P["break-azonto"]["T0"], db=BED + 1, fi=0.3, fo=0.2)
b = P["break-azonto"]; bed("azonto", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.8, db=-9, fi=0.1, fo=0.8, src=6.0)
bed("afrobeats", st("Round two") + 0.4, st("No verdict") + 0.2, db=LOW, fo=0.2)
# Then v Now: highlife on the UNESCO list; a burst of K-pop; the 1%: the trumpet line -> Afrobeat -> Afrobeats
bed("highlife", st("UNESCO inscribed") - 0.4, en("heritage of humanity") + 0.8, db=LOW, src=20.0)
bed("kpop", st("the wave the world") - 0.2, P["break-hallyu"]["T0"], db=BED, fi=0.4, fo=0.2)
b = P["break-hallyu"]; bed("kpop", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.7, db=-10, fi=0.1, fo=0.7, src=4.0)
bed("trumpet", st("Follow one trumpet line") - 0.2, st("Fela Kuti") - 0.2, db=BED + 1, fo=0.6)
bed("afrobeat", st("Fela Kuti") - 0.3, P["break-afrobeat"]["T0"], db=BED, fo=0.2)
b = P["break-afrobeat"]; bed("afrobeat", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.8, db=-9, fi=0.1, fo=0.8, src=10.0)
b = P["break-afrobeats"]; bed("afrobeats", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.8, db=-9, fi=0.1, fo=0.8, src=8.0)
bed("afrobeats", en("new radio show") + P["break-afrobeats"]["dur"] + 0.5, en("small thing") + 0.6, db=LOW, src=14.0)
# Team Aside: Amo's listening test — the three sources played in order of age, then together
b = P["break-listen"]; bed("three", b["T0"] - 0.05, b["T0"] + b["dur"] + 0.4, db=-9, fi=0.05, fo=0.4)

plan = {"total": TOTAL, "parts": parts, "music": M, "soundtrack": {
    "segments": [{"T0": c1, "src_in": 0, "src_out": out_at - c1 + 0.5}, {"T0": back_at, "src_in": round(seg2_src, 3), "src_out": ST_LEN_END}],
    "envelope_db": [(round(a, 3), b) for a, b in env]}}
json.dump(plan, open(f"{W}/timeline.json", "w"), indent=1)
for p in parts:
    if p["kind"] != "vo" or "~" not in p["id"]:
        print(f"{p['T0']:7.2f} +{p['dur']:6.2f}  {p['kind']:6} {p['id']}" + (f"  [{p.get('title', p.get('style', ''))}]" if p['kind'] in ('sting', 'head', 'break') else ""))
print(f"TOTAL {TOTAL:.2f}s = {int(TOTAL // 60)}:{TOTAL % 60:04.1f}   music cues: {len(M)}")
