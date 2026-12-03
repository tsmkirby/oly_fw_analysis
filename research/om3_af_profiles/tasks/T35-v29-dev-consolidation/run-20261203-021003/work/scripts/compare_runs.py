"""Compare this run's outputs with the T30 reference files. Read-only."""
import json
import pathlib
import re

root = pathlib.Path('.')
out = root / 'work' / 'out'
ref = root / 'ref' / 'tasks' / 'T30-v29-harness'

def load_steps(p):
    return json.loads(pathlib.Path(p).read_text(encoding='utf-8'))

def diff_steps(a, b, label):
    lines = [f'## {label} count ours {len(a)} ref {len(b)}']
    n = max(len(a), len(b))
    diffs = 0
    for i in range(n):
        if i >= len(a) or i >= len(b):
            diffs += 1
            lines.append(f'  index {i} length mismatch')
            continue
        if a[i] != b[i]:
            diffs += 1
            keys = sorted(set(a[i]) | set(b[i]))
            bits = []
            for k in keys:
                if a[i].get(k) != b[i].get(k):
                    bits.append(f'{k}: ours {a[i].get(k)!r} ref {b[i].get(k)!r}')
            lines.append(f'  [{i}] id ours {a[i].get("id")!r} ref {b[i].get("id")!r} ' + '; '.join(bits))
    if diffs == 0:
        lines.append('  no differences')
    return lines

pairs = [
    ('q01', out / 'qm' / 'q01-cand' / 'qm-steps.json', ref / 'dev' / 't34fix' / 'out' / 'q60-cand' / 'qm-steps.json'),
    ('q02', out / 'qm' / 'q02-cand' / 'qm-steps.json', ref / 'dev' / 't34fix' / 'out' / 'q61-cand' / 'qm-steps.json'),
    ('q03', out / 'qm' / 'q03-cand' / 'qm-steps.json', ref / 'dev' / 't34fix' / 'out' / 'q62-cand' / 'qm-steps.json'),
]
report = []
for name, ours, refp in pairs:
    report.extend(diff_steps(load_steps(ours), load_steps(refp), f'{name} vs {refp.name} parent {refp.parent.name}'))

def grab(path, prefix):
    hits = []
    for line in pathlib.Path(path).read_text(encoding='utf-8', errors='replace').splitlines():
        if line.startswith(prefix):
            hits.append(line)
    return hits

report.append('## row lines')
for n, tag in [('05', 'r04'), ('06', 'r05')]:
    report.append(f'### {tag}')
    for prefix in ('PROBE ', 'RELOAD ', 'ROW ', 'QMSAVE ', 'SCAN '):
        for line in grab(out / 'cmd' / f'{n}-stdout.txt', prefix):
            report.append(line)

report.append('## reference row')
for name in ('knoseed', 'kseed', 's2'):
    report.append(f'### {name}')
    report.append((ref / 'dev' / 'row' / 'r2' / 'out' / name / 'result.txt').read_text(encoding='utf-8'))

def qm_events(text):
    events = []
    for m in re.finditer(r'\{[^\n]*"step": "qm-move(?:-linked)?"[^\n]*\}', text):
        events.append(m.group(0))
    # session emit is one JSON object per line
    for line in text.splitlines():
        if '"step":"qm-move"' in line or '"step": "qm-move"' in line:
            try:
                obj = json.loads(line)
            except json.JSONDecodeError:
                continue
            if str(obj.get('step', '')).startswith('qm-move'):
                events.append(json.dumps({k: obj.get(k) for k in ('step', 'bank', 'from', 'to', 'stepXY')}, separators=(',', ':')))
    # unique preserve order from the json path
    return events

report.append('## q06 qm-move lines extracted')
text = (out / 'cmd' / '07-stdout.txt').read_text(encoding='utf-8', errors='replace')
seen = []
for line in text.splitlines():
    if 'qm-move' not in line:
        continue
    try:
        obj = json.loads(line)
    except json.JSONDecodeError:
        report.append('NONJSON ' + line[:300])
        continue
    if str(obj.get('step', '')).startswith('qm-move'):
        slim = {k: obj.get(k) for k in ('step', 'bank', 'from', 'to', 'stepXY')}
        seen.append(slim)
        report.append(json.dumps(slim, separators=(',', ':')))
report.append('## q72 reference')
report.append((ref / 'dev' / 't34fix' / 'out' / 'q72-cand' / 'qm-moves.txt').read_text(encoding='utf-8'))

ref_moves = []
for line in (ref / 'dev' / 't34fix' / 'out' / 'q72-cand' / 'qm-moves.txt').read_text(encoding='utf-8').splitlines():
    if not line.strip():
        continue
    # the file is a fragment, wrap it
    ref_moves.append(json.loads('{' + line + '}'))
report.append(f'## move compare count ours {len(seen)} ref {len(ref_moves)}')
for i in range(max(len(seen), len(ref_moves))):
    a = seen[i] if i < len(seen) else None
    b = ref_moves[i] if i < len(ref_moves) else None
    report.append(f'  [{i}] {"SAME" if a == b else "DIFF"} ours {a} ref {b}')

# QM stdout lines vs files
report.append('## QM stdout vs json file')
for n, cap in [('02', 'q01'), ('03', 'q02'), ('04', 'q03')]:
    lines = []
    for line in (out / 'cmd' / f'{n}-stdout.txt').read_text(encoding='utf-8').splitlines():
        if line.startswith('QM '):
            lines.append(json.loads(line[3:]))
    file_steps = load_steps(out / 'qm' / f'{cap}-cand' / 'qm-steps.json')
    report.append(f'{cap} stdout QM {len(lines)} file {len(file_steps)} equal {lines == file_steps}')

text_out = '\n'.join(report) + '\n'
(out / 'compare-draft.txt').write_text(text_out, encoding='utf-8')
print(text_out)
