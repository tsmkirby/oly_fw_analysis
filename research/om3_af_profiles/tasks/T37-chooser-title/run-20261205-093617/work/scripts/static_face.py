# T37 static reads of the face table, the key-0 title record, and face-key holes.
# No emulator. Writes work/out/static-face.txt.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
OUT = ROOT / 'work' / 'out'
OUT.mkdir(parents=True, exist_ok=True)
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
BASE = 0x60021020
FACE = 0x6037BEDC
STRIDE = 0x24
COUNT = 0x60
INDEX_AREA = 0x800 - 0x20
LINK = 0xA5125600
DIR = 0x615CC934
DIR_N = 14
DIR_STRIDE = 12

lines = []

def P(s=''):
    lines.append(s)
    print(s)

def u32(b, o):
    return int.from_bytes(b[o:o + 4], 'little')

def u16(b, o):
    return int.from_bytes(b[o:o + 2], 'little')

def off(addr):
    return addr - BASE

def rd(addr, n):
    o = off(addr)
    if o < 0 or o + n > len(img):
        raise ValueError(f'out of image {addr:#x}')
    return img[o:o + n]

def hexb(b):
    return b.hex()

# ---- face table ----
raw = rd(FACE, COUNT * STRIDE)
P(f'face-table {FACE:#x} stride {STRIDE:#x} count {COUNT:#x} bytes {len(raw)} end {FACE + len(raw):#x}')
recs = []
keys = []
for i in range(COUNT):
    b = raw[i * STRIDE:(i + 1) * STRIDE]
    key = u16(b, 0)
    keys.append(key)
    rec = {
        'i': i,
        'addr': FACE + i * STRIDE,
        'key': key,
        'h2': u16(b, 2),
        'p4': u32(b, 4),
        'h8': u16(b, 8),
        'ha': u16(b, 0x0a),
        'list': u32(b, 0x0c),
        'help': u32(b, 0x10),
        'p14': u32(b, 0x14),
        'p18': u32(b, 0x18),
        'p1c': u32(b, 0x1c),
        'p20': u32(b, 0x20),
        'raw': hexb(b),
    }
    recs.append(rec)

uniq = sorted(set(keys))
P(f'keys {len(keys)} unique {len(uniq)} min {min(keys)} max {max(keys)}')
missing = [k for k in range(min(keys), max(keys) + 1) if k not in set(keys)]
P(f'holes inside {min(keys)}..{max(keys)}: {missing}')
for name, k in (('48', 48), ('49', 49), ('97', 97), ('0', 0)):
    hits = [r['addr'] for r in recs if r['key'] == int(k)]
    P(f'  key {k} records {len(hits)} {", ".join(f"{a:#x}" for a in hits)}')

# duplicate keys
from collections import Counter
c = Counter(keys)
dups = [(k, n) for k, n in c.items() if n != 1]
P(f'duplicate-keys {dups}')

P('record 0 (key 0) and record 76 (key 0x2d) fields:')
for r in recs:
    if r['i'] in (0, 76) or r['key'] in (0, 0x2d):
        P(f"  i {r['i']} {r['addr']:#x} key {r['key']:#x} +2 {r['h2']:#x} +4 {r['p4']:#x} +8 {r['h8']} +a {r['ha']:#x} +c {r['list']:#x} +10 {r['help']:#x} +14 {r['p14']:#x} +18 {r['p18']:#x} +1c {r['p1c']:#x} +20 {r['p20']:#x}")
        P(f"    raw {r['raw']}")

# what follows the table
tail = rd(FACE + COUNT * STRIDE, 64)
P(f'bytes after table at {FACE + COUNT * STRIDE:#x}: {hexb(tail)}')
P('  as u32: ' + ' '.join(f'{u32(tail, i):#x}' for i in range(0, 64, 4)))

# immediates
pat = bytes.fromhex('fcd2dcbe3760')  # add 0x6037bedc,A2
idx = 0
hits = []
while True:
    j = img.find(pat, idx)
    if j < 0:
        break
    hits.append(BASE + j)
    idx = j + 1
P(f'add-immediate pattern {pat.hex()} hits {len(hits)} ' + ' '.join(f'{h:#x}' for h in hits))
# the address bytes alone
pat2 = bytes.fromhex('dcbe3760')
idx = 0
hits2 = []
while True:
    j = img.find(pat2, idx)
    if j < 0:
        break
    hits2.append(BASE + j)
    idx = j + 1
P(f'le-bytes of 0x6037bedc hits {len(hits2)}')
for h in hits2:
    P(f'  {h:#x} context {rd(h - 2, 8).hex()}')

