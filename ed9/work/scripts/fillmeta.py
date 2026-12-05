# Fill missing licence/author in media/real/*/CREDITS.json via en.wikipedia's API (it serves Commons file metadata).
import json, re, glob, time, urllib.request, urllib.parse
UA = {'User-Agent': 'GCP-video-research/1.0 (educational documentary; credits research)'}
for cf in glob.glob('/home/user/gcp/ed9/media/real/*/CREDITS.json'):
    cred = json.load(open(cf)); ch = 0
    for k, v in cred.items():
        if v.get('LicenseShortName'): continue
        q = 'https://en.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'titles': 'File:' + v['file'], 'prop': 'imageinfo', 'iiprop': 'extmetadata', 'format': 'json'})
        try:
            ii = list(json.loads(urllib.request.urlopen(urllib.request.Request(q, headers=UA), timeout=60).read())['query']['pages'].values())[0]['imageinfo'][0]
            md = {kk: re.sub('<[^>]+>', '', vv.get('value', '')).strip() for kk, vv in ii['extmetadata'].items() if kk in ('Artist', 'LicenseShortName', 'ImageDescription', 'DateTimeOriginal', 'Credit')}
            v.update(md); v.pop('meta_error', None); ch += 1; print(k, '|', md.get('LicenseShortName'), '|', md.get('Artist', '')[:40])
        except Exception as e: print(k, 'FAIL', e)
        time.sleep(1.5)
    if ch: json.dump(cred, open(cf, 'w'), indent=1, ensure_ascii=False)
