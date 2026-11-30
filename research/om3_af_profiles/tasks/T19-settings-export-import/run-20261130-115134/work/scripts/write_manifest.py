# Hash the brief, the compared sources, and every file under work\ except the manifest.
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "work" / "evidence-manifest.json"


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def item(rel, with_bytes):
    path = ROOT / Path(rel)
    if not path.is_file():
        raise SystemExit("missing " + rel)
    rec = {"path": rel, "sha256": sha256(path)}
    if with_bytes:
        rec["bytes"] = path.stat().st_size
    return rec


inputs = [
    r"inputs\00_0100_50000020.decoded.bin",
    r"inputs\02_0106_458c0020.decoded.bin",
]
sources = [
    r"brief.md",
    r"TASK.md",
    r"templates\result.md",
    r"ref\analysis\button-af\FEATURE-SPEC.md",
    r"ref\tasks\T10-afon-profile-storage-5b82\decision.md",
    r"ref\tasks\T2-cell-ownership\decision.md",
    r"ref\tasks\T2b-cell-ownership-gaps\decision.md",
    r"ref\tasks\T15e-reset-5b82-trace\decision.md",
    r"ref\tasks\T15f-reset-effect-control\decision.md",
    r"ref\tasks\T16b-cursor-widget-write-set\decision.md",
    r"ref\tasks\T15-afon-persistence-stage\run-20261129-133813\work\harness\codec_v3.mjs",
    r"ref\analysis\decoded\01_0101_41ec0020.decoded.bin",
    r"ref\analysis\observations\advertised-commands.json",
    r"ref\analysis\observations\oishare-description.xml",
    r"ref\analysis\decompiled-main\calls.tsv",
    r"ref\analysis\decompiled-main\functions.tsv",
    r"ref\analysis\decompiled-main\all-functions.asm",
    r"om-emu\docs\hle-gaps.md",
]
functions = [
    "61828f7e", "618ced68", "618cef44", "618cea76", "618cece4",
    "619fd013", "619fd347", "619fd6b9", "619fde10", "60068f4c",
    "60423c82", "603f09d9", "60b88f1a", "60b88f7b", "60b8879a",
    "6041937f", "604193ca", "60419709", "6041985d", "60419c7d",
    "60419a80", "6041992d", "603f1b24", "603f2b0e", "603fc5b3", "603fc488",
    "603fc448", "60405847", "60405850", "60405856", "6040585f",
    "61a233ed",
]
for addr in functions:
    sources.append(r"ref\analysis\decompiled-main\functions\%s.c" % addr)

outputs = []
for path in sorted((ROOT / "work").rglob("*")):
    if not path.is_file():
        continue
    if path.resolve() == OUT.resolve():
        continue
    rel = str(path.relative_to(ROOT))
    outputs.append(item(rel, True))

doc = {
    "task": "T19",
    "brief_sha256": sha256(ROOT / "brief.md"),
    "inputs": [item(rel, False) for rel in inputs],
    "sources": [item(rel, False) for rel in sources],
    "outputs": outputs,
    "commands": [
        r"python -I work\scripts\scan_paths_v1.py",
        r"python -I work\scripts\scan_paths_v2.py",
        r"python -I work\scripts\scan_paths_v3.py",
        r"python -I work\scripts\scan_paths_v4.py",
        r"python -I work\scripts\write_manifest.py",
    ],
    "tool_versions": {"python": sys.version.split()[0]},
}
OUT.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
print("outputs", len(outputs), "sources", len(sources))
print("brief", doc["brief_sha256"])
print("python", doc["tool_versions"]["python"])
