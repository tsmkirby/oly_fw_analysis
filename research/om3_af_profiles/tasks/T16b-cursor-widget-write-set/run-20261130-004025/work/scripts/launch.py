# Launch `node26` by name and store its raw stdout, stderr, and exit code.
# Usage: python -I work/scripts/launch.py <capture-name> <mode>
import os
import subprocess
import sys

name, mode = sys.argv[1:3]
os.environ["OM_EMU_NVRAM"] = "off"
os.environ["OM_EMU_MODEL"] = "E147"
line = f"node26 work/scripts/watch_v1.mjs {mode} om-emu {name}"
os.makedirs(r"work/out/cmd", exist_ok=True)
paths = {
    "stdout": rf"work/out/cmd/{name}.stdout",
    "stderr": rf"work/out/cmd/{name}.stderr",
    "exit": rf"work/out/cmd/{name}.exit",
    "cmd": rf"work/out/cmd/{name}.cmd",
}
for path in paths.values():
    if os.path.exists(path):
        raise SystemExit(f"refusing to overwrite {path}")
proc = subprocess.run(line, shell=True, capture_output=True)
with open(paths["stdout"], "wb") as f:
    f.write(proc.stdout)
with open(paths["stderr"], "wb") as f:
    f.write(proc.stderr)
with open(paths["cmd"], "w", newline="\n") as f:
    f.write(line + "\nOM_EMU_NVRAM=off\nOM_EMU_MODEL=E147\n")
with open(paths["exit"], "w", newline="\n") as f:
    f.write(f"LASTEXITCODE={proc.returncode}\n")
print(f"LASTEXITCODE={proc.returncode}")
sys.exit(proc.returncode)
