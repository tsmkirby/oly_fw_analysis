# Dump candidate dispatch tables around the 0x1e6 hits.
import struct
from pathlib import Path
BIN = Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020

def off(a):
    return a - BASE

def u16(a):
    return struct.unpack_from("<H", BIN, off(a))[0]

def u32(a):
    return struct.unpack_from("<I", BIN, off(a))[0]

lines = []
def dump(start, n, label):
    lines.append(f"== {label} {start:#x} ==")
    for i in range(n):
        a = start + i * 4
        w = u32(a)
        lines.append(f"  {a:#x} {w:08x}")

dump(0x61560c80, 48, "around 61560c80")
dump(0x61516b20, 64, "around 61516b20")
dump(0x61516e70, 32, "around 61516e70 0x20a")

# Interpret 0x61560c00 as records of several strides and print id field
lines.append("== stride guesses at 0x61560c00 ==")
for stride, id_off in ((8, 0), (8, 4), (12, 4), (12, 0), (16, 0), (16, 4), (6, 0)):
    lines.append(f"-- stride {stride} id at +{id_off} --")
    shown = 0
    a = 0x61560c00
    for i in range(40):
        if id_off + 2 <= stride:
            eid = u16(a + id_off)
            if 0x1d0 <= eid <= 0x230:
                raw = BIN[off(a):off(a)+stride].hex()
                lines.append(f"  [{i}] {a:#x} id {eid:#x} {raw}")
                shown += 1
        a += stride
    if shown == 0:
        lines.append("  (none)")

Path("work/out/tables-raw.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("ok", len(lines))
