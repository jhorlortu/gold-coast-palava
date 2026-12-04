# Word diff: script (vo_script.txt) vs Whisper transcript of the cut VO. Prints every difference with its time.
import json, re, difflib, sys
tr = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "transcript_cut.json"))
W = [w for s in tr["segments"] for w in s["words"]]
NUM = {"19": "nineteen", "11": "eleven", "24th": "twentyfourth", "41": "fortyone", "100": "hundred", "400": "fourhundred",
       "500": "fivehundred", "20": "twenty", "8": "eight", "5": "five", "78": "seventyeight", "2000s": "twothousands",
       "130": "130", "1985": "1985"}
def norm(t):
    t = t.lower().replace("’", "'").replace("-", " ")
    out = []
    for x in re.findall(r"[a-z0-9$,']+", t):
        x = x.strip("',").replace(",", "")
        if not x: continue
        out.append(NUM.get(x, x))
    return out
script = [l for l in open("vo_script.txt") if not l.startswith("##")]
S = norm(" ".join(script))
S = " ".join(S).replace("twenty fourth", "twentyfourth").replace("forty one", "fortyone").replace("four hundred", "fourhundred") \
    .replace("five hundred", "fivehundred").replace("seventy eight", "seventyeight").replace("two thousands", "twothousands") \
    .replace("nineteen minutes", "nineteen minutes").replace("a hundred", "hundred").replace("one hundred", "hundred") \
    .replace("twenty seven", "27").replace("two thousand seven hundred dollars", "$2700").split()
T, TT = [], []
for w in W:
    for x in norm(w["w"]): T.append(x); TT.append(w["s"])
T2 = " ".join(T).replace("$2 700", "$2700").replace("a hundred", "hundred").split()
sm = difflib.SequenceMatcher(a=S, b=T, autojunk=False)
n = 0
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == "equal": continue
    t = TT[j1] if j1 < len(TT) else TT[-1]
    print(f"{t:7.2f}  {op:7}  script: {' '.join(S[i1:i2])!r:45}  heard: {' '.join(T[j1:j2])!r}"); n += 1
print("differences:", n)
