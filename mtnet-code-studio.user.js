// ==UserScript==
// @name         musictheory.net — Code Studio
// @namespace    urn:webcubed:mtn-code-studio
// @version      1.2.0
// @description  Encode, decode and spoof musictheory.net verification codes. Auto-grabs the exercise settings string and type.
// @author       webcubed
// @icon         https://www.musictheory.net/favicon.ico
// @license      MIT
// @match        https://www.musictheory.net/exercises/*
// @match        https://www.musictheory.net/verify*
// @grant        none
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
"use strict";

/* ── Codec ─────────────────────────────────────────────────────────────
   The body between the markers is lifted verbatim out of the site's own
   tenuto.js (see build.js), so encode/decode/checksum always match the
   server. The wrappers below expose it as plain functions.              */
const CODEC = (() => {
  const t = { $: {}, i: (o) => o, g: Symbol("g"), x: 1, n: 2, r: null };
  t.$.N$2t = { isFunction: (v) => typeof v === "function", log: () => {} };
  (function(){"use strict"
  const e=t.$.N$2t
  let s
  let i=false
  i&&e.log&&(s=e.log)
  const n=" -  .'ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const l="ybndrfg8ejkmcpqxot1uwisza345h769"
  const r="093E7W8FXGKJTRBPN4ZHCD6SQ21MY5AV"
  function $(t){let e=(t,e)=>t+e|0
  let s=(t,e)=>t<<e|t>>>32-e
  let i=(t,e=255)=>[t>>24&e,t>>16&e,t>>8&e,t&e]
  let n=[1219899361,2095955417,-1657804124,-665413714,1970369913,-33948175,-773408888].map(t=>t^305419896)
  let l=n[4]
  let r=n[5]
  let $=~l
  let N=~r
  let a=n[6]
  let h=t.length*8
  t=t.slice(0)
  t.push(128)
  while(t.length%64!=56)t.push(0)
  t.push(0,0,0,0,...i(h))
  for(let i=0;i<t.length;){let h=[],u=0
  for(;u<16;u++)h[u]=t[i++]<<24|t[i++]<<16|t[i++]<<8|t[i++]
  for(;u<80;u++)h[u]=s(h[u-3]^h[u-8]^h[u-14]^h[u-16],1)
  let[o,c,f,g,d]=[l,r,$,N,a]
  for(u=0;u<80;u++){let t=s(o,5)+d+h[u]+(u<20?n[0]+(c&f^~c&g):u<40?n[1]+(c^f^g):u<60?n[2]+(c&f^c&g^f&g):n[3]+(c^f^g))
  d=g
  g=f
  f=s(c,30)
  c=o
  o=t}l=e(l,o)
  r=e(r,c)
  $=e($,f)
  N=e(N,g)
  a=e(a,d)}return[l,r,$,N,a].map(t=>i(t)).flat()}function N(t){return String.fromCharCode(t)}function a(t){return String.fromCharCode.apply(null,t)}function h(t,e){let s=[]
  for(let i=0,n=t.length;i<n;i++){let n=t.charAt(i)
  let l=e.indexOf(n)
  l>=0&&s.push(l)}return s}function u(t,e){let s=[]
  for(let i=0,n=t.length;i<n;i++)s.push(e.charCodeAt(t[i]))
  return a(s)}function o(t){let e=[]
  t=unescape(encodeURIComponent(t))
  for(let s=0,i=t.length;s<i;s++)e[s]=t.charCodeAt(s)
  return e}function c(t){if(t)try{return decodeURIComponent(escape(a(t)))}catch(t){}return""}function f(t){let e=o(t)
  let s=[0,0,0,0,0]
  let i=$(e)
  for(let t=0,e=i.length;t<e;t++)s[t%5]^=i[t]
  false
  return s}function g(t,e){for(let s=0,i=e.length;s<i;s++){let i=e[s]
  t.push((i&1)>0,(i&2)>0,(i&4)>0,(i&8)>0,(i&16)>0)}}function d(t,e){let s=0
  for(let i=0;i<e;i++)t.shift()&&(s+=1<<i)
  return s}function p(t){return d(t,1)>0}function w(t){let e=0
  let s=0
  while(1){s|=d(t,7)<<e
  if(d(t,1)===0)break
  e+=7}return s}function y(t,e,s){let i=[]
  for(let n=0;n<e&&t.length>0;n++)i.push(d(t,s))
  return i}function m(t,e,s){for(let i=0;i<s;i++){t.push(!!(e&1))
  e=Math.floor(e/2)}}function T(t,e){m(t,e?1:0,1)}function S(t,e,s){for(let i=0,n=e.length;i<n;i++)m(t,e[i],s)}function b(t,e){while(1){let s=e>>>7
  m(t,e&127,7)
  m(t,s>0?1:0,1)
  if(!(e=s))break}}function x(t){let e=[]
  while(t.length%25!==0)t.push(false)
  for(let s=0;s<t.length;)e.push((t[s++]?1:0)+(t[s++]?2:0)+(t[s++]?4:0)+(t[s++]?8:0)+(t[s++]?16:0))
  return e}function v(t){t=t.slice(0)
  for(let e=1,s=t.length;e<s;e++)t[e]=31&(t[e]^t[e-1]^e&31)
  return t}function M(t){let e=[t[0]]
  for(let s=1,i=t.length;s<i;s++)e[s]=31&(t[s]^t[s-1]^s&31)
  return e}function Q(t){let e=[]
  for(let s=0,i=t.length;s<i;s++)e.push(n.charCodeAt(t[s]))
  return a(e)}function k(t){let e=[]
  t=t.toUpperCase().trim()
  for(let s=0,i=t.length;s<i;s++){let i=t.charCodeAt(s)
  if(i==9||i==32)i=0
  else if(i==45)i=1
  else if(i==46)i=4
  else if(i>=65&&i<=90)i-=59
  else{if(i!=39&&i!=96){if(i>=48&&i<=57||i>=128)return null
  continue}i=5}e.push(i)}return e}function A(t){return f(t.join(N(0)))}function I(t){let e=[]
  for(let s=0,i=t.length;s<i;s+=5)e.push(t.substr(s,5))
  e.unshift(N(65))
  e.push(N(90))
  return e.join(N(45))}function Z(t){let e=t.toUpperCase()
  let s=[]
  for(let t=0;t<e.length;t++){let i=e.charCodeAt(t)
  i==79?i=48:i!=73&&i!=76||(i=49);(i>=48&&i<=57||i>=65&&i<=90)&&s.push(i)}let i=s.shift()
  let n=s.pop()
  return i==65&&n==90?a(s):null}function D(t,e){let s=h(e,r)
  let i=M(s)
  let n=[]
  g(n,i)
  let $=d(n,3)
  false
  let N=[]
  let a=y(n,5,8)
  let o=p(n)
  let f=1
  let m=0
  let T=0
  let S=null
  if($==2){T=w(n)
  S=y(n,T,o?5:8)
  f=w(n)
  m=w(n)}for(let t=0;t<f;t++){let t=p(n)
  let e=d(n,6)
  let s=w(n)
  let i=w(n)
  let r=w(n)
  let a=t?w(n):0
  let h=w(n)
  $==1&&(T=w(n))
  let c=w(n)
  let f=y(n,c,5)
  $==1&&(S=y(n,T,o?5:8))
  S||(S=[])
  f||(f=[])
  let g=s+a
  let m=i+g
  let b=f.length>0?u(f,l):""
  false
  N.push(b,e,g,m,r,a,h)}let b
  b=S?o?Q(S):c(S):""
  false
  N.unshift(b)
  let x=A(N)
  let k=true
  for(let t=0,e=a.length;t<e;t++)if(a[t]!==x[t]){k=false
  break}false
  let Z=v(i)
  let D=u(Z,r)
  let F=I(D)
  let G=F
  if(o){let t=b.split(/\s+/)
  for(let e=0,s=t.length;e<s;e++)t[e]=t[e].charAt(0).toUpperCase()+t[e].substring(1).toLowerCase()
  b=t.join(" ")}let C=N
  C.splice(0,1,b,m)
  C.push(G)
  if(k)for(let e=0,s=C.length;e<s;e++)t(C[e])
  false
  return k}function F(t){let e=t()
  let s=t()
  let i=[e]
  let n=[]
  while(1){let e=[]
  e[0]=t()
  if(e[0]===void 0)break
  i.push(e[0])
  i.push(e[1]=t())
  i.push(e[2]=t())
  i.push(e[3]=t())
  i.push(e[4]=t())
  i.push(e[5]=t())
  i.push(e[6]=t())
  n.push(e)}let $=k(e)
  let N=!!$
  if($){N=true
  e=Q($)
  i[0]=e}else{N=false
  $=o(e)}let a=A(i)
  let c
  let f=[]
  if(n.length==1&&s===0){m(f,1,3)
  S(f,a,8)
  T(f,N)
  c=1}else{m(f,2,3)
  S(f,a,8)
  T(f,N)
  b(f,$.length)
  S(f,$,N?5:8)
  b(f,n.length)
  b(f,s)
  c=2}false
  for(let t=0,e=n.length;t<e;t++){let e=n[t]
  let s=e[0]
  let i=e[1]
  let r=e[2]
  let a=e[3]
  let u=e[4]
  e[5]
  let o=e[6]
  let g=h(s,l)
  T(f,false)
  m(f,i,6)
  b(f,r)
  b(f,a-r)
  b(f,u)
  b(f,o)
  c==1&&b(f,$.length)
  b(f,g.length)
  S(f,g,5)
  c==1&&S(f,$,N?5:8)
  false}let g=x(f)
  let d=v(g)
  let p=u(d,r)
  let w=I(p)
  t(w)
  false
  false}class G{constructor(...e){t.i(this,...e)}static N$s9(t){if(e.isFunction(t)){let e=Z(t())
  if(!e)return false
  return D(t,e)}return false}static N$a9(t){F(t)}static N$L2(t){return A(t)}static N$f9(t){let e=Z(t)
  if(!e)return null
  let s=h(e,r)
  let i=0
  for(let t of s)i=1048575&((i<<5|i>>>15)^t)
  return i}}t.$.N$3st=G})();
  const G = t.$.N$3st;

  const encode = (payload) => {
    let i = 0, out = null;
    G.N$a9((v) => {
      if (v !== undefined && v !== null) { out = v; return; }
      return i < payload.length ? payload[i++] : undefined;
    });
    return out;
  };

  // Shared by the built-in class and the hooked site class: the first
  // no-arg call must return the code, later calls receive decoded values.
  const run = (fn, code) => {
    const vals = [];
    let ok = false;
    try {
      ok = fn((v) => {
        if (v === undefined) return code;
        vals.push(v);
        return v;
      }) === true;
    } catch { ok = false; }
    return {
      ok,
      values: ok ? vals.slice(0, -1) : [],
      canonical: ok ? vals[vals.length - 1] : null,
    };
  };

  const decode = (code) => run(G.N$s9.bind(G), code);

  // Locate the site's own decoder under globalThis[Symbol.for("__N$$__")].
  // The class key differs per build (N$3st on /exercises, N$jst on /verify)
  // but the statics are always N$s9/N$a9/N$L2/N$f9 — probe by behaviour
  // rather than trusting a name that a rebuild could change.
  const findSiteDecoder = (probe) => {
    const root = globalThis[Symbol.for("__N$$__")]?.$;
    if (!root) return null;
    const fns = [];
    for (const k of [...Object.keys(root), ...Object.getOwnPropertySymbols(root)]) {
      const V = root[k];
      if (typeof V !== "function") continue;
      if (typeof V.N$s9 === "function") { fns.push(V.N$s9.bind(V)); continue; }
      let names = [];
      try { names = Object.getOwnPropertyNames(V).filter((n) => typeof V[n] === "function"); } catch {}
      if (names.length === 4) for (const n of names) fns.push(V[n].bind(V));
    }
    for (const fn of fns) {
      let calls = 0, ret;
      // Hand out a valid code once, then undefined: decode answers `true`,
      // every other candidate stays bounded (encode stops after the first
      // undefined, checksum/hash return a non-boolean, anything else throws
      // and is caught).
      try { ret = fn(() => (++calls === 1 ? probe : undefined)); } catch { continue; }
      if (ret === true && calls > 1) return fn;
    }
    return null;
  };

  return { encode, decode, run, findSiteDecoder };
})();

