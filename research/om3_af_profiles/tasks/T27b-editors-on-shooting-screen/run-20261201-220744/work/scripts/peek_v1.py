# Print selected jsonl steps. Not an emulator start.
import json
import sys

path, kind = sys.argv[1], sys.argv[2]
want = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else None
for line in open(path, encoding='utf-8'):
    o = json.loads(line)
    st = o.get('step') or ''
    if want and st not in want and not any(st.startswith(w) for w in want if w.endswith('*')):
        if kind == 'exact' or st not in want:
            if not (want and any(st.startswith(w[:-1]) for w in want if w.endswith('*'))):
                continue
    if kind == 'effects' and st not in (
        'window', 'reopen-check', 'done', 'fatal', 'tile-list', 'seek-miss', 'surface',
        'effects-key', 'tile-result', 'tile-key', 'effects-not-open', 'entry-attempt',
    ):
        continue
    gui = (o.get('gui') or {}).get('name') or ''
    if '/' in gui:
        gui = gui.split('/')[-1]
    texts = (o.get('texts') or [])[:5]
    bits = [st, str(o.get('target') or o.get('label') or ''), str(o.get('screen')), gui, str(texts)]
    if o.get('key'):
        bits.append('key=' + str(o.get('key')))
    if o.get('i') is not None:
        bits.append('i=' + str(o.get('i')))
    if o.get('candidate'):
        bits.append('cand=' + str(o.get('candidate')))
    if o.get('gestures'):
        bits.append('g=' + str(o.get('gestures')))
    if o.get('planc'):
        bits.append('PLANC')
    if o.get('n') is not None and st == 'tile-list':
        bits.append('n=' + str(o.get('n')))
        bits.append(str([(t.get('x'), t.get('y'), t.get('kind')) for t in (o.get('tiles') or [])]))
    if st == 'window':
        gt = o.get('getterTotals') or {}
        bits.append('getter=' + json.dumps(gt)[:500])
        bits.append('crc=' + str(o.get('crc')))
        bits.append('named=' + str(o.get('named')))
    if st == 'reopen-check':
        bits.append('unnamedOk=' + str(o.get('unnamedOk')))
        bits.append('crc=' + str(o.get('crc')))
    print(' | '.join(bits))
