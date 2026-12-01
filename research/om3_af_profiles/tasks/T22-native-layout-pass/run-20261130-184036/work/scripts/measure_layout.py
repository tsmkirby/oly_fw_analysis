# T22 static layout measurements. Read-only on inputs and ref. Writes work/out/measure.txt.
import csv
import struct
from collections import Counter
from pathlib import Path

BASE = 0x60021020
FLASH = 0x50000020
IMG = Path('inputs/00_0100_50000020.decoded.bin')
RES = Path('inputs/02_0106_458c0020.decoded.bin')
T8 = Path('ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv')
T6 = Path('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv')
ARCH = Path('ref/analysis/button-af/readiness/om-emu-af-acceptance1/proposed-changed-bytes.csv')
OUT = Path('work/out/measure.txt')

data = IMG.read_bytes()
res = RES.read_bytes()
lines = []


def emit(s=''):
    lines.append(s)


def u16(off):
    return struct.unpack_from('<H', data, off)[0]


def u32(off):
    return struct.unpack_from('<I', data, off)[0]


def off_of(addr):
    return addr - BASE


def hexb(b):
    return b.hex()


def cluster(addrs):
    if not addrs:
        return []
    addrs = sorted(addrs)
    spans = [[addrs[0], addrs[0]]]
    for a in addrs[1:]:
        if a == spans[-1][1] + 1:
            spans[-1][1] = a
        else:
            spans.append([a, a])
    return [(a, b, b - a + 1) for a, b in spans]


def parse_overlay(path):
    rows = []
    with path.open(newline='', encoding='utf-8') as f:
        reader = csv.reader(f)
        header = next(reader)
        for parts in reader:
            if not parts:
                continue
            off = int(parts[0], 16)
            addr = int(parts[1], 16)
            old = int(parts[2], 16)
            neu = int(parts[3], 16)
            source = parts[4]
            purpose = parts[5]
            sec_raw = parts[6].strip()
            section = int(sec_raw) if sec_raw.isdigit() else sec_raw
            rows.append((off, addr, old, neu, source, purpose, section))
    return ','.join(header), rows


def parse_arch(path):
    rows = []
    with path.open(newline='', encoding='utf-8') as f:
        reader = csv.reader(f)
        next(reader)
        for parts in reader:
            if not parts:
                continue
            off = int(parts[0], 16)
            addr = int(parts[1], 16)
            old = int(parts[2], 16)
            neu = int(parts[3], 16)
            reason = parts[4] if len(parts) > 4 else ''
            rows.append((off, addr, old, neu, reason))
    return rows


def longest_ff(blob, lo, hi):
    best = (0, None, None)
    run = 0
    start = None
    for i in range(lo, hi):
        if blob[i] == 0xFF:
            if run == 0:
                start = i
            run += 1
            if run > best[0]:
                best = (run, start, start + run)
        else:
            run = 0
    return best


emit('T22 layout measurements')
emit(f'image bytes {len(data)} resource bytes {len(res)}')
emit(f'image head {hexb(data[:16])}')
magic = b'olycompress'
emit(f'olycompress in main {data.find(magic)} in resource {res.find(magic)}')

TABLE = 0x60029B28
emit('')
emit('== section descriptors at 0x60029b28 ==')
sections = []
for n in range(10):
    o = off_of(TABLE) + n * 12
    dest, src, flag = struct.unpack_from('<III', data, o)
    file_off = src - FLASH
    sections.append({'n': n + 1, 'dest': dest, 'src': src, 'flag': flag, 'file': file_off})
    emit(f'  section {n+1} dest {dest:#x} source {src:#x} file {file_off:#x} word2 {flag:#010x} raw {hexb(data[o:o+12])}')

sel = off_of(0x60045E6C)
window = data[sel:sel + 0x80]
ends = {}
for i in range(len(window) - 6):
    if window[i] == 0xFC and window[i + 1] == 0xCC:
        val = struct.unpack_from('<I', window, i + 2)[0]
        ends[val] = 0x60045E6C + i
