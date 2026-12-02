import json, sys
for line in open(sys.argv[1], encoding='utf-8'):
    o = json.loads(line)
    if o.get('step') in ('adjust', 'shoot-base') and o.get('shot'):
        print(o.get('label') or o.get('target'), o['shot'], (o.get('texts') or [])[:8])
