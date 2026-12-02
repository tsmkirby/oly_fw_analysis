# T26 correction pass. Reads inputs and run-1 scan.txt. Writes only work/out/r2/.
import pathlib
import struct
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
OUT = ROOT / "work" / "out" / "r2"
OUT.mkdir(parents=True, exist_ok=True)

BASE = 0x60021020
FLASH0 = 0x50000020
TAIL_LO = 0x61AA4800
TAIL_HI = BASE + len(MAIN)
BLOB_LO = 0x61AAD000
BLOB_HI = 0x61AADDC0
UNC = 0xC0000000


def h8(v):
    return "0x%08x" % (v & 0xFFFFFFFF)


def u32(b, o):
    return struct.unpack_from("<I", b, o)[0]


def rt(off):
    return BASE + off


def file_of(addr):
    return addr - BASE


def flash_of(addr):
    return FLASH0 + (addr - BASE)


lines = []


def say(s=""):
    lines.append(s)


say("main bytes %d %s" % (len(MAIN), h8(len(MAIN))))
say("runtime base %s exclusive end %s" % (h8(BASE), h8(TAIL_HI)))
say("mapping: file = runtime - %s; flash = %s + file" % (h8(BASE), h8(FLASH0)))
say("delta runtime-to-flash %s (not 0x10000000)" % h8(BASE - FLASH0))
say("")
say("blob runtime %s .. %s (%d bytes)" % (h8(BLOB_LO), h8(BLOB_HI), BLOB_HI - BLOB_LO))
say("blob file %s .. %s" % (h8(file_of(BLOB_LO)), h8(file_of(BLOB_HI))))
say("blob flash %s .. %s" % (h8(flash_of(BLOB_LO)), h8(flash_of(BLOB_HI))))
say("copy source flash 0x51a8c000 length 0x1000 ends 0x51a8d000")
say("non-ff exclusive end flash 0x51a8cdc0 is %d bytes into that copy" % (0x51A8CDC0 - 0x51A8C000))
say("bytes of 0xff after the non-ff end and still inside the 0x1000 copy: %d" % (0x51A8D000 - 0x51A8CDC0))
say("rejected anchor 0x51aaddc0 = runtime end - 0x10000000; file mapping of the same runtime end is 0x51a8cdc0")

# confirm the boundary byte
off_end = file_of(BLOB_HI)
say("byte at file %s (runtime %s) = %02x" % (h8(off_end), h8(BLOB_HI), MAIN[off_end]))
say("byte before it = %02x" % MAIN[off_end - 1])
ff_after = 0
i = off_end
while i < len(MAIN) and MAIN[i] == 0xFF:
    ff_after += 1
    i += 1
say("ff run starting at blob end length %d next runtime %s" % (ff_after, h8(rt(off_end + ff_after))))

# trailer destination in the file
for addr, n in ((0x61AAE000, 16), (0x61AAE600, 32)):
    o = file_of(addr)
    chunk = MAIN[o:o + n]
    say("file %s runtime %s flash %s first %d %s all_ff %s" % (
        h8(o), h8(addr), h8(flash_of(addr)), n, chunk.hex(), str(chunk == b"\xff" * n)))

say("")
say("runs with file and flash")
lo = TAIL_LO - BASE
hi = len(MAIN)
i = lo
runs = []
while i < hi:
    if MAIN[i] == 0xFF:
        i += 1
        continue
    j = i + 1
    while j < hi and MAIN[j] != 0xFF:
        j += 1
    runs.append((rt(i), rt(j), j - i))
    i = j
for a, b, n in runs:
    say("  runtime %s .. %s file %s .. %s flash %s .. %s len %d" % (
        h8(a), h8(b), h8(file_of(a)), h8(file_of(b)), h8(flash_of(a)), h8(flash_of(b)), n))

say("")
say("first 32 bytes at runtime %s file %s" % (h8(BLOB_LO), h8(file_of(BLOB_LO))))
o0 = file_of(BLOB_LO)
say(MAIN[o0:o0 + 32].hex())
say("u32s")
for k in range(0, 32, 4):
    say("  +%02x %s" % (k, h8(u32(MAIN, o0 + k))))
say("last 16 bytes before exclusive end")
say(MAIN[off_end - 16:off_end].hex())
last = u32(MAIN, off_end - 4)
span = BLOB_HI - BLOB_LO
acc = 0
for k in range(0, span - 4, 4):
    acc = (acc + u32(MAIN, o0 + k)) & 0xFFFFFFFF
say("sum of u32 before the final u32 %s" % h8(acc))
say("final u32 %s" % h8(last))
say("final equals that sum %s" % (last == acc))
say("final equals negation of that sum %s" % (last == ((-acc) & 0xFFFFFFFF)))
whole = 0
for k in range(0, span - (span % 4), 4):
    whole = (whole + u32(MAIN, o0 + k)) & 0xFFFFFFFF
say("sum of all u32 in the span %s zero %s" % (h8(whole), whole == 0))
# lengths that a header might hold
cands = {0xDC0, 0x1000, 0xDDC0, 3492, 3520, 0xFF0, span}
say("header-sized values among the first 8 u32:")
for k in range(0, 32, 4):
    v = u32(MAIN, o0 + k)
    say("  +%02x %s %s" % (k, h8(v), "LENGTH-CANDIDATE" if v in cands else ""))

