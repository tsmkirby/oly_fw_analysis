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
    "ref/tasks/X5-external-knowledge-base/run-20261205-124924-review/review.md",
    "ref/analysis/button-af/FEATURE-SPEC.md",
    "ref/tasks/T21-reenable-and-tail-reset/decision.md",
    "ref/tasks/T26-image-tail-past-section-10/decision.md",
    "ref/tasks/T27b-editors-on-shooting-screen/decision.md",
    "ref/tasks/T33-arrow-mode-producer/decision.md",
    "ref/tasks/T30-v29-harness/README.md",
    "ref/tasks/T30-v29-harness/v29/PLAN.md",
    "ref/tasks/T37-chooser-title/run-20261205-093617/work/result.md",
    "ref/tasks/T37-chooser-title/run-20261205-093617/work/out/options.md",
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
    "external/gitinfo/androidfanman__caduceus-om3/log-oneline.txt",
    "external/gitinfo/atx__fenykl/branches.txt",
    "external/gitinfo/fishcu__oly_fw_analysis/fork-kylemsguy_om3-usb-stacking-analysis.diff",
    "external/repos/xulfr__caduceus-om5/firmware/om5ii/loader.s",
    "external/repos/xulfr__caduceus-om5/research/OM5II-CARD-ONLY-LOADER-2026-12-03.md",
    "external/repos/xulfr__caduceus-om5/research/OM5II-IMAGE-STORE-FAULT-2026-11-11.md",
    "external/repos/xulfr__caduceus-om5/research/OM5I-PREALPHA1-CAMERA-2026-11-17.md",
    "external/repos/xulfr__caduceus-om5/research/OM5II-NSUD-NOTES-ROOM-GOTCHAS-2026-11-28.md",
    "external/repos/xulfr__caduceus-om5/docs/SAFETY.md",
    "external/repos/xulfr__caduceus-om5/tests/e144-results.json",
    "external/repos/xulfr__caduceus-om5/LICENSE",
    "external/repos/xulfr__caduceus-om5/NOTICE",
    "external/repos/JDui__oly_fw_analysis_ep7/RIGHTS-AND-PROVENANCE.md",
    "external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_005.md",
    "external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/BOOT_FAILURE_005.md",
    "external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_030.md",
    "external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_032.md",
    "external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_033.md",
    "external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/PACKAGING_AND_RECOVERY.md",
    "external/repos/nsud-dev__olympus-firmware-notes/docs/reference/gotchas-technical.md",
    "external/repos/nsud-dev__ghidra-mn103/README.md",
    "external/repos/nsud-dev__ghidra-mn103/LICENSE.md",
    "external/repos/androidfanman__caduceus-om3/research/NOTES.md",
    "external/repos/androidfanman__caduceus-om3/LICENSE",
    "external/repos/androidfanman__caduceus-om3/NOTICE",
    "external/repos/fernandezk26__camera-stuff/research/NOTES.md",
    "external/repos/fernandezk26__camera-stuff/LICENSE",
    "external/repos/fernandezk26__camera-stuff/NOTICE",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/fw1100/patch.md",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/memory.md",
    "external/repos/necrostaz__omkit/LICENSE",
    "external/repos/necrostaz__omkit/NOTICE",
    "external/repos/tadejs__caduceus-om5/docs/BUTTONS.md",
    "external/repos/tadejs__caduceus-om5/docs/ASPECT.md",
    "external/repos/tadejs__caduceus-om5/README.md",
    "external/repos/tadejs__caduceus-om5/LICENSE",
    "external/repos/atx__fenykl/sdk/docs/fnfunc.md",
    "external/repos/atx__fenykl/sdk/docs/ui.md",
    "external/repos/atx__fenykl/sdk/README.md",
    "external/repos/atx__fenykl/LICENSE",
    "external/repos/thrains0220-byte__ep5-fw-reverse/docs/rc2-first-trial.json",
    "external/repos/thrains0220-byte__ep5-fw-reverse/NOTICE.md",
    "external/repos/Ilia__pen-ep-mods/README.md",
    "external/repos/MrJoshMurray__ep1-film-mod/docs/camera-log/2026-12-04-ep1-film-v1.6-to-v1.9.md",
    "external/repos/dfeldt91-blip__E-M1-Miii/README.md",
    "external/repos/aabramovsky__om5-ii-jp-english-research/LICENSE",
    "external/repos/aabramovsky__om5-ii-jp-english-research/NOTICE",
    "external/repos/WaltNara__om3-minigame/LICENSE",
    "external/repos/fishcu__oly_fw_analysis/LICENSE",
    "external/repos/cfu288__EPM2Mod/LICENSE",
    "external/repos/cfu288__EPM2Mod/NOTICE.md",
    "external/repos/cmdada__em10-fw/LICENSE",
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
    "work/out/r2-changes.md",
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
            "Correction round after Sol review run-20261205-124924-review. Run 1 records were kept and corrected.",
            "inputs/ firmware images were not opened and are not hashed.",
            "T21, T26, T27b, T33, the T37 result and options, the T30 README, v29/PLAN.md, and FEATURE-SPEC.md were opened in this round and are hashed under inputs.",
            "X4's release-extraction command is abbreviated in that run. It was not re-run.",
            "Recorded installed-image digests in the knowledge base were not recomputed.",
            "fenykl origin/feat-dsp at c67bb61 is not checked out. branches.txt is hashed; the branch tree is not.",
            "No external program was executed. java, ghidra, and node26 were not used.",
        ],
    }
    out = ROOT / "work" / "evidence-manifest.json"
    out.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {out} brief_sha256={brief['sha256']}")


if __name__ == "__main__":
    main()
