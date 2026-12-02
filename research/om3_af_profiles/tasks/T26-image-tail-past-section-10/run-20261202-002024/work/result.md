# T26 result

1. **Task identifier and brief version used:** T26, brief version 2026-12-01. Section 0 is the binding scope: static only, labels `STATIC` and `INFERRED` only, nothing built, no route chosen, no emulator started. Section 4 is the correction round after Sol's review `run-20261202-000529-review`. Run 1's files under `work/out/` were kept. The corrected records are under `work/out/r2/`.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; Sol's review `ref/tasks/T26-image-tail-past-section-10/run-20261202-000529-review/review.md`; `ref/tasks/T22-native-layout-pass/decision.md`; `ref/tasks/T23-native-space-and-binding/decision.md` and that run's `work/out/loader.md`; `ref/tooling/om-emu/docs/firmware-container.md`; `ref/tooling/om-emu/analysis/caduceus-om3/README.md` §§2.1, 5, and 6; `ref/tooling/om-emu/docs/hle-gaps.md` §4.6.4; `ref/tooling/om-emu/docs/om1-settings-spec.md` (S-FLASHSAVE). Archived decompilations listed in section 4. Inputs re-hashed into `work/evidence-manifest.json`: `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin`. The launcher `tools/bin/run-ghidra.cmd` is hashed there. No OM-Emu patch was applied. The emulator was not started.

3. **Work performed:**
   Run 1, kept as recorded, with its two inline commands written out in full:
   - `python -I work\scripts\t26_scan.py`
   - `python -I work\scripts\t26_filter.py`
   - `tools\bin\run-ghidra.cmd -postScript T26List.java work\out\listing.txt 60021080 160 600211a0 90 60023f80 180 600244a0 50 60045640 60 60045e40 100 61aad000 420 60029b80 50 60029f00 50 6002a280 50 6040cf60 50 -log work\out\ghidra-list.log`
   - `python -I work\scripts\t26_power.py`
   - `tools\bin\run-ghidra.cmd -postScript T26Check.java work\out\check.txt 600211d6 600211dc 6002120d 60029bf4 60029f79 6002a305 60045679 60045ecb 600552f1 6005581b 60055844 600558e9 60055914 6005591c 60055929 60074a44 60074b94 60155965 6015f8db 60199c85 601c9858 60364dd5 60364de5 604a1c1c 604a1c4b 6070dd42 6070dd62 607f0b33 608057fc 608a2f09 608a2f2a 609ad417 611def0c 6176d5de 61816992 618acee4 618b3ee7 -postScript T26List.java work\out\listing2.txt 60055000 180 60074a20 50 60155940 40 604a1be0 40 600237c0 70 60022200 90 60029bd5 55 60045670 45 -log work\out\ghidra-check.log`
   - The call-pattern command was:

```
python -I -c "
import pathlib,struct
m=pathlib.Path('inputs/00_0100_50000020.decoded.bin').read_bytes()
BASE=0x60021020
o=0x61aadd6c-BASE
blob=m[o:o+0x60]
s=''.join(chr(c) if 32<=c<127 else ('|' if c==0 else '.') for c in blob)
print(s)
print(blob.hex())
# rel32/rel16 calls whose target is in 0x50002000..0x50003000
hits=[]
n=len(m)-7
for i in range(n):
    op=m[i]
    if op==0xDD:
        rel=struct.unpack_from('<i', m, i+1)[0]; kind='call32'
    elif op==0xDC:
        rel=struct.unpack_from('<i', m, i+1)[0]; kind='jmp32'
    elif op==0xFC and m[i+1]==0xFF:
        rel=struct.unpack_from('<i', m, i+2)[0]; kind='calls32'
    elif op==0xCD:
        rel=struct.unpack_from('<h', m, i+1)[0]; kind='call16'
    elif op==0xCC:
        rel=struct.unpack_from('<h', m, i+1)[0]; kind='jmp16'
    else:
        continue
    tgt=(BASE+i+rel)&0xFFFFFFFF
    if 0x50002000<=tgt<0x50003000:
        hits.append((kind, BASE+i, tgt))
print('callers', len(hits))
for h in hits:
    print('%s %08x -> %08x'%h)
"
```

   - `tools\bin\run-ghidra.cmd -postScript T26List.java work\out\listing3.txt 6070dd20 18 608a2ee0 18 607f0b10 16 618acec0 20 618b3ec0 16 600552c0 50 600557e0 40 -log work\out\ghidra-list3.log`
   - The string command was:

