# T26 static scan of the image tail past section 10.
# Reads inputs only. Writes work/out/scan.txt and work/out/refs.txt.
import pathlib
import struct

ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
RES = (ROOT / "inputs" / "02_0106_458c0020.decoded.bin").read_bytes()
OUT = ROOT / "work" / "out"
OUT.mkdir(parents=True, exist_ok=True)

BASE = 0x60021020
FLASH0 = 0x50000020
TAIL_LO = 0x61AA4800
TAIL_HI = BASE + len(MAIN)  # 0x62020fe0 when the file is 0x1ffffc0 bytes
UNC = 0xC0000000

lines = []


def say(s=""):
    lines.append(s)


def u32(b, o):
    return b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)


def h8(v):
    return "0x%08x" % (v & 0xFFFFFFFF)


def rt(off):
    return BASE + off


def flash_of(addr):
    return (addr - BASE + FLASH0) & 0xFFFFFFFF


say("main bytes %d %s" % (len(MAIN), h8(len(MAIN))))
say("resource bytes %d %s" % (len(RES), h8(len(RES))))
say("runtime base %s exclusive end %s" % (h8(BASE), h8(TAIL_HI)))
say("tail %s .. %s (%d bytes)" % (h8(TAIL_LO), h8(TAIL_HI), TAIL_HI - TAIL_LO))
say("tail file %s .. %s flash %s .. %s" % (
    h8(TAIL_LO - BASE), h8(TAIL_HI - BASE), h8(flash_of(TAIL_LO)), h8(flash_of(TAIL_HI))))

# --- section table and end switch (same shape as facts.mjs sectionEnds) ---
TABLE = 0x60029B28
toff = TABLE - BASE
say("")
say("section table %s file %s" % (h8(TABLE), h8(toff)))
rows = []
for i in range(12):
    o = toff + 12 * i
    dest, src, flag = struct.unpack_from("<III", MAIN, o)
    rows.append((dest, src, flag))
    say("  row %d dest %s src %s flag %d raw %s" % (
        i + 1, h8(dest), h8(src), flag, MAIN[o:o + 12].hex()))

SW = 0x50024E4C  # disassembly / flash-file notation used by sectionEnds
so = SW - 0x50000000
say("")
say("end switch file %s bytes %s" % (h8(so), MAIN[so:so + 22].hex()))
count = MAIN[so + 6]
jt_rt = u32(MAIN, so + 14)
jt = jt_rt - BASE
say("count %d jump table runtime %s file %s" % (count, h8(jt_rt), h8(jt)))
ends = []
for n in range(1, count + 1):
    c_rt = u32(MAIN, jt + 4 * (n - 1))
    c = c_rt - BASE
    imm = u32(MAIN, c + 2)
    ends.append((n, BASE + c, imm, MAIN[c:c + 6].hex()))
    say("  case %d at %s bytes %s imm %s" % (n, h8(BASE + c), MAIN[c:c + 6].hex(), h8(imm)))

say("")
say("section spans")
for i, (dest, src, flag) in enumerate(rows[:count]):
    end = ends[i][2]
    say("  %d dest %s end %s len %d src %s flag %d in-place %s" % (
        i + 1, h8(dest), h8(end), end - dest, h8(src), flag,
        "yes" if dest == BASE + (src - FLASH0) else "NO"))

# --- non-ff runs in the tail ---
lo = TAIL_LO - BASE
hi = len(MAIN)
ff = 0
runs = []
i = lo
while i < hi:
    if MAIN[i] == 0xFF:
        ff += 1
        i += 1
        continue
    j = i + 1
    while j < hi and MAIN[j] != 0xFF:
        j += 1
    runs.append((rt(i), rt(j), j - i))
    i = j
non = (hi - lo) - ff
say("")
say("tail ff %d non-ff %d runs %d" % (ff, non, len(runs)))
for a, b, n in runs:
    say("  run %s .. %s len %d" % (h8(a), h8(b), n))

# span covering the runs, plus 16 bytes of context
if runs:
    span_lo = runs[0][0]
    span_hi = runs[-1][1]
else:
    span_lo, span_hi = TAIL_LO, TAIL_LO
say("")
say("run span %s .. %s (%d)" % (h8(span_lo), h8(span_hi), span_hi - span_lo))

# strings inside the runs
say("")
say("strings len>=4 in runs")
for a, b, n in runs:
    blob = MAIN[a - BASE:b - BASE]
    s = []
    cur = []
    start = None
    for k, c in enumerate(blob):
        if 32 <= c < 127:
            if start is None:
                start = k
            cur.append(chr(c))
        else:
            if len(cur) >= 4:
                say("  %s %s" % (h8(a + start), "".join(cur)))
            cur = []
            start = None
    if len(cur) >= 4:
        say("  %s %s" % (h8(a + start), "".join(cur)))

