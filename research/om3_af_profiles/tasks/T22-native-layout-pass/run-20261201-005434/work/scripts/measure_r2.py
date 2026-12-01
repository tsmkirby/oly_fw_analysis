# T22 correction measurements. Read-only on inputs and ref. Writes work/out/r2/.
import csv
import struct
from collections import Counter
from pathlib import Path

BASE = 0x60021020
IMG = Path('inputs/00_0100_50000020.decoded.bin')
T8 = Path('ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv')
T6 = Path('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv')
ARCH = Path('ref/analysis/button-af/readiness/om-emu-af-acceptance1/proposed-changed-bytes.csv')
STAGE = Path('ref/analysis/button-af/readiness/task-context-placement1/proposed-changed-bytes.csv')
OUT = Path('work/out/r2')

data = IMG.read_bytes()
lines = []


def emit(s=''):
    lines.append(s)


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
    return [(a, b + 1, b - a + 1) for a, b in spans]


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


def free_ff(lo, hi, occupied):
    addrs = [a for a in range(lo, hi) if data[off_of(a)] == 0xFF and a not in occupied]
    spans = cluster(addrs)
    largest = max((n for _, _, n in spans), default=0)
    return addrs, spans, largest


header8, rows8 = parse_overlay(T8)
header6, rows6 = parse_overlay(T6)
arch = parse_arch(ARCH)
stage = parse_arch(STAGE)
t8 = {r[1]: r for r in rows8}
t6 = {r[1]: r for r in rows6}
ar = {r[1]: r for r in arch}
st = {r[1]: r for r in stage}

emit('T22 r2 measurements')
emit(f'image bytes {len(data)}')
emit(f'T8 rows {len(rows8)} unique {len(t8)} header {header8}')
emit(f'T6 rows {len(rows6)} unique {len(t6)}')
emit(f'archive-3617 rows {len(arch)} unique {len(ar)}')
emit(f'stage-3612 rows {len(stage)} unique {len(st)}')

same_addr = set(t8) & set(t6)
diff_ov = [a for a in same_addr if t8[a][2] != t6[a][2] or t8[a][3] != t6[a][3]]
emit(f'T8 vs T6 same addresses {len(same_addr)} byte mismatches {len(diff_ov)}')

stock_bad = sum(1 for r in rows8 if data[r[0]] != r[2])
unchanged = [r for r in rows8 if r[2] == r[3]]
changed = [r for r in rows8 if r[2] != r[3]]
emit(f'T8 stock mismatches vs decoded main {stock_bad}')
emit(f'T8 rows proposing the stock byte {len(unchanged)} changed rows {len(changed)}')
for r in unchanged:
    emit(f'  unchanged {r[1]:#x} stock {r[2]:02x} proposed {r[3]:02x} source {r[4]} purpose {r[5][:80]}')

by_src = Counter(r[4] for r in rows8)
by_sec = Counter(r[6] for r in rows8)
emit('T8 by source ' + ', '.join(f'{k}:{v}' for k, v in sorted(by_src.items())))
emit('T8 by section ' + ', '.join(f'{k}:{v}' for k, v in sorted(by_sec.items(), key=lambda kv: str(kv[0]))))

emit('')
emit('== R2 region [0x6031e920, 0x6031e978) proposed bytes and purpose ==')
for a in range(0x6031e920, 0x6031e978):
    r = t8.get(a)
    if r is None:
        emit(f'  {a:#x} no T8 row stock {data[off_of(a)]:02x}')
    else:
        emit(f'  {a:#x} stock {r[2]:02x} proposed {r[3]:02x} source {r[4]} purpose {r[5]}')

