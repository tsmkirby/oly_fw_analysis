# Pair each walk-1 call with the last immediate moved into D0 and D1,
# then locate that record key in the key-8 array.
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[2]
BASE = 0x60021020
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
TEXT = (ROOT / "work" / "out" / "ghidra-callers.txt").read_text(encoding="utf-8")
ARRAY = 0x615C540C
aoff = ARRAY - BASE
firsts = []
for i in range(0x1A0):
    w = int.from_bytes(MAIN[aoff + i * 24:aoff + i * 24 + 4], "little")
    firsts.append(w)
index_of = {}
for i, w in enumerate(firsts):
    index_of.setdefault(w, []).append(i)

lines = TEXT.splitlines()
blocks = []
cur = None
for line in lines:
    if line.startswith("  ref from"):
        if cur:
            blocks.append(cur)
        cur = {"head": line, "body": []}
    elif cur is not None:
        cur["body"].append(line)
        if "<-- site" in line:
            blocks.append(cur)
            cur = None
if cur:
    blocks.append(cur)

mov_re = re.compile(r"mov\s+(0x[0-9a-fA-F]+|-?\d+),D([01])\b")
reg_re = re.compile(r"mov\s+D[0-3],D([01])\b")

out = []
def say(s=""):
    out.append(s)

say("call sites %d" % len(blocks))
past151 = 0
hit62 = 0
unknown = 0
not8 = 0
for b in blocks:
    d = {0: None, 1: None}
    unk = {0: False, 1: False}
    for line in b["body"]:
        if "<-- site" in line:
            break
        m = mov_re.search(line)
        if m:
            imm = int(m.group(1), 0)
            reg = int(m.group(2))
            d[reg] = imm
            unk[reg] = False
            continue
        m = reg_re.search(line)
        if m:
            reg = int(m.group(1))
            d[reg] = None
            unk[reg] = True
    site = b["head"].split()[2]
    key_d = d[0]
    key_r = d[1]
    note = "dir %s rec %s" % (
        ("unk" if unk[0] else ("0x%x" % key_d if key_d is not None else "unset")),
        ("unk" if unk[1] else ("0x%x" % key_r if key_r is not None else "unset")),
    )
    extra = ""
    if unk[0] or key_d is None:
        unknown += 1
        extra = " directory-key-not-immediate"
    elif key_d != 8:
        not8 += 1
        extra = " other-directory-slot"
    elif unk[1] or key_r is None:
        unknown += 1
        extra = " record-key-not-immediate"
    else:
        xs = index_of.get(key_r, [])
        if not xs:
            past151 += 1
            extra = " key absent from array; full scan includes 62 and 151"
        else:
            ix = xs[0]
            extra = " first-index %d" % ix
            if ix == 62:
                hit62 += 1
                extra += " stops at twin; 151 not read"
            elif ix > 151:
                past151 += 1
                extra += " scan reads 151's first word"
            elif ix > 62:
                extra += " scan reads 62's first word, stops before 151"
            else:
                extra += " stops before 62"
    say("%s %s%s" % (site, note, extra))

say("")
say("other directory slot %d" % not8)
say("key 0x216 first-match %d" % hit62)
say("scan reaches index 151 %d" % past151)
say("key not an immediate %d" % unknown)
text = "\n".join(out) + "\n"
(ROOT / "work" / "out" / "keys.txt").write_text(text, encoding="utf-8", newline="\n")
print(text)
