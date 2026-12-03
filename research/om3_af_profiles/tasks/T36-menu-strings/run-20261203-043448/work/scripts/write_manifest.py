# Hash the brief, both resource blocks, the main image, compared sources, and every file under work/.
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path('.').resolve()

def sha(p: Path):
    h = hashlib.sha256()
    with p.open('rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

def rel(p: Path):
    try:
        return p.relative_to(ROOT).as_posix()
    except ValueError:
        return str(p)

inputs = [
    ROOT / 'inputs/00_0100_50000020.decoded.bin',
    ROOT / 'inputs/02_0106_458c0020.decoded.bin',
    ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
]
sources = [
    ROOT / 'brief.md',
    ROOT / 'TASK.md',
    ROOT / 'templates/result.md',
    ROOT / 'ref/tasks/OWNER-2026-12-03/decision-owner.md',
    ROOT / 'ref/tasks/T31-link-menu-row/decision.md',
    ROOT / 'ref/tasks/T31-link-menu-row/run-20261202-172509/work/out/strings-verified.txt',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-help.md',
    ROOT / 'ref/tasks/T26-image-tail-past-section-10/decision.md',
    ROOT / 'ref/tasks/T30-v29-harness/v29/session_v6.mjs',
    ROOT / 'ref/tasks/T30-v29-harness/v29/check/qm_row_v2.mjs',
    ROOT / 'ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/out/overlay-changed-bytes.csv',
    ROOT / 'om-emu/docs/firmware-container.md',
    ROOT / 'om-emu/docs/om1-text-spec.md',
    ROOT / 'om-emu/emu/src/fw/olyfw.mjs',
    ROOT / 'om-emu/emu/src/lab/resources.mjs',
    ROOT / 'ref/analysis/decompiled-main/functions/610f56a6.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610f56bd.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610e1bc4.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610e1694.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610cb9e2.c',
    ROOT / 'ref/analysis/decompiled-main/functions/601d6ef3.c',
    ROOT / 'ref/analysis/decompiled-main/functions/6129fe16.c',
    ROOT / 'ref/analysis/decompiled-main/functions/6129ff76.c',
]

missing = [str(p) for p in inputs + sources if not p.is_file()]
if missing:
    print('MISSING', *missing, sep='\n')
    sys.exit(1)

out_files = []
for p in sorted((ROOT / 'work').rglob('*')):
    if p.is_file() and p.name != 'evidence-manifest.json':
        out_files.append(p)

node = 'v26.12.1'  # node26 -v, this task. The script host does not resolve node26.
py = sys.version.split()[0]

doc = {
    'task': 'T36-menu-strings',
    'brief_sha256': sha(ROOT / 'brief.md'),
    'inputs': [{'path': rel(p), 'sha256': sha(p)} for p in inputs],
    'sources': [{'path': rel(p), 'sha256': sha(p)} for p in sources],
    'outputs': [{'path': rel(p), 'sha256': sha(p), 'bytes': p.stat().st_size} for p in out_files],
    'commands': [
        'python -I work/scripts/static_t36.py',
        'python -I work/scripts/static_t36b.py',
        'python -I work/scripts/static_t36c.py',
        'node26 work/scripts/t36.mjs 01',
        'node26 work/scripts/t36.mjs 02',
        'python -I work/scripts/static_t36d.py',
        'python -I work/scripts/write_manifest.py',
    ],
    'tool_versions': {
        'node26': node,
        'python': py,
    },
}

dest = ROOT / 'work' / 'evidence-manifest.json'
dest.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8')
print('outputs', len(out_files), 'sources', len(sources), 'brief', doc['brief_sha256'][:16])
