import json
import sys

path = sys.argv[1]
want = {"land-check", "surface", "seek-miss", "done", "fatal", "q3-session-1-end", "q3-session-2",
        "q4-session-2-end", "q4-session-2-boot", "q4-session-3", "seed-check", "seed-session-end", "arm", "nvram-absent"}
for line in open(path, encoding="utf-8"):
    o = json.loads(line)
    s = o.get("step")
    if s in want or (isinstance(s, str) and s.endswith("save-done")):
        texts = (o.get("texts") or [])[:4]
        print(s, o.get("target"), o.get("which"), "ok", o.get("ok"), "screen", o.get("screen"),
              "posted", o.get("posted"), "loaded", o.get("loaded"), "texts", texts,
              "shotErr", (o.get("shotError") or "")[:80])
        if s == "arm":
            loc = o.get("loc") or {}
            print("  ram", loc.get("ram"), "alias", loc.get("alias"), "cells", o.get("cellsAtArm"),
                  "probe", o.get("probeError"), "hook", o.get("hookError"))
    w = o.get("writes")
    if isinstance(w, dict) and w.get("hits"):
        print("HITS", s, len(w["hits"]))
        for h in w["hits"][:6]:
            print(" ", h)
    c = o.get("commit")
    if isinstance(c, dict) and c.get("rows"):
        print("COMMIT", s)
        for row in c["rows"]:
            print(" ", row)
