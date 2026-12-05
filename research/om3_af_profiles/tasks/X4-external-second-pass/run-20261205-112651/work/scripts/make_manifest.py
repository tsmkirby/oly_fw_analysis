# Hash the files this audit read and wrote. Does not execute anything from external/.
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

COMMITS = {
    "external/repos/necrostaz__omkit/": "cc55893a23cefe05b9b0203cc52c7625a0e51114",
    "external/repos/nsud-dev__ghidra-mn103/": "3d6713142bc12f981b39a0043013fe727eb60232",
    "external/repos/fernandezk26__camera-stuff/": "47903fddb08731d8bb662093138de92d15f66743",
    "external/repos/tadejs__caduceus-om5/": "825f8e62a9650f7802dade669edce5eb882e112c",
    "external/repos/aabramovsky__om5-ii-jp-english-research/": "2ee2d5964b60f03fede1cb75dfe0e78719856804",
    "external/repos/androidfanman__caduceus-om3/": "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62",
}

SOURCES = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "external/MANIFEST.tsv",
    "external/MANIFEST-pass2.tsv",
    "external/releases/azqeurio__om-c-firmware.json",
    "external/gitinfo/necrostaz__omkit/log-oneline.txt",
    "external/gitinfo/nsud-dev__ghidra-mn103/log-oneline.txt",
    "external/gitinfo/fernandezk26__camera-stuff/log-oneline.txt",
    "external/gitinfo/tadejs__caduceus-om5/log-oneline.txt",
    "external/gitinfo/aabramovsky__om5-ii-jp-english-research/log-oneline.txt",
    "ref/PROJECT-STATE.md",
    "ref/analysis/button-af/FEATURE-SPEC.md",
    "ref/tasks/T30-v29-harness/README.md",
    "ref/tasks/T30-v29-harness/v29/PLAN.md",
    "ref/tasks/X0-external-audit/owner-instructions.md",
    "ref/tasks/X1-external-same-camera/decision.md",
    "ref/tasks/X2-external-om-family/decision.md",
    "ref/tasks/X3-external-other-bodies/decision.md",
    "ref/tasks/X1-external-same-camera/run-20261205-102050/work/out/task-impact.md",
    "ref/tasks/X2-external-om-family/run-20261205-102050/work/out/task-impact.md",
    "ref/tasks/X3-external-other-bodies/run-20261205-102050/work/out/task-impact.md",
    "ref/tooling/MN10300-NOTES.md",
    "ref/tooling/Ghidra-Rare/community/MN10300/README.md",
    "ref/tooling/Ghidra-Rare/community/MN10300/GHIDRA-RARE.md",
    "ref/tooling/Ghidra-Rare/community/MN10300/data/languages/mn103.ldefs",
    "ref/tooling/Ghidra-Rare/community/MN10300/data/languages/mn103.cspec",
    "ref/tooling/om-emu/analysis/caduceus-om3/README.md",
    "ref/tooling/om-emu/analysis/oly-fw-analysis/README.md",
    "ref/tooling/om-emu/analysis/om-c-firmware/README.md",
    "external/repos/necrostaz__omkit/README.md",
    "external/repos/necrostaz__omkit/NOTICE",
    "external/repos/necrostaz__omkit/LICENSE",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/fw1100/patch.md",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/hardware.md",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/memory.md",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/ui.md",
    "external/repos/necrostaz__omkit/docs/platform/om5m2/picture-modes.md",
    "external/repos/necrostaz__omkit/src/stub/platform/om5m2/fw1100/spec.json",
    "external/repos/necrostaz__omkit/src/stub/platform/om5m2/fw1100/gen.py",
    "external/repos/necrostaz__omkit/src/stub/platform/om5m2/fw1100/stub.s",
    "external/repos/nsud-dev__ghidra-mn103/README.md",
    "external/repos/nsud-dev__ghidra-mn103/LICENSE.md",
    "external/repos/nsud-dev__ghidra-mn103/MN103/data/languages/mn103.ldefs",
    "external/repos/nsud-dev__ghidra-mn103/MN103/data/languages/mn103.slaspec",
    "external/repos/nsud-dev__ghidra-mn103/MN103/data/languages/mn103.cspec",
    "external/repos/nsud-dev__ghidra-mn103/MN103/ghidra_scripts/MN103FixCallFrames.java",
    "external/repos/nsud-dev__ghidra-mn103/MN103/ghidra_scripts/MN103SectionBlocks.java",
    "external/repos/fernandezk26__camera-stuff/research/NOTES.md",
    "external/repos/fernandezk26__camera-stuff/FORK.md",
    "external/repos/fernandezk26__camera-stuff/NOTICE",
    "external/repos/fernandezk26__camera-stuff/LICENSE",
    "external/repos/fernandezk26__camera-stuff/docs/FILM_SIMULATION_ROADMAP.md",
    "external/repos/androidfanman__caduceus-om3/research/NOTES.md",
    "external/repos/tadejs__caduceus-om5/README.md",
    "external/repos/tadejs__caduceus-om5/CHANGELOG.md",
    "external/repos/tadejs__caduceus-om5/LICENSE",
    "external/repos/tadejs__caduceus-om5/docs/FIRMWARE_GUIDE.md",
    "external/repos/tadejs__caduceus-om5/docs/BUTTONS.md",
    "external/repos/tadejs__caduceus-om5/docs/ASPECT.md",
    "external/repos/tadejs__caduceus-om5/docs/BODIES.md",
    "external/repos/tadejs__caduceus-om5/docs/OMC_FEATURES.md",
    "external/repos/tadejs__caduceus-om5/docs/SD_BUNDLES_V2.md",
    "external/repos/tadejs__caduceus-om5/docs/SD_V2_CRASH.md",
    "external/repos/aabramovsky__om5-ii-jp-english-research/README.md",
    "external/repos/aabramovsky__om5-ii-jp-english-research/LICENSE",
    "external/repos/aabramovsky__om5-ii-jp-english-research/NOTICE",
    "external/repos/aabramovsky__om5-ii-jp-english-research/docs/design.md",
    "external/repos/aabramovsky__om5-ii-jp-english-research/docs/hardware-result.md",
    "external/repos/aabramovsky__om5-ii-jp-english-research/docs/credits.md",
]

