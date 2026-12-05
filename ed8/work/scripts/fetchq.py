# One slow queue for all Wikimedia fetches (the IP gets 429 on bursts). File URLs come from api.wikimedia.org
# (not rate-limited for us); downloads from upload.wikimedia.org; licence/author from the Commons API, retried later
# if it 429s. usage: fetchq.py queue.json   queue: [[outdir, key, "File:Name.ext" | "wp:Article_Title"], ...]
import json, re, sys, time, urllib.request, urllib.parse, os
UA = {'User-Agent': 'GCP-video-research/1.0 (educational documentary; credits research)'}
def get(u, tries=5):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
        except Exception as e:
            err = e
            if '404' in str(e): break
            time.sleep(20 + 30 * k)
    raise err
def meta(fn):
    q = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': 'File:' + fn, 'prop': 'imageinfo', 'iiprop': 'extmetadata', 'format': 'json'})
    ii = list(json.loads(get(q, 1))['query']['pages'].values())[0]['imageinfo'][0]
    return {k: re.sub('<[^>]+>', '', v.get('value', '')).strip() for k, v in ii['extmetadata'].items() if k in ('Artist', 'LicenseShortName', 'ImageDescription', 'DateTimeOriginal', 'Credit')}
for out, key, src in json.load(open(sys.argv[1])):
    os.makedirs(out, exist_ok=True); cf = f'{out}/CREDITS.json'; cred = json.load(open(cf)) if os.path.exists(cf) else {}
    if key in cred and any(os.path.exists(f'{out}/{key}{e}') for e in ('.jpg', '.png', '.webm')): continue
    try:
        extra = {}
        if src.startswith('wp:'):
            s = json.loads(get('https://en.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(src[3:])))
            im = (s.get('originalimage') or {}).get('source')
            if not im or '/wikipedia/commons/' not in im: print(key, 'NO FREE LEAD IMAGE', im, flush=True); time.sleep(15); continue
            fn = urllib.parse.unquote(re.search(r'/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/?]+)', im).group(1)); extra = {'person': src[3:], 'desc': s.get('description')}
            time.sleep(10)
        else: fn = src[5:]
        info = json.loads(get('https://api.wikimedia.org/core/v1/commons/file/' + urllib.parse.quote('File:' + fn)))
        orig = info['original']['url'].split('?')[0]
        if info['original']['mediatype'] == 'VIDEO' or fn.lower().endswith(('.ogv', '.webm')):
            base = orig.replace('/wikipedia/commons/', '/wikipedia/commons/transcoded/')
            data = None
            for r in ('720p.vp9.webm', '720p.webm', '480p.vp9.webm', '480p.webm'):
                try: data = get(f'{base}/{fn.replace(" ", "_")}.{r}', 2); break
                except Exception as e: time.sleep(15)
            ext = '.webm'
        else:
            w = 500 if 'flags' in out else 1280
            m = re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons/)([0-9a-f]/[0-9a-f]{2}/)([^/]+)$', orig)
            name = m.group(3); tn = (f'lossy-page1-{w}px-{name}.jpg' if name.lower().endswith(('.tif', '.tiff')) else f'{w}px-{name}' + ('.png' if name.lower().endswith('.svg') else ''))
            tw = info['original'].get('width') or 99999
            if tw <= w and not name.lower().endswith(('.svg', '.tif', '.tiff')):
                w = next((x for x in (960, 500, 330) if x < tw), None)
                if w: tn = f'{w}px-{name}' + ('.png' if name.lower().endswith('.svg') else '')
            url = f'{m.group(1)}thumb/{m.group(2)}{name}/{tn}' if w else orig
            data = get(url); ext = '.png' if 'flags' in out else '.jpg'
        if not data: raise Exception('no data')
        open(f'{out}/{key}{ext}', 'wb').write(data)
        time.sleep(12)
        try: md = meta(fn)
        except Exception as e: md = {'meta_error': str(e)}
        cred[key] = {'file': fn, 'page': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(fn.replace(' ', '_')), **extra, **md}
        json.dump(cred, open(cf, 'w'), indent=1, ensure_ascii=False)
        print(key, '|', md.get('LicenseShortName'), '|', md.get('Artist', '')[:40], '|', md.get('DateTimeOriginal', '')[:20], '|', fn, '|', len(data) // 1024, 'KB', flush=True)
    except Exception as e: print(key, 'FAIL', src, e, flush=True)
    time.sleep(15)
