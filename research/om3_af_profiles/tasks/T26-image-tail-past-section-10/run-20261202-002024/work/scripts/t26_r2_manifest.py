# Hash the correction-round manifest. Writes work/evidence-manifest.json only.
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parents[2]


def sha(path):
    h = hashlib.sha256()
    data = path.read_bytes()
    h.update(data)
    return h.hexdigest(), len(data)


inputs = [
    "inputs/00_0100_50000020.decoded.bin",
    "inputs/02_0106_458c0020.decoded.bin",
]
sources = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "tools/bin/run-ghidra.cmd",
    "ref/tasks/T22-native-layout-pass/decision.md",
    "ref/tasks/T23-native-space-and-binding/decision.md",
    "ref/tasks/T23-native-space-and-binding/run-20261201-025509/work/out/loader.md",
    "ref/tasks/T26-image-tail-past-section-10/run-20261202-000529-review/review.md",
    "ref/tooling/om-emu/docs/firmware-container.md",
    "ref/tooling/om-emu/docs/hle-gaps.md",
    "ref/tooling/om-emu/docs/om1-settings-spec.md",
    "ref/tooling/om-emu/analysis/caduceus-om3/README.md",
    "ref/analysis/decompiled-main/functions/600210c5.c",
    "ref/analysis/decompiled-main/functions/60021364.c",
    "ref/analysis/decompiled-main/functions/600219ed.c",
    "ref/analysis/decompiled-main/functions/60022087.c",
    "ref/analysis/decompiled-main/functions/60022224.c",
    "ref/analysis/decompiled-main/functions/600231ed.c",
    "ref/analysis/decompiled-main/functions/600237f1.c",
    "ref/analysis/decompiled-main/functions/60024018.c",
    "ref/analysis/decompiled-main/functions/600241a6.c",
    "ref/analysis/decompiled-main/functions/60024470.c",
    "ref/analysis/decompiled-main/functions/60030088.c",
    "ref/analysis/decompiled-main/functions/60043fc7.c",
    "ref/analysis/decompiled-main/functions/600455c5.c",
    "ref/analysis/decompiled-main/functions/60045f44.c",
    "ref/analysis/decompiled-main/functions/6004f3bd.c",
    "ref/analysis/decompiled-main/functions/6005a249.c",
    "ref/analysis/decompiled-main/functions/6005a3aa.c",
    "ref/analysis/decompiled-main/functions/6005a7d6.c",
    "ref/analysis/decompiled-main/functions/600608a9.c",
    "ref/analysis/decompiled-main/functions/60416fac.c",
    "ref/analysis/decompiled-main/functions/604174c5.c",
    "ref/analysis/decompiled-main/functions/6041803a.c",
    "ref/analysis/decompiled-main/functions/607f0ab7.c",
    "ref/analysis/decompiled-main/functions/60d41e05.c",
]

call_scan = """python -I -c \"
import pathlib,struct
m=pathlib.Path('inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE=0x60021020
o=0x61aadd6c-BASE
blob=m[o:o+0x60]
s=''.join(chr(c) if 32<=c<127 else ('|' if c==0 else '.') for c in blob)
print(s)
print(blob.hex())
# rel32/rel16 calls whose target is in 0x50002000..0x50003000
hits=[]
n=len(m)-7
for i in range(n):
    op=m[i]
    if op==0xDD:
        rel=struct.unpack_from('<i', m, i+1)[0]; kind='call32'
    elif op==0xDC:
        rel=struct.unpack_from('<i', m, i+1)[0]; kind='jmp32'
    elif op==0xFC and m[i+1]==0xFF:
        rel=struct.unpack_from('<i', m, i+2)[0]; kind='calls32'
    elif op==0xCD:
        rel=struct.unpack_from('<h', m, i+1)[0]; kind='call16'
    elif op==0xCC:
        rel=struct.unpack_from('<h', m, i+1)[0]; kind='jmp16'
    else:
        continue
    tgt=(BASE+i+rel)&0xFFFFFFFF
    if 0x50002000<=tgt<0x50003000:
        hits.append((kind, BASE+i, tgt))
print('callers', len(hits))
for h in hits:
    print('%s %08x -> %08x'%h)
\""""

