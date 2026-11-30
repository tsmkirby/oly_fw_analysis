import json

seed = [42767, 8707, 16386, 52370, 18488, 3200, 17476, 17476, 18724, 8738, 518, 7172, 3200, 3200, 14084, 162]
fresh = [0, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]
phase = "before"
bad = 0
for line in open(r"work/out/q4.jsonl", encoding="utf-8"):
    o = json.loads(line)
    if o.get("step") == "seed-profile-a":
        phase = "after"
    cells = o.get("cells")
    if not isinstance(cells, list):
        continue
    want = seed if phase == "after" else fresh
    if cells != want:
        bad += 1
        print("DIFF", phase, o.get("step"), cells)
print("bad", bad)