end_values = sorted(ends)
emit('')
emit('== loaded spans from end immediates ==')
for s in sections:
    above = [v for v in end_values if v > s['dest']]
    s['end'] = above[0] if above else None
    if s['end'] is not None:
        s['loaded'] = s['end'] - s['dest']
        emit(f'  section {s["n"]} {s["dest"]:#x}..{s["end"]:#x} ({s["loaded"]} bytes) word2 {s["flag"]:#x} end-imm at {ends[s["end"]]:#x}')

emit('')
emit('== gaps after loaded end ==')
for i, s in enumerate(sections):
    nxt = sections[i + 1]['dest'] if i + 1 < len(sections) else BASE + len(data)
    if s['end'] is None:
        continue
    gap = nxt - s['end']
    s['gap_end'] = nxt
    emit(f'  after section {s["n"]}: {s["end"]:#x}..{nxt:#x} gap {gap}')


def in_loaded(addr):
    for s in sections:
        if s.get('end') and s['dest'] <= addr < s['end']:
            return s['n']
    return None


emit('')
emit('== longest 0xFF runs inside each loaded section ==')
for s in sections:
    if not s.get('end'):
        continue
    lo = off_of(s['dest'])
    hi = off_of(s['end'])
    if lo < 0 or hi > len(data):
        emit(f'  section {s["n"]} span outside file')
        continue
    n, a, b = longest_ff(data, lo, hi)
    emit(f'  section {s["n"]} longest FF {n} at {BASE+a:#x}..{BASE+b:#x}' if a is not None else f'  section {s["n"]} no FF')

# Binding gap
bind = 0x60320000
bind_n = 10008
emit('')
emit(f'== 0x60320000 for {bind_n} ==')
bo = off_of(bind)
blob = data[bo:bo + bind_n]
emit(f'  all FF {all(b == 0xFF for b in blob)} loaded-section {in_loaded(bind)} loaded-at-end {in_loaded(bind+bind_n-1)}')

# Sites
sites = {
    'getter-thunk': (0x6041931e, 8),
    'setter-thunk': (0x6041937f, 8),
    'default-writer': (0x604193ca, 10),
    'mapped-getter': (0x60419446, 8),
    'index-getter': (0x60419696, 8),
    'face-site': (0x611f7f3e, 12),
    'face-hook-at': (0x611f7f42, 8),
    'key-port': (0x6017a5fc, 8),
    'getter-fn': (0x60063380, 8),
    'setter-fn': (0x60063431, 8),
    'helper-hole': (0x6031e9c0, 48),
    'node': (0x6031e9b8, 8),
    'sec7-patch': (0x610bf5e3, 6),
    'profile-swap': (0x60a8f708, 16),
    'editor-copy': (0x6119af02, 8),
    'display-call': (0x6041935b, 8),
    'size-call': (0x6041a1fb, 8),
    'writer': (0x609b3c79, 8),
    'dup-216': (0x615c6234, 24),
    'bind-base': (0x615c540c, 24),
    'dir': (0x615cc934, 16),
    'bucket': (0x62a84b2c, 4),
    'head-end-word-site': (0x60021105, 8),
}
emit('')
emit('== site bytes ==')
for name, (addr, n) in sites.items():
    o = off_of(addr)
    emit(f'  {name} {addr:#x} loaded {in_loaded(addr)} {hexb(data[o:o+n])}')

# Duplicate 0x216 records: word0 == 0x216 in the 416 x 24 array
ARRAY = 0x615c540c
COUNT = 416
STRIDE = 24
emit('')
emit('== binding array word0 == 0x216 ==')
hits = []
for i in range(COUNT):
    addr = ARRAY + i * STRIDE
    w0 = u32(off_of(addr))
    if w0 == 0x216:
        rec = data[off_of(addr):off_of(addr) + STRIDE]
        hits.append((i, addr, rec))
        emit(f'  index {i} {addr:#x} {rec.hex()}')
