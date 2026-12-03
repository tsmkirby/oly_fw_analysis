# STATIC scan: editor-id dispatch candidates. Read-only image.
import struct
from pathlib import Path

BIN = Path("inputs/00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020
END = BASE + len(BIN)
OUT = Path("work/out/scan-dispatch.txt")

def off(addr):
    return addr - BASE

def u32(addr):
    return struct.unpack_from("<I", BIN, off(addr))[0]

def u16(addr):
    return struct.unpack_from("<H", BIN, off(addr))[0]

def hexb(addr, n):
    return BIN[off(addr):off(addr)+n].hex()

lines = []
def P(s=""):
    lines.append(s)

P(f"image {len(BIN)} {BASE:#x}..{END:#x}")

# pointers to known functions
needles = {
    0x61283b1c: "FUN_61283b1c wizard event",
    0x6127e750: "FUN_6127e750 trampoline",
    0x61283ec1: "FUN_61283ec1 generic ctor",
    0x61283acf: "FUN_61283acf generic alloc",
    0x6124f4e5: "FUN_6124f4e5 binding lookup",
    0x611a01e8: "slot claimed by T3e",
    0x610cdebf: "FUN_610cdebf chooser open",
    0x610cdf05: "FUN_610cdf05",
}
P("== pointer hits ==")
for val, name in needles.items():
    pat = struct.pack("<I", val)
    hits = []
    start = 0
    while True:
        i = BIN.find(pat, start)
        if i < 0:
            break
        hits.append(BASE + i)
        start = i + 4
    P(f"  {name} {val:#x} hits {len(hits)} " + " ".join(f"{h:#x}" for h in hits[:24]))

# vtable 0x6151346c first 40 slots
P("== vtable 0x6151346c ==")
for i in range(0, 40):
    a = 0x6151346c + i * 4
    P(f"  +{i*4:#x} {a:#x} {u32(a):#x}")

# region around menu wizard strings
P("== words 0x615e3600..0x615e3900 ==")
for a in range(0x615e3600, 0x615e3900, 4):
    w = u32(a)
    mark = ""
    if 0x61000000 <= w < 0x61600000:
        mark = " code?"
    P(f"  {a:#x} {w:#08x}{mark}")

# binding ids of interest
P("== binding array editor ids 0x1e0..0x220 and 0x20a ==")
BIND = 0x615c540c
N = 416
ids = {}
for i in range(N):
    a = BIND + i * 24
    ed = u32(a)
    ui = u32(a + 8)
    face = u32(a + 16)
    ids[ed] = (a, ui, face)
for ed in list(range(0x1d0, 0x230)) + [0x20a, 0x20b, 0x20c, 0x20d, 0x20e, 0x20f]:
    if ed in ids:
        a, ui, face = ids[ed]
        P(f"  present {ed:#x} at {a:#x} ui {ui:#x} +16 {face:#x} raw {hexb(a, 24)}")
    else:
        P(f"  ABSENT {ed:#x}")

# action-table second words (editor ids) used anywhere in the action-record shape
P("== action records key=1 handler=0 first=8 tail=0, editor ids near 0x1e0 ==")
# scan section 7-ish 0x61300000..0x6169e800 for the shape, but limit to 0x6150b000..0x61511000 first
# plus a wider pass collecting the set of second words
used_ed = {}
start = off(0x61300000)
end = off(0x6169e800)
count_shape = 0
for o in range(start, end - 24, 4):
    key, ui, sub, handler, first, second, tail = struct.unpack_from("<IHHIIII", BIN, o)
    if key == 1 and handler == 0 and first == 8 and tail == 0 and 0 < ui < 0x10000 and second < 0x10000:
        count_shape += 1
        used_ed.setdefault(second, []).append((BASE + o, ui))
P(f"  shape matches {count_shape} distinct editor ids {len(used_ed)}")
for ed in range(0x1c0, 0x230):
    owners = used_ed.get(ed, [])
    if owners:
        show = ", ".join(f"{a:#x}:ui{ui:#x}" for a, ui in owners[:6])
        P(f"  action uses {ed:#x} n={len(owners)} {show}")
    else:
        P(f"  action free {ed:#x}")

# halfword 0x1e6 as a table id: look at 12-byte records word,half,half,word across a window
P("== 12-byte records whose halfword id is 0x1e5..0x1e8 or 0x20a, word in 1..0x40, in 0x61500000..0x6169e800 ==")
targets = {0x1e5, 0x1e6, 0x1e7, 0x1e8, 0x20a, 0x1e0, 0x1e3}
found = {t: [] for t in targets}
for o in range(off(0x61500000), off(0x6169e000) - 12, 2):
    kind, eid, extra, fn = struct.unpack_from("<IHH I", BIN, o)
    if eid in targets and kind <= 0x40 and fn < 0x1000:
        found[eid].append((BASE + o, kind, extra, fn))
for t, rows in found.items():
    P(f"  id {t:#x} rows {len(rows)}")
    for a, kind, extra, fn in rows[:12]:
        P(f"    {a:#x} kind {kind:#x} extra {extra:#x} fn {fn:#x}")

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {OUT} lines {len(lines)}")