/* ── Exercise metadata ──────────────────────────────────────────────── */
const SETTINGS_ALPHABET = "ybndrfg8ejkmcpqxot1uwisza345h769";
const TYPES = [
  [1, "note"], [2, "keysig"], [3, "interval"], [4, "generic-interval"], [5, "chord"],
  [6, "keyboard"], [7, "keyboard-reverse"], [8, "keyboard-interval"], [9, "keyboard-chord"],
  [10, "fretboard"], [11, "ear-interval"], [12, "ear-scale"], [13, "ear-chord"],
  [14, "fretboard-interval"], [15, "ear-note"], [16, "fretboard-chord"], [17, "note-construction"],
  [18, "interval-construction"], [19, "chord-construction"], [20, "ear-keyboard"],
  [21, "keysig-construction"], [22, "scale-construction"], [23, "scale"], [24, "keyboard-scale"],
  [25, "fretboard-scale"],
];
const PROBE = ["MT Probe", 0, "3i", 3, 1, 1, 0, 0, 1];

// The settings alphabet has no 0/2/l/v; the site rewrites those before
// reading, so a URL typed with the wrong glyph still parses.
const normalizeSettings = (s) =>
  String(s ?? "").trim().toLowerCase()
    .replace(/l/g, "1").replace(/0/g, "o").replace(/2/g, "z").replace(/v/g, "u");