if len(hits) >= 2:
    emit(f'  record0==record1 {hits[0][2] == hits[1][2]} count {len(hits)}')

# Directory base words
emit('')
emit('== words equal to directory and array bases (scan loaded image) ==')
needles = {
    'dir 0x615cc934': struct.pack('<I', 0x615cc934),
    'array 0x615c540c': struct.pack('<I', 0x615c540c),
    'dup 0x615c6234': struct.pack('<I', 0x615c6234),
    'bucket 0x62a84b2c': struct.pack('<I', 0x62a84b2c),
}
for name, needle in needles.items():
    found = []
    start = 0
    while len(found) < 12:
        i = data.find(needle, start)
        if i < 0:
            break
        found.append(BASE + i)
        start = i + 1
    emit(f'  {name} hits {len(found)} {", ".join(hex(a) for a in found)}')

header8, rows8 = parse_overlay(T8)
header6, rows6 = parse_overlay(T6)
arch = parse_arch(ARCH)
emit('')
emit(f'== overlays ==')
emit(f'  T8 header {header8}')
emit(f'  T8 rows {len(rows8)} unique addr {len({r[1] for r in rows8})}')
emit(f'  T6 rows {len(rows6)} unique addr {len({r[1] for r in rows6})}')
emit(f'  archived rows {len(arch)} unique addr {len({r[1] for r in arch})}')

by_sec = Counter(r[6] for r in rows8)
by_src = Counter(r[4] for r in rows8)
emit('  T8 by section ' + ', '.join(f'{k}:{v}' for k, v in sorted(by_sec.items())))
emit('  T8 by source ' + ', '.join(f'{k}:{v}' for k, v in sorted(by_src.items())))

# purpose prefixes
pref = Counter()
for r in rows8:
    p = r[5].split(',')[0]
    # first 48 chars
    pref[p[:70]] += 1
emit('  T8 purpose groups:')
for p, n in pref.most_common():
    emit(f'    {n:5d}  {p}')

t8set = {r[1]: r for r in rows8}
t6set = {r[1]: r for r in rows6}
archset = {r[1]: r for r in arch}
only8 = sorted(set(t8set) - set(t6set))
only6 = sorted(set(t6set) - set(t8set))
both = set(t8set) & set(t6set)
differ = [a for a in both if t8set[a][3] != t6set[a][3] or t8set[a][2] != t6set[a][2]]
emit(f'  T8 not in T6 {len(only8)} T6 not in T8 {len(only6)} same addr different byte {len(differ)}')
if only8[:8]:
    emit('  sample T8-only ' + ', '.join(hex(a) for a in only8[:8]))
if only6[:8]:
    emit('  sample T6-only ' + ', '.join(hex(a) for a in only6[:8]))

# stock byte check
bad = 0
for off, addr, old, neu, source, purpose, section in rows8:
    if data[off] != old:
        bad += 1
emit(f'  T8 stock-byte mismatches against decoded main {bad}')

# collisions
t8_addrs = set(t8set)
arch_addrs = set(archset)
inter = t8_addrs & arch_addrs
emit('')
emit('== collision T8 overlay vs archived proposed-changed-bytes ==')
emit(f'  overlay {len(t8_addrs)} archived {len(arch_addrs)} both {len(inter)} overlay-only {len(t8_addrs-arch_addrs)} archived-only {len(arch_addrs-t8_addrs)}')

