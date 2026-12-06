# Word diff: script (vo_sections/*.txt) vs Whisper transcript of the cut VO. Numbers written as digits by Whisper are
# spelled out first so "1982" == "nineteen eighty two". Prints every difference with its time in the cut.
import json, re, difflib, sys, glob
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
ORD = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth', 'four': 'fourth', 'six': 'sixth', 'seven': 'seventh', 'eleven': 'eleventh', 'ten': 'tenth', 'twenty': 'twentieth', 'thirty': 'thirtieth', 'forty': 'fortieth', 'ninety': 'ninetieth', 'sixty': 'sixtieth', 'thirteen': 'thirteenth', 'nineteen': 'nineteenth', 'eighty': 'eightieth'}
def two(n): return [ONES[n]] if n < 20 else [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
def spell(n):
    if 1900 <= n < 2000: return two(n // 100) + two(n % 100)
    if 2000 <= n < 2010: return ['two', 'thousand'] + ([] if n == 2000 else two(n % 10))
    if 2010 <= n < 2100: return ['twenty'] + two(n % 100)
    if n >= 1000: return two(n // 1000) + ['thousand'] + (spell(n % 1000) if n % 1000 else [])
    if n >= 100: return two(n // 100) + ['hundred'] + (two(n % 100) if n % 100 else [])
    return two(n)
def norm(t):
    out = []
    t = t.lower().replace('’', "'").replace('-', ' ').replace('ô', 'o').replace('é', 'e').replace('ö', 'o').replace('50mb', '50 megabytes')
    for x in re.findall(r"[a-z0-9,']+", t):
        x = x.strip("',").replace(',', '')
        m = re.fullmatch(r'(\d+)(st|nd|rd|th)?', x)
        if m:
            w = spell(int(m.group(1)))
            if m.group(2): w[-1] = ORD.get(w[-1], w[-1] + 'th')
            out += w
        elif x: out.append(x)
    return out
S = norm(' '.join(open(f).read() for f in sorted(glob.glob('/home/user/gcp/ed10/work/vo_sections/*.txt'))))
W = [w for s in json.load(open(sys.argv[1]))['segments'] for w in s['words']]
T, TT = [], []
for w in W:
    for x in norm(w['w']): T.append(x); TT.append(w['s'])
sm = difflib.SequenceMatcher(a=S, b=T, autojunk=False)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == 'equal': continue
    t = TT[j1] if j1 < len(TT) else TT[-1]
    print(f"{int(t // 60)}:{t % 60:05.2f}  {op:7}  script: {' '.join(S[max(0,i1-2):i1])} [{' '.join(S[i1:i2])}]  heard: [{' '.join(T[j1:j2])}]")
print('script words', len(S), 'heard', len(T), 'ratio', round(sm.ratio(), 4))
