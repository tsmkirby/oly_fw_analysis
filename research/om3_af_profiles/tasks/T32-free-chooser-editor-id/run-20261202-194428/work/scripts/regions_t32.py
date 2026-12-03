import struct
from pathlib import Path
BIN = Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020

def u32(a):
    return struct.unpack_from("<I", BIN, a - BASE)[0]
def asc(a, n=24):
    b = BIN[a-BASE:a-BASE+n]
    return "".join(chr(x) if 32 <= x < 127 else "." for x in b)

lines = []
P = lines.append
for start, n, label in (
    (0x6136f520, 40, "6136f520"),
    (0x613424c0, 80, "613424c0"),
    (0x61342740, 40, "61342740"),
    (0x61342a40, 40, "61342a40"),
):
    P(f"== {label} ==")
    for i in range(n):
        a = start + i * 4
        w = u32(a)
        extra = ""
        if 0x61000000 <= w < 0x616a0000:
            extra = " " + asc(w, 16)
        P(f"  {a:#x} {w:08x}{extra}")

Path("work/out/regions.txt").write_text("\n".join(lines)+"\n", encoding="utf-8")
print("ok", len(lines))
