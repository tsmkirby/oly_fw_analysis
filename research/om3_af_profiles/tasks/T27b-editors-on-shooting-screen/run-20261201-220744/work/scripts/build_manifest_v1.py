# Hash the T27b sources and outputs. Not an emulator start.
import hashlib
import json
import os
from pathlib import Path

root = Path('.').resolve()

def sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

def rel(path):
    p = Path(path)
    try:
        return p.relative_to(root).as_posix()
    except ValueError:
        return p.as_posix()

def entry(path):
    p = Path(path)
    if not p.exists():
        raise SystemExit('missing ' + str(path))
    st = p.stat()
    return {'path': rel(p), 'sha256': sha(p), 'bytes': st.st_size}

inputs = [
    root / 'inputs/00_0100_50000020.decoded.bin',
    root / 'inputs/02_0106_458c0020.decoded.bin',
    root / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
    root / 'om-emu-touch/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
]

source_files = [
    root / 'brief.md',
    root / 'TASK.md',
    root / 'templates/result.md',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json',
    root / 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
    root / 'ref/tasks/T27-e147-touch-gate/decision.md',
    root / 'ref/tasks/T27-e147-touch-gate/run-20261201-200054/work/scripts/gate_v1.mjs',
    root / 'ref/analysis/decompiled-main/functions/6041931e.c',
    root / 'ref/analysis/decompiled-main/functions/60419446.c',
    root / 'om-emu-touch/emu/src/fw/model.mjs',
    root / 'om-emu-touch/emu/src/fw/models.mjs',
    root / 'om-emu-touch/emu/src/fw/resprefix.mjs',
    root / 'om-emu-touch/emu/src/lab/player.mjs',
    root / 'om-emu-touch/emu/src/lab/menuwalk.mjs',
    root / 'om-emu-touch/emu/src/lab/display.mjs',
    root / 'om-emu-touch/emu/src/lab/playui.mjs',
    root / 'om-emu-touch/emu/src/core/cpu.mjs',
    root / 'om-emu-touch/emu/host/nvram.mjs',
    root / 'om-emu-touch/emu/checks/lib/env.mjs',
    root / 'om-emu-touch/emu/checks/lib/png.mjs',
    root / 'om-emu-touch/emu/scenarios/session_replay.mjs',
]
source_files += sorted((root / 'work/scripts').glob('*'))

outputs = [root / 'work/result.md']
for dirpath, names, files in os.walk(root / 'work/out'):
    for name in files:
        outputs.append(Path(dirpath) / name)
outputs = [p for p in outputs if p.name != 'evidence-manifest.json']

commands = []
cmd_dir = root / 'work/out/cmd'
for cmd in sorted(cmd_dir.glob('*.cmd')):
    text = cmd.read_text(encoding='utf-8').splitlines()
    exit_line = (cmd_dir / (cmd.stem + '.exit')).read_text(encoding='utf-8').strip()
    commands.append({'name': cmd.stem, 'line': text[0], 'env': text[1:], 'exit': exit_line})

doc = {
    'task': 'T27b',
    'brief_sha256': sha(root / 'brief.md'),
    'inputs': [entry(p) for p in inputs],
    'sources': [{'path': e['path'], 'sha256': e['sha256']} for e in (entry(p) for p in source_files)],
    'outputs': [entry(p) for p in sorted(outputs, key=lambda p: rel(p))],
    'commands': commands,
    'tool_versions': {'node26': 'v26.12.1', 'python': '3.12.7'},
}
out = root / 'work/evidence-manifest.json'
out.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8')
print('inputs', len(doc['inputs']), 'sources', len(doc['sources']), 'outputs', len(doc['outputs']), 'commands', len(doc['commands']))
print('brief', doc['brief_sha256'])
