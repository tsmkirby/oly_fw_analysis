# Static scan of UI 2017 / 2031 / 2034 descriptors, menu rows, and nearby cursor ids.
# Read-only. Image base of decoded main is 0x60021020 (T10b).
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MAIN = ROOT / "inputs" / "00_0100_50000020.decoded.bin"
RES = ROOT / "inputs" / "02_0106_458c0020.decoded.bin"
OUT = ROOT / "work" / "out" / "static-scan-v1.txt"
BASE = 0x60021020

IDS = [2017, 2031, 2034]
NEAR = list(range(2007, 2040))

def load(p):
    return p.read_bytes()

main = load(MAIN)
res = load(RES)

def va(off):
    return BASE + off

def off(addr):
    return addr - BASE

def u16(b, o):
    return struct.unpack_from("<H", b, o)[0]

def u32(b, o):
    return struct.unpack_from("<I", b, o)[0]

lines = []
def w(s=""):
    lines.append(s)

w(f"main bytes {len(main)} sha-not-here")
w(f"res bytes {len(res)}")

# Descriptor table 0x6061912c stride 20 count 0x6b0
DESC = 0x6061912c
STRIDE = 20
COUNT = 0x6B0
w("\n== descriptor table ==")
hits = {}
for i in range(COUNT):
    a = DESC + i * STRIDE
    o = off(a)
    if o < 0 or o + STRIDE > len(main):
        w(f"table overrun at {i} {a:#x}")
        break
    sid = u16(main, o)
    if sid in NEAR or sid in IDS:
        raw = main[o:o+STRIDE].hex()
        rec = {
            "i": i,
            "addr": a,
            "id": sid,
            "flags": u16(main, o+2),
            "vtable": u32(main, o+4),
            "second": u32(main, o+8),
            "nbytes": u16(main, o+0xC),
            "vstride": u16(main, o+0xE),
            "tail": u32(main, o+0x10),
            "type": main[o+0x11],
            "raw": raw,
        }
        hits.setdefault(sid, []).append(rec)
        w(f"id {sid} rec {i} @ {a:#x} flags {rec['flags']:#06x} vtab {rec['vtable']:#x} second {rec['second']:#x} bytes {rec['nbytes']} stride {rec['vstride']} tail {rec['tail']:#x} type {rec['type']} raw {raw}")
        vt = rec["vtable"]
        if BASE <= vt < BASE + len(main) and rec["nbytes"] and rec["vstride"] in (1, 2):
            n = rec["nbytes"] // rec["vstride"]
            vo = off(vt)
            vals = []
            for k in range(min(n, 64)):
                if rec["vstride"] == 1:
                    vals.append(main[vo+k])
                else:
                    vals.append(u16(main, vo+k*2))
            w(f"  values[{n}] {vals}")

w("\nmissing from descriptor table: " + str([i for i in IDS if i not in hits]))

# Menu rows: scan a window for leading u32 equal to the ids, 4-aligned.
w("\n== u32 id hits (4-aligned) in main ==")
want = {i: i.to_bytes(4, "little") for i in IDS}
# also u16 followed by zeros is the same 4 bytes for ids < 65536
for sid, pat in want.items():
    start = 0
    n = 0
    while True:
        j = main.find(pat, start)
        if j < 0:
            break
        if j % 4 == 0:
            a = va(j)
            ctx = main[max(0, j-16):j+48].hex()
            w(f"id {sid} @ {a:#x} ctx {ctx}")
            n += 1
        start = j + 1
    w(f"id {sid} aligned u32 count {n}")

# Resource 0106 name slots. T3g: stride 52, base file offset 0x28803f0, slot = UI id.
w("\n== resource 0106 stride-52 slots ==")
RBASE = 0x28803F0
RSTRIDE = 52
for sid in IDS + [364, 657, 659, 2015, 2016, 2029, 2030, 2032, 2033]:
    o = RBASE + sid * RSTRIDE
    if o < 0 or o + RSTRIDE > len(res):
        w(f"id {sid} resource slot out of range off {o:#x}")
        continue
    raw = res[o:o+RSTRIDE]
    # printable ascii runs
    asc = "".join(chr(b) if 32 <= b < 127 else "." for b in raw)
    w(f"id {sid} res@{o:#x} {raw.hex()} | {asc}")

OUT.parent.mkdir(parents=True, exist_ok=True)
# Halfword hits outside function bodies.
w("\n== u16 hits outside functions ==")
tsv = ROOT / "ref" / "analysis" / "decompiled-main" / "functions.tsv"
covered = bytearray(len(main))
nfun = 0
with tsv.open(encoding="utf-8") as f:
    next(f)
    for line in f:
        parts = line.split("\t")
        if len(parts) < 3:
            continue
        try:
            a = int(parts[0], 16)
            n = int(parts[2])
        except ValueError:
            continue
        o = a - BASE
        if o < 0 or n <= 0:
            continue
        if o + n > len(covered):
            n = len(covered) - o
        if n > 0:
            covered[o:o+n] = b"\x01" * n
            nfun += 1
