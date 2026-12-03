# T36 static reads: 0101 string tables, 0106 needles, GetString calls, resource-slot loads.
# No emulator. Writes work/out/static-scan.txt.
import struct
from pathlib import Path

ROOT = Path('.').resolve()
OUT = ROOT / 'work' / 'out'
OUT.mkdir(parents=True, exist_ok=True)
block = (ROOT / 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin').read_bytes()
img = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
big = (ROOT / 'inputs/02_0106_458c0020.decoded.bin').read_bytes()
BASE = 0x60021020
INDEX_AREA = 0x800 - 0x20
LINK = 0xA5125600
FONT_RECORD_SIZE = 74
GET = 0x610F56A6
DRAW_BY_ID = 0x610EAF25
DRAW = 0x610E7818
STRING_MAP = 0x61600E54
SLOT_BYTE = 0x6036F980
PTRS_GLOBAL = 0x603794A0

lines = []

def P(s=''):
    lines.append(s)
    print(s)

def u32(b, o):
    return int.from_bytes(b[o:o + 4], 'little')

def u16(b, o):
    return int.from_bytes(b[o:o + 2], 'little')

def s16(b, o):
    return int.from_bytes(b[o:o + 2], 'little', signed=True)

def s32(b, o):
    return int.from_bytes(b[o:o + 4], 'little', signed=True)

def off(addr):
    return addr - BASE

# ---- 0101 index ----
entries = []
for i in range(INDEX_AREA // 16):
    address, size, z1, z2 = struct.unpack_from('<IIII', block, 16 * i)
    if not address or z1 or z2:
        break
    entries.append((address, size))
origin = entries[0][0] - INDEX_AREA
P(f'0101 bytes {len(block)} index-entries {len(entries)} origin {origin:#x} index-area {INDEX_AREA:#x}')
P(f'0101 head-as-ascii {block[:8]!r} first-entry {entries[0][0]:#x} size {entries[0][1]:#x}')

def raw_record(entry):
    address, size = entries[entry]
    o = address - origin
    return block[o:o + size], o

# gaps between records in file order
ordered = sorted((addr - origin, addr, size, i) for i, (addr, size) in enumerate(entries))
P('record-gaps (file order, gap before next record):')
for n, (fo, addr, size, i) in enumerate(ordered):
    end = fo + size
    nxt = ordered[n + 1][0] if n + 1 < len(ordered) else len(block)
    gap = nxt - end
    if gap != 0 or i <= 2 or i == len(entries) - 1:
        P(f'  entry {i} file {fo:#x} addr {addr:#x} size {size:#x} gap-after {gap:#x}')

def text_at(data, ptr):
    o = ptr - LINK
    if not (0 <= o < len(data) - 1):
        return None, o
    end = o
    while end + 1 < len(data) and not (data[end] == 0 and data[end + 1] == 0):
        end += 2
        if end - o > 8000:
            break
    raw = data[o:end]
    try:
        t = raw.decode('utf-16le')
    except Exception:
        t = raw.decode('utf-16le', 'replace')
    return t, o

def open_table(entry):
    data, fo = raw_record(entry)
    first, end = u32(data, 0), u32(data, 4)
    count = (end - first) // 4
    aligned = (end - first) % 4 == 0
    poff = first - LINK
    ptrs = []
    bad = 0
    if 0 <= poff and poff + count * 4 <= len(data):
        ptrs = [u32(data, poff + 4 * i) for i in range(count)]
        for p in ptrs:
            o = p - LINK
            if not (0 <= o < len(data)):
                bad += 1
    name = ''
    name_off = end - LINK + FONT_RECORD_SIZE
    if 0 <= name_off < len(data) - 2:
        blob = data[name_off:name_off + 66]
        j = 0
        while j + 1 < len(blob) and blob[j:j + 2] != b'\x00\x00':
            j += 2
        name = blob[:j].decode('utf-16le', 'replace')
    return {
        'data': data, 'fo': fo, 'first': first, 'end': end, 'count': count,
        'aligned': aligned, 'poff': poff, 'ptrs': ptrs, 'bad': bad, 'name': name,
        'size': len(data),
    }

tables = []
P('language records:')
for i in range(1, len(entries)):
    # stop at the first non-string record: header words that are not both in the link slot
    data, fo = raw_record(i)
    if len(data) < 8:
        break
    first, end = u32(data, 0), u32(data, 4)
    if not (LINK <= first < end <= LINK + 0x80000):
        P(f'  entry {i} is not a string table first {first:#x} end {end:#x} size {len(data):#x}')
        break
    t = open_table(i)
    tables.append((i, t))
    P(f'  entry {i} size {t["size"]:#x} count {t["count"]} aligned {t["aligned"]} poff {t["poff"]:#x} bad-ptrs {t["bad"]} tag {t["name"]!r}')

if not tables:
    raise SystemExit('no string tables')

counts = {t['count'] for _, t in tables}
P(f'languages {len(tables)} distinct-counts {sorted(counts)}')

def analyse(label, t):
    data, ptrs, count, poff, size = t['data'], t['ptrs'], t['count'], t['poff'], t['size']
    P(f'-- {label} size {size:#x} count {count} ptr-array {poff:#x}..{poff + count * 4:#x} header-end {t["end"] - LINK:#x}')
    # bytes between header (8) and pointer array
    P(f'  bytes +8..ptr-array: {poff - 8:#x}')
    # what sits immediately after the pointer array
    after = poff + count * 4
    P(f'  word at array-end {u32(data, after):#x} next-16 {data[after:after + 16].hex()}')
    # string extents
    spans = []
    outside = 0
    odd = 0
    for sid, p in enumerate(ptrs):
        o = p - LINK
        if not (0 <= o < size - 1):
            outside += 1
            continue
        if o & 1:
            odd += 1
        end = o
        while end + 1 < size and not (data[end] == 0 and data[end + 1] == 0):
            end += 2
            if end - o > 8000:
                break
        spans.append((o, end + 2, sid))
    if spans:
        spans_s = sorted(spans)
        P(f'  string-blobs {len(spans)} outside {outside} odd {odd} first-off {spans_s[0][0]:#x} last-end {spans_s[-1][1]:#x}')
        # gaps between blobs
        gap_bytes = 0
        gap_n = 0
        biggest = (0, 0, 0)
        prev = spans_s[0][1]
        for a, b, sid in spans_s[1:]:
            if a > prev:
                g = a - prev
                gap_bytes += g
                gap_n += 1
                if g > biggest[0]:
                    biggest = (g, prev, sid)
            if b > prev:
                prev = b
        P(f'  internal-gaps n {gap_n} bytes {gap_bytes:#x} biggest {biggest[0]:#x} at {biggest[1]:#x} before-sid {biggest[2]}')
        # trailing bytes after the last string blob and after the font-name region
        last_end = max(b for _, b, _ in spans)
        # font descriptors: from `end` for a while. measure until non-structure is hard; record bytes after last string
        P(f'  trailing-after-last-string {size - last_end:#x} last-string-end {last_end:#x}')
        tail = data[last_end:]
        nz = sum(1 for x in tail if x not in (0, 0xFF))
        P(f'  trailing non-00-ff bytes {nz} of {len(tail):#x}')
        # room inside the slot limit
        P(f'  slot-limit 0x5fc00 minus record {0x5FC00 - size:#x}')
        # pointer array vs first string
        min_str = min(a for a, _, _ in spans)
        P(f'  ptr-array-end {after:#x} first-string {min_str:#x} gap {min_str - after:#x}')
        # is id 0 the empty string at a fixed place
        t0, o0 = text_at(data, ptrs[0])
        P(f'  id0 off {o0:#x} text {t0!r}')
        # duplicate pointer targets
        from collections import Counter
        c = Counter(ptrs)
        dups = sum(1 for v in c.values() if v > 1)
        P(f'  unique-pointers {len(c)} duplicated-targets {dups}')
        # highest id whose text is empty
        empty = [i for i, p in enumerate(ptrs) if text_at(data, p)[0] == '']
        P(f'  empty-ids {len(empty)} first {empty[:8]} last {empty[-8:]}')
    return spans

# English table and one other (first and the enu tag)
enu = None
for i, t in tables:
    if 'enu' in t['name']:
        enu = (i, t)
P('')
analyse('first-language', tables[0][1])
P('')
if enu:
    analyse('enu', enu[1])

# exact owner text and near hits, every language
LABEL = 'AF-ON Position Link'
HELP = 'Use the AF target position for AF-ON. AF-ON keeps its own target mode.'
needles = (
    LABEL, HELP, 'Position Link', 'AF-ON', 'AF Target Mode', 'Choose the AF target area.',
    'Orientation Linked', 'target position', 'keeps its own',
)
P('')
P('exact and substring search across language tables:')
# decode enu fully once
def all_texts(t):
    out = []
    for sid, p in enumerate(t['ptrs']):
        text, _ = text_at(t['data'], p)
        out.append(text if text is not None else '')
    return out

enu_texts = all_texts(enu[1]) if enu else []
P(f'enu decoded {len(enu_texts)}')
for needle in (LABEL, HELP):
    hits = [i for i, t in enumerate(enu_texts) if t == needle]
    P(f'  enu exact {needle!r} n {len(hits)} {hits[:8]}')
# prefixes that could concatenate
def combos(texts, target):
    by = {}
    for i, t in enumerate(texts):
        by.setdefault(t, []).append(i)
    found = []
    if target in by:
        found.append(('single', by[target][:4], None))
    for i, t in enumerate(texts):
        if t and target.startswith(t) and len(t) < len(target):
            rest = target[len(t):]
            if rest in by:
                found.append(('concat', i, by[rest][0]))
                if len(found) > 12:
                    break
            for sep in (' ', '\\r\\n', '\r\n', ' '):
                if rest.startswith(sep) and rest[len(sep):] in by:
                    found.append((f'concat-sep-{sep!r}', i, by[rest[len(sep):]][0]))
                    break
        if len(found) > 12:
            break
    return found

for target, name in ((LABEL, 'label'), (HELP, 'help')):
    P(f'  enu combinations for {name}: {combos(enu_texts, target)[:8]}')

# substring report, capped
for needle in needles:
    hits = []
    for i, t in enumerate(enu_texts):
        if needle in t:
            hits.append(i)
            if len(hits) >= 8:
                break
    P(f'  enu contains {needle!r} n-shown {len(hits)} ids {[hex(i) for i in hits]}')

# other languages: exact only, by scanning utf-16 in each record (faster than full decode for the two sentences)
P('other-language exact (utf-16 scan of each record):')
for needle in (LABEL, HELP, 'Position Link', 'AF-ON Position', 'keeps its own'):
    pat = needle.encode('utf-16le')
    where = []
    for i, t in tables:
        k = t['data'].find(pat)
        if k >= 0:
            where.append(i)
    P(f'  {needle!r} records {where if where else "none"}')

# file-level needles in 0101 and 0106 and main
P('')
P('block needles:')
for name, blob in (('0101', block), ('0106', big), ('main', img)):
    for needle in (LABEL, HELP, 'Position Link', 'AF-ON Position Link', 'OlympusLanguage_enutft', 'OlympusLanguage_'):
        pat = needle.encode('utf-16le')
        k = blob.find(pat)
        n = 0
        if needle == 'OlympusLanguage_':
            n = blob.count(pat)
        P(f'  {name} utf16 {needle!r} first {k:#x}' + (f' count {n}' if n else '') if k >= 0 else f'  {name} utf16 {needle!r} absent')

# known ids
P('')
P('enu known ids:')
if enu:
    data, ptrs = enu[1]['data'], enu[1]['ptrs']
    for sid in (0x5b4, 0xc6, 0x1a8, 0xdd2, 0x122b, 0x1279, 0x63d, 0xcb0, 0):
        if sid < len(ptrs):
            text, o = text_at(data, ptrs[sid])
            shown = (text or '').replace('\r', '\\r').replace('\n', '\\n')
            P(f'  {sid:#x} off {o:#x} ptr {ptrs[sid]:#x} {shown!r}')
        else:
            P(f'  {sid:#x} out of range')
    P(f'  enu count {enu[1]["count"]:#x} ({enu[1]["count"]}) last-id {enu[1]["count"] - 1:#x}')

# language map in the image
P('')
P(f'string-map at {STRING_MAP:#x}:')
o = off(STRING_MAP)
rows = []
while o + 8 <= len(img):
    key = u32(img, o)
    if key == 0xFFFF0000:
        break
    rows.append((key, u16(img, o + 4), u16(img, o + 6)))
    o += 8
    if len(rows) > 80:
        break
P(f'  rows {len(rows)}')
for key, rec, pad in rows:
    tag = ''
    for i, t in tables:
        if i == rec:
            tag = t['name']
            break
    P(f'  setting {key:#x} record {rec} pad {pad:#x} {tag}')

# font map just after? T31 used 0x61600ef4 as the E147 font map (string map + 0xa0 if 18*8=0x90... 19 langs)
# print the following 8-byte rows until the end key, limited
P('bytes after string-map end key, next table guess:')
end_off = off(STRING_MAP) + 8 * (len(rows) + 1)
P(f'  end-key at file {end_off - 8:#x} runtime {BASE + end_off - 8:#x} following {img[end_off:end_off + 32].hex()}')

# globals
P('')
P('image bytes at the lookup globals:')
for addr, n in ((PTRS_GLOBAL, 16), (SLOT_BYTE, 4), (PTRS_GLOBAL - 4, 8), (0x603794EC, 8)):
    o = off(addr)
    P(f'  {addr:#x} {img[o:o + n].hex()}')

# GetString / DrawTextById bytes
P('')
P(f'GetString {GET:#x} file {off(GET):#x} bytes {img[off(GET):off(GET) + 24].hex()}')
P(f'DrawTextById {DRAW_BY_ID:#x} bytes {img[off(DRAW_BY_ID):off(DRAW_BY_ID) + 24].hex()}')
P(f'DrawText {DRAW:#x} bytes {img[off(DRAW):off(DRAW) + 16].hex()}')

# relative calls: CD disp16, DD disp32. target = pc + disp
def calls_to(target):
    hits = []
    # CD
    start = 0
    while True:
        i = img.find(b'\xcd', start)
        if i < 0:
            break
        if i + 5 <= len(img):
            disp = s16(img, i + 1)
            pc = BASE + i
            if (pc + disp) & 0xFFFFFFFF == target:
                hits.append((pc, 'cd', img[i:i + 5].hex()))
        start = i + 1
    start = 0
    while True:
        i = img.find(b'\xdd', start)
        if i < 0:
            break
        if i + 7 <= len(img):
            disp = s32(img, i + 1)
            pc = BASE + i
            if (pc + disp) & 0xFFFFFFFF == target:
                hits.append((pc, 'dd', img[i:i + 7].hex()))
        start = i + 1
    hits.sort()
    return hits

# function starts from the decompiler dump, for naming
fn_dir = ROOT / 'ref/analysis/decompiled-main/functions'
starts = []
if fn_dir.is_dir():
    for p in fn_dir.iterdir():
        name = p.name
        if len(name) == 10 and name.endswith('.c'):
            try:
                starts.append(int(name[:8], 16))
            except ValueError:
                pass
    starts.sort()

def owner_fn(addr):
    # greatest start <= addr
    lo, hi = 0, len(starts)
    while lo < hi:
        mid = (lo + hi) // 2
        if starts[mid] <= addr:
            lo = mid + 1
        else:
            hi = mid
    if lo == 0:
        return None
    return starts[lo - 1]

P('')
for target, name in ((GET, 'GetString'), (DRAW_BY_ID, 'DrawTextById')):
    hits = calls_to(target)
    P(f'calls to {name} {target:#x}: {len(hits)}')
    # group by containing function
    from collections import Counter
    owners = Counter(owner_fn(pc) for pc, _, _ in hits)
    P(f'  distinct containing functions {len(owners)}')
    # print menu-range callers in full, and a short sample of the rest
    menu = [h for h in hits if 0x611C0000 <= h[0] < 0x61230000]
    P(f'  in 0x611c0000..0x61230000: {len(menu)}')
    for pc, kind, raw in menu:
        fn = owner_fn(pc)
        P(f'    {pc:#x} {kind} {raw} fn {fn:#x}' if fn else f'    {pc:#x} {kind} {raw}')
    # also print callers of GetString that the decompiler named near row/help: list top functions by count, first 25
    if name == 'GetString':
        top = owners.most_common(20)
        P('  top containing functions:')
        for fn, n in top:
            P(f'    {fn:#x} n {n}' if fn else f'    none n {n}')

# resource slot loads (facts.mjs pattern): fc cc imm32, then dd, limits
P('')
P('resource slot loads (fc cc <imm32> .. dd .. fc c8 <limit>):')
slots = []
start = 0
while True:
    i = img.find(b'\xfc\xcc', start)
    if i < 0 or i + 32 > len(img):
        break
    if img[i + 6] == 0xdd and img[i + 13:i + 15] == b'\xfc\x81' and img[i + 19:i + 21] == b'\xfc\xa4' and img[i + 25:i + 27] == b'\xfc\xc8':
        slot = u32(img, i + 2)
        limit = u32(img, i + 27)
        disp = s32(img, i + 7)
        call = (BASE + i + 6 + disp) & 0xFFFFFFFF
        slots.append((BASE + i, slot, limit, call))
        P(f'  at {BASE + i:#x} slot {slot:#x} limit {limit:#x} call {call:#x} fn {owner_fn(call)}')
    start = i + 1

# index read mov <load>,a0; mov 2048,d0  — report nearby only as a count of 2048 immediates next to fc
P(f'slot-load sites {len(slots)}')

# checksum-looking loops: search the called copy function's first 0x180 bytes for an add-accumulate of dwords.
# Print the function's first 64 bytes and whether a cmp against the limit immediate appears in the following 0x400 bytes of the image at the call.
for at, slot, limit, call in slots:
    fo = off(call)
    window = img[fo:fo + 0x500]
    # count ADD-like isn't reliable; report whether the limit immediate and a running-sum constant appear
    lim = limit.to_bytes(4, 'little')
    P(f'  copy {call:#x} first-32 {window[:32].hex()} limit-imm-in-512 {window.find(lim)}')

text = '\n'.join(lines) + '\n'
(OUT / 'static-scan.txt').write_text(text, encoding='utf-8')
print('wrote', OUT / 'static-scan.txt', 'lines', len(lines))
