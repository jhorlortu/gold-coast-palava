# list categories of files, or members of a category. usage: ccat.py File:X ... | Category:Y ...
import json, sys, time, urllib.request, urllib.parse
UA = {'User-Agent': 'GCP-video-research/1.0 (educational documentary; credits research)'}
def q(p):
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({**p, 'format': 'json'})
    for k in range(5):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
        except Exception as e: time.sleep(10 + 10 * k)
for t in sys.argv[1:]:
    if t.startswith('Category:'):
        r = q({'action': 'query', 'list': 'categorymembers', 'cmtitle': t, 'cmlimit': 500})
        print('##', t); [print('  ', m['title']) for m in r['query']['categorymembers']]
    else:
        r = q({'action': 'query', 'titles': t, 'prop': 'categories', 'cllimit': 50})
        for pg in r['query']['pages'].values(): print('##', t, [c['title'] for c in pg.get('categories', [])])
    time.sleep(4)
