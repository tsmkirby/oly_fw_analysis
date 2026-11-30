import json
from pathlib import Path

want = ("land-check", "surface", "partial-ok", "scp-open", "scp-ok", "scp-route-up", "partial-up")
for path in ("work/out/q3b.jsonl", "work/out/q4.jsonl"):
    print("==", path)
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        step = r.get("step", "")
        if step in want or step.startswith("q3-session") or step.startswith("q4-session") or "save-done" in step:
            keys = {k: r.get(k) for k in ("step", "target", "ok", "which", "texts", "screen", "shotError", "loaded", "posted") if k in r}
            if "shotError" in r and r["shotError"]:
                keys["shotError"] = str(r["shotError"])[:180]
            print(keys)
