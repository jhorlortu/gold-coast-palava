# Fast Commons fetch without the rate-limited APIs: thumbnail URLs are computed from the md5 of the file name
# (upload.wikimedia.org/wikipedia/commons/thumb/a/ab/<name>/<w>px-<name>), standard widths only. wp: entries use the
# en.wikipedia REST summary for the lead image. Licence/author are filled later by credits8.py.
# usage: fetch2.py queue.json   queue: [[outdir, key, "File:Name.ext" | "wp:Article_Title"], ...]
import json, sys, time, os, hashlib, urllib.request, urllib.parse, re
UA = {'User-Agent': 'GCP-video-research/1.0 (educational documentary; credits research)'}
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
for out, key, src in json.load(open(sys.argv[1])):
    os.makedirs(out, exist_ok=True); cf = f'{out}/CREDITS.json'; cred = json.load(open(cf)) if os.path.exists(cf) else {}
    if os.path.exists(f'{out}/{key}.jpg'):
        continue
    try:
        extra = {}
        if src.startswith('wp:'):
            s = json.loads(get('https://en.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(src[3:])))
            im = (s.get('originalimage') or {}).get('source')
            if not im or '/wikipedia/commons/' not in im: print(key, 'NO FREE LEAD IMAGE', im, flush=True); time.sleep(4); continue
            fn = urllib.parse.unquote(re.search(r'/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/?]+)', im).group(1)); extra = {'person': src[3:], 'desc': s.get('description')}
        else: fn = src[5:]
        fn = fn.replace(' ', '_'); h = hashlib.md5(fn.encode()).hexdigest(); q = urllib.parse.quote(fn)
        base = f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/'
        tif = fn.lower().endswith(('.tif', '.tiff')); svg = fn.lower().endswith('.svg')
        data = None
        for w in (1280, 960, 500):
            tn = f'lossy-page1-{w}px-{q}.jpg' if tif else f'{w}px-{q}' + ('.png' if svg else '')
            try: data = get(base + tn); break
            except Exception as e:
                if '429' in str(e): time.sleep(2)
                time.sleep(3)
        if not data: data = get(f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}')
        open(f'{out}/{key}.jpg', 'wb').write(data)
        cred[key] = {'file': fn, 'page': 'https://commons.wikimedia.org/wiki/File:' + q, **extra}
        json.dump(cred, open(cf, 'w'), indent=1, ensure_ascii=False)
        print(key, '|', fn, '|', len(data) // 1024, 'KB', flush=True)
    except Exception as e: print(key, 'FAIL', src, e, flush=True)
    time.sleep(5)
print('ALLDONE', flush=True)
