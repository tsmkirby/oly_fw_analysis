# T16 result

1. **Task identifier and brief version used:** T16, brief version 2026-11-29. What the stock type-3 cursor editors write in key `0x5b82`. This file is the correction after review `ref/tasks/T16-art-cursor-editor-writes/run-20261129-223508-review/review.md` (REJECT). The emulator run was not repeated. No emulator process and no Ghidra session was started in the correction.

2. **Research baseline used:**
   - `ref/tasks/T2-cell-ownership/decision.md`, `ref/tasks/T2b-cell-ownership-gaps/decision.md`, and the T2 correction run `run-20261117-220544` (`work/result.md` claim 8, `work/out/af-profile-fields-v1.txt`, `work/out/c1-cycle-v21.txt`, `work/scripts/own_5b82_v21.mjs`).
   - `ref/tasks/T15-afon-persistence-stage/decision-run10.md`, `decision-owner-art.md`, `decision-close.md`.
   - Run-11 harness `plan_v15.mjs` (`artOps`), `real_v24.mjs`, `afon_hooks_v14.mjs`, `codec_v3.mjs`, and `work/out/t15r11-identity/identity.json` (`pas-presave`).
   - `ref/analysis/review/setting-name-candidates.json`. Existing listing under `ref/analysis/decompiled-main/`: `functions.tsv`, `functions/6041937f.c`, `functions/60063431.c`, `functions/600634ee.c`, `functions/600630a3.c`, `functions/6006398b.c`, `functions/60063567.c`.
   - Image bytes checked in `inputs/00_0100_50000020.decoded.bin` (33554368 bytes) and resource names in `inputs/02_0106_458c0020.decoded.bin`. Hashes are in `work/evidence-manifest.json`.
   - OM-Emu was the pinned checkout `om-emu`, model E147, used read-only. No patch was applied by this task. `models.mjs` line 596 sets `touch: false` for E147. `play.mjs` line 2196 throws `touch is off (--touch off)` when `touch_on` is false.

