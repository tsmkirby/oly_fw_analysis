# T21: the press after a custom zone is re-enabled, and Initialize All Settings on the bank-7 tail (emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** Two small emulator gaps remain from the last tasks:
- **T18** showed that disabling the AF-ON profile's custom zone (C3, `0x5a11[7]` → 0) moves the live zone to 2, while
  the held AF-ON press still publishes the saved C3 target. The press after C3 is **re-enabled** was never sampled at
  held edges: round 2's return OK left the bit at 0.
- **T20** stored profile A's codec v3 record in the bank-7 tail (live `0x62959b65`, M-image `+0x39465`) and showed it
  survives a save and a second session. Whether **Initialize All Settings** clears, keeps or defaults those bytes was
  not tested.

Read these first:
- `ref\tasks\T18-afon-outside-window-reads\decision.md`, Sol's two reviews (`run-20261130-093403-review`,
  `run-20261130-113701-review`) and the correction run `run-20261130-094730\` (`work\scripts\r2-05.mjs`, which you may
  adapt; `work\out\r2\05-avail\`, `05-stock\`, the per-edge capture method);
- `ref\tasks\T20-new-key-feasibility\decision.md` and its run `run-20261130-140316\` (`work\out\trial.md`,
  `work\scripts\trial-session.txt`);
- the accepted reset walk: run-11 `plan_v15.mjs` lines 370–380 (`-rs-seek`, `-rs-enter`, `-rs-row`, Yes), and
  `ref\tasks\T15f-reset-effect-control\decision.md`;
- the run-11 harness `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\` (`plan_v15.mjs`,
  `afon_hooks_v14.mjs`, `session_v5.mjs`, `codec_v3.mjs`, `real_v24.mjs`), import read-only.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`. Write your own
  scripts under `work\scripts\`; keep every script revision used for a recorded start.
- **At most five emulator process starts in total**, counting every start, including failed imports and ENOENT
  attempts. Count session opens separately; list dry imports separately. Keep `work\out\cmd\ledger.md`. **For every
  start**, save the command, stdout, stderr and the same-shell exit status as four separate raw files, never a combined
  stream; check the exit file is well formed before moving on. Invoke `node26` by name.
- **Stock controls** are run-11's `zoneK1eSession` without the candidate hook; list every direct setup write
  (including the inherited `session_v5.mjs` §H construction writes and the `0x120b` matrix override) in
  `work\out\setup-writes.md`. **Candidate sessions** use `afon_hooks_v14` unchanged. **Disable the inherited save
  witness** (`session_v5.mjs` lines 292–317 replace the shared `hle.finish`) in every capture, or, if a capture needs
  it, say so. Instrumentation is passthrough only. Label every other write as a trial write with address, bytes and
  reason.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source you used (including OM-Emu entry points and the launcher you invoke), and
  the brief you ran on.

## 1. Questions

1. **Re-enable** (`OBSERVED-EMU`). Candidate: AF-ON profile on C3 (stored by the AF-ON editor, native inputs), shooting
   on C3. Disable C3 by native OK and confirm `0x5a11[7]` = 0. Then **re-enable** C3 by native inputs and confirm
   `0x5a11[7]` = 1 **before** sampling (if a native OK does not set it, record the screens and try the route T18 run 1
   used; do not write the bit directly). At each state (enabled, disabled, re-enabled) capture separately: **AF-ON down
   (held), AF-ON up, S1 down**, with consumer bytes (decimal), the live zone, and a screenshot at each edge. Repeat the
   same states in the hook-free K1e control: live zone and S1-down bytes. Compare down with down.
2. **Initialize All Settings on the tail** (`OBSERVED-EMU`). In a session, store profile A's 26-byte codec v3 record in
   the bank-7 tail exactly as T20 run 03 did (one labelled write), and confirm a save. Then run Initialize All Settings
   → Yes by the accepted screen-matched walk. Report the 26 tail bytes, the `0x5b82` words, and `0x8b54[163]` (T15f's
   reset witness) before and after the reset, after a save, and in a second session; report the M-image bytes at
   `+0x39465` and the image's generation and halfword sum. Read live RAM at the correct addresses (T20 correction 5:
   `0xA36FD280 + 0x39465` = `0xA37366E5` for the mirror, if you read it).
3. **Conclusion.** (1) What the AF-ON press publishes after C3 is re-enabled, against stock. (2) Whether Initialize All
   Settings keeps, clears or defaults the bank-7 tail, against what T15e/T15f found for `0x5b82`. Take no decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\reenable.md`, `work\out\tail-reset.md`, `work\out\setup-writes.md`, `work\out\screens\`, `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, codec, plan, harness or OM-Emu; registering a new key; any acceptance decision or design choice;
hardware.