SPAN_LO, SPAN_HI = 0x6031e920, 0x6031eae4  # exclusive hi as T4
span_ov = [a for a in t8_addrs if SPAN_LO <= a < SPAN_HI]
span_ar = [a for a in arch_addrs if SPAN_LO <= a < SPAN_HI]
span_both = [a for a in span_ov if a in arch_addrs]
emit(f'  span {SPAN_LO:#x}..{SPAN_HI:#x} ({SPAN_HI-SPAN_LO} bytes)')
emit(f'  overlay rows in span {len(span_ov)} archived rows in span {len(span_ar)} both {len(span_both)}')
# holes: FF in image inside span and not in overlay
holes = []
for a in range(SPAN_LO, SPAN_HI):
    if data[off_of(a)] == 0xFF and a not in t8_addrs:
        holes.append(a)
emit(f'  image FF inside span not in T8 overlay {len(holes)}')
emit(f'  overlay+holes {len(span_ov)+len(holes)} (T4 368+holes inside 452)')

# by source inside span
src_span = Counter(t8set[a][4] for a in span_ov)
emit('  span by source ' + ', '.join(f'{k}:{v}' for k, v in sorted(src_span.items())))

# clusters
emit('')
emit('== T8 address clusters ==')
for a, b, n in cluster(t8_addrs):
    sec = in_loaded(a)
    srcs = Counter(t8set[x][4] for x in range(a, b + 1) if x in t8set)
    both_n = sum(1 for x in range(a, b + 1) if x in archset)
    emit(f'  {a:#x}..{b:#x} {n} loaded-sec {sec} archived-overlap {both_n} sources {dict(srcs)}')

emit('')
emit('== archived address clusters ==')
for a, b, n in cluster(arch_addrs):
    emit(f'  {a:#x}..{b:#x} {n} loaded-sec {in_loaded(a)}')

# section-4 tail free
TAIL_LO, TAIL_HI = 0x60a8f088, 0x60a8f800
emit('')
emit(f'== section-4 tail {TAIL_LO:#x}..{TAIL_HI:#x} ({TAIL_HI-TAIL_LO}) ==')
ff = sum(1 for a in range(TAIL_LO, TAIL_HI) if data[off_of(a)] == 0xFF)
emit(f'  stock FF bytes {ff}')
arch_tail = [a for a in arch_addrs if TAIL_LO <= a < TAIL_HI]
ov_tail = [a for a in t8_addrs if TAIL_LO <= a < TAIL_HI]
emit(f'  archived rows {len(arch_tail)} overlay rows {len(ov_tail)} both {len(set(arch_tail)&set(ov_tail))}')
if arch_tail:
    emit(f'  archived last {max(arch_tail):#x} first {min(arch_tail):#x}')
    last = max(arch_tail)
    free = [a for a in range(last + 1, TAIL_HI) if a not in arch_addrs]
    emit(f'  bytes after archived last before {TAIL_HI:#x}: {TAIL_HI-(last+1)} of which not in archived set {len(free)}')
if ov_tail:
    emit(f'  overlay last {max(ov_tail):#x} first {min(ov_tail):#x}')

# section-1 tail region used by both
S1_LO, S1_HI = 0x6031e900, 0x6031f000
emit('')
emit(f'== section-1 tail window {S1_LO:#x}..{S1_HI:#x} ==')
emit(f'  stock FF {sum(1 for a in range(S1_LO, S1_HI) if data[off_of(a)]==0xFF)}')
emit(f'  archived {sum(1 for a in arch_addrs if S1_LO<=a<S1_HI)} overlay {sum(1 for a in t8_addrs if S1_LO<=a<S1_HI)}')
# free of BOTH csvs and FF
free_both = []
for a in range(S1_LO, S1_HI):
    if data[off_of(a)] == 0xFF and a not in t8_addrs and a not in arch_addrs:
        free_both.append(a)
emit(f'  FF and in neither CSV {len(free_both)} clusters {cluster(free_both)}')

