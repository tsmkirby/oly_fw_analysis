# Hashes the files this audit read and the records it wrote.
# Reads only. Writes work/evidence-manifest.json.
import hashlib, json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))

PINS = {
    "atx/fenykl": "3d676fc60dc9914f3d0954c33279dbf46ba518ac",
    "leanderkuehnel0/fovea": "0e74bbfea8270d3a4d1074212063e5042d65fb42",
    "cfu288/EPM2Mod": "6e5ade9e45dcccefc7f4c80b666a591192142b98",
    "nsud-dev/olympus-firmware-notes": "4adfbf1a0bb749f05bd8cf35649af84ec94c78bc",
    "Meghnus/om10mi-mods": "c1f31d44bd5fc4b8e468ea0fa0d266d776ffd33d",
    "Meghnus/oly-truepic-harness": "6ab5004aa0f373f3b1019c0ccf20d0f3bf8af8ef",
    "cakelesscoder/caduceus-ep7": "1bda928f9740299937e95f37d3d0cbe38220a360",
    "phocean/omsystem-ep7": "d3e43f7d8da23eb789f8aaf2cb7291f71c44834a",
    "hessius/Caduceus-EM10IV": "573443b1f68dfe1b3f07bff5376cb4a5791e3bb9",
    "yogihybo/Olympus-EM5ii-Firmware": "a0d002e9e343cb5889cf18632bc4fc1272f081ff",
    "harshmandan/em5ii-fw": "6deb982ffdb2426f4009888e74b0af4d431381c5",
    "cmdada/em10-fw": "6adb3bef36239859ae3fcd94b0dbb7db6de6ffa1",
    "meukmachine/em10_mk1": "4978baa4b74e765a0f2a3ede4f99a095e75b554b",
    "dfeldt91-blip/E-M1-Miii": "cc06ab9876e4f0948bbf1f09b5ada0ec74d4c53f",
    "Cribug2022/open-em1m3": "77924dc05decb6879e9939648993111433601b7e",
    "nivag8899/olympus-em1m3-research": "010240a74cce13b59c9494a86ef1330902d6b1fe",
    "RemeraLl1/epl9-lab": "cfac45eb2d2b660169b6a955524d1913cf3b2c5a",
    "thrains0220-byte/ep5-fw-reverse": "2f5e6bed61947ae7906638a4304176e1bde1e8ce",
    "Ilia/pen-ep-mods": "f988f7b5ac08ea4e3d2513d7d222ff74bf3f0b6f",
    "MrJoshMurray/ep1-film-mod": "1d2e765ca6dc379109edade939209c944c019433",
    "MrJoshMurray/ep1-no-ibis-mod": "3d163eb689fbd2145bbf03a12b136611a91cf2aa",
    "superhighfives/mark-one": "877e926fd0e6af4a1aab8e30b907f2dadf949831",
    "iampaulc/open-camera-firmware": "db6db7d4af52b39f5a06443bfcd6aef21f8f6e94",
}

FOLDER = {k: k.replace("/", "__") for k in PINS}

OURS = [
    "brief.md",
    "TASK.md",
    "templates/result.md",
    "ref/PROJECT-STATE.md",
    "ref/analysis/button-af/FEATURE-SPEC.md",
    "ref/tasks/T30-v29-harness/README.md",
    "ref/tasks/X0-external-audit/owner-instructions.md",
    "ref/tooling/om-emu/analysis/caduceus-om3/README.md",
    "ref/tooling/om-emu/analysis/oly-fw-analysis/README.md",
    "ref/tooling/om-emu/analysis/om-c-firmware/README.md",
    "external/MANIFEST.tsv",
]