```
python -I -c "
import pathlib
m=pathlib.Path('inputs/00_0100_50000020.decoded.bin').read_bytes()
r=pathlib.Path('inputs/02_0106_458c0020.decoded.bin').read_bytes()
need=[b'olycompress', b'DCOLYMP', b'Execute_FirmwareUpdate', b'checksum', b'FIRMUP', b'Checksum']
out=[]
for name,b in (('main',m),('resource',r)):
    for s in need:
        idxs=[]
        start=0
        while True:
            i=b.find(s, start)
            if i<0: break
            idxs.append(i)
            start=i+1
            if len(idxs)>=8: break
        base=0x60021020 if name=='main' else 0x458c0020
        addrs=' '.join('%08x'%(base+i) for i in idxs)
        out.append('%s %s count_at_least %d %s'%(name, s.decode(), len(idxs), addrs))
pathlib.Path('work/out/updater-strings.txt').write_text('\n'.join(out)+'\n', encoding='utf-8')
print('\n'.join(out))
"
```

   Correction round:
   - `python -I work\scripts\t26_r2.py`
   - `tools\bin\run-ghidra.cmd -postScript T26R2.java work\out\r2\ghidra.txt work\out\r2\rel-sites.txt -log work\out\r2\ghidra.log` (the run that wrote the 1,032-line listing; an earlier compile failure and a shorter reference dump were superseded by this file)
   - `python -I work\scripts\t26_r2_manifest.py`

4. **Files examined:**
   - `inputs/00_0100_50000020.decoded.bin`. Runtime base `0x60021020`. Correction listings in `work/out/r2/ghidra.txt`: `FUN_600455c5` from `0x60045640`, `FUN_60045f44`, `FUN_6005a3aa` from `0x6005a3aa` and from `0x6005a430`, `FUN_607f0ab7` at `0x607f0ab7` and `0x607f0b33`, `FUN_60d41e05`, `FUN_600210c5`, and the four aligned-word sites `0x608f3480`, `0x60964990`, `0x60d434f0`, `0x61212320`.
   - Archived decompilations: `600455c5.c`, `60045f44.c`, `6005a3aa.c`, `6005a249.c`, `6005a7d6.c`, `600210c5.c`, `60021364.c`, `600237f1.c`, `60030088.c`, `60043fc7.c`, `60024018.c`, `600241a6.c`, `60024470.c`, `607f0ab7.c`, `60d41e05.c`, `604174c5.c`, `6041803a.c`, `60416fac.c`, `6004f3bd.c`, `600219ed.c`, `60022224.c`, `60022087.c`, `600231ed.c`, `600608a9.c`.
   - `inputs/02_0106_458c0020.decoded.bin` was scanned in run 1 and not disassembled. `ref/` was not modified.

5. **Files created:** run 1's files remain. This round added, all under `work/`:
   - `work/result.md` (this file, rewritten for the correction)
   - `work/evidence-manifest.json`
   - `work/out/r2/tail-block.md`, `work/out/r2/runtime-range.md`, `work/out/r2/routes.md`
   - `work/out/r2/bytes.txt`, `work/out/r2/rel-sites.txt`, `work/out/r2/ghidra.txt`, `work/out/r2/ghidra.log`
   - `work/scripts/t26_r2.py`, `work/scripts/T26R2.java`, `work/scripts/t26_r2_manifest.py`

