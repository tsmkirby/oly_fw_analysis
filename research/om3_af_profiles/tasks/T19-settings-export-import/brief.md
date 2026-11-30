# T19: settings save/load and external backups: what happens to `0x5b82` (static, emulator where reachable)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The AF-ON profile lives in the 13 unnamed u16 words of `0x5b82` (codec v3, CRC-16; the three
named words 5, 12 and 13 are the art-filter cursors and are excluded). FEATURE-SPEC item 3 requires a decision on how
the profile behaves with reset, custom modes (C1–C4), **settings save/load, and backup files from OM Workspace or
OI.Share**. Reset and C1 recall are settled (T15e/T15f: reset leaves `0x5b82`; T10 and T15: mode C1 does not store this
key, so the profile is global). Settings export and import have not been looked at. An import could write all 16 words
(restoring an old or foreign profile, or zeros), only the named words, or nothing; and the firmware's import validation
might reject or default a key whose unnamed words are non-zero.

Read these first:
- `ref\analysis\button-af\FEATURE-SPEC.md` (item 3);
- `ref\tasks\T10-afon-profile-storage-5b82\decision.md` (the leftover-reader audit and its static method);
- `ref\tasks\T2-cell-ownership\decision.md` and `ref\tasks\T2b-cell-ownership-gaps\decision.md` (setters, whole-key
  default `0x604193ca`/`0x60063962`/`0x6006398b`, replay queue `0x600630a3` and fillers, span copies);
- `ref\tasks\T15e-reset-5b82-trace\decision.md` and `ref\tasks\T15f-reset-effect-control\decision.md` (reset; the bank-7 save image, M/E saves);
- `ref\tasks\T16b-cursor-widget-write-set\decision.md` (storage at `0x62920CA6`, M-image offset `+0x5a6`);
- the run-11 harness `codec_v3.mjs` (read-only import).

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`. Write your own
  scripts under `work\scripts\`.
- **Ghidra is read-only** (`-readOnly -noanalysis`, via the launcher).
- **At most six emulator process starts in total**, counting every start, including failed imports. Count session
  opens separately and list dry imports separately. Keep `work\out\cmd\ledger.md`; for each start save the command,
  stdout, stderr and the same-shell exit status as four separate raw files, never reassembled; check the exit file is
  well formed. Use `node26` by name. Keep every script revision used for a recorded start.
- **Native inputs and passthrough instrumentation** only, apart from labelled trial writes. Do not wrap the shared
  `h.finish`; if an inherited helper does, say so.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source you used, and the brief you ran on.

## 1. Questions

1. **What exists** (`STATIC`). Find every firmware path that exports or imports camera settings as a whole: an in-camera
   save/load to card (if the OM-3 has one; look for the menu strings and handlers in the resource image), the PTP/USB
   commands OM Workspace uses for camera-settings backup and restore (vendor operation codes and their handlers), and
   any OI.Share / Wi-Fi equivalent. For each, give the entry point, the menu or operation code, and the buffer format.
   If one does not exist on this firmware, say so with the evidence.
2. **Is `0x5b82` included?** (`STATIC`). For each path: does the exported image include `0x5b82` (by key table, by bank,
   or as a raw copy of the M/E save image)? Does it carry all 16 words or only the registered ones? On import, which
   writer stores it: per-index setter, whole-key copy, span copy, or a raw image copy? Is there validation (range
   tables, defaults on mismatch, a version or model check) that would change unnamed words?
3. **Observed, where reachable** (`OBSERVED-EMU`). If any path can be driven in OM-Emu (menu-driven card save/load, or a
   PTP operation the emulator can deliver without modification), do so: with profile A stored (`pas-presave` words,
   one labelled seed write), export, change the profile (or clear it by one labelled write), import, and report the 16
   words and the `codec_v3` decode after each step and in a further session. If no path is reachable, say why and stop
   at the static answer.
4. **Conclusion.** For each path: is the profile carried, dropped, zeroed or replaced, and is the failure safe (decode
   to "no profile", AF-ON falls back to All)? List the design choices this leaves (for example: accept that a backup
   carries the profile; document; or exclude). Take none.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\paths.md` (questions 1–2, 4), `work\out\trial.md` (question 3, if run), `work\out\screens\`,
  `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, codec, plan, harness or OM-Emu; adding PTP or card support to OM-Emu; any acceptance decision or
design choice; hardware; OM Workspace or OI.Share themselves (only the camera side).
