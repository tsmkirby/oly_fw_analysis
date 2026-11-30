import json
from pathlib import Path

missing = []
for path in ("work/out/q3.jsonl", "work/out/q3b.jsonl", "work/out/q4.jsonl"):
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        shot = r.get("shot")
        if not shot:
            continue
        if not Path(shot).is_file():
            missing.append((path, r.get("step"), shot, bool(r.get("shotError"))))
print("missing", len(missing))
for row in missing:
    print(row)