const settingsValid = (s) => s.length > 0 && [...s].every((c) => SETTINGS_ALPHABET.includes(c));

function grabExercise() {
  try {
    const info = globalThis.TenutoBridge?.getRegistryInfo?.(location.href);
    if (info?.options) return { prefix: info.prefix, settings: info.options };
  } catch { /* fall through to the URL */ }
  const seg = location.pathname.split("/").filter(Boolean);
  if (seg[0] === "exercises" && seg.length >= 3) {
    let last = seg[seg.length - 1];
    try { last = decodeURIComponent(last); } catch {}
    return { prefix: seg[1], settings: last };
  }
  return liveInfo();
}

// The app never rewrites the URL, so a bare /exercises/<type> carries no
// settings segment. Its own debug report does: one field holds
// "$D$D8$<prefix>/<settings>". Key names are minifier literals that can
// drift between builds, so match the marker text in the whole report.
function liveInfo() {
  try {
    const raw = JSON.stringify(globalThis.TenutoBridge?.getDebugReportObject?.() ?? "");
    const m = /\$D\$D8\$([^/"\s\\]+)\/([0-9a-z]*)/.exec(raw);
    if (m) return { prefix: m[1], settings: m[2] };
  } catch { /* no bridge, no live info */ }
  return null;
}

const typeOfPrefix = (prefix) => TYPES.find((t) => t[1] === prefix)?.[0] ?? 0;
const emptyRecord = () => ({ settings: "", type: 3, correct: 0, total: 0, skipped: 0, time: 0 });

// Pull the settings string + type out of the current URL. Only ever writes
// when the URL yields something new, so a hand-edited field survives.
function autoGrab() {
  const info = grabExercise();
  if (!info) return false;
  const settings = normalizeSettings(info.settings);
  if (!settings || settings === lastGrab) return false;
  lastGrab = settings;
  state.records[0].settings = settings;
  const t = typeOfPrefix(info.prefix);
  if (t) state.records[0].type = t;
  save();
  return true;
}

/* ── State ──────────────────────────────────────────────────────────── */
// v2 bumped the defaults (spoof on, advanced view), so the old key is only
// read for migration — anything written under it predates those defaults.
const LS_KEY = "mtn-code-studio-v2";
const LS_KEY_V1 = "mtn-code-studio-v1";
const state = { name: "", version: 0, records: [emptyRecord()], spoof: true, view: "advanced" };
let siteDecoder = null;
let lastGrab = null;

// Filled in by installReportHook once the open sheet is known; refreshReport
// re-renders it so the numbers track the form. Module scope because save()
// lives out here too.
let refreshReport = null;

function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
  scheduleRefresh();
}

// Debounced so dragging a field doesn't hammer the site's renderer.
let refreshTimer = 0;
function scheduleRefresh() {
  if (!state.spoof || !refreshReport) return;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => { try { refreshReport(); } catch {} }, 100);
}

function load() {
  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; }
  };
  const s = read(LS_KEY) || read(LS_KEY_V1);
  if (s && typeof s.name === "string" && Array.isArray(s.records) && s.records.length) {
    Object.assign(state, {
      name: s.name,
      version: +s.version || 0,
      records: s.records,
      spoof: s.spoof === undefined ? true : !!s.spoof,
      view: s.view === "simple" ? "simple" : "advanced",
    });
    return true;
  }
  return false;
}