3. **Work performed:**
   - Original run, not repeated: `python -I work/scripts/scan_editors_v1.py`; `python -I work/scripts/extract_profile_a.py`; `node26 work/scripts/probe_v1.mjs dry om-emu` (ledger 00, plus the earlier uncaptured dry import pre-00); `discover` (ledger 01, two sessions); `effect` (02, one session); `color` (03, one session); `commit` (04, one session); `trial` (05, three sessions). Eight `open_session` calls. Hooks were passthrough on the seven entries in `work/scripts/probe_v1.mjs` lines 38–46. The only `FUN_60063431` calls outside ordinary observation were the labelled profile seed.
   - Correction round, read-only inline python -I -c over `work/out` and the cited image. Four earlier inline invocations failed on PowerShell quoting or on the console encoding and kept no result. The successful reads were:
     - `python -I -c "print('ok')"`
     - `python -I -c "import json; rows=[json.loads(l) for l in open('work/out/q4.jsonl',encoding='utf-8')]; print(len(rows)); [print('%03d %s shot=%s err=%s' % (i, r.get('step'), bool(r.get('shot')), (r.get('shotError') or '')[:80])) for i,r in enumerate(rows)]"`
     - `python -I -c "import json; rows=[json.loads(l) for l in open('work/out/q4.jsonl',encoding='utf-8')]; want=('main-10','main-24','main-27','main-31','idx-27-sub-0','idx-27-sub-1','idx-27-sub-2','idx-27-sub-3','idx-27-right','idx-27-left','idx-27-up','idx-27-down','idx-23-up','via-at-27','probe-plan','navigate-done','trial-boot-compare','trial-session-3','seed-check','seed-profile-a','trial-fresh','trial-session-2-boot','art-open'); [print('---', r['step'], 'screen', r.get('screen'), 'gui', r.get('gui'), '\nTEXTS', r.get('texts'), '\nDRAWN', (r.get('drawn') or [])[-8:]) for r in rows if r.get('step') in want]"`
     - `python -I -c "import json; rows=[json.loads(l) for l in open('work/out/q4.jsonl',encoding='utf-8')]; r=next(x for x in rows if x['step']=='probe-plan'); print('targets', r.get('targets')); print('steps', r.get('steps')); samples=r.get('samples') or []; [print(i, s.get('hit'), (s.get('text') or [])[:4], 'watch364', (s.get('watch') or {}).get('364'), 'w657', (s.get('watch') or {}).get('657'), 'w659', (s.get('watch') or {}).get('659'), '2017', (s.get('watch') or {}).get('2017')) for i,s in enumerate(samples)]"`
     - `python -I -c "import json; rows=[json.loads(l) for l in open('work/out/q4.jsonl',encoding='utf-8')]; keys=('seed-check','trial-boot-compare','trial-session-2-boot','trial-session-3','seed-profile-a','navigate-done','trial-session-2-end','seed-session-end','hooks'); [print('---', r['step'], {k:r[k] for k in r if k in ('unnamedOk','namedOk','unnamedMatch','named','loaded','found','n','note','posted') or k=='step'}) for r in rows if r.get('step') in keys]; s3=next(x for x in rows if x['step']=='trial-session-3'); print('s3 keys', sorted(s3)); print('same' in s3); print('decoded_eq', s3.get('decoded')==s3.get('wantDecoded')); print('decoded', json.dumps(s3.get('decoded'))); print('loaded', s3.get('loaded')); b=next(x for x in rows if x['step']=='trial-session-2-boot'); print('boot keys', sorted(b)); print('boot_eq', b.get('decoded')==b.get('wantDecoded')); print('boot decoded', json.dumps(b.get('decoded'))); print('boot loaded', b.get('loaded')); print('boot cells', b.get('cells')); seed=next(x for x in rows if x['step']=='seed-profile-a'); print('seed cells', seed.get('cells')); print('seed decoded', json.dumps(seed.get('decoded'))); print('seed wrote', seed.get('wrote')); print('seed writes key', len((seed.get('writes') or {}).get('key5b82') or [])); cmp=next(x for x in rows if x['step']=='trial-boot-compare'); print('cmp', {k:cmp[k] for k in cmp})"`
     - `python -I -c "import json; FRESH=[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]; SEED=[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162];
for name in ('q3.jsonl','q3b.jsonl','q3c.jsonl','q3d.jsonl','q4.jsonl'):
 rows=[json.loads(l) for l in open('work/out/'+name,encoding='utf-8')]; snaps=[r for r in rows if isinstance(r.get('cells'), list)]; fresh=sum(1 for r in snaps if r['cells']==FRESH); seed=sum(1 for r in snaps if r['cells']==SEED); other=len(snaps)-fresh-seed; k5=m=b=0; shoterr=[]; same=0; opens=[r.get('n') for r in rows if r.get('step')=='open-session']
 for r in rows:
  w=r.get('writes') or {}
  if 'same' in r: same+=1
  k5 += len(w.get('key5b82') or []); m += len(w.get('mapped') or []); b += len(w.get('bulk') or [])
  if r.get('shotError'): shoterr.append(r.get('step'))
 print(name, 'rows', len(rows), 'snaps', len(snaps), 'fresh', fresh, 'seedpat', seed, 'otherpat', other, 'k5', k5, 'mapped', m, 'bulk', b, 'same', same, 'opens', opens, 'shoterr', shoterr)"`
     - `python -I -c "import json; rows=[json.loads(l) for l in open('work/out/q3d.jsonl',encoding='utf-8')]; print('n', len(rows));
for r in rows: print(r.get('step'), 'screen', r.get('screen'), 'gui', r.get('gui'), 'shot', bool(r.get('shot')), 'err', (r.get('shotError') or '')[:110], 'texts', (r.get('texts') or [])[:6])"`
     - `python -I -c "p=open('work/out/cmd/00-shell.txt','rb').read(16); q=open('work/out/cmd/00-stdout.txt','rb').read(16); r=open('work/out/cmd/01-shell.txt','rb').read(8); s=open('work/out/cmd/01-stdout.txt','rb').read(8); print('00shell', p.hex()); print('00out', q.hex()); print('01shell', r.hex()); print('01out', s.hex())"`
     - `python -I -c "from pathlib import Path; b=Path('work/out/cmd/00-shell.txt').read_bytes(); i=b.find(b'----- stdout -----'); print(b[:i].decode('ascii', errors='backslashreplace')); print('NUL_BEFORE', b[:i].count(bytes([0]))); j=b.find(b'----- stderr -----'); print('stderr at', j, 'tail', b[j:j+80]); k=b.find(b'LASTEXITCODE='); print('exit at', k, b[k:k+18])"`
     - `python -I -c "from pathlib import Path
for n in ('01','02','03','04','05'):
 b=Path('work/out/cmd/'+n+'-shell.txt').read_bytes(); o=Path('work/out/cmd/'+n+'-stdout.txt').read_bytes(); print(n, 'shell', len(b), 'nul', b.count(bytes([0])), 'bom', b[:2]==b'\xff\xfe', 'stdout', len(o), 'stdoutbom', o[:2]==b'\xff\xfe', 'head', b[:70])"`
     - `python -I -c "import json
rows=[json.loads(l) for l in open('work/out/q3b.jsonl',encoding='utf-8')]
for r in rows:
 if 'effect' in str(r.get('step')) or r.get('step') in ('pinhole-iii-landed','vintage-iii-landed','partial-iii-landed','pinhole-iii-up1'):
  print(r.get('step'), 'shot', r.get('shot'), 'err', (r.get('shotError') or '')[:70], 'texts', (r.get('texts') or [])[:5], 'gui', r.get('gui'))"`
     - `python -I -c "import json
def count(name):
 rows=[json.loads(l) for l in open('work/out/'+name,encoding='utf-8')]; ids={2017:0,2031:0,2034:0}
 for r in rows:
  for rec in (r.get('writes') or {}).get('mapped') or []:
   if rec.get('d0') in ids: ids[rec['d0']] += 1
  for rec in (r.get('side') or {}).get('mapped') or []:
   if rec.get('d0') in ids: ids[rec['d0']] += 1
 print(name, 'mappedTarget', ids)
for n in ('q3.jsonl','q3b.jsonl','q3c.jsonl','q3d.jsonl','q4.jsonl'): count(n)"`
     - `python -I -c "from pathlib import Path; o=Path('work/out/cmd/01-stdout.txt').read_bytes().decode('utf-16'); line=o.splitlines()[0]; print(len(o.splitlines())); print(line[:120]); import json; print(json.loads(line).get('step'))"`
     - `python -I -c "import pathlib; b=pathlib.Path('inputs/00_0100_50000020.decoded.bin').read_bytes(); base=0x60021020
for a in (0x606274e0,0x60627518,0x60627524):
 o=a-base; print(hex(a), b[o:o+4].hex())"`
     - `python -I -c "import hashlib,pathlib; ps=['work/result.md','work/out/editors.md','work/out/cmd/ledger.md','ref/analysis/decompiled-main/functions.tsv','ref/analysis/decompiled-main/functions/600634ee.c','ref/analysis/decompiled-main/functions/600630a3.c','om-emu/emu/src/lab/play.mjs']; [print(p, pathlib.Path(p).stat().st_size, hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()) for p in ps]"`
     - `python -I -c "import hashlib,json,pathlib; p=pathlib.Path('work/evidence-manifest.json'); man=json.loads(p.read_text(encoding='utf-8')); dig=lambda q: (hashlib.sha256(pathlib.Path(q).read_bytes()).hexdigest(), pathlib.Path(q).stat().st_size)
for item in man['outputs']:
    if item['path'] in ('work/result.md','work/out/editors.md','work/out/cmd/ledger.md'):
        h,n=dig(item['path']); item['sha256']=h; item['bytes']=n
have={s['path'] for s in man['sources']}
for q in ('ref/analysis/decompiled-main/functions.tsv','ref/analysis/decompiled-main/functions/600634ee.c','ref/analysis/decompiled-main/functions/600630a3.c','om-emu/emu/src/lab/play.mjs'):
    if q not in have:
        h,n=dig(q); man['sources'].append({'path':q,'sha256':h})
text=pathlib.Path('work/result.md').read_text(encoding='utf-8'); i=0; found=[]; bt=chr(96)
while True:
    a=text.find(bt+'python -I -c', i)
    if a<0: break
    b=text.find(bt, a+1); found.append(text[a+1:b]); i=b+1
have_c=set(man['commands'])
for c in found:
    if c not in have_c: man['commands'].append(c)
raw=p.read_bytes(); nl='\r\n' if b'\r\n' in raw else '\n'
body=(json.dumps(man, indent=2)+'\n').replace('\n', nl)
p.write_bytes(body.encode('utf-8')); print('commands', len(man['commands']), 'sources', len(man['sources']))"`

