# Hash the brief, the compared inputs and sources, and every file under work/ except the manifest.
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parents[2]

def sha(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

def rel(path):
    return path.relative_to(root).as_posix()

inputs = [
    root / 'inputs' / '00_0100_50000020.decoded.bin',
    root / 'inputs' / '02_0106_458c0020.decoded.bin',
]
sources = [
    root / 'ref/tasks/T2-cell-ownership/decision.md',
    root / 'ref/tasks/T2b-cell-ownership-gaps/decision.md',
    root / 'ref/tasks/T2-cell-ownership/run-20261117-220544/work/result.md',
    root / 'ref/tasks/T2-cell-ownership/run-20261117-220544/work/out/af-profile-fields-v1.txt',
    root / 'ref/tasks/T2-cell-ownership/run-20261117-220544/work/out/c1-cycle-v21.txt',
    root / 'ref/tasks/T2-cell-ownership/run-20261117-220544/work/scripts/own_5b82_v21.mjs',
    root / 'ref/tasks/T2-cell-ownership/run-20261117-220544/work/out/listings-5b82-v2.txt',
    root / 'ref/analysis/decompiled-main/functions/6041937f.c',
    root / 'ref/analysis/decompiled-main/functions/60063431.c',
    root / 'ref/analysis/decompiled-main/functions/6006398b.c',
    root / 'ref/analysis/decompiled-main/functions/60063567.c',
    root / 'ref/tasks/T15-afon-persistence-stage/decision-run10.md',
    root / 'ref/tasks/T15-afon-persistence-stage/decision-owner-art.md',
    root / 'ref/tasks/T15-afon-persistence-stage/decision-close.md',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json',
    root / 'ref/analysis/review/setting-name-candidates.json',
    root / 'om-emu/emu/src/fw/models.mjs',
]
brief = root / 'brief.md'
out_root = root / 'work'
manifest_path = out_root / 'evidence-manifest.json'
outputs = []
for path in sorted(out_root.rglob('*')):
    if not path.is_file():
        continue
    if path.resolve() == manifest_path.resolve():
        continue
    outputs.append({'path': rel(path), 'sha256': sha(path), 'bytes': path.stat().st_size})

doc = {
    'task': 'T16',
    'brief_sha256': sha(brief),
    'inputs': [{'path': rel(p), 'sha256': sha(p)} for p in inputs],
    'sources': [{'path': rel(p), 'sha256': sha(p)} for p in sources],
    'outputs': outputs,
    'commands': [
        'python -I work/scripts/scan_editors_v1.py',
        'python -I work/scripts/extract_profile_a.py',
        'node26 work/scripts/probe_v1.mjs dry om-emu',
        'node26 work/scripts/probe_v1.mjs discover om-emu',
        'node26 work/scripts/probe_v1.mjs effect om-emu',
        'node26 work/scripts/probe_v1.mjs color om-emu',
        'node26 work/scripts/probe_v1.mjs commit om-emu',
        'node26 work/scripts/probe_v1.mjs trial om-emu',
        'python -I work/scripts/build_manifest.py',
    ],
    'tool_versions': {'node26': 'v26.12.1', 'python': '3.12.7'},
}
manifest_path.write_text(json.dumps(doc, indent=2), encoding='utf-8')
print('outputs', len(outputs), 'bytes', manifest_path.stat().st_size)
