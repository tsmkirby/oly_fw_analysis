# Settled-press titles for the three plans, and down/up disagreements. Starts no emulator.
import json
from pathlib import Path

def load(name):
    rows = []
    for line in Path('work/out', name, 'screens.jsonl').read_text(encoding='utf-8').splitlines():
        if line.strip():
            rows.append(json.loads(line))
    return rows

for name in ('pk2', 'pas', 'pao'):
    by = {}
    for o in load(name):
        s = o.get('screen') or {}
        by[o['op']] = (s.get('title'), s.get('highlight'), s.get('texts'))
    print('##', name)
    disagree = []
    for op, rec in by.items():
        if not op.endswith('-down'):
            continue
        up = op[:-5] + '-up'
        if up in by and by[up][0] != rec[0] or (up in by and by[up][1] != rec[1]):
            disagree.append((op, rec[0], rec[1], by.get(up, (None,))[0], by.get(up, (None, None))[1]))
    print('down/up title or highlight differ', len(disagree))
    for d in disagree:
        print(' ', d)
    for op, rec in by.items():
        if op.endswith('-up') or '-sv-cp' in op:
            print(op.split('-sv-', 1)[1], '|', rec[0], '|', rec[1])
