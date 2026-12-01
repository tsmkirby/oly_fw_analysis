# Hash the brief, the compared sources, and the work outputs. Writes work/evidence-manifest.json.
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path('.')
OUT = Path('work/evidence-manifest.json')

SOURCES = [
    'brief.md',
    'ref/tasks/T22-native-layout-pass/run-20261130-221205-review/review.md',
    'TASK.md',
    'templates/result.md',
    'ref/PROJECT-STATE.md',
    'ref/HARDWARE-STAGE0-RECORD.md',
    'ref/HARDWARE-STAGE1-2-LOG.md',
    'ref/tasks/T4-afon-packaging/decision.md',
    'ref/tasks/T4b-afon-boot-order/decision.md',
    'ref/tasks/T15-afon-persistence-stage/decision-close.md',
    'ref/tasks/T17-custom-zones-and-step/decision.md',
    'ref/tasks/T18-afon-outside-window-reads/decision.md',
    'ref/tasks/T19-settings-export-import/decision.md',
    'ref/tasks/T20-new-key-feasibility/decision.md',
    'ref/tasks/T21-reenable-and-tail-reset/run-20261130-161124/work/result.md',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs',
    'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
    'ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs',
    'ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv',
    'ref/analysis/button-af/readiness/om-emu-af-acceptance1/proposed-changed-bytes.csv',
    'ref/analysis/button-af/readiness/task-context-placement1/proposed-changed-bytes.csv',
    'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-design.md',
    'ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging.md',
    'ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/scripts/build_overlay_v2.py',
    'ref/analysis/button-af/readiness/t3-afon-zone-row/README.md',
    'ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/README.md',
    'ref/analysis/button-af/readiness/t4-afon-packaging/README.md',
    'ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging-c1.md',
    'ref/analysis/button-af/readiness/t4-afon-packaging/out/listings/head.txt',
    'ref/analysis/button-af/readiness/t4b-afon-boot-order/README.md',
    'ref/analysis/button-af/readiness/t5-afon-button-handoff/README.md',
    'ref/analysis/button-af/readiness/t6-afon-target-size-position/README.md',
    'ref/analysis/button-af/readiness/t7-orientation-producer/README.md',
    'ref/analysis/button-af/readiness/t8d-afon-target-record/README.md',
    'ref/analysis/button-af/readiness/t9d-afon-display-size/README.md',
    'ref/analysis/button-af/readiness/t10b-afon-profile-codec/README.md',
    'ref/analysis/button-af/readiness/consolidated-installer5/live-profile-relocation-map.txt',
]

INPUTS = [
    'inputs/00_0100_50000020.decoded.bin',
    'inputs/02_0106_458c0020.decoded.bin',
]


def sha(path):
    h = hashlib.sha256()
    data = Path(path).read_bytes()
    h.update(data)
    return h.hexdigest(), len(data)


def entry(path, with_bytes=False):
    digest, n = sha(path)
    row = {'path': path.replace('\\', '/'), 'sha256': digest}
    if with_bytes:
        row['bytes'] = n
    return row


missing = [p for p in SOURCES + INPUTS if not Path(p).is_file()]
if missing:
    raise SystemExit('missing: ' + ', '.join(missing))

outputs = []
for p in sorted(Path('work').rglob('*')):
    if not p.is_file():
        continue
    if p.name == 'evidence-manifest.json':
        continue
    outputs.append(entry(str(p), with_bytes=True))

doc = {
    'task': 'T22-native-layout-pass',
    'brief_version': '2026-11-30',
    'brief_sha256': sha('brief.md')[0],
    'inputs': [entry(p, with_bytes=True) for p in INPUTS],
    'sources': [entry(p) for p in SOURCES],
    'outputs': outputs,
    'commands': [
        'python -I work/scripts/measure_layout.py  (first run exit 1: unquoted CSV split)',
        'python -I work/scripts/measure_layout.py',
        'python -I work/scripts/measure_layout.py',
        'python -I -c  (text in work/out/cmd/profile-read.cmd.txt)',
        'python -I -c  (text in work/out/cmd/sites.cmd.txt)',
        'python -I work/scripts/measure_r2.py',
        'python -I work/scripts/measure_r2.py',
        'python -I work/scripts/measure_r2.py',
        'python -I work/scripts/write_manifest.py',
    ],
    'tool_versions': {
        'python': sys.version.replace('\n', ' '),
        'ghidra': 'not used',
        'node26': 'not used',
    },
}
OUT.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8')
print(f'wrote {OUT} sources {len(doc["sources"])} outputs {len(doc["outputs"])}')
