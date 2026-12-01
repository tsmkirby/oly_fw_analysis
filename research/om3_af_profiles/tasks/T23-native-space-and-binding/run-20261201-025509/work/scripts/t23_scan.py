# T23 static scan of the decoded main and resource 0106.
# File offset = runtime address - BASE. No emulator. No image writes.
# Measures: loaded-section FF runs, absolute words into those runs (any
# alignment, cached and uncached alias), section end and dest immediates,
# PC-relative branch patterns whose target falls in a run, binding-directory
# slots, 0x216 records, and udfu01 *24 sites.
import hashlib
import pathlib
import time

BASE = 0x60021020
ROOT = pathlib.Path(__file__).resolve().parents[2]
MAIN_PATH = ROOT / "inputs" / "00_0100_50000020.decoded.bin"
RES_PATH = ROOT / "inputs" / "02_0106_458c0020.decoded.bin"
OUT = ROOT / "work" / "out"
OUT.mkdir(parents=True, exist_ok=True)

UNC = 0xC0000000
WALKER_ENTRIES = (0x6124F4E5, 0x6124F55E, 0x6124F63D)
DIR_ADDR = 0x615CC934
ARRAY = 0x615C540C
REC62 = 0x615C59DC
REC151 = 0x615C6234


def u16(data, o):
    return data[o] | (data[o + 1] << 8)


def u32(data, o):
    return data[o] | (data[o + 1] << 8) | (data[o + 2] << 16) | (data[o + 3] << 24)


def s8(b):
    return b - 256 if b >= 128 else b


def s16(data, o):
    v = u16(data, o)
    return v - 65536 if v >= 32768 else v


