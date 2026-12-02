# Filtered reference list. Instruction-shaped 32-bit operands only, plus the
# reset-head and heap sites. Replaces the unfiltered word scan.
import pathlib
import struct

ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
RES = (ROOT / "inputs" / "02_0106_458c0020.decoded.bin").read_bytes()
OUT = ROOT / "work" / "out"
BASE = 0x60021020
TAIL_LO = 0x61AA4800
TAIL_HI = BASE + len(MAIN)
UNC = 0xC0000000
FLASH0 = 0x50000020
IMM72 = set(range(0x30, 0x3C))
ABS72 = set(range(0x28, 0x2C))

lines = []


def say(s=""):
    lines.append(s)


def u32(b, o):
    return struct.unpack_from("<I", b, o)[0]


def h8(v):
    return "0x%08x" % (v & 0xFFFFFFFF)


def kind_of(b0, b1):
    if b0 == 0xFC and (b1 >> 2) in IMM72:
        names = {0x30: "add", 0x31: "sub", 0x32: "cmp", 0x33: "mov",
                 0x34: "add", 0x35: "sub", 0x36: "cmp", 0x37: "mov",
                 0x38: "and", 0x39: "or", 0x3A: "xor", 0x3B: "btst"}
        reg = "d" if (b1 >> 2) < 0x34 or (b1 >> 2) >= 0x38 else "a"
        if (b1 >> 2) in (0x33, 0x37):
            reg = "d" if (b1 >> 2) == 0x33 else "a"
        return "%s-imm %s%d" % (names[b1 >> 2], reg, b1 & 3)
    if b0 == 0xFC and (b1 >> 2) in ABS72:
        return "abs-load op1=%02x" % b1
    if b0 == 0xFC and (b1 & 0xF0) == 0x80:
        return "abs-store op1=%02x" % b1
    return None


def region(v):
    c = v ^ UNC if (v >> 28) == 0xA else v
    if TAIL_LO <= c < 0x61AAD000:
        return "before-block"
    if 0x61AAD000 <= c < 0x61AAE000:
        return "pwr-window"
    if 0x61AAE000 <= c < TAIL_HI:
        return "after-block"
    if flash_lo <= v < flash_hi:
        return "flash-tail"
    return "other"


flash_lo = TAIL_LO - BASE + FLASH0
flash_hi = TAIL_HI - BASE + FLASH0


def scan(label, blob, base):
    hits = []
    n = len(blob) - 6
    for i in range(n):
        if blob[i] != 0xFC:
            continue
        k = kind_of(blob[i], blob[i + 1])
        if k is None:
            continue
        v = u32(blob, i + 2)
        c = v ^ UNC if (v >> 28) == 0xA else v
        in_tail = TAIL_LO <= c < TAIL_HI or flash_lo <= v < flash_hi
        if not in_tail:
            continue
        site = base + i if base is not None else i
        hits.append((label, site, k, v, region(v), blob[i:i + 6].hex()))
    return hits


say("instruction-shaped operands into the tail")
say("tail %s..%s uncached %s..%s flash %s..%s" % (
    h8(TAIL_LO), h8(TAIL_HI), h8(TAIL_LO ^ UNC), h8(TAIL_HI ^ UNC), h8(flash_lo), h8(flash_hi)))
main_hits = scan("main", MAIN, BASE)
res_hits = scan("res", RES, None)
say("main %d resource %d" % (len(main_hits), len(res_hits)))
for row in main_hits:
    say("  %s site %s %s value %s %s bytes %s" % row)
say("resource hits")
for row in res_hits:
    label, site, k, v, reg, raw = row
    say("  res file+%s %s value %s %s bytes %s" % (h8(site), k, h8(v), reg, raw))

# bucket the main hits
say("")
say("main hits by region")
from collections import Counter
c = Counter(h[4] for h in main_hits)
for k, n in sorted(c.items()):
    say("  %s %d" % (k, n))

