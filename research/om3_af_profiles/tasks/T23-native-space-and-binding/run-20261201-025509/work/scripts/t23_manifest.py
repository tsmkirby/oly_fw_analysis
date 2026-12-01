# Hash the brief, the compared sources, every script, and every recorded output.
import hashlib
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

SOURCES = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "inputs/00_0100_50000020.decoded.bin",
    "inputs/02_0106_458c0020.decoded.bin",
    "ref/tasks/T22-native-layout-pass/decision.md",
    "ref/tasks/T22-native-layout-pass/run-20261130-221205-review/review.md",
    "ref/tasks/T22-native-layout-pass/run-20261201-023634-review/review.md",
    "ref/tasks/T22-native-layout-pass/run-20261201-005434/work/out/r2/layout.md",
    "ref/tasks/T22-native-layout-pass/run-20261201-005434/work/out/r2/measure.txt",
    "ref/tasks/T22-native-layout-pass/run-20261201-005434/work/out/r2/inventory.md",
    "ref/tasks/T4-afon-packaging/decision.md",
    "ref/analysis/button-af/readiness/t4-afon-packaging/README.md",
    "ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging-c1.md",
    "ref/tasks/T4b-afon-boot-order/decision.md",
    "ref/analysis/button-af/readiness/t4b-afon-boot-order/README.md",
    "ref/HARDWARE-STAGE0-RECORD.md",
    "tools/ghidra/Ghidra/Extensions/MN10300/data/languages/mn103.sinc",
    "tools/ghidra/Ghidra/Extensions/MN10300/data/languages/mn103_base.sinc",
    "work/scripts/t23_scan.py",
    "work/scripts/t23_classify.py",
    "work/scripts/T23Walk.java",
    "work/scripts/t23_keys.py",
    "work/scripts/T23List.java",
    "work/scripts/t23_cluster.py",
    "work/scripts/t23_manifest.py",
]

OUTPUTS = [
    "work/out/scan.txt",
    "work/out/runs.txt",
    "work/out/branch-candidates.txt",
    "work/out/caller-candidates.txt",
    "work/out/mul24.txt",
    "work/out/classify.txt",
    "work/out/ghidra-walk.txt",
    "work/out/ghidra-hooks.txt",
    "work/out/ghidra-branches.txt",
    "work/out/ghidra-refs.txt",
    "work/out/ghidra-callers.txt",
    "work/out/ghidra-callees.txt",
    "work/out/ghidra-t23.log",
    "work/out/keys.txt",
    "work/out/sites-list.txt",
    "work/out/ghidra-list.log",
    "work/out/cluster.txt",
    "work/out/walkers-list.txt",
    "work/out/ghidra-walkers.log",
    "work/out/walkers-3.txt",
    "work/out/ghidra-walkers3.log",
    "work/out/space.md",
    "work/out/binding.md",
    "work/out/loader.md",
    "work/result.md",
]

COMMANDS = [
    "python -I work\\scripts\\t23_scan.py",
    "python -I work\\scripts\\t23_classify.py",
    "tools\\bin\\run-ghidra.cmd -postScript T23Walk.java C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out\\runs.txt C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out\\branch-candidates.txt C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out\\caller-candidates.txt -log work\\out\\ghidra-t23.log",
    "python -I work\\scripts\\t23_keys.py",
    "tools\\bin\\run-ghidra.cmd -postScript T23List.java C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out\\sites-list.txt 602153f0 28 6031bdc8 16 61a567e0 16 -log work\\out\\ghidra-list.log",
    "python -I work\\scripts\\t23_cluster.py",
    "tools\\bin\\run-ghidra.cmd -postScript T23List.java C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out\\walkers-list.txt 6124f4e5 160 -log work\\out\\ghidra-walkers.log",
    "tools\\bin\\run-ghidra.cmd -postScript T23List.java C:\\Dev\\OM3-tasks\\T23-native-space-and-binding\\ws\\work\\out\\walkers-3.txt 6124f63d 80 -log work\\out\\ghidra-walkers3.log",
    "python -I work\\scripts\\t23_manifest.py",
]


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def entry(rel):
    path = ROOT / rel
    if not path.is_file():
        raise SystemExit("missing " + rel)
    return {"path": rel.replace("\\", "/"), "sha256": sha256(path), "bytes": path.stat().st_size}


def tool_version(cmd):
    proc = subprocess.run(cmd, capture_output=True, text=True, shell=True)
    text = (proc.stdout or "") + (proc.stderr or "")
    line = text.strip().splitlines()
    return line[0] if line else "unavailable"


brief = entry("brief.md")
doc = {
    "task": "T23",
    "brief_sha256": brief["sha256"],
    "inputs": [
        entry("inputs/00_0100_50000020.decoded.bin"),
        entry("inputs/02_0106_458c0020.decoded.bin"),
    ],
    "sources": [entry(p) for p in SOURCES],
    "outputs": [entry(p) for p in OUTPUTS],
    "commands": COMMANDS,
    "tool_versions": {
        "python": tool_version("python -c \"import sys; print(sys.version.split()[0])\""),
        "java": tool_version("java -version"),
        "ghidra": "12.2 PUBLIC",
    },
}
out = ROOT / "work" / "evidence-manifest.json"
out.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8", newline="\n")
print("wrote", out, "sources", len(doc["sources"]), "outputs", len(doc["outputs"]))