4. **Files examined:**
   - Main image map entries `0x606274e0`, `0x60627518`, `0x60627524`.
   - Widget bindings `0x6144147c`, `0x61440780`, `0x61444104` and group bases `0x60376ffc`, `0x60376fbc`, `0x60377140`.
   - Descriptor table `0x6061912c` and link table `0x605b49d4`.
   - `FUN_6041937f`, `FUN_60063431`, `FUN_600634ee`, `FUN_600630a3`, `FUN_604193ca`, `FUN_60063962`, `FUN_6006398b`, `FUN_60063567`, `FUN_60063684`.
   - Resource name slots for ids 364, 657, 659, 2015–2017, 2029–2034.
   - `om-emu/emu/src/fw/models.mjs` line 596 and `om-emu/emu/src/lab/play.mjs` line 2196.
   - Retained traces `work/out/q3.jsonl`, `q3b.jsonl`, `q3c.jsonl`, `q3d.jsonl`, `q4.jsonl`, and `work/out/cmd/00`–`05` stdout and shell files.

5. **Files created:** under `work/` only. The manifest lists each one. This correction edited only `work/result.md`, `work/out/editors.md`, `work/out/cmd/ledger.md`, and `work/evidence-manifest.json`.

6. **Findings:** labels are the brief's `OBSERVED-EMU`, `STATIC`, and `INFERRED`.

   1. STATIC. Resource 0106 names UI 2017, 2031, and 2034 as the Toy Photo, Vintage, and Partial Color type-3 cursors. The map words at `0x606274e0`, `0x60627518`, and `0x60627524` are `82 5b 05 00`, `82 5b 0c 00`, and `82 5b 0d 00`: key `0x5b82`, indices 5, 12, and 13.
   2. STATIC. Those three ids are absent from the 20-byte descriptor table at `0x6061912c` and from the link table at `0x605b49d4`. That is absence from those two tables.
   3. STATIC. Each id has one `0x8003` binding, one pointer immediate, and the value 15 in both fields the scan calls `m0` and `m1`. The three group bases report `xref none`. The axis meaning of those fields, the lists' runtime dispatch, and the editor callers of the mapped getter and setter remain unresolved.
   4. OBSERVED-EMU. The recorded stock reads show zeros in the unnamed indices and 3200 in indices 5, 12, and 13. The mapped getter of 2017, 2031, and 2034 returns 3200 on the first watch sample. Run 01's reopen reads the 16 words and has no mapped-getter sample.
   5. OBSERVED-EMU. Creative dial 3 opens the ART selector on `Pop Art@A029@`. Main-dial detents 10, 24, and 27 show `Pin Hole@A02B@`, `Vintage@A02B@`, and `Partial Color@A02B@`. These are routes to filter selections. The preconditions and the native route from those selections into the type-3 cursor handlers remain unresolved.
   6. OBSERVED-EMU. Up on Pin Hole III and Up on Vintage III open Add Effects on the ART GUI. Up on Partial Color III, and OK on the SCP cell `Partial Color@A02B@`, keep that same GUI id and `frame()` raises `PLANC_UNOBSERVED` channel 2 offset `0x0624` value `0x1100`. `partial-ok` returns to the shooting screen, so input handling continued. The firmware surface's identity and editor-entry status remain unresolved. The cause of any firmware-side refusal remains unresolved.
   7. OBSERVED-EMU. In runs 01–04 the hooked indexed setter recorded 0 calls for key `0x5b82`, the hooked mapped setter recorded 0 calls for ids 2017, 2031, and 2034, and the hooked whole-key and span helpers recorded 0 calls. All 342 sampled 16-word rows in those files, including run 01's M/E reopen, are the fresh pattern. The hooks are those seven function entries, installed after `open_session`. `0x600634ee` was not hooked; `FUN_600630a3` also calls it. No storage-range write trace was taken. Move, confirm, cancel, reset, other-key effects of editor code, and editor-write persistence remain open.
   8. OBSERVED-EMU. The 18 touch attempts in run 02 returned `touch is off (--touch off)`. STATIC: E147 sets `touch: false`, and `play.mjs` throws that error while touch is off. Whether touch opens any of the three editors is unverified.
   9. OBSERVED-EMU. The four pre-seed snapshots hold the fresh words. The first trial open records the nvram path and does not record file absence or loaded stores. The labelled seed wrote the 13 unnamed `pas-presave` words and left indices 5, 12, and 13 at 3200. One menu-close posted an M save. Sessions 2 and 3 loaded M and E. `trial-boot-compare` is a word comparison (`unnamedMatch: true`). `trial-session-2-boot` and `trial-session-3` each hold equal `decoded` and `wantDecoded` objects, the profile A decode in `work/out/editors.md` section 4. Those rows have no `same` field. The trial then called `navigate()`. `main-27` is Partial Color III. `idx-27-up` follows Vintage II and shows Add Effects. The run-04 Partial Color Up and SCP route was not repeated with the seed. All 159 post-seed samples keep the seeded 16 words. STATIC: the codec and its CRC cover the 13 unnamed words, so a write to a named word alone cannot change the profile. The risk is a write that reaches an unnamed word. Editor entry on this route remains unresolved.
   10. INFERRED. A split of the fresh word `0x0C80` into high byte 12 and low byte 8 is compatible with the two widget fields that hold 15. The encoding, the range, and the inputs that change the value remain unresolved.
   11. INFERRED. The resource name of UI 2017 is the Toy Photo type-3 cursor, and the selector frame at 10 detents is Pin Hole III (`q3-0016-main-10.png`). That association agrees with the T15 correction that ART 6 III is Pin Hole III. It does not identify which handler the selector invokes.