emit('')
emit('== node [0x6031e9b8, 0x6031e9c0) ==')
for a in range(0x6031e9b8, 0x6031e9c0):
    r = t8[a]
    a6 = t6[a][3]
    ar_b = f'{ar[a][3]:02x}' if a in ar else 'absent'
    st_b = f'{st[a][3]:02x}' if a in st else 'absent'
    reason = ar[a][4][:70] if a in ar else ''
    emit(f'  {a:#x} image {data[off_of(a)]:02x} T8 {r[2]:02x}->{r[3]:02x} src {r[4]} T6 {a6:02x} arch {ar_b} stage {st_b} purpose {r[5][:60]} arch-reason {reason}')

emit('')
emit('== profile-read rows, proposed byte from each CSV ==')
prof = [r for r in rows8 if r[4] == 'profile-read']
emit(f'count {len(prof)}')
for r in prof:
    a = r[1]
    t6b = f'{t6[a][3]:02x}' if a in t6 else 'absent'
    arb = f'{ar[a][3]:02x}' if a in ar else 'absent'
    stb = f'{st[a][3]:02x}' if a in st else 'absent'
    emit(f'  {a:#x} image {data[off_of(a)]:02x} T8 {r[3]:02x} T6 {t6b} arch3617 {arb} stage3612 {stb} purpose {r[5][:70]}')

emit('')
emit('== section-7 overlay rows ==')
for r in rows8:
    if r[6] == 7:
        emit(f'  {r[1]:#x} {r[2]:02x}->{r[3]:02x} source {r[4]} in3617 {r[1] in ar} in3612 {r[1] in st} purpose {r[5][:70]}')

emit('')
emit('== Z purpose groups with half-open spans ==')
z_rows = [r for r in rows8 if r[4] == 'Z']
groups = []
for r in z_rows:
    if groups and groups[-1][0] == r[5] and r[1] == groups[-1][2]:
        groups[-1][2] = r[1] + 1
        groups[-1][3] += 1
    else:
        groups.append([r[5], r[1], r[1] + 1, 1])
for purpose, lo, hi, n in groups:
    emit(f'  [{lo:#x}, {hi:#x}) {n} {purpose[:110]}')
emit(f'Z rows {len(z_rows)}')


def overlap(name, other):
    both = set(t8) & set(other)
    same = sum(1 for a in both if t8[a][3] == other[a][3])
    diff = len(both) - same
    emit(f'{name} shared {len(both)} same-proposed {same} different-proposed {diff} overlay-only {len(set(t8)-set(other))} other-only {len(set(other)-set(t8))}')
    by = {}
    for src in sorted(by_src):
        addrs = [a for a, r in t8.items() if r[4] == src]
        inn = [a for a in addrs if a in other]
        eq = sum(1 for a in inn if t8[a][3] == other[a][3])
        by[src] = (len(addrs), len(inn), eq, len(inn) - eq, len(addrs) - len(inn))
        emit(f'  {src} n {len(addrs)} in-other {len(inn)} same {eq} different {len(inn)-eq} overlay-only {len(addrs)-len(inn)}')
    return both


emit('')
emit('== overlap vs 3617 archive ==')
overlap('3617', ar)
emit('== overlap vs 3612 stage ==')
overlap('3612', st)

only_3617 = sorted(set(ar) - set(st))
only_3612 = sorted(set(st) - set(ar))
both_arch = set(ar) & set(st)
arch_diff = [a for a in both_arch if ar[a][3] != st[a][3]]
emit(f'3617 not in 3612 {len(only_3617)}')
for a in only_3617:
    emit(f'  {a:#x} stock-col {ar[a][2]:02x} proposed {ar[a][3]:02x} image {data[off_of(a)]:02x} reason {ar[a][4][:80]}')
emit(f'3612 not in 3617 {len(only_3612)}')
for a in only_3612:
    emit(f'  {a:#x} proposed {st[a][3]:02x} reason {st[a][4][:80]}')
emit(f'addresses in both archives with different proposed byte {len(arch_diff)}')
for a in arch_diff[:40]:
    emit(f'  {a:#x} 3617 {ar[a][3]:02x} 3612 {st[a][3]:02x} 3617-reason {ar[a][4][:50]} 3612-reason {st[a][4][:50]}')

