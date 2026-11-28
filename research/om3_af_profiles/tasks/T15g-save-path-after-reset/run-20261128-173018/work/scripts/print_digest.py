# Print the rows the save-path write-up quotes. Starts no emulator.
import json
from pathlib import Path

root = Path('work/out')

def screens(name):
    rows = []
    for line in (root / name / 'screens.jsonl').read_text(encoding='utf-8').splitlines():
        if line.strip():
            rows.append(json.loads(line))
    return rows

def ops(name):
    rows = []
    for line in (root / name / 'ops.jsonl').read_text(encoding='utf-8').splitlines():
        if line.strip():
            rows.append(json.loads(line))
    return rows

def mh(m):
    if not m:
        return None
    mirrors = m.get('mirrors') or {}
    def h(k):
        s = (mirrors.get(k) or {}).get('sha256') or ''
        return s[:16]
    saves = m.get('saves') or []
    return (m.get('tab'), m.get('page'), h('M'), h('E'), len(saves),
            [(e.get('store'), e.get('posted'), e.get('status')) for e in saves])

print('=== memory from ops (changes) ===')
for name in ('pao', 'pk2', 'pas'):
    prev = None
    print('--', name)
    for o in ops(name):
        sig = mh(o.get('memory'))
        if not sig or sig == prev:
            continue
        prev = sig
        print(o.get('op'), sig[0], sig[1], 'M', sig[2], 'E', sig[3], 'ns', sig[4], sig[5])

print('=== trial memory changes (screens) ===')
prev = None
for o in screens('trial'):
    sig = mh(o.get('memory'))
    if not sig or sig == prev:
        continue
    prev = sig
    print(o.get('op'), o.get('press'), o.get('phase'), o.get('dir'), sig[0], sig[1], 'M', sig[2], 'E', sig[3], 'ns', sig[4], sig[5])

def show(name, pred):
    print('===', name, '===')
    for o in screens(name):
        if not pred(o):
            continue
        s = o.get('screen') or {}
        lists = []
        for L in s.get('lists') or []:
            lists.append('x%d n%d c%s %s' % (L.get('x'), L.get('n'), L.get('cursor'), L.get('cursorText')))
        texts = s.get('texts')
        print(o.get('op'), '|', s.get('title'), '|', s.get('highlight'), '|', s.get('place'), '|', ' '.join(lists))
        print('   texts:', texts)

print('=== seek titles ===')
for o in screens('trial'):
    if o.get('op') != 'trial-seek':
        continue
    s = o.get('screen') or {}
    print(o.get('press'), s.get('title'), '|', s.get('highlight'), '|', s.get('place'), 'cx', s.get('cursorX'))

show('pao', lambda o: True)
