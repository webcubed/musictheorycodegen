const { N$3st } = require("./codec.js");

function encode(payload) {
  let out, i = 0;
  N$3st.N$a9((r) => {
    if (r !== undefined && r !== null) { out = r; return; }
    return i < payload.length ? payload[i++] : undefined;
  });
  return out;
}

// D() emits payload values then finally re-emits the canonical code string.
function decode(code) {
  const vals = [];
  const ok = N$3st.N$s9((v) => (v === undefined ? code : (vals.push(v), v)));
  const out = vals.slice(0, -1);
  const echoed = vals[vals.length - 1];
  return { ok, vals: out, echoed };
}

function eq(a, b, label) {
  const A = JSON.stringify(a), B = JSON.stringify(b);
  if (A !== B) throw new Error(`${label}\n  got  ${A}\n  want ${B}`);
  console.log(`ok  ${label}  ${A}`);
}

// 1. example payload, single record, version 0 -> mode 1
const p1 = ["Example Student", 0, "998byyngneyyyyyy", 11, 40, 40, 0, 0, 351];
const c1 = encode(p1);
console.log("code:", c1);
const d1 = decode(c1);
eq(d1.ok, true, "single-record checksum valid");
eq(d1.vals, p1, "single-record round-trip");

// 2. canonical form is stable (re-encode of decoded output == original)
eq(encode(d1.vals), c1, "re-encode of decoded payload is identical");

// 3. version 0, name with digits -> utf8 branch (mode 1, N=false)
const p2 = ["Player 42", 0, "3i", 3, 7, 10, 1, 0, 63];
const c2 = encode(p2);
const d2 = decode(c2);
eq(d2.ok, true, "digits-in-name checksum valid");
eq(d2.vals, p2, "digits-in-name round-trip");

// 4. multi-record -> mode 2, name in header
const p3 = ["Example Student", 1,
  "998byyngneyyyyyy", 11, 40, 40, 0, 0, 351,
  "3i",           5,  9, 10, 1, 0, 88];
const c3 = encode(p3);
const d3 = decode(c3);
eq(d3.ok, true, "multi-record checksum valid");
eq(d3.vals, p3, "multi-record round-trip");

// 5. non-zero "constant" (payload[7]) breaks the code — documented behaviour
const p4 = p1.slice(); p4[7] = 5;
const c4 = encode(p4);
const d4 = decode(c4);
console.log(`note: constant=5 -> checksum ok = ${d4.ok} (expected false)`);

// 6. any single-character corruption inside the payload region is rejected
function corrupt(code) {
  const body = code.slice(2, -2).replace(/-/g, ""); // continuous quintets
  const i = 7; // early, well inside the checksum field
  const repl = body[i] === "0" ? "1" : "0";
  const b = body.slice(0, i) + repl + body.slice(i + 1);
  const groups = b.match(/.{1,5}/g);
  return ["A", ...groups, "Z"].join("-");
}
const c5 = corrupt(c1);
const d5 = decode(c5);
if (d5.ok) throw new Error("tampered code accepted: " + c5);
console.log(`ok  tampered code rejected  ${c5}`);

// 7. missing A/Z frame is rejected outright
if (decode(c1.slice(1, -1)).ok) throw new Error("unframed code accepted");
console.log("ok  unframed code rejected");

console.log("ALL PASS");