emit('')
emit('== installer gap reasons [0x6031ead0, 0x6031eb80) ==')
for name, mp in (('3617', ar), ('3612', st), ('T8', t8)):
    rows = [a for a in range(0x6031ead0, 0x6031eb80) if a in mp]
    emit(f'  {name} rows {len(rows)}')
    if name == 'T8':
        c = Counter(t8[a][4] for a in rows)
        emit(f'    sources {dict(c)}')
    else:
        # reason changes
        spans = []
        for a in rows:
            reason = mp[a][4]
            if spans and spans[-1][0] == reason and a == spans[-1][2]:
                spans[-1][2] = a + 1
                spans[-1][3] += 1
            else:
                spans.append([reason, a, a + 1, 1])
        for reason, lo, hi, n in spans:
            emit(f'    [{lo:#x}, {hi:#x}) {n} {reason[:90]}')

emit('')
emit('== key-port [0x6017a5fc, 0x6017a601) ==')
for a in range(0x6017a5fc, 0x6017a601):
    def prop(mp):
        return f'{mp[a][3]:02x}' if a in mp else 'absent'
    emit(f'  {a:#x} image {data[off_of(a)]:02x} T8 {prop(t8)} 3617 {prop(ar)} 3612 {prop(st)}')

S1 = (0x6031e910, 0x6031f000)
S1B = (0x6031e900, 0x6031f000)
S4 = (0x60a8f088, 0x60a8f800)
MIRROR = (0x6031eeb0, 0x6031eef8)

emit('')
emit('== capacity, stock 0xFF and not in the named set; intervals half-open ==')


def report_window(label, lo, hi, occ, occ_name):
    addrs, spans, largest = free_ff(lo, hi, occ)
    emit(f'  {label} free of {occ_name}: {len(addrs)} largest {largest} clusters {len(spans)}')
    for a, b, n in spans:
        if n >= 8 or label.startswith('UNION') or label.startswith('S1') or label.startswith('S4'):
            emit(f'    [{a:#x}, {b:#x}) {n}')
    return len(addrs), largest


for label, (lo, hi) in (('S1-ff-run', S1), ('S1-run1-window', S1B), ('S4-full-tail', S4)):
    emit(f'{label} [{lo:#x}, {hi:#x}) length {hi-lo} stock-FF {sum(1 for a in range(lo, hi) if data[off_of(a)]==0xFF)}')
    emit(f'  T8 rows {sum(1 for a in range(lo, hi) if a in t8)} 3617 rows {sum(1 for a in range(lo, hi) if a in ar)} 3612 rows {sum(1 for a in range(lo, hi) if a in st)}')
    report_window(label, lo, hi, set(t8), 'overlay')
    report_window(label, lo, hi, set(ar), 'archive-3617')
    report_window(label, lo, hi, set(st), 'stage-3612')
    report_window('UNION-' + label, lo, hi, set(t8) | set(ar), 'overlay-or-3617')
    report_window('UNION3612-' + label, lo, hi, set(t8) | set(st), 'overlay-or-3612')

emit('')
emit(f'== mirror+MODE [{MIRROR[0]:#x}, {MIRROR[1]:#x}) {MIRROR[1]-MIRROR[0]} bytes ==')
for a in range(MIRROR[0], MIRROR[1]):
    mark = []
    if a in t8:
        mark.append('T8')
    if a in ar:
        mark.append('3617')
    if a in st:
        mark.append('3612')
    if data[off_of(a)] == 0xFF:
        mark.append('FF')
    if a == 0x6031eef7:
        mark.append('MODE')
    if not mark:
        mark.append('other')
    # only summarize, full dump is long; print edges and occupancy counts