6. **Findings:** Section 0 limits the tags to `STATIC` and `INFERRED`.
   1. `STATIC` The non-`ff` span is runtime `0x61aad000`–`0x61aaddc0`, file `0x01a8bfe0`–`0x01a8cda0`, flash `0x51a8c000`–`0x51a8cdc0` (3,520 bytes). The flash end run 1 watched, `0x51aaddc0`, is the runtime end minus `0x10000000`. The file mapping uses a delta of `0x10021000`.
   2. `STATIC` The first bytes at `0x61aad000` decode as MN103 stores. None of the first eight u32s is a length of `0xdc0`, `0x1000`, or 3,492. The final u32 `0x0000206b` is the end of the string `clk ` and a NUL. It is neither the sum of the preceding u32s (`0x14ddec97`) nor that sum's negation. The span sum is `0x14de0d02`.
   3. `STATIC` `0x607f0b33` is the listing instruction `mov (0x51eb6106),D2` inside `FUN_607f0ab7`. The reference table has zero references to the entry and to that address. The previous instruction is the undefined opcode `udfu14`. The byte at flash `0x51eb6106` (runtime `0x61ed7106`) is `0xff`, outside the 3,520-byte span. The load stays unresolved.
   4. `STATIC` Of the 1,466 relative-transfer patterns into the tail, zero are instruction starts. 1,152 sit inside another instruction and 314 have no instruction. Four aligned words that name the blob are displacement bytes inside `call` instructions.
   5. `STATIC` `FUN_600210c5` does not use `0x61aa4800` or the image-end constants as immediates. `FUN_60024018` passes class 0, 1, or 2 to `FUN_60024470`. The class-0 bases in that dispatcher start at `0x62321000`, `0x6273a900`, and `0x62424700`, all past `0x62020fe0`. The startup walk stops at the calls listed in `work/out/r2/runtime-range.md`. Secondary-CPU and DMA coverage stays open.
   6. `STATIC` In `FUN_600455c5` the 32-byte fill at `0x60045679`–`0x60045696` precedes `mov 0xa,D0` at `0x600458bc` and `call 0x60045ed5` at `0x600458be`. The file bytes at `0x61aae600` are `0xff`. A direct branch to the entry `0x600455c5` was not found.
   7. `STATIC` `FUN_60045f44` calls `0x60045e6c` with D0 = 10 at `0x60045f88` when A0 < 10, and `FUN_6005a3aa` stores that end and section n's dest through the pointer table at `0x60091dcc`, whose first word is `0x99700000`. The `n = 10` arm calls `0x6005a7d6` and does not call the selector. What those registers do is unknown (hle-gaps §4.6.4, Caduceus §6).
   8. `STATIC` The upper loader's checksum and transform conclusions stay inside T23's walked edges and the stops in `loader.md`, plus decision correction 3 (omitted controller routines, the indirect jump at `0x6006933f`, CRC constants).
   9. `STATIC` Reset executes from `0x50000082` and jumps to `0x600210c5`. The word loop stores to `0x50002000`. Call encodings target `0x50002909` and `0x50002a15`. Those operations do not name the backing device. `FUN_60022224` writes `0x98d01108`, `0x98d011c0`, `0x98d01800`, and `0x98d01804`. `FUN_600219ed` calls it four times, `FUN_600231ed` returns it, and `FUN_600608a9` calls it together with `FUN_60022087`. The settings note identifies `0x98d01800` as the settings-save program register. None of the inspected bodies shows an instruction that unmaps `0x50xxxxxx`. Read blocking, remapping, and execution from `0x51xxxxxx` after the DRAM jump stay unknown.
   10. `STATIC` `0x60d41ea8` is `mov 0x60ef7726,D0` inside `FUN_60d41e05`, reached from `bne` at `0x60d41e3b`. That arm calls `FUN_604174c5`. The other arm calls `FUN_6041803a`. Both reach `FUN_6004f3bd` through `FUN_60416fac`. The bodies read before that call do not sum image words. The container sum is the sum of u32 words of head, descrambled body, and tail. A word edit changes that total by the word's delta. A second edit of the opposite delta, including a rebuilt fixing word at tail offset `0x1c`, preserves the total. OM-3 updater acceptance past `FUN_6004f3bd` stays open.
   11. `INFERRED` No route is chosen. Extending section 10 changes one immediate, the container word total, the trailer destination if the new end covers `0x61aae600`, and the end word `FUN_60045f44` stores for `n < 10`. A copier already exists for the 4 KiB block. Calls after the DRAM jump encode targets inside the written window at `0x50002000`. Per-route established, likely, unknown, and hardware items are in `work/out/r2/routes.md`.

