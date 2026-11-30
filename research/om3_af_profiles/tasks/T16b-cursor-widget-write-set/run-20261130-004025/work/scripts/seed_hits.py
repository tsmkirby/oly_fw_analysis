import json
from pathlib import Path

rows = [json.loads(line) for line in Path("work/out/q4.jsonl").read_text(encoding="utf-8").splitlines() if line.strip()]
seed = next(r for r in rows if r.get("step") == "seed-profile-a")
hits = seed["writes"]["hits"]
print("hits", len(hits), "dropped", seed["writes"]["dropped"])
pcs = sorted({h["pc"] for h in hits})
mdrs = sorted({h["mdr"] for h in hits})
callers = sorted({h["caller"] for h in hits})
print("pcs", pcs)
print("mdrs", mdrs)
print("callers", [hex(c) for c in callers])
print("commit rows", len(seed["commit"]["rows"]))
for row in seed["commit"]["rows"]:
    print(row)
print("side", seed["sideHits"]["hits"][:1], "sideDropped", seed["sideHits"]["dropped"])
