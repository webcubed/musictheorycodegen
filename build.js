// Build the installable userscript from the two site modules and the extracted codec.
const fs = require("fs");
const path = require("path");

const codec = fs.readFileSync(path.join(__dirname, "codec.js"), "utf8");
const start = codec.indexOf('(function(){"use strict"');
const endMark = "t.$.N$3st=G})();";
const end = codec.indexOf(endMark, start);
if (start < 0 || end < 0) throw new Error("codec IIFE not found in codec.js");

const blob = codec
  .slice(start, end + endMark.length)
  .split("\n")
  .map((l) => (l ? "  " + l : l))
  .join("\n");

const src = fs.readFileSync(path.join(__dirname, "src", "user.js"), "utf8");
const rhythm = fs.readFileSync(path.join(__dirname, "src", "rhythm-trainer.js"), "utf8");
const MARK = "/*__CODEC__*/";
if (!src.includes(MARK)) throw new Error("marker missing from src/user.js");

const out = src.replace(MARK, blob) + "\n\n" + rhythm;
fs.writeFileSync(path.join(__dirname, "practice-toolkit.user.js"), out);
console.log("wrote practice-toolkit.user.js", out.length, "bytes");
