# Download images through thumb.php only (no API calls; the API rate-limits this host). Tries 1280, then 960, 800, 500 px.
import json, sys, time, urllib.request, urllib.parse, os
D = "/home/user/gcp/sp4/media/raw"; os.makedirs(D, exist_ok=True)
H = {"User-Agent": "gcp-research/1.0"}
L = json.load(open(sys.argv[1]))
for key, (wiki, f) in L.items():
    out = f"{D}/{key}.{'png' if f.lower().endswith('.png') else 'jpg'}"
    if os.path.exists(out) and os.path.getsize(out) > 5000: continue
    host = "commons.wikimedia.org" if wiki == "c" else "en.wikipedia.org"
    ok = False
    for w in (1280, 960, 800, 500, 330):
        try:
            data = urllib.request.urlopen(urllib.request.Request(f"https://{host}/w/thumb.php?" + urllib.parse.urlencode({"f": f, "w": w}), headers=H), timeout=40).read()
            if len(data) > 3000: open(out, "wb").write(data); ok = True; print(f"ok   {key:16} {w}px {len(data)//1024} KB", flush=True); break
        except Exception as e:
            print(f"  {key} {w}: {e}", flush=True); time.sleep(2)
    if not ok: print(f"FAIL {key}", flush=True)
    time.sleep(1.0)
