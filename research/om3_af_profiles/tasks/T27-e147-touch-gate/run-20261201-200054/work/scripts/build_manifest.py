# Hash the T27 sources and every file under work/ except this manifest.
# Usage: python -I work/scripts/build_manifest.py
import hashlib
import json
from pathlib import Path

ROOT = Path('.').resolve()
OUT = ROOT / 'work' / 'evidence-manifest.json'

IMPORTED = [
    'emu/src/fw/models.mjs',
    'emu/src/fw/model.mjs',
    'emu/src/lab/player.mjs',
    'emu/src/lab/menuwalk.mjs',
    'emu/src/lab/display.mjs',
    'emu/src/lab/play.mjs',
    'emu/host/nvram.mjs',
    'emu/checks/lib/env.mjs',
    'emu/checks/lib/png.mjs',
    'emu/scenarios/session_replay.mjs',
    'emu/bin/run.mjs',
    'emu/test/test_touch.mjs',
]

SOURCES = [
    'brief.md',
    'ref/tasks/T27-e147-touch-gate/om-emu-touch.patch',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
]
for tree in ('om-emu', 'om-emu-touch'):
    for rel in IMPORTED:
        SOURCES.append(f'{tree}/{rel}')

INPUTS = [
    'inputs/00_0100_50000020.decoded.bin',
    'inputs/02_0106_458c0020.decoded.bin',
]

COMMANDS = [
    'python -I work/scripts/diff_trees.py',
    'python -I work/scripts/launch.py dry dry',
    'python -I work/scripts/launch.py q1 q1',
    'python -I work/scripts/launch.py q2-stock q2 om-emu',
    'python -I work/scripts/launch.py q2-touch q2 om-emu-touch',
    'python -I work/scripts/launch.py q3 q3 om-emu-touch',
    'python -I work/scripts/launch_af.py af-stock om-emu',
    'python -I work/scripts/launch_af.py af-touch om-emu-touch',
    'python -I work/scripts/launch_af.py af2-stock om-emu af_v2.mjs',
    'python -I work/scripts/launch_af.py af2-touch om-emu-touch af_v2.mjs',
    'node26 --version',
    'python -I -c "import sys; print(sys.version)"',
    'python -I work/scripts/build_manifest.py',
]


def sha(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def rel(path):
    return path.relative_to(ROOT).as_posix()


def main():
    inputs = [{'path': p, 'sha256': sha(ROOT / p)} for p in INPUTS]
    sources = [{'path': p, 'sha256': sha(ROOT / p)} for p in SOURCES]
    outputs = []
    for path in sorted((ROOT / 'work').rglob('*')):
        if not path.is_file():
            continue
        if path.name == 'evidence-manifest.json':
            continue
        outputs.append({'path': rel(path), 'sha256': sha(path), 'bytes': path.stat().st_size})
    doc = {
        'task': 'T27',
        'brief_sha256': sha(ROOT / 'brief.md'),
        'inputs': inputs,
        'sources': sources,
        'outputs': outputs,
        'commands': COMMANDS,
        'tool_versions': {'node26': 'v26.12.1', 'python': '3.12.7'},
    }
    OUT.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8', newline='\n')
    print(f'outputs {len(outputs)} sources {len(sources)} bytes {OUT.stat().st_size}')


if __name__ == '__main__':
    main()
