# Compare settled screens. Starts no emulator.
import json
from pathlib import Path

def load(name):
    rows = []
    for line in Path('work/out', name, 'screens.jsonl').read_text(encoding='utf-8').splitlines():
        if line.strip():
            rows.append(json.loads(line))
    return rows

def settled(rows):
    out = {}
    for o in rows:
        op = o.get('op') or ''
        if op.endswith('-up') or '-sv-cp' in op:
            s = o.get('screen') or {}
            out[op] = (s.get('title'), s.get('highlight'), s.get('texts'))
    return out

pk2 = settled(load('pk2'))
pas = settled(load('pas'))
trial = {}
for o in load('trial'):
    op = o.get('op') or ''
    if op.startswith('pao-sv-') and (op.endswith('-up') or '-sv-cp' in op):
        s = o.get('screen') or {}
        trial[op] = (s.get('title'), s.get('highlight'), s.get('texts'))

print('pas vs pk2')
for op, b in pk2.items():
    suf = op.split('-sv-', 1)[1]
    a = pas.get('pas-sv-' + suf)
    mark = 'SAME' if a == b else 'DIFF'
    if mark != 'SAME':
        print(mark, suf, None if not a else a[0], b[0], None if not a else a[1], b[1])
print('pas count', len(pas), 'pk2', len(pk2))

print('trial nav vs pk2')
for op, a in trial.items():
    suf = op.split('-sv-', 1)[1]
    b = pk2.get('pk2-sv-' + suf)
    if b is None:
        print('NO-PK2', suf)
        continue
    title, hl, tx = a[0] == b[0], a[1] == b[1], a[2] == b[2]
    if not (title and hl and tx):
        print('DIFF', suf, 'title', title, 'hl', hl, a[1], b[1], 'texts', tx)
    else:
        print('SAME', suf, a[0], a[1])

# left4 order
pao = settled(load('pao'))
a = pao['pao-sv-left4-up']
b = pk2['pk2-sv-menu-up']
print('left4 vs menu texts equal', a[2] == b[2])
print('left4', a[2])
print('menu', b[2])
print('same multiset', sorted(a[2]) == sorted(b[2]))
