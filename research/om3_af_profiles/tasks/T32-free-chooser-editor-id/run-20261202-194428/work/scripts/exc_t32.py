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
P("== 0x615e60c0 .. 0x615e6200 ==")
for a in range(0x615e60c0, 0x615e6200, 4):
    w = u32(a)
    tag = " fn" if 0x61000000 <= w <= 0x61400000 else ""
    P(f"  {a:#x} {w:08x}{tag}")
P("== 0x61369c88 11 records stride 8 ==")
for i in range(11):
    a = 0x61369c88 + i * 8
    P(f"  [{i}] {a:#x} {u16(a):#x} {u16(a+2):#x} {u32(a+4):#x}")

Path("work/out/exc-raw.txt").write_text("\n".join(lines)+"\n", encoding="utf-8")
print("ok")
