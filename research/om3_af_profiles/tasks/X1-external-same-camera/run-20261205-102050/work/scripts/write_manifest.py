# Hashes the files this audit read and wrote. Does not import or run anything under external/.
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

INPUTS = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "ref/PROJECT-STATE.md",
    "ref/analysis/button-af/FEATURE-SPEC.md",
    "ref/tasks/T15-afon-persistence-stage/decision-close.md",
    "ref/tasks/T19-settings-export-import/decision.md",
    "ref/tasks/T22-native-layout-pass/decision.md",
    "ref/tasks/T23-native-space-and-binding/decision.md",
    "ref/tasks/T26-image-tail-past-section-10/decision.md",
    "ref/tasks/T27-e147-touch-gate/decision.md",
    "ref/tasks/T27-e147-touch-gate/om-emu-touch-r2.patch",
    "ref/tasks/T30-v29-harness/README.md",
    "ref/tasks/T31-link-menu-row/decision.md",
    "ref/tasks/T32-free-chooser-editor-id/decision.md",
    "ref/tasks/T36-menu-strings/decision.md",
    "ref/tooling/om-emu/analysis/caduceus-om3/README.md",
    "external/MANIFEST.tsv",
]

# path, commit of the pinned tree the bytes were read from
SOURCES = [
    ("external/repos/androidfanman__caduceus-om3/README.md", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/NOTICE", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/LICENSE", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/firmware/src/editor.s", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/firmware/src/editor.ld", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/firmware/src/hrrow.s", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/firmware/src/crop.s", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/firmware/build.py", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/docs/FORMATS.md", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/docs/FILM_SIMULATION_ROADMAP.md", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/androidfanman__caduceus-om3/docs/USING.md", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/repos/WaltNara__om3-minigame/README.md", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/WaltNara__om3-minigame/LICENSE", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/WaltNara__om3-minigame/docs/STATUS.md", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/WaltNara__om3-minigame/shutter_sound/build_native.py", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/WaltNara__om3-minigame/tools/diagnostics/probe_games_row.s", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/WaltNara__om3-minigame/native/games_menu.s", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/WaltNara__om3-minigame/native/build_combined.py", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/repos/flatpanda__om-emu/README.md", "7785400180c7b5fc10df1f2e5895deee06a97084"),
    ("external/repos/flatpanda__om-emu/LICENSE", "7785400180c7b5fc10df1f2e5895deee06a97084"),
    ("external/repos/flatpanda__om-emu/emu/src/fw/models.mjs", "7785400180c7b5fc10df1f2e5895deee06a97084"),
    ("external/repos/xulfr__om-firmware-atlas/README.md", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/LICENSE", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/views/cameras/om3.md", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/views/projects/index.md", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/views/projects/caduceus-om3.md", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/views/research/om3.md", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/records/reference/hazards-om3.yaml", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/repos/xulfr__om-firmware-atlas/records/projects/camera-stuff.yaml", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
    ("external/gitinfo/androidfanman__caduceus-om3/forks.txt", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/gitinfo/androidfanman__caduceus-om3/log-oneline.txt", "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62"),
    ("external/gitinfo/flatpanda__om-emu/forks.txt", "7785400180c7b5fc10df1f2e5895deee06a97084"),
    ("external/gitinfo/flatpanda__om-emu/since-our-pin.log.txt", "7785400180c7b5fc10df1f2e5895deee06a97084"),
    ("external/gitinfo/WaltNara__om3-minigame/log-oneline.txt", "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1"),
    ("external/gitinfo/xulfr__om-firmware-atlas/log-oneline.txt", "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1"),
]

OUTPUTS = [
    "work/result.md",
    "work/out/projects.md",
    "work/out/discoveries.md",
    "work/out/areas.md",
    "work/out/task-impact.md",
    "work/out/to-fetch.md",
    "work/scripts/write_manifest.py",
]


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    h.update(path.read_bytes())
    return h.hexdigest()


def entry(rel: str, extra=None):
    path = ROOT / rel
    if not path.is_file():
        raise SystemExit(f"missing {rel}")
    data = path.read_bytes()
    row = {"path": rel.replace("\\", "/"), "sha256": hashlib.sha256(data).hexdigest(), "bytes": len(data)}
    if extra:
        row.update(extra)
    return row


def main():
    brief = entry("brief.md")
    inputs = [entry(p) for p in INPUTS]
    sources = [entry(p, {"commit": c}) for p, c in SOURCES]
    outputs = [entry(p) for p in OUTPUTS]
    manifest = {
        "task": "X1-external-same-camera",
        "brief_version": "2026-12-05",
        "brief_sha256": brief["sha256"],
        "external_commits": {
            "androidfanman/caduceus-om3": "e08b9f6c4d7ddd8eab2d53c70287648dcd20db62",
            "WaltNara/om3-minigame": "0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1",
            "flatpanda/om-emu": "7785400180c7b5fc10df1f2e5895deee06a97084",
            "flatpanda/om-emu-our-pin": "4e4ec4ef",
            "flatpanda/om-emu-touch-enable": "12a1f298a1ffb30b5cefe8e7abf1137569b36448",
            "xulfr/om-firmware-atlas": "a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1",
        },
        "inputs": inputs,
        "sources": sources,
        "outputs": outputs,
        "commands": [
            "python -I -c <list Atlas github.com/owner/name under records/>",
            "python -I -c <count ^commit <40 hex> in external/gitinfo/flatpanda__om-emu/since-our-pin.log.txt>  => 324",
            "python -I -c <print sys.version>",
            "node26 --version",
            "java -version",
            "python -I work/scripts/write_manifest.py",
        ],
        "tool_versions": {
            "python": "3.12.7",
            "node26": "v26.12.1",
            "java": "openjdk 25.0.5 Temurin-25.0.5+8",
        },
        "note": "work/evidence-manifest.json is omitted from outputs so a reader can hash this file directly. Gitinfo commit fields are the pinned head the precomputed log describes, not a commit that contains the gitinfo file.",
    }
    dest = ROOT / "work" / "evidence-manifest.json"
    dest.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(dest)
    print(len(dest.read_bytes()))


if __name__ == "__main__":
    main()
