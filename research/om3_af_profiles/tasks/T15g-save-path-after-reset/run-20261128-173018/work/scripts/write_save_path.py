# Write work/out/save-path.md from the traced screens. Starts no emulator.
import json
from pathlib import Path

root = Path('work/out')

def load(name, kind):
    rows = []
    for line in (root / name / f'{kind}.jsonl').read_text(encoding='utf-8').splitlines():
        if line.strip():
            rows.append(json.loads(line))
    return rows

def screen_of(o):
    return o.get('screen') or {}

def view(o):
    s = screen_of(o)
    return (s.get('title'), s.get('highlight'), s.get('texts'))

def cursor_phrase(s):
    gui = s.get('guiAfter')
    if gui and gui != 'menu':
        return 'screen is ' + gui
    lists = s.get('lists') or []
    page = [L for L in lists if L.get('x') == 34 and L.get('cursor') is not None]
    tab = [L for L in lists if L.get('x') == 10]
    val = [L for L in lists if (L.get('x') or 0) >= 160 and L.get('cursor') is not None]
    if page:
        p = page[0]
        bits = [f'page row x=34 index {p["cursor"]} ({p.get("cursorText")})']
        if tab and all(L.get('cursor') is None for L in tab):
            bits.append('tab glyph x=10 has no cursor')
        if val:
            v = val[0]
            bits.append(f'value column x={v.get("x")} also has cursor index {v.get("cursor")}')
        return '; '.join(bits)
    if not lists:
        return 'no list recorded'
    if s.get('highlight'):
        return 'private walker recorded no page-row cursor; harness highlight is the row name; tab glyph x=10 has no cursor'
    return 'private walker recorded no page-row cursor; harness highlight is empty'

def lines_for(name, pred):
    out = []
    for o in load(name, 'screens'):
        if not pred(o):
            continue
        s = screen_of(o)
        op = o['op']
        label = op.split('-sv-', 1)[-1] if '-sv-' in op else op
        if o.get('op') == 'trial-seek':
            label = f'seek before left {o.get("press")}'
        texts = json.dumps(s.get('texts'), ensure_ascii=False)
        out.append(
            f'- `{label}` — pageTitle `{s.get("title")}` — highlight `{s.get("highlight")}` — {cursor_phrase(s)}. Texts: {texts}'
        )
    return out

def settled(name):
    return lines_for(name, lambda o: (o.get('op') or '').endswith('-up') or '-sv-cp' in (o.get('op') or ''))

pk2 = {}
pas = {}
for name, dest in (('pk2', pk2), ('pas', pas)):
    for o in load(name, 'screens'):
        op = o.get('op') or ''
        if op.endswith('-up') or '-sv-cp' in op:
            dest[op.split('-sv-', 1)[1]] = view(o)
same = [k for k, v in pk2.items() if pas.get(k) == v]
diff = [k for k in pk2 if pas.get(k) != pk2[k]]

# trial arrival and nav against pk2
trial_seek = []
trial_nav = []
for o in load('trial', 'screens'):
    if o.get('op') == 'trial-seek' and o.get('phase') == 'before':
        trial_seek.append(o)
    elif (o.get('op') or '').startswith('pao-sv-') and ((o.get('op') or '').endswith('-up') or '-sv-cp' in (o.get('op') or '')):
        trial_nav.append(o)
arrival = next(o for o in trial_seek if screen_of(o).get('title') == '2.AF')
pk2_by = {o['op']: view(o) for o in load('pk2', 'screens')}
arrival_eq_cp1 = view(arrival) == pk2_by['pk2-sv-cp1']
arrival_eq_left19 = view(arrival) == pk2_by['pk2-sv-left19-up']
nav_rows = []
for o in trial_nav:
    suf = o['op'].split('-sv-', 1)[1]
    b = pk2_by.get('pk2-sv-' + suf)
    a = view(o)
    nav_rows.append((suf, a == b, a[0], a[1]))

