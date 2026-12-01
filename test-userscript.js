// Runs the same assertions as test.js against the CODEC embedded in the built userscript.
const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "practice-toolkit.user.js");
const src = fs.readFileSync(file, "utf8");
if (src.includes("/*__CODEC__*/")) throw new Error("build did not splice the codec");

const START = "const CODEC = (() => {";
const END = "\n})();\n\n// End codec";
const a = src.indexOf(START);
const b = src.indexOf(END, a);
if (a < 0 || b < 0) throw new Error("CODEC block not found in built userscript");

const CODEC = new Function(src.slice(a, b + "\n})();".length) + "\nreturn CODEC;")();

function eq(got, want, label) {
  const G = JSON.stringify(got), W = JSON.stringify(want);
  if (G !== W) throw new Error(`${label}\n  got  ${G}\n  want ${W}`);
  console.log(`ok  ${label}  ${G}`);
}

const p1 = ["Example Student", 0, "998byyngneyyyyyy", 11, 40, 40, 0, 0, 351];
const c1 = CODEC.encode(p1);
console.log("code:", c1);
eq(c1, "A-9WXMC-VW55V-WT0RE-HD7XM-FBFPH-KNEFZ-TZZH4-Z6MXC-CJF8J-8PJY7-MB2T1-Z", "matches the known-good code");

const d1 = CODEC.decode(c1);
eq(d1.ok, true, "single-record checksum valid");
eq(d1.values, p1, "single-record round-trip");
eq(d1.canonical, c1, "canonical echo");

const p2 = ["Player 42", 0, "3i", 3, 7, 10, 1, 0, 63];
const d2 = CODEC.decode(CODEC.encode(p2));
eq(d2.ok, true, "utf8-name checksum valid");
eq(d2.values, p2, "utf8-name round-trip");

const p3 = ["Example Student", 1,
  "998byyngneyyyyyy", 11, 40, 40, 0, 0, 351,
  "3i", 5, 9, 10, 1, 0, 88];
const d3 = CODEC.decode(CODEC.encode(p3));
eq(d3.ok, true, "multi-record checksum valid");
eq(d3.values, p3, "multi-record round-trip");

const p4 = p1.slice();
p4[7] = 5;
eq(CODEC.decode(CODEC.encode(p4)).ok, false, "non-zero constant rejected");

// the site hook must find a decoder given a probe code
const probe = CODEC.encode(["MT Probe", 0, "3i", 3, 1, 1, 0, 0, 1]);
eq(CODEC.decode(probe).ok, true, "probe code is valid");
eq(CODEC.findSiteDecoder(probe), null, "no site namespace in node -> null");

console.log("USERSCRIPT CODEC: ALL PASS");
