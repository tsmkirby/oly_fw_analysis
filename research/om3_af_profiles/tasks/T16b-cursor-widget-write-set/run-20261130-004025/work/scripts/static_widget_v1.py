# T16b static scan. Read-only over inputs and ref. Writes work/out/static-widget-v1.txt.
import json
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MAIN = ROOT / "inputs" / "00_0100_50000020.decoded.bin"
RES = ROOT / "inputs" / "02_0106_458c0020.decoded.bin"
TSV = ROOT / "ref" / "analysis" / "decompiled-main" / "functions.tsv"
CALLS = ROOT / "ref" / "analysis" / "decompiled-main" / "calls.tsv"
IDENT = ROOT / "ref" / "tasks" / "T15-afon-persistence-stage" / "run-20261129-113702" / "work" / "out" / "t15r11-identity" / "identity.json"
OUT = ROOT / "work" / "out" / "static-widget-v1.txt"
BASE = 0x60021020

img = MAIN.read_bytes()
n = len(img)

def off(a):
    return a - BASE

def u16(o):
    return img[o] | (img[o + 1] << 8)

def u32(o):
    return int.from_bytes(img[o:o + 4], "little")

def s16(o):
    v = u16(o)
    return v - 0x10000 if v & 0x8000 else v

def s32(o):
    v = u32(o)
    return v - 0x10000000 if False else (v - 0x100000000 if v & 0x80000000 else v)

lines = []
def w(s=""):
    lines.append(s)

w("static-widget-v1")
w(f"main bytes {n}")

# ---- registration table walk (same layout as T7 scan_xrefs) ----
TABLES = [0x60095584, 0x600b8f54, 0x600bb5ec, 0x600bda78, 0x600e4bec]
w("")
w("## registration 0x5b82")
found = []
for start in TABLES:
    a = start
    rows = 0
    while rows < 8000:
        o = off(a)
        if o < 0 or o + 4 > n:
            w(f"table {start:#x} off image at {a:#x}")
            break
        key = u16(o)
        if key == 0:
            w(f"table {start:#x} records {rows} end {a:#x}")
            break
        count = u16(o + 2)
        width = (key & 3) or 4
        payload = count * width
        if key == 0x5B82:
            raw = img[o + 4:o + 4 + payload]
            words = [u16(o + 4 + i * 2) for i in range(count)] if width == 2 else None
            rec = {"table": start, "record": a, "count": count, "width": width, "payload": raw.hex(), "words": words}
            found.append(rec)
            w(f"record {a:#x} table {start:#x} count {count} width {width} header {img[o:o+4].hex()} payload {raw.hex()}")
            if words is not None:
                w(f"  words {words}")
        nxt = (a + 4 + payload + 3) & ~3
        if nxt <= a:
            break
        a = nxt
        rows += 1
    else:
        w(f"table {start:#x} unbounded")
w(f"records {len(found)}")

# runtime lookup slots from FUN_600624d3
key = 0x5B82
idx = (key >> 4) * 8
slot_a = (0xA32B190C + idx) & 0xFFFFFFFF
slot_b = (0xA32A990C + idx) & 0xFFFFFFFF
w(f"lookup index {idx:#x} slotA {slot_a:#x} (+4 {slot_a+4:#x}) slotB {slot_b:#x} (+4 {slot_b+4:#x})")
w("gate word DAT_a32a9908")

# ---- function ranges ----
funcs = []
with TSV.open(encoding="utf-8") as f:
    next(f)
    for line in f:
        p = line.rstrip("\n").split("\t")
        if len(p) < 3:
            continue
        try:
            a = int(p[0], 16)
            nb = int(p[2])
        except ValueError:
            continue
        funcs.append((a, a + nb, p[1] if len(p) > 1 else ""))
funcs.sort()

def owner(addr):
    lo, hi = 0, len(funcs)
    while lo < hi:
        mid = (lo + hi) // 2
        if funcs[mid][0] <= addr:
            lo = mid + 1
        else:
            hi = mid
    if lo == 0:
        return None
    a, b, name = funcs[lo - 1]
    if a <= addr < b:
        return (a, b, name)
    return None

