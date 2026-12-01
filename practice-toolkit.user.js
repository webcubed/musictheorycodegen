// ==UserScript==
// @name         Music Practice Toolkit
// @namespace    urn:webcubed:music-practice-toolkit
// @version      2.0.0
// @description  Encode and spoof musictheory.net codes, and set the emailed score in The Rhythm Trainer.
// @author       webcubed
// @license      MIT
// @homepageURL  https://github.com/webcubed/musictheorycodegen
// @supportURL   https://github.com/webcubed/musictheorycodegen/issues
// @match        https://www.musictheory.net/exercises/*
// @match        https://www.musictheory.net/verify*
// @match        *://www.therhythmtrainer.com/*
// @match        *://therhythmtrainer.com/*
// @exclude      *://www.therhythmtrainer.com/RhythmEmailer.php*
// @exclude      *://therhythmtrainer.com/RhythmEmailer.php*
// @grant        none
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
"use strict";
if (!/(^|\.)musictheory\.net$/.test(location.hostname)) return;

// Codec
// The block between the markers is the site's own encoder/decoder, copied
// from the tenuto.js served with its exercise pages. It stays minified so
// the build can keep it byte-for-byte identical to the site's copy.
// The wrappers below expose it as plain functions.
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

// End codec

// Exercise metadata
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

// Randomize bounds: [lowest, highest, fallback]. Time bounds are minutes.
const BOUNDS = {
  totalMin: [1, 999, 5], totalMax: [1, 999, 40],
  scoreMin: [0, 100, 70], scoreMax: [0, 100, 100],
  timeMin: [0, 600, 1], timeMax: [0, 600, 10],
  skipMax: [0, 999, 3],
};
const BOUND_LABELS = {
  totalMin: "Total minimum", totalMax: "Total maximum",
  scoreMin: "Score minimum, percent", scoreMax: "Score maximum, percent",
  timeMin: "Time minimum, minutes", timeMax: "Time maximum, minutes",
  skipMax: "Skipped maximum",
};
const defaultBounds = () =>
  Object.fromEntries(Object.entries(BOUNDS).map(([key, spec]) => [key, spec[2]]));

const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