# installer gap
GAP_LO, GAP_HI = 0x6031ead0, 0x6031eb80
emit('')
emit(f'== installer gap {GAP_LO:#x}..{GAP_HI:#x} ({GAP_HI-GAP_LO}) ==')
ag = [a for a in arch_addrs if GAP_LO <= a < GAP_HI]
og = [a for a in t8_addrs if GAP_LO <= a < GAP_HI]
emit(f'  archived {len(ag)} overlay {len(og)} both {len(set(ag)&set(og))} stock FF {sum(1 for a in range(GAP_LO, GAP_HI) if data[off_of(a)]==0xFF)}')
if ag:
    emit(f'  archived {min(ag):#x}..{max(ag):#x}')
if og:
    emit(f'  overlay {min(og):#x}..{max(og):#x}')

# mode block and table
MB_LO, MB_HI = 0x607187a4, 0x60718800
emit('')
emit(f'== mode block {MB_LO:#x}..{MB_HI:#x} ==')
emit(f'  stock FF {sum(1 for a in range(MB_LO, MB_HI) if data[off_of(a)]==0xFF)}')
emit(f'  archived {sum(1 for a in arch_addrs if MB_LO<=a<MB_HI)} overlay {sum(1 for a in t8_addrs if MB_LO<=a<MB_HI)}')

# section 7 overlay bytes
emit('')
emit('== T8 rows whose loaded section is 7 or csv section 7 ==')
s7 = [r for r in rows8 if r[6] == 7 or in_loaded(r[1]) == 7]
emit(f'  count {len(s7)}')
for r in s7:
    emit(f'  {r[1]:#x} old {r[2]:02x} new {r[3]:02x} src {r[4]} purpose {r[5][:80]}')

# overlay-only clusters (not in archived)
emit('')
emit('== overlay addresses not in archived CSV, clusters ==')
only = t8_addrs - arch_addrs
for a, b, n in cluster(only):
    srcs = Counter(t8set[x][4] for x in range(a, b + 1) if x in t8set)
    emit(f'  {a:#x}..{b:#x} {n} loaded {in_loaded(a)} {dict(srcs)}')
emit(f'  overlay-only total {len(only)}')

# archived-only clusters
emit('')
emit('== archived addresses not in T8, clusters ==')
aonly = arch_addrs - t8_addrs
for a, b, n in cluster(aonly):
    emit(f'  {a:#x}..{b:#x} {n} loaded {in_loaded(a)}')
emit(f'  archived-only total {len(aonly)}')

# byte equality where both change the same address
same_new = 0
diff_new = 0
for a in inter:
    if t8set[a][3] == archset[a][3]:
        same_new += 1
    else:
        diff_new += 1
emit('')
emit(f'== overlapping addresses proposed byte equal {same_new} different {diff_new} ==')

emit('')
emit('== by source: in archived, proposed byte equal or not ==')
for src in sorted(by_src):
    addrs = [r[1] for r in rows8 if r[4] == src]
    inn = [a for a in addrs if a in archset]
    eq = sum(1 for a in inn if t8set[a][3] == archset[a][3])
    emit(f'  {src} n {len(addrs)} in-archived {len(inn)} same-proposed {eq} different-proposed {len(inn)-eq} overlay-only {len(addrs)-len(inn)}')

z_span = [a for a in span_ov if t8set[a][4] == 'Z']
z_both = [a for a in z_span if a in archset]
emit(f'Z bytes in span {len(z_span)} also archived {len(z_both)} overlay-only {len(z_span)-len(z_both)}')

# reason prefixes for archived
areason = Counter()
for r in arch:
    areason[r[4][:60]] += 1
emit('archived reason groups:')
for p, n in areason.most_common(30):
    emit(f'  {n:5d}  {p}')

# head copy end word
emit('')
emit('== head copy immediates near 0x60021100 ==')
o = off_of(0x600210e0)
chunk = data[o:o + 0x40]
emit(hexb(chunk))
# search fc cc style and also raw word 0x60387094
needle = struct.pack('<I', 0x60387094)
found = []
start = 0
while len(found) < 8:
    i = data.find(needle, start)
    if i < 0:
        break
    found.append(BASE + i)
    start = i + 1
