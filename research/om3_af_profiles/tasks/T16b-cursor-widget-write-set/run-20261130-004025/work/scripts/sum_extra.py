import json
import sys

path = sys.argv[1]
for line in open(path, encoding="utf-8"):
    o = json.loads(line)
    s = o.get("step") or ""
    if s.endswith("save-done") or s.endswith("session-end") or "seed" in s:
        print("STEP", s)
        print(" posted", o.get("posted"), "before", o.get("before"), "saves", o.get("saves"))
        print(" unnamedOk", o.get("unnamedOk"), "namedOk", o.get("namedOk"))
        if o.get("wrote"):
            print(" wrote", o["wrote"])
        if o.get("decoded"):
            print(" decoded", o["decoded"])
        if o.get("cells"):
            print(" cells", o["cells"])
    c = o.get("commit")
    if isinstance(c, dict) and c.get("rows"):
        print("COMMIT", s, "screen", o.get("screen"), "texts", (o.get("texts") or [])[:4])
        for row in c["rows"]:
            print(" ", row)
