import json
for line in open('work/out/adjust2.jsonl', encoding='utf-8'):
    o = json.loads(line)
    st = o.get('step')
    if st == 'shoot-base' and str(o.get('label') or '').startswith('before-drag'):
        print('BASE', o.get('target'), o.get('label'), o.get('screen'), (o.get('gui') or {}).get('name'), 'planc', o.get('planc'), 'bright', o.get('bright'), 'named', o.get('named'), 'crc', o.get('crc'), 'shot', o.get('shot'))
    if st == 'drag-fault':
        print('FAULT', o.get('target'), o.get('ui'), 'gest', o.get('gestures'), 'from', o.get('from'), 'to', o.get('to'))
    if st == 'seek-miss' and 'drag' in str(o.get('name')):
        print('MISS', o.get('name'), o.get('screen'), (o.get('texts') or [])[:4])
