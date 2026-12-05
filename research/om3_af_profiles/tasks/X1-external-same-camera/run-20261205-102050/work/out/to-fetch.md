# Repositories the Atlas names that are not cloned

Taken from `github.com/owner/name` in `external/repos/xulfr__om-firmware-atlas/records/` at `a7f8cb6`. `xulfr/om-emu` is omitted: its branches are already in `external/gitinfo/flatpanda__om-emu/`. WaltNara/om3-minigame is cloned and is not on this list; the Atlas does not mention it.

## https://github.com/fernandezk26/camera-stuff

OM-3 downstream fork. The Atlas says fixes are tried here before they are offered to Caduceus, and that the fork publishes no releases (`records/projects/camera-stuff.yaml`, source pin `47903fd` on `FORK.md`). The aperture-ring and halation-limit commits are already on the Caduceus remotes (Hobbyman-Jones, p-eh). Fetch this if a later pass needs commits that never appeared on those remotes. Not required to finish the AF-ON menu work.

## https://github.com/necrostaz/omkit

OM-5 Mark II loader: flash once, then core and modules from the card. Atlas pin in `records/sources/omkit.yaml` is `cc55893`. Different camera and a different extension model from our in-image hooks. Research lead for packaging only. Out of X1's implementation scope.

## https://github.com/tadejs/caduceus-om5

Caduceus-family port toward the original OM-5, not OM-3. Atlas source pin `d8fd0cc` on `docs/PORT_OM5.md`. No OM-3 AF-ON transfer until someone shows the same functions. Out of scope for X1 beyond the index.

## https://github.com/aabramovsky/om5-ii-jp-english-research

English strings in the Japanese-market OM-5 Mark II language slot, resource-only. Atlas pin `2ee2d596` on `README.md`. Adjacent to T36's resource-table question and a different body. Our substitution route does not need it.

## https://github.com/nsud-dev/ghidra-mn103

MN103/AM33 processor module for Ghidra. The E-M5 III notes repository is already cloned and is where the Atlas's om-emu patches live; this module repository is not. Fetch only if our Ghidra module and this one need a byte-level comparison. Not used by X1.
