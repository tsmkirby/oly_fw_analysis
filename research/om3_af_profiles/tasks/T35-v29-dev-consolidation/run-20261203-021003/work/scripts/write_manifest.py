"""Hash inputs, sources, and work outputs into work/evidence-manifest.json."""
import hashlib
import json
import pathlib

root = pathlib.Path('.').resolve()

def sha(path):
    data = pathlib.Path(path).read_bytes()
    return hashlib.sha256(data).hexdigest(), len(data)

def rec(path, with_bytes=True):
    digest, n = sha(path)
    item = {'path': str(path).replace('\\', '/'), 'sha256': digest}
    if with_bytes:
        item['bytes'] = n
    return item

for junk in [root / 'work' / 'out' / 'cmd' / 'shell-probe.txt', root / 'work' / 'out' / 'compare-draft.txt']:
    if junk.exists():
        junk.unlink()

inputs = [
    'inputs/00_0100_50000020.decoded.bin',
    'inputs/02_0106_458c0020.decoded.bin',
    'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
    'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
]
sources = [
    'brief.md',
    'ref/tasks/T35-v29-dev-consolidation/bundle/SHA256SUMS',
    'work/scripts/afon_hooks_qm.mjs',
    'work/scripts/session_v6dev.mjs',
    'work/scripts/codec_v4.mjs',
    'work/scripts/codec_v4.test.mjs',
    'work/scripts/qm_v1.mjs',
    'work/scripts/qm_row_v1.mjs',
    'work/scripts/t34.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/table_v2.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/check_table_v3.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v16.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/refresh_v5.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/navtitle_v1.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs',
    'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
    'ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs',
    'ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/scripts/accept_lib_v4.mjs',
    'ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs',
    'ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs',
    'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs',
    'ref/tasks/T30-v29-harness/README.md',
    'ref/tasks/T30-v29-harness/dev/t34fix/out/q60-cand/qm-steps.json',
    'ref/tasks/T30-v29-harness/dev/t34fix/out/q61-cand/qm-steps.json',
    'ref/tasks/T30-v29-harness/dev/t34fix/out/q62-cand/qm-steps.json',
    'ref/tasks/T30-v29-harness/dev/t34fix/out/q72-cand/qm-moves.txt',
    'ref/tasks/T30-v29-harness/dev/row/r2/out/knoseed/result.txt',
    'ref/tasks/T30-v29-harness/dev/row/r2/out/kseed/result.txt',
    'ref/tasks/T30-v29-harness/dev/row/r2/out/s2/result.txt',
    'om-emu/emu/checks/lib/env.mjs',
    'om-emu/emu/src/fw/model.mjs',
    'om-emu/emu/src/fw/board.mjs',
    'om-emu/emu/src/lab/menu.mjs',
    'om-emu/emu/src/lab/display.mjs',
    'om-emu/emu/src/lab/player.mjs',
    'om-emu/emu/src/lab/play.mjs',
    'om-emu/emu/src/lab/menuwalk.mjs',
    'om-emu/emu/src/lab/nvramdoc.mjs',
    'om-emu/emu/src/core/cpu.mjs',
    'om-emu/emu/src/core/interp.mjs',
    'om-emu/emu/checks/lib/png.mjs',
    'om-emu/emu/src/dev/vsc.mjs',
    'om-emu/emu/src/dev/vsccompose.mjs',
    'om-emu/emu/src/dev/vsccompose2.mjs',
    'om-emu/emu/scenarios/session_replay.mjs',
    'om-emu/emu/host/nvram.mjs',
]
for p in inputs + sources:
    if not (root / p).is_file():
        raise SystemExit('missing ' + p)

outputs = []
for p in sorted((root / 'work').rglob('*')):
    if not p.is_file():
        continue
    rel = p.relative_to(root).as_posix()
    if rel == 'work/evidence-manifest.json':
        continue
    if rel == 'work/scripts/write_manifest.py':
        continue
    outputs.append(rec(rel))

# include this script once its bytes are final
outputs.append(rec('work/scripts/write_manifest.py'))
outputs.sort(key=lambda x: x['path'])

