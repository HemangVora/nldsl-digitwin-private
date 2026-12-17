#!/usr/bin/env python3
"""Gujarat potato mandi prices from data.gov.in (the dataset ULIP's AGMARKET API itself names as its source).
Needs a free data.gov.in API key. The key is typed in Terminal, or read from the clipboard under Claude Code; it is not stored or printed."""
import getpass, json, pathlib, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
def get_key():
    if sys.stdin.isatty():
        key = getpass.getpass("data.gov.in API key: ").strip()
    else:  # no terminal (Claude Code "!"): take the key from the Mac clipboard
        key = subprocess.run(["pbpaste"], capture_output=True, text=True).stdout.strip()
    if not re.fullmatch(r"[0-9A-Za-z]{30,80}", key):
        raise SystemExit("That does not look like an API key. Copy only the key from data.gov.in, then run this again.")
    return key

RES = "35985678-0d79-46b4-9ed6-6f13308a1d24"
q = {"api-key": get_key(), "format": "json", "limit": "1000",
     "filters[State]": "Gujarat", "filters[Commodity]": "Potato", "sort[Arrival_Date]": "desc"}
req = urllib.request.Request(f"https://api.data.gov.in/resource/{RES}?" + urllib.parse.urlencode(q),
                             headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
try:
    with urllib.request.urlopen(req, timeout=90) as r:
        d = json.load(r)
except urllib.error.HTTPError as e:
    raise SystemExit(f"HTTP {e.code}: {e.read()[:300]!r}")
except (urllib.error.URLError, TimeoutError, ValueError) as e:
    raise SystemExit(f"Failed: {type(e).__name__}")
out = pathlib.Path.home() / "nldsl-digitwin/data-sources/downloads/datagov" / time.strftime("potato_gujarat_%Y%m%d_%H%M.json")
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(d, indent=1))
rows = d.get("records", [])
print("rows:", len(rows), "| total:", d.get("total"), "| dataset updated:", d.get("updated_date"), "| saved:", out)
for x in rows[:5]:
    print({k: x.get(k) for k in ("Arrival_Date", "District", "Market", "Variety", "Min_Price", "Modal_Price", "Max_Price")})
