# Download named Commons files (images as 1280 px thumbs; videos as the 720p/480p VP9 transcode), slowly, with
# author/licence metadata. usage: getfiles.py list.json outdir   (list: {key: "File name.ext"})
import json, re, sys, time, urllib.request, urllib.parse, os
L = json.load(open(sys.argv[1])); OUT = sys.argv[2]; UA = {'User-Agent': 'GCP-video-research/1.0 (credits research)'}
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=120).read()
        except Exception as e: err = e; time.sleep(10 + 15 * k)
    raise err
cf = f'{OUT}/CREDITS.json'; cred = json.load(open(cf)) if os.path.exists(cf) else {}
for key, fn in L.items():
    if key in cred: continue
    q = 'https://en.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': 'File:' + fn, 'prop': 'imageinfo|videoinfo', 'iiprop': 'extmetadata|url|size|mime', 'viprop': 'derivatives', 'iiurlwidth': 1280, 'format': 'json'})
    try: pg = list(json.loads(get(q))['query']['pages'].values())[0]; ii = pg['imageinfo'][0]
    except Exception as e: print(key, 'INFO FAIL', fn, e); time.sleep(10); continue
    md = {k: re.sub('<[^>]+>', '', v.get('value', '')).strip() for k, v in ii['extmetadata'].items() if k in ('Artist', 'LicenseShortName', 'ImageDescription', 'DateTimeOriginal', 'Credit')}
    if ii.get('mime', '').startswith(('video', 'application/ogg')):
        ders = (pg.get('videoinfo') or [{}])[0].get('derivatives', [])
        pick = [d for d in ders if 'vp9' in d.get('type', '') or '.webm' in d['src']]
        pick = sorted(pick, key=lambda d: abs((d.get('height') or 0) - 720))
        url = pick[0]['src'] if pick else ii['url']; ext = '.webm'
    else: url = ii.get('thumburl') or ii['url']; ext = '.jpg'
    try: data = get(url)
    except Exception as e: print(key, 'DOWNLOAD FAIL', e); time.sleep(20); continue
    open(f'{OUT}/{key}{ext}', 'wb').write(data)
    cred[key] = {'file': fn, 'page': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(fn.replace(' ', '_')), **md}
    json.dump(cred, open(cf, 'w'), indent=1, ensure_ascii=False)
    print(key, '|', md.get('LicenseShortName'), '|', md.get('Artist', '')[:40], '|', md.get('DateTimeOriginal', '')[:20], '|', len(data) // 1024, 'KB', flush=True); time.sleep(6)