parts = []
A = parts.append
A('# T15g save path')
A('')
A('Emulator only. Sessions are the read-only trace in `work/scripts/trace.mjs`, one process each. Passthrough instrumentation. `OM_EMU_NVRAM=off`. No harness file was edited.')
A('')
A('Labels: `OBSERVED-EMU` is a screen or a settings read from these sessions. `STATIC` is a file and line. `INFERRED` is a conclusion from those two.')
A('')
A('## How a press is reported')
A('')
A('`STATIC` `plan_v11.mjs` 255–258 and 287–300. A press is a pair: key down, idle 80 ms, key up, idle 450 ms. `saveOps` opens the menu, presses Left 20 times, checks `cp1` (`saveTitle` literal `2.AF`), then the nav keys down, down, ok, ok, menu, down, ok, menu, down, then `cp2` (`saveRow` contains `AF Target Mode`), ok, `cp3` (`saveScreen`), right, ok, `cp4` (`saveScreen`).')
A('')
A('`STATIC` `observe_c1.mjs` 35–44. `pageTitle` joins a `^\\d+\\.$` token with a name in `SECTIONS` when both are present. Otherwise it returns a header in `HEADERS`, or the first text. `2.AF` is the two texts `2.` and `AF`. A page whose section name is not in `SECTIONS` falls through to its first text, so the page that draws `6.` has pageTitle `6.`.')
A('')
A('`STATIC` `session_v4.mjs` 453–462. The harness highlight is the first list whose cursor is set. `OBSERVED-EMU` The lists recorded here put the tab glyph at x=10 with no cursor, the page rows at x=34, and a value column at x=586 that sometimes has its own cursor. The cursor named below is the page row when that list has a cursor. The trace\'s `place` field treats every cursor at x below 160 as the tab column, so it mislabels these page rows. The claims use the list x and the cursor index, not that field.')
A('')
A('The settled sample is the key-up. On `p-k2-save` and `p-a-save` every key-down sample has the same pageTitle and highlight as its key-up. On `p-a-open` the same holds except `nav2`: the down sample\'s pageTitle is `Preset MF distance` and the up sample\'s pageTitle is `9`. Full down samples are in each session\'s `screens.jsonl`.')
A('')
A('## 1. The failing path, p-a-open')
A('')
A('`OBSERVED-EMU` Start 01. Hooked, image `candidate`, seeded from `nvram-p-a-save.json` (seed sha256 `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea`, the `nvram-seed` line in `work/out/cmd/01-stdout.txt`). The plan runs through `pao-rs-af-up`, then `saveOps` through `pao-sv-cp4`. The trace calls `gate.perform` and does not call `judgePersist`, so `cp1` does not stop the session. Summary `ok: true`, 144218 ms. `work/out/pao/summary.json`.')
A('')
A('Settings reads use the getter `A(0x503c49ab)` with the ids from `MENU_MEMORY`. `STATIC` `menu.mjs` 167–170 and `facts.mjs` 336–359: on E147 those ids are tab 1909 and page 1910, read at `0x511ddabc`. Store mirrors: `STATIC` `menu.mjs` 105, M at `A(0xA36FD280)` size `0x40000`, E at `A(0xA377D280)` size `0x30000`. Hashes below are the first 16 hex digits of the mirror sha256. The full digests are on the `memory` objects in `work/out/pao/ops.jsonl`.')
A('')
A('`OBSERVED-EMU` Getter and mirrors, from `ops.jsonl`, at the samples where the tuple changes:')
A('')
A('- `pao-load`: tab 7, page 1, M `8714441c035015aa`, E `0f47f7d2e52c925a`, no save events.')
A('- `pao-rs-yes` (Initialize All Settings): tab 1, page 1, M `3526d2d778854f47`, E unchanged, one posted M save with status 0.')
A('- `pao-rs-back` (home to the shooting screen): tab 7, page 6, M `e99f83b9d758c667`, E unchanged, a second posted M save with status 0.')
A('- That tuple holds through `pao-rs-af-up`, the menu open, all 20 Left presses, `cp1`, and nav0–nav3.')
A('- `pao-sv-nav4-down` (the menu key): the screen is already the shooting screen, texts `[]`. Getter becomes tab 3, page 7, M `183461d54c130d57`, E unchanged, a third posted M save with status 0. It stays there through `cp4`.')
A('')
A('`OBSERVED-EMU` The save menu opens on pageTitle `6.`, highlight `Reset/Initialize Settings`, page-row cursor index 0. That is the first row of the page stored at `pao-rs-back`. Each Left moves one page backward. Where the page-row list was classified, its cursor index is 0. On Image Stabilizer the private walker recorded no cursor; the harness highlight is `@A027@Image Stabilizer`. After 20 Left presses, `cp1` is pageTitle `7.MF`, highlight `MF Assist`, texts `["7.","MF","MF Assist","Peaking Settings","Preset MF distance","MF Clutch","Focus Ring","Reset Lens","999.9m","Operative","Off"]`. That is the screen run 6 recorded at the `pao-sv-cp1` failure (`decision-run6.md`).')
A('')
A('`OBSERVED-EMU` The nav that follows, still without judging, does not reach `AF Target Mode`. `nav0` and `nav1` move the row to Peaking Settings and Preset MF distance. `nav2` opens the distance chooser (pageTitle `9`). `nav3` returns to `7.MF`. `nav4` leaves the menu (shooting screen, empty texts) and posts the third M save. `nav5` and `nav6` are the direct screen and the shooting screen. `nav7` reopens `7.MF` on Preset MF distance, page-row cursor index 2. `cp2`, `cp3` and `cp4` stay on `7.MF`, highlight `MF Clutch`.')
A('')
A('Settled presses and checkpoints (`work/out/pao/screens.jsonl`):')
A('')
parts.extend(settled('pao'))
A('')
A('## 2. The controls, p-k2-save and p-a-save')
A('')
A('`OBSERVED-EMU` Start 02, `p-k2-save`: hooks false, image `candidate` (the plan does not pass `stock: true`; `STATIC` `plan_v11.mjs` 353–356 and 371–375), T8 overlay, no seed. Summary `ok: true`, 50647 ms. Start 03, `p-a-save`: hooks true, image `candidate`, no seed, the candidate editor and then `saveOps`. Summary `ok: true`, 84180 ms.')
A('')
A(f'`OBSERVED-EMU` The two sessions have the same title, highlight and texts on all {len(pk2)} settled save screens (key-ups and cp1–cp4). Differences: {diff or "none"}.')
A('')
A('`OBSERVED-EMU` Both open the save menu on pageTitle `1.Card/Folder/File`, highlight `Card Formatting`, page-row cursor index 0. Twenty Left presses walk one page backward per press, each landing on row 0, and `cp1` is pageTitle `2.AF`, highlight `Subject Detection`. The same nav then reaches highlight `@A040@AF Target Mode` at `cp2` and `cp4`. `cp3` is the chooser (pageTitle null, highlight null) and its texts match across the two sessions.')
A('')
A('`OBSERVED-EMU` Getter at `pk2-presave`: tab 7, page 1, M `c10ed3165c2de173`, E `0f47f7d2e52c925a`, two unposted boot saves (E status 0, M status 0). It does not change during the save presses. `pas-load` has the same tab, page, M and E. `pas-presave` still reads tab 7 page 1; M is `0650c81c30bf1618` after one posted M save (the profile save). It does not change during the save presses. E stays `0f47f7d2e52c925a`.')
A('')
A('`OBSERVED-EMU` Where `p-a-open` diverges. Its menu opens five pages before the control open. `pao-sv-left4-up` has the same pageTitle and highlight as `pk2-sv-menu-up` (`1.Card/Folder/File`, `Card Formatting`). The text arrays are the same strings in a different order: the Left arrival lists `Card/Folder/File` second, and the fresh open lists it last. From the next page on, the screens match in order as well: `pao-sv-left(5+i)-up` equals `pk2-sv-left(i)-up` for i = 0..14, title, highlight and texts. So `pao` `cp1` (`left19`, `7.MF`) is the control\'s `left14`. The control needs the further five Left presses (`left15` through `left19`) to reach `2.AF`.')
A('')
A('Settled presses and checkpoints of `p-k2-save`. `p-a-save` matches each of these title, highlight and texts (`work/out/pk2/screens.jsonl`, `work/out/pas/screens.jsonl`):')
A('')
parts.extend(settled('pk2'))
A('')
A('## 3. What the menu opens on')
A('')
A('`OBSERVED-EMU` The page is the page stored when the menu was last closed.')
A('')
A('- At `pao-load`, before this session has used the menu, the getter is tab 7 page 1. The seed is the `p-a-save` document, and the control save path also reads tab 7 page 1.')
A('- At `pao-rs-yes` the reset writes tab 1 page 1 and posts M.')
A('- At `pao-rs-back`, leaving that page writes tab 7 page 6 and posts M again. The next menu open shows pageTitle `6.`, first row `Reset/Initialize Settings`. The on-screen page number is 6. The stored tab index is 7. Run 6\'s "tab 6" is this page number.')
A('- Through the Left presses the getter stays at the value it had when the menu opened. The live page moves. The stored open page does not.')
A('')
A('`OBSERVED-EMU` The row on that open is the first page row (cursor index 0 at x=34). Where the page-row list was classified, that cursor stays index 0 after every Left in all three sessions. Image Stabilizer and AF Illuminator are the Left landings whose private walker recorded no cursor; the harness highlight is the row name on both. A later reopen can restore a moved row: on the failing path, `nav7` reopens `7.MF` with the page-row cursor at index 2, Preset MF distance, which is the row it was on before `nav4` closed the menu. The save-path open itself is row 0. The cursor-memory aux ids in `menu.mjs` `persist_ids` were not read.')
A('')
A('`OBSERVED-EMU` E\'s mirror prefix `0f47f7d2e52c925a` is the same at `pk2-presave`, `pas-load`, `pas-presave`, `pao-load`, `pao-rs-yes`, `pao-rs-back`, and through both save paths, including the third M save. M\'s prefix changes at each posted M save: the reset (tab 1 page 1), the home off the reset page (tab 7 page 6), and the failing path\'s `nav4` close. The profile save in `p-a-save` also changes M and leaves the getter at tab 7 page 1.')
A('')
A('`INFERRED` The open position is held in M. E is unchanged across every observed change of the getter and of the open screen. The home at `pao-rs-back` is the narrow write: the getter moves from tab 1 page 1 to tab 7 page 6, M\'s hash changes, and E\'s hash does not. The byte offset of setting 1910 inside the M image was not located, so this is not a direct observation of those bytes. `STATIC` `relations_t15_v8.mjs` 208–232: the store comparison requires E identical and allows M to differ at offsets 2–4 and at the unnamed `0x5b82` cells. A menu-memory change elsewhere in M would be an extra difference that comparison would flag. This trace did not run that comparison.')
A('')
A('`OBSERVED-EMU` After the failing path enters the distance chooser and closes the menu, the getter reads tab 3 page 7, while the following open still draws `7.MF` at row index 2. Those getter values are not the displayed page number. They were not decoded. The top-level opens above are the ones whose getter page matches the on-screen number (page 1 with `1.Card/Folder/File`, page 6 with `6.`).')
A('')
A('## 4. The change to saveOps')
A('')
A('`STATIC` Replace the fixed 20 Left pairs in `saveOps` (`plan_v11.mjs` 289) with a loop of at most 40 Left pairs that stops when `pageTitle(texts)` is `2.AF`. Keep the nav from `nav0` through `cp4` as it is. The Left pair stays down idle 80, up idle 450.')
A('')
A('A fixed extra preamble cannot land every observed start on that page. The used-menu start is five pages before the fresh start: the fresh sessions reach `2.AF` at Left 20, and the used-menu session reaches the fresh start\'s first page at Left 5 and `7.MF` at Left 20. Adding five Left presses to every session would walk the fresh sessions off `2.AF`.')
A('')
A('`STATIC` `real_v19.mjs` 342–349. The harness `seek` returns on the first text that matches one regex. `^2\\.$` matches the `2.` token on `2.Operations`, `2.Picture Mode/WB` and the Lens Info page, all of which this walk draws before `2.AF`. `^AF$` matches the section `AF` on `4.AF` and `3.AF` as well as `2.AF`. The stop that names this page is the combined title `2.AF`.')
A('')
A('From the records, that loop reaches the K2 screens in all three sessions.')
A('')
A('- `OBSERVED-EMU` `p-k2-save` and `p-a-save` already have pageTitle `2.AF`, highlight `Subject Detection`, and the same texts at `left19-up` and at `cp1`. The loop stops there. Their recorded nav from `nav0-up` through `cp4` is the K2 `cp2`–`cp4` screens, including highlight `@A040@AF Target Mode` at `cp2` and `cp4`.')
A('- `OBSERVED-EMU` Start 04, one session of the loop on the used-menu path. Same prefix as start 01 through `pao-rs-af-up` and the menu open, then Left until pageTitle `2.AF`, at most 40, then the plan nav from `pao-sv-nav0-down` through `pao-sv-cp4`. The trace does not edit the harness; it sends the same key ops through `gate.perform`. Summary `ok: true`, 133276 ms. The stop fired before the 26th Left: `seek reached 2.AF at lefts 25` in `work/out/cmd/04-stdout.txt`.')
A('')
A(f'Arrival against K2: equal to `pk2-sv-cp1` on title, highlight and texts: {arrival_eq_cp1}. Equal to `pk2-sv-left19-up`: {arrival_eq_left19}.')
A('')
A('The nav after that arrival, against the same suffix in `p-k2-save` (title, highlight and texts):')
A('')
for suf, ok, title, hl in nav_rows:
    A(f'- `{suf}` — {"same" if ok else "DIFFERS"} — pageTitle `{title}` — highlight `{hl}`')