w(f"functions marked {nfun}")

def outside(o, n):
    return not any(covered[o:o+n])

for sid in IDS:
    pat = sid.to_bytes(2, "little")
    start = 0
    shown = 0
    total = 0
    while True:
        j = main.find(pat, start)
        if j < 0:
            break
        if j % 2 == 0 and outside(j, 2):
            total += 1
            if shown < 40:
                a = va(j)
                window = main[j:j+32]
                words = [u16(window, k) if k+2 <= len(window) else None for k in range(0, 32, 2)]
                w(f"id {sid} u16 @ {a:#x} next16 {words}")
                shown += 1
        start = j + 1
    w(f"id {sid} outside-function u16 count {total}")

# Decode the 0x606a tables as u32 runs.
w("\n== u32 runs around the data hits ==")
for addr in (0x606a3e00, 0x606a4100, 0x606ab900, 0x60a62000):
    o = off(addr)
    w(f"-- {addr:#x}")
    vals = []
    for k in range(0, 256, 4):
        v = u32(main, o+k)
        vals.append(v)
    # print in rows of 8
    for r in range(0, len(vals), 8):
        chunk = vals[r:r+8]
        w(f"  {addr+r*4:#x}: " + " ".join(f"{v:5d}" if v < 100000 else f"{v:#x}" for v in chunk))

w("\n== focused windows ==")
def dump(addr, n, note):
    o = off(addr)
    b = main[o:o+n]
    w(f"\n{note} {addr:#x}")
    for r in range(0, n, 16):
        chunk = b[r:r+16]
        hx = chunk.hex()
        u16s = " ".join(f"{u16(chunk,k):5d}" if k+2 <= len(chunk) else "" for k in range(0, 16, 2))
        w(f"  {addr+r:#x} {hx}  {u16s}")

dump(0x6158dc44, 72, "known page27 rows")
dump(0x61441440, 128, "2017 window")
dump(0x61440740, 128, "2031 window")
dump(0x614440c0, 128, "2034 window")
dump(0x614709a0, 96, "2034 second")
dump(0x605fa820, 160, "id list A")
dump(0x605fb040, 160, "id list B")
dump(0x60361680, 96, "pair table")
dump(0x60359580, 96, "2034 pairs")
dump(0x614d1960, 80, "2017 zeros")
dump(0x6153a180, 96, "2031 menuish")
dump(0x606fde40, 96, "id step-3 list")

# sequential list bounds
w("\n== list A extent ==")
o = off(0x605fa87e)
# walk backward and forward while values are in 1..30000 and increasing-ish
def walk_u16(addr, limit=400):
    o = off(addr)
    vals = []
    # find start: go back while previous looks like an id
    s = o
    for _ in range(limit):
        if s < 2:
            break
        v = u16(main, s-2)
        if 1500 <= v <= 2500:
            s -= 2
        else:
            break
    e = o
    for _ in range(limit):
        if e+2 > len(main):
            break
        v = u16(main, e)
        if 1500 <= v <= 2500:
            e += 2
        else:
            break
    vals = [u16(main, s+i) for i in range(0, e-s, 2)]
    w(f"run {va(s):#x}..{va(e):#x} count {len(vals)} first {vals[:8]} last {vals[-8:]}")
    return vals

walk_u16(0x605fa87e)
walk_u16(0x605fb096)
walk_u16(0x606fde74)

w("\n== 0x8003 bindings in 0x61400000-0x61680000 ==")
lo = off(0x61400000)
hi = off(0x61680000)
sig = []
o = lo
blob = main
while o + 4 <= hi:
    j = blob.find(b"\x03\x80", o, hi)
    if j < 0 or j + 4 > hi:
        break
    if j % 2 == 0:
        sid = u16(blob, j+2)
        if 1900 <= sid <= 2200:
            sig.append((va(j), sid))
    o = j + 2
w(f"count {len(sig)}")
# group by gap
for i, (a, sid) in enumerate(sig):
    if sid in IDS or (i < 8) or (i > len(sig)-3):
        gap = (sig[i+1][0] - a) if i+1 < len(sig) else 0
        w(f"  {a:#x} id {sid} gap {gap}")

# xrefs: search for the binding addresses and a few record-looking bases as immediates
w("\n== address immediates ==")
targets = [0x6144147c, 0x61440780, 0x61444104, 0x60377060, 0x60377148, 0x60377000]
for t in targets:
    pat = struct.pack("<I", t)
    start = 0
    hits = []
    while len(hits) < 8:
        j = main.find(pat, start)
        if j < 0:
            break
        hits.append(va(j))
        start = j + 1
    w(f"  ptr {t:#x} hits {len(hits)} {', '.join(hex(h) for h in hits)}")

