const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
let w = 0;
let pendingSpace = false;
let lineStart = true;
for (let r = 0; r < buf.length; r++) {
  const c = buf[r];
  if (c === 32 || c === 9) {
    if (!lineStart) pendingSpace = true;
  } else if (c === 10) {
    pendingSpace = false;
    lineStart = true;
    buf[w++] = 10;
  } else {
    if (pendingSpace) {
      buf[w++] = 32;
      pendingSpace = false;
    }
    lineStart = false;
    buf[w++] = c;
  }
}
fs.writeFileSync('/output/' + name.slice(0, -3) + '.out', buf.subarray(0, w));