7. **Evidence for each claim:**
   1. `work/out/r2/bytes.txt` lines 6–17. Run 1 counts: `work/out/scan.txt` lines 46–63.
   2. `work/out/listing.txt` at `0x61aad000`. `work/out/r2/bytes.txt` lines 36–53.
   3. `work/out/r2/ghidra.txt` FUNC-AT `607f0b33` and the range at `0x607f0b33`. `607f0ab7.c`. `work/out/r2/bytes.txt` lines 72–76.
   4. `work/out/r2/bytes.txt` lines 97–99. `work/out/r2/ghidra.txt` REL-TRIAGE and the four ranges at `0x608f3480`, `0x60964990`, `0x60d434f0`, `0x61212320`.
   5. `work/out/r2/ghidra.txt` STARTUP and REFS-TO `60024018` / `600241a6`. `60024018.c`, `60024470.c`, `600241a6.c`, `600237f1.c`, `60030088.c`, `60043fc7.c`, `60021364.c`.
   6. `work/out/r2/ghidra.txt` at `0x60045679`, `0x600458bc`, and `0x600458be`. `work/out/r2/bytes.txt` line 17. `600455c5.c`.
   7. `work/out/r2/ghidra.txt` at `0x60045f60`–`0x60045ff5` and `0x6005a437`–`0x6005a458`. `work/out/r2/bytes.txt` lines 78–91. `hle-gaps.md` §4.6.4. Caduceus §6.
   8. `ref/tasks/T23-native-space-and-binding/run-20261201-025509/work/out/loader.md` lines 9–15 and 39–50. `decision.md` correction 3.
   9. `work/out/listing.txt` at `0x6002109a`–`0x600210a8` and `0x60021213`. `60022224.c`, `600219ed.c`, `600231ed.c`, `600608a9.c`, `60022087.c`. `om1-settings-spec.md` S-FLASHSAVE.
   10. `work/out/r2/ghidra.txt` at `0x60d41e05`–`0x60d41ebd` and FUNC-AT `60d41ea8`. `60d41e05.c`, `604174c5.c`, `6041803a.c`, `60416fac.c`, `6004f3bd.c`. `firmware-container.md` line 80. Caduceus §5.
   11. `work/out/r2/routes.md`.

8. **Tests and outcomes:**
   - PASS. Flash end: `0x50000020 + (0x61aaddc0 - 0x60021020) = 0x51a8cdc0`, and the byte at that file offset is `0xff`.
   - PASS. Relative-transfer recount is 1,466, matching `work/out/scan.txt`, and zero of those sites are instruction starts.
   - PASS. `mov 0xa,D0` at `0x600458bc` falls through to `call 0x60045ed5` at `0x600458be`, after the fill at `0x60045696`.
   - BOUNDARY. `FUN_607f0ab7` has no references. The load at `0x607f0b33` stays unresolved.
   - BOUNDARY. The startup clear stops at the callees named in claim 5. Secondary CPU and DMA stay open.
   - BOUNDARY. Updater acceptance stops at `FUN_6004f3bd`.
   - BOUNDARY. No emulator run. The brief forbids one.

9. **New versus previously established:**
   - Claim 1 corrects run 1's flash-end watch `0x51aaddc0`. The runtime span confirms run 1's claim 3 and T22's section-10 end.
   - Claim 2 bounds the header and checksum sentences run 1 stated without this check.
   - Claim 3 keeps `0x607f0b33`, which run 1 dropped, as an unresolved candidate.
   - Claim 4 accounts for the 1,466 patterns run 1 left untriaged.
   - Claim 5 corrects run 1's claim 10: `0x60024018` passes a class to `0x60024470`. It is not the heap bound.
   - Claims 6 and 7 record the fill-before-copy order and the `0x60045f44` region dependency that Caduceus §6 and hle-gaps §4.6.4 already describe. Run 1 had left the order unknown.
   - Claim 8 restates T23's stops, including decision correction 3.
   - Claim 9 separates the observed fetches and stores from the device. Run 1 had treated the program path and the DMA path as leaving the chip unreadable.
   - Claim 10 identifies `0x60d41ea8` as a site inside `FUN_60d41e05` and states checksum invalidation as a change to the summed word total.
   - Claim 11 takes no decision.

10. **Remaining uncertainties.** Who calls `FUN_600455c5`. Whether a clear or a DMA descriptor or a secondary CPU covers the `0xff` span. What the `0x99700000` registers do, and what `0x98800348` does with `0x61c00000`. Which device backs the stores to `0x50002000`, and whether `0x51xxxxxx` is executable after the jump to DRAM. Whether the updater path past `FUN_6004f3bd` reads a changed tail or a changed section-10 end. The computed reference edges whose bytes do not contain the target literal.

11. **Recommended next actions.** A hardware probe of the `0xff` span if a route needs Q6 answered. Leave the route choice until that probe, and until a camera load of a raised section-10 end, if that route is the one under consideration. The updater question past `FUN_6004f3bd` is a further static walk, separate from the route choice.

12. **Deviations from the brief:** The correction round follows section 4: run 1's outputs were not overwritten, and the corrected records are under `work/out/r2/`. Run 1 had abbreviated the two inline scans; section 3 records them in full. The optional listing-order fix, the label on the two extra section-table samples, and fixed-width addresses are in the r2 records. Run 1's `runtime-range.md` and `refs.txt` were not edited. The startup clear has a stop point rather than numeric bounds, and that stop is stated in claim 5.
