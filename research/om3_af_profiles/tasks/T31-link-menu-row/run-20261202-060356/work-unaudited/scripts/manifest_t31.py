# Hash the T31 inputs, sources, and outputs. The manifest file is not an entry in itself.
import hashlib
import json
import platform
import sys
from pathlib import Path

ROOT = Path('.').resolve()

def sha(path):
    h = hashlib.sha256()
    data = path.read_bytes()
    h.update(data)
    return h.hexdigest(), len(data)

def rel(p):
    return str(p).replace('\\', '/')

inputs = [
    'brief.md',
    'inputs/00_0100_50000020.decoded.bin',
    'inputs/02_0106_458c0020.decoded.bin',
    'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
]
sources = [
    'TASK.md',
    'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
    'ref/tasks/T30-v29-harness/dev/codec_v4.mjs',
    'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-design.md',
    'ref/tasks/T19-settings-export-import/decision.md',
    'ref/tasks/T21-reenable-and-tail-reset/decision.md',
    'ref/analysis/decompiled-main/functions/60405865.c',
    'ref/analysis/decompiled-main/functions/604058bc.c',
    'ref/analysis/decompiled-main/functions/60419696.c',
    'ref/analysis/decompiled-main/functions/61203696.c',
    'ref/analysis/decompiled-main/functions/6124f4e5.c',
]
outputs = [
    'work/result.md',
    'work/out/row-recipe.md',
    'work/out/page27.md',
    'work/out/two-choice.md',
    'work/out/link-row.md',
    'work/out/donor.txt',
    'work/out/strings-verified.txt',
    'work/out/static-scan.txt',
    'work/out/page27-obs.json',
    'work/out/screens/page27-01-page27.png',
    'work/out/screens/session-01.jsonl',
    'work/out/cmd/01-command.txt',
    'work/out/cmd/01-stdout.txt',
    'work/out/cmd/01-stderr.txt',
    'work/out/cmd/01-exit.txt',
    'work/out/cmd/01-shell.txt',
    'work/out/cmd/starts.log',
    'work/out/cmd/ledger.md',
    'work/scripts/static_t31.py',
    'work/scripts/strings_t31.py',
    'work/scripts/strtable_t31.py',
    'work/scripts/donor_t31.py',
    'work/scripts/lang_t31.mjs',
    'work/scripts/t31.mjs',
    'work/scripts/manifest_t31.py',
]

# The placement claimed in link-row.md is stock FF, past a 418-record binding copy.
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
start = 0x60322730 - BASE
assert img[start:start + 328] == b'\xff' * 328, 'placement is not 328 FF bytes'
assert img[0x60320000 - BASE:0x60320000 - BASE + 12000] == b'\xff' * 12000
assert int.from_bytes(img[0x6031e92c - BASE:0x6031e92c - BASE + 2], 'little') != 0x3d70

def rows(paths, with_bytes):
    out = []
    for p in paths:
        digest, n = sha(ROOT / p)
        item = {'path': rel(p), 'sha256': digest}
        if with_bytes:
            item['bytes'] = n
        out.append(item)
    return out

doc = {
    'task': 'T31',
    'brief_sha256': sha(ROOT / 'brief.md')[0],
    'inputs': rows(inputs, False),
    'sources': rows(sources, False),
    'outputs': rows(outputs, True),
    'commands': [
        {'cmd': 'python -I work/scripts/static_t31.py', 'exit': 0},
        {'cmd': 'python -I work/scripts/strings_t31.py', 'exit': 0},
        {'cmd': 'python -I work/scripts/strtable_t31.py', 'exit': 1, 'note': 'first run, unmapped string-map address, before runZone'},
        {'cmd': 'python -I work/scripts/strtable_t31.py', 'exit': 0, 'note': 'E147 string map 0x61600e54'},
        {'cmd': 'python -I work/scripts/donor_t31.py', 'exit': 0},
        {'cmd': 'node26 work/scripts/t31.mjs 01', 'exit': 1, 'note': 'import failed before the resolve hook; no runZone'},
        {'cmd': 'node26 work/scripts/t31.mjs 01 --import-check', 'exit': 0, 'note': 'exits before starts.log and before runZone'},
        {'cmd': 'node26 work/scripts/t31.mjs 01', 'exit': 0, 'note': 'the one emulator session'},
        {'cmd': 'node26 --version', 'exit': 0},
    ],
    'tool_versions': {
        'node': 'v26.12.1',
        'python': platform.python_version(),
        'ghidra': 'not started',
    },
}
text = json.dumps(doc, indent=2) + '\n'
(ROOT / 'work/evidence-manifest.json').write_text(text, encoding='utf-8')
print('outputs', len(doc['outputs']), 'python', platform.python_version())
print('brief', doc['brief_sha256'])
print('image', doc['inputs'][1]['sha256'])
print('0101', doc['inputs'][3]['sha256'])
