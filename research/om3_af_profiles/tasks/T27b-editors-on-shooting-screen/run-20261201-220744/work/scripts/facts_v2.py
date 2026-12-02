import json
want_prefix = ('pinhole-tile-', 'vintage-tile-', 'pinhole-key-', 'vintage-key-')
for line in open('work/out/effects.jsonl', encoding='utf-8'):
    o = json.loads(line)
    st = o.get('step') or ''
    if st.startswith(want_prefix) and o.get('gestures'):
        print(st, o.get('gestures'), (o.get('texts') or [])[:2])
print('--- land ---')
for line in open('work/out/confirm.jsonl', encoding='utf-8'):
    o = json.loads(line)
    if o.get('step') == 'land-check':
        print(o.get('target'), o.get('method'), o.get('ok'), (o.get('texts') or [])[:3], o.get('highlight'))
print('--- effects window ---')
for line in open('work/out/effects.jsonl', encoding='utf-8'):
    o = json.loads(line)
    if o.get('step') == 'window':
        print(o.get('label'), o.get('armNs'), o.get('drainNs'), o.get('crc'), o.get('named'))
