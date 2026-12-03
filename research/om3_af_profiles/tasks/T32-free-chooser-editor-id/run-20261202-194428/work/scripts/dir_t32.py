# Directory at 0x615ff7f0 and the 20-byte editor table.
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
P("== directory 0x615ff7f0 stride 12 count 0x18 ==")
for i in range(0x18):
    a = 0x615ff7f0 + i * 12
    key, ptr, count = u32(a), u32(a+4), u16(a+8)
    P(f"  [{i:2}] {a:#x} key {key:#x} ptr {ptr:#x} count {count:#x} ({count})")

# handlers
P("== PTR_FUN_615ff910 first 8 ==")
for i in range(8):
    a = 0x615ff910 + i * 4
    P(f"  [{i}] {a:#x} {u32(a):#x}")

# parse the 20-byte table that contains 0x1e6 at record+0
# record start = id address. 0x1e6 id at 0x61516bdc
# find run
P("== 20-byte records, id at +0, around 0x1e6 ==")
# walk a wide range and group by +0xc value for ids with no binding
# First find table extent: sequential-ish ids
start = 0x61516000
# search for first record whose +0 is a small editor id and +0xc is small and stride holds
# Use known anchor 0x61516bdc
anchor = 0x61516bdc
# walk back while +0 looks like an id ( < 0x10000) and +4,+8 are small
rec = anchor
while rec > 0x61510000:
    prev = rec - 0x14
    eid = u32(prev)
    if eid > 0x10000 or eid == 0:
        break
    rec = prev
P(f"table start guess {rec:#x} first id {u32(rec):#x}")
# walk forward
end = rec
n = 0
rows = []
while end < 0x61520000 and n < 2000:
    eid = u32(end)
    if eid == 0 or eid > 0x10000:
        break
    w1, w2, w3, w4 = u32(end+4), u32(end+8), u32(end+0xc), u32(end+0x10)
    rows.append((end, eid, w1, w2, w3, w4))
    end += 0x14
    n += 1
P(f"count {n} end {end:#x}")
# show 0x1e0..0x220
P("-- slice 0x1e0..0x230 --")
for a, eid, w1, w2, w3, w4 in rows:
    if 0x1e0 <= eid <= 0x230:
        P(f"  {a:#x} id {eid:#05x} +4 {w1:#x} +8 {w2:#x} +c {w3:#x} +10 {w4:#x}")

# group by (+c, +10) of 0x1e6
target = None
for a, eid, w1, w2, w3, w4 in rows:
    if eid == 0x1e6:
        target = (w1, w2, w3, w4)
        P(f"0x1e6 entry {a:#x} fields {w1:#x} {w2:#x} {w3:#x} {w4:#x}")
P("-- same (+c,+10) as 0x1e6 --")
if target:
    for a, eid, w1, w2, w3, w4 in rows:
        if (w3, w4) == (target[2], target[3]):
            P(f"  {a:#x} id {eid:#05x} +4 {w1:#x} +8 {w2:#x} +c {w3:#x} +10 {w4:#x}")

Path("work/out/dir-table.txt").write_text("\n".join(lines)+"\n", encoding="utf-8")
print("rows", n, "lines", len(lines))
