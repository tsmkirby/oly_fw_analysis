# Correct the string-id walk and name the two-value descriptors.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
IMG = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
RES = (ROOT / 'inputs/02_0106_458c0020.decoded.bin').read_bytes()
B101 = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
NAME0 = 0x28803F0

def u16(addr):
    o = addr - BASE
    return IMG[o] | (IMG[o + 1] << 8)

def u32(addr):
    o = addr - BASE
    return int.from_bytes(IMG[o:o + 4], 'little')

def name_of(uid):
    if uid < 0 or uid > 20000:
        return None
    o = NAME0 + uid * 52
    if o < 0 or o + 52 > len(RES):
        return None
    raw = RES[o:o + 52]
    # name starts after leading zeros
    i = 0
    while i < len(raw) and raw[i] == 0:
        i += 1
    if i >= len(raw):
        return ''
    j = raw.find(b'\x00', i)
    try:
        return raw[i:j].decode('ascii')
    except Exception:
        return None

# verify slot 238
assert name_of(238) == 'MODE_AF_HOME_AREA_TYPE', name_of(238)
assert name_of(2154).startswith('MODE_'), name_of(2154)

def prev_start(end):
    nul = end - 2
    if nul < 0 or B101[nul:nul + 2] != b'\x00\x00':
        return None
    a = nul
    while a >= 2 and B101[a - 2:a] != b'\x00\x00' and nul - a < 800:
        a -= 2
    if B101[a:a + 2] == b'\x00\x00':
        a += 2
    if a >= end:
        return None
    return a

# walk back at most 0x1300 real steps from the known string
KNOWN = 0x24783E
sid = 0x1279
off = KNOWN
ids = {sid: off}
for _ in range(0x1400):
    p = prev_start(off)
    if p is None:
        break
    sid -= 1
    off = p
    ids[sid] = off
start_id = min(ids)
print(f'back to id {start_id:#x} off {ids[start_id]:#x} n {len(ids)}')

def forward(start, first, count):
    m = {}
    i = start
    s = first
    for _ in range(count):
        j = i
        while j + 1 < len(B101) and B101[j:j + 2] != b'\x00\x00':
            j += 2
            if j - i > 800:
                break
        text = B101[i:j].decode('utf-16le', 'replace')
        m[s] = text
        s += 1
        i = j + 2
    return m

smap = forward(ids[start_id], start_id, 0x1279 - start_id + 0x800)
print('map', min(smap), hex(max(smap)), 'size', len(smap))
for probe in (0x124f, 0x127b, 0x1279, 0x0dd2, 0x01a8, 0x127d, 0x127c):
    t = smap.get(probe)
    print(f'  {probe:#x} {t!r}' if t is not None else f'  {probe:#x} MISSING')

# exact Off/On inside this map
for word in ('Off', 'On', 'OFF', 'ON', 'off', 'on'):
    hits = [sid for sid, t in smap.items() if t == word]
    print(f'exact {word!r} {hits[:12]} n {len(hits)}')

# descriptors count 2 type 1 stride 1 values 00 01, with names
DESC = 0x6061912c
print('\n== named 00 01 descriptors ==')
rows_out = []
for i in range(0x6b0):
    a = DESC + i * 20
    uid = u16(a)
    nbytes = u16(a + 12)
    stride = u16(a + 14)
    typ = IMG[(a + 0x11) - BASE]
    second = u32(a + 8)
    if not (stride == 1 and typ == 1 and nbytes == 2 and second == 0):
        continue
    table = u32(a + 4)
    vals = IMG[(table - BASE):(table - BASE) + 2]
    if vals != b'\x00\x01' and vals != b'\x01\x00':
        continue
    nm = name_of(uid) or ''
    rows_out.append((uid, nm, a, vals.hex(), table))

# print those whose name suggests off/on/link/limiter or all if few
print('count', len(rows_out))
interesting = []
for uid, nm, a, vals, table in rows_out:
    low = nm.lower()
    if any(k in low for k in ('off', 'on', 'link', 'limit', 'detect', 'orient', 'af_target', 'priority', 'home')):
        interesting.append((uid, nm, a, vals))