emit(f'  in T8 {sum(1 for a in range(*MIRROR) if a in t8)} in 3617 {sum(1 for a in range(*MIRROR) if a in ar)} in 3612 {sum(1 for a in range(*MIRROR) if a in st)} stock FF {sum(1 for a in range(*MIRROR) if data[off_of(a)]==0xFF)}')
# clusters of archive occupancy inside the mirror
emit('  3617 clusters ' + ', '.join(f'[{a:#x},{b:#x})/{n}' for a, b, n in cluster([a for a in range(*MIRROR) if a in ar])))
emit('  T8 clusters ' + ', '.join(f'[{a:#x},{b:#x})/{n}' for a, b, n in cluster([a for a in range(*MIRROR) if a in t8])) or '(none)')

# candidate tails: longest FF run per loaded section, free of each set
# reuse end immediates the same way as measure_layout.py
TABLE = 0x60029B28
sections = []
for n in range(10):
    o = off_of(TABLE) + n * 12
    dest, src, flag = struct.unpack_from('<III', data, o)
    sections.append({'n': n + 1, 'dest': dest, 'flag': flag})
sel = off_of(0x60045E6C)
window = data[sel:sel + 0x80]
ends = {}
for i in range(len(window) - 6):
    if window[i] == 0xFC and window[i + 1] == 0xCC:
        val = struct.unpack_from('<I', window, i + 2)[0]
        ends[val] = 0x60045E6C + i
end_values = sorted(ends)
for s in sections:
    above = [v for v in end_values if v > s['dest']]
    s['end'] = above[0] if above else None

emit('')
emit('== longest stock FF run in each loaded section, then free of overlay / 3617 / union ==')
for s in sections:
    if not s['end']:
        continue
    lo, hi = s['dest'], s['end']
    best = (0, None, None)
    run = 0
    start = None
    blob_lo = off_of(lo)
    for i in range(blob_lo, off_of(hi)):
        if data[i] == 0xFF:
            if run == 0:
                start = i
            run += 1
            if run > best[0]:
                best = (run, start, start + run)
        else:
            run = 0
    if best[1] is None:
        emit(f'  section {s["n"]} no FF')
        continue
    a0, a1 = BASE + best[1], BASE + best[2]
    fo, fa, fu = (len(free_ff(a0, a1, occ)[0]) for occ in (set(t8), set(ar), set(t8) | set(ar)))
    emit(f'  section {s["n"]} longest FF {best[0]} [{a0:#x}, {a1:#x}) free-of-overlay {fo} free-of-3617 {fa} free-of-union {fu} word2 {s["flag"]:#x}')

# 48-byte windows free of union in the three tails
def windows(lo, hi, need, occupied):
    wins = []
    run_s = None
    for a in range(lo, hi + 1):
        free = a < hi and data[off_of(a)] == 0xFF and a not in occupied
        if free:
            if run_s is None:
                run_s = a
        else:
            if run_s is not None and a - run_s >= need:
                wins.append((run_s, a, a - run_s))
            run_s = None
    return wins

emit('')
emit('== FF windows >= 48 free of overlay-or-3617 ==')
s1 = next(s for s in sections if s['n'] == 1)
s2 = next(s for s in sections if s['n'] == 2)
s4 = next(s for s in sections if s['n'] == 4)
union = set(t8) | set(ar)
for name, lo, hi in (
    ('s1 tail', s1['end'] - 0x2000, s1['end']),
    ('s4 tail', s4['end'] - 0x2000, s4['end']),
    ('s2 near end', s2['end'] - 0x800, s2['end']),
):
    wins = windows(lo, hi, 48, union)
    emit(f'  {name} [{lo:#x}, {hi:#x}) windows {len(wins)}')

# binding records
emit('')
emit('== 0x216 records and pointer hits ==')
ARRAY = 0x615c540c
for i in range(416):
    addr = ARRAY + i * 24
    w0 = struct.unpack_from('<I', data, off_of(addr))[0]
    if w0 == 0x216:
        rec = data[off_of(addr):off_of(addr) + 24]
        emit(f'  index {i} {addr:#x} {rec.hex()}')
