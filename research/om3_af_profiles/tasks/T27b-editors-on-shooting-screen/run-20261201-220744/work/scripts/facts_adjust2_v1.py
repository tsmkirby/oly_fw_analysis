import json
from collections import Counter
c = Counter()
rows = []
for line in open('work/out/adjust2.jsonl', encoding='utf-8'):
    o = json.loads(line)
    st = o.get('step')
    c[st] += 1
    if st in ('adjust', 'drag-fault', 'drag-fatal', 'drag-session-ended', 'planc-check', 'window', 'reopen-check', 'blank-frame', 'fatal', 'done'):
        rows.append(o)
print('counts', dict(c))
print('--- interesting ---')
for o in rows:
    st = o.get('step')
    if st == 'adjust':
        print(o.get('target'), o.get('label'), o.get('screen'), (o.get('gui') or {}).get('id'), 'planc', o.get('planc'), 'cand', o.get('candidate'), 'bright', o.get('bright'), 'named', o.get('named'), 'crc', o.get('crc'), 'g', o.get('gestures'), 'shot', o.get('shot'))
    elif st == 'blank-frame':
        print('BLANK', o.get('target'), o.get('label'), o.get('bright'))
    elif st in ('drag-fault', 'drag-fatal', 'drag-session-ended'):
        print(st, o.get('target'), o.get('ui'), 'dead', o.get('dead'), 'err', str(o.get('error') or o.get('boundary') or '')[:160])
    elif st == 'planc-check':
        print('PLANC', o.get('where'), o.get('planc'), o.get('screen'), (o.get('gui') or {}).get('name'), o.get('texts'), 'err', str(o.get('shotError') or '')[:200], 'shot', o.get('shot'))
    elif st == 'window':
        gt = o.get('getterTotals') or {}
        print('WINDOW', o.get('label'), 'arm', o.get('armNs'), 'drain', o.get('drainNs'), 'crc', o.get('crc'), 'named', o.get('named'), 'calls', gt.get('calls'), 'mis', gt.get('mismatch'), 'by', gt.get('byId'))
    elif st == 'reopen-check':
        print('REOPEN', o.get('label'), o.get('crc'), o.get('unnamedOk'), o.get('named'))
    elif st in ('fatal', 'done'):
        print(st, o.get('sessionsOpened'))