emit('word 0x60387094 at ' + ', '.join(hex(a) for a in found))

# face table base immediate search 0x6037bedc
needle = struct.pack('<I', 0x6037bedc)
found = []
start = 0
while len(found) < 8:
    i = data.find(needle, start)
    if i < 0:
        break
    found.append(BASE + i)
    start = i + 1
emit('word 0x6037bedc at ' + ', '.join(hex(a) for a in found))

# count byte near face site: dump 0x611f7f30 for 32
emit('face window 0x611f7f30 ' + hexb(data[off_of(0x611f7f30):off_of(0x611f7f60)]))

# FF windows >= 48 free of both CSVs in three tails
def free_windows(lo, hi, need):
    wins = []
    run_s = None
    for a in range(lo, hi + 1):
        free = a < hi and data[off_of(a)] == 0xFF and a not in t8_addrs and a not in arch_addrs
        if free:
            if run_s is None:
                run_s = a
        else:
            if run_s is not None and a - run_s >= need:
                wins.append((run_s, a, a - run_s))
            run_s = None
    return wins

emit('')
emit('== FF windows >= 48 free of both CSVs ==')
# section 1 tail: from a bit before span to section end
s1 = next(s for s in sections if s['n'] == 1)
s4 = next(s for s in sections if s['n'] == 4)
s2 = next(s for s in sections if s['n'] == 2)
for name, lo, hi in (
    ('s1 tail', s1['end'] - 0x2000, s1['end']),
    ('s4 tail', s4['end'] - 0x2000, s4['end']),
    ('s2 near end', s2['end'] - 0x800, s2['end']),
):
    wins = free_windows(lo, hi, 48)
    emit(f'  {name} {lo:#x}..{hi:#x} windows {len(wins)} longest {max((w[2] for w in wins), default=0)}')
    for w in wins[:8]:
        emit(f'    {w[0]:#x}..{w[1]:#x} {w[2]}')

# also any loaded FF window >= 48 anywhere, free of both, capped
emit('')
emit('== loaded FF >= 64 free of both CSVs (first 20 per section) ==')
for s in sections:
    if not s.get('end'):
        continue
    wins = free_windows(s['dest'], s['end'], 64)
    emit(f'  section {s["n"]} count {len(wins)} longest {max((w[2] for w in wins), default=0)}')
    for w in wins[:6]:
        emit(f'    {w[0]:#x}..{w[1]:#x} {w[2]}')

# reset-head copy range occupancy by overlay
HEAD_LO, HEAD_HI = 0x60357000, 0x60387094
emit('')
emit(f'== reset-head copy {HEAD_LO:#x}..{HEAD_HI:#x} ==')
emit(f'  loaded {in_loaded(HEAD_LO)} overlay rows {sum(1 for a in t8_addrs if HEAD_LO<=a<HEAD_HI)} archived {sum(1 for a in arch_addrs if HEAD_LO<=a<HEAD_HI)}')
emit(f'  face table byte at 0x6037bedc {data[off_of(0x6037bedc):off_of(0x6037bedc)+8].hex()}')

# helper hole vs archived
emit('')
emit(f'helper 0x6031e9c0 in archived {0x6031e9c0 in arch_addrs} in overlay {0x6031e9c0 in t8_addrs}')
emit(f'node 0x6031e9b8 in archived {0x6031e9b8 in arch_addrs} in overlay {0x6031e9b8 in t8_addrs}')

# How many archived bytes sit in the 452 span and are not menu-shaped (source Z)
emit('')
emit('span overlay purposes:')
pc = Counter(t8set[a][5][:60] for a in span_ov)
for p, n in pc.most_common(20):
    emit(f'  {n:4d}  {p}')

OUT.write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'wrote {OUT} lines {len(lines)}')