# strings in the 4 KiB window, NUL-terminated printable
say("")
say("C strings in 0x61aad000..0x61aae000")
o = 0x61AAD000 - BASE
blob = MAIN[o:o + 0x1000]
i = 0
while i < len(blob):
    if 32 <= blob[i] < 127:
        j = i
        while j < len(blob) and 32 <= blob[j] < 127:
            j += 1
        if j - i >= 6 and (j == len(blob) or blob[j] == 0):
            say("  %s %s" % (h8(0x61AAD000 + i), blob[i:j].decode("ascii")))
        i = j + 1
    else:
        i += 1

# how many 0xff inside the 0x1000 window, and first/last non-ff
win = MAIN[o:o + 0x1000]
nz = [k for k, b in enumerate(win) if b != 0xFF]
say("")
say("4k window non-ff %d first +%s last +%s" % (
    len(nz), h8(nz[0]) if nz else "-", h8(nz[-1]) if nz else "-"))
# bytes after last non-ff
say("bytes 0x61aaddc0..0x61aae000 ff %d" % win[0xDC0:].count(0xFF))

# exact length constant 0x1000 near the fifth copy, and the bytes of that copy
say("")
say("reset head 0x60021100..0x60021280 hex, 16 per line")
a = 0x60021100 - BASE
for p in range(a, a + 0x180, 16):
    chunk = MAIN[p:p + 16]
    say("%s  %s" % (h8(BASE + p), chunk.hex()))

# context of the other 0xa1aad000 sites
say("")
say("other 0xa1aad000 instruction sites, 24 bytes before the opcode")
for site in (0x6002120D, 0x60029BF4, 0x60029F79, 0x6002A305):
    p = site - BASE
    say("%s  %s" % (h8(site - 8), MAIN[p - 8:p + 16].hex()))

# heap / bss window
say("")
say("heap window 0x60023f80..0x60024600")
a = 0x60023F80 - BASE
for p in range(a, a + 0x280, 16):
    say("%s  %s" % (h8(BASE + p), MAIN[p:p + 16].hex()))

say("")
say("second heap site 0x6040cf60..0x6040d000")
a = 0x6040CF60 - BASE
for p in range(a, a + 0x80, 16):
    say("%s  %s" % (h8(BASE + p), MAIN[p:p + 16].hex()))

say("")
say("flash-end site 0x60045640..0x60045700")
a = 0x60045640 - BASE
for p in range(a, a + 0xC0, 16):
    say("%s  %s" % (h8(BASE + p), MAIN[p:p + 16].hex()))

# who names the firmup strings
say("")
say("instruction operands equal to firmup / flash strings")
needles = {
    0x60EF7714: "start_usb_firmup",
    0x60EF7726: "Execute_FirmwareUpdate",
    0x60047798: "FlashRead",
    0x600258AF: "BadBlock",
    0x612EA303: "DCOLYMP",
    0x606253B5: "DCOLYMP-2",
}
# also find every string address by scanning nearby loads: any imm of an address
# inside 0x60ef7700..0x60ef7b00
want_lo, want_hi = 0x60EF7700, 0x60EF7C00
n = len(MAIN) - 6
found = []
for i in range(n):
    if MAIN[i] != 0xFC:
        continue
    k = kind_of(MAIN[i], MAIN[i + 1])
    if not k:
        continue
    v = u32(MAIN, i + 2)
    if want_lo <= v < want_hi or v in needles:
        found.append((BASE + i, k, v))
say("loads of firmup string page %d" % len(found))
for site, k, v in found:
    say("  %s %s %s" % (h8(site), k, h8(v)))

text = "\n".join(lines) + "\n"
(OUT / "refs.txt").write_text(text, encoding="utf-8", newline="\n")
print("main hits", len(main_hits), "res", len(res_hits), "lines", len(lines))
print("regions", dict(c))