# ---- immediate 0x8003 instruction prefixes ----
w("")
w("## bytes 03 80 with a preceding opcode that encodes imm 0x8003")
# 3-byte: mov simm16 Dn (2c..2f), mov imm16 An (24..27), cmp is 4-byte fa
prefixes = {
    0x2C: "mov simm16,D0", 0x2D: "mov simm16,D1", 0x2E: "mov simm16,D2", 0x2F: "mov simm16,D3",
    0x24: "mov imm16,A0", 0x25: "mov imm16,A1", 0x26: "mov imm16,A2", 0x27: "mov imm16,A3",
}
cmp16 = {}
for reg, name in enumerate(["D0", "D1", "D2", "D3"]):
    cmp16[bytes([0xFA, 0xC8 + reg, 0x03, 0x80])] = f"cmp 0x8003,{name}"
for reg, name in enumerate(["A0", "A1", "A2", "A3"]):
    cmp16[bytes([0xFA, 0xD8 + reg, 0x03, 0x80])] = f"cmp 0x8003,{name}"
for reg, name in enumerate(["D0", "D1", "D2", "D3"]):
    cmp16[bytes([0xFC, 0xCC + reg, 0x03, 0x80, 0x00, 0x00])] = f"mov 0x8003,{name} (simm32)"
    cmp16[bytes([0xFC, 0xC8 + reg, 0x03, 0x80, 0x00, 0x00])] = f"cmp 0x8003,{name} (simm32)"
for reg, name in enumerate(["A0", "A1", "A2", "A3"]):
    cmp16[bytes([0xFC, 0xDC + reg, 0x03, 0x80, 0x00, 0x00])] = f"mov 0x8003,{name} (simm32 An)"
    cmp16[bytes([0xFC, 0xD8 + reg, 0x03, 0x80, 0x00, 0x00])] = f"cmp 0x8003,{name} (simm32 An)"

hits = []
start = 0
while True:
    j = img.find(b"\x03\x80", start)
    if j < 0:
        break
    pc = BASE + j - 1
    if j >= 1 and img[j - 1] in prefixes:
        kind = prefixes[img[j - 1]]
        own = owner(pc)
        hits.append((pc, kind, own))
    start = j + 1
w(f"3-byte mov/imm hits {len(hits)}")
for pc, kind, own in hits:
    w(f"  {pc:#x} {kind} in {own[2] if own else 'no-function'} {'' if not own else hex(own[0])}")

w("")
w("## multi-byte cmp/mov patterns")
for pat, kind in cmp16.items():
    start = 0
    shown = 0
    total = 0
    while True:
        j = img.find(pat, start)
        if j < 0:
            break
        total += 1
        pc = BASE + j
        own = owner(pc)
        if shown < 40:
            w(f"  {pc:#x} {kind} in {own[2] if own else 'no-function'} {'' if not own else hex(own[0])}")
            shown += 1
        start = j + 1
    if total:
        w(f"  count {kind} {total}")
    if total == 0:
        pass

# ---- widget decode (menudata.widget layout) ----
w("")
w("## three bindings, menudata.widget layout")

def su16_at(a):
    v = u16(off(a))
    return v - 0x10000 if v & 0x8000 else v

def dump_widget(a, name):
    cls = u16(off(a))
    wid = u16(off(a + 2))
    rectp = u32(off(a + 4))
    h8 = u32(off(a + 8))
    h12 = u32(off(a + 12))
    h16 = u16(off(a + 16))
    text_id = u16(off(a + 20))
    st = a + 24
    colour = u32(off(st))
    s4 = u32(off(st + 4))
    s8 = u32(off(st + 8))
    halign = img[off(st + 12)]
    valign = img[off(st + 13)]
    margins = [su16_at(st + 14), su16_at(st + 16), su16_at(st + 18), su16_at(st + 20)]
    edge = img[off(st + 22)]
    font = u16(off(a + 48))
    kind = img[off(a + 52)]
    ns = img[off(a + 53)]
    sp = u32(off(a + 56))
    lp = u32(off(a + 60))
    w(f"{name} {a:#x} cls {cls:#06x} id {wid} rects {rectp:#x} h8 {h8:#x} h12 {h12:#x} h16 {h16} text_id {text_id}")
    w(f"  style colour {colour:#x} s4 {s4} s8 {s8} halign {halign} valign {valign} margins {margins} edge {edge} font {font}")
    w(f"  kind {kind} nstates {ns} states {sp:#x} lut {lp:#x}")
    # the two fields T16 called m0/m1 are style s4/s8 at +28/+32
    w(f"  bytes +28 {img[off(a+28):off(a+36)].hex()} (s4,s8)")

