# Residual static checks for T19. Read-only. No emulator.
import struct
from collections import defaultdict, deque
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MAIN = (ROOT / "inputs" / "00_0100_50000020.decoded.bin").read_bytes()
BASE = 0x60021020
LANG = (ROOT / "ref" / "analysis" / "decoded" / "01_0101_41ec0020.decoded.bin").read_bytes()
CALLS = ROOT / "ref" / "analysis" / "decompiled-main" / "calls.tsv"
FUNCS = ROOT / "ref" / "analysis" / "decompiled-main" / "functions.tsv"
OUT = ROOT / "work" / "out" / "scan-v4.txt"

def u16(buf, off):
    return struct.unpack_from("<H", buf, off)[0]

def u32(buf, off):
    return struct.unpack_from("<I", buf, off)[0]

def at(addr):
    return addr - BASE

lines = []
def emit(s=""):
    lines.append(s)

emit("# scan_paths_v4")
emit(f"main bytes {len(MAIN)} lang bytes {len(LANG)}")

# --- halfword 0x5b82 sites, classified against function ranges ---
ranges = []
starts = {}
for line in FUNCS.open(encoding="utf-8", errors="replace"):
    parts = line.rstrip("\n").split("\t")
    if len(parts) < 3:
        continue
    try:
        start = int(parts[0], 16)
        size = int(parts[2])
    except ValueError:
        continue
    ranges.append((start, start + size, parts[1], size))
    starts[start] = parts[1]
ranges.sort()

def in_func(addr):
    lo, hi = 0, len(ranges)
    while lo < hi:
        mid = (lo + hi) // 2
        if ranges[mid][0] <= addr:
            lo = mid + 1
        else:
            hi = mid
    if lo == 0:
        return None
    start, end, name, size = ranges[lo - 1]
    if start <= addr < end:
        return f"{name} size={size}"
    return None

emit("\n## halfword 5b82 in main")
sites = []
needle = struct.pack("<H", 0x5B82)
start = 0
while True:
    i = MAIN.find(needle, start)
    if i < 0:
        break
    sites.append(BASE + i)
    start = i + 1
code_hits = []
data_hits = []
for addr in sites:
    name = in_func(addr)
    if name:
        code_hits.append((addr, name))
    else:
        data_hits.append(addr)
emit(f"total {len(sites)} in-function {len(code_hits)} data {len(data_hits)}")
for addr, name in code_hits:
    off = at(addr)
    window = MAIN[off - 2: off + 8]
    emit(f"  CODE {addr:08x} {name} bytes {window.hex()}")
emit("  data addresses:")
for addr in data_hits:
    off = at(addr)
    emit(f"  {addr:08x} {MAIN[off:off+8].hex()}")

# --- format strings and registration ---
emit("\n## c strings")
for addr in (0x61A06307, 0x61A06330, 0x61A0633A, 0x61A06341, 0x61A06346):
    off = at(addr)
    end = MAIN.find(b"\x00", off)
    raw = MAIN[off:end]
    emit(f"  {addr:08x} {raw!r}")

emit("\n## registration 600e5874")
off = at(0x600E5874)
emit(f"  {MAIN[off:off+36].hex()}")

# --- export id lists ---
emit("\n## export id membership")
lists = [
    ("still", 0x605FF36C, 0x5E3),
    ("movie", 0x605FFF32, 0x477),
    ("mask100", 0x619FE410, 0x702),
]
want = {2017, 2031, 2034}
for name, addr, count in lists:
    off = at(addr)
    ids = struct.unpack_from("<" + "H" * count, MAIN, off)
    hit = sorted(set(ids) & want)
    emit(f"  {name} {addr:08x} count {count} hits {hit} unique {len(set(ids))}")

# special-id table walked by FUN_603fc5b3: 0x161 records, stride 20, first u16
emit("\n## DAT_605d9130 ids")
off = at(0x605D9130)
ids = [u16(MAIN, off + i * 20) for i in range(0x161)]
emit(f"  n {len(ids)} named-cursor hits {sorted(set(ids) & want)} min {min(ids)} max {max(ids)}")