# hex dump of the run span
dump = []
dump.append("hex of %s .. %s" % (h8(span_lo), h8(span_hi)))
o0 = span_lo - BASE
o1 = span_hi - BASE
for o in range(o0, o1, 16):
    chunk = MAIN[o:o + 16]
    hexpart = " ".join("%02x" % c for c in chunk)
    asc = "".join(chr(c) if 32 <= c < 127 else "." for c in chunk)
    dump.append("%s  %-48s  %s" % (h8(rt(o)), hexpart, asc))
# u32 view
dump.append("")
dump.append("u32 of run span")
for o in range(o0, o1 - 3, 4):
    v = u32(MAIN, o)
    kind = ""
    if TAIL_LO <= v < TAIL_HI:
        kind = " TAIL"
    elif 0x60000000 <= v < 0x78000000:
        kind = " DRAM"
    elif 0xA0000000 <= v < 0xB8000000:
        kind = " UNCACHED"
    elif 0x50000000 <= v < 0x52000000:
        kind = " FLASH"
    dump.append("  %s %s%s" % (h8(rt(o)), h8(v), kind))

# sums that a checksum might match
def sum_u32(o, n):
    s = 0
    for k in range(0, n - 3, 4):
        s = (s + u32(MAIN, o + k)) & 0xFFFFFFFF
    return s

def sum_u8(o, n):
    return sum(MAIN[o:o + n]) & 0xFFFFFFFF

dump.append("")
dump.append("window sums")
for name, a, n in (
    ("span", span_lo, span_hi - span_lo),
    ("4k-at-first-run", runs[0][0] if runs else TAIL_LO, 0x1000),
):
    o = a - BASE
    if o < 0 or o + n > len(MAIN):
        continue
    dump.append("  %s %s len %d sum8 %s sum32 %s last-u32 %s" % (
        name, h8(a), n, h8(sum_u8(o, n)), h8(sum_u32(o, n)),
        h8(u32(MAIN, o + n - 4)) if n >= 4 else "-"))

(OUT / "tail-dump.txt").write_text("\n".join(dump) + "\n", encoding="utf-8", newline="\n")
say("wrote tail-dump.txt lines %d" % len(dump))

# --- exact watchlist ---
WATCH = [
    0x619FD000, 0x61AA42F0, 0x61AA4800, 0x61AAD000, 0x61AADDC0, 0x61AAE000,
    0x62000000, 0x62020FE0, 0x62021000, 0x62021020,
    0x62424700, 0x6268D380, 0x62A00000, 0x62C00000,
    0x519DC000, 0x51A83800, 0x51A8C000, 0x51AADDC0, 0x51FFFFE0,
    0xA19FD000, 0xA1AA4800, 0xA1AAD000, 0xA1AAE000, 0xA2020FE0,
    0x60029B28, 0xA32DE590, 0x62960794, 0x629607A0,
    0x5000230F, 0x6002332F, 0x600232D1,
]


def find_all(blob, pat):
    start = 0
    hits = []
    while True:
        i = blob.find(pat, start)
        if i < 0:
            return hits
        hits.append(i)
        start = i + 1


IMM72 = set(range(0x30, 0x3C))  # add/sub/cmp/mov/and/or/xor/btst imm32
ABS72 = set(range(0x28, 0x2C))  # mov/movbu/movhu (abs32), reg


def classify(blob, off):
    if off < 2:
        return "bare", ""
    b0, b1 = blob[off - 2], blob[off - 1]
    if b0 == 0xFC and (b1 >> 2) in IMM72:
        return "imm32", "op1=%02x" % b1
    if b0 == 0xFC and (b1 >> 2) in ABS72:
        return "abs32", "op1=%02x" % b1
    if b0 == 0xFC and (b1 & 0xF0) == 0x80:
        return "abs-store", "op1=%02x" % b1
    if b0 == 0xFC and b1 == 0xFF:
        return "calls-rel32", ""
    if b0 == 0xFE and b1 in (0x0E, 0x1E, 0x2E, 0x3E, 0x4E, 0x5E):
        return "fe-abs", "op1=%02x" % b1
    return "bare", ""


say("")
say("watchlist sites in main (every offset)")
for v in WATCH:
    pat = struct.pack("<I", v)
    hits = find_all(MAIN, pat)
    kinds = []
    for i in hits:
        kind, detail = classify(MAIN, i)
        kinds.append("%s@%s:%s%s" % (kind, h8(rt(i)), detail, "" if (i & 3) == 0 else ":unaligned"))
    say("  %s count %d %s" % (h8(v), len(hits), " ".join(kinds[:40])))
    if len(kinds) > 40:
        say("    ... %d more" % (len(kinds) - 40))