7. **Evidence for each claim:**
   1. `work/out/static-scan-v1.txt` lines 27–29; image bytes `825b0500`, `825b0c00`, `825b0d00` at `0x606274e0`, `0x60627518`, `0x60627524`.
   2. `work/out/static-scan-v1.txt` line 8 and line 349.
   3. `work/out/static-scan-v1.txt` lines 288–290, 306–308, 311–315, and 318–337.
   4. `work/out/q3.jsonl` step `stock-boot-cells`; the same named triple on the first cell read of `q3b`, `q3c`, `q3d`, and `q4`. Run 01 step `q3-session-2`.
   5. `work/out/q3.jsonl` steps `art-open`, `main-10`, `main-24`, `main-27`; screenshots `q3-0005-art-open.png`, `q3b-0015-pinhole-iii-landed.png`, `q3b-0050-vintage-iii-landed.png`, `q3b-0074-partial-iii-landed.png`.
   6. `work/out/q3b.jsonl` steps `pinhole-iii-effect` and `vintage-iii-effect` (text `Add Effects`); `partial-iii-effect` with `shotError` `PLANC_UNOBSERVED`. `work/out/q3d.jsonl` steps `partial-up`, `partial-ok`, `scp-open`, `scp-ok`, `scp-up`.
   7. Correction-round counts over the five jsonl files: key `0x5b82` setter calls 0 in runs 01–04; mapped `d0` in {2017, 2031, 2034} is 0 in every file; bulk calls 0; 158+97+70+17 = 342 fresh snapshots. Hook addresses: `work/scripts/probe_v1.mjs` lines 38–46. `0x600634ee` call sites: `60063431.c` line 59 and `600630a3.c` line 35. Early return on an equal value: `600634ee.c` lines 19–20 and 28–29.
   8. `work/out/q3b.jsonl` step `input-error`; `om-emu/emu/src/fw/models.mjs` line 596; `om-emu/emu/src/lab/play.mjs` line 2196.
   9. `work/out/q4.jsonl` steps `still-movie`, `mode-dial`, `after-mode`, `trial-fresh`, `seed-profile-a`, `seed-check`, `seed-session-end`, `trial-session-2-boot`, `trial-boot-compare`, `main-27`, `via-at-27`, `idx-27-sub-3`, `idx-27-left`, `idx-27-up`, `navigate-done`, `trial-session-3`. Screenshots `q4-0030-main-27.png` and `q4-0138-idx-27-up.png`. Codec exclusion: `decision-owner-art.md` lines 10–12 and `codec_v3.mjs` lines 160 and 180. `trial-session-3` keys include `decoded` and `wantDecoded` and do not include `same`.
   10. Widget `m0`/`m1` in `static-scan-v1.txt` lines 319, 328, and 337; fresh value 3200 in claim 4. No changed value was recorded.
   11. Screenshot `q3-0016-main-10.png` together with the resource name of UI 2017 (`static-scan-v1.txt` line 27). T15 `decision-close.md` and the run-11 review already corrected ART 6 III to Pin Hole III.