for name, a in (("2017", 0x6144147C), ("2031", 0x61440780), ("2034", 0x61444104)):
    dump_widget(a, name)

# ---- who points into the screen-group window ----
w("")
w("## dword xrefs into 0x60376f00..0x60377900")
LO, HI = 0x60376F00, 0x60377900
xref = {}
for o in range(0, n - 4, 4):
    v = u32(o)
    if LO <= v < HI:
        xref.setdefault(v, []).append(BASE + o)
shown_targets = 0
for tgt in sorted(xref):
    srcs = xref[tgt]
    # skip self-region
    srcs_out = [s for s in srcs if not (LO <= s < HI)]
    if not srcs_out:
        continue
    shown_targets += 1
    if shown_targets <= 80:
        w(f"  {tgt:#x} from {len(srcs_out)} " + " ".join(f"{s:#x}" for s in srcs_out[:8]))
w(f"targets with an outside xref {shown_targets}")

# ---- calls into the write set ----
SINKS = {
    0x6041937F: "mapped-set",
    0x60419368: "mapped-set-guard",
    0x60063431: "indexed-set",
    0x600634EE: "commit",
    0x600630A3: "replay",
    0x600634D9: "fill-type1",
    0x60063668: "fill-type2",
    0x6006397B: "fill-type4",
    0x604193CA: "whole-default",
    0x60063962: "whole-wrap",
    0x6006398B: "whole-copy",
    0x60063567: "span",
    0x60063684: "span2",
    0x600624D3: "lookup",
    0x60063380: "getter",
}
callers = {t: [] for t in SINKS}
with CALLS.open(encoding="utf-8") as f:
    next(f)
    for line in f:
        p = line.rstrip("\r\n").split("\t")
        if len(p) < 3:
            continue
        try:
            caller = int(p[0], 16)
            site = int(p[1], 16)
            tgt = int(p[2], 16)
        except ValueError:
            continue
        if tgt in callers and len(callers[tgt]) < 400:
            callers[tgt].append((caller, site))

w("")
w("## direct callers (calls.tsv, capped 400 sites)")
for tgt, name in SINKS.items():
    rows = callers[tgt]
    uniq = sorted({c for c, _ in rows})
    w(f"{name} {tgt:#x} sites {len(rows)} functions {len(uniq)}")
    if name in ("mapped-set", "mapped-set-guard", "commit", "whole-default", "whole-copy", "span", "span2", "fill-type1", "fill-type2", "fill-type4", "replay"):
        w("  funcs " + " ".join(f"{c:#x}" for c in uniq[:60]))

# pas-presave unnamed cells, if the identity row is present
w("")
w("## pas-presave")
try:
    ident = json.loads(IDENT.read_text(encoding="utf-8"))
    rows = ident.get("rows") or {}
    hit = None
    for k, row in rows.items():
        blob = json.dumps(row)
        if "pas-presave" in blob or "pas-presave" in k:
            hit = (k, row)
            break
    if hit is None:
        # search nested
        text = IDENT.read_text(encoding="utf-8")
        i = text.find("pas-presave")
        w(f"key search index {i}")
        if i >= 0:
            w(text[max(0, i - 80):i + 120].replace("\n", " ")[:200])
    else:
        w(f"row key {hit[0][:80]}")
except Exception as e:
    w(f"identity read failed {type(e).__name__}: {e}")

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {OUT} lines {len(lines)}")