# cmp 0x60,D2 ; lcs   aa60 d4 at the known site, and any aa60 within the function
site = 0x611f7f47
P(f'count-cmp site {site:#x} bytes {rd(site, 4).hex()}')

# ---- follow +4 and +14 of every record: classify first halfwords ----
def classify(ptr, n=16):
    try:
        b = rd(ptr, n)
    except Exception as e:
        return f'UNREAD {e}'
    return hexb(b)

P('title-pointer (+4) and +14 targets for key 0 and key 0x2d, plus a kind histogram of +4 targets:')
kinds = Counter()
bad = 0
samples = []
for r in recs:
    try:
        b = rd(r['p4'], 8)
        kind = u16(b, 0)
        kinds[kind] += 1
        if r['key'] in (0, 0x2d) or kind == 4 and u16(b, 2) == 0x0cac:
            samples.append((r, b))
    except Exception:
        bad += 1
        kinds['bad'] += 1
P(f'+4 target kind histogram (u16 at +0) {dict(kinds)} unreadable {bad}')
for r, b in samples:
    P(f"  key {r['key']:#x} face {r['addr']:#x} +4 {r['p4']:#x} bytes {hexb(b)} kind {u16(b,0):#x} id {u16(b,2):#x}")

# key 0 title record in full (32 bytes) and the list/help records
r0 = recs[0]
P('key-0 targets, 32 bytes each:')
for name, ptr in (('+4', r0['p4']), ('+c-list', r0['list']), ('+10-help', r0['help']), ('+14', r0['p14']), ('+18', r0['p18']), ('+1c', r0['p1c']), ('+20', r0['p20'])):
    P(f'  {name} {ptr:#x} {classify(ptr, 32)}')

# if +4 looks like a pointer to a small record, also dump 12-byte records at that address and the next few
p = r0['p4']
P(f'words around key-0 +4 target {p:#x}:')
for k in range(0, 48, 2):
    P(f'  +{k:#x} u16 {u16(rd(p, 48), k):#x}')

# list records at +c: stride 12, count = +8
P(f"key-0 face list {r0['list']:#x} count {r0['h8']}:")
lb = rd(r0['list'], r0['h8'] * 12)
for i in range(r0['h8']):
    e = lb[i * 12:(i + 1) * 12]
    P(f'  [{i}] {hexb(e)} value {u32(e,0):#x} kind {u16(e,4):#x} id {u16(e,6):#x} extra {u32(e,8):#x}')
P(f"key-0 help list {r0['help']:#x}:")
hb = rd(r0['help'], r0['h8'] * 12)
for i in range(r0['h8']):
    e = hb[i * 12:(i + 1) * 12]
    P(f'  [{i}] {hexb(e)} value {u32(e,0):#x} kind {u16(e,4):#x} id {u16(e,6):#x} extra {u32(e,8):#x}')

# where does u16 0x0cac sit, with the preceding halfword
needle = bytes.fromhex('ac0c')
idx = 0
cac = []
while True:
    j = img.find(needle, idx)
    if j < 0:
        break
    cac.append(BASE + j)
    idx = j + 1
P(f'u16 0x0cac occurrences in main image: {len(cac)}')
# show those whose previous u16 is 1,2,3,4, or 0xc (a kind), or that fall inside the key-0 +4 record
interesting = []
for a in cac:
    prev = u16(rd(a - 2, 2), 0) if a - 2 >= BASE else None
    if prev in (1, 2, 3, 4, 0xc, 0) or (r0['p4'] <= a < r0['p4'] + 32):
        interesting.append((a, prev))
P(f'  with preceding halfword in {{0,1,2,3,4,0xc}} or inside key-0 +4: {len(interesting)}')
for a, prev in interesting[:80]:
    P(f'  {a:#x} prev {prev:#x} window {rd(a - 4, 12).hex()}')

# ---- directory and bindings ----
P(f'directory {DIR:#x} {DIR_N} x {DIR_STRIDE}:')
db = rd(DIR, DIR_N * DIR_STRIDE)
arrays = []
for i in range(DIR_N):
    e = db[i * DIR_STRIDE:(i + 1) * DIR_STRIDE]
    # try both layouts; print raw and a plausible parse: u32 key, u32 ptr, u32 count? or u16 key at 0
    P(f'  [{i}] {hexb(e)} w0 {u32(e,0):#x} w1 {u32(e,4):#x} w2 {u32(e,8):#x}')
    arrays.append((u32(e, 0), u32(e, 4), u32(e, 8)))

