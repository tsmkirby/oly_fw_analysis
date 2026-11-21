import hashlib
import pathlib

files = [pathlib.Path(line) for line in '''
brief.md
TASK.md
templates/result.md
ref/tasks/T13d-display-proof/run-20261121-085859-review/review.md
ref/tasks/T13d-display-proof/run-20261121-090751-review/review.md
ref/tasks/T13d-display-proof/decision-run1.md
ref/tasks/T13c-display-sample-audit/decision.md
ref/tasks/T13c-display-sample-audit/run-20261121-074148/work/out/call-chains-v2.md
ref/tasks/T13c-display-sample-audit/run-20261121-080622-review/review.md
om-emu/emu/src/lab/play.mjs
om-emu/emu/src/lab/kernel.mjs
om-emu/emu/src/lab/display.mjs
om-emu/emu/src/lab/irq.mjs
om-emu/emu/src/lab/menu.mjs
om-emu/emu/src/lab/camapp.mjs
om-emu/emu/src/lab/audiohw.mjs
om-emu/emu/src/lab/mdet.mjs
om-emu/emu/src/lab/subject.mjs
om-emu/emu/src/lab/rtos.mjs
om-emu/emu/src/lab/hle.mjs
om-emu/emu/src/lab/sim.mjs
om-emu/emu/src/lab/nav.mjs
om-emu/emu/src/lab/power.mjs
om-emu/emu/src/lab/shoe.mjs
om-emu/emu/src/lab/cpu2.mjs
om-emu/emu/src/dev/vsc.mjs
om-emu/emu/src/dev/timer.mjs
om-emu/emu/src/dev/dml.mjs
om-emu/emu/src/dev/audio.mjs
om-emu/emu/src/machine.mjs
om-emu/emu/src/fw/model.mjs
om-emu/emu/src/fw/board.mjs
om-emu/emu/src/fw/models.mjs
om-emu/emu/src/core/mem.mjs
work/result.md
work/out/time-chain.md
work/scripts/hash-sources.py
'''.splitlines() if line.strip()]
for path in files:
    data = path.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    print(f'{path.as_posix()} {digest} {len(data)}')
