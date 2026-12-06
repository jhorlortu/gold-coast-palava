# find(phrase) -> (start of first word, end of last word) in master (vo_final) time
import json, re
TR = json.load(open("/home/user/gcp/ed10/work/transcript.json")); WD = [w for s in TR["segments"] for w in s["words"]]
nm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
def find(ph, after=0):
    t = [nm(x) for x in ph.split() if nm(x)]
    for i in range(len(WD)):
        if WD[i]["s"] < after: continue
        if all(i + k < len(WD) and nm(WD[i + k]["w"]) == t[k] for k in range(len(t))): return WD[i]["s"], WD[i + len(t) - 1]["e"]
    raise KeyError(ph)
if __name__ == "__main__":
    import sys
    for ph in sys.argv[1:]: print(f"{find(ph)[0]:8.2f} {find(ph)[1]:8.2f}  {ph}")