def s32(data, o):
    v = u32(data, o)
    return v - 0x100000000 if v >= 0x80000000 else v


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    t0 = time.time()
    lines = []

    def say(s=""):
        lines.append(s)

    main_b = MAIN_PATH.read_bytes()
    res_b = RES_PATH.read_bytes()
    say("main bytes %d sha256 %s" % (len(main_b), sha256(MAIN_PATH)))
    say("resource bytes %d sha256 %s" % (len(res_b), sha256(RES_PATH)))
    say("base 0x%08x" % BASE)
    off = 0x60045ED5 - BASE
    say("loader head bytes %s" % main_b[off:off + 4].hex())
    if main_b[off:off + 2] != bytes.fromhex("f1e3"):
        raise SystemExit("loader bytes at 0x60045ed5 are not f1e3; base is wrong")

    # Section descriptors: 12 bytes, dest / source / word2, ten entries.
    desc = 0x60029B28 - BASE
    sections = []
    say("")
    say("== descriptors at 0x60029b28 ==")
    for i in range(10):
        o = desc + i * 12
        dest, source, word2 = u32(main_b, o), u32(main_b, o + 4), u32(main_b, o + 8)
        sections.append({"n": i + 1, "dest": dest, "source": source, "word2": word2})
        say("  section %d dest 0x%08x source 0x%08x word2 0x%08x raw %s" % (
            i + 1, dest, source, word2, main_b[o:o + 12].hex()))

    # End selector jump table at 0x600477b0, index (section-1).
    table = 0x600477B0 - BASE
    say("")
    say("== end selector table 0x600477b0 ==")
    for i, sec in enumerate(sections):
        ptr = u32(main_b, table + i * 4)
        po = ptr - BASE
        op = main_b[po:po + 6]
        if op[0] != 0xFC or op[1] != 0xCC:
            raise SystemExit("end slot %d at 0x%08x is not mov imm32,D0: %s" % (i + 1, ptr, op.hex()))
        end = u32(main_b, po + 2)
        sec["end"] = end
        sec["end_at"] = ptr
        say("  section %d end 0x%08x immediate at 0x%08x bytes %s" % (i + 1, end, ptr, op.hex()))
        if not (sec["dest"] < end):
            raise SystemExit("section %d dest is not below end" % (i + 1))

    say("")
    say("== loaded ranges ==")
    for sec in sections:
        say("  section %d [0x%08x, 0x%08x) %d bytes word2 0x%x end-imm 0x%08x" % (
            sec["n"], sec["dest"], sec["end"], sec["end"] - sec["dest"], sec["word2"], sec["end_at"]))

    # FF runs of at least 256 bytes inside each loaded section.
    say("")
    say("== stock FF runs >= 256 in loaded sections ==")
    runs = []
    for sec in sections:
        o0 = sec["dest"] - BASE
        o1 = sec["end"] - BASE
        i = o0
        longest = (0, 0, 0)
        while i < o1:
            if main_b[i] != 0xFF:
                i += 1
                continue
            j = i + 1
            while j < o1 and main_b[j] == 0xFF:
                j += 1
            length = j - i
            if length > longest[0]:
                longest = (length, BASE + i, BASE + j)
            if length >= 256:
                run = {
                    "name": "s%d_%08x" % (sec["n"], BASE + i),
                    "section": sec["n"],
                    "start": BASE + i,
                    "end": BASE + j,
                    "length": length,
                    "word2": sec["word2"],
                    "sec_dest": sec["dest"],
                    "sec_end": sec["end"],
                    "tail": (BASE + j) == sec["end"],
                }
                runs.append(run)
                say("  %s [%08x, %08x) %d word2 0x%x tail %s" % (
                    run["name"], run["start"], run["end"], length, sec["word2"], run["tail"]))
            i = j
        say("  section %d longest FF %d [%08x, %08x)" % (sec["n"], longest[0], longest[1], longest[2]))

    runs_path = OUT / "runs.txt"
    with runs_path.open("w", encoding="utf-8", newline="\n") as f:
        f.write("# name section start end length word2 tail\n")
        for run in runs:
            f.write("%s %d %08x %08x %d %x %d\n" % (
                run["name"], run["section"], run["start"], run["end"], run["length"], run["word2"],
                1 if run["tail"] else 0))

    # Absolute-word targets: every address in each run, both aliases, plus
    # section dest and end immediates (the loader's copy bounds).
    wanted = {}

    def add_want(value, name):
        wanted.setdefault(value & 0xFFFFFFFF, []).append(name)

    for run in runs:
        for addr in range(run["start"], run["end"]):
            add_want(addr, "in:" + run["name"])
            add_want(addr ^ UNC, "unc:" + run["name"])
    for sec in sections:
        add_want(sec["dest"], "dest:s%d" % sec["n"])
        add_want(sec["end"], "end:s%d" % sec["n"])
        add_want(sec["dest"] ^ UNC, "uncdest:s%d" % sec["n"])
        add_want(sec["end"] ^ UNC, "uncend:s%d" % sec["n"])
    for name, addr in (
        ("dir", DIR_ADDR), ("array", ARRAY), ("rec62", REC62), ("rec151", REC151),
    ):
        add_want(addr, name)
        add_want(addr ^ UNC, "unc" + name)
        if name.startswith("rec"):
            for k in range(1, 24):
                add_want(addr + k, name + "+%d" % k)
                add_want((addr + k) ^ UNC, "unc" + name + "+%d" % k)

    highs = {0x60, 0x61, 0xA0, 0xA1}
    # Counts only for the bulky per-address names; keep every hit for the
    # short names (dest, end, directory, records) and a capped sample of run hits.
    from collections import defaultdict
    counts = defaultdict(int)
    samples = defaultdict(list)
    SAMPLE = 40

    def scan_blob(label, blob):
        n = len(blob) - 3
        say("scanning %s %d bytes for %d wanted values" % (label, len(blob), len(wanted)))
        step_mark = 8 << 20
        next_mark = step_mark
        for i in range(n):
            if i >= next_mark:
                print("  %s offset 0x%x" % (label, i), flush=True)
                next_mark += step_mark
            if blob[i + 3] not in highs:
                continue
            v = blob[i] | (blob[i + 1] << 8) | (blob[i + 2] << 16) | (blob[i + 3] << 24)
            names = wanted.get(v)
            if not names:
                continue
            aligned = (i & 3) == 0
            for name in names:
                counts[(label, name)] += 1
                bucket = samples[(label, name)]
                if len(bucket) < SAMPLE:
                    bucket.append((i, v, aligned))

    scan_blob("main", main_b)
    scan_blob("resource", res_b)

    say("")
    say("== absolute-word hits (cached address in run, or uncached alias) ==")
    for run in runs:
        for label in ("main", "resource"):
            c = counts[(label, "in:" + run["name"])]
            u = counts[(label, "unc:" + run["name"])]
            say("  %s %s in-run %d uncached %d" % (label, run["name"], c, u))
            for kind, n in (("in:", c), ("unc:", u)):
                if n == 0:
                    continue
                for off, val, aligned in samples[(label, kind + run["name"])]:
                    rt = (BASE + off) if label == "main" else None
                    where = "runtime 0x%08x" % rt if rt is not None else "resource"
                    say("    %s file+0x%x %s value 0x%08x aligned %s" % (
                        label, off, where, val, aligned))
                if n > SAMPLE:
                    say("    ... %d more" % (n - SAMPLE))

    say("")
    say("== section dest and end immediates, directory, array, records ==")
    short_names = []
    for sec in sections:
        short_names += ["dest:s%d" % sec["n"], "end:s%d" % sec["n"],
                        "uncdest:s%d" % sec["n"], "uncend:s%d" % sec["n"]]
    short_names += ["dir", "uncdir", "array", "uncarray", "rec62", "uncrec62", "rec151", "uncrec151"]
    for k in range(1, 24):
        short_names += ["rec62+%d" % k, "uncrec62+%d" % k, "rec151+%d" % k, "uncrec151+%d" % k]
    for label in ("main", "resource"):
        for name in short_names:
            c = counts[(label, name)]
            if c == 0:
                continue
            say("  %s %s count %d" % (label, name, c))
            for off, val, aligned in samples[(label, name)]:
                rt = (" runtime 0x%08x" % (BASE + off)) if label == "main" else ""
                say("    file+0x%x%s value 0x%08x aligned %s ctx %s" % (
                    off, rt, val, aligned, blob_ctx(main_b if label == "main" else res_b, off)))

    # PC-relative patterns in the decoded main only. Resource 0106 is not
    # placed at BASE, so a displacement there has no runtime target here.
    say("")
    say("== PC-relative patterns in main whose target lies in a FF run ==")
    run_spans = [(r["start"], r["end"], r["name"]) for r in runs]

    def in_run(target):
        for a, b, name in run_spans:
            if a <= target < b:
                return name
        return None

    candidates = []
    n = len(main_b)
    for i in range(n - 6):
        op = main_b[i]
        addr = BASE + i
        kind = None
        target = None
        if 0xC0 <= op <= 0xCA:
            target = (addr + s8(main_b[i + 1])) & 0xFFFFFFFF
            kind = "brel8" if op < 0xCA else "bra8"
        elif op == 0xCC:
            target = (addr + s16(main_b, i + 1)) & 0xFFFFFFFF
            kind = "jmp16"
        elif op == 0xDC:
            target = (addr + s32(main_b, i + 1)) & 0xFFFFFFFF
            kind = "jmp32"
        elif op == 0xCD:
            target = (addr + s16(main_b, i + 1)) & 0xFFFFFFFF
            kind = "call16"
        elif op == 0xDD:
            target = (addr + s32(main_b, i + 1)) & 0xFFFFFFFF
            kind = "call32"
        elif op == 0xFA and main_b[i + 1] == 0xFF:
            target = (addr + s16(main_b, i + 2)) & 0xFFFFFFFF
            kind = "calls16"
        elif op == 0xFC and main_b[i + 1] == 0xFF:
            target = (addr + s32(main_b, i + 2)) & 0xFFFFFFFF
            kind = "calls32"
        if kind is None:
            continue
        hit = in_run(target)
        if hit is None:
            continue
        candidates.append((kind, addr, target, hit))
    say("candidate count %d" % len(candidates))
    by_kind = defaultdict(int)
    for kind, addr, target, hit in candidates:
        by_kind[(kind, hit)] += 1
    for key in sorted(by_kind):
        say("  %s -> %s %d" % (key[0], key[1], by_kind[key]))
    cand_path = OUT / "branch-candidates.txt"
    with cand_path.open("w", encoding="utf-8", newline="\n") as f:
        f.write("# kind runtime target run\n")
        for kind, addr, target, hit in candidates:
            f.write("%s %08x %08x %s\n" % (kind, addr, target, hit))
            if len(candidates) <= 200:
                say("  %s at 0x%08x -> 0x%08x %s" % (kind, addr, target, hit))
    if len(candidates) > 200:
        say("  (individual lines are in branch-candidates.txt)")

    # Call and jump patterns aimed at the three walker entries.
    say("")
    say("== direct call/jmp byte patterns aimed at walker entries ==")
    want_t = set(WALKER_ENTRIES)
    callers = []
    for i in range(n - 6):
        op = main_b[i]
        addr = BASE + i
        kind = None
        target = None
        if op == 0xCC:
            target = (addr + s16(main_b, i + 1)) & 0xFFFFFFFF
            kind = "jmp16"
        elif op == 0xDC:
            target = (addr + s32(main_b, i + 1)) & 0xFFFFFFFF
            kind = "jmp32"
        elif op == 0xCD:
            target = (addr + s16(main_b, i + 1)) & 0xFFFFFFFF
            kind = "call16"
        elif op == 0xDD:
            target = (addr + s32(main_b, i + 1)) & 0xFFFFFFFF
            kind = "call32"
        elif op == 0xFA and main_b[i + 1] == 0xFF:
            target = (addr + s16(main_b, i + 2)) & 0xFFFFFFFF
            kind = "calls16"
        elif op == 0xFC and main_b[i + 1] == 0xFF:
            target = (addr + s32(main_b, i + 2)) & 0xFFFFFFFF
            kind = "calls32"
        if kind and target in want_t:
            callers.append((kind, addr, target))
            say("  %s at 0x%08x -> 0x%08x bytes %s" % (
                kind, addr, target, main_b[i:i + 8].hex()))
    say("caller-pattern count %d" % len(callers))
    with (OUT / "caller-candidates.txt").open("w", encoding="utf-8", newline="\n") as f:
        f.write("# kind site target\n")
        for kind, addr, target in callers:
            f.write("%s %08x %08x\n" % (kind, addr, target))

    # Directory slots. The walker compares D0 with word0 and uses stride 12,
    # with an immediate slot bound of 0xe.
    say("")
    say("== directory slots at 0x615cc934 stride 12, 14 slots ==")
    doto = DIR_ADDR - BASE
    for i in range(14):
        o = doto + i * 12
        key, base, count, extra = u32(main_b, o), u32(main_b, o + 4), u16(main_b, o + 8), u16(main_b, o + 10)
        say("  slot %d key 0x%x base 0x%08x counth 0x%x extra 0x%x raw %s" % (
            i, key, base, count, extra, main_b[o:o + 12].hex()))

    say("")
    say("== binding array first words, count 0x1a0 stride 24 ==")
    if ARRAY + 62 * 24 != REC62 or ARRAY + 151 * 24 != REC151:
        raise SystemExit("record address arithmetic does not match")
    aoff = ARRAY - BASE
    firsts = []
    for i in range(0x1A0):
        firsts.append(u32(main_b, aoff + i * 24))
    say("index 62 word 0x%08x bytes %s" % (firsts[62], main_b[aoff + 62 * 24:aoff + 62 * 24 + 24].hex()))
    say("index 151 word 0x%08x bytes %s" % (firsts[151], main_b[aoff + 151 * 24:aoff + 151 * 24 + 24].hex()))
    say("records equal %s" % (main_b[aoff + 62 * 24:aoff + 63 * 24] == main_b[aoff + 151 * 24:aoff + 152 * 24]))
    where = defaultdict(list)
    for i, w in enumerate(firsts):
        where[w].append(i)
    dups = sorted((w, xs) for w, xs in where.items() if len(xs) > 1)
    say("duplicate first-words %d" % len(dups))
    for w, xs in dups:
        say("  word 0x%08x indices %s" % (w, ",".join(str(x) for x in xs)))
    past = [w for w, xs in where.items() if xs[0] > 151]
    say("distinct first-words %d" % len(where))
    say("first-words whose earliest index is > 151: %d" % len(past))
    absent_note = "a missing key is not in this list; the loop bound still walks every index when the key mismatches"
    say(absent_note)

    # udfu01 *24. imm8 is f9, reg, 0x18. imm16 is fb, reg, 0x18, 0x00.
    say("")
    say("== udfu01 *24 and nearest imm32 address setup within 128 bytes ==")
    mul = []
    for o in range(len(main_b) - 4):
        regb = main_b[o + 1]
        if regb < 0x14 or regb > 0x17:
            continue
        op = main_b[o]
        if op == 0xF9 and main_b[o + 2] == 0x18:
            mul.append((o, "imm8", regb - 0x14))
        elif op == 0xFB and main_b[o + 2] == 0x18 and main_b[o + 3] == 0x00:
            mul.append((o, "imm16", regb - 0x14))
    by_reg = [0, 0, 0, 0]
    for _, _, reg in mul:
        by_reg[reg] += 1
    say("count %d D0 %d D1 %d D2 %d D3 %d" % (len(mul), *by_reg))

    def imm32s(o):
        # Every fc + add/mov imm32 whose 6 bytes end at or before the *24,
        # within 128 bytes. Nearest first.
        lo = max(0, o - 128)
        found = []
        p = o - 6
        while p >= lo:
            if main_b[p] == 0xFC:
                op1 = main_b[p + 1]
                hi = op1 >> 2
                kind = {0x30: "addD", 0x33: "movD", 0x34: "addA", 0x37: "movA"}.get(hi)
                if kind is not None:
                    imm = u32(main_b, p + 2)
                    found.append((BASE + p, kind, op1 & 3, imm, o - p))
            p -= 1
        return found

    tied = 0
    base_hist = defaultdict(int)
    no_imm = 0
    with (OUT / "mul24.txt").open("w", encoding="utf-8", newline="\n") as f:
        f.write("# runtime form reg nearest_kind nearest_reg nearest_imm distance tied\n")
        for o, form, reg in mul:
            addr = BASE + o
            found = imm32s(o)
            hit = [item for item in found if item[3] in (DIR_ADDR, ARRAY, 0x615CC938)]
            if hit:
                tied += 1
                at, kind, r2, imm, dist = hit[0]
                say("  DIRECTORY-TIED *24 at 0x%08x %s D%d %s r%d imm 0x%08x dist %d" % (
                    addr, form, reg, kind, r2, imm, dist))
            if not found:
                no_imm += 1
                base_hist["none"] += 1
                f.write("%08x %s D%d none tied %d\n" % (addr, form, reg, 1 if hit else 0))
            else:
                at, kind, r2, imm, dist = found[0]
                base_hist["0x%08x" % imm] += 1
                f.write("%08x %s D%d %s r%d 0x%08x dist %d tied %d\n" % (
                    addr, form, reg, kind, r2, imm, dist, 1 if hit else 0))
    say("any imm32 in 128 bytes is directory, array, or slot: %d" % tied)
    say("no imm32 setup in 128 bytes: %d" % no_imm)
    say("distinct nearest immediates %d" % (len(base_hist) - (1 if "none" in base_hist else 0)))
    top = sorted(base_hist.items(), key=lambda kv: -kv[1])[:15]
    for imm, c in top:
        say("  base %s count %d" % (imm, c))

    # Branch reach from the section-2 and section-4 sites T22 lists.
    say("")
    say("== distance from T22 section-2/4 sites to each FF run ==")
    sites = [
        ("menu-getter", 0x6041931E, 5, 2),
        ("display-call", 0x6041935B, None, 2),
        ("menu-setter", 0x6041937F, 6, 2),
        ("pose-call", 0x604193C0, None, 2),
        ("default-writer", 0x604193CA, 7, 2),
        ("mapped-getter", 0x60419446, None, 2),
        ("index-getter", 0x60419696, None, 2),
        ("size-call", 0x6041A1FB, None, 2),
        ("writer", 0x609B3C79, None, 4),
    ]
    say("REL8 reaches +/-127 from the instruction. REL16 reaches +/-32767. REL32 reaches any 32-bit target.")
    say("jmp REL32 is 5 bytes (dc + rel32). call REL32 is 7 bytes (dd + rel32 + reglist + imm8).")
    say("jmp REL16 is 3 bytes. call REL16 is 5 bytes. bra/bCC REL8 is 2 bytes.")
    for name, addr, span, sec in sites:
        say("site %s 0x%08x section %d established-span %s" % (name, addr, sec, span))
        for run in runs:
            if run["start"] > addr:
                dist = run["start"] - addr
            elif addr >= run["end"]:
                dist = addr - (run["end"] - 1)
            else:
                dist = 0
            reach16 = dist <= 32767
            say("  to %s dist %d rel16 %s" % (run["name"], dist, reach16))

    say("")
    say("elapsed %.1f s" % (time.time() - t0))
    text = "\n".join(lines) + "\n"
    (OUT / "scan.txt").write_text(text, encoding="utf-8", newline="\n")
    print(text)


def blob_ctx(blob, off):
    a = max(0, off - 2)
    b = min(len(blob), off + 8)
    return blob[a:b].hex()


if __name__ == "__main__":
    main()
