# T31 static scan of the pinned image, the T8 overlay, and resource strings.
# Read-only. Writes only under work/out.
import csv
import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path('.').resolve()
OUT = ROOT / 'work' / 'out'
OUT.mkdir(parents=True, exist_ok=True)

IMG = (ROOT / 'inputs' / '00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
END = BASE + len(IMG)

def off(addr):
    o = addr - BASE
    if o < 0 or o >= len(IMG):
        raise ValueError(hex(addr))
    return o

def u8(addr):
    return IMG[off(addr)]

def u16(addr):
    o = off(addr)
    return IMG[o] | (IMG[o + 1] << 8)

def u32(addr):
    o = off(addr)
    return int.from_bytes(IMG[o:o + 4], 'little')

def blob(addr, n):
    o = off(addr)
    return IMG[o:o + n]

def hexb(addr, n):
    return blob(addr, n).hex()

lines = []
def P(s=''):
    lines.append(s)

P(f'image bytes {len(IMG)} span {BASE:#x}..{END:#x}')

# --- overlay ranges ---
csv_path = ROOT / 'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv'
ov = []
with csv_path.open(newline='', encoding='utf-8') as f:
    for row in csv.DictReader(f):
        ov.append({
            'off': int(row['component_offset'], 16),
            'addr': int(row['runtime_address'], 16),
            'old': int(row['stock_byte'], 16),
            'neu': int(row['proposed_byte'], 16),
            'source': row['source'],
            'purpose': row['purpose'],
            'section': row['section'],
        })
P(f'overlay rows {len(ov)}')
# check stock bytes
bad = 0
for r in ov:
    if IMG[r['off']] != r['old']:
        bad += 1
        if bad < 8:
            P(f'  STOCK MISMATCH {r["addr"]:#x} image {IMG[r["off"]]:02x} csv {r["old"]:02x}')
P(f'stock mismatches {bad}')

ranges = []
for r in ov:
    if ranges and r['addr'] == ranges[-1]['end'] and r['purpose'] == ranges[-1]['purpose'] and r['source'] == ranges[-1]['source']:
        ranges[-1]['end'] = r['addr'] + 1
        ranges[-1]['neu'].append(r['neu'])
    else:
        ranges.append({
            'addr': r['addr'], 'end': r['addr'] + 1, 'purpose': r['purpose'],
            'source': r['source'], 'section': r['section'], 'neu': [r['neu']],
        })
P(f'overlay ranges {len(ranges)}')
for g in ranges:
    n = g['end'] - g['addr']
    P(f"  {g['addr']:#x}..{g['end']:#x} {n:4d}  src={g['source']}  {g['purpose']}")

by_addr = {r['addr']: r['neu'] for r in ov}

def ovb(addr, n):
    return bytes(by_addr[addr + i] for i in range(n))

def ov16(addr):
    b = ovb(addr, 2)
    return b[0] | (b[1] << 8)

def ov32(addr):
    b = ovb(addr, 4)
    return int.from_bytes(b, 'little')

# Tail window
P('')
P('== tail 0x6031e900..0x6031eb20 stock and overlay ==')
for addr in range(0x6031e900, 0x6031eb20, 16):
    raw = hexb(addr, 16)
    prop = []
    for i in range(16):
        prop.append(f'{by_addr[addr+i]:02x}' if (addr + i) in by_addr else '--')
    P(f'  {addr:#x} stock {raw}  ov {" ".join(prop)}')

# Decode the relocated page array if the bytes are in the overlay
P('')
P('== relocated structures from overlay bytes ==')
# source list region
if 0x6031e928 in by_addr:
    P('source bytes 0x6031e928..0x6031e930 ' + ovb(0x6031e928, 8).hex())
# three rows if present
row0 = 0x6031e930
if row0 in by_addr:
    for i in range(4):
        a = row0 + i * 36
        if a not in by_addr:
            P(f'  row[{i}] {a:#x} not in overlay')
            break
        b = ovb(a, 36)
        uid = int.from_bytes(b[0:4], 'little')
        kind = int.from_bytes(b[4:6], 'little')
        label = int.from_bytes(b[6:8], 'little')
        opt = int.from_bytes(b[12:16], 'little')
        cnt = int.from_bytes(b[16:20], 'little')
        alt = int.from_bytes(b[28:32], 'little')
        altn = int.from_bytes(b[32:36], 'little')
        P(f'  row[{i}] {a:#x} id {uid:#x} kind {kind} label {label:#x} opt {opt:#x} count {cnt} alt {alt:#x} altn {altn} raw {b.hex()}')

if 0x6031e9a0 in by_addr:
    d = ovb(0x6031e9a0, 20)
    P(f'descriptor 0x6031e9a0 {d.hex()} id {int.from_bytes(d[0:2],"little"):#x} flags {int.from_bytes(d[2:4],"little"):#x} table {int.from_bytes(d[4:8],"little"):#x} second {int.from_bytes(d[8:12],"little"):#x} nbytes {int.from_bytes(d[12:14],"little")} stride {int.from_bytes(d[14:16],"little")} tail {int.from_bytes(d[16:20],"little"):#x} type {d[0x11]}')
    tp = int.from_bytes(d[4:8], 'little')
    nb = int.from_bytes(d[12:14], 'little')
    P(f'  value bytes {hexb(tp, nb)}')

if 0x6031ea00 in by_addr:
    for i in range(3):
        a = 0x6031ea00 + i * 24
        b = ovb(a, 24)
        P(f'  action[{i}] {a:#x} {b.hex()} +0 {int.from_bytes(b[0:4],"little"):#x} ui {int.from_bytes(b[4:6],"little"):#x} ed {int.from_bytes(b[16:20],"little"):#x}')

if 0x6031ea48 in by_addr:
    b = ovb(0x6031ea48, 36)
    P(f'face 0x6031ea48 {b.hex()} key {int.from_bytes(b[0:2],"little"):#x} count {int.from_bytes(b[8:10],"little")} list {int.from_bytes(b[12:16],"little"):#x} help {int.from_bytes(b[16:20],"little"):#x}')

if 0x6031ea6c in by_addr:
    hb = ovb(0x6031ea6c, 120)
    P(f'help 0x6031ea6c {len(hb)} bytes')
    for i in range(10):
        r = hb[i*12:(i+1)*12]
        P(f'  help[{i}] val {int.from_bytes(r[0:4],"little")} kind {int.from_bytes(r[4:6],"little")} id {int.from_bytes(r[6:8],"little"):#x} extra {int.from_bytes(r[8:12],"little"):#x}')

# FF after the overlay's last byte near the tail, and at the binding copy
last_tail = max(r['addr'] for r in ov if 0x6031e000 <= r['addr'] < 0x60330000)
P(f'highest overlay address in 0x6031e000..0x60330000 {last_tail:#x}')
def ff_run(addr, limit):
    n = 0
    while n < limit and addr + n < END and u8(addr + n) == 0xFF and (addr + n) not in by_addr:
        n += 1
    return n
P(f'FF not in overlay starting {last_tail+1:#x}: {ff_run(last_tail+1, 4096)} bytes')
P(f'FF at 0x60320000 (binding copy home): {ff_run(0x60320000, 12000)} bytes; overlay hits in 10032 bytes: {sum(1 for a in range(0x60320000, 0x60320000+10032) if a in by_addr)}')

# gap between row array end and descriptor
P(f'bytes 0x6031e99c..0x6031e9a0 stock {hexb(0x6031e99c, 4)} in overlay {[hex(a) for a in range(0x6031e99c, 0x6031e9a0) if a in by_addr]}')

# --- page table ---
P('')
P('== sub-pages 0x6158ee8c x66 stride 20 ==')
PAGE = 0x6158ee8c
pages = []
for i in range(0x42):
    a = PAGE + i * 20
    pid = u32(a)
    rows = u32(a + 4)
    count = u32(a + 8)
    state = u32(a + 12)
    viewer = u32(a + 16)
    pages.append((i, pid, rows, count, state, viewer, a))
counts = Counter(c for _, _, _, c, _, _, _ in pages)
P('row-count histogram ' + ', '.join(f'{k}:{v}' for k, v in sorted(counts.items())))
P(f'max row count {max(c for *_, c, _, _, _ in pages)}')
for i, pid, rows, count, state, viewer, a in pages:
    if pid == 27 or count >= 8 or pid in (25, 26, 28, 29):
        P(f'  page i={i} id={pid} entry {a:#x} rows {rows:#x} count {count} state {state:#x} viewer {viewer:#x}')

# page 27 stock rows
p27 = next(p for p in pages if p[1] == 27)
P(f'page27 entry raw {hexb(p27[6], 20)}')
for i in range(p27[3]):
    a = p27[2] + i * 36
    b = blob(a, 36)
    P(f'  stock row[{i}] {a:#x} id {int.from_bytes(b[0:4],"little"):#x} kind {int.from_bytes(b[4:6],"little")} label {int.from_bytes(b[6:8],"little"):#x} viewer {int.from_bytes(b[8:12],"little"):#x} opt {int.from_bytes(b[12:16],"little"):#x} n {int.from_bytes(b[16:20],"little")} alt {int.from_bytes(b[28:32],"little"):#x} altn {int.from_bytes(b[32:36],"little")} raw {b.hex()}')

# how the page-27 entry sits relative to PAGE27 constant 0x6158f0f8
P(f'word at 0x6158f0f8 {u32(0x6158f0f8):#x} +4 {u32(0x6158f0fc):#x} +8 {u32(0x6158f100):#x} raw {hexb(0x6158f0f8, 20)}')

# --- descriptors ---
DESC = 0x6061912c
NDESC = 0x6b0
P('')
P(f'== descriptors {DESC:#x} x {NDESC} stride 20 ==')
ids = []
bucket = Counter()
two = []
for i in range(NDESC):
    a = DESC + i * 20
    uid = u16(a)
    flags = u16(a + 2)
    table = u32(a + 4)
    second = u32(a + 8)
    nbytes = u16(a + 12)
    stride = u16(a + 14)
    typ = u8(a + 0x11)
    ids.append(uid)
    bucket[uid & 0x7f] += 1
    if stride == 1 and typ == 1 and nbytes in (1, 2) and second == 0:
        vals = hexb(table, nbytes) if BASE <= table < END - nbytes else 'OOR'
        two.append((uid, a, nbytes, flags, table, vals, i))
P(f'unique descriptor ids {len(set(ids))} duplicate ids {len(ids)-len(set(ids))}')
P(f'id 0x3D6F in descriptors {0x3D6F in ids} 0x3D70 in descriptors {0x3D70 in ids}')
P(f'bucket 0x6f count {bucket[0x6f]} bucket 0x70 count {bucket[0x70]} max bucket {max(bucket.values())} empty buckets {sum(1 for i in range(128) if bucket[i]==0)}')
P(f'type1 stride1 count 1 or 2, second pointer 0: {len(two)}')

# --- binding ---
BIND = 0x615c540c
BCOUNT = 416
P('')
P(f'== binding {BIND:#x} x {BCOUNT} stride 24 ==')
editors = {}
ui_of = defaultdict(list)
# dump one known record
P(f'record bytes at 0x615c5e14 {hexb(0x615c5e14, 24)}')
for i in range(BCOUNT):
    a = BIND + i * 24
    ed = u32(a)
    ui = u32(a + 8)
    key = u16(a + 0x10)
    editors[ed] = (a, ui, key, i)
    ui_of[ui].append((ed, key, a))
P(f'unique editor ids {len(editors)}')
present = []
absent = []
for ed in range(0x1e0, 0x220):
    if ed in editors:
        a, ui, key, i = editors[ed]
        present.append(ed)
        P(f'  editor {ed:#x} rec {a:#x} ui {ui:#x} facekey {key:#x} index {i} raw {hexb(a, 24)}')
    else:
        absent.append(ed)
P('  absent ' + ' '.join(f'{ed:#x}' for ed in absent))
P(f'  0x1e6 present {0x1e6 in editors} 0x20a present {0x20a in editors}')
P(f'binding ui 0x3D6F {ui_of.get(0x3D6F)} 0x3D70 {ui_of.get(0x3D70)}')

# directory
P(f'directory 0x615cc934 raw {hexb(0x615cc934, 12*4)}')

# --- face table ---
FACE = 0x6037bedc
NFACE = 96
faces = {}
for i in range(NFACE):
    a = FACE + i * 0x24
    key = u16(a)
    count = u16(a + 8)
    lst = u32(a + 0x0c)
    help_p = u32(a + 0x10)
    faces[key] = (a, count, lst, help_p, i)
P('')
P(f'face keys {len(faces)} unique {len(set(faces))} (duplicate means last wins)')
P(f'record 76 0x6037c98c raw {hexb(0x6037c98c, 36)}')

def opt_records(ptr, n):
    out = []
    if not (BASE <= ptr < END - 12 * n):
        return None
    for i in range(n):
        a = ptr + i * 12
        out.append((u32(a), u16(a + 4), u16(a + 6), u32(a + 8)))
    return out

# --- strings ---
blob101 = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
P('')
P(f'0101 bytes {len(blob101)}')
KNOWN = 0x24783E
P(f'known 0x1279 bytes {blob101[KNOWN:KNOWN+40].hex()}')

def walk_strings(start, first_id, count):
    m = {}
    i = start
    sid = first_id
    for _ in range(count):
        if i + 1 >= len(blob101):
            break
        j = i
        while j + 1 < len(blob101) and blob101[j:j+2] != b'\x00\x00':
            j += 2
            if j - i > 2000:
                break
        try:
            text = blob101[i:j].decode('utf-16le', 'replace')
        except Exception:
            text = ''
        m[sid] = (i, text)
        sid += 1
        i = j + 2
    return m

# walk back from the known string to a double-NUL run start, then forward a long way
def prev_start(end):
    nul = end - 2
    if blob101[nul:nul+2] != b'\x00\x00':
        return None
    a = nul
    while a >= 2 and blob101[a-2:a] != b'\x00\x00' and nul - a < 2000:
        a -= 2
    if blob101[a:a+2] == b'\x00\x00':
        a += 2
    return a

off_s = KNOWN
sid = 0x1279
guard = 0
while guard < 20000:
    p = prev_start(off_s)
    if p is None:
        break
    off_s = p
    sid -= 1
    guard += 1
P(f'string walk back reached id {sid:#x} off {off_s:#x} steps {guard}')
smap = walk_strings(off_s, sid, 20000 - (sid - 0) if False else 24000)
P(f'string map size {len(smap)} id {min(smap):#x}..{max(smap):#x}')

def text_of(sid):
    rec = smap.get(sid)
    if not rec:
        return None
    return rec[1].replace('\r', '\\r').replace('\n', '\\n')

# exact Off / On
exact = {'Off': [], 'On': [], 'OFF': [], 'ON': []}
for sid, (o, t) in smap.items():
    if t in exact:
        exact[t].append((sid, o))
for k, v in exact.items():
    P(f'exact {k!r} count {len(v)} first {v[:8]}')

# also raw search of complete strings Off/On outside the walked map
def find_exact(word, limit=12):
    pat = word.encode('utf-16le')
    found = []
    start = 0
    while len(found) < limit:
        i = blob101.find(pat, start)
        if i < 0:
            break
        if i >= 2 and blob101[i-2:i] == b'\x00\x00' and i + len(pat) + 1 < len(blob101) and blob101[i+len(pat):i+len(pat)+2] == b'\x00\x00':
            found.append(i)
        start = i + 2
    return found
P(f'raw exact Off offsets {find_exact("Off")}')
P(f'raw exact On offsets {find_exact("On")}')

# interesting substrings
for needle in ('Position Link', 'AF Target Mode', 'Orientation Linked', 'Choose the AF target'):
    pat = needle.encode('utf-16le')
    i = blob101.find(pat)
    hit_id = None
    if i >= 0:
        for sid, (o, t) in smap.items():
            if o <= i < o + len(t.encode('utf-16le')) + 4:
                hit_id = (sid, text_of(sid))
                break
    P(f'needle {needle!r} off {i:#x} id {hit_id}' if i >= 0 else f'needle {needle!r} absent')

# --- two-choice donors ---
P('')
P('== type1 stride1 short descriptors joined to binding and faces ==')
shown = 0
donors = []
for uid, a, nbytes, flags, table, vals, i in two:
    binds = ui_of.get(uid, [])
    face_s = []
    for ed, key, ba in binds:
        fr = faces.get(key)
        if not fr:
            face_s.append((ed, key, None))
            continue
        fa, count, lst, help_p, fi = fr
        opts = opt_records(lst, count) if count <= 16 else None
        helps = opt_records(help_p, count) if count <= 16 else None
        face_s.append((ed, key, fa, count, lst, opts, helps))
    # keep count==2 or the priority pair
    interesting = nbytes == 2 or any(fs[3] == 2 for fs in face_s if fs[2] is not None and len(fs) > 3)
    if not interesting:
        continue
    # resolve texts
    texts = []
    for fs in face_s:
        if len(fs) < 7 or fs[6] is None and fs[5] is None:
            continue
        opts = fs[5] or []
        rendered = []
        for val, kind, sid, extra in opts:
            rendered.append({'value': val, 'kind': kind, 'id': sid, 'text': text_of(sid) if kind == 4 else None})
        hrendered = []
        for val, kind, sid, extra in (fs[6] or []):
            hrendered.append({'value': val, 'kind': kind, 'id': sid, 'text': text_of(sid) if kind == 4 else None})
        texts.append({'editor': fs[0], 'key': fs[1], 'face': fs[2], 'count': fs[3], 'faces': rendered, 'help': hrendered})
    # filter to Off/On or exactly two string faces
    offon = False
    for t in texts:
        words = [f.get('text') for f in t['faces']]
        if words and set(w for w in words if w) <= {'Off', 'On', 'OFF', 'ON'} and len(t['faces']) == 2:
            offon = True
    if nbytes == 2 and (offon or shown < 40):
        P(f'  ui {uid:#x} desc {a:#x} nbytes {nbytes} vals {vals} flags {flags:#x}')
        for t in texts:
            P(f'    editor {t["editor"]:#x} facekey {t["key"]:#x} facerec {t["face"]:#x} count {t["count"]}')
            for f in t['faces']:
                P(f'      face val {f["value"]} kind {f["kind"]} id {f["id"]:#x} text {f["text"]!r}')
            for f in t['help']:
                P(f'      help val {f["value"]} kind {f["kind"]} id {f["id"]:#x} text {f["text"]!r}')
        if offon:
            donors.append(uid)
        shown += 1
P(f'off/on donors { [hex(x) for x in donors] }')

# row table entries whose ui is a short descriptor
P('')
P('== multi-row table rows whose id has a 2-value type1 descriptor ==')
ROWT = 0x6158cee8
NROW = 225
two_ids = {uid for uid, *_ in two if nbytes_ok(uid) } if False else {t[0] for t in two if t[2] == 2}
# fix: two tuples are (uid, a, nbytes, ...)
two_ids = {t[0] for t in two if t[2] == 2}
hits = 0
for i in range(NROW):
    a = ROWT + i * 36
    uid = u32(a)
    if uid not in two_ids:
        continue
    kind = u16(a + 4)
    label = u16(a + 6)
    opt = u32(a + 12)
    n = u32(a + 16)
    alt = u32(a + 28)
    altn = u32(a + 32)
    P(f'  row {a:#x} ui {uid:#x} kind {kind} label {label:#x} {text_of(label)!r} opt {opt:#x} n {n} alt {alt:#x} altn {altn}')
    if n and n <= 8 and BASE <= opt < END:
        for val, kind2, sid, extra in opt_records(opt, n):
            P(f'    opt val {val} kind {kind2} id {sid:#x} text {text_of(sid)!r}')
    hits += 1
    if hits > 60:
        P('  ... truncated')
        break

# --- UI id presence ---
P('')
P('== UI id scans ==')
# halfword hits of 3D6F and 3D70 on even offsets, classified
def classify(addr):
    if DESC <= addr < DESC + NDESC * 20 and (addr - DESC) % 20 == 0:
        return 'descriptor-id'
    if BIND <= addr < BIND + BCOUNT * 24 and (addr - BIND) % 24 in (0, 8):
        return 'binding'
    if ROWT <= addr < ROWT + NROW * 36 and (addr - ROWT) % 36 == 0:
        return 'row-id'
    if 0x6150c000 <= addr < 0x61510000:
        return 'near-action-tables'
    return 'other'

for target, name in ((0x3D6F, '3D6F'), (0x3D70, '3D70'), (0x3D71, '3D71')):
    pat = target.to_bytes(2, 'little')
    hits = []
    start = 0
    while True:
        i = IMG.find(pat, start)
        if i < 0:
            break
        if i % 2 == 0:
            hits.append(BASE + i)
        start = i + 1
    classes = Counter(classify(a) for a in hits)
    P(f'{name} even halfword hits {len(hits)} classes {dict(classes)}')
    shown = [a for a in hits if classify(a) != 'other']
    for a in (shown if shown else hits[:12]):
        P(f'  {a:#x} {classify(a)} context {hexb(a, 8)}')
    if not shown and len(hits) > 12:
        P(f'  ... {len(hits)-12} more, all classed other')

# overlay contains the halfword?
for target, name in ((0x3D6F, '3D6F'), (0x3D70, '3D70')):
    pat = target.to_bytes(2, 'little')
    places = []
    addrs = sorted(by_addr)
    # consecutive
    raw = bytearray()
    # search in each range's proposed bytes
    for g in ranges:
        b = bytes(g['neu'])
        idx = 0
        while True:
            j = b.find(pat, idx)
            if j < 0 or j + 1 >= len(b):
                break
            places.append(g['addr'] + j)
            idx = j + 1
    P(f'overlay proposed {name} at {[hex(p) for p in places]}')

# maps: index getter ranges. Confirm 0x3D70 is above 0x3c5f
P(f'0x3D6F={0x3D6F} 0x3D70={0x3D70} map ceiling 0x3c5f={0x3c5f} above={0x3D70 > 0x3c5f}')

# backup lists and my-menu list
def u16s(addr, n):
    return [u16(addr + 2 * i) for i in range(n)]

lists = {
    'still': (0x605ff36c, 0x5e3),
    'movie': (0x605fff32, 0x477),
    'mask100': (0x619fe410, 0x702),
    'mymenu': (0x61520552, 244),
}
for name, (addr, n) in lists.items():
    try:
        vals = u16s(addr, n)
    except ValueError as e:
        P(f'{name} unreadable {e}')
        continue
    P(f'{name} {addr:#x} n {n} has 3D6F {0x3D6F in vals} 3D70 {0x3D70 in vals} min {min(vals):#x} max {max(vals):#x} first4 {[hex(v) for v in vals[:4]]}')

# 0106 names
res = (ROOT / 'inputs/02_0106_458c0020.decoded.bin').read_bytes()
P('')
P(f'0106 bytes {len(res)}')
needle = b'MODE_AF_HOME_AREA_TYPE'
i = res.find(needle)
P(f'MODE_AF_HOME_AREA_TYPE at {i:#x}' if i >= 0 else 'name absent')
if i >= 0:
    P(res[i:i+80].split(b'\x00')[0].decode('ascii', 'replace'))
    # guess stride: look at next ASCII run boundaries by scanning back for a table
    # print nearby
    P(res[max(0,i-16):i+120].hex())

P('')
P('== placement slack ==')
P(f'0x60320000 + 417*24 = {0x60320000 + 417 * 24:#x}')
P(f'0x60320000 + 418*24 = {0x60320000 + 418 * 24:#x}')
P(f'FF run at 0x60322730: {ff_run(0x60322730, 4096)}')
P(f'FF run at 0x6031eae4: {ff_run(0x6031eae4, 256)}')
P(f'FF run at 0x6031e99c: {ff_run(0x6031e99c, 64)}')
P(f'stock 0x60322730..0x60322878 is FF: {blob(0x60322730, 328) == bytes([0xff])*328}')

# action stock table
P('')
P(f'stock action 0x6150c514 {hexb(0x6150c514, 48)}')
P(f'stock table ptr 0x6150f5f0 {u32(0x6150f5f0):#x} count {u32(0x6150f5f4)}')
P(f'source record 0x61529ce8 {hexb(0x61529ce8, 16)} ptr {u32(0x61529cec):#x} count {u32(0x61529cf0)}')

# provider id list if the pointer is in range
src = u32(0x61529cec)
P(f'stock source list at {src:#x}')
if BASE <= src < END - 16:
    P(f'  bytes {hexb(src, 16)}')

text = '\n'.join(lines) + '\n'
(OUT / 'static-scan.txt').write_text(text, encoding='utf-8')
print(f'wrote {OUT / "static-scan.txt"} lines {len(lines)}')