# --- callback pointers ---
def collect(lo, hi):
    found = []
    for addr in range(lo, hi, 4):
        v = u32(MAIN, at(addr))
        name = starts.get(v)
        if name:
            found.append((addr, v, name))
    return found

emit("\n## callback-like pointers")
regions = [
    ("f2b0e-param1-span", 0x605BB7D4, 0x605BB7D4 + 0x25 * 0x3C),
    ("f2b0e-param0-span", 0x605BC080, 0x605BC080 + 0x12 * 0x3C),
]
ptrs = []
for name, lo, hi in regions:
    rows = collect(lo, hi)
    emit(f"  {name} {lo:08x}-{hi:08x} pointers {len(rows)}")
    for addr, v, fn in rows:
        emit(f"    {addr:08x} -> {v:08x} {fn}")
        ptrs.append(v)

# mode-1 special callbacks: count at DAT_605bceb8, records at 605bcb38 stride 8, fn at +4
emit("\n## special callback tables")
for count_addr, rec_addr, label in (
    (0x605BCB34, 0x605BC924, "mode0"),
    (0x605BCEB8, 0x605BCB38, "mode1"),
    (0x605BD034, 0x605BCEBC, "mode2"),
):
    count = u32(MAIN, at(count_addr))
    emit(f"  {label} count@{count_addr:08x}={count} rec@{rec_addr:08x}")
    if count > 4096:
        emit("    count implausible, skipped")
        continue
    for i in range(count):
        rec = rec_addr + i * 8
        ident = u16(MAIN, at(rec))
        fn = u32(MAIN, at(rec + 4))
        name = starts.get(fn)
        emit(f"    [{i}] id {ident} fn {fn:08x} {name or ''}")
        if name:
            ptrs.append(fn)

# --- call graph BFS ---
graph = defaultdict(list)
for line in CALLS.open(encoding="utf-8", errors="replace"):
    parts = line.rstrip("\n").split("\t")
    if len(parts) >= 3:
        graph[parts[0]].append(parts[2])

goals = {
    "604193ca", "60063962", "6006398b", "60063567", "600630a3",
    "600634d9", "60063668", "6006397b",
}
also = {"60063431", "600634ee", "6041937f", "60419368", "60419315"}

roots = sorted(set(f"{p:08x}" for p in ptrs))
# also the known import epilogue functions, reported separately
extra_roots = ["603fc448", "603fbc31", "603fc20b", "60419709", "6041985d", "60419a80", "6041992d"]

def bfs(root_list):
    seen = set(root_list)
    q = deque(root_list)
    hit_goals = {}
    hit_also = {}
    parent = {r: None for r in root_list}
    while q:
        cur = q.popleft()
        for nxt in graph.get(cur, []):
            if nxt in goals and nxt not in hit_goals:
                hit_goals[nxt] = cur
            if nxt in also and nxt not in hit_also:
                hit_also[nxt] = cur
            if nxt not in seen:
                seen.add(nxt)
                parent[nxt] = cur
                q.append(nxt)
    return seen, hit_goals, hit_also, parent

emit("\n## BFS from callback pointers")
seen, hit_goals, hit_also, parent = bfs(roots)
emit(f"  roots {len(roots)} reached {len(seen)}")
emit(f"  whole-key/span/replay goals hit: {sorted(hit_goals)}")
emit(f"  per-index family hit: {sorted(hit_also)}")

def path_to(node, parent_map):
    chain = [node]
    guard = 0
    while parent_map.get(chain[-1]) and guard < 30:
        chain.append(parent_map[chain[-1]])
        guard += 1
    return " <- ".join(chain)

for g, via in sorted(hit_goals.items()):
    emit(f"  path {path_to(g, parent)}")

emit("\n## BFS from import epilogue helpers")
seen2, hit2, also2, parent2 = bfs(extra_roots)
emit(f"  roots {extra_roots}")
emit(f"  reached {len(seen2)}")
emit(f"  whole-key/span/replay goals hit: {sorted(hit2)}")
emit(f"  per-index family hit: {sorted(also2)}")
for g in sorted(hit2):
    emit(f"  path {path_to(g, parent2)}")

