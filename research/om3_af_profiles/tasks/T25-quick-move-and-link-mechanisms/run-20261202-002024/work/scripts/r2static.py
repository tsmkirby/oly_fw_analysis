# T25 r2 static extract. Read-only. Image base 0x60021020.
import struct
from pathlib import Path

ROOT = Path('.')
IMG = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
CALLS = ROOT / 'ref/analysis/decompiled-main/calls.tsv'

def off(addr):
    return addr - BASE

def u16(addr):
    o = off(addr)
    return struct.unpack_from('<H', IMG, o)[0]

def u32(addr):
    o = off(addr)
    return struct.unpack_from('<I', IMG, o)[0]

def words(addr, n):
    return [u32(addr + 4 * i) for i in range(n)]

targets = {
    0x6041937f, 0x6041985d, 0x603f3fee, 0x603f42e5, 0x603f4223, 0x609b3c79,
    0x6119b920, 0x6119ba0e, 0x6119bac2, 0x6119bb76, 0x6119bc2a, 0x6119bd22,
    0x6119be1a, 0x6119c0c0, 0x6119af02, 0x6119af20, 0x60063519, 0x61184dd6,
    0x60419368, 0x603f4107,
}
# also collect callers of whatever the jump table points at, filled later
by_target = {t: [] for t in targets}
extra = []

with CALLS.open('r', encoding='utf-8', errors='replace') as f:
    next(f)
    for line in f:
        parts = line.rstrip('\n').split('\t')
        if len(parts) < 3:
            continue
        try:
            caller = int(parts[0], 16)
            site = int(parts[1], 16)
            callee = int(parts[2], 16)
        except ValueError:
            continue
        if callee in by_target and len(by_target[callee]) < 40:
            by_target[callee].append((caller, site))

out = []
def p(s=''):
    out.append(s)

p('# r2 static extract')
p()
p('## callers (calls.tsv, first 40)')
for t in sorted(by_target):
    rows = by_target[t]
    p(f'### {t:08x} n={len(rows)}')
    for caller, site in rows:
        p(f'  {caller:08x} site {site:08x}')
    p()

p('## UI map 0x6062555c id -> key,index')
MAP = 0x6062555c
ids = [0x2c, 0x55, 0x217, 0x53a, 0x53b, 0x53e, 0x66e, 0x66f, 0x670, 0x671,
       0x672, 0x673, 0x822, 0x3ba0, 0x3b69, 0xd6c, 0x336, 0x10d, 0x858, 0x859, 0x6cc]
for i in ids:
    w = u32(MAP + i * 4)
    p(f'  id 0x{i:x} ({i}) word 0x{w:08x} key 0x{w & 0xffff:x} index {(w >> 16) & 0xffff}')
p()

p('## direct-af jump table 0x61506128 (16 slots of key, fn)')
TAB = 0x61506128
for i in range(16):
    key = u32(TAB + i * 8)
    fn = u32(TAB + i * 8 + 4)
    p(f'  slot {i:2d} key 0x{key:08x} fn 0x{fn:08x}')
p()

p('## E147 EV_MAP 0x6150088c message halfword at +4 of each 8-byte row')
EV = 0x6150088c
# arrow press/long/release from playui: up 8/9/10, down 11/12/13, left 14/15/16, right 17/18/19, ok 20/21/22
for i in list(range(1, 24)) + [59]:
    msg = u16(EV + 8 * i + 4)
    p(f'  index {i:3d} message 0x{msg:04x}')
p()

p('## strings 0x61505000..0x61506400 containing direct or AF_Target')
blob = IMG[off(0x61505000):off(0x61506400)]
start = 0x61505000
i = 0
while i < len(blob):
    if 32 <= blob[i] < 127:
        j = i
        while j < len(blob) and 32 <= blob[j] < 127:
            j += 1
        if j - i >= 8:
            s = blob[i:j].decode('ascii')
            if 'direct' in s or 'AF_Target' in s or 'pos' in s or 'arrow' in s or 'Button' in s:
                p(f'  {start+i:08x} {s}')
        i = j + 1
    else:
        i += 1
p()

p('## clamp constants in FUN_603f42e5 body (998 bytes at 0x603f42e5)')
body = IMG[off(0x603f42e5):off(0x603f42e5) + 998]
# report occurrences of the immediate bytes 27 00 (0x27) and 1d 04 (0x41d) and 1c 04 (0x41c)
for needle, name in [(bytes([0x27]), 'byte 0x27'), (bytes([0x1d, 0x04]), 'le 0x041d'), (bytes([0x1c, 0x04]), 'le 0x041c')]:
    at = 0
    hits = []
    while True:
        k = body.find(needle, at)
        if k < 0:
            break
        hits.append(k)
        at = k + 1
    p(f'  {name} offsets {hits[:30]} count {len(hits)}')

p('## callers of the twelve adjusters')
adjusters = [0x603f46cb, 0x603f4732, 0x603f4799, 0x603f4800, 0x603f4867, 0x603f48ce,
             0x603f4935, 0x603f49ce, 0x603f4a67, 0x603f4b00, 0x603f4b99, 0x603f4c32,
             0x603f4da3, 0x603f4e06, 0x603f50c5]
adj = {a: [] for a in adjusters}
with CALLS.open('r', encoding='utf-8', errors='replace') as f:
    next(f)
    for line in f:
        parts = line.rstrip('\n').split('\t')
        if len(parts) < 3:
            continue
        try:
            callee = int(parts[2], 16)
        except ValueError:
            continue
        if callee in adj and len(adj[callee]) < 12:
            adj[callee].append((int(parts[0], 16), int(parts[1], 16)))
for a in adjusters:
    rows = adj[a]
    p(f'  {a:08x} n={len(rows)} ' + ', '.join(f'{c:08x}@{s:08x}' for c, s in rows))
p()

p('## pointer hits for actuator entries and log strings')
needles = {
    0x6119b920: 'up_direct_af fn',
    0x6119ba0e: 'up_right fn',
    0x6119bac2: 'up_left fn',
    0x6119bb76: 'down_right fn',
    0x6119bc2a: 'down_left fn',
    0x6119bd22: 'bd22',
    0x6119be1a: 'be1a',
    0x6119c0c0: 'invidual_act fn',
    0x6119c12a: 'slot4 fn',
    0x6119c3c5: 'slot0 fn',
    0x6119c4e5: 'slot1 fn',
    0x6119c5b3: 'slot2 fn',
    0x6119c5f5: 'slot7 fn',
    0x61505817: 'str up_direct_af',
    0x61505a00: 'str down_direct_af_0',
    0x61505a75: 'str left_direct_af_0',
    0x61505ae8: 'str right_direct_af',
    0x615059b7: 'str down_0',
    0x61505a2c: 'str left_0',
    0x61505aa1: 'str right',
}
for addr, name in needles.items():
    nb = struct.pack('<I', addr)
    hits = []
    start = 0
    while len(hits) < 8:
        k = IMG.find(nb, start)
        if k < 0:
            break
        hits.append(BASE + k)
        start = k + 1
    p(f'  {name} {addr:08x} hits {", ".join(f"{h:08x}" for h in hits)}')
p()

text = '\n'.join(out) + '\n'
Path('work/out/r2').mkdir(parents=True, exist_ok=True)
Path('work/out/r2/static-extract.txt').write_text(text, encoding='utf-8')
print('wrote', len(out), 'lines')
