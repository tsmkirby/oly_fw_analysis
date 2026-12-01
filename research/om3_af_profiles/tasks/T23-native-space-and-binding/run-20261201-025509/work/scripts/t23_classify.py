# Classify absolute-word hits inside the FF runs.
# A hit is an instruction immediate when the two bytes before it are fc plus
# an op1 whose high 6 bits select an imm32 ALU/mov form (op1_72 0x30-0x3b).
# Kept separate from t23_scan.py so that script's recorded output stays put.
import pathlib
from collections import defaultdict

BASE = 0x60021020
ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
RES = (ROOT / "inputs" / "02_0106_458c0020.decoded.bin").read_bytes()
OUT = ROOT / "work" / "out"
UNC = 0xC0000000

runs = []
for line in (OUT / "runs.txt").read_text(encoding="utf-8").splitlines():
    if not line or line.startswith("#"):
        continue
    p = line.split()
    runs.append((p[0], int(p[2], 16), int(p[3], 16), int(p[4]), int(p[6])))

wanted = {}
for name, a, b, length, tail in runs:
    for addr in range(a, b):
        wanted.setdefault(addr, []).append((name, "cached"))
        wanted.setdefault(addr ^ UNC, []).append((name, "uncached"))

IMM = set(range(0x30, 0x3C))


def classify_hit(blob, off):
    aligned = (off & 3) == 0
    kind = "bare"
    detail = ""
    if off >= 2 and blob[off - 2] == 0xFC and (blob[off - 1] >> 2) in IMM:
        kind = "imm32"
        detail = "op1=%02x" % blob[off - 1]
    return aligned, kind, detail


def scan(label, blob):
    hits = []
    n = len(blob) - 3
    highs = {0x60, 0x61, 0xA0, 0xA1}
    for i in range(n):
        if blob[i + 3] not in highs:
            continue
        v = blob[i] | (blob[i + 1] << 8) | (blob[i + 2] << 16) | (blob[i + 3] << 24)
        names = wanted.get(v)
        if not names:
            continue
        aligned, kind, detail = classify_hit(blob, i)
        for name, alias in names:
            hits.append((label, name, alias, i, v, aligned, kind, detail))
    return hits


lines = []
def say(s=""):
    lines.append(s)

say("constructor window 0x602153f0")
o = 0x602153F0 - BASE
say(MAIN[o:o + 0x80].hex())

say("")
say("bytes before first three 256-byte runs")
for name, a, b, length, tail in runs[:3]:
    o = a - BASE
    say("%s pre %s" % (name, MAIN[o - 16:o].hex()))

hits = scan("main", MAIN)
say("")
say("main hits %d" % len(hits))
by = defaultdict(lambda: defaultdict(int))
imm_hits = []
for label, name, alias, i, v, aligned, kind, detail in hits:
    by[name][(alias, kind, aligned)] += 1
    if kind == "imm32":
        imm_hits.append((name, alias, BASE + i, v, aligned, detail, MAIN[i - 2:i + 4].hex()))

say("instruction-immediate hits %d" % len(imm_hits))
for row in imm_hits:
    say("  IMM %s %s at 0x%08x value 0x%08x aligned %s %s bytes %s" % row)

say("")
say("per-run main hit kinds")
for name, a, b, length, tail in runs:
    parts = by.get(name)
    if not parts:
        say("  %s len %d tail %d main-hits 0" % (name, length, tail))
        continue
    total = sum(parts.values())
    say("  %s len %d tail %d main-hits %d %s" % (name, length, tail, total, dict(parts)))

# Resource hits that are instruction-shaped or 4-aligned, tails only.
say("")
say("resource hits in tail runs, aligned or imm32")
res_hits = scan("resource", RES)
tail_names = {name for name, a, b, length, tail in runs if tail}
n_res = defaultdict(int)
for label, name, alias, i, v, aligned, kind, detail in res_hits:
    if name not in tail_names:
        continue
    n_res[name] += 1
    if aligned or kind == "imm32":
        say("  %s %s file+0x%x value 0x%08x aligned %s %s %s" % (
            name, alias, i, v, aligned, kind, detail))
say("resource tail totals")
for name in sorted(n_res):
    say("  %s %d" % (name, n_res[name]))

# Minimum distance from hook sites to runs, for the report.
sites = [0x6041931E, 0x6041935B, 0x6041937F, 0x604193C0, 0x604193CA,
         0x60419446, 0x60419696, 0x6041A1FB, 0x609B3C79]
best = None
for site in sites:
    for name, a, b, length, tail in runs:
        if a > site:
            dist = a - site
        elif site >= b:
            dist = site - (b - 1)
        else:
            dist = 0
        if best is None or dist < best[0]:
            best = (dist, site, name)
say("")
say("min distance site 0x%08x run %s dist %d" % (best[1], best[2], best[0]))

text = "\n".join(lines) + "\n"
(OUT / "classify.txt").write_text(text, encoding="utf-8", newline="\n")
print(text)
