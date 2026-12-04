# Lead image of each person's Wikipedia article (curated identity), Commons-hosted only (free licence), 960 px thumb,
# plus author/licence from imageinfo extmetadata. Writes media/real/people/<key>.jpg and CREDITS.json.
import json, re, sys, time, urllib.request, urllib.parse, os
OUT = '/home/user/gcp/ed6/media/real/people'; UA = {'User-Agent': 'GCP-video-research/1.0 (credits research)'}
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
        except Exception as e: err = e; time.sleep(10 + 15 * k)
    raise err
people = json.load(open(sys.argv[1]))
cred = json.load(open(f'{OUT}/CREDITS.json')) if os.path.exists(f'{OUT}/CREDITS.json') else {}
for key, title in people.items():
    if key in cred and os.path.exists(f'{OUT}/{key}.jpg'): continue
    try:
        s = json.loads(get('https://en.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(title)))
    except Exception as e: print(key, 'NO PAGE', e); continue
    im = (s.get('originalimage') or {}).get('source')
    if not im: print(key, 'NO IMAGE', s.get('description')); continue
    if '/wikipedia/commons/' not in im: print(key, 'NON-FREE (en-only)', im); continue
    fn = urllib.parse.unquote(re.search(r'/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/?]+)', im).group(1))
    q = 'https://en.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': 'File:' + fn, 'prop': 'imageinfo', 'iiprop': 'extmetadata|url|size', 'iiurlwidth': 960, 'format': 'json'})
    try: ii = list(json.loads(get(q))['query']['pages'].values())[0]['imageinfo'][0]
    except Exception as e: print(key, 'INFO FAIL', e); continue
    md = {k: re.sub('<[^>]+>', '', v.get('value', '')).strip() for k, v in ii['extmetadata'].items() if k in ('Artist', 'LicenseShortName', 'ImageDescription', 'DateTimeOriginal', 'Credit')}
    url = ii.get('thumburl') or ii['url']
    if fn.lower().endswith(('.svg', '.tif', '.tiff')) or True: pass
    try: data = get(url)
    except Exception as e: print(key, 'DOWNLOAD FAIL', e); time.sleep(20); continue
    open(f'{OUT}/{key}.jpg', 'wb').write(data)
    cred[key] = {'person': title, 'file': fn, 'page': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(fn), 'desc': s.get('description'), **md}
    print(key, '|', fn, '|', md.get('LicenseShortName'), '|', md.get('Artist', '')[:50], '|', md.get('DateTimeOriginal', '')[:20]); time.sleep(6); json.dump(cred, open(f'{OUT}/CREDITS.json', 'w'), indent=1, ensure_ascii=False)
json.dump(cred, open(f'{OUT}/CREDITS.json', 'w'), indent=1, ensure_ascii=False)
