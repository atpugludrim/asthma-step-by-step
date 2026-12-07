// INFO: created by claude, 2026-12-07 ~14:20.
// Pure geometry for the concept map. Boxes sit on a grid; lines only travel in the empty
// "gutters" between columns and the "channels" between rows, so they never cross a box.
//
//   col gutter ─┐       ┌─ row channel
//   [box]  │    [box]
//   ───────┼────────────  ← horizontal runs use row channels
//   [box]  │    [box]
//          └─ vertical runs use column gutters

export const GRID = {
  W: 150, H: 48,          // box size
  COL: 205, ROW: 72,      // distance between box starts (so gutter = 55, channel = 24)
  X0: 40, Y0: 52,         // top-left of the first box (room for a left gutter and headings)
  LANES: 6,               // parallel lines per gutter/channel, spaced apart
};
const G = GRID;
const GUT = G.COL - G.W, CH = G.ROW - G.H;

export const boxOf = ({ c, r }) => ({ x: G.X0 + c * G.COL, y: G.Y0 + r * G.ROW });

// x of the gutter just right of column c (c = -1 is the gutter left of column 0)
const gutterX = (c, lane) => G.X0 + c * G.COL + G.W + GUT * (lane + 1) / (G.LANES + 1);
// y of the channel just above row k (k = 0 is above the first row)
const channelY = (k, lane) => G.Y0 + k * G.ROW - CH + CH * (lane + 1) / (G.LANES + 1);

// returns a list of [x, y] points; every segment is horizontal or vertical
export function route(a, b, lane = 0) {
  const A = boxOf(a), B = boxOf(b);
  const ya = A.y + G.H / 2, yb = B.y + G.H / 2;
  lane = lane % G.LANES;

  if (a.c === b.c) {                       // same column: out right, down/up the gutter, back in right
    const gx = gutterX(a.c, lane);
    return [[A.x + G.W, ya], [gx, ya], [gx, yb], [B.x + G.W, yb]];
  }
  const right = b.c > a.c;
  const exitX = right ? A.x + G.W : A.x;
  const enterX = right ? B.x : B.x + G.W;
  const g1 = gutterX(right ? a.c : a.c - 1, lane);      // gutter next to the source
  const g2 = gutterX(right ? b.c - 1 : b.c, lane);      // gutter next to the target
  if (Math.abs(b.c - a.c) === 1) {         // neighbours share one gutter
    return [[exitX, ya], [g1, ya], [g1, yb], [enterX, yb]];
  }
  // pick the row channel closest to both ends, then run across in it
  let best = 0, bestCost = Infinity;
  for (let k = 0; k <= Math.max(a.r, b.r) + 1; k++) {
    const cy = channelY(k, lane), cost = Math.abs(cy - ya) + Math.abs(cy - yb);
    if (cost < bestCost) { best = k; bestCost = cost; }
  }
  const cy = channelY(best, lane);
  return [[exitX, ya], [g1, ya], [g1, cy], [g2, cy], [g2, yb], [enterX, yb]];
}