say("")
say("watchlist sites in resource, aligned or imm32 only, first 20")
for v in WATCH:
    pat = struct.pack("<I", v)
    hits = find_all(RES, pat)
    shown = []
    for i in hits:
        kind, detail = classify(RES, i)
        if (i & 3) == 0 or kind != "bare":
            shown.append("%s@file+%s:%s" % (kind, h8(i), detail))
            if len(shown) >= 20:
                break
    say("  %s raw %d shown %d %s" % (h8(v), len(hits), len(shown), " ".join(shown)))

# --- every word pointing into the tail, both views and the flash view ---
RANGES = [
    ("dram", TAIL_LO, TAIL_HI),
    ("uncached", TAIL_LO ^ UNC, TAIL_HI ^ UNC),
    ("flash", flash_of(TAIL_LO), flash_of(TAIL_HI)),
]


def in_ranges(v):
    for name, a, b in RANGES:
        if a <= v < b:
            return name
    return None


def scan_blob(label, blob, site_base):
    """site_base is added to the file offset to name the site, or None for a file offset."""
    hits = []
    n = len(blob) - 3
    highs = set()
    for _, a, b in RANGES:
        for hb in range((a >> 24) & 0xFF, ((b - 1) >> 24) + 1):
            highs.add(hb)
    for i in range(n):
        hb = blob[i + 3]
        if hb not in highs:
            continue
        v = u32(blob, i)
        name = in_ranges(v)
        if name is None:
            continue
        kind, detail = classify(blob, i)
        site = (site_base + i) if site_base is not None else i
        hits.append((label, name, site, v, i & 3, kind, detail))
    return hits


say("")
say("scanning main for tail pointers")
main_hits = scan_blob("main", MAIN, BASE)
say("main tail-pointer words %d" % len(main_hits))
say("scanning resource for tail pointers")
res_hits = scan_blob("res", RES, None)
say("resource tail-pointer words %d" % len(res_hits))

ref_lines = []


def ref(s=""):
    ref_lines.append(s)


ref("main hits %d resource hits %d" % (len(main_hits), len(res_hits)))
ref("ranges dram %s..%s uncached %s..%s flash %s..%s" % (
    h8(TAIL_LO), h8(TAIL_HI), h8(TAIL_LO ^ UNC), h8(TAIL_HI ^ UNC),
    h8(flash_of(TAIL_LO)), h8(flash_of(TAIL_HI))))


def summarize(title, hits, site_name):
    ref("")
    ref(title)
    by_kind = {}
    by_page = {}
    outside = []
    inside = []
    for label, name, site, v, align, kind, detail in hits:
        by_kind[(name, kind)] = by_kind.get((name, kind), 0) + 1
        page = v & ~0xFFFF
        by_page[(name, page)] = by_page.get((name, page), 0) + 1
        # a site inside the tail's own file bytes
        in_tail_file = False
        if label == "main":
            in_tail_file = TAIL_LO <= site < TAIL_HI
        if in_tail_file:
            inside.append((label, name, site, v, align, kind, detail))
        else:
            outside.append((label, name, site, v, align, kind, detail))
    ref("by kind %s" % dict(by_kind))
    ref("by target page")
    for k in sorted(by_page):
        ref("  %s %s %d" % (k[0], h8(k[1]), by_page[k]))
    ref("outside-tail sites %d inside-tail sites %d" % (len(outside), len(inside)))
    ref("outside sites (all)")
    for row in outside:
        label, name, site, v, align, kind, detail = row
        ref("  %s %s site %s value %s align %d %s %s" % (
            label, name, site_name(label, site), h8(v), align, kind, detail))
    ref("inside sites that are imm32 or abs32")
    for row in inside:
        label, name, site, v, align, kind, detail = row
        if kind == "bare":
            continue
        ref("  %s %s site %s value %s align %d %s %s" % (
            label, name, site_name(label, site), h8(v), align, kind, detail))
    ref("inside bare aligned, first 80")
    nshown = 0
    for row in inside:
        label, name, site, v, align, kind, detail = row
        if kind != "bare" or align != 0:
            continue
        ref("  %s %s site %s value %s" % (label, name, site_name(label, site), h8(v)))
        nshown += 1
        if nshown >= 80:
            break
    ref("inside bare aligned count %d" % sum(1 for r in inside if r[5] == "bare" and r[4] == 0))


def site_name(label, site):
    if label == "main":
        return h8(site)
    return "file+" + h8(site)


summarize("MAIN", main_hits, site_name)
summarize("RESOURCE", res_hits, site_name)

