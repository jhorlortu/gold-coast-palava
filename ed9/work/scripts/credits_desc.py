# Writes ed9/YouTube_description_credits.txt (Ed8 format). Photo credits only for real images the built sections use.
import json, glob, os, re, urllib.parse
R = '/home/user/gcp/ed9/media/real'; B = '/home/user/gcp/ed9/build/hf'
html = ''.join(open(f).read() for f in glob.glob(f'{B}/*/index.html'))
html = urllib.parse.unquote(html)
LABEL = json.load(open('/home/user/gcp/ed9/work/photo_labels.json'))
used = []; seen = set(); sup = []
for d in ('people', 'places', 'clips', 'flags'):
    cf = f'{R}/{d}/CREDITS.json'
    if not os.path.exists(cf): continue
    for k, v in json.load(open(cf)).items():
        if not re.search(rf'assets/m\d+-{re.escape(k)}\.(jpg|png|mp4)', html): continue
        if d == 'flags' or k in seen or v.get('file') in seen: continue
        seen.add(k); seen.add(v.get('file'))
        if v.get('supplied'): sup.append(LABEL.get(k, k)); continue
        lic = v.get('LicenseShortName') or '?'; art = re.sub(r'\s+', ' ', v.get('Artist') or 'Unknown author').strip(); art = re.sub(r'^(Unknown author)+$', 'Unknown author', art)
        if lic.lower().startswith(('public domain', 'pd', 'cc0')): art = art if art != 'Unknown author' else 'Unknown author'
        used.append(f"{LABEL.get(k, k)}: {art}, {lic}, via Wikimedia Commons ({v['page']})")
flags = 'Flags: Wikimedia Commons (public domain).'
if sup: used.append('Archive photos supplied by the producer: ' + '; '.join(sup) + '.')
txt = open('/home/user/gcp/ed9/work/desc_template.txt').read().replace('{{PHOTOS}}', '\n'.join(used)).replace('{{FLAGS}}', flags)
open('/home/user/gold-coast-palava/ed9/YouTube_description_credits.txt', 'w').write(txt)
print(len(used), 'photo credits'); print('\n'.join(u for u in used if '?' in u.split(',')[1] or 'Unknown' in u))
