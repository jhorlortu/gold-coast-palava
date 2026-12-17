# Lead image of a Wikipedia article via the REST summary endpoint (no API search). Keeps only Commons-hosted (free) files.
import json, sys, time, urllib.request, urllib.parse, os
H = {"User-Agent": "gcp-research/1.0 (educational video; contact via channel)"}
out = json.load(open("wp_images.json")) if os.path.exists("wp_images.json") else {}
for t in sys.argv[1:]:
    if t in out: continue
    url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(t.replace(" ", "_"))
    for a in range(5):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=H), timeout=20))
            oi = (d.get("originalimage") or {}).get("source", "")
            out[t] = {"file": urllib.parse.unquote(oi.split("/")[-1]) if oi else None, "commons": "/wikipedia/commons/" in oi, "title": d.get("title"), "desc": d.get("description")}
            if 'err' not in out[t]: break
        except Exception as e:
            out[t] = {"err": str(e)[:60]}; time.sleep(12)
    print(f"{t:34} -> {out[t]}", flush=True); json.dump(out, open("wp_images.json", "w"), indent=1); time.sleep(3)
