# Read-only extract of pas-presave cells5b82 from the run-11 identity.
import json
from pathlib import Path

root = Path(__file__).resolve().parents[2]
src = root / "ref" / "tasks" / "T15-afon-persistence-stage" / "run-20261129-113702" / "work" / "out" / "t15r11-identity" / "identity.json"
out = root / "work" / "out" / "profile-a-cells.json"
data = json.loads(src.read_text(encoding="utf-8"))
rows = data.get("rows", {})
hits = []
for key, row in rows.items():
    blob = key
    if isinstance(row, dict):
        blob += " " + " ".join(str(row.get(k, ""))[:80] for k in ("op", "id", "name", "label"))
    if "pas-presave" in key or "pas-presave" in blob:
        hits.append(key)

found = None
for key in hits:
    row = rows[key]
    cells = None
    where = None
    if isinstance(row, dict):
        if isinstance(row.get("cells5b82"), list):
            cells, where = row["cells5b82"], "row.cells5b82"
        else:
            for part in ("before", "after", "state", "got"):
                box = row.get(part)
                if isinstance(box, dict) and isinstance(box.get("cells5b82"), list):
                    cells, where = box["cells5b82"], part + ".cells5b82"
                    break
    if cells is not None:
        found = {"row": key, "where": where, "cells5b82": cells}
        break

report = {
    "source": str(src),
    "rowCount": len(rows),
    "hitCount": len(hits),
    "hits": hits[:30],
    "found": found,
}
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(report, indent=2), encoding="utf-8")
print("rows", len(rows), "hits", len(hits))
if found:
    print("where", found["where"], "n", len(found["cells5b82"]))
    print(found["cells5b82"])
else:
    print("NOT FOUND")
    if hits:
        row = rows[hits[0]]
        print("keys", list(row)[:40] if isinstance(row, dict) else type(row))
