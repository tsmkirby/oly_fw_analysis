# Hashes files this audit read or wrote. Does not execute external projects.
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def entry(rel: str, commit: str | None = None) -> dict:
    path = ROOT / rel
    item = {"path": rel.replace("\\", "/"), "sha256": sha256(path), "bytes": path.stat().st_size}
    if commit:
        item["commit"] = commit
    return item

OUR = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "ref/PROJECT-STATE.md",
    "ref/analysis/button-af/FEATURE-SPEC.md",
    "ref/tasks/T30-v29-harness/README.md",
    "ref/tasks/T30-v29-harness/v29/PLAN.md",
    "ref/tooling/om-emu/analysis/caduceus-om3/README.md",
    "ref/tooling/om-emu/analysis/oly-fw-analysis/README.md",
    "ref/tooling/om-emu/analysis/om-c-firmware/README.md",
    "external/MANIFEST.tsv",
    "external/gitinfo/fishcu__oly_fw_analysis/forks.txt",
    "external/gitinfo/fishcu__oly_fw_analysis/log-oneline.txt",
    "external/gitinfo/drojilla__oly_fw_snap_focus/log-oneline.txt",
]

EXTERNAL = [
    ("external/repos/xulfr__caduceus-om5/README.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/HANDOVER.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/NOTICE", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/LICENSE", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/docs/SAFETY.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-CARD-ONLY-LOADER-2026-12-03.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-IMAGE-STORE-FAULT-2026-11-11.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-PICTURE-MODE-ROWS-2026-11-19.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-BASE-PATCH.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-NSUD-NOTES-ROOM-GOTCHAS-2026-11-28.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-CARD-CODE-OPTIONS-2026-11-27.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-STOCK-SECTION7.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-BIRD-DETECT-FEASIBILITY-2026-11-28.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/xulfr__caduceus-om5/research/OM5II-WIP-UI3-2026-11-16.md", "dcb9f26ab32af4a7065b6e087a1979855c05d40e"),
    ("external/repos/kingoflolz__om-startrack/README.md", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/LICENSE", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/firmware/targets.json", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1ii/main.ld", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1ii/gyro.ld", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1/main.ld", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1ii/native.json", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1/native.json", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1ii/linux/settings-tables.json", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/models/om1ii/linux/prepare_sources.py", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/kingoflolz__om-startrack/camera/native/gyro_hooks.S", "6d6293cb79e205a3bafd4f1a29a2dca923b620b2"),
    ("external/repos/przestaw__OM-5-firmware-patches/README.md", "49a1a37b8f09914c4829540ae0952cc5f9ac8a04"),
    ("external/repos/przestaw__OM-5-firmware-patches/docs/index.md", "49a1a37b8f09914c4829540ae0952cc5f9ac8a04"),
    ("external/repos/przestaw__OM-5-firmware-patches/docs/01-architecture-and-evidence.md", "49a1a37b8f09914c4829540ae0952cc5f9ac8a04"),
    ("external/repos/przestaw__OM-5-firmware-patches/docs/05-focus-stacking.md", "49a1a37b8f09914c4829540ae0952cc5f9ac8a04"),
    ("external/repos/przestaw__OM-5-firmware-patches/docs/disclaimer.md", "49a1a37b8f09914c4829540ae0952cc5f9ac8a04"),
    ("external/repos/przestaw__OM-5-firmware-patches/docs/sources-and-references.md", "49a1a37b8f09914c4829540ae0952cc5f9ac8a04"),
    ("external/repos/azqeurio__om-c-firmware/README.md", "036763267140bb418286d88b6dccb6246d91d7f7"),
    ("external/repos/iKenndac__om-1-manual-firmware-install/README.md", "11df6ecf0cb2af97c6d51aded3f5e9c8d9e139cc"),
    ("external/repos/fishcu__oly_fw_analysis/README.md", "d565cb664d3bc37f883f844a3a0c9620efe018e4"),
    ("external/repos/fishcu__oly_fw_analysis/LICENSE", "d565cb664d3bc37f883f844a3a0c9620efe018e4"),
    ("external/repos/fishcu__oly_fw_analysis/docs/safety/CODE_SPACE.md", "d565cb664d3bc37f883f844a3a0c9620efe018e4"),
    ("external/repos/fishcu__oly_fw_analysis/docs/protocols/om-3/TETHERING.md", "d565cb664d3bc37f883f844a3a0c9620efe018e4"),
    ("external/repos/kittycatphoto__oly_fw_pen-f/README.md", "cf07fb2fda1802abb06a32452e3443de62e747ad"),
    ("external/repos/kittycatphoto__oly_fw_pen-f/LICENSE", "cf07fb2fda1802abb06a32452e3443de62e747ad"),
    ("external/repos/kittycatphoto__oly_fw_pen-f/docs/features/pen-f/AF_LIMITER.md", "cf07fb2fda1802abb06a32452e3443de62e747ad"),
    ("external/repos/JDui__oly_fw_analysis_ep7/README.md", "3e6ed11e8205c396c70005a82af02baaf93e06cd"),
    ("external/repos/JDui__oly_fw_analysis_ep7/RIGHTS-AND-PROVENANCE.md", "3e6ed11e8205c396c70005a82af02baaf93e06cd"),
    ("external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/PACKAGING_AND_RECOVERY.md", "3e6ed11e8205c396c70005a82af02baaf93e06cd"),
    ("external/repos/drojilla__oly_fw_snap_focus/README.md", "d565cb664d3bc37f883f844a3a0c9620efe018e4"),
    ("external/gitinfo/fishcu__oly_fw_analysis/fork-kylemsguy_om3-usb-stacking-analysis.diff", "7aab769d20ec0a63f952bb069a77d14ed6d76095"),
]

OUTPUTS = [
    "work/result.md",
    "work/out/projects.md",
    "work/out/discoveries.md",
    "work/out/areas.md",
    "work/out/task-impact.md",
    "work/out/to-fetch.md",
    "work/scripts/make_manifest.py",
]

brief = entry("brief.md")
doc = {
    "task": "X2-external-om-family",
    "brief_version": "2026-12-05",
    "brief_sha256": brief["sha256"],
    "inputs": [
        {"path": "brief.md", "sha256": brief["sha256"], "note": "task brief; firmware container, decoded main, resource 0106, and the OM-Emu patch were not opened"},
        entry("external/MANIFEST.tsv"),
    ],
    "sources": [entry(p) for p in OUR] + [entry(p, c) for p, c in EXTERNAL],
    "outputs": [entry(p) for p in OUTPUTS],
    "commands": [
        "dir /b of each in-scope repo root (read-only listing)",
        "python -I work/scripts/make_manifest.py",
    ],
    "tool_versions": {"python": "3.12.7"},
    "external_programs_executed": False,
    "notes": [
        "drojilla/oly_fw_snap_focus README hash is included to support the same-tree skip; head commit matches fishcu main.",
        "kylemsguy fork commit 7aab769 is the tip named in forks.txt; the cited text was read from the precomputed diff, whose hash is recorded here.",
        "evidence-manifest.json is this file and is not listed under outputs, because storing its own digest inside the file would change the digest.",
    ],
}
out = ROOT / "work" / "evidence-manifest.json"
out.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
print(out)
print("brief", brief["sha256"])
