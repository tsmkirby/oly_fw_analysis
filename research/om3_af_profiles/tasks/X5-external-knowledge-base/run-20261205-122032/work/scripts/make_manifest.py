"""Hash the X5 inputs, correction sources, and outputs. Writes work/evidence-manifest.json."""
import hashlib
import json
import platform
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def sha256(path: Path) -> tuple[str, int]:
    data = path.read_bytes()
    return hashlib.sha256(data).hexdigest(), len(data)


def entry(rel: str) -> dict:
    digest, size = sha256(ROOT / rel)
    return {"path": rel.replace("\\", "/"), "sha256": digest, "bytes": size}


INPUTS = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "ref/PROJECT-STATE.md",
    "ref/tasks/X0-external-audit/owner-instructions.md",
    "ref/tasks/X1-external-same-camera/decision.md",
    "ref/tasks/X1-external-same-camera/run-20261205-104945-review/review.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/result.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/out/projects.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/out/discoveries.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/out/areas.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/out/task-impact.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/out/to-fetch.md",
    "ref/tasks/X2-external-om-family/decision.md",
    "ref/tasks/X2-external-om-family/run-20261205-105757-review/review.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/result.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/out/projects.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/out/discoveries.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/out/areas.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/out/task-impact.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/out/to-fetch.md",
    "ref/tasks/X3-external-other-bodies/decision.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-110632-review/review.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/result.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/out/projects.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/out/discoveries.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/out/areas.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/out/task-impact.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/out/to-fetch.md",
    "ref/tasks/X4-external-second-pass/decision.md",
    "ref/tasks/X4-external-second-pass/run-20261205-120109-review/review.md",
    "ref/tasks/X4-external-second-pass/run-20261205-112651/work/result.md",
    "ref/tasks/X4-external-second-pass/run-20261205-112651/work/out/projects.md",
    "ref/tasks/X4-external-second-pass/run-20261205-112651/work/out/discoveries.md",
    "ref/tasks/X4-external-second-pass/run-20261205-112651/work/out/areas.md",
    "ref/tasks/X4-external-second-pass/run-20261205-112651/work/out/task-impact.md",
    "ref/tasks/X4-external-second-pass/run-20261205-112651/work/out/to-fetch.md",
    "external/MANIFEST.tsv",
    "external/MANIFEST-pass2.tsv",
    "external/releases/azqeurio__om-c-firmware.json",
]

SOURCES = [
    "external/repos/cakelesscoder__caduceus-ep7/docs/PLUGINS.md",
    "external/repos/cfu288__EPM2Mod/experiments/2026-11-17-card-looks/design.md",
    "external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.log.txt",
    "external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.diff",
    "external/gitinfo/fishcu__oly_fw_analysis/fork-RoyKittrell_codex_stock-ptp-hardware-results.log.txt",
    "external/gitinfo/fishcu__oly_fw_analysis/fork-RoyKittrell_codex_stock-ptp-hardware-results.diff",
    "external/repos/xulfr__caduceus-om5/research/OM5II-PICTURE-MODE-ROWS-2026-11-19.md",
    "external/repos/xulfr__caduceus-om5/research/OM5II-BASE-PATCH.md",
    "external/repos/xulfr__caduceus-om5/research/OM5II-LOADER-LOCK-DIAGNOSIS-2026-12-03.md",
    "external/repos/necrostaz__omkit/src/stub/platform/om5m2/fw1100/stub.s",
    "external/repos/necrostaz__omkit/src/platform/om5m2/fw1100/drv.c",
    "external/repos/atx__fenykl/sdk/arch/em10ii/hooks.c",
    "external/repos/aabramovsky__om5-ii-jp-english-research/docs/design.md",
    "external/repos/aabramovsky__om5-ii-jp-english-research/data/publication-validation.json",
    "external/repos/nsud-dev__ghidra-mn103/validation/difftest/result-sim-vs-ghidra.txt",
    "external/repos/WaltNara__om3-minigame/NOTICE",
    "external/repos/RemeraLl1__epl9-lab/docs/PROJECT-STATUS.md",
    "external/gitinfo/androidfanman__caduceus-om3/forks.txt",
]

OUTPUTS = [
    "work/result.md",
    "work/kb/PROJECT-INDEX.md",
    "work/kb/DISCOVERY-REGISTER.md",
    "work/kb/EVIDENCE-MATRIX.md",
    "work/kb/TRANSFER-MATRIX.md",
    "work/kb/RESEARCH-GAPS.md",
    "work/kb/ROADMAP-IMPACT.md",
    "work/kb/SOURCE-MANIFEST.md",
    "work/kb/ASSESSMENT.md",
    "work/scripts/make_manifest.py",
]


def main() -> None:
    brief = entry("brief.md")
    doc = {
        "task": "X5-external-knowledge-base",
        "brief_version": "2026-12-05",
        "brief_sha256": brief["sha256"],
        "inputs": [entry(p) for p in INPUTS],
        "sources": [entry(p) for p in SOURCES],
        "outputs": [entry(p) for p in OUTPUTS],
        "commands": [
            "python -I work/scripts/make_manifest.py",
        ],
        "tool_versions": {
            "python": sys.version.split()[0],
            "python_implementation": platform.python_implementation(),
        },
        "notes": [
            "inputs/ firmware images were not opened and are not hashed.",
            "FEATURE-SPEC.md, the T22-T37 decision files, the T30 README, and v29/PLAN.md were not re-opened; see work/result.md section 12.",
            "No external program was executed. java, ghidra, and node26 were not used.",
        ],
    }
    out = ROOT / "work" / "evidence-manifest.json"
    out.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {out} brief_sha256={brief['sha256']}")


if __name__ == "__main__":
    main()
