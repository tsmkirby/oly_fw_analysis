# Dump absolute-word hits inside one interior run so the cluster can be described.
import pathlib
from collections import Counter

BASE = 0x60021020
ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
A, B = 0x6023801E, 0x6023811E
UNC = 0xC0000000
wanted = {}
for addr in range(A, B):
    wanted[addr] = addr
    wanted[addr ^ UNC] = addr

hits = []
n = len(MAIN) - 3
for i in range(n):
    if MAIN[i + 3] not in (0x60, 0xA0):
        continue
    v = int.from_bytes(MAIN[i:i + 4], "little")
    if v not in wanted:
        continue
    hits.append((BASE + i, v, (i & 3) == 0, MAIN[i + 3] == 0xA0))

lines = ["hits %d" % len(hits)]
places = Counter()
for rt, v, aligned, unc in hits:
    if aligned and not unc:
        places[rt >> 8] += 1
        lines.append("aligned cached at 0x%08x value 0x%08x pre %s" % (
            rt, v, MAIN[rt - BASE - 4:rt - BASE].hex()))
lines.append("aligned-cached pages:")
for page, c in places.most_common(12):
    lines.append("  0x%08x count %d" % (page << 8, c))
text = "\n".join(lines) + "\n"
(ROOT / "work" / "out" / "cluster.txt").write_text(text, encoding="utf-8", newline="\n")
print(text)
