# Count key commits, indexed sets, and mapped-setter hits for the three UI ids.
import json
import sys

path = sys.argv[1]
commits = 0
sets = 0
mapped = 0
hits = 0
getter_interesting = 0
for line in open(path, encoding='utf-8'):
    o = json.loads(line)
    c = o.get('commit') or {}
    commits += len(c.get('rows') or [])
    s = (o.get('setters') or {}).get('indexed') or {}
    sets += len(s.get('rows') or [])
    m = (o.get('setters') or {}).get('mapped') or {}
    mapped += len(m.get('interesting') or [])
    w = o.get('writes') or {}
    h = w.get('hits')
    if isinstance(h, list):
        hits += len(h)
    elif isinstance(h, dict):
        hits += h.get('n') or 0
    g = o.get('getter') or {}
    by = g.get('byId') or {}
    for k, v in by.items():
        getter_interesting += len(v.get('fresh') or [])
print(json.dumps({'file': path, 'keyCommits': commits, 'keySets': sets, 'mappedInteresting': mapped, 'rangeHits': hits, 'getterFresh': getter_interesting}))