# Face key is the word at binding+0x10. Scan every directory array whose third word is a plausible count
# and whose second word looks like a pointer into the image.
def scan_bindings(ptr, count, label):
    if not (0x60000000 <= ptr < 0x62000000) or not (0 < count <= 2000):
        P(f'  skip {label} ptr {ptr:#x} count {count}')
        return []
    try:
        blob = rd(ptr, count * 24)
    except Exception as e:
        P(f'  unreadable {label} {e}')
        return []
    out = []
    for i in range(count):
        rec = blob[i * 24:(i + 1) * 24]
        editor = u32(rec, 0)
        ui = u32(rec, 8)
        cls = u32(rec, 12)
        face = u32(rec, 16)
        out.append((editor, ui, cls, face, ptr + i * 24))
    return out

P('binding face-key scan:')
all_bind = []
for i, (w0, w1, w2) in enumerate(arrays):
    # key in w0, pointer in w1, count in w2 is the T32 shape for key 8 (w0 may be the key)
    rows = scan_bindings(w1, w2, f'dir{i}')
    if not rows:
        continue
    faces = Counter(r[3] & 0xffff for r in rows)
    P(f'  dir {i} ptr {w1:#x} count {w2} records {len(rows)} distinct-face-keys {len(faces)}')
    all_bind.extend(rows)
    for k in (0, 48, 49, 97):
        n = faces.get(k, 0)
        P(f'    face-key {k} count {n}')

# key 0 users
P('bindings whose +0x10 low halfword is 0, 48, 49, or 97:')
for editor, ui, cls, face, addr in all_bind:
    fk = face & 0xffff
    if fk in (0, 48, 49, 97):
        P(f'  {addr:#x} editor {editor:#x} ui {ui:#x} class {cls:#x} face-word {face:#x}')

# ---- English string for 0x0cac and a few labels ----
entries = []
for i in range(INDEX_AREA // 16):
    address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * i)
    if not address or z1 or z2:
        break
    entries.append((address, size))
origin = entries[0][0] - INDEX_AREA

def raw_record(entry):
    address, size = entries[entry]
    o = address - origin
    return block[o:o + size]

def text_at(data, ptr, limit=240):
    o = ptr - LINK
    if not (0 <= o < len(data) - 1):
        return None
    end = o
    while end + 1 < len(data) and not (data[end] == 0 and data[end + 1] == 0):
        end += 2
        if end - o > limit:
            break
    return data[o:end].decode('utf-16le', 'replace')

data = raw_record(5)
first, endp = u32(data, 0), u32(data, 4)
count = (endp - first) // 4
poff = first - LINK
P(f'english entry 5 size {len(data):#x} ptrs {first:#x}..{endp:#x} count {count}')

def english(sid):
    if sid >= count:
        return None
    ptr = u32(data, poff + 4 * sid)
    return text_at(data, ptr), ptr

for sid in (0x0cac, 0x00c6, 0x05b4, 0x122b, 0x063d, 0x0cb0, 0x0dd2, 0x01a8):
    t, ptr = english(sid)
    shown = t.replace('\r', '\\r').replace('\n', '\\n') if t is not None else None
    P(f'  string {sid:#x} ptr {ptr:#x} {shown!r}')

# rows: search image for u32 UI ids of the key-0 bindings, show +6 label if the following bytes look like a row
uis = sorted({ui & 0xffff for editor, ui, cls, face, addr in all_bind if (face & 0xffff) == 0})
P(f'key-0 UI ids {len(uis)}: ' + ' '.join(f'{u:#x}' for u in uis))
for ui in uis:
    pat = struct.pack('<I', ui)
    idx = 0
    found = 0
    while found < 6:
        j = img.find(pat, idx)
        if j < 0:
            break
        addr = BASE + j
        # a row label is the u16 at +6; kind at +4
        if j + 36 <= len(img):
            kind = u16(img, j + 4)
            label = u16(img, j + 6)
            if kind in (4, 12, 1, 2) and label < 0x1300:
                t = english(label)[0]
                shown = t.replace('\r', '\\r').replace('\n', '\\n')[:80] if t else None
                P(f'  row-like {addr:#x} ui {ui:#x} kind {kind} label {label:#x} {shown!r}')
                found += 1
        idx = j + 1
    if found == 0:
        P(f'  ui {ui:#x} no row-like hit')

# section note: is the face table inside the head copy described by T4 (0x60357000..0x60387094)?
P(f'face table inside head-copy window 0x60357000..0x60387094: {0x60357000 <= FACE < 0x60387094}')
P(f'table end {FACE + COUNT * STRIDE:#x}')

# section-10 gap spot check (T36): 0x61aa4800 for 64 bytes
gap = rd(0x61AA4800, 64)
P(f'section-10 gap 0x61aa4800 first-64 non-ff {sum(1 for b in gap if b != 0xff)} bytes {hexb(gap[:16])}')

(OUT / 'static-face.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('WROTE', OUT / 'static-face.txt', 'lines', len(lines))
