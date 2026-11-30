import pathlib

img = pathlib.Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020

def u32(addr):
    o = addr - BASE
    return int.from_bytes(img[o:o + 4], "little")

vt = 0x6135993c
roots = []
for i in range(256):
    p = u32(vt + i * 4)
    if 0x60000000 <= p < 0x62000000:
        roots.append(p)

ranges = {}
for line in pathlib.Path("ref/analysis/decompiled-main/functions.tsv").read_text(encoding="utf-8").splitlines():
    parts = line.split("\t")
    if len(parts) < 3 or len(parts[0]) != 8:
        continue
    start = int(parts[0], 16)
    try:
        size = int(parts[2])
    except ValueError:
        continue
    ranges[start] = size

calls = {}
for line in pathlib.Path("ref/analysis/decompiled-main/calls.tsv").read_text(encoding="utf-8").splitlines():
    parts = line.split("\t")
    if len(parts) < 3:
        continue
    try:
        src = int(parts[0], 16)
        dst = int(parts[2], 16)
    except ValueError:
        continue
    calls.setdefault(src, set()).add(dst)

def owner(addr):
    best = None
    for start, size in ranges.items():
        if start <= addr < start + size and (best is None or start > best):
            best = start
    return best

seeds = set()
for p in roots:
    own = owner(p) or p
    seeds.add(own)

sinks = {
    0x6041931E: "mapped-get",
    0x6041937F: "mapped-set",
    0x60419368: "mapped-guard",
    0x60063380: "indexed-get",
    0x60063431: "indexed-set",
    0x600634EE: "commit",
    0x600630A3: "replay",
    0x600634D9: "fill-1",
    0x60063668: "fill-2",
    0x6006397B: "fill-4",
    0x604193CA: "whole-default",
    0x60063962: "whole-wrap",
    0x6006398B: "whole-copy",
    0x60063567: "span",
    0x60063684: "span2",
}
seen = set(seeds)
stack = list(seeds)
while stack:
    cur = stack.pop()
    for dst in calls.get(cur, ()):
        if dst not in seen:
            seen.add(dst)
            stack.append(dst)
lines = [
    f"vtable 0x6135993c roots-in-image {len(roots)} seed-functions {len(seeds)} reached {len(seen)}",
]
for addr, name in sinks.items():
    lines.append(f"{name} 0x{addr:08x} {'IN' if addr in seen else 'out'}")
path = pathlib.Path("work/out/vtable-bfs.txt")
path.write_text("\n".join(lines) + "\n", encoding="utf-8")
print("\n".join(lines))