const buildPayload = () => {
  const p = [state.name, +state.version || 0];
  for (const r of state.records)
    p.push(r.settings, r.type | 0, r.correct | 0, r.total | 0, r.skipped | 0, 0, r.time | 0);
  return p;
};

// values = [name, version, ...7 fields per record..., canonical code]
function applyDecoded({ values }) {
  const [name, version, ...rest] = values;
  const records = [];
  for (let i = 0; i + 6 < rest.length; i += 7) {
    const [settings, type, correct, total, skipped, , time] = rest.slice(i, i + 7);
    records.push({ settings, type, correct, total, skipped, time });
  }
  state.name = name;
  state.version = +version || 0;
  state.records = records.length ? records : [emptyRecord()];
}

const fmtTime = (s) => {
  s = Math.max(0, s | 0);
  const pad = (n) => String(n).padStart(2, "0");
  const h = (s / 3600) | 0, m = ((s % 3600) / 60) | 0, q = s % 60;
  return h ? `${h}:${pad(m)}:${pad(q)}` : `${m}:${pad(q)}`;
};

/* ── UI ─────────────────────────────────────────────────────────────── */
const css = `
.mtc{position:fixed;right:16px;bottom:16px;z-index:2147483646;font:13px/1.45 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#e7e9ee}
.mtc *{box-sizing:border-box}
.mtc-btn{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;border:1px solid #3a4152;border-radius:999px;
  background:linear-gradient(#20242e,#171a22);color:#e7e9ee;cursor:pointer;box-shadow:0 6px 20px #0008;font:inherit;font-weight:600}
.mtc-btn:hover{border-color:#5b6478}
.mtc-btn:focus-visible,.mtc :focus-visible{outline:2px solid #6ea8ff;outline-offset:2px}
.mtc-panel{position:fixed;right:16px;bottom:16px;width:min(430px,calc(100vw - 32px));max-height:calc(100vh - 32px);
  overflow:auto;background:#12151c;border:1px solid #2c323f;border-radius:14px;box-shadow:0 18px 50px #000a;
  padding:14px 14px 16px;scrollbar-width:thin}
.mtc-panel[hidden],.mtc-btn[hidden]{display:none}
.mtc-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px}
.mtc-h b{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#9fb0cc}
.mtc-x{border:0;background:none;color:#8b93a5;cursor:pointer;font-size:15px;line-height:1;padding:3px 6px;border-radius:6px}
.mtc-x:hover{color:#fff;background:#242a36}
.mtc-f{display:grid;gap:7px;margin-bottom:10px}
.mtc-f2{display:grid;grid-template-columns:1fr 108px;gap:7px}
.mtc-f2 .mtc-badge{height:31px;display:flex;align-items:center;justify-content:center}
.mtc label{display:block;color:#93a0b8;font-size:11.5px;margin-bottom:3px}
.mtc input,.mtc select,.mtc textarea{width:100%;min-width:0;padding:6px 8px;border:1px solid #333a49;border-radius:7px;
  background:#0c0f15;color:#eef1f6;font:inherit;font-size:13px}
.mtc input:hover,.mtc select:hover,.mtc textarea:hover{border-color:#465064}
.mtc-rec{border:1px solid #262c38;border-radius:9px;padding:9px;margin-bottom:8px;background:#0e1117}
.mtc-rec-h{display:flex;align-items:center;justify-content:space-between;color:#7f8ca4;font-size:11px;
  text-transform:uppercase;letter-spacing:.05em;margin-bottom:7px}
.mtc-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.mtc-s{grid-column:1/-1}
.mtc-row{display:grid;grid-template-columns:1fr auto;gap:6px;align-items:center}
.mtc-t{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:4px}
.mtc-b{display:inline-flex;align-items:center;padding:7px 12px;border:1px solid #3a4152;border-radius:8px;background:#1b212c;
  color:#e7e9ee;cursor:pointer;font:inherit;font-size:13px;font-weight:600;text-decoration:none}
.mtc-b:hover{background:#242c3a}
.mtc-b.pri{background:#2b5cd9;border-color:#3f6ff0;color:#fff}
.mtc-b.pri:hover{background:#3668e8}
.mtc label.mtc-chk{display:flex;align-items:center;gap:8px;margin-top:10px;color:#93a0b8;font-size:12px;cursor:pointer}
.mtc label.mtc-chk input{width:auto;min-width:0;accent-color:#3f6ff0}
.mtc label.mtc-chk .mtc-badge{margin-left:auto}
.mtc-out{margin-top:10px;padding:9px;border:1px solid #262c38;border-radius:9px;background:#0a0d12}
.mtc-code{display:block;font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:#a6e3a1;word-break:break-all;
  user-select:all;max-height:9.6em;overflow:auto}
.mtc-meta{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin-top:8px;font-size:12px;color:#8b93a5}
.mtc-out .mtc-meta:first-child{margin-top:0}
.mtc-ok{color:#7ee08a}.mtc-err{color:#ff8b8b}.mtc-warn{color:#ffd479}
.mtc-note{font-size:11.5px;color:#7d879b;margin:9px 0 0}
.mtc-dz{margin-top:12px;padding-top:11px;border-top:1px solid #232936}
.mtc textarea{min-height:56px;font-size:12px;line-height:1.5;resize:vertical}
.mtc details{margin-top:9px}
.mtc summary{cursor:pointer;color:#8b93a5;font-size:12px}
.mtc pre{margin:6px 0 0;padding:8px;background:#0a0d12;border:1px solid #262c38;border-radius:7px;overflow:auto;
  font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:#9aa4b8;white-space:pre-wrap;word-break:break-word}
.mtc-badge{display:inline-block;padding:1px 7px;border-radius:999px;border:1px solid #333a49;background:#171b24;font-size:11px}
.mtc [hidden]{display:none!important}
.mtc-hb{display:flex;align-items:center;gap:8px;margin:0 0 10px}
.mtc-hb .mtc-h{flex:1;margin:0}
.mtc-seg{display:inline-flex;border:1px solid #333a49;border-radius:8px;overflow:hidden}
.mtc-seg button{border:0;background:#171b24;color:#8b93a5;cursor:pointer;font:inherit;font-size:11.5px;padding:5px 10px}
.mtc-seg button+button{border-left:1px solid #333a49}
.mtc-seg button[aria-pressed=true]{background:#2b5cd9;color:#fff}
.mtc-time{display:grid;grid-template-columns:1fr 1fr auto;gap:5px;align-items:center}
.mtc-time input{min-width:0}
.mtc-time .mtc-badge{font-variant-numeric:tabular-nums}
`;