w("\n== screen groups in 0x60376f80..0x60377800 ==")
groups = []
cur = []
base_addr = None
for a in range(0x60376f80, 0x60377800, 4):
    v = u32(main, off(a))
    if v == 0:
        if cur:
            groups.append((base_addr, cur))
            cur = []
            base_addr = None
        continue
    if base_addr is None:
        base_addr = a
    sid = None
    if BASE <= v < BASE + len(main) - 4 and u16(main, off(v)) == 0x8003:
        sid = u16(main, off(v)+2)
    cur.append((a, v, sid))
if cur:
    groups.append((base_addr, cur))
w(f"groups {len(groups)}")
for gi, (ga, items) in enumerate(groups):
    ids = [sid for _, _, sid in items if sid]
    mark = ""
    if any(s in IDS for s in ids):
        mark = " TARGET"
    if mark or gi < 3:
        w(f"g{gi} @{ga:#x} n={len(items)} ids={ids}{mark}")

w("\n== who points at target group bases ==")
want_groups = []
for ga, items in groups:
    ids = [sid for _, _, sid in items if sid]
    if any(s in IDS for s in ids):
        want_groups.append((ga, ids, items))
        pat = struct.pack("<I", ga)
        hits = []
        start = 0
        while len(hits) < 6:
            j = main.find(pat, start)
            if j < 0:
                break
            hits.append(va(j))
            start = j + 1
        w(f"group {ga:#x} ids {ids} xref {', '.join(hex(h) for h in hits) or 'none'}")
        # also try pointer to first widget
        w(f"  first widget {items[0][1]:#x} slot {items[0][0]:#x}")

# widget tail fields for the three bindings
w("\n== binding fields ==")
for a, name in ((0x61440780, "2031"), (0x6144147c, "2017"), (0x61444104, "2034")):
    o = off(a)
    fields = {
        "flag": u16(main, o),
        "id": u16(main, o+2),
        "p1": u32(main, o+4),
        "a": u16(main, o+8),
        "b": u16(main, o+10),
        "p2": u32(main, o+12),
        "n": u32(main, o+16),
        "z0": u32(main, o+20),
        "z1": u32(main, o+24),
        "m0": u32(main, o+28),
        "m1": u32(main, o+32),
    }
    w(f"{name} {a:#x} {fields}")
    for label, p in (("p1", fields["p1"]), ("p2", fields["p2"])):
        if BASE <= p < BASE + len(main) - 16:
            dump(p, 32, f"  {name} {label}")

w("\n== cursor link table 0x605b49d4 stride 0x22 count 0x86 ==")
T = 0x605b49d4
STR = 0x22
N = 0x86
# name a few ids
names = {}
import json
namefile = ROOT / "ref" / "analysis" / "review" / "setting-name-candidates.json"
try:
    data = json.loads(namefile.read_text(encoding="utf-8"))
    # file shape unknown; try list or dict
    seq = data
    if isinstance(data, dict):
        seq = data.get("settings") or data.get("names") or data.get("items") or []
        if not seq:
            # maybe {id: name} or list under first key
            for v in data.values():
                if isinstance(v, list) and v and isinstance(v[0], dict) and "id" in v[0]:
                    seq = v
                    break
    if isinstance(seq, list):
        for it in seq:
            if isinstance(it, dict) and "id" in it and "name" in it:
                names[it["id"]] = it["name"]
except Exception as e:
    w("names failed " + str(e))
w(f"names {len(names)}")

def nm(i):
    return names.get(i, "")

found = []
for i in range(N):
    a = T + i * STR
    o = off(a)
    sid = u16(main, o)
    rest = []
    for k in range(1, STR // 2):
        v = u16(main, o + k * 2)
        rest.append(v)
        if v == 0x0C80:
            break
    if sid in IDS or any(v in IDS for v in rest):
        linked = rest[:-1] if rest and rest[-1] == 0x0C80 else rest
        w(f"rec {i} @ {a:#x} key {sid} {nm(sid)}")
        w("  linked " + ", ".join(f"{v} {nm(v)}" for v in linked))
        w("  raw " + " ".join(str(v) for v in rest))
        found.append(sid)
w("target keys present " + str([i for i in IDS if i in found]))

# also show records whose key is a TYPE cursor or art type
w("\n== records whose key name contains CURSOR or TOY or VINTAGE or PART ==")
shown = 0
for i in range(N):
    a = T + i * STR
    o = off(a)
    sid = u16(main, o)
    name = nm(sid)
    if any(s in name for s in ("CURSOR", "TOY", "VINTAGE", "PARTCOLOR", "PART")):
        rest = []
        for k in range(1, STR // 2):
            v = u16(main, o + k * 2)
            rest.append(v)
            if v == 0x0C80:
                break
        linked = rest[:-1] if rest and rest[-1] == 0x0C80 else rest
        w(f"rec {i} key {sid} {name} -> " + ", ".join(f"{v}:{nm(v)}" for v in linked))
        shown += 1
w(f"shown {shown}")

OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {OUT} lines {len(lines)}")
