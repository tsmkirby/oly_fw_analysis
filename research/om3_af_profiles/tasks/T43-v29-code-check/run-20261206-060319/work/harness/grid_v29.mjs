// grid_v29 (v29, Opus 2026-12-05; SESSIONS.md §1 move): the relations' own quick-move arithmetic, written from the
// accepted rules (T25 stop, T34 preset ring), not imported from the hook under test.
// - The AF target grid is 39 columns x 27 rows; a position is row * 39 + column.
// - One held arrow moves by the step on its axis (horizontal step for Left/Right, vertical for Up/Down).
// - T25: a move whose result would leave the grid does not happen (the point stays).
// - T34: a preset zone's point is then pulled into columns 1..37 and rows 1..25; a custom zone (C1-C4) uses the grid.
export const COLS = 39;
export const ROWS = 27;
export const DIRS = Object.freeze({ up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] });

export function grid(from, dir, step, preset) {
  if (!Number.isInteger(from) || from < 0 || from >= COLS * ROWS) throw new Error('grid: from');
  const d = DIRS[dir];
  if (!d) throw new Error('grid: dir ' + dir);
  const [sx, sy] = step;
  if (!Number.isInteger(sx) || !Number.isInteger(sy) || sx < 1 || sy < 1) throw new Error('grid: step');
  const col = from % COLS;
  const row = Math.floor(from / COLS);
  let nc = col + d[0] * sx;
  let nr = row + d[1] * sy;
  if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) return { to: from, stopped: true };
  if (preset) { nc = Math.min(COLS - 2, Math.max(1, nc)); nr = Math.min(ROWS - 2, Math.max(1, nr)); }
  return { to: nr * COLS + nc, stopped: false };
}

export const at = (col, row) => row * COLS + col;
