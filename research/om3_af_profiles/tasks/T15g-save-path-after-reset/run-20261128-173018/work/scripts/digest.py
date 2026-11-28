# Compact the traced screens for the save-path write-up. Starts no emulator.
import json
from pathlib import Path

root = Path('work/out')

def load(name):
    rows = []
    p = root / name / 'screens.jsonl'
    for line in p.read_text(encoding='utf-8').splitlines():
        if line.strip():
            rows.append(json.loads(line))
    return rows

def mem(m):
    if not m:
        return None
    mirrors = m.get('mirrors') or {}
    def h(k):
        s = (mirrors.get(k) or {}).get('sha256')
        return s[:16] if s else None
    saves = m.get('saves') or []
    hits = (m.get('firmwareReads') or {}).get('hits') or []
    return {
        'tab': m.get('tab'),
        'page': m.get('page'),
        'M': h('M'),
        'E': h('E'),
        'nsaves': len(saves),
        'saves': [{'store': e.get('store'), 'posted': e.get('posted'), 'status': e.get('status')} for e in saves],
        'hitKinds': sorted({(h.get('sid'), h.get('kind'), h.get('value') is None) for h in hits}),
    }

def lists(s):
    out = []
    for L in (s or {}).get('lists') or []:
        out.append({
            'x': L.get('x'), 'y': L.get('y'), 'n': L.get('n'),
            'cursor': L.get('cursor'), 'cursorText': L.get('cursorText'),
        })
    return out

def brief(o):
    s = o.get('screen') or {}
    return {
        'op': o.get('op'),
        'key': o.get('key'),
        'dir': o.get('dir'),
        'press': o.get('press'),
        'phase': o.get('phase'),
        'title': s.get('title'),
        'highlight': s.get('highlight'),
        'texts': s.get('texts'),
        'place': s.get('place'),
        'cursorX': s.get('cursorX'),
        'cursorText': s.get('cursorText'),
        'lists': lists(s),
        'memory': mem(o.get('memory')),
    }

def settled(rows):
    out = []
    for o in rows:
        op = o.get('op') or ''
        if op.endswith('-up') or '-sv-cp' in op:
            out.append(brief(o))
    return out

def eq(a, b):
    if a is None or b is None:
        return {'missing': True}
    return {
        'title': a['title'] == b['title'],
        'highlight': a['highlight'] == b['highlight'],
        'texts': a['texts'] == b['texts'],
        'aTitle': a['title'], 'bTitle': b['title'],
        'aHl': a['highlight'], 'bHl': b['highlight'],
    }

pao = {r['op']: r for r in settled(load('pao'))}
pk2 = {r['op']: r for r in settled(load('pk2'))}
pas = {r['op']: r for r in settled(load('pas'))}

pairs = []
for i in range(20):
    pairs.append((f'pao-sv-left{i}-up', f'pk2-sv-left{i}-up'))
pairs.append(('pao-sv-menu-up', 'pk2-sv-menu-up'))
for n in (1, 2, 3, 4):
    pairs.append((f'pao-sv-cp{n}', f'pk2-sv-cp{n}'))
shift = [('pao-sv-left4-up', 'pk2-sv-menu-up')]
for i in range(15):
    shift.append((f'pao-sv-left{5+i}-up', f'pk2-sv-left{i}-up'))
ctrl = []
for key in ['menu-up'] + [f'left{i}-up' for i in range(20)] + [f'cp{n}' for n in (1, 2, 3, 4)]:
    a = pk2.get('pk2-sv-' + key)
    b = pas.get('pas-sv-' + key)
    ctrl.append({'key': key, **eq(a, b)})

trial_rows = [brief(o) for o in load('trial')]
seek = [r for r in trial_rows if r['op'] == 'trial-seek' and r['phase'] == 'before']
nav = [r for r in trial_rows if r['op'] and r['op'].startswith('pao-sv-')]

def by_suffix(rows, suf):
    hits = [r for r in rows if r['op'] and r['op'].endswith(suf)]
    return hits[-1] if hits else None

pk2_all = settled(load('pk2'))
arrival = next((r for r in seek if r['title'] == '2.AF'), None)
cmp_arrival = {
    'vs_cp1': eq(arrival, pk2.get('pk2-sv-cp1')),
    'vs_left19': eq(arrival, pk2.get('pk2-sv-left19-up')),
    'press': None if not arrival else arrival['press'],
}
nav_cmp = []
for r in nav:
    suf = r['op'].split('-sv-', 1)[-1]
    nav_cmp.append({'op': r['op'], 'suf': suf, **eq(r, pk2.get('pk2-sv-' + suf)),
                    'title': r['title'], 'highlight': r['highlight']})

def track(name):
    seen = []
    prev = None
    for o in load(name):
        m = mem(o.get('memory'))
        if not m:
            continue
        sig = (m['tab'], m['page'], m['M'], m['E'], m['nsaves'])
        if sig != prev:
            seen.append({'op': o.get('op'), 'press': o.get('press'), 'phase': o.get('phase'), **m})
            prev = sig
    return seen

digest = {
    'pao': settled(load('pao')),
    'pk2': settled(load('pk2')),
    'pas': settled(load('pas')),
    'ctrl': ctrl,
    'shift': [{'a': a, 'b': b, **eq(pao.get(a), pk2.get(b))} for a, b in shift],
    'sameIndex': [{'a': a, 'b': b, **eq(pao.get(a), pk2.get(b))} for a, b in pairs if a.startswith('pao-sv-left') or a.startswith('pao-sv-cp') or a.endswith('menu-up')],
    'trialSeek': [{k: r[k] for k in ('press', 'title', 'highlight', 'place', 'cursorX', 'lists', 'memory')} for r in seek],
    'trialArrival': cmp_arrival,
    'trialNav': nav_cmp,
    'memory': {n: track(n) for n in ('pao', 'pk2', 'pas', 'trial')},
}
# drop bulky texts from trialSeek; keep texts on the settled session rows
out = root / 'screen-digest.json'
out.write_text(json.dumps(digest, ensure_ascii=False, indent=1), encoding='utf-8')
print('pao', len(digest['pao']), 'pk2', len(digest['pk2']), 'pas', len(digest['pas']))
print('ctrl mismatches', [c['key'] for c in ctrl if not (c.get('title') and c.get('highlight') and c.get('texts'))])
print('shift mismatches', [(s['a'], s['title'], s['highlight'], s['texts']) for s in digest['shift'] if not (s.get('title') and s.get('highlight') and s.get('texts'))])
print('arrival', cmp_arrival)
print('nav mismatches', [(n['op'], n.get('title'), n.get('highlight'), n.get('texts'), n.get('aTitle'), n.get('bTitle'), n.get('aHl'), n.get('bHl')) for n in nav_cmp if not (n.get('title') and n.get('highlight') and n.get('texts'))])
print('memory changes')
for n, rows in digest['memory'].items():
    print(' ', n, len(rows))
    for r in rows:
        print('   ', r['op'], r.get('press'), r['tab'], r['page'], r['M'], r['E'], 'saves', r['nsaves'])
