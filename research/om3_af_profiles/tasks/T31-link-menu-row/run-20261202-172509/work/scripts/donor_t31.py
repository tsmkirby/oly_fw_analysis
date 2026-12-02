# Donor face record, help strings, and the release-priority option list.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
# reuse the decoder by exec of the constants inline
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
LINK = 0xA5125600
INDEX_AREA = 0x7E0

def u32b(b, o):
    return int.from_bytes(b[o:o+4], 'little')
def u16b(b, o):
    return int.from_bytes(b[o:o+2], 'little')
def u32(a):
    o = a - BASE
    return int.from_bytes(img[o:o+4], 'little')
def u16(a):
    o = a - BASE
    return img[o] | (img[o+1] << 8)

entries = []
for i in range(INDEX_AREA // 16):
    address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * i)
    if not address or z1 or z2:
        break
    entries.append((address, size))
origin = entries[0][0] - INDEX_AREA
data = block[entries[4][0] - origin:entries[4][0] - origin + entries[4][1]]  # record 5 is enu (0-based entries[4] is record index 5? )
# record numbers in the map are 1-based index into entries. enu is record 5, entries[5] if 0-based entry id equals the record number.
# raw_record(entry) uses entries[entry], and languages used record 5. Check both.
print('entry5 addr', hex(entries[5][0]), 'size', entries[5][1])

def text_from(entry, sid):
    address, size = entries[entry]
    data = block[address - origin:address - origin + size]
    first, end = u32b(data, 0), u32b(data, 4)
    poff = first - LINK
    ptr = u32b(data, poff + 4 * sid)
    o = ptr - LINK
    e = o
    while data[e] or data[e+1]:
        e += 2
    return data[o:e].decode('utf-16le').replace('\r', '\\r').replace('\n', '\\n')

for sid in (0x5b4, 0xc6, 0x63d, 0xcb0, 0x6a1, 0x6b1, 0x122b, 0xb90, 0x1a8, 0xdd2):
    print(hex(sid), text_from(5, sid))

print('face0', img[(0x6037bedc-BASE):(0x6037bedc-BASE+36)].hex())
lst = u32(0x6037bedc + 0x0c)
hp = u32(0x6037bedc + 0x10)
print('list', hex(lst), 'help', hex(hp), 'count', u16(0x6037bedc+8))
for i in range(2):
    a = lst + i*12
    print(' face', i, 'val', u32(a), 'kind', u16(a+4), 'id', hex(u16(a+6)))
for i in range(2):
    a = hp + i*12
    print(' help', i, 'val', u32(a), 'kind', u16(a+4), 'id', hex(u16(a+6)), text_from(5, u16(a+6)))

opt = 0x6158b0c8
print('opt list', opt)
for i in range(4):
    a = opt + i*12
    print(' ', i, 'val', u32(a), 'kind', u16(a+4), 'id', hex(u16(a+6)), text_from(5, u16(a+6))[:80])

# descriptor 0x50
a = 0x6061abd0
print('desc50', img[(a-BASE):(a-BASE+20)].hex(), 'table', hex(u32(a+4)))
print('values', img[(u32(a+4)-BASE):(u32(a+4)-BASE+2)].hex())

# page 26 rows labels
for addr in (0x6158dbfc, 0x6158dc20):
    print(hex(addr), 'ui', hex(u32(addr)), 'kind', u16(addr+4), 'label', hex(u16(addr+6)), text_from(5, u16(addr+6))[:60], 'opt', hex(u32(addr+12)), 'n', u32(addr+16))

BIND = 0x615c540c
print('bindings for ui 0x4f/0x50 and editors 0x7c/0x23e/0x20a/0x1e6')
eds = set()
for i in range(416):
    o = BIND + i * 24 - BASE
    ed = int.from_bytes(img[o:o+4], 'little')
    eds.add(ed)
    ui = int.from_bytes(img[o+8:o+12], 'little')
    if ui in (0x4f, 0x50) or ed in (0x7c, 0x23e, 0x20a, 0x1e6):
        face = int.from_bytes(img[o+16:o+18], 'little')
        print(f'  rec {BIND+i*24:#x} i {i} ed {ed:#x} ui {ui:#x} face {face:#x}')
print('0x20a present', 0x20a in eds, '0x1e6 present', 0x1e6 in eds)

def recs(ptr, n):
    out = []
    for i in range(n):
        a = ptr + i * 12
        out.append((u32(a), u16(a + 4), u16(a + 6), u32(a + 8)))
    return out

def safe_text(sid, kind):
    if kind != 4:
        return ''
    try:
        return text_from(5, sid)[:80]
    except Exception as e:
        return 'ERR ' + str(e)

print('priority list 0x6158ba04')
for val, kind, sid, extra in recs(0x6158ba04, 2):
    print(' ', val, kind, hex(sid), safe_text(sid, kind), hex(extra))
print('zone list 0x6158ba1c')
for val, kind, sid, extra in recs(0x6158ba1c, 10):
    print(' ', val, kind, hex(sid), safe_text(sid, kind))

print('donor row full', img[(0x6158dc20 - BASE):(0x6158dc20 - BASE + 36)].hex())
print('ui238', img[(0x606200e4 - BASE):(0x606200e4 - BASE + 20)].hex())

ROWT = 0x6158cee8
print('rows whose two option string ids are Off/On')
for i in range(225):
    a = ROWT + i * 36
    n = u32(a + 16)
    opt = u32(a + 12)
    if n != 2:
        continue
    if not (0x60021020 <= opt < 0x60021020 + len(img) - 24):
        continue
    ids = [u16(opt + 6), u16(opt + 12 + 6)]
    kinds = [u16(opt + 4), u16(opt + 12 + 4)]
    if kinds == [4, 4] and set(ids) == {0x5b4, 0xc6}:
        print(hex(a), 'ui', hex(u32(a)), 'kind', u16(a + 4), 'label', hex(u16(a + 6)), text_from(5, u16(a + 6))[:40])

keys = []
for i in range(96):
    keys.append(u16(0x6037bedc + i * 0x24))
print('face key set', sorted(set(keys)) == list(range(96)), 'n', len(set(keys)))
