# Dump the table that points at FUN_61283acf and nearby handler pointers.
import struct
from pathlib import Path
BIN = Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020

def u32(a):
    return struct.unpack_from("<I", BIN, a - BASE)[0]

lines = []
P = lines.append
# find a run of code pointers around 0x615e141c
a = 0x615e1200
P(f"== words {a:#x} .. 0x615e1800 ==")
for x in range(a, 0x615e1800, 4):
    w = u32(x)
    tag = ""
    if 0x61000000 <= w <= 0x61400000:
        tag = " fn"
    P(f"  {x:#x} {w:08x}{tag}")

Path("work/out/vt-141c.txt").write_text("\n".join(lines)+"\n", encoding="utf-8")
print("lines", len(lines))
