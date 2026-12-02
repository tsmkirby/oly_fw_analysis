import json
import sys
print('--- adjust and checks ---')
for line in open(sys.argv[1], encoding='utf-8'):
    o = json.loads(line)
    st = o.get('step')
    if st == 'adjust':
        gui = (o.get('gui') or {})
        print(o.get('target'), o.get('label'), o.get('screen'), gui.get('id'), gui.get('name'),
              'planc', o.get('planc'), 'cand', o.get('candidate'), 'bright', o.get('bright'),
              'named', o.get('named'), 'crc', o.get('crc'), 'g', o.get('gestures'),
              'texts', (o.get('texts') or [])[:4], 'shot', o.get('shot'))
    elif st in ('blank-frame', 'not-on-shooting', 'planc-check', 'session-fatal', 'fatal', 'done'):
        print(st, o.get('target') or o.get('where') or o.get('label'), 'planc', o.get('planc'),
              'screen', o.get('screen'), 'gui', (o.get('gui') or {}).get('name'),
              'texts', o.get('texts'), 'bright', o.get('bright'), 'shot', o.get('shot'),
              'err', str(o.get('shotError') or o.get('boundary') or '')[:180],
              'sessions', o.get('sessionsOpened'))
    elif st == 'window':
        gt = o.get('getterTotals') or {}
        print('WINDOW', o.get('label'), 'crc', o.get('crc'), 'named', o.get('named'),
              'calls', gt.get('calls'), 'mis', gt.get('mismatch'), 'by', gt.get('byId'),
              'arm', o.get('armNs'), 'drain', o.get('drainNs'))
    elif st == 'reopen-check':
        print('REOPEN', o.get('label'), o.get('crc'), o.get('unnamedOk'), o.get('named'))
    elif st == 'shoot-base':
        print('BASE', o.get('target'), o.get('label'), o.get('screen'), (o.get('gui') or {}).get('id'),
              'bright', o.get('bright'), 'crc', o.get('crc'), 'shot', o.get('shot'))