const clampInt = (v, lo, hi, fallback) => {
  const n = Math.round(+v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : fallback;
};

function sanitizeBounds(raw) {
  const out = defaultBounds();
  if (!raw || typeof raw !== "object") return out;
  for (const [key, [lo, hi, fallback]] of Object.entries(BOUNDS)) {
    out[key] = clampInt(raw[key], lo, hi, fallback);
  }
  for (const p of ["total", "score", "time"]) {
    const lo = p + "Min", hi = p + "Max";
    if (out[lo] > out[hi]) [out[lo], out[hi]] = [out[hi], out[lo]];
  }
  return out;
}

// Integer score range a given total can produce between two percentages.
const scoreRange = (total, loPct, hiPct) => [
  Math.ceil((total * loPct) / 100),
  Math.floor((total * hiPct) / 100),
];

// Totals in the range that can express the score percentage as a whole
// number. Empty means the requested bounds cannot be met by any total.
function feasibleTotals(bounds) {
  const possible = [];
  for (let t = bounds.totalMin; t <= bounds.totalMax; t++) {
    const [lo, hi] = scoreRange(t, bounds.scoreMin, bounds.scoreMax);
    if (lo <= hi) possible.push(t);
  }
  return possible;
}

const boundsMessage = (b) =>
  `No total in ${b.totalMin}–${b.totalMax} can land in ${b.scoreMin}–${b.scoreMax}%. Widen the bounds.`;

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

// State
// v2 bumped the defaults (spoof on, Advanced at the time), so the old key is
// only read for migration. Simple is the default now; viewTouched records
// whether a stored Advanced choice was actually picked.
const LS_KEY = "mtn-code-studio-v2";
const LS_KEY_V1 = "mtn-code-studio-v1";
const state = { name: "", version: 0, records: [emptyRecord()], spoof: true,
  view: "simple", viewTouched: false, rand: defaultBounds() };
let siteDecoder = null;
let lastGrab = null;

// Filled in by installReportHook once the open sheet is known; refreshReport
// re-renders it so the numbers track the form. Module scope because save()
// lives out here too.
let refreshReport = null;
// Repaint validation and live-update the code on every edit; set in mount().
let afterSave = null;

function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
  scheduleRefresh();
  if (afterSave) afterSave();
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
      // Simple is the default. Only a view the user actually picked is
      // restored; state written before this flag existed starts Simple.
      view: s.viewTouched && s.view === "advanced" ? "advanced" : "simple",
      viewTouched: !!s.viewTouched,
      rand: sanitizeBounds(s.rand),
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

// Everything the form needs to be valid, as field-level entries so the same
// list can paint the inputs and block encoding. Called on every edit.
function formErrors() {
  const list = [];
  if (!state.name.trim()) list.push({ rec: -1, fields: [], message: "Name is required." });
  state.records.forEach((r, i) => {
    if (!settingsValid(r.settings))
      list.push({ rec: i, fields: ["settings"], message: `Record ${i + 1}: that settings string isn't valid.` });
    if (!TYPES.some((t) => t[0] === r.type))
      list.push({ rec: i, fields: ["type"], message: `Record ${i + 1}: pick a valid exercise type.` });
    if (r.correct > r.total)
      list.push({ rec: i, fields: ["correct", "total"],
        message: `Record ${i + 1}: correct (${r.correct}) is more than total (${r.total}).` });
  });
  return list;
}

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

const verifyUrl = (code) => "https://www.musictheory.net/verify#" + code.replace(/-/g, "");

const prefersReducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

// UI
const css = `
.mtc{
  --ink:#202020;--muted:#5c5c5c;--faint:#6b6b6b;--line:#d0d0d0;--line2:#d0d0d0;
  --surface:#fff;--panel:#f4f4f4;--sunken:#f7f7f7;--hover2:#b0b0b0;
  --accent:#0a6cd6;--accent-soft:rgba(10,108,214,.08);
  --primary1:#3f4a62;--primary2:#202b43;--primary-hover1:#46536f;--primary-hover2:#26324d;
  --primary-line:#1b2335;
  --ok:#1c7a3c;--warn:#8a5a00;--err:#b42318;
  --ring:rgba(10,108,214,.16);--ring-strong:rgba(10,108,214,.45);--err-ring:rgba(180,35,24,.13);
  --ok-dot:#2f9e52;--warn-dot:#c58a00;--off-dot:#c0392b;
  --knob:0 1px 2px rgba(0,0,0,.35);
  --shadow:0 2px 8px rgba(0,0,0,.5);
  --bevel:inset 0 1px 0 rgba(255,255,255,.85);
  --btn-bg:linear-gradient(#fcfcfc,#ececec);--btn-hover:linear-gradient(#fff,#f3f3f3);
  --btn-active:linear-gradient(#ececec,#dcdcdc);--titlebar:linear-gradient(#fff,#f7f7f7);
  --toggle-off:#e4e4e4;--toggle-on:#0a6cd6;--toggle-border:#0a63c4;
  color-scheme:light;
  position:fixed;right:16px;bottom:16px;z-index:2147483646;
  font:13px/1.45 system-ui,Helvetica,Roboto,Arial,sans-serif;
  color:var(--ink);-webkit-font-smoothing:antialiased;cursor:default}
@media (prefers-color-scheme:dark){
  .mtc{
    --ink:#f0f0f0;--muted:#b4b4b4;--faint:#a0a0a0;--line:#444;--line2:#5a5a5a;
    --surface:#303030;--panel:#252525;--sunken:#2b2b2b;--hover2:#6a6a6a;
    --accent:#6aa9ff;--accent-soft:rgba(106,169,255,.12);
    --primary1:#2e56a8;--primary2:#183a7a;--primary-hover1:#3864bb;--primary-hover2:#1f478f;
    --primary-line:#10254e;
    --ok:#7fd39a;--warn:#e9bd6b;--err:#ff9b91;
    --ring:rgba(106,169,255,.22);--ring-strong:rgba(106,169,255,.55);--err-ring:rgba(255,155,145,.2);
    --ok-dot:#4fc074;--warn-dot:#e0a83a;--off-dot:#ef6a5a;
    --knob:0 1px 3px rgba(0,0,0,.6);
    --shadow:0 3px 10px rgba(0,0,0,.7);
    --bevel:inset 0 1px 0 rgba(255,255,255,.09);
    --btn-bg:linear-gradient(#3a3a3a,#2e2e2e);--btn-hover:linear-gradient(#454545,#353535);
    --btn-active:linear-gradient(#2b2b2b,#252525);--titlebar:linear-gradient(#343434,#2b2b2b);
    --toggle-off:#454545;--toggle-on:#0a6cd6;--toggle-border:#0a63c4;
    color-scheme:dark}
}
.mtc *{box-sizing:border-box}
.mtc [hidden]{display:none!important}
.mtc :focus-visible{outline:2px solid var(--ring-strong);outline-offset:2px}
/* Cursors: hand over anything clickable, I-beam over text fields and
   selectable code. The panel header is the drag handle (grab/grabbing). */
.mtc button,.mtc a,.mtc summary,.mtc label[for],.mtc select{cursor:pointer}
.mtc input,.mtc textarea,.mtc-code,.mtc pre{cursor:text}
.mtc input[type=checkbox]{cursor:pointer}
.mtc ::placeholder{color:var(--faint);opacity:1}
.mtc-btn,.mtc-b,.mtc-x,.mtc-seg button,.mtc-rm,.mtc-add{
  transition:background-color .16s ease,border-color .16s ease,color .16s ease,box-shadow .16s ease}

.mtc-btn{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px 0 11px;
  border:1px solid var(--line2);border-radius:8px;background:var(--btn-bg);color:var(--ink);
  box-shadow:var(--bevel),0 1px 3px rgba(0,0,0,.2);font:inherit;font-size:12.5px;font-weight:600}
.mtc-btn:hover{background:var(--btn-hover);border-color:var(--hover2)}
.mtc-btn:active{background:var(--btn-active);box-shadow:inset 0 1px 2px rgba(0,0,0,.12)}
.mtc-btn svg{width:11px;height:14px;color:var(--ink);flex:none}

.mtc-panel{position:fixed;right:16px;bottom:16px;width:min(384px,calc(100vw - 24px));
  max-height:calc(100vh - 80px);max-height:calc(100dvh - 80px);overflow:auto;overscroll-behavior:contain;
  scrollbar-width:thin;background:var(--panel);border:1px solid var(--line);border-radius:7px;
  box-shadow:var(--shadow);animation:mtc-panel-in .2s cubic-bezier(.2,.9,.25,1)}
.mtc-panel.mtc-closing{animation:mtc-panel-out .15s ease-in forwards;pointer-events:none}
@keyframes mtc-panel-in{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
@keyframes mtc-panel-out{to{opacity:0;transform:translateY(6px) scale(.99)}}

.mtc-head{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;
  background:var(--titlebar);border-bottom:1px solid var(--line);border-radius:7px 7px 0 0;
  cursor:grab;user-select:none;touch-action:none}
.mtc-head:active{cursor:grabbing}
.mtc-title{font-size:13px;font-weight:600;white-space:nowrap}
.mtc-seg{display:inline-flex;gap:2px;margin-left:auto;padding:2px;border:1px solid var(--line);
  border-radius:6px;background:var(--sunken)}
.mtc-seg button{height:22px;padding:0 9px;border:1px solid transparent;border-radius:4px;background:none;color:var(--muted);
  font:inherit;font-size:11.5px;font-weight:500}
.mtc-seg button:hover{color:var(--ink)}
.mtc-seg button[aria-pressed=true]{border-color:var(--line2);background:var(--btn-bg);color:var(--ink);
  box-shadow:var(--bevel),0 0 0 1px rgba(0,0,0,.04)}
.mtc-x{display:inline-flex;align-items:center;justify-content:center;flex:none;width:26px;height:26px;padding:0;
  border:0;border-radius:5px;background:none;color:var(--muted)}
.mtc-x:hover{background:var(--sunken);color:var(--ink)}
.mtc-x svg{width:11px;height:11px}

.mtc-body{padding:10px 12px 12px}
.mtc-f{margin-bottom:9px}
.mtc-f:last-child{margin-bottom:0}
.mtc label{display:block;margin-bottom:4px;font-size:11.5px;color:var(--muted)}
.mtc input[type=text],.mtc input[type=number],.mtc select,.mtc textarea{width:100%;min-width:0;height:30px;
  padding:0 8px;border:1px solid var(--line2);border-radius:6px;background:var(--surface);color:var(--ink);
  font:inherit;font-size:12.5px;box-shadow:inset 0 1px 2px rgba(0,0,0,.05)}
.mtc input,.mtc select,.mtc textarea{
  transition:border-color .16s ease,box-shadow .16s ease,background-color .16s ease,color .16s ease}
.mtc textarea{height:auto;min-height:62px;padding:7px 8px;font-size:12px;line-height:1.5;resize:vertical}
.mtc input:hover,.mtc select:hover,.mtc textarea:hover{border-color:var(--hover2)}
.mtc input:focus,.mtc select:focus,.mtc textarea:focus{outline:none;border-color:var(--accent);
  box-shadow:0 0 0 3px var(--ring)}
.mtc input.mtc-bad,.mtc select.mtc-bad{border-color:var(--err);box-shadow:0 0 0 3px var(--err-ring)}
/* One window-row surface: white card, hairline border, 7px window radius. */
.mtc-namerow,.mtc-rec,.mtc-out,.mtc-chk,.mtc-dz,.mtc-pop{
  border:1px solid var(--line);border-radius:7px;background:var(--surface)}
.mtc-namerow{display:flex;gap:8px;align-items:flex-start;padding:10px}
.mtc-namefield{flex:1;min-width:0}
.mtc-verfield{flex:none;width:76px}

.mtc-rec{margin-top:10px;padding:10px}
.mtc-rec-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px}
.mtc-rec-h span{font-size:12px;font-weight:600}
.mtc-rm{padding:0;border:0;background:none;color:var(--muted);font:inherit;font-size:11px}
.mtc-rm:hover{color:var(--err)}
.mtc-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mtc-grid .mtc-f{margin-bottom:0}
.mtc-s{grid-column:1/-1}
.mtc-labelrow{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:4px}
.mtc-labelrow label{margin:0}
.mtc-time{display:grid;grid-template-columns:1fr auto 1fr auto;gap:6px;align-items:center}
.mtc-unit{font-size:10.5px;color:var(--faint)}
.mtc-timeprev{font:11px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--muted);
  font-variant-numeric:tabular-nums}

.mtc-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:31px;padding:0 12px;
  border:1px solid var(--line2);border-radius:8px;background:var(--btn-bg);color:var(--ink);
  box-shadow:var(--bevel),0 1px 0 rgba(0,0,0,.06);font:inherit;font-size:12px;font-weight:500;
  text-decoration:none;white-space:nowrap}
.mtc-b:hover{background:var(--btn-hover);border-color:var(--hover2)}
.mtc-b:active{background:var(--btn-active);box-shadow:inset 0 1px 2px rgba(0,0,0,.14)}
.mtc-b.pri{background:linear-gradient(var(--primary1),var(--primary2));border-color:var(--primary-line);
  color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 1px 0 rgba(0,0,0,.18);font-weight:600}
.mtc-b.pri:hover{background:linear-gradient(var(--primary-hover1),var(--primary-hover2));border-color:var(--primary-line)}
.mtc-b.pri:active{background:linear-gradient(var(--primary2),var(--primary1));
  box-shadow:inset 0 1px 2px rgba(0,0,0,.35)}
.mtc-b.sm{height:26px;padding:0 9px;font-size:11.5px}
.mtc-t{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px}
.mtc-t-main{gap:6px}
.mtc-t-main .mtc-b{padding:0 10px}
.mtc-t-main .pri{flex:1;min-width:72px}
.mtc-t .mtc-grow{flex:1;min-width:120px}
.mtc-add{height:auto;padding:0;border:0;background:none;color:var(--ink);font-size:11.5px;font-weight:600;margin-top:9px}
.mtc-add:hover{background:none;color:var(--accent);text-decoration:underline}

.mtc-out{margin-top:10px;overflow:hidden;animation:mtc-out-in .18s ease}
@keyframes mtc-out-in{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.mtc-out-body{padding:9px 10px;background:var(--sunken)}
.mtc-code{display:block;max-height:8.4em;overflow:auto;color:var(--ink);
  font:11.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;word-break:break-all;user-select:all}
.mtc-out-foot{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:7px 8px;border-top:1px solid var(--line);
  background:var(--surface)}
.mtc-spacer{flex:1}
.mtc-meta{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted)}

.mtc-status{margin-top:10px;font-size:11.5px;line-height:1.4;color:var(--muted)}
.mtc-status:empty{display:none}
.mtc-ok{color:var(--ok)}
.mtc-err{color:var(--err)}
.mtc-warn{color:var(--warn)}

.mtc label.mtc-chk{display:flex;align-items:center;gap:9px;margin:10px 0 0;padding:10px;
  font-size:12.5px;color:var(--ink)}
.mtc-switch{position:relative;display:inline-flex;flex:none;width:44px;height:26px}
.mtc-chk input{appearance:none;-webkit-appearance:none;display:block;width:44px;height:26px;margin:0;
  border:1px solid var(--line2);border-radius:13px;background:var(--toggle-off);
  box-shadow:inset 0 1px 2px rgba(0,0,0,.18);transition:background-color .18s ease,border-color .18s ease}
.mtc-knob{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;
  box-shadow:var(--knob);pointer-events:none;transition:transform .18s ease}
.mtc-chk input:checked{border-color:var(--toggle-border);background:var(--toggle-on)}
.mtc-chk input:checked + .mtc-knob{transform:translateX(18px)}
.mtc-chk input:focus-visible{outline:2px solid var(--ring-strong);outline-offset:2px}

.mtc-dz{margin-top:10px;padding:10px}
.mtc details.mtc-dz{margin-top:10px}
.mtc-h{margin:0 0 8px;font-size:12px;font-weight:600;color:var(--ink)}
.mtc summary.mtc-h{display:flex;align-items:center;gap:8px;margin:0;font-size:12px;font-weight:600;
  color:var(--ink);list-style:none}
.mtc summary.mtc-h::-webkit-details-marker{display:none}
.mtc summary.mtc-h::marker{content:""}
.mtc summary.mtc-h::after{content:"";width:6px;height:6px;margin-left:auto;margin-right:2px;
  border-right:1.3px solid var(--muted);border-bottom:1.3px solid var(--muted);
  transform:rotate(45deg);transition:transform .15s ease}
.mtc-dz[open] summary.mtc-h::after{transform:rotate(-135deg)}
.mtc-dz > textarea{margin-top:8px}
.mtc-dz > .mtc-t{margin-top:8px}
.mtc-note{margin:6px 0 0;font-size:11px;line-height:1.45;color:var(--faint)}
.mtc-stale{color:var(--warn)}
.mtc-out.stale .mtc-code{color:var(--faint)}
.mtc details{margin-top:8px}
.mtc summary{font-size:11.5px;color:var(--muted)}
.mtc pre{margin:6px 0 0;padding:8px;border:1px solid var(--line);border-radius:6px;background:var(--sunken);
  font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--muted);
  white-space:pre-wrap;word-break:break-word}

.mtc-env{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:14px;padding-top:10px;border-top:1px solid var(--line);
  font-size:11px;color:var(--faint)}
.mtc-env-item{display:inline-flex;align-items:center;gap:5px}
.mtc-env b{font-weight:500;color:var(--muted)}
.mtc-dot{width:6px;height:6px;flex:none;border-radius:50%;background:var(--line2)}
.mtc-dot[data-state=on]{background:var(--ok-dot)}
.mtc-dot[data-state=warn]{background:var(--warn-dot)}
.mtc-dot[data-state=off]{background:var(--off-dot)}

.mtc-inline-err{margin:0;font-size:11px;line-height:1.4;color:var(--err)}
.mtc-inline-err:not(:empty){margin-top:6px}
.mtc-rec.mtc-new{animation:mtc-rec-in .22s cubic-bezier(.2,.9,.25,1)}
.mtc-rec.mtc-leaving{animation:mtc-rec-out .14s ease-in forwards;pointer-events:none}
.mtc-rec.mtc-flash input[type=number]{animation:mtc-field-flash .7s ease}
@keyframes mtc-rec-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
@keyframes mtc-rec-out{to{opacity:0;transform:translateY(-4px)}}
@keyframes mtc-field-flash{0%,45%{background-color:var(--accent-soft);border-color:var(--accent)}
  100%{background-color:var(--surface);border-color:var(--line2)}}

.mtc-split{display:inline-flex;flex:none}
.mtc-split .mtc-b{padding:0 9px}
.mtc-split .mtc-b:first-child{border-top-right-radius:0;border-bottom-right-radius:0}
.mtc-split .mtc-b+.mtc-b{padding:0 6px;border-top-left-radius:0;border-bottom-left-radius:0;border-left:0}
.mtc-split .mtc-b:focus-visible{position:relative;z-index:1}
.mtc-caret{display:inline-flex;align-items:center;justify-content:center}
.mtc-caret svg{width:8px;height:5px;color:var(--muted)}

.mtc-pop{position:fixed;z-index:3;width:252px;max-height:calc(100vh - 16px);overflow:auto;
  overscroll-behavior:contain;padding:10px;background:var(--panel);box-shadow:var(--shadow);
  animation:mtc-pop-in .16s cubic-bezier(.2,.9,.25,1)}
.mtc-pop-h{margin:0 0 2px;font-size:12px;font-weight:600;color:var(--ink)}
.mtc-pop-note{margin:8px 0 0;font-size:10.5px;line-height:1.45;color:var(--faint)}
.mtc-pop-warn{margin:8px 0 0;font-size:10.5px;line-height:1.45;color:var(--warn)}
.mtc-pop-row{display:grid;grid-template-columns:58px 1fr 8px 1fr;gap:6px;align-items:center;margin-top:7px}
.mtc-pop-row.mtc-pop-wide{grid-template-columns:58px 1fr}
.mtc-pop-label{font-size:11px;color:var(--muted)}
.mtc-pop-dash{font-size:10px;color:var(--faint);text-align:center}
.mtc-pop input{height:26px;padding:0 6px;font-size:12px;text-align:center}
.mtc-pop .mtc-t{margin-top:10px}
@keyframes mtc-pop-in{from{opacity:0;transform:translateY(4px) scale(.98)}to{opacity:1;transform:none}}

@media (prefers-reduced-motion:reduce){
  .mtc *,.mtc *::before,.mtc *::after{animation:none!important;transition:none!important}
}
`;

const SVG_NS = "http://www.w3.org/2000/svg";
const icon = (markup) => new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
const NOTE_ICON =
  `<svg xmlns="${SVG_NS}" viewBox="0 0 11 14" aria-hidden="true">` +
  `<ellipse cx="2.7" cy="11.3" rx="2.4" ry="1.7" transform="rotate(-18 2.7 11.3)" fill="currentColor"/>` +
  `<path d="M4.6 10.9V1.4c2.5.4 4.2 1.6 4.8 3.5-.9-.8-2.3-1.4-3.5-1.6v7.6z" fill="currentColor"/></svg>`;
const CLOSE_ICON =
  `<svg xmlns="${SVG_NS}" viewBox="0 0 12 12" aria-hidden="true">` +
  `<path d="M2.2 2.2l7.6 7.6M9.8 2.2L2.2 9.8" stroke="currentColor" stroke-width="1.3" ` +
  `stroke-linecap="round" fill="none"/></svg>`;
const CARET_ICON =
  `<svg xmlns="${SVG_NS}" viewBox="0 0 8 5" aria-hidden="true">` +
  `<path d="M1 1l3 3 3-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" ` +
  `stroke-linejoin="round" fill="none"/></svg>`;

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

  const onExercises = location.pathname.startsWith("/exercises/");

  const root = el("div", { class: "mtc" });
  const openBtn = el("button", {
    class: "mtc-btn", type: "button", "aria-expanded": "false", "aria-controls": "mtc-panel",
    title: "Encode and decode musictheory.net codes",
  }, [icon(NOTE_ICON), el("span", { text: "Code Studio" })]);
  const panel = el("div", {
    class: "mtc-panel", id: "mtc-panel", role: "dialog", "aria-label": "Code Studio", hidden: true,
  });

  const closeBtn = el("button", { class: "mtc-x", type: "button", "aria-label": "Close Code Studio" },
    [icon(CLOSE_ICON)]);
  const segBtns = {
    simple: el("button", { type: "button", "aria-pressed": "false", text: "Simple" }),
    advanced: el("button", { type: "button", "aria-pressed": "true", text: "Advanced" }),
  };
  const seg = el("div", { class: "mtc-seg", role: "group", "aria-label": "Detail level" },
    [segBtns.simple, segBtns.advanced]);
  const head = el("div", { class: "mtc-head" }, [
    el("span", { class: "mtc-title", text: "Code Studio" }), seg, closeBtn,
  ]);
  const body = el("div", { class: "mtc-body" });

  const fName = el("input", { id: "mtc-name", type: "text", autocomplete: "off", spellcheck: "false",
    "aria-describedby": "mtc-name-err" });
  const nameErr = el("p", { class: "mtc-inline-err", id: "mtc-name-err", role: "status" });
  const fVer = el("input", { id: "mtc-ver", type: "number", min: "0", step: "1", inputmode: "numeric" });
  body.append(el("div", { class: "mtc-f mtc-namerow" }, [
    el("div", { class: "mtc-namefield" }, [
      el("label", { for: "mtc-name", text: "Name" }), fName, nameErr,
    ]),
    el("div", { class: "mtc-verfield adv" }, [el("label", { for: "mtc-ver", text: "Version" }), fVer]),
  ]));

  const recWrap = el("div");
  const addBtn = el("button", { class: "mtc-b mtc-add adv", type: "button", text: "Add record" });
  body.append(recWrap, addBtn);

  const encBtn = el("button", { class: onExercises ? "mtc-b pri" : "mtc-b", type: "button", text: "Encode" });
  const grabBtn = el("button", { class: "mtc-b", type: "button", text: "Grab from page" });

  // Randomize: one split button, bounds in a dropdown.
  const randGo = el("button", { class: "mtc-b", type: "button", text: "Randomize",
    title: "Fill in a random score and time inside the bounds" });
  const randCaret = el("button", { class: "mtc-b mtc-caret", type: "button",
    "aria-label": "Randomize bounds", "aria-haspopup": "dialog", "aria-expanded": "false",
    "aria-controls": "mtc-randpop", title: "Randomize bounds" }, [icon(CARET_ICON)]);
  const randSplit = el("div", { class: "mtc-split" }, [randGo, randCaret]);

  const randInputs = {};
  for (const [key, [lo, hi]] of Object.entries(BOUNDS)) {
    randInputs[key] = el("input", {
      type: "number", inputmode: "numeric", step: "1", min: lo, max: hi,
      value: state.rand[key], "aria-label": BOUND_LABELS[key],
    });
  }
  const randWarn = el("p", { class: "mtc-pop-warn", role: "status", hidden: true });
  const boundRow = (label, minKey, maxKey) => el("div", { class: "mtc-pop-row" }, [
    el("span", { class: "mtc-pop-label", text: label }),
    randInputs[minKey], el("span", { class: "mtc-pop-dash", text: "–" }), randInputs[maxKey],
  ]);
  const randApply = el("button", { class: "mtc-b pri mtc-grow", type: "button", text: "Randomize" });
  const randPop = el("div", {
    class: "mtc-pop", id: "mtc-randpop", role: "dialog", "aria-label": "Randomize bounds", hidden: true,
  }, [
    el("div", { class: "mtc-pop-h", text: "Randomize bounds" }),
    boundRow("Total", "totalMin", "totalMax"),
    boundRow("Score %", "scoreMin", "scoreMax"),
    boundRow("Time, min", "timeMin", "timeMax"),
    el("div", { class: "mtc-pop-row mtc-pop-wide" }, [
      el("span", { class: "mtc-pop-label", text: "Skipped ≤" }), randInputs.skipMax,
    ]),
    randWarn,
    el("p", { class: "mtc-pop-note",
      text: "Totals are picked so the score range is reachable, and scores and times stay inside these limits. Settings and type are left alone." }),
    el("div", { class: "mtc-t" }, [randApply]),
  ]);

  const syncRandInputs = (skip) => {
    for (const [key, input] of Object.entries(randInputs)) {
      if (key !== skip) input.value = String(state.rand[key]);
    }
  };
  const updateRandWarning = () => {
    const ok = feasibleTotals(state.rand).length > 0;
    randWarn.hidden = ok;
    if (ok) {
      if (/^Can't randomize/.test(status.textContent)) setStatus(status, "", "");
      return;
    }
    randWarn.textContent = boundsMessage(state.rand);
  };
  const commitBound = (key, raw, final) => {
    const [lo, hi] = BOUNDS[key];
    let v = Math.round(+raw);
    if (!Number.isFinite(v)) { if (final) syncRandInputs(); return; }
    if (!final && (v < lo || v > hi)) return;
    v = Math.min(hi, Math.max(lo, v));
    state.rand[key] = v;
    const pair = key.endsWith("Min") ? key.replace(/Min$/, "Max") : key.replace(/Max$/, "Min");
    if (BOUNDS[pair] && (key.endsWith("Min") ? v > state.rand[pair] : v < state.rand[pair])) {
      state.rand[pair] = v;
    }
    // On commit, show the clamped value that is actually stored.
    syncRandInputs(final ? undefined : key);
    updateRandWarning();
    save();
  };
  for (const [key, input] of Object.entries(randInputs)) {
    input.addEventListener("input", () => commitBound(key, input.value, false));
    input.addEventListener("change", () => commitBound(key, input.value, true));
  }

  const out = el("div", { class: "mtc-out", id: "mtc-encout", hidden: true });
  const codeEl = el("code", { class: "mtc-code" });
  const staleNote = el("p", { class: "mtc-note mtc-stale", hidden: true });
  const payloadPre = el("pre");
  const payloadBox = el("details", {}, [
    el("summary", { text: "Payload" }),
    payloadPre,
    el("p", { class: "mtc-note",
      text: "Each record's slot 6 is fixed at 0 and never transmitted; the site rejects a code if it isn't." }),
  ]);
  let currentCode = "";
  const copyBtn = el("button", { class: "mtc-b sm", type: "button", text: "Copy" });
  copyBtn.addEventListener("click", () => copy(currentCode, copyBtn));
  const verifyLink = el("a", { class: "mtc-b sm", target: "_blank", rel: "noreferrer", text: "Open /verify ↗" });
  const selfCheck = el("span", { class: "mtc-ok", text: "self-check ✓" });
  out.append(
    el("div", { class: "mtc-out-body" }, [codeEl, staleNote, payloadBox]),
    el("div", { class: "mtc-out-foot" }, [
      copyBtn, verifyLink, el("span", { class: "mtc-spacer" }), selfCheck,
    ]),
  );

  let touchedForm = false, attemptedEncode = false, liveOutput = false;
  const status = el("div", { class: "mtc-status", role: "status", "aria-live": "polite" });
  body.append(el("div", { class: "mtc-t mtc-t-main" }, [encBtn, randSplit, grabBtn]), out, status);

  const spoofBox = el("input", { type: "checkbox", id: "mtc-spoof" });
  const spoofSwitch = el("span", { class: "mtc-switch" },
    [spoofBox, el("i", { class: "mtc-knob", "aria-hidden": "true" })]);
  const spoofRow = el("label", {
    class: "mtc-chk", for: "mtc-spoof",
    title: "Makes the site's Show Progress Report render this form's name, score, time and code.",
  }, [spoofSwitch, el("span", { text: "Spoof progress report" })]);
  const spoofNote = el("p", { class: "mtc-note adv",
    text: "Local only — it changes the report, not the site's records." });
  spoofBox.addEventListener("change", () => {
    state.spoof = spoofBox.checked;
    save();
    // save() schedules a refresh only while spoofing is on; switching it off
    // should restore the real report immediately if the sheet is open.
    if (!state.spoof && refreshReport) { try { refreshReport(); } catch {} }
  });
  body.append(spoofRow, spoofNote);

  const dz = el("details", { class: "mtc-dz adv" });
  const ta = el("textarea", {
    spellcheck: "false", "aria-label": "Code to decode",
    placeholder: "Paste a code, e.g. A-9WXMC-…-Z",
  });
  const decBtn = el("button", { class: "mtc-b", type: "button", text: "Decode" });
  if (!onExercises) decBtn.classList.add("pri");
  const decOut = el("div", { class: "mtc-out", id: "mtc-decout", hidden: true });
  const decStatus = el("div", { class: "mtc-status", role: "status", "aria-live": "polite" });
  dz.append(el("summary", { class: "mtc-h", text: "Decode a code" }), ta,
    el("div", { class: "mtc-t" }, [decBtn]), decOut, decStatus);
  if (!onExercises) dz.open = true;
  body.append(dz);

  // Footer: the two site hooks the tool relies on.
  const codecDot = el("i", { class: "mtc-dot", "data-state": "warn" });
  const codecState = el("b", { id: "mtc-codec-state", text: "checking" });
  const codecItem = el("span", { class: "mtc-env-item" }, [codecDot, "Site codec ", codecState]);
  const hookDot = el("i", { class: "mtc-dot", "data-state": "warn" });
  const hookState = el("b", { id: "mtc-hook", text: "probing" });
  const hookItem = el("span", { class: "mtc-env-item" }, [hookDot, "Report hook ", hookState]);
  body.append(el("div", { class: "mtc-env" }, [codecItem, hookItem]));

  // /verify is decode-only: no exercise to spoof, no settings to grab and no
  // Simple view to offer.
  if (!onExercises) {
    spoofRow.hidden = true; spoofNote.remove(); hookItem.hidden = true;
    seg.hidden = true; grabBtn.hidden = true; randSplit.hidden = true;
    encBtn.classList.add("mtc-grow");
  }

  panel.append(head, body);
  root.append(openBtn, panel, randPop);
  document.documentElement.append(root);

  const setCodec = (text, state, title) => {
    codecState.textContent = text;
    codecDot.dataset.state = state;
    if (title) codecItem.title = title;
  };
  const setHook = (text, state, title) => {
    hookState.textContent = text;
    hookDot.dataset.state = state;
    if (title) hookItem.title = title;
  };

  // Records
  function field(display, aria, key, value, owner, opts = {}) {
    const id = `mtc-${key}-${Math.random().toString(36).slice(2, 8)}`;
    const input = el("input",
      { id, type: "number", min: "0", step: "1", inputmode: "numeric", value, "aria-label": aria,
        "data-field": key });
    input.addEventListener("input", () => {
      owner[key] = Math.max(0, +input.value || 0);
      if (opts.onInput) opts.onInput(input);
      save();
    });
    const wrap = el("div", { class: "mtc-f" }, [el("label", { for: id, text: display }), input]);
    return { input, wrap };
  }

  function renderRecords(opts = {}) {
    recWrap.textContent = "";

    state.records.forEach((r, i) => {
      const setId = `mtc-set-${i}`, typeId = `mtc-type-${i}`, errId = `mtc-rec-err-${i}`;
      const recErr = el("p", { class: "mtc-inline-err", id: errId, role: "status" });
      const settings = el("input", { id: setId, type: "text", value: r.settings, spellcheck: "false",
        autocomplete: "off", "aria-label": `Record ${i + 1} settings string`,
        "aria-describedby": errId, "data-field": "settings" });
      settings.addEventListener("input", () => { r.settings = normalizeSettings(settings.value); save(); });

      const type = el("select", { id: typeId, "aria-label": `Record ${i + 1} exercise type`,
        "aria-describedby": errId, "data-field": "type" });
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
      const tHint = el("span", { class: "mtc-timeprev", text: fmtTime(total) });
      const syncTime = () => {
        r.time = Math.max(0, +tMin.value || 0) * 60 + Math.max(0, +tSec.value || 0);
        tHint.textContent = fmtTime(r.time);
        save();
      };
      tMin.addEventListener("input", syncTime);
      tSec.addEventListener("input", syncTime);

      const rm = el("button", { class: "mtc-rm adv", type: "button", text: "Remove",
        "aria-label": `Remove record ${i + 1}` });
      rm.addEventListener("click", () => {
        if (state.records.length < 2 || recWrap.querySelector(".mtc-leaving")) return;
        const recEl = recWrap.children[i];
        if (!recEl) return;
        recEl.classList.add("mtc-leaving");
        setTimeout(() => {
          state.records.splice(i, 1);
          renderRecords();
          save();
        }, prefersReducedMotion() ? 0 : 140);
      });

      const skipped = field("Skipped", `Record ${i + 1} skipped`, "skipped", r.skipped, r);
      skipped.wrap.classList.add("adv");
      skipped.input.setAttribute("aria-describedby", errId);

      const correct = field("Correct", `Record ${i + 1} correct`, "correct", r.correct, r);
      const totalField = field("Total", `Record ${i + 1} total`, "total", r.total, r);
      correct.input.setAttribute("aria-describedby", errId);
      totalField.input.setAttribute("aria-describedby", errId);

      recWrap.append(el("div", {
        class: "mtc-rec" + (opts.flash ? " mtc-flash" : "") +
          (opts.newLast && i === state.records.length - 1 ? " mtc-new" : ""),
      }, [
        el("div", { class: "mtc-rec-h" }, [
          el("span", { text: `Record ${i + 1}` }),
          state.records.length > 1 ? rm : null,
        ]),
        el("div", { class: "mtc-grid" }, [
          el("div", { class: "mtc-f mtc-s adv" }, [el("label", { for: setId, text: "Settings string" }), settings]),
          el("div", { class: "mtc-f adv" }, [el("label", { for: typeId, text: "Type" }), type]),
          skipped.wrap,
          el("div", { class: "mtc-f mtc-s" }, [
            el("div", { class: "mtc-labelrow" }, [el("label", { text: "Time" }), tHint]),
            el("div", { class: "mtc-time" }, [
              tMin, el("span", { class: "mtc-unit", text: "min" }),
              tSec, el("span", { class: "mtc-unit", text: "sec" }),
            ]),
          ]),
          correct.wrap,
          totalField.wrap,
        ]),
        recErr,
      ]));
    });
    applyView();
    paintValidation();
  }

  // Simple keeps only what the code needs to look plausible at a glance:
  // name, time, correct, total, and the spoof toggle. Settings and type are
  // always auto-detected, so they stay in advanced along with the rest.
  function applyView() {
    const simple = state.view === "simple" && onExercises;
    panel.dataset.view = simple ? "simple" : "advanced";
    for (const n of panel.querySelectorAll(".adv")) n.hidden = simple;
    segBtns.simple.setAttribute("aria-pressed", String(simple));
    segBtns.advanced.setAttribute("aria-pressed", String(!simple));
  }
  const setView = (v) => { state.view = v; state.viewTouched = true; applyView(); save(); };
  segBtns.simple.addEventListener("click", () => setView("simple"));
  segBtns.advanced.addEventListener("click", () => setView("advanced"));

  const setStatus = (node, cls, text) => {
    node.textContent = "";
    if (text) node.append(el("span", { class: cls || "", text }));
  };

  const readShared = () => {
    state.name = fName.value;
    state.version = Math.max(0, +fVer.value || 0);
  };
  const syncShared = () => { readShared(); save(); };

  // Single validation+encode path shared by the Encode button, the live
  // refresh and the progress-report hook, so every reader of the form sees
  // the same code.
  function encodeCurrent() {
    readShared();
    const bad = formErrors()[0];
    if (bad) return { bad: bad.message };
    const payload = buildPayload();
    return { payload, code: CODEC.encode(payload) };
  }

  // Paint the same errors the encoder would hit, on every edit, so nothing
  // needs an Encode click to be called out.
  function paintValidation() {
    const errors = formErrors();
    const show = touchedForm || attemptedEncode || liveOutput;
    const nameBad = errors.find((e) => e.rec === -1);
    fName.classList.toggle("mtc-bad", show && !!nameBad);
    if (show && nameBad) fName.setAttribute("aria-invalid", "true");
    else fName.removeAttribute("aria-invalid");
    // The paragraph is always present and empty regions take no space, so
    // adding text is announced by role="status" instead of a hidden node.
    nameErr.textContent = show && nameBad ? nameBad.message : "";

    recWrap.querySelectorAll(".mtc-rec").forEach((recEl, i) => {
      const recErrors = errors.filter((e) => e.rec === i);
      const badFields = new Set(recErrors.flatMap((e) => e.fields));
      for (const input of recEl.querySelectorAll("[data-field]")) {
        const invalid = show && badFields.has(input.dataset.field);
        input.classList.toggle("mtc-bad", invalid);
        if (invalid) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
      const line = recEl.querySelector(".mtc-inline-err");
      if (line) {
        const first = show ? recErrors[0] : null;
        // Simple hides settings and type; say where they went rather than
        // leaving an error that points at nothing visible.
        const hiddenField = first && panel.dataset.view === "simple" &&
          first.fields.some((f) => f === "settings" || f === "type");
        line.textContent = first
          ? first.message + (hiddenField ? " Open Advanced to fix it." : "")
          : "";
      }
    });
    return errors;
  }

  const focusFirstInvalid = () => {
    const first = [...panel.querySelectorAll(".mtc-bad")].find((n) => n.offsetParent !== null);
    if (first) first.focus();
  };

  function writeOutput(payload, code) {
    liveOutput = true;
    currentCode = code;
    codeEl.textContent = code;
    verifyLink.href = verifyUrl(code);
    payloadPre.textContent = JSON.stringify(payload);
    const check = CODEC.decode(code);
    selfCheck.textContent = check.ok ? "self-check ✓" : "self-check ✗";
    selfCheck.className = check.ok ? "mtc-ok" : "mtc-err";
    out.classList.remove("stale");
    staleNote.hidden = true;
    out.hidden = false;
    return check;
  }

  function markStale(message) {
    out.classList.add("stale");
    staleNote.hidden = false;
    staleNote.textContent = `Not updating — ${message}`;
  }

  function siteStatus(code, check) {
    const site = siteDecoder && CODEC.run(siteDecoder, code);
    if (!site) setStatus(status, "", "Built-in decoder only — the site's own decoder wasn't found.");
    else if (site.ok !== check.ok) setStatus(status, "mtc-err", "The two decoders disagree — don't share this code.");
    else if (site.ok) setStatus(status, "mtc-ok", "The site's own decoder accepts this code.");
    else setStatus(status, "mtc-err", "The site's own decoder rejects this code too.");
  }

  function doEncode() {
    attemptedEncode = true;
    const { bad, payload, code } = encodeCurrent();
    paintValidation();
    if (bad) {
      setStatus(status, "mtc-err", bad);
      focusFirstInvalid();
      return;
    }
    const check = writeOutput(payload, code);
    siteStatus(code, check);
  }

  // After the first code exists, later edits re-encode on their own. Invalid
  // input keeps the last good code but says exactly why it stopped tracking,
  // so the panel never looks current when it isn't.
  let liveTimer = 0;
  function scheduleLive(errors) {
    if (!liveOutput) return;
    clearTimeout(liveTimer);
    // Bad input is called out at once; a valid edit can wait a beat so
    // typing doesn't re-encode on every keystroke.
    const bad = (errors || formErrors())[0];
    if (bad) { markStale(bad.message); return; }
    liveTimer = setTimeout(liveUpdate, 70);
  }
  function liveUpdate() {
    if (!liveOutput) return;
    const { bad, payload, code } = encodeCurrent();
    if (bad) { markStale(bad); return; }
    const check = writeOutput(payload, code);
    // Refresh a decoder verdict, but leave a "Randomized…" message alone.
    if (/decoder/.test(status.textContent)) siteStatus(code, check);
  }

  afterSave = () => {
    scheduleLive(paintValidation());
  };

  // Progress-report spoof
  // Every report — the sheet, Print, Copy Link and Copy Code — comes from one
  // method whose source contains "Exercise Information". Wrapping it runs our
  // values through the site's renderer, so every copy agrees.
  function spoofReport(rep) {
    if (!rep) return rep;
    if (!state.spoof) return rep;
    if (!onExercises) return rep;
    const { bad, code } = encodeCurrent();
    if (bad || !code) { setHook("needs a code", "warn", bad || "Encode a code first."); return rep; }
    const r = state.records[0];
    const pct = r.total > 0 ? Math.round((100 * r.correct) / r.total) : 0;
    const score = `${r.correct}/${r.total}, ${pct}%`;
    const time = fmtTime(r.time);
    const out = { ...rep, correct: r.correct, total: r.total, percent: `${pct}%`, score, time, elapsed: r.time | 0, code };
    out.url = verifyUrl(code);
    if (state.name.trim()) {
      out.name = state.name.trim();       // report header only; the Name row is the exercise's name
      const info = (out.sections || []).find((s) => s.title === "Exercise Information");
      for (const row of (info ? info.rows : [])) {
        if (row.name === "Score" || row.name === "Total Score") row.value = row.string = score;
        else if (row.name === "Time" || row.name === "Total Time") row.value = row.string = time;
      }
    }
    setHook("spoofed", "on");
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

  // Live report refresh
  // The sheet's update() cannot be named directly. We wrap the request method
  // that receives the sheet, then find the zero-arg method that calls it back.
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
    if (!raw) { setStatus(decStatus, "mtc-warn", "Paste a code first."); return; }
    const built = CODEC.decode(raw);
    const site = siteDecoder && CODEC.run(siteDecoder, raw);
    const used = site && site.ok ? site : built;

    decOut.textContent = "";
    decOut.hidden = false;

    if (!used.ok) {
      decOut.append(el("div", { class: "mtc-out-body" }, [
        el("p", { class: "mtc-err",
          text: "Not a valid code — the checksum doesn't match or the format is broken." }),
      ]));
      setStatus(decStatus, "", "");
      return;
    }

    // A code can pass its checksum and still hold a record this form would
    // not encode (e.g. correct > total), so the loaded values are validated
    // immediately rather than waiting for an Encode click.
    touchedForm = true;
    applyDecoded(used);
    fName.value = state.name;
    fVer.value = String(state.version);
    renderRecords();
    save();

    const rows = state.records.map((r, i) => {
      const t = TYPES.find((x) => x[0] === r.type);
      return `#${i + 1}  ${t ? t[1] : r.type}  ${r.correct}/${r.total}  ${fmtTime(r.time)}` +
             `${r.skipped ? `  skipped ${r.skipped}` : ""}  ${r.settings}`;
    });
    decOut.append(
      el("div", { class: "mtc-out-body" }, [
        el("pre", { text: `${state.name} · v${state.version}\n${rows.join("\n")}` }),
      ]),
      el("div", { class: "mtc-out-foot" }, [
        el("span", { class: "mtc-ok", text: "checksum ✓" }),
        built && site && site.ok !== built.ok
          ? el("span", { class: "mtc-err", text: "decoders disagree" }) : null,
        el("span", { class: "mtc-spacer" }),
        el("span", { class: "mtc-meta", text: "Loaded into the form" }),
      ]),
    );
    setStatus(decStatus, site && site.ok ? "mtc-ok" : "", site && site.ok
      ? "Decoded with the site's own decoder."
      : "Decoded with the built-in decoder.");
  }

  function doRandomize() {
    touchedForm = true;
    const b = state.rand;
    const totals = feasibleTotals(b);
    if (!totals.length) {
      // Refuse rather than write a score the user ruled out. The menu shows
      // the same warning next to the bounds that need widening.
      updateRandWarning();
      setStatus(status, "mtc-warn", `Can't randomize. ${boundsMessage(b)}`);
      return;
    }
    for (const r of state.records) {
      const total = totals[randInt(0, totals.length - 1)];
      const [lo, hi] = scoreRange(total, b.scoreMin, b.scoreMax);
      const ideal = Math.round((total * randInt(b.scoreMin, b.scoreMax)) / 100);
      r.total = total;
      r.correct = Math.min(hi, Math.max(lo, ideal));
      r.time = randInt(b.timeMin * 60, b.timeMax * 60);
      r.skipped = randInt(0, Math.min(b.skipMax, total));
    }
    renderRecords({ flash: true });
    save();
    const err = formErrors()[0];
    if (err) { setStatus(status, "mtc-warn", err.message); return; }
    const r = state.records[0];
    const pct = r.total ? Math.round((100 * r.correct) / r.total) : 0;
    const records = state.records.length > 1 ? ` · ${state.records.length} records` : "";
    setStatus(status, "mtc-ok",
      `Randomized · ${r.correct}/${r.total} (${pct}%) · ${fmtTime(r.time)}` +
      `${r.skipped ? ` · ${r.skipped} skipped` : ""}${records}`);
  }

  function openRand() {
    if (!randPop.hidden) return;
    syncRandInputs();
    updateRandWarning();
    randPop.hidden = false;
    const r = randCaret.getBoundingClientRect();
    const box = randPop.getBoundingClientRect();
    const left = Math.min(Math.max(8, r.right - box.width), Math.max(8, innerWidth - box.width - 8));
    let top = r.top - box.height - 8;
    if (top < 8) top = Math.min(innerHeight - box.height - 8, r.bottom + 8);
    randPop.style.left = left + "px";
    randPop.style.top = Math.max(8, top) + "px";
    randCaret.setAttribute("aria-expanded", "true");
    randInputs.totalMin.focus();
    randInputs.totalMin.select();
  }

  function closeRand(focus) {
    if (randPop.hidden) return;
    randPop.hidden = true;
    randCaret.setAttribute("aria-expanded", "false");
    if (focus) randCaret.focus();
  }

  document.addEventListener("pointerdown", (e) => {
    if (randPop.hidden) return;
    if (randPop.contains(e.target) || randSplit.contains(e.target)) return;
    closeRand();
  }, true);

  // Tabbing out of the menu closes it, so focus can never wander onto the
  // page while a fixed panel is still floating open.
  randPop.addEventListener("focusout", (e) => {
    if (randPop.hidden) return;
    if (e.relatedTarget && randPop.contains(e.relatedTarget)) return;
    // Let a click on the menu's own button land first (Safari does not focus
    // buttons on mousedown), then close if focus really left.
    setTimeout(() => {
      if (!randPop.hidden && !randPop.contains(document.activeElement)) closeRand();
    }, 0);
  });

  function copy(text, btn) {
    const done = () => {
      const o = btn.textContent;
      btn.textContent = "Copied";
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

  /* --- window: open, close, drag --- */
  const POS_KEY = "mtn-code-studio-pos";
  let savedPos = null;
  try { savedPos = JSON.parse(localStorage.getItem(POS_KEY) || "null"); } catch {}

  const clamp = (x, y) => {
    const w = panel.offsetWidth, h = panel.offsetHeight;
    return {
      x: Math.min(Math.max(8, innerWidth - w - 8), Math.max(8, x)),
      y: Math.min(Math.max(8, innerHeight - h - 8), Math.max(8, y)),
    };
  };
  const place = (x, y) => {
    const p = clamp(x, y);
    panel.style.left = p.x + "px";
    panel.style.top = p.y + "px";
    panel.style.right = "auto";
    panel.style.bottom = "auto";
    return p;
  };
  const restorePos = () => {
    if (!savedPos || !Number.isFinite(savedPos.x)) return;
    savedPos = place(savedPos.x, savedPos.y);
  };

  // The panel is fixed over the page and the site's progress report sits in
  // the same corner, so the header doubles as a drag handle. The position is
  // remembered between visits.
  let drag = null;
  head.addEventListener("pointerdown", (e) => {
    closeRand();
    if (e.button !== 0 || e.target.closest("button, a, input, select, textarea, label")) return;
    const r = panel.getBoundingClientRect();
    drag = { id: e.pointerId, px: e.clientX, py: e.clientY, x: r.left, y: r.top, moved: false };
    try { head.setPointerCapture(e.pointerId); } catch {}
  });
  head.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
    if (!drag.moved) {
      if (Math.abs(dx) + Math.abs(dy) < 4) return;
      drag.moved = true;
    }
    savedPos = place(drag.x + dx, drag.y + dy);
  });
  const endDrag = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const moved = drag.moved;
    drag = null;
    try { head.releasePointerCapture(e.pointerId); } catch {}
    if (moved) { try { localStorage.setItem(POS_KEY, JSON.stringify(savedPos)); } catch {} }
  };
  head.addEventListener("pointerup", endDrag);
  head.addEventListener("pointercancel", endDrag);
  addEventListener("resize", () => {
    closeRand();
    if (!panel.hidden && savedPos) savedPos = place(savedPos.x, savedPos.y);
  });

  let closeTimer = 0;
  const finishClose = () => {
    clearTimeout(closeTimer);
    if (!panel.classList.contains("mtc-closing")) return;
    panel.hidden = true;
    panel.classList.remove("mtc-closing");
    openBtn.hidden = false;
    openBtn.focus();
  };
  panel.addEventListener("animationend", (e) => {
    if (e.target === panel && e.animationName === "mtc-panel-out") finishClose();
  });
  const setOpen = (open) => {
    clearTimeout(closeTimer);
    if (open) {
      panel.classList.remove("mtc-closing");
      panel.hidden = false;
      openBtn.hidden = true;
      openBtn.setAttribute("aria-expanded", "true");
      restorePos();
      // The app often rewrites the URL to include the settings string after it
      // boots, so re-read on open rather than only at load.
      if (autoGrab()) renderRecords();
      fName.focus();
      return;
    }
    closeRand();
    openBtn.setAttribute("aria-expanded", "false");
    if (panel.hidden) { openBtn.hidden = false; return; }
    panel.classList.add("mtc-closing");
    closeTimer = setTimeout(finishClose, prefersReducedMotion() ? 0 : 250);
  };
  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));

  // The exercise binds keydown on `document`, so digits typed into our fields
  // are answered as if by the player. Intercept on `window` in the capture
  // phase — that runs before the document listener, which then never fires.
  const swallow = (e) => {
    if (panel.hidden || !root.contains(e.target)) return;
    if (e.key === "Escape") {
      e.stopImmediatePropagation();
      if (e.type !== "keydown") return;
      if (!randPop.hidden) { closeRand(true); return; }
      setOpen(false);
      return;
    }
    e.stopImmediatePropagation();
  };
  for (const type of ["keydown", "keypress", "keyup"]) window.addEventListener(type, swallow, true);

  /* --- wiring --- */
  fName.addEventListener("input", syncShared);
  fVer.addEventListener("input", syncShared);
  randGo.addEventListener("click", () => { closeRand(); doRandomize(); });
  randCaret.addEventListener("click", () => (randPop.hidden ? openRand() : closeRand()));
  randApply.addEventListener("click", () => { closeRand(); doRandomize(); });
  // The first edit is what turns validation on; an untouched panel stays quiet.
  body.addEventListener("input", (e) => {
    if (e.target.closest(".mtc-dz")) return;
    if (!touchedForm) { touchedForm = true; paintValidation(); }
  }, true);
  addBtn.addEventListener("click", () => {
    state.records.push(emptyRecord());
    renderRecords({ newLast: true });
    save();
  });
  encBtn.addEventListener("click", doEncode);
  decBtn.addEventListener("click", doDecode);
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) doDecode(); });

  grabBtn.addEventListener("click", () => {
    lastGrab = null;
    if (!autoGrab()) { setStatus(status, "mtc-warn", "No exercise settings found on this page."); return; }
    renderRecords();
    const r = state.records[0];
    const t = TYPES.find((x) => x[0] === r.type);
    setStatus(status, "mtc-ok", `Picked up the ${t ? t[1] : r.type} settings.`);
  });

  /* --- boot --- */
  // Restored state was written by someone who had already been using the
  // form; show its problems now. A fresh panel stays quiet until touched.
  if (load()) touchedForm = true;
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
    if (key) { setHook("hooked", "on", "Wrapped " + key); return; }
    setHook("probing", "warn");
    if (++hookTries < 40) setTimeout(tryHook, 250);
    else setHook("missing", "off", "The report builder was not found; spoofing is inactive.");
  };
  if (onExercises) setTimeout(tryHook, 250);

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

  setCodec("checking", "warn");
  let hashCode = "";
  if (/\/verify\b/.test(location.pathname) && location.hash.length > 1) {
    try { hashCode = decodeURIComponent(location.hash.slice(1)); } catch { hashCode = location.hash.slice(1); }
    ta.value = hashCode;
  }

  // Probe the site's decoder before decoding the /verify hash, so the result
  // says which decoder actually answered.
  setTimeout(() => {
    let probe = null;
    try { probe = CODEC.encode(PROBE); } catch {}
    siteDecoder = probe ? CODEC.findSiteDecoder(probe) : null;
    if (siteDecoder) setCodec("hooked", "on", "The site's own decoder answered a probe code.");
    else setCodec("built-in", "warn", "The site's decoder wasn't reachable; the built-in copy is in use.");
    if (hashCode.trim()) doDecode();
  }, 0);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