8. **Tests and outcomes:**
   - Resource names, map words, descriptor and link absence, and the `0x8003` widget bytes: the byte checks hold. The static map as an account of handler dispatch, encoding, range, inputs, and entry preconditions: BOUNDARY.
   - Reach the three type-III titles from the shooting screen by the creative dial and the main dial, and open Add Effects on Pin Hole III and Vintage III: PASS, as filter-selection and Add Effects routes.
   - Enter a type-3 cursor editor: BOUNDARY. The Partial Color path raises `PLANC_UNOBSERVED` and returns to shooting on OK. Editor entry and any firmware-side refusal remain unresolved. Touch is off in the stock E147 configuration.
   - Editor write set, move, confirm, cancel, reset, other-key effects, and a second-session read of an editor write: BOUNDARY. The hooked entries and the 342 fresh samples are the observed scope. Run 01's second session reread the fresh pattern. Runs 02–04 did not open a second session.
   - Profile A seed, menu-close save, second-session boot, and `codec_v3` decode on the route `navigate()` actually ran: the checkpoints match, and the 159 post-seed samples keep the seeded words. The run-04 Partial Color Up and SCP route was not part of this trial. BOUNDARY for editor behavior in the presence of the profile.

9. **New versus previously established:**
   - Claim 1 confirms T2 `af-profile-fields-v1.txt` and the setting-name table.
   - Claim 2 agrees with T2's menu walk, which found no Toy Photo, Vintage, or Partial Color row, and checks those two tables directly.
   - Claim 3 adds the widget bytes. Dispatch, encoding, range, inputs, and entry preconditions remain open.
   - Claim 4 confirms T2's fresh-boot value 3200 for the recorded reads.
   - Claim 5 confirms the T15 review that the art screen opens on Pop Art and that ART 6 III is Pin Hole III, and it confirms `decision-run10` that `artOps` does not open a cursor editor. The cursor-handler route remains open.
   - Claims 6, 7, and 8 are the boundary T2 and T15 left open. They record the selector, Add Effects, the compositor failure, the hooked entries, and the E147 touch configuration. They leave editor entry and a complete write set open.
   - Claim 9 agrees with `decision-owner-art.md`, "The safety assessment given to the owner before proceeding": the record and the CRC exclude the named words, so a named-word write leaves the profile unchanged, and a write that reaches the unnamed words is the risk. The sampled route preserved the seeded unnamed words. The cursor-editor boundary in `decision-close.md`, "Limits, carried forward," still holds. T2's established ROM-zero whole-key default, and T2b's unresolved general ownership, are unchanged.
   - Claim 10 is an inference from the fresh word and the two fields. It determines neither encoding nor range.
   - Claim 11 confirms the T15 Pin Hole correction as a name association.

