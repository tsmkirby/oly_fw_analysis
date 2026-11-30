import json
from pathlib import Path

def scan(path):
    print("==", path)
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        commit = r.get("commit")
        if isinstance(commit, dict) and commit.get("rows"):
            print(r.get("step"), r.get("screen"), r.get("texts"), commit["rows"])
        writes = r.get("writes")
        if isinstance(writes, dict) and writes.get("hits"):
            print("HITS", r.get("step"), len(writes["hits"]))

scan("work/out/q3.jsonl")
scan("work/out/q3b.jsonl")
scan("work/out/q4.jsonl")
