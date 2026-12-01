# T23: native packaging follow-up: candidate code space, the `0x216` binding home, and the section-7 loader (static)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-01 · Workspace: `ref\` (research tree), `inputs\`, `projects\` (Ghidra), `om-emu\` (read only)

## 0. Context and rules

**Why this task exists.** T22 (closed, findings established) showed that the prototype overlay and the archived
installer conflict as drawn, and that the added native code (an incomplete sketch of 814–1,648 bytes plus a 48-byte
face helper, before lifecycle code) has no established home: the union leaves windows of at most 43 bytes in the known
tails. T22 listed larger stock `ff` runs at the ends of other sections, but nobody has checked that nothing uses them.
T4/T4b also left the duplicate `0x216` binding record and the section-7 loader open. This task gathers the static
evidence for those three items. It builds nothing and chooses nothing.

Read these first:
- `ref\tasks\T22-native-layout-pass\decision.md`, both Sol reviews (`run-20261130-221205-review`,
  `run-20261201-023634-review`), and the correction run `run-20261201-005434\work\out\r2\` (`layout.md`,
  `measure.txt`, `inventory.md`);
- `ref\tasks\T4-afon-packaging\decision.md`, `ref\analysis\button-af\readiness\t4-afon-packaging\` (`README.md`,
  `out\packaging-c1.md`, `out\listings\`), `ref\tasks\T4b-afon-boot-order\decision.md` and its README;
- `ref\HARDWARE-STAGE0-RECORD.md` (Findings 2 and 5, the task-context repair, "Completed verification").

**Rules.**
- **Static only.** No emulator starts. Ghidra is read-only (`-readOnly -noanalysis`, via the launcher). Write scripts
  under `work\scripts\` and keep every revision used for a recorded output. Do not modify anything under `ref\`,
  OM-Emu or the harness.
- **Labels.** Use only `STATIC` (file and line, or address) and `INFERRED`.
- **Manifest.** Hash every compared source you used, the brief, and every script.

## 1. Questions

1. **Candidate code space** (`STATIC`). For each stock `ff` run of at least 256 bytes inside a loaded section (T22 r2
   lists the section-10 tail `[0x61aa42f0, 0x61aa4800)`, section-5 `[0x60adb5a0, 0x60adb800)`, section-3
   `[0x6081fe00, 0x60820000)`, section-8 `0x617e45e0`, section-9 `0x619a966c`, section-6 `0x60f49580`; add any others
   you find), give: exact half-open interval; whether any absolute word, PC-relative reference or computed range in
   the image reaches into it (search the decoded main and resource 0106 for every address in the run and for the
   section's end immediates); whether a copy, clear, checksum or DMA descriptor covers it (the loader's `end − dest`
   copy includes section tails: say what that implies); its word2 flag; and the branch reach from the section-2/4
   hook sites T22 lists (the instruction forms available and their ranges). Classify each run as: referenced, covered
   by a copy only, or no reference found. Do not call any run free; say what remains unproven (Q6: secondary-CPU or
   DMA use cannot be excluded statically).
2. **The `0x216` binding home** (`STATIC`). Find every reader of the binding array at `0x615c540c` (directory
   `0x615cc934`, `+4` base, `+8` count `0x01a0`): the three known walkers (`0x6124f4f8`, `0x6124f579`, `0x6124f650`)
   and every multiply-by-24 or stride-24 index site T4b left untied. For each, state whether it can reach index 62
   (`0x615c59dc`) or 151 (`0x615c6234`) and under what key or loop bound (first match, full scan, indexed). Conclude
   whether either duplicate is statically unreachable, reachable only after its twin, or open.
3. **The section-7 loader** (`STATIC`). Starting at `0x60045ed5` (mode `0x10200`), walk the flash-read callees to a
   stated bound and list every routine that writes the destination or reads the copied bytes: is there an inflate, a
   transform, a checksum or CRC, or a hardware-engine call? Say where the walk stopped and why. Does anything read the
   descriptor's word2?
4. **Conclusion.** Which candidate runs (if any) have no static reference and could hold the estimated code, and what
   would still be needed to use them (hardware evidence, Q6); which `0x216` record (if any) is statically unreachable;
   and what the section-7 walk adds to the compression question. Take no decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\space.md` (question 1), `work\out\binding.md` (question 2), `work\out\loader.md` (question 3).
- `work\evidence-manifest.json`.

## 3. Out of scope

Building or assembling any code or image; choosing a home; changing the hook, codec, plan, harness or OM-Emu;
the native lifecycle inventory (a later task); any acceptance decision or design choice; hardware.