say("")
say("watch exact little-endian counts")
for v in (0x51A8CDC0, 0x51AADDC0, 0x51A8C000, 0x51A8D000, 0x61AAD000, 0x61AADDC0):
    pat = struct.pack("<I", v)
    c = MAIN.count(pat)
    say("  %s count %d" % (h8(v), c))

say("")
say("bytes at runtime 0x607f0b20 for 32")
o = file_of(0x607F0B20)
say(h8(0x607F0B20) + " " + MAIN[o:o + 32].hex())
say("instruction-shaped fc a6 at 0x607f0b33 %s" % (MAIN[file_of(0x607F0B33):file_of(0x607F0B33) + 2].hex()))
imm = u32(MAIN, file_of(0x607F0B33) + 2)
say("imm32 after fc a6 %s" % h8(imm))
rt_of_flash = imm + (BASE - FLASH0)
say("same body byte as runtime %s file %s byte %02x" % (
    h8(rt_of_flash), h8(file_of(rt_of_flash)), MAIN[file_of(rt_of_flash)]))

say("")
say("pointer table runtime 0x60091dcc file %s" % h8(file_of(0x60091DCC)))
o = file_of(0x60091DCC)
for k in range(0, 48, 4):
    v = u32(MAIN, o + k)
    say("  %s %s" % (h8(0x60091DCC + k), h8(v)))
# ascii just after a small window
window = MAIN[o:o + 0x80]
idx = window.find(b"[DbgSup")
say("DbgSup offset in first 0x80 of the table %s" % (h8(idx) if idx >= 0 else "absent"))

say("")
say("section-table bytes after row 10")
toff = file_of(0x60029B28) + 12 * 10
raw = MAIN[toff:toff + 24]
say("file %s runtime %s raw %s" % (h8(toff), h8(rt(toff)), raw.hex()))
say("ascii %s" % "".join(chr(c) if 32 <= c < 127 else "." for c in raw))

# relative transfers, same opcode set as run 1's scan
say("")
say("control-transfer byte patterns whose target is in the tail")
rel_rows = []
n = len(MAIN) - 6
kinds = Counter()
for i in range(n):
    op = MAIN[i]
    if op == 0xDC:
        rel = struct.unpack_from("<i", MAIN, i + 1)[0]
        kind = "jmp32"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xDD:
        rel = struct.unpack_from("<i", MAIN, i + 1)[0]
        kind = "call32"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xFC and MAIN[i + 1] == 0xFF:
        rel = struct.unpack_from("<i", MAIN, i + 2)[0]
        kind = "calls32"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xCC:
        rel = struct.unpack_from("<h", MAIN, i + 1)[0]
        kind = "jmp16"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    elif op == 0xCD:
        rel = struct.unpack_from("<h", MAIN, i + 1)[0]
        kind = "call16"
        tgt = (rt(i) + rel) & 0xFFFFFFFF
    else:
        continue
    if TAIL_LO <= tgt < TAIL_HI or (TAIL_LO ^ UNC) <= tgt < (TAIL_HI ^ UNC):
        kinds[kind] += 1
        rel_rows.append((kind, rt(i), tgt, rel))
say("rel hits %d" % len(rel_rows))
say("by kind %s" % dict(kinds))
disp = Counter(r[3] for r in rel_rows)
say("distinct displacements %d" % len(disp))
say("most common displacements")
for rel, c in disp.most_common(12):
    say("  rel %d %s count %d" % (rel, h8(rel), c))
page = Counter((r[2] & ~0xFFFF) for r in rel_rows)
say("targets by 64KiB page")
for p, c in sorted(page.items()):
    say("  %s %d" % (h8(p), c))

site_path = OUT / "rel-sites.txt"
with site_path.open("w", encoding="utf-8", newline="\n") as f:
    f.write("kind site target rel\n")
    for kind, site, tgt, rel in rel_rows:
        f.write("%s %08x %08x %d\n" % (kind, site, tgt, rel))
say("wrote rel-sites.txt %d" % len(rel_rows))

# aligned words naming the blob, from outside it
say("")
say("aligned u32 outside the blob naming the blob (runtime, uncached, flash)")
ranges = (
    ("dram", BLOB_LO, BLOB_HI),
    ("unc", BLOB_LO ^ UNC, BLOB_HI ^ UNC),
    ("flash", flash_of(BLOB_LO), flash_of(BLOB_HI)),
)
shown = 0
counts = Counter()
for off in range(0, len(MAIN) - 3, 4):
    v = u32(MAIN, off)
    name = None
    for label, a, b in ranges:
        if a <= v < b:
            name = label
            break
    if name is None:
        continue
    site = rt(off)
    if BLOB_LO <= site < BLOB_HI:
        counts["inside-" + name] += 1
        continue
    counts["outside-" + name] += 1
    if shown < 40:
        say("  site %s value %s %s" % (h8(site), h8(v), name))
        shown += 1
say("counts %s" % dict(counts))

text = "\n".join(lines) + "\n"
(OUT / "bytes.txt").write_text(text, encoding="utf-8", newline="\n")
print("bytes lines", len(lines), "rel", len(rel_rows))
