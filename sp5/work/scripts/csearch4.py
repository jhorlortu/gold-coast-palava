# Wikimedia Commons file search, gently paced; appends results to a JSON file as it goes.
import json, sys, time, urllib.request, urllib.parse, os
out = json.load(open(sys.argv[1])) if os.path.exists(sys.argv[1]) else {}
for q in sys.argv[2:]:
    if q in out: continue
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "list": "search", "srnamespace": 6, "srlimit": 12, "format": "json", "srsearch": q})
    for attempt in range(3):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "gcp-research/1.0"}), timeout=20))
            out[q] = [r["title"][5:] for r in d["query"]["search"]]; break
        except Exception as e:
            time.sleep(4 * (attempt + 1))
    print(f"## {q}\n  " + "\n  ".join(out.get(q, ["(failed)"])), flush=True)
    json.dump(out, open(sys.argv[1], "w"), indent=1); time.sleep(1.2)
