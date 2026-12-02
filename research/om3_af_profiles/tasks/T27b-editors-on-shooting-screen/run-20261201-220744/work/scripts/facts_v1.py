# Pull the fields the T27b reports cite. Not an emulator start.
import json

def rows(path):
    with open(path, encoding='utf-8') as f:
        for line in f:
            yield json.loads(line)

print('== confirm results ==')
for o in rows('work/out/confirm.jsonl'):
    st = o.get('step')
    if st == 'confirm-result':
        gui = o.get('gui') or {}
        print(o.get('method'), o.get('target'), 'screen', o.get('screen'), 'gui', gui.get('id'), gui.get('name'),
              'texts', o.get('texts'), 'planc', o.get('planc'), 'cand', o.get('candidate'),
              'named', o.get('named'), 'crc', o.get('crc'), 'gest', o.get('gestures'))
    if st == 'window':
        print('WINDOW', o.get('label'), 'arm', o.get('armNs'), 'drain', o.get('drainNs'), 'crc', o.get('crc'),
              'named', o.get('named'), 'getter', json.dumps(o.get('getterTotals')))
    if st == 'reopen-check':
        print('REOPEN', o.get('label'), 'crc', o.get('crc'), 'unnamedOk', o.get('unnamedOk'), 'named', o.get('named'))
    if st == 'art-screen':
        gui = o.get('gui') or {}
        print('ART', o.get('screen'), gui.get('id'), gui.get('name'), o.get('texts'), o.get('highlight'))

print('== confirm shooting digests ==')
want = {'pinhole-ok', 'pinhole-tap', 'pinhole-half', 'vintage-ok', 'vintage-tap', 'vintage-half', 'partial-ok', 'partial-tap', 'partial-half'}
for o in rows('work/out/confirm.jsonl'):
    if o.get('step') in want:
        print(o['step'], 'digest', o.get('digest'), 'rect', o.get('rectDigest'), 'shot', o.get('shot'), 'gest', o.get('gestures'))

print('== seed windows ==')
for o in rows('work/out/seed.jsonl'):
    if o.get('step') in ('window', 'reopen-check', 'seed-check'):
        print(o.get('step'), o.get('label'), 'crc', o.get('crc'), 'named', o.get('named'), 'unnamedOk', o.get('unnamedOk'),
              'arm', o.get('armNs'), 'drain', o.get('drainNs'))
        if o.get('getterTotals'):
            print('  getter', json.dumps(o.get('getterTotals')))
