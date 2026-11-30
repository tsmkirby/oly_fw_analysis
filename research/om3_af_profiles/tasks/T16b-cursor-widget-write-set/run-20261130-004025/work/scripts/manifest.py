import hashlib
import json
import subprocess
from pathlib import Path

ROOT = Path(".").resolve()

def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def rel(path):
    path = path.resolve()
    try:
        return path.relative_to(ROOT).as_posix()
    except ValueError:
        return str(path)

def entry(path, with_bytes=False):
    path = Path(path)
    if not path.is_file():
        raise SystemExit(f"missing {path}")
    row = {"path": rel(path), "sha256": sha256(path)}
    if with_bytes:
        row["bytes"] = path.stat().st_size
    return row

inputs = [
    "inputs/00_0100_50000020.decoded.bin",
    "inputs/02_0106_458c0020.decoded.bin",
]
sources = [
    "TASK.md",
    "templates/result.md",
    "ref/tasks/T16-art-cursor-editor-writes/decision.md",
    "ref/tasks/T16-art-cursor-editor-writes/run-20261129-223508-review/review.md",
    "ref/tasks/T16-art-cursor-editor-writes/run-20261130-002624-review/review.md",
    "ref/tasks/T16-art-cursor-editor-writes/run-20261129-224822/work/result.md",
    "ref/tasks/T16-art-cursor-editor-writes/run-20261129-224822/work/out/editors.md",
    "ref/tasks/T16-art-cursor-editor-writes/run-20261129-224822/work/out/static-scan-v1.txt",
    "ref/tasks/T2-cell-ownership/decision.md",
    "ref/tasks/T2b-cell-ownership-gaps/decision.md",
    "ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs",
    "ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json",
    "ref/analysis/decompiled-main/functions.tsv",
    "ref/analysis/decompiled-main/calls.tsv",
    "om-emu/emu/src/lab/player.mjs",
    "om-emu/emu/src/lab/menu.mjs",
    "om-emu/emu/src/lab/menudata.mjs",
    "om-emu/emu/src/lab/sim.mjs",
    "om-emu/emu/src/lab/play.mjs",
    "om-emu/emu/src/debug/live.mjs",
    "om-emu/emu/src/debug/debugger.mjs",
    "om-emu/emu/host/nvram.mjs",
    "om-emu/emu/scenarios/session_replay.mjs",
    r"C:\Dev\OM3-research\scripts\OM3Disasm.java",
]
for name in (
    "6116e789", "6111caee", "610c8943", "610c91f6", "610c947b",
    "610da7c0", "610da72d", "610da55a", "610da667", "610dae1e",
    "610cd4fe", "610c97bb", "610da4e7", "610ccd8d",
    "600624d3", "600634ee", "60063431", "60063567", "60061183",
    "60070fd4", "600630a3", "60063962", "6006398b",
    "6041937f", "604193ca", "618cfda1",
):
    sources.append(f"ref/analysis/decompiled-main/functions/{name}.c")

outputs = []
for path in sorted(ROOT.joinpath("work").rglob("*")):
    if not path.is_file():
        continue
    if path.name == "evidence-manifest.json":
        continue
    outputs.append(entry(path, with_bytes=True))

def ver(cmd):
    proc = subprocess.run(cmd, capture_output=True, text=True, shell=True)
    text = (proc.stdout or proc.stderr or "").strip().splitlines()
    return text[0] if text else f"exit {proc.returncode}"

doc = {
    "task": "T16b",
    "brief_sha256": sha256(ROOT / "brief.md"),
    "inputs": [entry(p) for p in inputs],
    "sources": [entry(p) for p in sources],
    "outputs": outputs,
    "commands": [
        "python -I work/scripts/static_widget_v1.py",
        "tools\\bin\\run-ghidra.cmd -postScript OM3Disasm.java 610da490 40 work\\out\\dis-610da490.txt -log work\\out\\ghidra-dis-ctor.log",
        "tools\\bin\\run-ghidra.cmd -postScript OM3Disasm.java 610ccd1e 50 work\\out\\dis-610ccd1e.txt -log work\\out\\ghidra-dis-base.log",
        "tools\\bin\\run-ghidra.cmd -postScript OM3Disasm.java 6116e789 90 work\\out\\dis-6116e789.txt -log work\\out\\ghidra-dis-builder.log",
        "tools\\bin\\run-ghidra.cmd -postScript OM3Disasm.java 6111cc78 25 work\\out\\dis-6111cc78.txt -log work\\out\\ghidra-dis-thunk.log",
        "tools\\bin\\run-ghidra.cmd -postScript OM3Disasm.java 610da7c0 80 work\\out\\dis-610da7c0.txt -log work\\out\\ghidra-dis-apply.log",
        "python -I work/scripts/vtable_bfs.py",
        "node26 work/scripts/watch_v1.mjs dry om-emu",
        "python -I work/scripts/launch.py q3 q3",
        "node26 work/scripts/watch_v1.mjs q3 om-emu",
        "python -I work/scripts/launch.py q3b q3",
        "node26 work/scripts/watch_v1.mjs q3 om-emu q3b",
        "python -I work/scripts/launch.py q4 q4",
        "node26 work/scripts/watch_v1.mjs q4 om-emu q4",
        "python -I work/scripts/cells_stable.py",
        "python -I work/scripts/q4_cells.py",
    ],
    "tool_versions": {
        "node26": ver("node26 --version"),
        "python": ver("python -V"),
        "java": ver("java -version"),
        "ghidra": "12.2 PUBLIC",
    },
}
out = ROOT / "work" / "evidence-manifest.json"
out.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
print("outputs", len(doc["outputs"]), "sources", len(doc["sources"]))
print("brief", doc["brief_sha256"])
print(doc["tool_versions"])