A('')
A('`OBSERVED-EMU` Every nav key-up and `cp2`, `cp3`, `cp4` match K2. The menu-open sample does not, which is the point of the seek: this session opened on `6.` / `Reset/Initialize Settings`. Getter through the trial stays tab 7 page 6, M `e99f83b9d758c667`, E `0f47f7d2e52c925a`, two posted M saves. The successful nav does not post another save.')
A('')
A('Seek samples, the screen before each Left and the screen that stopped the loop (`work/out/trial/screens.jsonl`):')
A('')
parts.extend(lines_for('trial', lambda o: o.get('op') == 'trial-seek' and o.get('phase') == 'before'))
A('')
A('The two fresh sessions were not run again with the loop. Their recorded `cp1` screen is already the stop screen, so the loop\'s stop condition ends them at Left 20 and the recorded nav is the rest. That step is `INFERRED` from the stop condition plus those records. The used-menu session is `OBSERVED-EMU`.')
A('')
text = '\n'.join(parts) + '\n'
(root / 'save-path.md').write_text(text, encoding='utf-8')
print('wrote', len(text), 'chars', 'pk2==pas', len(same), '/', len(pk2), 'diffs', diff)
print('arrival', arrival_eq_cp1, arrival_eq_left19, 'nav', [(s, ok) for s, ok, _, _ in nav_rows])
