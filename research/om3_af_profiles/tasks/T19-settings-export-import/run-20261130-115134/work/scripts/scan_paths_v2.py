# T19 static evidence: export id lists, UI map, mode tables, call reach, menu strings.
import struct
from pathlib import Path

BASE = 0x60021020
ROOT = Path('.')
main = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
out = []

def w(s=''):
    out.append(s)

def off(a):
    return a - BASE

def u16(a):
    return struct.unpack_from('<H', main, off(a))[0]

def u32(a):
    return struct.unpack_from('<I', main, off(a))[0]

def cstr(a, limit=80):
    o = off(a)
    end = main.find(b'\x00', o, min(o + limit, len(main)))
    if end < 0:
        end = min(o + limit, len(main))
    raw = main[o:end]
    if any(b < 32 or b > 126 for b in raw):
        return raw[:40].hex()
    return raw.decode('ascii')

w('## format strings')
for a in (0x61a06307, 0x61a06330, 0x61a0633a, 0x61a06341, 0x6194adf0, 0x6194ae9c):
    w('  %08x %s' % (a, cstr(a, 96)))

w('## bank bit table 61a062b0, 15 words')
for i in range(15):
    w('  [%02d] %08x' % (i, u32(0x61a062b0 + 4 * i)))

w('## wifi mode table 60385c14, 11 x {mask, value}')
for i in range(11):
    a = 0x60385c14 + 8 * i
    w('  [%02d] mask %08x value %08x' % (i, u32(a), u32(a + 4)))
w('## kind table 60385c6c, 3')
for i in range(3):
    a = 0x60385c6c + 8 * i
    w('  [%d] %08x %08x' % (i, u32(a), u32(a + 4)))
w('## restore action table 60385c84, 2')
for i in range(2):
    a = 0x60385c84 + 8 * i
    w('  [%d] %08x %08x' % (i, u32(a), u32(a + 4)))

w('## myset name words at 6194acf4')
a = 0x6194acf4
for i in range(16):
    s = cstr(a, 24)
    w('  %08x %s' % (a, s))
    a += len(s) + 1
    if not s or s.startswith('?'):
        break

# UI maps
MAPS = [
    ('0-2255', 0x6062555c, 0, 2256),
    ('3000-3046', 0x606249bc, 3000, 47),
    ('10000-10070', 0x6061dd72, 10000, 71),
    ('15000-15455', 0x6061906e, 15000, 456),
]
w('## UI map hits for key 0x5b82')
hits = {}
for name, base, first, count in MAPS:
    for i in range(count):
        a = base + 4 * i
        key = u16(a)
        idx = u16(a + 2)
        if key == 0x5b82:
            uid = first + i
            hits[uid] = idx
            w('  map %s id %d index %d at %08x bytes %04x %04x' % (name, uid, idx, a, key, idx))
w('  hit count %d' % len(hits))

def id_list(addr, count):
    return [u16(addr + 2 * i) for i in range(count)]

lists = {
    'still 605ff36c n=0x5e3': id_list(0x605ff36c, 0x5e3),
    'movie 605fff32 n=0x477': id_list(0x605fff32, 0x477),
    'mask100 619fe410 n=0x702': id_list(0x619fe410, 0x702),
}
want = [2017, 2031, 2034]
w('## export id lists vs named 5b82 ids')
for name, ids in lists.items():
    present = [i for i in want if i in ids]
    w('  %s len %d contains %s' % (name, len(ids), present))
    # any id whose map key is 5b82
    extra = [i for i in ids if i in hits]
    w('    5b82 ids in list %s' % extra)

w('## special table 605d9130 first u16 of 0x161 records stride 20')
ids9130 = [u16(0x605d9130 + 20 * i) for i in range(0x161)]
w('  5b82 named ids present %s' % [i for i in want if i in ids9130])
w('  sample %s' % ids9130[:12])

# pointer xrefs
def ptrs(addr, limit=12):
    needle = struct.pack('<I', addr)
    found = []
    start = 0
    while len(found) < limit:
        i = main.find(needle, start)
        if i < 0:
            break
        found.append(BASE + i)
        start = i + 1
    return found

w('## code pointer sites')
for addr in (0x60b88f1a, 0x60b88f7b, 0x60af935e, 0x60af93a3, 0x60423c82, 0x60423ea8,
             0x619fd013, 0x619fd6b9, 0x61828f7e, 0x618ced68, 0x618cef44):
    w('  %08x -> %s' % (addr, ', '.join('%08x' % p for p in ptrs(addr))))

w('## immediate 0x41b0065 / 0x41b0066 / 0x201bb sites')
for imm, name in ((0x041b0065, '41b0065'), (0x041b0066, '41b0066'), (0x201bb, '201bb'), (0xb0037, 'b0037')):
    sites = ptrs(imm, 16)
    w('  %s n=%d %s' % (name, len(sites), ', '.join('%08x' % p for p in sites)))

# call reach
calls = {}
for line in (ROOT / 'ref/analysis/decompiled-main/calls.tsv').read_text(encoding='utf-8', errors='replace').splitlines()[1:]:
    parts = line.split('\t')
    if len(parts) < 3:
        continue
    calls.setdefault(int(parts[0], 16), set()).add(int(parts[2], 16))

goals = {
    0x6006398b: 'whole-key zero',
    0x60063962: 'whole-key default mid',
    0x604193ca: 'whole-key default',
    0x60063567: 'span copy',
    0x600630a3: 'replay',
    0x600634ee: 'indexed store',
    0x60063431: 'indexed setter',
    0x6041937f: 'mapped setter',
    0x619fd013: 'export builder',
    0x619fd6b9: 'import parser',
}
roots = [0x61828f7e, 0x618ced68, 0x618cef44, 0x61829009, 0x61829440, 0x60423c82, 0x60423ea8,
         0x60af935e, 0x60af93a3, 0x60b88f1a, 0x60b88f7b, 0x603f09d9, 0x603f0a7c, 0x619fd6b9, 0x619fd013]

def reach(root, limit=8000):
    seen = set()
    stack = [root]
    hit = {}
    while stack and len(seen) < limit:
        cur = stack.pop()
        if cur in seen:
            continue
        seen.add(cur)
        if cur in goals and cur != root:
            hit[cur] = goals[cur]
        for nxt in calls.get(cur, ()):
            if nxt not in seen:
                stack.append(nxt)
    return len(seen), hit

w('## direct-call reach (indirect calls omitted)')
for root in roots:
    n, hit = reach(root)
    w('  %08x visited %d hits %s' % (root, n, hit))

# dangerous writers inside callback pointer tables
danger = {0x6006398b, 0x60063962, 0x604193ca, 0x60063567, 0x600630a3, 0x600634ee, 0x6041937f, 0x60063431}
w('## pointer-table scan for whole-key / span / replay / mapped setter')
# scan the three callback regions roughly 605bc000-605be000 and 605d9000
regions = [(0x605bc000, 0x4000), (0x605d9000, 0x2000), (0x605bb000, 0x2000)]
for start, size in regions:
    found = []
    for i in range(0, size, 4):
        v = u32(start + i)
        if v in danger:
            found.append((start + i, v))
    w('  %08x+%x hits %s' % (start, size, found[:20]))

text = '\n'.join(out) + '\n'
Path('work/out/scan-v2.txt').write_text(text, encoding='utf-8')
print('lines', len(out))
