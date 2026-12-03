# T36 follow-up: record tail, count-limit references, GetString bytes, string byte sizes.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
OUT = ROOT / 'work' / 'out'
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
INDEX_AREA = 0x800 - 0x20
LINK = 0xA5125600
lines = []

def P(s=''):
    lines.append(s)
    print(s)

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

def rec(i):
    a, s = entries[i]
    o = a - origin
    return block[o:o + s]

LABEL = 'AF-ON Position Link'
HELP = 'Use the AF target position for AF-ON. AF-ON keeps its own target mode.'
for name, s in (('label', LABEL), ('help', HELP)):
    raw = s.encode('utf-16le') + b'\x00\x00'
    P(f'{name} utf16-bytes {len(raw)} chars {len(s)} with-nul {len(raw)}')

# English is entry 5
data = rec(5)
first, endp = u32(data, 0), u32(data, 4)
count = (endp - first) // 4
poff = first - LINK
array_end = poff + count * 4
P(f'enu record {len(data):#x} array {poff:#x}..{array_end:#x} record-end {len(data):#x} after-array {len(data) - array_end:#x}')
tail = data[array_end:]
P(f'tail {len(tail)} bytes, first 160 hex:')
P(tail[:160].hex())
# walk 74-byte font descriptors until a run of 16 zero bytes past the first, or until end
P('font-descriptor names:')
off = 0
n = 0
while off + 74 <= len(tail) and n < 8:
    name = tail[off:off + 66]
    j = 0
    while j + 1 < len(name) and name[j:j + 2] != b'\x00\x00':
        j += 2
    tag = name[:j].decode('utf-16le', 'replace')
    sizeb = tail[off + 66] if off + 66 < len(tail) else None
    P(f'  desc {n} off {array_end + off:#x} size-byte {sizeb} name {tag!r} head {tail[off:off + 8].hex()}')
    if n > 0 and tag == '' and tail[off:off + 74] == b'\x00' * 74:
        break
    off += 74
    n += 1
# trailing zero run
z = 0
for x in reversed(tail):
    if x == 0:
        z += 1
    else:
        break
P(f'trailing-zero-bytes {z:#x} non-zero-tail-end {len(tail) - z:#x} from-array-end')
# slack all languages: trailing zeros and bytes after 2*74 font descriptors
P('per-language slack after two 74-byte descriptors, and trailing zeros:')
min_slack = None
for i in range(1, 19):
    d = rec(i)
    first, endp = u32(d, 0), u32(d, 4)
    count = (endp - first) // 4
    array_end = (first - LINK) + count * 4
    after = d[array_end:]
    z = 0
    for x in reversed(after):
        if x == 0:
            z += 1
        else:
            break
    two = 148
    slack_after_two = len(after) - two
    P(f'  entry {i} size {len(d):#x} after-array {len(after):#x} trail0 {z:#x} after-two-descs {slack_after_two:#x}')
    if min_slack is None or slack_after_two < min_slack:
        min_slack = slack_after_two
P(f'min after-two-descs {min_slack:#x}')

# file gap: records packed?
P('index addresses are load addresses; file gap between consecutive index entries:')
for i in range(len(entries) - 1):
    a, s = entries[i]
    a2, _ = entries[i + 1]
    gap = (a2 - origin) - ((a - origin) + s)
    if gap != 0 or i < 6 or i > 16:
        P(f'  {i}->{i+1} gap {gap:#x}')

# references to the count word and the pointer global
needles = {
    'count-global': (0x6037949C).to_bytes(4, 'little'),
    'ptr-global': (0x603794A0).to_bytes(4, 'little'),
    'fonts-global': (0x603794EC).to_bytes(4, 'little'),
    'slot-byte': (0x6036F980).to_bytes(4, 'little'),
    'imm-4847': (0x12EF).to_bytes(2, 'little'),
}
P('immediates in main:')
for name, pat in needles.items():
    hits = []
    start = 0
    while len(hits) < 12:
        k = img.find(pat, start)
        if k < 0:
            break
        hits.append(BASE + k)
        start = k + 1
    more = img.count(pat)
    P(f'  {name} count {more} first {[hex(h) for h in hits]}')

# GetString and slot reader bytes, with runtime addresses
def dump(addr, n):
    o = addr - BASE
    P(f'{addr:#x} +{n}: {img[o:o+n].hex()}')

dump(0x610F56A6, 23)
dump(0x610F56BD, 12)
dump(0x610EAF25, 24)

# the two slot-load sites, 48 bytes, to see the size compare
dump(0x601D6CF5, 48)
dump(0x601D6F57, 48)

# language loader store of the two words: search the function 0x6129fe16 for the globals
dump(0x6129FE16, 16)
# find fc dc / fc cc of the globals inside 0x6129fe16..+0x160
win = img[0x6129FE16 - BASE:0x6129FE16 - BASE + 0x180]
for name, pat in (('ptr', needles['ptr-global']), ('fonts', needles['fonts-global']), ('count', needles['count-global'])):
    k = win.find(pat)
    P(f'  loader-window {name} at {hex(0x6129FE16 + k) if k >= 0 else "absent"}')

text = '\n'.join(lines) + '\n'
(OUT / 'static-tail.txt').write_text(text, encoding='utf-8')
print('wrote', len(lines))
