import json
import sys

path, expect = sys.argv[1], sys.argv[2]
want = None
if expect != "fresh":
    want = json.loads(expect)
else:
    want = [0, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]
bad = 0
seen = 0
for line in open(path, encoding="utf-8"):
    o = json.loads(line)
    cells = o.get("cells")
    if not isinstance(cells, list):
        continue
    seen += 1
    if cells != want:
        bad += 1
        if bad <= 8:
            print("DIFF", o.get("step"), cells)
print("seen", seen, "diff", bad)
