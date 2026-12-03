# T36: image-tail gap, the observed GetString call, and the next 0101 index slot.
# No emulator. Writes work/out/tail-gap.txt.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
OUT = ROOT / 'work' / 'out'
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
INDEX_AREA = 0x800 - 0x20

lines = []

def P(s=''):
    lines.append(s)
    print(s)

lo, hi = 0x61AA4800, 0x61AAD000
chunk = img[lo - BASE:hi - BASE]
non = [i for i, b in enumerate(chunk) if b != 0xFF]
P(f'gap {lo:#x}..{hi:#x} bytes {len(chunk)} non-ff {len(non)}')
if non:
    P(f'  first non-ff at {lo + non[0]:#x}')

# DD call at the observed return address minus 7.
site = 0x610E1CAD
raw = img[site - BASE:site - BASE + 7]
disp = struct.unpack_from('<i', raw, 1)[0]
target = (site + disp) & 0xFFFFFFFF
P(f'call {site:#x} bytes {raw.hex()} op {raw[0]:#x} disp {disp:#x} target {target:#x} return {site + 7:#x}')

word = struct.unpack_from('<I', img, 0x6037949C - BASE)[0]
P(f'word 0x6037949c {word:#x}')

P(f'index-area {INDEX_AREA:#x} slots {INDEX_AREA // 16}')
for i in range(38, INDEX_AREA // 16):
    address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * i)
    if address or size or z1 or z2:
        P(f'  slot {i} address {address:#x} size {size:#x} z1 {z1:#x} z2 {z2:#x}')
        break
else:
    P(f'  slots 38..{INDEX_AREA // 16 - 1} are zero')

# zero run after the last indexed record (entry 37)
address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * 37)
origin = struct.unpack_from('<I', block, 0)[0] - INDEX_AREA
end = (address - origin) + size
tail = block[end:]
nz = next((i for i, b in enumerate(tail) if b != 0), len(tail))
P(f'entry 37 address {address:#x} size {size:#x} z1 {z1:#x} z2 {z2:#x}')
P(f'file end of entry 37 {end:#x} following-zero-bytes {nz:#x} of {len(tail):#x}')

(OUT / 'tail-gap.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
