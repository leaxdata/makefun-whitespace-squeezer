const { readdirSync, readFileSync, writeFileSync } = require('fs');
const name = readdirSync('/input')[0];
const buf = readFileSync('/input/' + name);
let w = 0;
let pendingSpace = 0;
let lineStart = 1;
const n = buf.length;
for (let r = 0; r < n; r++) {
  const c = buf[r];
  if (c === 32 || c === 9) {
    if (!lineStart) pendingSpace = 1;
  } else if (c === 10) {
    pendingSpace = 0;
    lineStart = 1;
    buf[w++] = 10;
  } else {
    if (pendingSpace) {
      buf[w++] = 32;
      pendingSpace = 0;
    }
    lineStart = 0;
    buf[w++] = c;
  }
}
writeFileSync('/output/' + name.slice(0, -3) + '.out', buf.subarray(0, w));
