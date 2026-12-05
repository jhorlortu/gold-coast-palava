# Commons file search: prints top hits per query. usage: csearch.py "q1" "q2" ...
import json, sys, time, urllib.request, urllib.parse
UA = {'User-Agent': 'GCP-video-research/1.0 (educational documentary; credits research)'}
for q in sys.argv[1:]:
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action':'query','list':'search','srsearch':q,'srnamespace':6,'srlimit':12,'format':'json'})
    for k in range(4):
        try: r = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()); break
        except Exception as e: print('ERR', e); time.sleep(15)
    else: continue
    print('##', q)
    for h in r['query']['search']: print('  ', h['title'])
    time.sleep(3)
