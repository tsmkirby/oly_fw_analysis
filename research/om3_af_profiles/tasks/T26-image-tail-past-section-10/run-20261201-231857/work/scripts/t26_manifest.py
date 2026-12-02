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
    "ref/tasks/T22-native-layout-pass/decision.md",
    "ref/tasks/T23-native-space-and-binding/decision.md",
    "ref/tasks/T23-native-space-and-binding/run-20261201-025509/work/out/loader.md",
    "ref/tooling/om-emu/docs/firmware-container.md",
    "ref/tooling/om-emu/analysis/caduceus-om3/README.md",
]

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
        "python -I -c  (call rel32 scan of opcode 0xdd whose target is in 0x50002000-0x50003000; counts recorded in work/out/callers.md)",
        "tools\\bin\\run-ghidra.cmd -postScript T26List.java work\\out\\listing3.txt 6070dd20 18 608a2ee0 18 607f0b10 16 618acec0 20 618b3ec0 16 600552c0 50 600557e0 40 -log work\\out\\ghidra-list3.log",
        "python -I -c  (string search for olycompress, DCOLYMP, Execute_FirmwareUpdate, checksum, FIRMUP; wrote work/out/updater-strings.txt)",
        "python -I work\\scripts\\t26_manifest.py",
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
print("brief", brief_sha)
