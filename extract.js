// Extract the encoder/decoder closure from tenuto.js into a runnable module.
const fs = require("fs");
const src = fs.readFileSync(__dirname + "/scripts/tenuto.js", "utf8");

const startMark = "t.$.N$Jst=i})();";
const endMark = "t.$.N$3st=G})();";

const si = src.indexOf(startMark);
const ei = src.indexOf(endMark, si);
if (si < 0 || ei < 0) throw new Error("markers not found");

const body = src.slice(si + startMark.length, ei + endMark.length);

const prelude = `
"use strict";
const t = {
  $: {},
  i(obj) { return obj; },
  g: Symbol("g"),
  x: 1,
  n: 2,
  r: null,
};
t.$.N$2t = {
  isFunction: (v) => typeof v === "function",
  log: (...a) => console.log(...a),
};
`;

const postlude = `
module.exports = { N$3st: t.$.N$3st };
`;

fs.writeFileSync(__dirname + "/codec.js", prelude + body + "\n" + postlude);
console.log("wrote codec.js, bytes:", prelude.length + body.length + postlude.length);
