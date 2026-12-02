# Callers of the linked power block, and a count of flash-window immediates.
import pathlib
import struct

ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
OUT = ROOT / "work" / "out"
BASE = 0x60021020
IMM72 = set(range(0x30, 0x3C))
ABS72 = set(range(0x28, 0x2C))
lines = []


def say(s=""):
    lines.append(s)


def u32(o):
    return struct.unpack_from("<I", MAIN, o)[0]


def h8(v):
    return "0x%08x" % (v & 0xFFFFFFFF)


say("mov/add/cmp/abs immediates in 0x50002000..0x50003000 (the copy destination)")
n = 0
for i in range(len(MAIN) - 6):
    if MAIN[i] != 0xFC:
        continue
    op = MAIN[i + 1]
    if (op >> 2) not in IMM72 and (op >> 2) not in ABS72 and (op & 0xF0) != 0x80:
        continue
    v = u32(i + 2)
    if 0x50002000 <= v < 0x50003000:
        n += 1
        say("  %s op1 %02x value %s" % (h8(BASE + i), op, h8(v)))
say("count %d" % n)

say("")
say("instruction immediates in 0x50000000..0x50002000, first 40 and count")
c = 0
shown = 0
for i in range(len(MAIN) - 6):
    if MAIN[i] != 0xFC:
        continue
    op = MAIN[i + 1]
    if (op >> 2) not in IMM72 and (op >> 2) not in ABS72:
        continue
    v = u32(i + 2)
    if 0x50000000 <= v < 0x50002000:
        c += 1
        if shown < 40:
            say("  %s op1 %02x value %s" % (h8(BASE + i), op, h8(v)))
            shown += 1
say("count %d" % c)

# who names 0x61aae600 / 0xa1aae600 / 0xa1aae620 exactly, any alignment, opcode-shaped only already known.
# calls whose target, if the power block runs at 0x50002000, land in 0x60000000..0x62000000.
# From the block, external call rel32: target_at_5000 = (0x50002000 + (site - 0x61aad000)) + rel
say("")
say("rel32 calls inside the 4k block, retargeted to base 0x50002000")
o0 = 0x61AAD000 - BASE
blob = MAIN[o0:o0 + 0x1000]
for i in range(len(blob) - 7):
    op = blob[i]
    if op == 0xDD:
        rel = struct.unpack_from("<i", blob, i + 1)[0]
        kind = "call32"
    elif op == 0xDC:
        rel = struct.unpack_from("<i", blob, i + 1)[0]
        kind = "jmp32"
    elif op == 0xFC and blob[i + 1] == 0xFF:
        rel = struct.unpack_from("<i", blob, i + 2)[0]
        kind = "calls32"
    else:
        continue
    run = (0x50002000 + i + rel) & 0xFFFFFFFF
    here = (0x61AAD000 + i + rel) & 0xFFFFFFFF
    # keep only targets that land in the firmware image when run from 0x50002000
    if 0x60000000 <= run < 0x62021020 or 0x50002000 <= run < 0x50003000:
        say("  %s file+%s run-at-5000 %s run-at-61aa %s rel %d" % (
            kind, h8(i), h8(run), h8(here), rel))

text = "\n".join(lines) + "\n"
(OUT / "power-targets.txt").write_text(text, encoding="utf-8", newline="\n")
print("lines", len(lines))
print(text[:2500])