else mount();
})();


// The Rhythm Trainer: rewrite the score block of the outgoing results email.
(function () {
  "use strict";

  if (!/^(www\.)?therhythmtrainer\.com$/.test(location.hostname)) return;
  if (/\/RhythmEmailer\.php/i.test(location.pathname)) return;

  const STORE_KEY = "rtt-email-spoofer-v1";
  const MAX = 9999;
  const DEFAULT_STATE = { correct: 50, attempted: 50, minutes: 0 };

  function clampInt(value, fallback) {
    const n = Number.parseInt(value, 10);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return Math.min(n, MAX);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const saved = JSON.parse(raw);
      return {
        correct: clampInt(saved.correct, DEFAULT_STATE.correct),
        attempted: clampInt(saved.attempted, DEFAULT_STATE.attempted),
        minutes: clampInt(saved.minutes, DEFAULT_STATE.minutes),
      };
    } catch (_) {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (_) {
      /* Storage can be unavailable in private modes. */
    }
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value === false || value == null) continue;
        if (key === "text") node.textContent = value;
        else if (key === "class") node.className = value;
        else if (value === true) node.setAttribute(key, "");
        else node.setAttribute(key, String(value));
      }
    }
    for (const child of children || []) node.append(child);
    return node;
  }

  function gameGlobal() {
    const g = window.global;
    return g && typeof g === "object" ? g : null;
  }

  function percentage(correct, attempted) {
    if (!attempted) return 0;
    return Math.floor((correct / attempted) * 100);
  }

  function scoreLine(values) {
    return `Score: ${values.correct} correct out of ${values.attempted} attempted`;
  }

  function percentLine(values) {
    return `Percentage: ${values.percentage}%`;
  }

  function minutesLine(values) {
    return `Minutes: ${values.minutes}`;
  }

  const state = loadState();
  let armed = null;
  let originalGlobals = null;
  const SNAPSHOT_KEYS = ["_98", "_a8", "_b8", "_B8", "_y8", "_z8", "_A8"];

  // The email room builds its POST from globals at SEND time. Rewriting the
  // request as well means the spoof holds even if the game has already reset
  // those globals, or if the panel was armed from the main menu.
  function rewriteEmailBody(body) {
    if (!armed || typeof body !== "string") return body;
    const leadingQuestion = body.charAt(0) === "?";
    let params;
    try {
      params = new URLSearchParams(leadingQuestion ? body.slice(1) : body);
    } catch (_) {
      return body;
    }
    params.set("emailmessageg", scoreLine(armed));
    params.set("emailmessageh", percentLine(armed));
    params.set("emailmessagei", minutesLine(armed));
    return (leadingQuestion ? "?" : "") + params.toString();
  }

  function installSendHook() {
    if (typeof XMLHttpRequest === "undefined") return;
    const proto = XMLHttpRequest.prototype;
    if (!proto.open || !proto.send || proto.__rttsHooked) return;
    const open = proto.open;
    const send = proto.send;
    proto.open = function (method, url) {
      this.__rttsUrl = String(url || "");
      return open.apply(this, arguments);
    };
    proto.send = function (body) {
      let outgoing = body;
      try {
        if (armed && this.__rttsUrl && this.__rttsUrl.indexOf("RhythmEmailer.php") !== -1) {
          outgoing = rewriteEmailBody(body);
        }
      } catch (_) {
        /* Never break the site's request if the rewrite fails. */
      }
      return send.call(this, outgoing);
    };
    proto.__rttsHooked = true;
  }

  const css = `
    #rtts-launcher,
    #rtts-panel,
    #rtts-panel * { box-sizing: border-box; }
    #rtts-launcher {
      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 2147483646;
      margin: 0;
      padding: 9px 13px;
      border: 1px solid #17366f;
      border-radius: 8px;
      background: #2e56a8;
      box-shadow: 0 3px 12px rgba(10, 20, 40, .3);
      color: #fff;
      font: 700 13px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      letter-spacing: .01em;
      cursor: pointer;
    }
    #rtts-launcher:hover { background: #3763bb; }
    #rtts-launcher:active { background: #23478d; }
    #rtts-launcher:focus-visible,
    #rtts-panel button:focus-visible {
      outline: 2px solid #8ab4ff;
      outline-offset: 2px;
    }
    #rtts-panel {
      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 2147483647;
      width: 244px;
      max-width: calc(100vw - 24px);
      margin: 0;
      overflow: hidden;
      border: 1px solid #b9c1cd;
      border-radius: 9px;
      background: #f7f8fa;
      box-shadow: 0 9px 28px rgba(12, 22, 40, .28);
      color: #1f2530;
      font: 13px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      text-align: left;
    }
    #rtts-panel[hidden],
    #rtts-launcher[hidden] { display: none !important; }
    #rtts-panel .rtts-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 9px 9px 12px;
      background: #2e56a8;
      color: #fff;
    }
    #rtts-panel .rtts-title {
      display: block;
      margin: 0;
      font-size: 13px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: .01em;
    }
    #rtts-panel .rtts-kicker {
      display: block;
      margin-bottom: 2px;
      font-size: 9px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: .12em;
      text-transform: uppercase;
      opacity: .72;
    }
    #rtts-panel .rtts-close {
      flex: none;
      width: 24px;
      height: 24px;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 5px;
      background: transparent;
      color: #fff;
      font: 400 20px/22px system-ui, sans-serif;
      cursor: pointer;
    }
    #rtts-panel .rtts-close:hover { background: rgba(255, 255, 255, .16); }
    #rtts-panel .rtts-body { padding: 12px; }
    #rtts-panel .rtts-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    #rtts-panel .rtts-field {
      display: block;
      margin: 0;
      color: #596577;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .06em;
      line-height: 1.3;
      text-transform: uppercase;
    }
    #rtts-panel .rtts-field--minutes { margin-top: 8px; }
    #rtts-panel .rtts-input {
      display: block;
      width: 100%;
      height: 30px;
      margin: 4px 0 0;
      padding: 5px 7px;
      border: 1px solid #b8c0cc;
      border-radius: 5px;
      background: #fff;
      color: #1f2530;
      font: 600 13px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      font-variant-numeric: tabular-nums;
    }
    #rtts-panel .rtts-input:focus {
      border-color: #2e56a8;
      outline: 2px solid #8ab4ff;
      outline-offset: 0;
    }
    #rtts-panel .rtts-preview {
      margin: 10px 0 9px;
      color: #4f5b6b;
      font-size: 11.5px;
      line-height: 1.4;
    }
    #rtts-panel .rtts-preview b {
      color: #1f2530;
      font-variant-numeric: tabular-nums;
    }
    #rtts-panel .rtts-apply {
      display: block;
      width: 100%;
      min-height: 32px;
      margin: 0;
      padding: 7px 10px;
      border: 1px solid #146b2c;
      border-radius: 6px;
      background: linear-gradient(#2aa14b, #1a8f3c);
      box-shadow: inset 0 1px rgba(255, 255, 255, .24), 0 1px 2px rgba(0, 0, 0, .14);
      color: #fff;
      font: 700 13px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      cursor: pointer;
    }
    #rtts-panel .rtts-apply:hover { background: linear-gradient(#31ad53, #1f9a44); }
    #rtts-panel .rtts-apply:active { background: #187c34; }
    #rtts-panel .rtts-status {
      min-height: 16px;
      margin: 8px 0 0;
      color: #596577;
      font-size: 11.5px;
      line-height: 1.4;
    }
    #rtts-panel .rtts-status[data-tone="ok"] { color: #14742f; }
    #rtts-panel .rtts-status[data-tone="err"] { color: #a52626; }
    #rtts-panel .rtts-badge {
      display: inline-block;
      margin-right: 4px;
      padding: 1px 5px;
      border-radius: 3px;
      background: #e6ebf3;
      color: #5b6676;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: .06em;
      line-height: 1.4;
      text-transform: uppercase;
      vertical-align: 1px;
    }
    #rtts-panel .rtts-badge[data-armed="true"] { background: #dff3e5; color: #14742f; }
    #rtts-panel .rtts-head-actions { display: flex; flex: none; align-items: center; gap: 4px; }
    #rtts-panel .rtts-disarm-head {
      margin: 0;
      padding: 3px 6px;
      border: 1px solid rgba(255, 255, 255, .35);
      border-radius: 4px;
      background: transparent;
      color: #fff;
      font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      cursor: pointer;
    }
    #rtts-panel .rtts-disarm-head:hover { background: rgba(255, 255, 255, .14); }
    #rtts-panel .rtts-note {
      margin: 7px 0 0;
      padding-top: 7px;
      border-top: 1px solid #dde2e9;
      color: #7b8492;
      font-size: 10.5px;
      line-height: 1.4;
    }
    @media (prefers-reduced-motion: no-preference) {
      #rtts-panel { animation: rtts-in .13s ease-out; }
      @keyframes rtts-in {
        from { opacity: 0; transform: translateY(5px); }
        to { opacity: 1; transform: translateY(0); }
      }
    }
    @media (max-width: 420px) {
      #rtts-launcher { right: 12px; bottom: 12px; }
      #rtts-panel { right: 12px; bottom: 12px; max-width: calc(100vw - 24px); }
    }
  `;

  const style = el("style", { id: "rtts-style", text: css });
  const mountStyle = () => (document.head || document.documentElement).append(style);
  if (document.head || document.documentElement) mountStyle();
  else document.addEventListener("DOMContentLoaded", mountStyle, { once: true });

  const correctInput = el("input", {
    type: "number",
    id: "rtts-correct",
    class: "rtts-input",
    min: "0",
    max: String(MAX),
    step: "1",
    inputmode: "numeric",
    "aria-label": "Correct answers in the spoofed report",
  });
  const attemptedInput = el("input", {
    type: "number",
    id: "rtts-attempted",
    class: "rtts-input",
    min: "0",
    max: String(MAX),
    step: "1",
    inputmode: "numeric",
    "aria-label": "Attempted answers in the spoofed report",
  });
  const minutesInput = el("input", {
    type: "number",
    id: "rtts-minutes",
    class: "rtts-input",
    min: "0",
    max: String(MAX),
    step: "1",
    inputmode: "numeric",
    "aria-label": "Minutes in the spoofed report",
  });

  const preview = el("p", { class: "rtts-preview", "aria-live": "polite" });
  const status = el("p", { class: "rtts-status", role: "status", "aria-live": "polite" });
  const applyButton = el("button", {
    type: "button",
    class: "rtts-apply",
    text: "Spoof email result",
  });
  const closeButton = el("button", {
    type: "button",
    class: "rtts-close",
    "aria-label": "Close email result spoofer",
    text: "\u00d7",
  });
  const disarmButton = el("button", {
    type: "button",
    class: "rtts-disarm-head",
    text: "Disarm",
  });
  disarmButton.hidden = true;
  const launcher = el("button", {
    type: "button",
    id: "rtts-launcher",
    "aria-expanded": "false",
    "aria-controls": "rtts-panel",
    text: "Spoof email result",
  });
  const panel = el("section", {
    id: "rtts-panel",
    "aria-label": "The Rhythm Trainer email result spoofer",
  }, [
    el("div", { class: "rtts-head" }, [
      el("div", {}, [
        el("span", { class: "rtts-kicker", text: "The Rhythm Trainer" }),
        el("strong", { class: "rtts-title", text: "Email result spoofer" }),
      ]),
      el("div", { class: "rtts-head-actions" }, [disarmButton, closeButton]),
    ]),
    el("div", { class: "rtts-body" }, [
      el("div", { class: "rtts-row" }, [
        el("label", { class: "rtts-field", for: "rtts-correct" }, ["Correct", correctInput]),
        el("label", { class: "rtts-field", for: "rtts-attempted" }, ["Attempted", attemptedInput]),
      ]),
      el("label", { class: "rtts-field rtts-field--minutes", for: "rtts-minutes" }, ["Minutes", minutesInput]),
      preview,
      applyButton,
      status,
      el("p", {
        class: "rtts-note",
        text: "Rewrites the score, percentage and minutes in the next email. Mode, tempo, rhythms and date stay as-is. Open Email Results first, then arm here to preview it; fill in the site's fields and SEND.",
      }),
    ]),
  ]);
  panel.hidden = true;

  correctInput.value = String(state.correct);
  attemptedInput.value = String(state.attempted);
  minutesInput.value = String(state.minutes);

  function readValues() {
    return {
      correct: clampInt(correctInput.value, 0),
      attempted: clampInt(attemptedInput.value, 0),
      minutes: clampInt(minutesInput.value, 0),
    };
  }

  function invalidReason(values) {
    if (values.correct > values.attempted) return "Correct cannot be higher than attempted.";
    return "";
  }

  function paintPreview() {
    const values = armed || readValues();
    if (armed) values.percentage = armed.percentage;
    else values.percentage = percentage(values.correct, values.attempted);
    const minutes = values.minutes === 1 ? "1 minute" : `${values.minutes} minutes`;
    preview.textContent = "";
    preview.append(
      el("span", {
        class: "rtts-badge",
        "data-armed": armed ? "true" : "false",
        text: armed ? "Armed" : "Draft",
      }),
      armed ? " The email will show " : " The email would show ",
      el("b", { text: `${values.correct} correct of ${values.attempted}` }),
      ` (${values.percentage}%) and ${minutes}.`
    );
    applyButton.textContent = armed ? "Update armed result" : "Spoof email result";
    disarmButton.hidden = !armed;
  }

  function setStatus(message, tone) {
    status.textContent = message;
    if (tone) status.dataset.tone = tone;
    else delete status.dataset.tone;
  }

  function snapshotGlobals(g) {
    if (!g || typeof g._98 === "undefined") return null;
    const values = {};
    for (const key of SNAPSHOT_KEYS) {
      values[key] = {
        had: Object.prototype.hasOwnProperty.call(g, key),
        value: g[key],
      };
    }
    return { game: g, values };
  }

  function restoreGlobals() {
    if (!originalGlobals) return;
    const { game, values } = originalGlobals;
    if (game) {
      for (const key of SNAPSHOT_KEYS) {
        const item = values[key];
        if (!item) continue;
        if (item.had) game[key] = item.value;
        else delete game[key];
      }
    }
    originalGlobals = null;
  }

  function disarm(silent) {
    if (!armed && !originalGlobals) return;
    restoreGlobals();
    armed = null;
    paintPreview();
    if (!silent) setStatus("Disarmed. The next email will use the site's own result.", "ok");
  }

  function arm() {
    const values = readValues();
    const invalid = invalidReason(values);
    if (invalid) {
      disarm(true);
      setStatus(invalid, "err");
      paintPreview();
      return;
    }
    values.percentage = percentage(values.correct, values.attempted);

    state.correct = values.correct;
    state.attempted = values.attempted;
    state.minutes = values.minutes;
    saveState(state);

    // Update the live game object too, so an open Email Results screen shows
    // the spoofed score immediately. Keep the pre-arm values so Disarm can put
    // the real report back if the user changes their mind.
    const g = gameGlobal();
    if (g && typeof g._98 !== "undefined") {
      if (!originalGlobals || originalGlobals.game !== g) {
        originalGlobals = snapshotGlobals(g);
      }
      g._98 = values.correct;
      g._a8 = values.attempted;
      g._b8 = values.percentage;
      g._B8 = values.minutes;
      g._y8 = scoreLine(values);
      g._z8 = percentLine(values);
      g._A8 = minutesLine(values);
    }

    armed = values;
    paintPreview();
    const minutesText = values.minutes === 1 ? "1 min" : `${values.minutes} min`;
    setStatus(`Spoof armed: ${values.correct}/${values.attempted} \u00b7 ${values.percentage}% \u00b7 ${minutesText}. The next email will use it.`, "ok");
  }

  function openPanel() {
    launcher.hidden = true;
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    paintPreview();
    correctInput.focus();
    correctInput.select();
  }

  function closePanel() {
    panel.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  for (const input of [correctInput, attemptedInput, minutesInput]) {
    input.addEventListener("input", () => {
      const values = readValues();
      state.correct = values.correct;
      state.attempted = values.attempted;
      state.minutes = values.minutes;
      saveState(state);
      if (armed) {
        disarm(true);
        setStatus("Values changed \u2014 click Spoof to arm them again.");
      }
      paintPreview();
    });
  }

  launcher.addEventListener("click", openPanel);
  closeButton.addEventListener("click", closePanel);
  applyButton.addEventListener("click", arm);
  disarmButton.addEventListener("click", () => disarm(false));

  // Keep the game's global key handlers out of the form fields.
  panel.addEventListener("keydown", (event) => event.stopPropagation());
  panel.addEventListener("keypress", (event) => event.stopPropagation());
  panel.addEventListener("keyup", (event) => event.stopPropagation());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      event.stopPropagation();
      closePanel();
    }
  }, true);

  installSendHook();
  paintPreview();
  setStatus("Set the score, then click Spoof. Nothing changes until you do.");
  const mountPanel = () => document.body.append(launcher, panel);
  if (document.body) mountPanel();
  else document.addEventListener("DOMContentLoaded", mountPanel, { once: true });
})();
