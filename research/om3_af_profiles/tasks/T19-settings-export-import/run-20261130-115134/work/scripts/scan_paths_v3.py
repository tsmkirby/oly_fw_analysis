# T19: command names, handler table, registration, menu-string search.
import struct
from pathlib import Path

BASE = 0x60021020
main = Path('inputs/00_0100_50000020.decoded.bin').read_bytes()
res1 = Path('ref/analysis/decoded/01_0101_41ec0020.decoded.bin').read_bytes()
out = []

def w(s=''):
    out.append(s)

def u16(a):
    return struct.unpack_from('<H', main, a - BASE)[0]

def u32(a):
    return struct.unpack_from('<I', main, a - BASE)[0]

def cstr(a, limit=96):
    o = a - BASE
    if o < 0 or o >= len(main):
        return '<out>'
    end = main.find(b'\x00', o, min(o + limit, len(main)))
    if end < 0:
        end = min(o + limit, len(main))
    raw = main[o:end]
    if not raw or any(b < 9 or b > 126 for b in raw):
        return raw[:48].hex()
    return raw.decode('ascii')

def name_of(cmd):
    # FUN_60af18d4
    hi = (cmd >> 16) & 0xff
    mid = (cmd >> 8) & 0xff
    lo = cmd & 0xff
    group = u32(0x60369238 + (hi - 1) * 4)
    sub = u32(group + (mid - 1) * 4)
    ptr = u32(sub + (lo - 1) * 4)
    return 'group %08x sub %08x ptr %08x %s' % (group, sub, ptr, cstr(ptr, 80))

w('## command names')
for cmd in (0x201bb, 0x201bc, 0x201ba, 0x201bd, 0x201b0):
    w('  %05x %s' % (cmd, name_of(cmd)))

w('## handler pointer window 60e57920')
for a in range(0x60e578e0, 0x60e579a0, 4):
    v = u32(a)
    note = ''
    if 0x60021020 <= v < 0x62000000:
        note = ' code?'
    elif 0x60300000 <= v < 0x61b00000:
        s = cstr(v, 48)
        if s and not s.startswith('00'):
            note = ' ' + s[:48]
    w('  %08x %08x%s' % (a, v, note))

w('## event-id window 60e685a0')
for a in range(0x60e685a0, 0x60e68620, 4):
    w('  %08x %08x' % (a, u32(a)))

w('## string OLPTP and neighbours')
for a in (0x61994f00, 0x61994f36, 0x61a5b5e0, 0x61a5b602, 0x61a5ae30, 0x61a5d91a):
    w('  %08x %s' % (a, cstr(a, 64)))

w('## registration 600e5874')
a = 0x600e5874
w('  key %04x count %04x next16 %04x' % (u16(a), u16(a + 2), u16(a + 4)))
w('  payload32 %s' % main[a + 4 - BASE:a + 4 - BASE + 32].hex())

w('## 0101 size %d head %s' % (len(res1), res1[:32].hex()))
# index: up to 126 entries of address, size, 0, 0
entries = []
for i in range(126):
    address, size, z1, z2 = struct.unpack_from('<IIII', res1, 16 * i)
    if not address or z1 or z2:
        break
    entries.append((address, size))
w('## 0101 index entries %d first %08x+%x last %08x+%x' % (
    len(entries), entries[0][0], entries[0][1], entries[-1][0], entries[-1][1]))
origin = entries[0][0] - (0x800 - 0x20)
w('  origin %08x load %08x' % (origin, (origin - 0x20) & 0xffffffff))

def find_utf16(blob, needle, limit=6):
    pat = needle.encode('utf-16le')
    hits = []
    start = 0
    while len(hits) < limit:
        i = blob.find(pat, start)
        if i < 0:
            break
        a = i
        while a >= 2 and blob[a - 2:a] != b'\x00\x00' and i - a < 80:
            a -= 2
        b = i + len(pat)
        while b + 1 < len(blob) and blob[b:b + 2] != b'\x00\x00' and b - i < 160:
            b += 2
        text = blob[a:b].decode('utf-16le', 'replace')
        hits.append((i, text[:160].replace('\n', '\\n').replace('\r', '\\r')))
        start = i + 2
    return hits

phrases = ['Save Settings', 'Load Settings', 'Save to Card', 'Load from Card',
           'to the card', 'from the card', 'Assign', 'Recall', 'Initialize',
           'Backup', 'OlympusLanguage_enu', 'memory card', 'Custom Mode']
w('## 0101 raw UTF-16')
for p in phrases:
    hits = find_utf16(res1, p, 3)
    w('  %r n=%d' % (p, len(hits)))
    for off, text in hits:
        w('    file+%x %s' % (off, text))

# If language records are compressed, try record 1 header after locating it.
# Record bytes: file offset = address - origin
SLOT = 0xA502B680
w('## try string records for OlympusLanguage')
# layout: n languages, records 1..n strings. n = (len-2)/2
n = (len(entries) - 2) // 2
w('  n languages guess %d entries %d' % (n, len(entries)))
if n > 0 and 2 * n + 2 == len(entries):
    shown = 0
    for e in range(1, n + 1):
        address, size = entries[e]
        raw = res1[address - origin:address - origin + size]
        if raw[:10] == b'olycompress':
            kind = 'lz4'
            data = None
        else:
            kind = 'plain'
            data = raw
        tag = ''
        if data and len(data) >= 8:
            first, end = struct.unpack_from('<II', data, 0)
            count = (end - first) // 4 if end >= first else -1
            # font name sits at end - SLOT + 74
            name_off = end - SLOT + 74
            if 0 <= name_off < len(data) - 8:
                nb = data[name_off:name_off + 40]
                try:
                    tag = nb.decode('utf-16le', 'replace').split('\x00')[0]
                except Exception:
                    tag = nb[:16].hex()
            if 'enu' in tag or shown < 3:
                w('  rec %d %s size %d first %08x end %08x count %s tag %s' % (
                    e, kind, size, first, end, count, tag[:40]))
                shown += 1
                if 'enu' in tag and data:
                    # pull strings containing Setting / card / Save / Load / Backup
                    pointers = struct.unpack_from('<%dI' % count, data, first - SLOT)
                    hits = []
                    for sid, p in enumerate(pointers):
                        o = p - SLOT
                        if o < 0 or o + 2 > len(data):
                            continue
                        endb = o
                        while endb + 1 < len(data) and not (data[endb] == 0 and data[endb + 1] == 0):
                            endb += 2
                            if endb - o > 400:
                                break
                        try:
                            text = data[o:endb].decode('utf-16le')
                        except Exception:
                            continue
                        low = text.lower()
                        if any(k in low for k in ('save setting', 'load setting', 'card', 'backup', 'restore', 'myset', 'workspace')):
                            hits.append((sid, text[:120]))
                    w('  enu interesting %d' % len(hits))
                    for sid, text in hits[:80]:
                        w('    sid %d %s' % (sid, text.replace('\n', '\\n')))

text = '\n'.join(out) + '\n'
Path('work/out/scan-v3.txt').write_text(text, encoding='utf-8')
print('lines', len(out), 'res', len(res1))
