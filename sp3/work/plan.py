# Master timeline for Gold Coast Palava Special No. 3 — "One For Eight: The Accra Love Affair That Cracked the CIA".
# Cold open (phone lights up, no music) -> INTRO1 + COMBO1 -> "Chale, how the thing dey go?" -> six questions, each
# opened by its pinned card -> Kwame's "Who won?" beat -> the verdict -> the chat signs off -> closing line ->
# COMBO2 (closing montage on the soundtrack's ending) -> COMBO3 (the colophon, in silence).
# The voice is the approved master (src/vo_final.wav); each section plays as one continuous piece (pauses are the
# edit's own, so no pauses are added inside a section).
import json
W = "/home/user/gcp/sp3/work"
R = json.load(open(f"{W}/edl_vo.json"))
SECS = {r["section"]: (r["out_start"] + 0.5, r["out_dur"]) for r in R if "out_start" in r}
GAP_AFTER = {"cold-open": "combo1", "welcome": "pin:q1", "q1": "pin:q2", "q2": "pin:q3", "q3": "pin:q4", "q4": "pin:q5",
             "q5": "pin:q6", "q6": "beat:whowon", "verdict": "signoff", "close": "outro"}
EDL = [{"id": k, "vo_in": round(a - 0.12, 3), "vo_out": round(a + d + 0.15, 3), "gap_after": GAP_AFTER[k]} for k, (a, d) in SECS.items()]
json.dump(EDL, open(f"{W}/edl.json", "w"), indent=1)

COLD_IN = 1.4      # black, the phone lights up with a notification, then the voice
COMBO1 = 14.0      # INTRO1 (0-7 s) + COMBO1 (7-14 s)
PIN = 4.2          # a pinned question card lands, holds, swipes away
BEAT = 3.0         # Kwame types "Ok Editor. Straight answer. Who won?" — the stamp thumps before the verdict
SIGNOFF = 5.2      # the chat signs off (Aba, Kofi, four 🙏🏾), the phone drops away
OUTRO = 17.0       # COMBO2
CREDITS = 5.8      # COMBO3, in silence

parts, T = [], COLD_IN
for sp in EDL:
    d = round(sp["vo_out"] - sp["vo_in"], 3)
    parts.append({"id": sp["id"], "kind": "vo", "T0": round(T, 3), "dur": d, "vo_in": sp["vo_in"], "vo_out": sp["vo_out"]}); T += d
    g = sp["gap_after"]
    if g == "combo1":
        T += 0.5; parts.append({"id": "combo1", "kind": "intro", "T0": round(T, 3), "dur": COMBO1}); T += COMBO1 + 0.3
    elif g.startswith("pin:"):
        T += 0.4; parts.append({"id": f"pin-{g[4:]}", "kind": "pin", "T0": round(T, 3), "dur": PIN}); T += PIN
    elif g.startswith("beat:"):
        T += 0.3; parts.append({"id": g[5:], "kind": "gap", "T0": round(T, 3), "dur": BEAT}); T += BEAT
    elif g == "signoff":
        T += 0.4; parts.append({"id": "signoff", "kind": "gap", "T0": round(T, 3), "dur": SIGNOFF}); T += SIGNOFF
    elif g == "outro":
        T += 0.5; parts.append({"id": "outro", "kind": "outro", "T0": round(T, 3), "dur": OUTRO}); T += OUTRO
        parts.append({"id": "credits", "kind": "credits", "T0": round(T, 3), "dur": CREDITS}); T += CREDITS
TOTAL = round(T, 3)
P = {p["id"]: p for p in parts}

# Soundtrack: none under the cold open; plays from INTRO1, ducks under the welcome, leaves before the first pinned
# card, returns quietly under the verdict, rises for COMBO2 (its ending aligned to the outro's end), COMBO3 in silence.
ST_LEN_END = 387.30
c1 = P["combo1"]["T0"]; out_at = P["pin-q1"]["T0"]; back_at = P["verdict"]["T0"] + 1.0
END = P["credits"]["T0"]; end_vo = P["outro"]["T0"]
seg2_src = ST_LEN_END - (END - back_at)
DUCK, QUIET = -21.0, -24.0
env = [(0, -60), (c1 - 0.05, -60), (c1, 0), (c1 + COMBO1 - 1.0, 0), (c1 + COMBO1 + 0.6, DUCK),
       (out_at - 2.0, DUCK), (out_at + 0.6, -60), (back_at, -60), (back_at + 2.5, QUIET), (end_vo - 0.5, QUIET),
       (end_vo + 2.5, 0), (end_vo + 10.0, 0), (END - 0.2, -60), (TOTAL, -60)]
plan = {"total": TOTAL, "parts": parts, "soundtrack": {
    "segments": [{"T0": c1, "src_in": 0, "src_out": round(out_at - c1 + 1.0, 3)}, {"T0": back_at, "src_in": round(seg2_src, 3), "src_out": ST_LEN_END}],
    "envelope_db": [(round(a, 3), b) for a, b in env]}}
json.dump(plan, open(f"{W}/timeline.json", "w"), indent=1)
for p in parts: print(f"{p['T0']:7.2f} +{p['dur']:6.2f}  {p['kind']:7} {p['id']}")
print(f"TOTAL {TOTAL:.2f}s = {int(TOTAL // 60)}:{TOTAL % 60:04.1f}")

# Suspense score (scripts/make_score.py): drone + clock under the cold open, a bed per question, a riser into a hit
# on every pinned card and on the "Who won?" beat. The Gonje theme keeps its own slots.
MOOD = {"q1": "tense", "q2": "dark", "q3": "tense", "q4": "dark", "q5": "tense", "q6": "dark"}
score, spec = [], [["cold", "cold", round(P["combo1"]["T0"] + 0.5, 2)]]
score.append({"file": f"{W}/score/cold.wav", "T": 0.0, "db": -17, "len": round(P["combo1"]["T0"] + 0.4, 3), "fadein": 1.0, "fade": 1.2})
for q, mood in MOOD.items():
    a = P[q]["T0"]; nxt = [p for p in parts if p["T0"] > a + 1 and p["kind"] in ("pin", "gap", "outro")][0]; b = nxt["T0"] + 0.6
    spec.append([q, mood, round(b - a + 0.5, 2)])
    score.append({"file": f"{W}/score/{q}.wav", "T": round(a - 0.2, 3), "db": -21, "len": round(b - a + 0.2, 3), "fadein": 2.5, "fade": 2.0})
for p in parts:
    if p["kind"] == "pin" or p["id"] == "whowon":
        hit = p["T0"] + (1.35 if p["kind"] == "pin" else 1.9)
        score.append({"file": f"{W}/score/riser.wav", "T": round(hit - 3.0, 3), "db": -14, "len": 3.0, "fadein": 0.5, "fade": 0.1})
        score.append({"file": f"{W}/score/hit.wav", "T": round(hit, 3), "db": -10, "len": 2.8, "fadein": 0.01, "fade": 1.6})
json.dump(score, open(f"{W}/score_cues.json", "w"), indent=1)
json.dump(spec, open(f"{W}/score_spec.json", "w"))
print("score:", len(score), "cues")