10. **Remaining uncertainties:**
    - Handler dispatch for the `0x8003` lists. The group bases have `xref none`.
    - The encoding of `0x0C80`, its range, and which inputs change it.
    - Entry preconditions of the three cursor editors, and whether the uncomposed Partial Color surface is one of them.
    - The cause of any firmware-side refusal. The missing pixels are the compositor error `PLANC_UNOBSERVED`.
    - Writes that reach `0x600634ee` without entering a hooked entry, including a type-1 replay through `0x600630a3`, and any store a storage-range trace would see. A same-value early return inside `0x600634ee` would also leave the samples unchanged.
    - Move, confirm, cancel, reset, other-key effects of editor code, and persistence of an editor write.
    - Which stored setting holds the roman numeral. Getters 364, 657, and 659 stayed at 1 while the selector showed type III.
    - The first trial open does not record whether the NVRAM file was new. The four pre-seed samples are the fresh words.
    - Hooks begin after `open_session`, so a boot-time writer of the initial 3200 is outside the hook log.

11. **Recommended next actions.** Emulator only. No hardware.
    - OM-Emu model E147 with touch enabled. The stock row in `om-emu/emu/src/fw/models.mjs` sets `touch: false`, and `play.mjs` refuses touch while `touch_on` is false. A later run needs a configuration that turns touch on for that model, then presses the touch marks beside Pin Hole III, Vintage III, and Partial Color III, with the same passthrough observers.
    - OM-Emu model E147, native inputs, repeating run 04's Up on Partial Color III and OK on the SCP `Partial Color@A02B@` cell, with the compositor able to record channel 2 offset `0x0624` (the unobserved value was `0x1100`). That supplies the missing frames. Identifying the firmware surface remains separate work.
    - OM-Emu model E147, a fresh NVRAM file, the seven existing passthrough entries plus an observer on `0x600634ee`, and a write trace of the 16-word `0x5b82` storage, installed before the first idle. That covers the commit routine `0x600630a3` also reaches, and a same-value or direct store the entry log and the post-step samples miss.
    - When an emulator session does enter a cursor editor, run move in each direction, confirm, reopen, move, cancel, and reset, then the menu-close save and a second session. Repeat that with the profile A seed, and include the run-04 Partial Color Up and SCP route, which this trial's `navigate()` did not take.

