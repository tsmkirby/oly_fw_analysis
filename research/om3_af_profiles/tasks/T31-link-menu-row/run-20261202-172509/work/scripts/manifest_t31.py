# Hash the T31 inputs, sources, and outputs. The manifest file is not an entry in itself.
import hashlib
import json
import platform
from pathlib import Path

ROOT = Path('.').resolve()

def sha(path):
    data = path.read_bytes()
    return hashlib.sha256(data).hexdigest(), len(data)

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
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/table_v2.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/check_table_v3.mjs',
    'ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs',
    'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs',
    'ref/tasks/T30-v29-harness/dev/codec_v4.mjs',
    'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-design.md',
    'ref/analysis/button-af/AFON-MENU-RESEARCH.md',
    'ref/tasks/T19-settings-export-import/decision.md',
    'ref/tasks/T21-reenable-and-tail-reset/decision.md',
    'ref/analysis/decompiled-main/functions/60405865.c',
    'ref/analysis/decompiled-main/functions/604058bc.c',
    'ref/analysis/decompiled-main/functions/60419696.c',
    'ref/analysis/decompiled-main/functions/61203696.c',
    'ref/analysis/decompiled-main/functions/6124f4e5.c',
    'om-emu/emu/checks/lib/env.mjs',
    'om-emu/emu/src/fw/model.mjs',
    'om-emu/emu/src/lab/player.mjs',
    'om-emu/emu/src/lab/play.mjs',
    'om-emu/emu/scenarios/session_replay.mjs',
    'om-emu/emu/src/lab/menuwalk.mjs',
    'om-emu/emu/checks/lib/png.mjs',
    'om-emu/emu/src/lab/display.mjs',
    'om-emu/emu/host/nvram.mjs',
    'om-emu/emu/src/core/cpu.mjs',
    'om-emu/emu/src/core/interp.mjs',
    'om-emu/emu/src/lab/menu.mjs',
    'om-emu/emu/src/lab/nvramdoc.mjs',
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
    'work/scripts/strtable_t31.py',
    'work/scripts/donor_t31.py',
    'work/scripts/t31.mjs',
    'work/scripts/manifest_t31.py',
]

# Drop a path that was listed by habit and does not exist.
outputs = [p for p in outputs if (ROOT / p).is_file()]

img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE = 0x60021020
start = 0x60322730 - BASE
assert img[start:start + 328] == b'\xff' * 328, 'placement is not 328 FF bytes'
stdout = (ROOT / 'work/out/cmd/01-stdout.txt').read_bytes()
session = (ROOT / 'work/out/screens/session-01.jsonl').read_bytes()
assert stdout == session, 'stdout and session jsonl differ'
assert (ROOT / 'work/out/cmd/01-exit.txt').read_text(encoding='utf-8').strip() == '0'
assert (ROOT / 'work/out/cmd/starts.log').read_text(encoding='utf-8').strip() == '01 cand'

def rows(paths, with_bytes):
    out = []
    for p in paths:
        digest, n = sha(ROOT / p)
        item = {'path': rel(p), 'sha256': digest}
        if with_bytes:
            item['bytes'] = n
        out.append(item)
    return out

node_version = 'v26.12.1'  # node26 --version, this run
doc = {
    'task': 'T31',
    'brief_sha256': sha(ROOT / 'brief.md')[0],
    'inputs': rows(inputs, False),
    'sources': rows(sources, False),
    'outputs': rows(outputs, True),
    'commands': [
        {'cmd': 'python -I work/scripts/static_t31.py', 'exit': 0},
        {'cmd': 'python -I work/scripts/strtable_t31.py', 'exit': 0},
        {'cmd': 'python -I work/scripts/strtable_t31.py', 'exit': 0, 'note': 'second run, adds Reset and Hold'},
        {'cmd': 'python -I work/scripts/donor_t31.py', 'exit': 1, 'note': 'zone-list decode walked past a kind-12 record; donor.txt rewritten by the next run'},
        {'cmd': 'python -I work/scripts/donor_t31.py', 'exit': 0},
        {'cmd': 'node26 work/scripts/t31.mjs 01 --import-check', 'exit': 0, 'note': 'exits before starts.log and before runZone'},
        {'cmd': 'node26 work/scripts/t31.mjs 01', 'exit': 0, 'note': 'the one emulator session'},
        {'cmd': 'node26 --version', 'exit': 0},
    ],
    'tool_versions': {
        'node': node_version,
        'python': platform.python_version(),
        'ghidra': 'not started',
    },
}
text = json.dumps(doc, indent=2) + '\n'
(ROOT / 'work/evidence-manifest.json').write_text(text, encoding='utf-8')
print('outputs', len(doc['outputs']), 'sources', len(doc['sources']))
print('node', doc['tool_versions']['node'], 'python', doc['tool_versions']['python'])
print('brief', doc['brief_sha256'])
print('image', doc['inputs'][1]['sha256'])
print('0101', doc['inputs'][3]['sha256'])