commands = [
    {
        'id': '01',
        'command': 'node26 work/scripts/codec_v4.test.mjs',
        'env': {'QM_LINK': None, 'QM_EDGE': None, 'QM_SEED': None, 'QM_QMSAVE': None, 'QM_LINKOFF': None},
        'exit': 0,
        'command_file': 'work/out/cmd/01-command.txt',
        'stdout': 'work/out/cmd/01-stdout.txt',
        'stderr': 'work/out/cmd/01-stderr.txt',
        'exit_file': 'work/out/cmd/01-exit.txt',
    },
    {
        'id': '02',
        'command': 'node26 work/scripts/qm_v1.mjs cand q01',
        'env': {'QM_LINK': None, 'QM_EDGE': None},
        'exit': 0,
        'command_file': 'work/out/cmd/02-command.txt',
        'stdout': 'work/out/cmd/02-stdout.txt',
        'stderr': 'work/out/cmd/02-stderr.txt',
        'exit_file': 'work/out/cmd/02-exit.txt',
    },
    {
        'id': '03',
        'command': 'node26 work/scripts/qm_v1.mjs cand q02',
        'env': {'QM_LINK': '1', 'QM_EDGE': None},
        'exit': 0,
        'command_file': 'work/out/cmd/03-command.txt',
        'stdout': 'work/out/cmd/03-stdout.txt',
        'stderr': 'work/out/cmd/03-stderr.txt',
        'exit_file': 'work/out/cmd/03-exit.txt',
    },
    {
        'id': '04',
        'command': 'node26 work/scripts/qm_v1.mjs cand q03',
        'env': {'QM_LINK': None, 'QM_EDGE': '1'},
        'exit': 0,
        'command_file': 'work/out/cmd/04-command.txt',
        'stdout': 'work/out/cmd/04-stdout.txt',
        'stderr': 'work/out/cmd/04-stderr.txt',
        'exit_file': 'work/out/cmd/04-exit.txt',
    },
    {
        'id': '05',
        'command': 'node26 work/scripts/qm_row_v1.mjs r04',
        'env': {'QM_LINKROW': '1'},
        'exit': 0,
        'command_file': 'work/out/cmd/05-command.txt',
        'stdout': 'work/out/cmd/05-stdout.txt',
        'stderr': 'work/out/cmd/05-stderr.txt',
        'exit_file': 'work/out/cmd/05-exit.txt',
    },
    {
        'id': '06',
        'command': 'node26 work/scripts/qm_row_v1.mjs r05',
        'env': {'QM_SEED': '1', 'QM_QMSAVE': '1', 'QM_LINKOFF': '1', 'QM_LINKROW': '1'},
        'exit': 0,
        'command_file': 'work/out/cmd/06-command.txt',
        'stdout': 'work/out/cmd/06-stdout.txt',
        'stderr': 'work/out/cmd/06-stderr.txt',
        'exit_file': 'work/out/cmd/06-exit.txt',
    },
    {
        'id': '07',
        'command': 'node26 work/scripts/t34.mjs cand q06 rest',
        'env': {'QM_LINK': None, 'QM_EDGE': None},
        'exit': 0,
        'command_file': 'work/out/cmd/07-command.txt',
        'stdout': 'work/out/cmd/07-stdout.txt',
        'stderr': 'work/out/cmd/07-stderr.txt',
        'exit_file': 'work/out/cmd/07-exit.txt',
    },
]

for c in commands:
    raw = (root / c['exit_file']).read_bytes()
    text = raw.decode('ascii').strip()
    if text != '0' or not raw.endswith(b'\n'):
        raise SystemExit(f'exit file not well formed {c["exit_file"]} {raw!r}')
    if (root / c['stderr']).stat().st_size != 0:
        raise SystemExit('stderr not empty ' + c['stderr'])

brief_sha, _ = sha('brief.md')
doc = {
    'task': 'T35-v29-dev-consolidation',
    'brief_sha256': brief_sha,
    'inputs': [rec(p) for p in inputs],
    'sources': [rec(p) for p in sources],
    'outputs': outputs,
    'commands': commands,
    'tool_versions': {
        'node': 'v26.12.1',
        'python': '3.12.7',
        'java': 'openjdk 25.0.5+8',
    },
}
dest = root / 'work' / 'evidence-manifest.json'
dest.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8')
print('outputs', len(outputs))
print('brief', brief_sha)
print('manifest bytes', dest.stat().st_size)