OUTPUTS = [
    "work/result.md",
    "work/out/projects.md",
    "work/out/discoveries.md",
    "work/out/areas.md",
    "work/out/task-impact.md",
    "work/out/to-fetch.md",
    "work/out/omc-release-notes.txt",
    "work/scripts/make_manifest.py",
]


def digest(path: Path):
    h = hashlib.sha256()
    data = path.read_bytes()
    h.update(data)
    return h.hexdigest(), len(data)


def commit_for(rel: str):
    for prefix, commit in COMMITS.items():
        if rel.replace("\\", "/").startswith(prefix):
            return commit
    return None


def entry(rel: str):
    path = ROOT / rel
    if not path.is_file():
        raise SystemExit(f"missing {rel}")
    sha, n = digest(path)
    item = {"path": rel.replace("\\", "/"), "sha256": sha, "bytes": n}
    commit = commit_for(rel)
    if commit:
        item["commit"] = commit
    return item


def main():
    sources = [entry(p) for p in SOURCES]
    outputs = [entry(p) for p in OUTPUTS]
    brief = next(s for s in sources if s["path"] == "brief.md")
    manifest = {
        "task": "X4-external-second-pass",
        "brief_version": "2026-12-05",
        "brief_sha256": brief["sha256"],
        "inputs": [
            {
                "path": "brief.md",
                "sha256": brief["sha256"],
                "note": "task brief; firmware container, decoded main, resource 0106, and the OM-Emu patch were not opened",
            },
            entry("external/MANIFEST-pass2.tsv"),
            entry("external/MANIFEST.tsv"),
            entry("external/releases/azqeurio__om-c-firmware.json"),
        ],
        "sources": sources,
        "outputs": outputs,
        "commands": [
            "python -I -c \"extract release body text from external/releases/azqeurio__om-c-firmware.json into work/out/omc-release-notes.txt\"",
            "python -I work/scripts/make_manifest.py",
        ],
        "tool_versions": {"python": sys.version.split()[0]},
        "external_programs_executed": False,
        "pins": {
            "necrostaz/omkit": COMMITS["external/repos/necrostaz__omkit/"],
            "nsud-dev/ghidra-mn103": COMMITS["external/repos/nsud-dev__ghidra-mn103/"],
            "fernandezk26/camera-stuff": COMMITS["external/repos/fernandezk26__camera-stuff/"],
            "tadejs/caduceus-om5": COMMITS["external/repos/tadejs__caduceus-om5/"],
            "aabramovsky/om5-ii-jp-english-research": COMMITS["external/repos/aabramovsky__om5-ii-jp-english-research/"],
            "androidfanman/caduceus-om3": COMMITS["external/repos/androidfanman__caduceus-om3/"],
            "azqeurio/om-c-firmware": "036763267140bb418286d88b6dccb6246d91d7f7",
        },
        "notes": [
            "azqeurio/om-c-firmware git pin 0367632 is the pass-1 tree of two READMEs. The release text hashed here is external/releases/azqeurio__om-c-firmware.json, which is not that commit.",
            "androidfanman/caduceus-om3 is the pass-1 pin, cited only to show the gap sentence also lives in the upstream notebook.",
            "evidence-manifest.json is this file and is not listed under outputs, because storing its own digest inside the file would change the digest.",
            "No external script, binary, or test runner was executed.",
        ],
    }
    out = ROOT / "work" / "evidence-manifest.json"
    out.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"wrote {out} sources={len(sources)} outputs={len(outputs)}")


if __name__ == "__main__":
    main()
