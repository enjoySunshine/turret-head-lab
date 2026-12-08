import { Vector } from '../src/vector.js';
import { wrapDegrees } from '../src/utils/math.js';

function num(v) {
  const n = Math.round(v * 1e6) / 1e6;
  return Object.is(n, -0) ? '0' : String(n);
}
function row(name, deg) {
  const v = new Vector(deg, 0);
  const via = v.heading(deg);
  const direct = wrapDegrees(deg);
  if (via !== direct) throw new Error('split');
  if (v.x !== deg) throw new Error('mut');
  process.stdout.write([name, num(v.x), num(via)].join('\t') + '\n');
}
row('spin', 190);
row('back', -190);
row('full', 360);
row('half', 180);
row('neg', -180);
row('extra', 540);
row('zero', 0);
row('step', 359);