# --- REL32 / REL16 into the tail from the main image ---
say("")
say("control transfers into the tail")
rel_hits = []
n = len(MAIN) - 6
for i in range(n):
    op = MAIN[i]
    rel = None
    kind = None
    if op == 0xDC and i + 5 <= len(MAIN):  # jmp rel32
        rel = struct.unpack_from("<i", MAIN, i + 1)[0]
        kind = "jmp32"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xDD and i + 7 <= len(MAIN):  # call rel32
        rel = struct.unpack_from("<i", MAIN, i + 1)[0]
        kind = "call32"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xFC and MAIN[i + 1] == 0xFF and i + 6 <= len(MAIN):  # calls rel32
        rel = struct.unpack_from("<i", MAIN, i + 2)[0]
        kind = "calls32"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xCC and i + 3 <= len(MAIN):  # jmp rel16
        rel = struct.unpack_from("<h", MAIN, i + 1)[0]
        kind = "jmp16"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xCD and i + 5 <= len(MAIN):  # call rel16
        rel = struct.unpack_from("<h", MAIN, i + 1)[0]
        kind = "call16"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    else:
        continue
    if TAIL_LO <= tgt < TAIL_HI or (TAIL_LO ^ UNC) <= tgt < (TAIL_HI ^ UNC):
        rel_hits.append((kind, rt(i), tgt, rel))
say("rel hits %d" % len(rel_hits))
for kind, site, tgt, rel in rel_hits[:200]:
    say("  %s site %s target %s rel %d" % (kind, h8(site), h8(tgt), rel))
if len(rel_hits) > 200:
    say("  ... %d more" % (len(rel_hits) - 200))

# --- instruction-immediate histogram above 0x61800000 ---
say("")
say("imm32 instruction targets by 64KiB, 0x61800000..0x68000000 and uncached")
pages = {}
n = len(MAIN) - 6
for i in range(n):
    if MAIN[i] != 0xFC:
        continue
    op1 = MAIN[i + 1]
    if (op1 >> 2) not in IMM72 and (op1 >> 2) not in ABS72:
        continue
    v = u32(MAIN, i + 2)
    cached = v ^ UNC if (v >> 28) == 0xA else v
    if not (0x61800000 <= cached < 0x68000000):
        continue
    page = cached & ~0xFFFF
    pages[page] = pages.get(page, 0) + 1
for page in sorted(pages):
    mark = ""
    if TAIL_LO <= page < TAIL_HI or (page <= TAIL_LO < page + 0x10000):
        mark = " TAIL"
    elif page >= TAIL_HI:
        mark = " PAST-IMAGE"
    say("  %s %d%s" % (h8(page), pages[page], mark))

# --- ASCII needles ---
needles = [
    b"Execute_FirmwareUpdate", b"start_usb_firmup", b"FIRMUP", b"firmup",
    b"checksum", b"CheckSum", b"CHECKSUM", b"olycompress", b"OLYCOMPRESS",
    b"FlashRead", b"FlashWrite", b"bad block", b"BadBlock", b"NAND",
    b"nand erase", b"crc32", b"CRC", b"DCOLYMP",
]
say("")
say("ascii needles in main")
for pat in needles:
    hits = find_all(MAIN, pat)
    shown = ", ".join(h8(rt(i)) for i in hits[:12])
    say("  %s count %d %s" % (pat.decode("ascii", "replace"), len(hits), shown))

say("")
say("ascii needles in resource (file offsets)")
for pat in (b"Execute_FirmwareUpdate", b"FIRMUP", b"olycompress", b"checksum", b"DCOLYMP"):
    hits = find_all(RES, pat)
    shown = ", ".join(h8(i) for i in hits[:8])
    say("  %s count %d %s" % (pat.decode(), len(hits), shown))

# head immediates
say("")
say("imm32/abs32 in the first 0x400 file bytes")
for i in range(0, 0x400):
    if MAIN[i] != 0xFC:
        continue
    op1 = MAIN[i + 1]
    if (op1 >> 2) not in IMM72 and (op1 >> 2) not in ABS72 and (op1 & 0xF0) != 0x80:
        continue
    if i + 6 > len(MAIN):
        continue
    v = u32(MAIN, i + 2)
    say("  %s op1 %02x value %s" % (h8(rt(i)), op1, h8(v)))

text = "\n".join(lines) + "\n"
(OUT / "scan.txt").write_text(text, encoding="utf-8", newline="\n")
(OUT / "refs.txt").write_text("\n".join(ref_lines) + "\n", encoding="utf-8", newline="\n")
print("scan lines", len(lines), "refs lines", len(ref_lines))
print("tail runs", len(runs), "ff", ff, "non", non)
print("main hits", len(main_hits), "res hits", len(res_hits), "rel", len(rel_hits))
