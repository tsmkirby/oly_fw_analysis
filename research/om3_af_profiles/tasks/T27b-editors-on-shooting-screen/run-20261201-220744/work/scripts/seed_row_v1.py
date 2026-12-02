import json
n = 0
for line in open('work/out/seed.jsonl', encoding='utf-8'):
    o = json.loads(line)
    rows = ((o.get('commit') or {}).get('rows')) or []
    if rows:
        print('step', o.get('step'), 'n', len(rows))
        print(json.dumps(rows[0])[:800])
        n += 1
        if n >= 1:
            break
print('--- indexed ---')
n = 0
for line in open('work/out/seed.jsonl', encoding='utf-8'):
    o = json.loads(line)
    rows = (((o.get('setters') or {}).get('indexed') or {}).get('rows')) or []
    if rows:
        print('step', o.get('step'), 'n', len(rows))
        print(json.dumps(rows[0])[:800])
        break