const el = (tag, attrs = {}, children = []) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (k === "text") n.textContent = v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of [].concat(children)) if (c) n.append(c);
  return n;
};

function mount() {
  document.head.append(el("style", { text: css }));

  const root = el("div", { class: "mtc" });
  const openBtn = el("button", { class: "mtc-btn", type: "button", "aria-expanded": "false", text: "🎼 Code Studio" });
  const panel = el("div", { class: "mtc-panel", role: "dialog", "aria-label": "Code Studio", hidden: true });

  const head = el("div", { class: "mtc-h" }, [
    el("b", { text: "Encode session" }),
    el("button", { class: "mtc-x", type: "button", "aria-label": "Close", text: "✕" }),
  ]);
  const segBtns = {
    simple: el("button", { type: "button", "aria-pressed": "false", text: "Simple" }),
    advanced: el("button", { type: "button", "aria-pressed": "true", text: "Advanced" }),
  };
  const seg = el("div", { class: "mtc-seg", role: "group", "aria-label": "View" }, [segBtns.simple, segBtns.advanced]);
  panel.append(el("div", { class: "mtc-hb" }, [head, seg]));

  const fName = el("input", { id: "mtc-name", type: "text", autocomplete: "off", spellcheck: "false" });
  const fVer = el("input", { id: "mtc-ver", type: "number", min: "0", step: "1", inputmode: "numeric" });
  const verRow = el("div", { class: "mtc-f2 adv" }, [
    el("div", {}, [el("label", { for: "mtc-ver", text: "Version" }), fVer]),
    el("div", {}, [el("label", { text: "records" }), el("div", { class: "mtc-badge", id: "mtc-count", text: "1" })]),
  ]);
  panel.append(el("div", { class: "mtc-f" }, [
    el("div", {}, [el("label", { for: "mtc-name", text: "Name" }), fName]),
    verRow,
  ]));

  const recWrap = el("div");
  const addBtn = el("button", { class: "mtc-b adv", type: "button", text: "+ add record" });
  panel.append(recWrap, addBtn);

  const out = el("div", { class: "mtc-out", id: "mtc-encout", hidden: true });
  const status = el("div", { class: "mtc-meta", role: "status", "aria-live": "polite" });
  const encBtn = el("button", { class: "mtc-b pri", type: "button", text: "Encode" });
  const grabBtn = el("button", { class: "mtc-b adv", type: "button", text: "Grab from page" });
  panel.append(el("div", { class: "mtc-t" }, [encBtn, grabBtn]), out, status);
  const slotNote = el("p", { class: "mtc-note adv",
    text: "Slot 6 of each record is a checksum constant — it is never transmitted and must stay 0; any other value makes the site reject the code." });
  panel.append(slotNote);

  const spoofBox = el("input", { type: "checkbox", id: "mtc-spoof" });
  const hookTag = el("span", { class: "mtc-badge", id: "mtc-hook", text: "report hook: probing…" });
  panel.append(el("label", { class: "mtc-chk", for: "mtc-spoof", title:
    "Makes the site's own Show Progress Report render this form's name, score, time and code." },
    [spoofBox, "Spoof progress report", hookTag]));
  spoofBox.addEventListener("change", () => { state.spoof = spoofBox.checked; save(); });

  const dz = el("div", { class: "mtc-dz adv" });
  dz.append(el("div", { class: "mtc-h" }, [el("b", { text: "Decode code" })]));
  const ta = el("textarea", { spellcheck: "false", "aria-label": "Code to decode",
    placeholder: "A-G16Q6-76PKX-…-Z   (paste any musictheory.net code)" });
  const decBtn = el("button", { class: "mtc-b pri", type: "button", text: "Decode" });
  const decOut = el("div", { class: "mtc-out", id: "mtc-decout", hidden: true });
  dz.append(ta, el("div", { class: "mtc-t" }, [decBtn]), decOut);
  panel.append(dz);

  const det = el("details", { class: "adv" });
  const pre = el("pre", { text: "" });
  det.append(el("summary", { text: "payload array" }), pre);
  out.append(det);

  root.append(openBtn, panel);
  document.documentElement.append(root);

  /* --- records --- */
  function field(label, key, value, owner, opts = {}) {
    const id = `mtc-${key}-${Math.random().toString(36).slice(2, 8)}`;
    const input = el("input",
      { id, type: "number", min: "0", step: "1", inputmode: "numeric", value, "aria-label": label });
    input.addEventListener("input", () => {
      owner[key] = Math.max(0, +input.value || 0);
      if (opts.onInput) opts.onInput(input);
      save();
    });
    return { input, wrap: el("div", {}, [el("label", { for: id, text: label }), input]) };
  }

  function renderRecords() {
    recWrap.textContent = "";
    document.getElementById("mtc-count").textContent = String(state.records.length);

    state.records.forEach((r, i) => {
      const setId = `mtc-set-${i}`, typeId = `mtc-type-${i}`;
      const settings = el("input", { id: setId, type: "text", value: r.settings, spellcheck: "false",
        autocomplete: "off", "aria-label": `Record ${i + 1} settings string` });
      settings.addEventListener("input", () => { r.settings = normalizeSettings(settings.value); save(); });

      const type = el("select", { id: typeId, "aria-label": `Record ${i + 1} exercise type` });
      for (const [num, name] of TYPES) type.append(el("option", { value: num, text: `${num} · ${name}` }));
      type.value = String(r.type);
      type.addEventListener("change", () => { r.type = +type.value; save(); });

      // r.time stays in seconds — that is what the payload wants; only the
      // editor splits it into minutes and seconds, with a live preview.
      const total = Math.max(0, r.time | 0);
      const tMin = el("input", { type: "number", min: "0", step: "1", inputmode: "numeric",
        value: (total / 60) | 0, "aria-label": `Record ${i + 1} time (minutes)` });
      const tSec = el("input", { type: "number", min: "0", step: "1", inputmode: "numeric",
        value: total % 60, "aria-label": `Record ${i + 1} time (seconds)` });
      const tHint = el("span", { class: "mtc-badge", "aria-label": "time preview", text: fmtTime(total) });
      const syncTime = () => {
        r.time = Math.max(0, +tMin.value || 0) * 60 + Math.max(0, +tSec.value || 0);
        tHint.textContent = fmtTime(r.time);
        save();
      };
      tMin.addEventListener("input", syncTime);
      tSec.addEventListener("input", syncTime);

      const rm = el("button", { class: "mtc-x adv", type: "button", text: "✕",
        "aria-label": `Remove record ${i + 1}` });
      rm.addEventListener("click", () => {
        if (state.records.length < 2) return;
        state.records.splice(i, 1);
        renderRecords();
        save();
      });

      recWrap.append(el("div", { class: "mtc-rec" }, [
        el("div", { class: "mtc-rec-h" }, [el("span", { text: `record ${i + 1}` }), rm]),
        el("div", { class: "mtc-grid" }, [
          el("div", { class: "mtc-s adv" }, [el("label", { for: setId, text: "settings string" }), settings]),
          el("div", { class: "adv" }, [el("label", { for: typeId, text: "type" }), type]),
          el("div", { class: "mtc-s" }, [
            el("label", { text: "time" }),
            el("div", { class: "mtc-time" }, [
              tMin, tSec, tHint,
            ]),
          ]),
          field(`Record ${i + 1} correct`, "correct", r.correct, r).wrap,
          field(`Record ${i + 1} total`, "total", r.total, r).wrap,
          el("div", { class: "adv" }, [field(`Record ${i + 1} skipped`, "skipped", r.skipped, r).wrap]),
        ]),
      ]));
    });
    applyView();
  }

  // Simple keeps only what the code needs to look plausible at a glance:
  // name, time, correct, total, and the spoof toggle. Settings and type are
  // always auto-detected, so they stay in advanced along with the rest.
  function applyView() {
    const simple = state.view === "simple" && !location.pathname.startsWith("/verify");
    panel.dataset.view = simple ? "simple" : "advanced";
    for (const n of panel.querySelectorAll(".adv")) n.hidden = simple;
    segBtns.simple.setAttribute("aria-pressed", String(simple));
    segBtns.advanced.setAttribute("aria-pressed", String(!simple));
  }
  const setView = (v) => { state.view = v; applyView(); save(); };
  segBtns.simple.addEventListener("click", () => setView("simple"));
  segBtns.advanced.addEventListener("click", () => setView("advanced"));

  const setStatus = (node, cls, text) => {
    node.textContent = "";
    node.append(el("span", { class: cls, text }));
  };

  function validate() {
    if (!state.name.trim()) return "name is empty";
    for (const [i, r] of state.records.entries()) {
      if (!settingsValid(r.settings)) return `record ${i + 1}: "${r.settings}" is not a valid settings string`;
      if (!TYPES.some((t) => t[0] === r.type)) return `record ${i + 1}: unknown type ${r.type}`;
      if (r.correct > r.total) return `record ${i + 1}: correct exceeds total`;
    }
    return null;
  }

  const syncShared = () => { state.name = fName.value; state.version = +fVer.value || 0; save(); };

  // Single validation+encode path shared by the Encode button and the
  // progress-report hook, so the code in the report always equals the
  // code on screen.
  function encodeCurrent() {
    syncShared();
    const bad = validate();
    if (bad) return { bad };
    const payload = buildPayload();
    return { payload, code: CODEC.encode(payload) };
  }

  function doEncode() {
    const { bad, payload, code } = encodeCurrent();
    out.hidden = false;
    out.querySelectorAll(":scope > .mtc-code, :scope > .mtc-meta").forEach((n) => n.remove());
    if (bad) { setStatus(status, "mtc-err", bad); return; }

    const check = CODEC.decode(code);
    pre.textContent = JSON.stringify(payload);

    out.insertBefore(el("code", { class: "mtc-code", text: code }), det);
    const meta = el("div", { class: "mtc-meta" });
    const copyBtn = el("button", { class: "mtc-b", type: "button", text: "Copy" });
    copyBtn.addEventListener("click", () => copy(code, copyBtn));
    meta.append(copyBtn,
      el("a", { class: "mtc-b", href: "https://www.musictheory.net/verify#" + code.replace(/-/g, ""),
        target: "_blank", rel: "noreferrer", text: "open /verify ↗" }),
      el("span", { class: check.ok ? "mtc-ok" : "mtc-err", text: check.ok ? "self-check ✓" : "self-check ✗" }));
    out.insertBefore(meta, det);

    const site = siteDecoder && CODEC.run(siteDecoder, code);
    setStatus(status, !site ? "mtc-badge" : site.ok === check.ok ? "mtc-ok" : "mtc-err",
      !site ? "built-in codec only — site hook not found"
            : site.ok === check.ok ? `site codec agrees (${site.ok ? "valid" : "invalid"})`
                                   : "site codec DISAGREES — investigate before sharing");
  }

  /* ── Progress-report spoof ──────────────────────────────────────────
     Every progress report — the sheet, its Print output and the
     Copy Link / Copy Code buttons — is built from one method: the one
     whose source literally contains "Exercise Information". Wrapping it
     pushes our values through the site's own renderer instead of
     patching its DOM, so name, score, time, code and link can never
     disagree. That source string is a literal, so it survives the
     identifier renames that minification does between builds.        */
  function spoofReport(rep) {
    // Reports the outcome on the panel so a silent failure is visible.
    const say = (t) => { hookTag.textContent = "report hook ✓ · " + t; };
    if (!rep) return rep;
    if (!state.spoof) { say("toggle off"); return rep; }
    if (!location.pathname.startsWith("/exercises/")) { say("wrong page"); return rep; }
    const { bad, code } = encodeCurrent();
    if (bad || !code) { say("no code"); return rep; }
    const r = state.records[0];
    const pct = r.total > 0 ? Math.round((100 * r.correct) / r.total) : 0;
    const score = `${r.correct}/${r.total}, ${pct}%`;
    const time = fmtTime(r.time);
    const out = { ...rep, correct: r.correct, total: r.total, percent: `${pct}%`, score, time, elapsed: r.time | 0, code };
    out.url = "https://www.musictheory.net/verify#" + code.replace(/-/g, "");
    if (state.name.trim()) {
      out.name = state.name.trim();       // report header only — the "Name" *row* is the exercise name
      const info = (out.sections || []).find((s) => s.title === "Exercise Information");
      for (const row of (info ? info.rows : [])) {
        if (row.name === "Score" || row.name === "Total Score") row.value = row.string = score;
        else if (row.name === "Time" || row.name === "Total Time") row.value = row.string = time;
      }
    }
    say("spoofed");
    return out;
  }

  function installReportHook() {
    const ns = globalThis[Symbol.for("__N$$__")]?.$;
    if (!ns) return false;
    let hooked = null;
    const wrap = (obj) => {
      if (!obj || (typeof obj !== "object" && typeof obj !== "function")) return false;
      for (const k of Object.getOwnPropertyNames(obj)) {
        // `String(classCtor)` spans the whole class body, so a class's
        // own `constructor` matches the marker too — skip it.
        if (k === "constructor") continue;
        const d = Object.getOwnPropertyDescriptor(obj, k);
        if (typeof d?.value !== "function" || d.value.length !== 2) continue;
        if (!/Exercise Information/.test(String(d.value))) continue;
        const orig = d.value;
        try {
          Object.defineProperty(obj, k, {
            configurable: true, writable: true,
            value: function (session, includeSettings) {
              return spoofReport(orig.call(this, session, includeSettings));
            },
          });
        } catch { return false; }
        hooked = k;
        return true;
      }
      return false;
    };
    for (const v of Object.values(ns)) {
      if (typeof v === "function") { if (wrap(v.prototype)) return hooked; continue; }
      if (wrap(v)) return hooked;
      const p = Object.getPrototypeOf(v);
      if (p && p !== Object.prototype && wrap(p)) return hooked;
    }
    return false;
  }

  /* Live report refresh -------------------------------------------------
     The sheet's `update()` is one of several zero-arg methods on its
     prototype, so it cannot be named directly. Instead we wrap the app's
     request method — the one that receives the sheet as its first argument —
     then find `update()` by looking for the zero-arg method that calls back
     into that same key. Both names come from the site, so they survive
     minifier renames together. */
  let sheetRef = null, requestKey = null, updateFn = null;

  function installSheetHook() {
    if (requestKey) return true;
    const ns = globalThis[Symbol.for("__N$$__")]?.$;
    if (!ns) return false;
    const tryObj = (obj) => {
      if (!obj || (typeof obj !== "object" && typeof obj !== "function")) return false;
      for (const k of Object.getOwnPropertyNames(obj)) {
        if (k === "constructor") continue;
        const d = Object.getOwnPropertyDescriptor(obj, k);
        if (typeof d?.value !== "function" || d.value.length !== 2) continue;
        if (!/\.identifier\)/.test(String(d.value))) continue;
        const orig = d.value;
        try {
          Object.defineProperty(obj, k, {
            configurable: true, writable: true,
            value: function (sheet, format) { sheetRef = sheet; return orig.call(this, sheet, format); },
          });
        } catch { return false; }
        requestKey = k;
        return true;
      }
      return false;
    };
    for (const v of Object.values(ns)) {
      if (typeof v === "function") { if (tryObj(v.prototype)) return true; continue; }
      if (tryObj(v)) return true;
      const p = Object.getPrototypeOf(v);
      if (p && p !== Object.prototype && tryObj(p)) return true;
    }
    return false;
  }

  function reportUpdate() {
    if (updateFn) return updateFn;
    const proto = sheetRef && Object.getPrototypeOf(sheetRef);
    if (!proto || !requestKey) return null;
    for (const k of Object.getOwnPropertyNames(proto)) {
      if (k === "constructor") continue;
      const d = Object.getOwnPropertyDescriptor(proto, k);
      if (typeof d?.value !== "function" || d.value.length !== 0) continue;
      if (String(d.value).includes(requestKey + "(")) { updateFn = d.value; break; }
    }
    return updateFn;
  }

  // Called (debounced) from save() so an open report tracks the form.
  refreshReport = () => {
    const fn = reportUpdate();
    if (fn && sheetRef) fn.call(sheetRef);
  };

  function doDecode() {
    const raw = ta.value.trim();
    if (!raw) { setStatus(status, "mtc-err", "paste a code first"); return; }
    const built = CODEC.decode(raw);
    const site = siteDecoder && CODEC.run(siteDecoder, raw);
    const used = site && site.ok ? site : built;
    decOut.hidden = false;
    decOut.textContent = "";

    if (!used.ok) {
      decOut.append(el("div", { class: "mtc-meta" },
        [el("span", { class: "mtc-err", text: "invalid code — checksum failed or malformed" })]));
      return;
    }

    applyDecoded(used);
    fName.value = state.name;
    fVer.value = String(state.version);
    renderRecords();
    save();

    const rows = state.records.map((r, i) => {
      const t = TYPES.find((x) => x[0] === r.type);
      return `#${i + 1}  ${t ? t[1] : r.type}  ${r.correct}/${r.total}  skipped ${r.skipped}  ` +
             `${fmtTime(r.time)}  ${r.settings}`;
    });
    decOut.append(
      el("div", { class: "mtc-meta" }, [
        el("span", { class: "mtc-badge", text: site && site.ok ? "via site hook" : "via built-in codec" }),
        el("span", { class: "mtc-ok", text: "checksum ✓" }),
        site && built && site.ok !== built.ok
          ? el("span", { class: "mtc-err", text: "engines disagree" }) : null,
      ]),
      el("pre", { text: `${used.values[0]}  (v${used.values[1]})\n${rows.join("\n")}` }),
      el("div", { class: "mtc-meta" }, [el("span", { text: "loaded into the form — tweak and re-encode" })]),
    );
    setStatus(status, "mtc-ok", "decoded; form updated");
  }

  function copy(text, btn) {
    const done = () => {
      const o = btn.textContent;
      btn.textContent = "copied";
      setTimeout(() => (btn.textContent = o), 1200);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, done);
    else {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.append(t);
      t.select();
      try { document.execCommand("copy"); } catch {}
      t.remove();
      done();
    }
  }

  /* --- wiring --- */
  fName.addEventListener("input", syncShared);
  fVer.addEventListener("input", syncShared);
  addBtn.addEventListener("click", () => { state.records.push(emptyRecord()); renderRecords(); save(); });
  encBtn.addEventListener("click", doEncode);
  decBtn.addEventListener("click", doDecode);
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) doDecode(); });

  grabBtn.addEventListener("click", () => {
    lastGrab = null;
    if (!autoGrab()) { setStatus(status, "mtc-warn", "no exercise settings in this URL"); return; }
    renderRecords();
    const r = state.records[0];
    setStatus(status, "mtc-ok", `grabbed ${r.settings} · type ${r.type}`);
  });

  const setOpen = (open) => {
    panel.hidden = !open;
    openBtn.hidden = open;
    openBtn.setAttribute("aria-expanded", String(open));
    // The app often rewrites the URL to include the settings string after it
    // boots, so re-read on open rather than only at load.
    if (open) { if (autoGrab()) renderRecords(); fName.focus(); }
  };
  openBtn.addEventListener("click", () => setOpen(true));
  head.querySelector(".mtc-x").addEventListener("click", () => setOpen(false));
  // The exercise binds keydown on `document`, so digits typed into our fields
  // are answered as if by the player. Intercept on `window` in the capture
  // phase — that runs before the document listener, which then never fires.
  const swallow = (e) => {
    if (panel.hidden || !root.contains(e.target)) return;
    if (e.key === "Escape") setOpen(false);
    e.stopImmediatePropagation();
  };
  for (const type of ["keydown", "keypress", "keyup"]) window.addEventListener(type, swallow, true);

  /* --- boot --- */
  load();
  const grabbed = autoGrab();
  fName.value = state.name;
  fVer.value = String(state.version);
  spoofBox.checked = !!state.spoof;
  renderRecords();
  save();

  // The report builder only exists once tenuto.js has run, and the site
  // renames it between builds — poll until the source-string probe finds it.
  let hookTries = 0;
  const tryHook = () => {
    const key = installReportHook();
    installSheetHook();
    if (key) { hookTag.textContent = "report hook ✓"; hookTag.title = "wrapped " + key; return; }
    hookTag.textContent = "report hook: probing…";
    if (++hookTries < 40) setTimeout(tryHook, 250);
    else hookTag.textContent = "report hook ✗";
  };
  setTimeout(tryHook, 250);

  // The site's bridge and namespace are defined by scripts that load after
  // document-start, so on a bare /exercises/<type> URL the live settings may
  // not be readable yet. Keep asking for a few seconds.
  if (!grabbed) {
    let tries = 0;
    const retryGrab = () => {
      if (autoGrab()) return renderRecords();
      if (++tries < 40) setTimeout(retryGrab, 250);
    };
    setTimeout(retryGrab, 250);
  }

  setStatus(status, "mtc-badge", "probing site codec…");
  setTimeout(() => {
    let probe = null;
    try { probe = CODEC.encode(PROBE); } catch {}
    siteDecoder = probe ? CODEC.findSiteDecoder(probe) : null;
    setStatus(status, siteDecoder ? "mtc-ok" : "mtc-warn",
      siteDecoder ? "site hook ✓ — its decoder is reachable" : "site hook ✗ — built-in codec only");
  }, 0);

  // /verify carries the code in the fragment — decode it straight away.
  if (/\/verify\b/.test(location.pathname) && location.hash.length > 1) {
    try { ta.value = decodeURIComponent(location.hash.slice(1)); } catch { ta.value = location.hash.slice(1); }
    if (ta.value.trim()) doDecode();
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
else mount();
})();
