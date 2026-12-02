# Compare om-emu and om-emu-touch. No emulator import.
# Usage: python -I work/scripts/diff_trees.py
import hashlib
import os
from pathlib import Path

ROOT = Path('.').resolve()
A = ROOT / 'om-emu'
B = ROOT / 'om-emu-touch'
SKIP = {'.git', 'node_modules', '__pycache__'}


def files(root):
    out = {}
    for dirpath, dirnames, names in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP]
        for name in names:
            p = Path(dirpath) / name
            rel = p.relative_to(root).as_posix()
            h = hashlib.sha256(p.read_bytes()).hexdigest()
            out[rel] = (h, p.stat().st_size)
    return out


def main():
    fa, fb = files(A), files(B)
    only_a = sorted(set(fa) - set(fb))
    only_b = sorted(set(fb) - set(fa))
    changed = sorted(k for k in set(fa) & set(fb) if fa[k][0] != fb[k][0])
    lines = [
        f'om-emu files {len(fa)}',
        f'om-emu-touch files {len(fb)}',
        f'only in om-emu {len(only_a)}',
        f'only in om-emu-touch {len(only_b)}',
        f'content differs {len(changed)}',
        '',
    ]
    for label, rows in (('only-a', only_a), ('only-b', only_b)):
        for rel in rows:
            lines.append(f'{label}\t{rel}')
    lines.append('')
    for rel in changed:
        lines.append(f'diff\t{rel}\tom-emu {fa[rel][1]} {fa[rel][0]}\tom-emu-touch {fb[rel][1]} {fb[rel][0]}')
    text = '\n'.join(lines) + '\n'
    dest = ROOT / 'work' / 'out' / 'tree-diff.txt'
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(text, encoding='utf-8', newline='\n')
    print(text, end='')


if __name__ == '__main__':
    main()