string_scan = """python -I -c \"
import pathlib
m=pathlib.Path('inputs/00_0100_50000020.decoded.bin').read_bytes()
r=pathlib.Path('inputs/02_0106_458c0020.decoded.bin').read_bytes()
need=[b'olycompress', b'DCOLYMP', b'Execute_FirmwareUpdate', b'checksum', b'FIRMUP', b'Checksum']
out=[]
for name,b in (('main',m),('resource',r)):
    for s in need:
        idxs=[]
        start=0
        while True:
            i=b.find(s, start)
            if i<0: break
            idxs.append(i)
            start=i+1
            if len(idxs)>=8: break
        base=0x60021020 if name=='main' else 0x458c0020
        addrs=' '.join('%08x'%(base+i) for i in idxs)
        out.append('%s %s count_at_least %d %s'%(name, s.decode(), len(idxs), addrs))
pathlib.Path('work/out/updater-strings.txt').write_text('\\n'.join(out)+'\\n', encoding='utf-8')
print('\\n'.join(out))
\""""

brief_sha, _ = sha(root / "brief.md")
manifest = {
    "task": "T26",
    "brief_sha256": brief_sha,
    "inputs": [{"path": p, "sha256": sha(root / p)[0]} for p in inputs],
    "sources": [{"path": p, "sha256": sha(root / p)[0]} for p in sources],
    "outputs": [],
    "commands": [
        "python -I work\\scripts\\t26_scan.py",
        "python -I work\\scripts\\t26_filter.py",
        "tools\\bin\\run-ghidra.cmd -postScript T26List.java work\\out\\listing.txt 60021080 160 600211a0 90 60023f80 180 600244a0 50 60045640 60 60045e40 100 61aad000 420 60029b80 50 60029f00 50 6002a280 50 6040cf60 50 -log work\\out\\ghidra-list.log",
        "python -I work\\scripts\\t26_power.py",
        "tools\\bin\\run-ghidra.cmd -postScript T26Check.java work\\out\\check.txt 600211d6 600211dc 6002120d 60029bf4 60029f79 6002a305 60045679 60045ecb 600552f1 6005581b 60055844 600558e9 60055914 6005591c 60055929 60074a44 60074b94 60155965 6015f8db 60199c85 601c9858 60364dd5 60364de5 604a1c1c 604a1c4b 6070dd42 6070dd62 607f0b33 608057fc 608a2f09 608a2f2a 609ad417 611def0c 6176d5de 61816992 618acee4 618b3ee7 -postScript T26List.java work\\out\\listing2.txt 60055000 180 60074a20 50 60155940 40 604a1be0 40 600237c0 70 60022200 90 60029bd5 55 60045670 45 -log work\\out\\ghidra-check.log",
        call_scan,
        "tools\\bin\\run-ghidra.cmd -postScript T26List.java work\\out\\listing3.txt 6070dd20 18 608a2ee0 18 607f0b10 16 618acec0 20 618b3ec0 16 600552c0 50 600557e0 40 -log work\\out\\ghidra-list3.log",
        string_scan,
        "python -I work\\scripts\\t26_r2.py",
        "tools\\bin\\run-ghidra.cmd -postScript T26R2.java work\\out\\r2\\ghidra.txt work\\out\\r2\\rel-sites.txt -log work\\out\\r2\\ghidra.log",
        "python -I work\\scripts\\t26_r2_manifest.py",
    ],
    "tool_versions": {
        "python": "3.12.7",
        "java": "openjdk 25.0.5 2026-10-20 LTS (Temurin-25.0.5+8)",
        "ghidra": "12.2 PUBLIC",
        "launcher": "tools/bin/run-ghidra.cmd (-noanalysis -readOnly)",
    },
}

outputs = []
for path in sorted((root / "work").rglob("*")):
    if not path.is_file():
        continue
    rel = path.relative_to(root).as_posix()
    if rel == "work/evidence-manifest.json":
        continue
    digest, size = sha(path)
    outputs.append({"path": rel, "sha256": digest, "bytes": size})
manifest["outputs"] = outputs

out = root / "work" / "evidence-manifest.json"
out.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print("outputs", len(outputs))
print("sources", len(sources))
print("brief", brief_sha)
