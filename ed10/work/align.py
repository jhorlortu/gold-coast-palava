# Edition 9 (from Ed6): transcript.json for cues and captions. The words come from the script AS SPOKEN (vo_spoken.txt:
# correct names and spellings), the times from Whisper on the mastered VO (transcript_raw.json, vo_final.wav time).
# difflib matches script tokens to Whisper tokens per section; unmatched words are interpolated between matched
# neighbours; any word start sitting in silence snaps to the next speech onset. Section spans come from edl_vo.json.
import json, re, difflib, numpy as np
W = "/home/user/gcp/ed10/work"
RAW = json.load(open(f"{W}/transcript_raw.json"))
WH = [w for s in RAW["segments"] for w in s["words"]]
R = json.load(open(f"{W}/edl_vo.json"))
SEC = [(r["section"], r["out_start"] + 0.5, r["out_start"] + 0.5 + r["out_dur"]) for r in R if "out_start" in r]
TXT, cur = {}, None
for l in open(f"{W}/vo_spoken.txt"):
    if l.startswith("# "): continue
    if l.startswith("## "): cur = l[3:].strip(); TXT[cur] = ""; continue
    if cur: TXT[cur] += " " + l.strip()
norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
NUMS = {"14": "fourteen", "10": "ten", "16th": "sixteenth", "70": "seventy", "4th": "fourth", "28th": "twentyeighth", "12th": "twelfth", "3rd": "third", "8th": "eighth",
        "34": "thirtyfour", "38": "thirtyeight", "6": "sixth", "21st": "twentyfirst", "69": "sixtynine", "89": "eightynine", "1": "one", "3": "three", "2": "two",
        "dankwa": "danquah", "nkroma": "nkrumah", "nkuma": "nkrumah", "baba": "baaba", "19": "nineteen", "11": "eleven", "24th": "twentyfourth", "41": "fortyone", "100": "hundred", "400": "fourhundred", "500": "fivehundred",
        "20": "twenty", "8": "eight", "5": "five", "78": "seventyeight", "2000s": "twothousands", "27": "twentyseven", "10th": "tenth", "23rd": "twentythird", "25th": "twentyfifth", "6th": "sixth", "14th": "fourteenth", "1st": "first", "50": "fifty", "50s": "fifties", "60s": "sixties", "90s": "nineties", "20th": "twentieth", "15": "fifteen", "100000": "hundredthousand", "2nd": "second", "8th": "eighth", "70": "seventy", "mb": "mb", "temples": "tempos", "amu": "amo", "abba": "aba", "fella": "fela", "olaya": "olaiya", "pallava": "palava", "palaver": "palava", "charlie": "chale", "1963": "1963", "kofi": "kofi", "22": "twentytwo", "24th": "twentyfourth", "29th": "twentyninth", "28th": "twentyeighth", "19th": "nineteenth", "5th": "fifth", "35": "thirtyfive", "61st": "sixtyfirst", "90th": "ninetieth", "89th": "eightyninth", "32": "thirtytwo", "44": "fortyfour", "9th": "ninth", "50mb": "fiftymegabytes", "11th": "eleventh", "266": "twosixsix", "kumase": "kumasi", "menes": "menners", "vimde": "vim", "mek": "make", "lettuce": "letters", "1874": "1874", "1896": "1896", "1897": "1897", "1989": "1989", "1884": "1884", "2017": "2017", "2025": "2025", "2026": "2026", "oboise": "obuasi", "oboase": "obuasi", "formena": "fomena", "baini": "biney", "chibi": "kyebi", "gallamsee": "galamsey", "license": "licence", "licenses": "licences", "center": "centre", "amu": "amo", "palaver": "palava", "50000": "fiftythousand", "60": "sixty", "17th": "seventeenth", "7th": "seventh", "30th": "thirtieth", "14th": "fourteenth", "1st": "first", "24th": "twentyfourth", "4": "four", "0": "nothing", "200": "twohundred", "202": "twohundred"}
def wnorm(x):
    k = norm(x); return NUMS.get(k, k)
p = np.fromfile(f"{W}/vo16k.raw", np.int16).astype(np.float32)
rms = np.sqrt(np.convolve(p ** 2, np.ones(160) / 160, "same")[::160] + 1e-9); thr = np.percentile(rms[rms > 1], 20) * 2.5
segs = []
for sid, a, b in SEC:
    toks = TXT[sid].split()
    wh = [w for w in WH if a - 0.6 <= w["s"] <= b + 0.2]
    sm = difflib.SequenceMatcher(None, [wnorm(t) for t in toks], [wnorm(w["w"]) for w in wh], autojunk=False)
    tim = [None] * len(toks); matched = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for q in range(i2 - i1): tim[i1 + q] = (wh[j1 + q]["s"], wh[j1 + q]["e"]); matched += 1
        elif tag == "replace" and j2 > j1:
            s0, e0 = wh[j1]["s"], wh[j2 - 1]["e"]; n = i2 - i1
            for q in range(n): tim[i1 + q] = (s0 + (e0 - s0) * q / n, s0 + (e0 - s0) * (q + 1) / n)
    known = [i for i, t in enumerate(tim) if t]
    for i in range(len(toks)):
        if tim[i]: continue
        lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
        t0 = tim[lo][1] if lo is not None else a; t1 = tim[hi][0] if hi is not None else b
        nl = lo if lo is not None else -1; nh = hi if hi is not None else len(toks); fr = (i - nl) / (nh - nl)
        s_ = t0 + (t1 - t0) * fr; tim[i] = (s_, s_ + max(0.12, (t1 - t0) / (nh - nl)))
    words = []
    for t, (s_, e_) in zip(toks, tim):
        s_ = max(a, min(s_, b - 0.05)); i = int(s_ * 100)
        if (rms[i:i + 12] < thr).all():
            j = i
            while j < len(rms) - 1 and rms[j] < thr and j < int(b * 100): j += 1
            s_ = j / 100 - 0.03
        words.append({"w": " " + t, "s": round(s_, 3), "e": round(max(e_, s_ + 0.08), 3), "p": 1.0})
    for k in range(1, len(words)):
        if words[k]["s"] < words[k - 1]["s"]: words[k]["s"] = words[k - 1]["s"] + 0.01
    segs.append({"start": words[0]["s"], "end": words[-1]["e"], "text": TXT[sid].strip(), "words": words})
    print(f"{sid:10} {len(toks):4} words, {matched} matched exactly ({100 * matched / len(toks):.0f}%)")
json.dump({"duration": RAW.get("duration", 713.87), "segments": segs}, open(f"{W}/transcript_aligned.json", "w"), indent=1)
json.dump({"duration": RAW.get("duration", 713.87), "segments": segs}, open(f"{W}/transcript.json", "w"), indent=1)
