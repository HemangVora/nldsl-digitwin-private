"""Turns stage2-final.md into the exact values for each portal field (JSON on stdout)."""
import json, pathlib, re
s = (pathlib.Path(__file__).parents[1] / "stage2-final.md").read_text()
def sec(step, h):
    part = re.split(r"\n# ", s.split("# Step %d." % step, 1)[1])[0]
    body = re.split(r"\n" + re.escape("## " + h) + r"[^\n]*\n", part, maxsplit=1)[1]
    return re.split(r"\n## ", body)[0].strip()
plain = lambda t: re.sub(r"\*\*(.+?)\*\*", r"\1", t).replace("`", "").strip()
def table(t):
    rows = [[plain(c) for c in l.strip().strip("|").split("|")] for l in t.splitlines() if l.startswith("|")]
    return rows[2:]
out = {"title": sec(1, "Solution Title"), "problem": plain(sec(1, "i.")), "benefits": sec(1, "iii.")}
out["evidence"] = [[m[1], plain(re.sub(r"\n\s+", " ", m[2]))] for m in re.finditer(r"(?m)^\d\. (https\S+)\n([\s\S]+?)(?=\n\d\. https|\Z)", sec(1, "ii."))]
out["overview"], out["differs"] = plain(sec(2, "i.")), plain(sec(2, "iii."))
items = lambda t: [[m[1].rstrip(":"), plain(m[2])] for m in re.finditer(r"(?m)^\d\. \*\*(.+?)\*\* (.+)$", t)]
out["twin"], out["capabilities"] = items(sec(2, "iv.")), items(sec(3, "i."))
out["flow"] = [[m[1]] + [plain(re.search(k + r": (.+)", m[2])[1]) for k in ("What happens", "Models / methods", "Output")] for m in re.finditer(r"(?m)^\*\*\d\. (.+?)\*\*\n((?:- .+\n?)+)", sec(3, "ii."))]
out["stack"] = [[plain(m[1]).rstrip("."), m[2], m[3].strip(), m[4].strip()] for m in re.finditer(r"(?m)^\d\. \*\*(.+?)\. Layer: (\w+)\.\*\* Purpose: (.+?) Reason: (.+)$", sec(3, "iii."))]
out["data"] = []
for src, kind, why in table(sec(4, "i.")):
    u = re.search(r"https://[^\s)]+", src)[0]; note = src.replace(u, "").strip(" ()")
    out["data"].append([u, kind, (note + ". " if note else "") + why])
out["features"] = [[m[1].rstrip("."), m[2].strip(), m[3]] for m in re.finditer(r"(?m)^\d\. \*\*(.+?)\*\* Shown: (.+?) Status: (Live|Concept)", sec(4, "ii."))]
out["risks"] = [[m[1], m[2], m[3]] for m in re.finditer(r"(?m)^\d\. \*\*(.+?)\*\* Impact: (\w+)\. Mitigation: (.+)$", sec(4, "iii."))]
out["components"] = table(sec(4, "iv."))
print(json.dumps(out, ensure_ascii=False, indent=1))
