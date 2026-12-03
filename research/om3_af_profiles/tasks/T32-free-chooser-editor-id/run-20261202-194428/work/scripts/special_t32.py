# Dump the special-screen table FUN_6128253d walks at 0x615e12dc.
import struct
from pathlib import Path
BIN = Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020

def u16(a):
    return struct.unpack_from("<H", BIN, a - BASE)[0]
def u32(a):
    return struct.unpack_from("<I", BIN, a - BASE)[0]

lines = []
P = lines.append
P("raw words 0x615e1280..0x615e1500")
for a in range(0x615e1280, 0x615e1418, 4):
    w = u32(a)
    tag = " fn" if 0x61000000 <= w <= 0x61400000 else ""
    P(f"  {a:#x} {w:08x}{tag}")

Path("work/out/special-raw.txt").write_text("\n".join(lines)+"\n", encoding="utf-8")
print("ok")
