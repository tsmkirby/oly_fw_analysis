# Assemble the four raw files for each emulator start from the session log.
# Stdout order: every JSONL line except the final done line, then the ROW line, then done.
import shutil
from pathlib import Path

ROOT = Path('.')
ROW = (
    'ROW {"steps":[["down-1","@A066@ Priority",false],["down-2","@A040@AF Target Mode",false],'
    '["down-3","C-AF/C-AF+TR",false],["ok-open",null,false],["chooser-down",null,false],'
    '["ok-confirm","C-AF/C-AF+TR",false]],"link":false,"stores":0,"storeOwed":false,"decoded":null,"linkLog":5}\n'
)
cmd = ROOT / 'work/out/cmd'
screens = ROOT / 'work/out/screens'
screens.mkdir(parents=True, exist_ok=True)

for n, eid in (('01', '20b'), ('02', '20f')):
    lines = (ROOT / f'work/out/row/{eid}/session-{eid}.jsonl').read_text(encoding='utf-8').splitlines(keepends=True)
    body = ''.join(lines[:-1]) + ROW + lines[-1]
    (cmd / f'{n}-stdout.txt').write_text(body, encoding='utf-8', newline='\n')
    (cmd / f'{n}-stderr.txt').write_bytes(b'')
    (cmd / f'{n}-exit.txt').write_text('0\n', encoding='utf-8')
    (cmd / f'{n}-shell.txt').write_text('0\n', encoding='utf-8')
    (cmd / f'{n}-command.txt').write_text(
        f'node26 work/scripts/qm_row_v1.mjs {eid}\n'
        f'The copied driver sets QM_LINKEDITOR from the run id ({eid}) when the variable is unset.\n',
        encoding='utf-8',
    )
    for src in (ROOT / f'work/out/row/{eid}').glob('*.png'):
        shutil.copyfile(src, screens / src.name)
    print(n, eid, 'stdout', (cmd / f'{n}-stdout.txt').stat().st_size)

# duplicate editor ids inside the +12 == 0x42 set
import struct
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
seen = {}
for i in range(416):
    a = 0x615c540c + i * 24
    ed, typ, ui, k12, face, tail = struct.unpack_from('<IIIIII', img, a - BASE)
    if k12 == 0x42:
        seen.setdefault(ed, []).append(i)
dups = {e: ix for e, ix in seen.items() if len(ix) > 1}
print('plus12 0x42 records', sum(len(v) for v in seen.values()), 'distinct', len(seen), 'dups', dups)