for name, val in (
    ('dup151', 0x615c6234),
    ('dup62', 0x615c59dc),
    ('array', 0x615c540c),
    ('dir', 0x615cc934),
):
    needle = struct.pack('<I', val)
    found = []
    start = 0
    while len(found) < 8:
        i = data.find(needle, start)
        if i < 0:
            break
        found.append(BASE + i)
        start = i + 1
    emit(f'  word {name} {val:#x} hits {len(found)} ' + ', '.join(hex(a) for a in found))

# sites
sites = [
    ('menu-getter', 0x6041931e, 16),
    ('menu-setter', 0x6041937f, 16),
    ('pose-return', 0x604193c0, 24),
    ('default-writer', 0x604193ca, 16),
    ('mapped-getter', 0x60419446, 12),
    ('index-getter', 0x60419696, 12),
    ('display-call', 0x6041935b, 12),
    ('size-call', 0x6041a1fb, 12),
    ('getter-fn', 0x60063380, 12),
    ('setter-fn', 0x60063431, 12),
    ('editor-copy', 0x6119af02, 12),
    ('face', 0x611f7f30, 32),
    ('sec7-call', 0x610bf5e3, 8),
    ('key-port', 0x6017a5fc, 8),
    ('pose-issue', 0x6006a8ab, 8),
    ('pose-publish', 0x6007805e, 8),
    ('writer', 0x609b3c79, 8),
    ('page-ptr', 0x6158f0fc, 8),
    ('source-ptr', 0x61529cec, 8),
    ('action-ptr', 0x6150f5f0, 8),
    ('directory', 0x615cc934, 16),
    ('node', 0x6031e9b8, 8),
    ('helper-hole', 0x6031e9c0, 8),
    ('mode-byte', 0x6031eef7, 4),
    ('mirror', 0x6031eeb0, 8),
]
emit('')
emit('== site stock bytes ==')
site_lines = ['Stock and proposed bytes. Image file offset = address - 0x60021020.', 'Profile-read rows are generated from the parsed CSVs.', '']
for name, addr, n in sites:
    raw = data[off_of(addr):off_of(addr) + n]
    emit(f'  {name} {addr:#x} {raw.hex()}')
    site_lines.append(f'{name} {addr:#x} {raw.hex()}')

site_lines.append('')
site_lines.append('Profile-read rows. Columns: address, image, T8 proposed, T6 proposed, 3617 proposed, 3612 proposed.')
for r in prof:
    a = r[1]
    def p(mp):
        return f'{mp[a][3]:02x}' if a in mp else '-'
    site_lines.append(f'{a:#x} image {data[off_of(a)]:02x} T8 {r[3]:02x} T6 {p(t6)} arch3617 {p(ar)} stage3612 {p(st)}')
site_lines.append('')
site_lines.append('The halfword at 0x60a8f70a is little-endian. T8 and T6 propose 0x99 at 0x60a8f70b and 0xa1 at 0x60a8f70a, so the immediate is 0x99a1. The 3617 and 3612 archives propose 0x9f at 0x60a8f70b, so their immediate is 0x9fa1. The change from the archived immediate is the high byte.')
site_lines.append('')
site_lines.append('Node rows [0x6031e9b8, 0x6031e9c0).')
for a in range(0x6031e9b8, 0x6031e9c0):
    r = t8[a]
    site_lines.append(f'{a:#x} image {data[off_of(a)]:02x} T8 {r[3]:02x} source {r[4]} purpose {r[5][:80]}')

# span counts
SPAN = (0x6031e920, 0x6031eae4)
emit('')
emit(f'== span [{SPAN[0]:#x}, {SPAN[1]:#x}) ==')
for name, mp in (('T8', t8), ('3617', ar), ('3612', st)):
    emit(f'  {name} {sum(1 for a in range(*SPAN) if a in mp)}')