# path under external/repos/<folder>, repo key
EXTERNAL = [
    ("atx/fenykl", "README.md"),
    ("atx/fenykl", "LICENSE"),
    ("atx/fenykl", "sdk/README.md"),
    ("atx/fenykl", "sdk/docs/ui.md"),
    ("atx/fenykl", "sdk/docs/config.md"),
    ("atx/fenykl", "sdk/docs/fnfunc.md"),
    ("atx/fenykl", "sdk/docs/event.md"),
    ("leanderkuehnel0/fovea", "README.md"),
    ("leanderkuehnel0/fovea", "LICENSE"),
    ("leanderkuehnel0/fovea", "sdk/docs/ui.md"),
    ("cfu288/EPM2Mod", "README.md"),
    ("cfu288/EPM2Mod", "LICENSE"),
    ("cfu288/EPM2Mod", "NOTICE.md"),
    ("cfu288/EPM2Mod", "docs/dev/load-order.md"),
    ("cfu288/EPM2Mod", "docs/reference/code-space-map.md"),
    ("cfu288/EPM2Mod", "docs/guide/focus-peaking.md"),
    ("cfu288/EPM2Mod", "docs/camera-log/2026-11-21-peaking-mf.md"),
    ("nsud-dev/olympus-firmware-notes", "README.md"),
    ("nsud-dev/olympus-firmware-notes", "LICENSE"),
    ("nsud-dev/olympus-firmware-notes", "docs/overview.md"),
    ("nsud-dev/olympus-firmware-notes", "docs/features/saved-settings-and-menu-rows.md"),
    ("nsud-dev/olympus-firmware-notes", "docs/firmware/patching-techniques.md"),
    ("nsud-dev/olympus-firmware-notes", "docs/features/autofocus.md"),
    ("nsud-dev/olympus-firmware-notes", "docs/features/card-mods.md"),
    ("Meghnus/om10mi-mods", "README.md"),
    ("Meghnus/om10mi-mods", "LICENSE"),
    ("Meghnus/om10mi-mods", "NOTICE"),
    ("Meghnus/oly-truepic-harness", "README.md"),
    ("Meghnus/oly-truepic-harness", "LICENSE"),
    ("Meghnus/oly-truepic-harness", "NOTICE"),
    ("cakelesscoder/caduceus-ep7", "README.md"),
    ("cakelesscoder/caduceus-ep7", "LICENSE"),
    ("phocean/omsystem-ep7", "README.md"),
    ("phocean/omsystem-ep7", "LICENSE"),
    ("hessius/Caduceus-EM10IV", "README.md"),
    ("hessius/Caduceus-EM10IV", "LICENSE"),
    ("hessius/Caduceus-EM10IV", "port/docs/test_logs/phase4_hardware.md"),
    ("yogihybo/Olympus-EM5ii-Firmware", "README.md"),
    ("yogihybo/Olympus-EM5ii-Firmware", "LICENSE"),
    ("harshmandan/em5ii-fw", "README.md"),
    ("cmdada/em10-fw", "README.md"),
    ("cmdada/em10-fw", "LICENSE"),
    ("cmdada/em10-fw", "plugins/Makefile"),
    ("cmdada/em10-fw", "plugins/loader/loader.c"),
    ("meukmachine/em10_mk1", "README.md"),
    ("meukmachine/em10_mk1", "docs/STATUS.md"),
    ("dfeldt91-blip/E-M1-Miii", "README.md"),
    ("Cribug2022/open-em1m3", "README.md"),
    ("Cribug2022/open-em1m3", "LICENSE"),
    ("Cribug2022/open-em1m3", "CONFLICT_REPORT.md"),
    ("nivag8899/olympus-em1m3-research", "README.md"),
    ("RemeraLl1/epl9-lab", "README.md"),
    ("thrains0220-byte/ep5-fw-reverse", "README.md"),
    ("thrains0220-byte/ep5-fw-reverse", "NOTICE.md"),
    ("thrains0220-byte/ep5-fw-reverse", "docs/rc2-first-trial.json"),
    ("Ilia/pen-ep-mods", "README.md"),
    ("Ilia/pen-ep-mods", "LICENSE"),
    ("Ilia/pen-ep-mods", "NOTICE.md"),
    ("MrJoshMurray/ep1-film-mod", "README.md"),
    ("MrJoshMurray/ep1-film-mod", "LICENSE"),
    ("MrJoshMurray/ep1-no-ibis-mod", "README.md"),
    ("MrJoshMurray/ep1-no-ibis-mod", "LICENSE"),
    ("superhighfives/mark-one", "README.md"),
    ("superhighfives/mark-one", "LICENSE"),
    ("iampaulc/open-camera-firmware", "README.md"),
    ("iampaulc/open-camera-firmware", "LICENSE"),
]

GITINFO = []
for repo, folder in FOLDER.items():
    for name in ("log-oneline.txt", "log-stat.txt", "branches.txt", "tags.txt"):
        GITINFO.append("external/gitinfo/%s/%s" % (folder, name))

OUTPUTS = [
    "work/result.md",
    "work/out/projects.md",
    "work/out/discoveries.md",
    "work/out/areas.md",
    "work/out/task-impact.md",
    "work/out/to-fetch.md",
    "work/scripts/build_manifest.py",
]


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def entry(rel, role, repo=None):
    path = os.path.join(ROOT, rel.replace("/", os.sep))
    if not os.path.isfile(path):
        raise SystemExit("missing " + rel)
    item = {
        "path": rel.replace("\\", "/"),
        "sha256": sha256(path),
        "bytes": os.path.getsize(path),
        "role": role,
    }
    if repo:
        item["repo"] = repo
        item["commit"] = PINS[repo]
    return item


def main():
    sources = [entry(p, "ours") for p in OURS]
    for repo, rel in EXTERNAL:
        full = "external/repos/%s/%s" % (FOLDER[repo], rel)
        sources.append(entry(full, "external", repo))
    for rel in GITINFO:
        sources.append(entry(rel, "gitinfo"))
    outputs = [entry(p, "output") for p in OUTPUTS]
    brief = next(s for s in sources if s["path"] == "brief.md")
    doc = {
        "task": "X3-external-other-bodies",
        "brief_version": "2026-12-05",
        "brief_sha256": brief["sha256"],
        "inputs": [],
        "inputs_note": "Decoded main and resource 0106 were not opened. This audit reads documents only.",
        "pins": [
            {"repo": repo, "commit": commit, "folder": "external/repos/" + FOLDER[repo]}
            for repo, commit in PINS.items()
        ],
        "sources": sources,
        "outputs": [
            {"path": o["path"], "sha256": o["sha256"], "bytes": o["bytes"]}
            for o in outputs
        ],
        "commands": [
            "python -I inventory of external/repos top-level entries for the 23 in-scope clones",
            "python -I unique Author lines from external/gitinfo/<repo>/log-stat.txt",
            "python -I licence-file headers for the in-scope clones",
            "python -I work/scripts/build_manifest.py",
        ],
        "tool_versions": {
            "python": sys.version.split()[0],
            "ghidra": "not used",
            "node26": "not used",
            "om-emu": "not used",
        },
        "not_executed": "No script, binary, firmware tool, or test from external/ was built or run.",
    }
    out = os.path.join(ROOT, "work", "evidence-manifest.json")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        json.dump(doc, f, indent=2)
        f.write("\n")
    print("wrote", out, "sources", len(sources), "outputs", len(outputs))


if __name__ == "__main__":
    main()
