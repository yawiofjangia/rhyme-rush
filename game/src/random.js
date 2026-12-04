// A tiny seeded random generator (mulberry32), so a screenshot seed always
// stages the same round and a replayed round can be reproduced exactly.

export function makeRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** An integer in [0, n) from `next`. */
export function intBelow(next, n) {
  return Math.floor(next() * n);
}

/** A copy of `items` shuffled with `next` (Fisher-Yates). */
export function shuffled(next, items) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = intBelow(next, i + 1);
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}