z_in_span = [a for a in range(*SPAN) if a in t8 and t8[a][4] == 'Z']
emit(f'  Z in span {len(z_in_span)}')
src_span = Counter(t8[a][4] for a in range(*SPAN) if a in t8)
emit('  T8 sources ' + ', '.join(f'{k}:{v}' for k, v in sorted(src_span.items())))

# central-edge inside node already printed
# R20 exclusion
new_s7 = [r[1] for r in rows8 if r[6] == 7]
emit(f'section-7 row sources {Counter(t8[a][4] for a in new_s7)}')
ce = [a for a, r in t8.items() if r[4] == 'central-edge']
nw = [a for a, r in t8.items() if r[4] == 'new']
pr = [a for a, r in t8.items() if r[4] == 'profile-read']
emit(f'central-edge {len(ce)} new {len(nw)} profile-read {len(pr)}')
emit(f'R21 addresses inside new {sum(1 for a in new_s7 if t8[a][4]=="new")} inside central-edge {sum(1 for a in new_s7 if t8[a][4]=="central-edge")}')
emit(f'profile-read inside central-edge+new {sum(1 for a in pr if a in set(ce)|set(nw))}')

# helper hole occupancy
emit('')
emit('helper [0x6031e9c0, 0x6031e9f0) T8 %d 3617 %d 3612 %d' % (
    sum(1 for a in range(0x6031e9c0, 0x6031e9f0) if a in t8),
    sum(1 for a in range(0x6031e9c0, 0x6031e9f0) if a in ar),
    sum(1 for a in range(0x6031e9c0, 0x6031e9f0) if a in st),
))

# stock byte check archives
bad_ar = sum(1 for r in arch if data[r[0]] != r[2])
bad_st = sum(1 for r in stage if data[r[0]] != r[2])
emit(f'3617 stock mismatches {bad_ar} 3612 stock mismatches {bad_st}')

# reasons at ENSURE and IRQ starts
emit('')
emit('== bytes at the recorded ENSURE and IRQ starts ==')
for a in (0x6031ead0, 0x6031eb12, 0x6031eb7b, 0x6031eb7e):
    def one(mp):
        if a not in mp:
            return 'absent'
        return f'{mp[a][3]:02x} {mp[a][4][:60]}'
    emit(f'  {a:#x} image {data[off_of(a)]:02x} 3617 {one(ar)}')
    emit(f'       3612 {one(st)}')

hole = [a for a in range(0x6031ead0, 0x6031eb7b) if a not in st]
emit('')
emit('== stock FF inside the recorded 171-byte ENSURE+IRQ span and absent from both CSVs ==')
emit('missing ' + ', '.join(f'{a:#x}' for a in hole))
emit(f'count {len(hole)} all FF {all(data[off_of(a)]==0xFF for a in hole)} same in 3617 {hole == [a for a in range(0x6031ead0, 0x6031eb7b) if a not in ar]}')
helper = range(0x6031e9c0, 0x6031e9f0)
emit(f'helper 48 proposed bytes equal across T8, 3617 and 3612 {all(t8[a][3]==ar[a][3]==st[a][3] for a in helper)}')
emit('helper proposed ' + ''.join(f'{t8[a][3]:02x}' for a in helper))
magic = b'olycompress'
res = Path('inputs/02_0106_458c0020.decoded.bin').read_bytes()
emit(f'olycompress in main {data.find(magic)} in resource {res.find(magic)} resource bytes {len(res)}')

OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'measure.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
(OUT / 'sites.txt').write_text('\n'.join(site_lines) + '\n', encoding='utf-8')
print(f'wrote {OUT / "measure.txt"} lines {len(lines)}')
print(f'wrote {OUT / "sites.txt"} lines {len(site_lines)}')
