"""Copy the T35 bundle .mjs files and verify SHA256SUMS. Does not start a run."""
import hashlib
import pathlib
import shutil
import sys

root = pathlib.Path('.').resolve()
bundle = root / 'ref' / 'tasks' / 'T35-v29-dev-consolidation' / 'bundle'
dest = root / 'work' / 'scripts'
cmd = root / 'work' / 'out' / 'cmd'
dest.mkdir(parents=True, exist_ok=True)
cmd.mkdir(parents=True, exist_ok=True)

names = []
for line in (bundle / 'SHA256SUMS').read_text(encoding='utf-8').splitlines():
    if not line.strip():
        continue
    digest, name = line.split(None, 1)
    names.append((digest, name.lstrip('*').strip()))

lines = []
ok = True
for digest, name in names:
    src = bundle / name
    dst = dest / name
    shutil.copyfile(src, dst)
    data = dst.read_bytes()
    got = hashlib.sha256(data).hexdigest()
    same = data == src.read_bytes() and got == digest
    ok = ok and same
    lines.append(f'{name} expected {digest} got {got} {"MATCH" if same else "MISMATCH"} bytes {len(data)}')

abs_codec = pathlib.Path(r'C:\Dev\OM3-research\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\codec_v3.mjs')
abs_map = pathlib.Path(r'C:\Dev\OM3-research\tasks\T8b-afon-integrated-acceptance-generated\run-20261119-153249\work\scripts\lib_map_c1.mjs')
lines.append(f'absolute codec_v3 exists {abs_codec.exists()}')
lines.append(f'absolute lib_map_c1 exists {abs_map.exists()}')
text = '\n'.join(lines) + ('\nALL MATCH\n' if ok else '\nMISMATCH\n')
(cmd / 'copy-hashes.txt').write_text(text, encoding='utf-8')
sys.stdout.write(text)
sys.exit(0 if ok else 1)
