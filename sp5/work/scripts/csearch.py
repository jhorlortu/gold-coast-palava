# Slow Wikimedia Commons file search (one query every few seconds; the API rate-limits bursts).
import json, sys, time, urllib.request, urllib.parse
out = {}
for q in sys.argv[2:]:
    for attempt in range(4):
        url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "list": "search", "srnamespace": 6, "srlimit": 8, "format": "json", "srsearch": q})
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "gcp-research/1.0"}), timeout=30))
            out[q] = [r["title"] for r in d["query"]["search"]]; break
        except Exception as e:
            time.sleep(8 * (attempt + 1))
    print(q, "->", out.get(q), flush=True)
    time.sleep(7)
json.dump(out, open(sys.argv[1], "w"), indent=1)
