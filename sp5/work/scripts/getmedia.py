# Download Commons / Wikipedia images via thumb.php (upload.wikimedia.org rate-limits this host), paced, and record
# file, author, licence and source in media/real/CREDITS.json for the YouTube description.
import json, sys, time, urllib.request, urllib.parse, os, re
D = "/home/user/gcp/sp4/media/raw"; os.makedirs(D, exist_ok=True)
CR = "/home/user/gcp/sp4/media/real/CREDITS.json"; os.makedirs(os.path.dirname(CR), exist_ok=True)
cred = json.load(open(CR)) if os.path.exists(CR) else {}
H = {"User-Agent": "gcp-research/1.0"}
def get(url): return urllib.request.urlopen(urllib.request.Request(url, headers=H), timeout=40).read()
L = json.load(open(sys.argv[1]))
for key, (wiki, f) in L.items():
    out = f"{D}/{key}.{'png' if f.lower().endswith('.png') else 'jpg'}"
    if os.path.exists(out) and key in cred: continue
    host = "commons.wikimedia.org" if wiki == "c" else "en.wikipedia.org"
    for attempt in range(4):
        try:
            meta = json.loads(get(f"https://{host}/w/api.php?" + urllib.parse.urlencode({"action": "query", "titles": "File:" + f, "prop": "imageinfo", "iiprop": "extmetadata|size|url", "format": "json"})))
            pg = list(meta["query"]["pages"].values())[0]; ii = pg["imageinfo"][0]; em = ii.get("extmetadata", {})
            w = min(1280, ii["width"])
            data = get(f"https://{host}/w/thumb.php?" + urllib.parse.urlencode({"f": f, "w": w})) if w < ii["width"] else get(ii["url"])
            open(out, "wb").write(data)
            strip = lambda s: re.sub(r"<[^>]+>", "", s or "").strip()
            cred[key] = {"file": f, "wiki": host, "author": strip(em.get("Artist", {}).get("value")), "licence": strip(em.get("LicenseShortName", {}).get("value")),
                         "url": ii.get("descriptionurl"), "size": [ii["width"], ii["height"]]}
            print(f"ok   {key:16} {w}px  {cred[key]['licence']:18} {cred[key]['author'][:40]}", flush=True); break
        except Exception as e:
            print(f"retry {key} {e}", flush=True); time.sleep(10 * (attempt + 1))
    json.dump(cred, open(CR, "w"), indent=1); time.sleep(2.5)
