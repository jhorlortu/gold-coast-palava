import json,sys
P=json.load(open('phrases.json'))
a,b=float(sys.argv[1]),float(sys.argv[2])
for p in P:
    if p['b']>=a and p['a']<=b:
        print(' '.join(f"{w['w']}[{w['s']:.2f}-{w['e']:.2f}|{w['p']}]" for w in p['words']))
