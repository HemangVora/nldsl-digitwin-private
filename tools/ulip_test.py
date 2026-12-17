#!/usr/bin/env python3
"""One-call ULIP test: Gujarat potato prices from AGMARKET/01.
Run it on the server whose IP is whitelisted with ULIP:  python3 ulip_test.py
Asks for the ULIP API username and password; neither is stored or printed.
Saves the reply, unchanged, next to this script. Endpoints are from ULIP's AGMARKET document v1.0 (24/09/2026)."""
import getpass, json, pathlib, sys, time, urllib.error, urllib.request

BASE = "https://www.ulip.dpiit.gov.in/ulip/v1.0.0/"
if "--staging" in sys.argv:
    BASE = "https://www.ulipstaging.dpiit.gov.in/ulip/v1.0.0/"

def post(path, body, token=None):
    headers = {"Accept": "application/json", "Content-Type": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(BASE + path, json.dumps(body).encode(), headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"{path}: HTTP {e.code}: {e.read()[:300]!r}")
    except (urllib.error.URLError, TimeoutError, ValueError) as e:
        sys.exit(f"{path}: {e}. Is this server's IP whitelisted with ULIP?")

def find_token(x):
    if isinstance(x, dict):
        for k, v in x.items():
            if k.lower() in ("id", "token", "access_token") and isinstance(v, str) and v.count(".") == 2:
                return v
        x = list(x.values())
    if isinstance(x, list):
        for v in x:
            t = find_token(v)
            if t:
                return t

user = input("ULIP API username: ")
login = post("user/login", {"username": user, "password": getpass.getpass("ULIP API password: ")})
token = find_token(login)
if not token:
    sys.exit("Login replied, but no token was found. Top-level fields: " + ", ".join(login))
reply = post("AGMARKET/01", {"state": "Gujarat", "offset": "", "limit": "100", "district": "",
                             "commodity": "Potato", "arrivalDate": ""}, token)
out = pathlib.Path(__file__).with_name(time.strftime("ulip_agmarket_%Y%m%d_%H%M.json"))
out.write_text(json.dumps(reply, indent=1))
print("ULIP error flag:", reply.get("error"), "| code:", reply.get("code"), "| saved:", out)