print('name-interesting', len(interesting))
for uid, nm, a, vals in interesting:
    print(f'  {uid:#x} {nm} desc {a:#x} vals {vals}')

# binding face for interesting uids
BIND = 0x615c540c
FACE = 0x6037bedc
faces = {}
for i in range(96):
    a = FACE + i * 0x24
    faces[u16(a)] = a

def face_of(key):
    a = faces.get(key)
    if a is None:
        return None
    return a, u16(a + 8), u32(a + 0x0c), u32(a + 0x10)

print('\n== faces for interesting ==')
want = {u for u, *_ in interesting}
# also include 2154 and a few manual
want.add(2154)
want.add(2155)
want.add(238)
for i in range(416):
    a = BIND + i * 24
    ed = u32(a)
    ui = u32(a + 8)
    if ui not in want:
        continue
    key = u16(a + 0x10)
    fr = face_of(key)
    print(f'ui {ui:#x} {name_of(ui)} editor {ed:#x} facekey {key:#x} face {None if not fr else hex(fr[0])} count {None if not fr else fr[1]}')
    if not fr:
        continue
    ptr, n = fr[2], fr[1]
    if n > 8:
        continue
    for k in range(n):
        b = ptr + k * 12
        val, kind, sid = u32(b), u16(b + 4), u16(b + 6)
        print(f'    face val {val} kind {kind} id {sid:#x} text {smap.get(sid)!r}')
    hp = fr[3]
    for k in range(n):
        b = hp + k * 12
        val, kind, sid = u32(b), u16(b + 4), u16(b + 6)
        print(f'    help val {val} kind {kind} id {sid:#x} text {smap.get(sid)!r}')

# missing editor ids among the values present vs 0..max
eds = [u32(BIND + i * 24) for i in range(416)]
print('\neditor min', hex(min(eds)), 'max', hex(max(eds)), 'unique', len(set(eds)))
missing = [e for e in range(min(eds), max(eds) + 1) if e not in set(eds)]
print('missing in range', [hex(e) for e in missing])
dups = [e for e in set(eds) if eds.count(e) > 1]
print('dups', [hex(e) for e in dups])

# 3D70 classification counts
pat = (0x3D70).to_bytes(2, 'little')
cls = {'descriptor': 0, 'binding': 0, 'row': 0, 'other': 0}
start = 0
DESC = 0x6061912c
while True:
    i = IMG.find(pat, start)
    if i < 0:
        break
    if i % 2 == 0:
        addr = BASE + i
        if DESC <= addr < DESC + 0x6b0 * 20 and (addr - DESC) % 20 == 0:
            cls['descriptor'] += 1
        elif BIND <= addr < BIND + 416 * 24 and (addr - BIND) % 24 in (0, 8):
            cls['binding'] += 1
        elif 0x6158cee8 <= addr < 0x6158cee8 + 225 * 36 and (addr - 0x6158cee8) % 36 == 0:
            cls['row'] += 1
        else:
            cls['other'] += 1
    start = i + 1
print('3D70 class', cls)

# page 41 title pointer
print('page41 state', hex(u32(0x6158f210 + 12)), 'rows', hex(u32(0x6158f214)) if False else hex(u32(0x6158f210 + 4)), 'count', u32(0x6158f210 + 8))
# shared viewer
print('page27 viewer', hex(u32(0x6158f0f8 + 16)), 'page41 viewer', hex(u32(0x6158f210 + 16)))

# FF gap between help end and next overlay use
# help ends 0x6031eae4, next overlay 0x6031eb12 from the scan
print('stock 0x6031eae4..0x6031eb12', IMG[(0x6031eae4 - BASE):(0x6031eb12 - BASE)].hex())

# source list stock
print('source ptr', hex(u32(0x61529cec)), 'count field', u32(0x61529cf0))
src = u32(0x61529cec)
print('source bytes', IMG[(src - BASE):(src - BASE) + 8].hex())
