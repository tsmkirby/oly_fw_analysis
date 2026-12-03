# Hash inputs, compared sources, and every file under work/ except this manifest.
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
        return p.resolve().relative_to(ROOT).as_posix()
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
    ROOT / 'ref/tasks/T31-link-menu-row/decision.md',
    ROOT / 'ref/tasks/T31-link-menu-row/run-20261202-172509/work/out/link-row.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/README.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-design.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/t3j/result.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3f-binding.md',
    ROOT / 'ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3h-faces.md',
    ROOT / 'ref/analysis/button-af/AFON-MENU-RESEARCH.md',
    ROOT / 'ref/tasks/T30-v29-harness/dev/row/session_v6dev.mjs',
    ROOT / 'ref/tasks/T30-v29-harness/dev/row/qm_row_v1.mjs',
    ROOT / 'ref/tasks/T30-v29-harness/dev/codec_v4.mjs',
    ROOT / 'ref/tasks/T30-v29-harness/dev/afon_hooks_qm-v4path.mjs',
    ROOT / 'ref/tasks/T3f-afon-editor-binding/run-20261118-095558/work/out/disasm-f4e5-f1.txt',
    ROOT / 'ref/tasks/T3f-afon-editor-binding/run-20261118-095558/work/out/disasm-f11a-f1.txt',
    ROOT / 'ref/analysis/button-af/readiness/t9d-afon-display-size/out/disasm-tpl-r4.txt',
    ROOT / 'ref/analysis/decompiled-main/functions/611c7718.c',
    ROOT / 'ref/analysis/decompiled-main/functions/611f7ee1.c',
    ROOT / 'ref/analysis/decompiled-main/functions/61205433.c',
    ROOT / 'ref/analysis/decompiled-main/functions/6124f11a.c',
    ROOT / 'ref/analysis/decompiled-main/functions/6124f4e5.c',
    Path(r'C:\Dev\OM3-research\tooling\ghidra_12.2_PUBLIC\Ghidra\Extensions\MN10300\data\languages\mn103_base.sinc'),
]

missing = [str(p) for p in inputs + sources if not p.is_file()]
if missing:
    print('MISSING', *missing, sep='\n')
    sys.exit(1)

brief = sha(ROOT / 'brief.md')
out_files = []
for p in sorted((ROOT / 'work').rglob('*')):
    if not p.is_file():
        continue
    if p.name == 'evidence-manifest.json':
        continue
    out_files.append(p)

doc = {
    'task': 'T32-free-chooser-editor-id',
    'brief_sha256': brief,
    'inputs': [{'path': rel(p), 'sha256': sha(p)} for p in inputs],
    'sources': [{'path': rel(p), 'sha256': sha(p)} for p in sources],
    'outputs': [{'path': rel(p), 'sha256': sha(p), 'bytes': p.stat().st_size} for p in out_files],
    'commands': [
        'python -I work/scripts/scan_bind_t32.py',
        'tools\\bin\\run-ghidra.cmd -postScript OM3DisasmRanges.java C:\\Dev\\OM3-tasks\\T32-free-chooser-editor-id\\ws\\work\\out\\disasm-ranges.txt 6124f1b0 55 61283b1c 100 6128bc81 30 6127e750 12 611c8918 20 -log C:\\Dev\\OM3-tasks\\T32-free-chooser-editor-id\\ws\\work\\out\\ghidra-ranges.log',
        'node26 work/scripts/qm_row_v1.mjs 20b --import-check',
        'node26 work/scripts/qm_row_v1.mjs 20b',
        'node26 work/scripts/qm_row_v1.mjs 20f',
        'python -I work/scripts/pack_raw.py',
        'python -I work/scripts/write_manifest.py',
    ],
    'tool_versions': {
        'node26': 'v26.12.1',
        'python': sys.version.split()[0],
        'ghidra': '12.2_PUBLIC',
        'jdk': '25.0.5+8',
    },
}
dest = ROOT / 'work/evidence-manifest.json'
dest.write_text(json.dumps(doc, indent=2) + '\n', encoding='utf-8')
print('outputs', len(out_files), 'brief', brief)
print('wrote', dest, dest.stat().st_size)