12. **Deviations from the brief:**
    - An earlier dry import, ledger `pre-00`, started no session and was not file-captured. Run 00 is the captured repeat. The ledger states how `NN-shell.txt` was assembled. Those shell copies are encoding-damaged UTF-8 readings of UTF-16 stdout; the raw `NN-stdout.txt` files reproduce the JSONL.
    - Screenshot gaps, where `frame()` raised `PLANC_UNOBSERVED` and no PNG was written: runs 01 and 05 `via-color-8`, `via-color-9`, `via-color-10`, `via-color-22` through `via-color-27`, and `idx-23-up`; run 02 `pinhole-iii-via-color`, `vintage-iii-via-color`, `partial-iii-via-color`, `partial-iii-effect`, `partial-iii-effect-dial-1` through `partial-iii-effect-dial-4`, and `partial-iii-effect-rewound`; run 03 `pinhole-iii-via-color`, `vintage-iii-via-color`, `partial-iii-via-color`, `partial-iii-up1`, `partial-iii-up1-right`, and `partial-iii-up1-left`; run 04 `partial-up`, `partial-dial`, `partial-right`, `scp-ok`, `scp-right`, `scp-left`, and `scp-down`. Emit rows such as `commit-check` and `surface` are log lines, not frames.
    - The static half used the image bytes and the existing listing. Ghidra was not started. Handler dispatch, the value encoding and range, the inputs, and the entry preconditions remain unresolved.
    - The write result is the hooked entries and the sampled words. `0x600634ee` was not hooked, and no storage-range write trace was taken. Move, confirm, cancel, reset, other-key effects, and editor-write persistence were not observed. Runs 02–04 did not open a second session.
    - Question 4 seeded the profile and then ran `navigate()`. It did not repeat run 04's Partial Color III Up and SCP route. `idx-27-up` is Add Effects after Vintage II.
