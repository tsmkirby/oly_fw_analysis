# Hash the brief, the resource blocks, the compared sources, and every file under work/.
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
    ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin',
    ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
]
sources = [
    ROOT / 'brief.md',
    ROOT / 'TASK.md',
    ROOT / 'templates/result.md',
    ROOT / 'ref/tasks/T36-menu-strings/decision.md',
    ROOT / 'ref/tasks/T32-free-chooser-editor-id/decision.md',
    ROOT / 'ref/tasks/T31-link-menu-row/decision.md',
    ROOT / 'ref/tasks/T3h-afon-zone-faces/decision.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-design.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-help.md',
    ROOT / 'ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging.md',
    ROOT / 'ref/tasks/T30-v29-harness/v29/session_v6.mjs',
    ROOT / 'ref/tasks/T30-v29-harness/v29/check/qm_row_v2.mjs',
    ROOT / 'ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/out/overlay-changed-bytes.csv',
    ROOT / 'ref/analysis/decompiled-main/functions/611f7f01.c',
    ROOT / 'ref/analysis/decompiled-main/functions/611c782f.c',
    ROOT / 'ref/analysis/decompiled-main/functions/611c85b5.c',
    ROOT / 'ref/analysis/decompiled-main/functions/611c8567.c',
    ROOT / 'ref/analysis/decompiled-main/functions/6128b0fd.c',
    ROOT / 'ref/analysis/decompiled-main/functions/6128ab86.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610e1694.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610e1bc4.c',
    ROOT / 'ref/analysis/decompiled-main/functions/610f56a6.c',
]

missing = [str(p) for p in inputs + sources if not p.is_file()]
if missing:
    print('MISSING', *missing, sep='\n')
    sys.exit(1)

out_files = []
for p in sorted((ROOT / 'work').rglob('*')):
    if p.is_file() and p.name != 'evidence-manifest.json':
        out_files.append(p)

doc = {
    'task': 'T37-chooser-title',
    'brief_sha256': sha(ROOT / 'brief.md'),
    'inputs': [{'path': rel(p), 'sha256': sha(p)} for p in inputs],
    'sources': [{'path': rel(p), 'sha256': sha(p)} for p in sources],
    'outputs': [{'path': rel(p), 'sha256': sha(p), 'bytes': p.stat().st_size} for p in out_files],
    'commands': [
        'python -I work/scripts/static_face.py',
        'tools\\bin\\run-ghidra.cmd -postScript T37List.java -log work\\out\\cmd\\ghidra-t37.log',
        'node26 work/scripts/t37.mjs 01',
        'tools\\bin\\run-ghidra.cmd -postScript T37Kind.java -log work\\out\\cmd\\ghidra-t37-kind.log',
        'python -I work/scripts/static_extra.py',
        'python -I work/scripts/write_manifest.py',
    ],
    'tool_versions': {
        'node26': 'v26.12.1',
        'python': '3.12.7',
        'java': '25.0.5+8',
        'ghidra': '12.2_PUBLIC',
    },
}

dest = ROOT / 'work' / 'evidence-manifest.json'
dest.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8')
print('outputs', len(out_files), 'sources', len(sources), 'brief', doc['brief_sha256'])
