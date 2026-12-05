# T37: binding coverage of the face keys, the section-10 gap, and the kind-4 jump.
# No emulator. Writes work/out/static-extra.txt.
from pathlib import Path

ROOT = Path('.').resolve()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
lines = []

def P(s=''):
    lines.append(s)
    print(s)

def u32(o):
    return int.from_bytes(img[o:o + 4], 'little')

def u16(o):
    return int.from_bytes(img[o:o + 2], 'little')

FACE = 0x6037BEDC - BASE
keys = [u16(FACE + i * 0x24) for i in range(0x60)]
keyset = set(keys)
DIR = 0x615CC934 - BASE
used = set()
c42 = set()
k0 = []
for i in range(14):
    ptr, count = u32(DIR + i * 12 + 4), u32(DIR + i * 12 + 8)
    w0 = u32(DIR + i * 12)
    for n in range(count):
        o = ptr - BASE + n * 24
        cls = u32(o + 12) & 0xffff
        face = u32(o + 16) & 0xffff
        used.add(face)
        if cls == 0x42:
            c42.add(face)
            if face == 0:
                k0.append((w0, ptr + n * 24, u32(o), u32(o + 8), cls))

P(f'table keys {len(keys)} unique {len(keyset)}')
P('table keys absent from every binding: ' + ' '.join(str(k) for k in sorted(keyset - used)))
P('class 0x42 keys absent from the table: ' + ' '.join(str(k) for k in sorted(c42 - keyset)))
P('table keys absent from class 0x42: ' + ' '.join(str(k) for k in sorted(keyset - c42)))
missing_rec = sorted(k for k in used if k not in keyset)
P(f'binding face keys with no table record: {len(missing_rec)}')
P('  ' + ' '.join(str(k) for k in missing_rec))
P(f'key 97 in table {97 in keyset} in bindings {97 in used} in class 0x42 {97 in c42}')
P(f'key 48 in table {48 in keyset} binding-count-present {48 in used}')
P(f'key 49 in table {49 in keyset} binding-count-present {49 in used}')
P('class 0x42 face-key 0 records (directory key, address, editor, ui, class):')
for w0, addr, editor, ui, cls in k0:
    P(f'  dir-key {w0:#x} {addr:#x} editor {editor:#x} ui {ui:#x} class {cls:#x}')

lo = 0x61AA4800 - BASE
n = 0
while lo + n < len(img) and img[lo + n] == 0xFF:
    n += 1
P(f'ff-run 0x61aa4800 length {n} ends {0x61AA4800 + n:#x}')

base = 0x615E7D50 - BASE
P('FUN_6128b0fd kind jump table at 0x615e7d50 (kind = index + 1):')
for i in range(12):
    P(f'  kind {i + 1} {u32(base + i * 4):#x}')
P('header function table 0x6037a390:')
t = 0x6037A390 - BASE
for i in range(8):
    P(f'  [{i}] {u32(t + i * 4):#x}')

(ROOT / 'work/out/static-extra.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('WROTE', len(lines))
