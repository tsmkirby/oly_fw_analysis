# English UI strings from the 0101 string table. No emulator.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
INDEX_AREA = 0x800 - 0x20
LINK = 0xA5125600  # E147 port of 0xA502B680
FONT_RECORD_SIZE = 74

def u32(b, o):
    return int.from_bytes(b[o:o + 4], 'little')

def u16(b, o):
    return int.from_bytes(b[o:o + 2], 'little')

entries = []
for i in range(INDEX_AREA // 16):
    address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * i)
    if not address or z1 or z2:
        break
    entries.append((address, size))
origin = entries[0][0] - INDEX_AREA
print(f'entries {len(entries)} origin {origin:#x}')

def raw_record(entry):
    address, size = entries[entry]
    off = address - origin
    return block[off:off + size]

def amap(addr):
    o = addr - BASE
    out = []
    while True:
        key = u32(img, o)
        if key == 0xFFFF0000:
            return out
        out.append((key, u16(img, o + 4), u16(img, o + 6)))
        o += 8

rows = amap(0x61600e54)  # E147 port of 0x615A16A0
print(f'string-map rows {len(rows)} first {rows[:4]}')
if len(rows) > 80:
    raise SystemExit('string map did not terminate')

def open_table(entry):
    data = raw_record(entry)
    first, end = u32(data, 0), u32(data, 4)
    count = (end - first) // 4
    poff = first - LINK
    if not (0 <= poff < len(data) - 4):
        return data, None, f'bad poff {poff:#x} first {first:#x} end {end:#x} len {len(data):#x}', 0
    ptrs = [u32(data, poff + 4 * i) for i in range(count)]
    name_off = end - LINK + FONT_RECORD_SIZE
    name = data[name_off:name_off + 66]
    j = 0
    while j + 1 < len(name) and name[j:j + 2] != b'\x00\x00':
        j += 2
    tag = name[:j].decode('utf-16le', 'replace')
    return data, ptrs, tag, count

def text_of(data, ptrs, sid):
    o = ptrs[sid] - LINK
    end = o
    while end + 1 < len(data) and not (data[end] == 0 and data[end + 1] == 0):
        end += 2
        if end - o > 4000:
            break
    return data[o:end].decode('utf-16le', 'replace')

enu = None
for key, rec, _ in rows:
    data, ptrs, tag, count = open_table(rec)
    print(f'  setting {key:#x} record {rec} count {count} tag {tag!r}')
    if ptrs is not None and 'enu' in tag:
        enu = (data, ptrs, tag, count)

if enu is None:
    raise SystemExit('no enu')
data, ptrs, tag, count = enu
out = []
def P(s=''):
    out.append(s)
    print(s)

P(f'enu {tag} count {count}')
for sid in (0x5b4, 0xc6, 0x63d, 0xcb0, 0x6a1, 0x6b1, 0x122b, 0x282c, 0x1a8, 0xdd2, 0x124f, 0x127b, 0x1279, 0xf2a, 0xf29):
    try:
        t = text_of(data, ptrs, sid).replace('\r', '\\r').replace('\n', '\\n')
    except Exception as e:
        t = 'ERR ' + str(e)
    P(f'  {sid:#x} {t!r}')

exact = {'Off': [], 'On': []}
linked = []
for sid in range(count):
    t = text_of(data, ptrs, sid)
    if t in exact:
        exact[t].append(sid)
    if 'Position Link' in t or t == 'Orientation Linked':
        linked.append((sid, t.replace('\r', '\\r').replace('\n', '\\n')))
for k, v in exact.items():
    P(f'exact {k!r} n {len(v)} ' + ' '.join(hex(x) for x in v[:16]))
P('linked-hits ' + repr(linked))
for needle in ('Position Link', 'AF Target Mode', 'Orientation Linked', 'Choose the AF target'):
    pat = needle.encode('utf-16le')
    i = block.find(pat)
    P(f'0101 needle {needle!r} file-off {i:#x}' if i >= 0 else f'0101 needle {needle!r} absent')

text = '\n'.join(out) + '\n'
(ROOT / 'work/out/strings-verified.txt').write_text(text, encoding='utf-8')
