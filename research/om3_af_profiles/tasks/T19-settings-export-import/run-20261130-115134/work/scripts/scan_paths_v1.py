# T19 static scan: myset CGI table, ASCII leads, resource menu strings.
# Reads inputs and the decompiled call table. Writes work/out/scan-v1.txt.
import struct
from pathlib import Path

BASE = 0x60021020
ROOT = Path('.')
main = (ROOT / 'inputs/00_0100_50000020.decoded.bin').read_bytes()
res = (ROOT / 'inputs/02_0106_458c0020.decoded.bin').read_bytes()
out = []

def w(s=''):
    out.append(s)

def addr_off(a):
    return a - BASE

def u32(a):
    o = addr_off(a)
    return struct.unpack_from('<I', main, o)[0]

def cstr(a, limit=120):
    if a < BASE or a >= BASE + len(main):
        return None
    o = addr_off(a)
    end = main.find(b'\x00', o, o + limit)
    if end < 0:
        end = o + limit
    raw = main[o:end]
    if not raw or any(b < 32 or b > 126 for b in raw):
        return None
    return raw.decode('ascii')

w('main bytes %d res bytes %d' % (len(main), len(res)))
w('## CGI table at 0x6194ac8c, 12 x 8')
handlers = []
for i in range(16):
    a = 0x6194ac8c + i * 8
    sp = u32(a)
    fp = u32(a + 4)
    s = cstr(sp)
    w('  [%02d] %08x  str %08x %s  fn %08x' % (i, a, sp, s, fp))
    if s and s.endswith('_cgi'):
        handlers.append((s, fp))
    elif i >= 12 and s is None:
        break

w('## who points at FUN_61828f7e (7e 8f 82 61)')
needle = struct.pack('<I', 0x61828f7e)
start = 0
n = 0
while n < 20:
    i = main.find(needle, start)
    if i < 0:
        break
    w('  ptr at %08x' % (BASE + i))
    start = i + 1
    n += 1
w('  count shown %d' % n)

w('## ASCII keyword hits in main (first 30 each)')
keywords = [
    b'request_getmysetdata', b'get_mysetbackupstate', b'get_partialmysetdata',
    b'request_restoremysetdata', b'get_mysetrestorestate', b'get_mysetdatamodekind',
    b'get_mysetdatasize', b'set_mysetdatasize', b'send_partialmysetdata',
    b'get_extmysetmode', b'get_mysetname', b'mysetbackup', b'myset1', b'myset',
    b'Backup', b'backup', b'Restore', b'restore', b'CameraSetting', b'camerasetup',
    b'GetCamera', b'SetCamera', b'SaveSettings', b'LoadSettings', b'.SET',
    b'SET.BIN', b'CAMSET', b'CamSet', b'OlyPtp', b'PTP_', b'workspace',
    b'Workspace', b'OI.Share', b'oishare', b'mysetdata', b'partialmyset',
    b'Save Settings', b'Load Settings', b'to the card', b'from the card',
]
for kw in keywords:
    hits = []
    start = 0
    while len(hits) < 8:
        i = main.find(kw, start)
        if i < 0:
            break
        # expand to c string
        a = i
        while a > 0 and 32 <= main[a - 1] <= 126 and i - a < 40:
            a -= 1
        b = i + len(kw)
        while b < len(main) and 32 <= main[b] <= 126 and b - i < 80:
            b += 1
        hits.append((BASE + a, main[a:b].decode('ascii', 'replace')))
        start = i + 1
    w('  %r count_shown=%d' % (kw.decode(), len(hits)))
    for addr, text in hits:
        w('    %08x %s' % (addr, text[:100]))

def find_utf16(blob, needle, base_addr, limit=6):
    pat = needle.encode('utf-16le')
    hits = []
    start = 0
    while len(hits) < limit:
        i = blob.find(pat, start)
        if i < 0:
            break
        a = i
        while a >= 2 and blob[a - 2:a] != b'\x00\x00' and i - a < 120:
            a -= 2
        if blob[a:a + 2] == b'\x00\x00':
            a += 2
        b = i + len(pat)
        while b + 1 < len(blob) and blob[b:b + 2] != b'\x00\x00' and b - i < 200:
            b += 2
        text = blob[a:b].decode('utf-16le', 'replace').replace('\r', '\\r').replace('\n', '\\n')
        hits.append((base_addr + a, text[:200]))
        start = i + 2
    return hits

w('## resource UTF-16 menu phrases (base 0x458c0020)')
phrases = [
    'Save Settings', 'Load Settings', 'Save settings', 'Load settings',
    'Save to Card', 'Load from Card', 'Save to card', 'Load from card',
    'to the card', 'from the card', 'Settings saved', 'Settings loaded',
    'Backup', 'Restore', 'Camera Settings', 'All Settings', 'Myset',
    'My Settings', 'Custom Settings', 'Initialize All Settings',
    'Assign', 'Recall', 'Hold', 'Reset', 'Export', 'Import',
    'OM Workspace', 'OI.Share', 'Workspace', 'memory card',
    'Save/Load', 'saved on the card', 'load the settings',
]
for p in phrases:
    hits = find_utf16(res, p, 0x458c0020, 4)
    w('  %r n=%d' % (p, len(hits)))
    for addr, text in hits:
        w('    %08x %s' % (addr, text))

w('## resource ASCII phrases')
for p in [b'Save Settings', b'Load Settings', b'mysetbackup', b'request_getmysetdata',
          b'MODE_COLORTONE_TOY_PHOTO_TYPE3_CURSOR', b'Backup', b'.SET']:
    hits = []
    start = 0
    while len(hits) < 4:
        i = res.find(p, start)
        if i < 0:
            break
        b = i
        while b < len(res) and 32 <= res[b] <= 126 and b - i < 90:
            b += 1
        a = i
        while a > 0 and 32 <= res[a - 1] <= 126 and i - a < 40:
            a -= 1
        hits.append((0x458c0020 + a, res[a:b].decode('ascii', 'replace')))
        start = i + 1
    w('  %r n=%d' % (p, len(hits)))
    for addr, text in hits:
        w('    %08x %s' % (addr, text[:120]))

text = '\n'.join(out) + '\n'
Path('work/out').mkdir(parents=True, exist_ok=True)
Path('work/out/scan-v1.txt').write_text(text, encoding='utf-8')
print('wrote', len(out), 'lines')
