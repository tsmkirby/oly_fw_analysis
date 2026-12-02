# Launch node26 by name and store command, stdout, stderr, and exit status.
# Usage: python -I work/scripts/launch.py <capture-name> <mode> [checkout]
import os
import subprocess
import sys

if len(sys.argv) < 3:
    raise SystemExit('usage: python -I work/scripts/launch.py <capture-name> <mode> [checkout]')
name, mode = sys.argv[1], sys.argv[2]
checkout = sys.argv[3] if len(sys.argv) > 3 else ''
os.environ['OM_EMU_NVRAM'] = 'off'
os.environ['OM_EMU_MODEL'] = 'E147'
script = sys.argv[4] if len(sys.argv) > 4 else 'ed_v2.mjs'
parts = ['node26', 'work/scripts/' + script, mode]
if checkout:
    parts.extend([checkout, name])
elif mode != 'dry':
    raise SystemExit('live modes need a checkout')
line = ' '.join(parts)
os.makedirs(r'work/out/cmd', exist_ok=True)
paths = {
    'stdout': rf'work/out/cmd/{name}.stdout',
    'stderr': rf'work/out/cmd/{name}.stderr',
    'exit': rf'work/out/cmd/{name}.exit',
    'cmd': rf'work/out/cmd/{name}.cmd',
}
for path in paths.values():
    if os.path.exists(path):
        raise SystemExit(f'refusing to overwrite {path}')
proc = subprocess.run(line, shell=True, capture_output=True)
with open(paths['stdout'], 'wb') as f:
    f.write(proc.stdout)
with open(paths['stderr'], 'wb') as f:
    f.write(proc.stderr)
with open(paths['cmd'], 'w', newline='\n') as f:
    f.write(line + '\nOM_EMU_NVRAM=off\nOM_EMU_MODEL=E147\n')
with open(paths['exit'], 'w', newline='\n') as f:
    f.write(f'LASTEXITCODE={proc.returncode}\n')
print(f'LASTEXITCODE={proc.returncode} bytes_out={len(proc.stdout)} bytes_err={len(proc.stderr)}')
sys.exit(proc.returncode)
