# Find u32 editor ids followed within 16 bytes by a code pointer.
import struct
from pathlib import Path
BIN = Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020
END = BASE + len(BIN)

def u32_at(o):
    return struct.unpack_from("<I", BIN, o)[0]

targets = {0x1e3, 0x1e5, 0x1e6, 0x1e7, 0x1e8, 0x20a, 0x20b}
lines = []
P = lines.append
# scan aligned u32
hits = {t: [] for t in targets}
for o in range(0, len(BIN) - 20, 4):
    w = u32_at(o)
    if w not in targets:
        continue
    # look at next 4 words for a code pointer in executable-ish range
    follow = []
    for k in range(1, 5):
        v = u32_at(o + k * 4)
        if 0x61000000 <= v <= 0x61380000:
            follow.append((k * 4, v))
    if follow:
        hits[w].append((BASE + o, follow))

for t, rows in sorted(hits.items()):
    P(f"== id {t:#x} sites with nearby fn {len(rows)} ==")
    for addr, follow in rows[:30]:
        fs = " ".join(f"+{off:#x}:{fn:#x}" for off, fn in follow)
        P(f"  {addr:#x} {fs}")

Path("work/out/fnpair.txt").write_text("\n".join(lines)+"\n", encoding="utf-8")
print("lines", len(lines))
