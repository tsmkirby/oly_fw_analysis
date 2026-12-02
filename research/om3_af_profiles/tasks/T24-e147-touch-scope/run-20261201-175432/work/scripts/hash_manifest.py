# Hash the brief, the compared sources, and the work products. Writes work/evidence-manifest.json.
import hashlib, json, sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]

def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

def rec(rel):
    p = root / rel
    return {'path': rel.replace('\\', '/'), 'sha256': sha(p)}

inputs = [
    'inputs/00_0100_50000020.decoded.bin',
    'inputs/02_0106_458c0020.decoded.bin',
]
sources = [
    'TASK.md',
    'templates/result.md',
    'tools/bin/run-ghidra.cmd',
    'tools/bin/node26.cmd',
    'om-emu/emu/src/fw/models.mjs',
    'om-emu/emu/src/fw/facts.mjs',
    'om-emu/emu/src/fw/ports.mjs',
    'om-emu/emu/src/fw/model.mjs',
    'om-emu/emu/src/fw/expand.mjs',
    'om-emu/emu/src/lab/touchpanel.mjs',
    'om-emu/emu/src/lab/play.mjs',
    'om-emu/emu/src/lab/playui.mjs',
    'om-emu/emu/src/lab/display.mjs',
    'om-emu/emu/src/lab/rtos.mjs',
    'om-emu/emu/src/lab/menudata.mjs',
    'om-emu/emu/src/core/cpu.mjs',
    'om-emu/emu/src/dev/vsccompose.mjs',
    'om-emu/emu/test/test_touch.mjs',
    'om-emu/docs/model-survey.md',
    'om-emu/docs/om1-input-spec.md',
    'om-emu/docs/om1-menu-spec.md',
    'om-emu/docs/hle-gaps.md',
    'ref/tasks/OWNER-2026-12-01/decision-owner.md',
    'ref/tasks/T16-art-cursor-editor-writes/decision.md',
    'ref/tasks/T16b-cursor-widget-write-set/decision.md',
]
outputs = [
    'work/result.md',
    'work/out/omemu-touch.md',
    'work/out/e147-touch.md',
    'work/out/editor-entry.md',
    'work/out/spec.md',
    'work/out/touch-facts.txt',
    'work/out/touch-deep.txt',
    'work/out/touch-wait.txt',
    'work/out/touch-tail.txt',
    'work/scripts/touch_facts.mjs',
    'work/scripts/touch_deep.mjs',
    'work/scripts/touch_wait.mjs',
    'work/scripts/touch_tail.mjs',
    'work/scripts/hash_manifest.py',
]

def outrec(rel):
    p = root / rel
    b = p.read_bytes()
    return {'path': rel.replace('\\', '/'), 'sha256': hashlib.sha256(b).hexdigest(), 'bytes': len(b)}

pyver = 'Python ' + sys.version.split()[0]

manifest = {
    'task': 'T24',
    'brief_sha256': sha(root / 'brief.md'),
    'inputs': [rec(r) for r in inputs],
    'sources': [rec(r) for r in sources],
    'outputs': [outrec(r) for r in outputs],
    'commands': [
        'node26 work/scripts/touch_facts.mjs',
        'node26 work/scripts/touch_deep.mjs',
        'node26 work/scripts/touch_wait.mjs',
        'node26 work/scripts/touch_tail.mjs',
        'node26 --version',
        'python -I work/scripts/hash_manifest.py',
    ],
    'tool_versions': {'node26': 'v26.12.1', 'python': pyver},
}
dest = root / 'work' / 'evidence-manifest.json'
dest.write_text(json.dumps(manifest, indent=2) + '\n', encoding='utf-8')
print('wrote', dest, 'brief', manifest['brief_sha256'][:16], 'outputs', len(manifest['outputs']))
