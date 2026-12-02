import json
import sys
path = sys.argv[1]
want = {'adjust', 'shoot-base', 'planc-check', 'not-on-shooting', 'fatal', 'input-error', 'reopen-check', 'window'}
for line in open(path, encoding='utf-8'):
    o = json.loads(line)
    st = o.get('step')
    if st not in want:
        continue
    gui = ((o.get('gui') or {}).get('name') or '').split('/')[-1]
    texts = (o.get('texts') or [])[:6]
    print(st, o.get('label') or o.get('target') or o.get('where') or '', o.get('screen'), gui, 'planc', o.get('planc'), 'cand', o.get('candidate'), 'named', o.get('named'), 'crc', o.get('crc'))
    if texts:
        print('  texts', texts)
    if o.get('gestures'):
        print('  g', o.get('gestures'))
    if o.get('shotError'):
        print('  err', str(o.get('shotError'))[:180])
    if st in ('fatal', 'input-error'):
        print('  boundary', str(o.get('boundary'))[:240])
