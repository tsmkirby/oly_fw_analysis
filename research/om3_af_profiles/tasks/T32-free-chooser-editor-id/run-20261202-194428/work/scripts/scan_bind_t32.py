# STATIC. Binding +12 is the screen-class key. Report the 416, the type table, and unused ids.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020

def u32(a):
    return struct.unpack_from('<I', img, a - BASE)[0]

def u16(a):
    return struct.unpack_from('<H', img, a - BASE)[0]

lines = []
def p(s=''):
    lines.append(s)

# screen-class table
TBL = 0x6153ad38
N = 0x7d
handlers = {}
p(f'screen table {TBL:#x} stride 8 count {N}')
for i in range(N):
    a = TBL + i * 8
    k, fn = u32(a), u32(a + 4)
    handlers.setdefault(fn, []).append(k)
    p(f'  [{i:3}] {a:#x} key {k:#06x} fn {fn:#010x}')

BIND = 0x615c540c
COUNT = 416
by12 = {}
ids = {}
p(f'bindings {BIND:#x} stride 24 count {COUNT}')
for i in range(COUNT):
    a = BIND + i * 24
    ed, typ, ui, k12, face, tail = struct.unpack_from('<IIIIII', img, a - BASE)
    ids[ed] = (a, typ, ui, k12, face)
    by12.setdefault(k12, []).append(ed)

p('plus12 distribution (key, count, handler, sample editor ids)')
for k12 in sorted(by12):
    fn = None
    for i in range(N):
        if u32(TBL + i * 8) == k12:
            fn = u32(TBL + i * 8 + 4)
            break
    sample = ','.join(f'{e:#x}' for e in by12[k12][:8])
    p(f'  +12 {k12:#06x} n {len(by12[k12]):3} handler {fn if fn is None else hex(fn)} sample {sample}')

p('template 0x615c6624 and neighbours of the AF editors')
for addr, name in (
    (0x615c6624, 'template'),
    (0x615c5e14, '0x1e3'),
    (0x615c5e44, '0x1e5'),
    (0x615c5e5c, '0x1e7'),
    (0x615c5e74, '0x1e8'),
):
    raw = img[addr - BASE:addr - BASE + 24].hex()
    ed, typ, ui, k12, face, tail = struct.unpack_from('<IIIIII', img, addr - BASE)
    p(f'  {name} {addr:#x} ed {ed:#x} +4 {typ:#x} ui {ui:#x} +12 {k12:#x} +16 {face:#x} +20 {tail:#x} raw {raw}')

# editor ids that share +12 with the 0x1e3 record (the generic-chooser key)
key_chooser = struct.unpack_from('<I', img, 0x615c5e14 - BASE + 12)[0]
p(f'chooser key from 0x1e3 +12 = {key_chooser:#x}')
same = [e for e, rec in ids.items() if rec[3] == key_chooser]
p(f'editor ids in the 416 with that +12: {len(same)}')

# holes 0x1c0..0x280
present = set(ids)
p('absent from the 416 in 0x1c0..0x280')
absent = [e for e in range(0x1c0, 0x281) if e not in present]
p('  ' + ' '.join(f'{e:#x}' for e in absent))

# action-record shaped hits for the absent ids, and any u32 hit
# record: u32 key==1, u16 ui, u16 sub==0, u32 handler==0, u32 first==8, u32 editor, u32 tail==0
p('action-record hits (key 1, sub 0, handler 0, first 8, tail 0) for absent ids')
want = set(absent)
hits = {e: [] for e in absent}
# scan data-ish range once for the editor word at +0x10
lo = 0x61000000
hi = 0x616a0000
blob = img[lo - BASE:hi - BASE]
for e in absent:
    needle = struct.pack('<I', e)
    start = 0
    while True:
        j = blob.find(needle, start)
        if j < 0:
            break
        addr = lo + j
        # action record if the editor id sits at +0x10
        rec = addr - 0x10
        if rec >= lo:
            key, ui, sub, handler, first, editor, tail = struct.unpack_from('<IHHIIII', img, rec - BASE)
            if key == 1 and sub == 0 and handler == 0 and first == 8 and editor == e and tail == 0:
                hits[e].append(('action', rec, ui))
        hits[e].append(('word', addr))
        start = j + 1
for e in absent:
    kinds = {}
    for kind, addr, *rest in hits[e]:
        kinds.setdefault(kind, []).append((addr, rest))
    nword = len(kinds.get('word', []))
    nact = len(kinds.get('action', []))
    extra = ''
    if nword and nword <= 6:
        extra = ' addrs ' + ','.join(f'{a:#x}' for a, _ in kinds['word'])
    p(f'  {e:#x} u32-hits {nword} action-records {nact}{extra}')

out = ROOT / 'work/out/bind-keys.txt'
out.write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'wrote {out} lines {len(lines)}')
