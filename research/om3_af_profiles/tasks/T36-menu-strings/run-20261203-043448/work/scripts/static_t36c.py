# Callers of the id-to-text functions, and the English near-miss strings.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
BASE = 0x60021020
INDEX_AREA = 0x7E0
LINK = 0xA5125600
lines = []

def P(s=''):
    lines.append(s)
    print(s)

def s16(b, o):
    return int.from_bytes(b[o:o + 2], 'little', signed=True)

def s32(b, o):
    return int.from_bytes(b[o:o + 4], 'little', signed=True)

def u32(b, o):
    return int.from_bytes(b[o:o + 4], 'little')

fn_dir = ROOT / 'ref/analysis/decompiled-main/functions'
starts = sorted(int(p.name[:8], 16) for p in fn_dir.iterdir() if len(p.name) == 10 and p.name.endswith('.c') and all(c in '0123456789abcdef' for c in p.name[:8]))

def owner(addr):
    lo, hi = 0, len(starts)
    while lo < hi:
        mid = (lo + hi) // 2
        if starts[mid] <= addr:
            lo = mid + 1
        else:
            hi = mid
    return starts[lo - 1] if lo else None

def calls_to(target):
    hits = []
    for op, width, sign in ((0xcd, 2, s16), (0xdd, 4, s32)):
        start = 0
        step = bytes([op])
        while True:
            i = img.find(step, start)
            if i < 0 or i + 1 + width > len(img):
                break
            disp = sign(img, i + 1)
            pc = BASE + i
            if (pc + disp) & 0xFFFFFFFF == target:
                hits.append(pc)
            start = i + 1
    return sorted(hits)

targets = {
    'GetString': 0x610F56A6,
    'setter-610cb9e2': 0x610CB9E2,
    'kind4-610e1694': 0x610E1694,
    'kind4-dispatch-6128ab86': 0x6128AB86,
    'decoder-label-611c782f': 0x611C782F,
    'decoder-list-611c7785': 0x611C7785,
    'DrawText': 0x610E7818,
    'DrawTextById': 0x610EAF25,
    'renderer-6128b0fd': 0x6128B0FD,
}
for name, addr in targets.items():
    hits = calls_to(addr)
    P(f'{name} {addr:#x} callers {len(hits)}')
    for pc in hits[:40]:
        P(f'  {pc:#x} in {owner(pc):#x}')
    if len(hits) > 40:
        P(f'  ... {len(hits) - 40} more')

# near English strings
entries = []
for i in range(INDEX_AREA // 16):
    address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * i)
    if not address or z1 or z2:
        break
    entries.append((address, size))
origin = entries[0][0] - INDEX_AREA
a, s = entries[5]
data = block[a - origin:a - origin + s]
first, endp = u32(data, 0), u32(data, 4)
count = (endp - first) // 4
poff = first - LINK
ptrs = [u32(data, poff + 4 * i) for i in range(count)]

def text(sid):
    o = ptrs[sid] - LINK
    end = o
    while data[end] or data[end + 1]:
        end += 2
        if end - o > 500:
            break
    return data[o:end].decode('utf-16le', 'replace').replace('\r', '\\r').replace('\n', '\\n')

P('near strings:')
for sid in (0x122a, 0x122b, 0xda4, 0xdd2, 0xdd3, 0xdd4, 0xdce, 0xff5, 0x111e, 0x11d3, 0x1a8,
            0x10de, 0x10df, 0x10e0, 0x10e1, 0x10e2, 0x117a, 0x126e, 0x127c, 0x127d, 0x1279):
    P(f'  {sid:#x} {text(sid)!r}')

# file tail after last index record
last_a, last_s = entries[-1]
end = (last_a - origin) + last_s
tail = block[end:end + 64]
nz = sum(1 for x in block[end:] if x not in (0, 0xFF))
P(f'after-last-record file {end:#x} remain {len(block) - end:#x} head {tail.hex()} nonzero-nonff {nz}')

text_out = '\n'.join(lines) + '\n'
(ROOT / 'work/out/static-calls.txt').write_text(text_out, encoding='utf-8')
print('wrote', len(lines))