# direct: does any reached function's decompiled text mention key 0x5b82 as an operand?
# already classified by the halfword scan. List overlap.
reached_names = set()
# map address prefix: function names in the graph are addresses without FUN_
emit("\n## code halfword hits inside callback closure")
closure_addrs = set()
for start, end, name, size in ranges:
        key = f"{start:08x}"
        if key in seen or key in seen2:
            closure_addrs.add((start, end, name))
overlap = []
for addr, name in code_hits:
    for start, end, fn in closure_addrs:
        if start <= addr < end:
            overlap.append((addr, fn))
            break
emit(f"  overlap {overlap}")

# --- 0101 UTF-16 windows ---
emit("\n## 0101 UTF-16 windows")

def window(file_off):
    # walk back to a UTF-16 NUL, then emit up to 8 strings
    b = file_off
    if b % 2:
        b -= 1
    guard = 0
    while b >= 2 and guard < 400:
        if LANG[b - 2:b] == b"\x00\x00":
            break
        b -= 2
        guard += 1
    out = []
    p = b
    for _ in range(8):
        e = p
        while e + 1 < len(LANG) and LANG[e:e+2] != b"\x00\x00" and e - p < 600:
            e += 2
        text = LANG[p:e].decode("utf-16-le", errors="replace")
        out.append(f"    {p:08x} {text!r}")
        p = e + 2
        if p >= len(LANG):
            break
    return out

for label, off in (
    ("save-1", 0x228AAA),
    ("save-2", 0x235096),
    ("save-3", 0x23A4A6),
):
    emit(f"  {label} hit {off:08x}")
    lines.extend(window(off))

# a few absence checks restated from the same file
emit("\n## 0101 absence")
for text in ("Load Settings", "Save to Card", "Load from Card", "Backup", "SET.BIN", "CAMSET"):
    n = LANG.count(text.encode("utf-16-le"))
    emit(f"  {text!r} utf16 {n}")

emit("\n## main ASCII absence")
for text in (b"Save Settings", b"Load Settings", b"SET.BIN", b"CAMSET", b".SET"):
    emit(f"  {text!r} {MAIN.count(text)}")
i = MAIN.find(b".SET")
if i >= 0:
    emit(f"  sole .SET context {BASE+i:08x} {MAIN[i-12:i+16]!r}")

emit("\n## 0101 strings before each Save Settings hit")

def preceding(file_off, n):
    p = file_off - (file_off % 2)
    out = []
    end = p
    while len(out) < n and end >= 2:
        q = end - 2
        while q >= 2 and LANG[q:q+2] != b"\x00\x00":
            q -= 2
        text = LANG[q+2:end].decode("utf-16-le", "replace")
        if text:
            out.append((q + 2, text))
        end = q
    return list(reversed(out))

for label, off in (("save-1", 0x228AAA), ("save-2", 0x235096), ("save-3", 0x23A4A6)):
    emit(f"  {label}")
    for a, text in preceding(off, 4):
        emit(f"    {a:08x} {text!r}")

emit("\n## 5b82 sites that are a u16 key, not a byte inside a wider word")
for addr in sites:
    off = at(addr)
    prev = MAIN[off - 1] if off else 0
    # a real key immediate or table entry is 82 5b at the start of a little-endian u16,
    # and the byte before is not the opcode of a 32-bit address operand (0xfc / 0xdd / 0xcd)
    nxt = u16(MAIN, off + 2) if off + 4 <= len(MAIN) else 0
    kind = "other"
    if prev in (0xFC, 0xDD, 0xCD, 0xF4):
        kind = "inside-wider-operand"
    elif nxt <= 0x10:
        kind = "key-plus-small"
    emit(f"  {addr:08x} prev {prev:02x} next_u16 {nxt:04x} {kind}")

OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {OUT} lines {len(lines)}")
