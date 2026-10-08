/*! @license

(c) 2000-2025 musictheory.net, LLC. All rights reserved.

This file is licensed only for use in providing musictheory.net's
online services and is subject to the Source Code Policy stated
at https://www.musictheory.net/legal 

*/
(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")]
const e=Symbol()
function i(e,i){let l=[]
for(let t=0;t<i.length;){let e=i[t++]
let s=i[t++]
s===void 0&&l.push(`'${e}'`)}if(l.length)try{throw new Error(`'${e}' has undefined props after init: ${l}`)}catch(e){t.r?.(e)}}function l(e,i){if(i===void 0)try{throw new Error(`'${e}' is undefined`)}catch(e){t.r?.(e)}}function s(e,i){if(i===void 0)try{throw new Error(`Setting '${e}' to undefined.`)}catch(e){t.r?.(e)}}function n(t){globalThis.console?.log(t)}if(!t.g){t.g=e
t.gi=i
t.gg=l
t.gs=s
t.r=n
let r=t.i
t.i=function(i,l,...s){r(i,l,...s)
l!==t.x&&i[e]?.()}}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")];(function(){"use strict"
let e=1
let i=new Map
let l=new WeakMap
let s
function n(t){return typeof t=="number"}function r(t,e,i){let l=document.createElement(t)
if(Array.isArray(e)){i=e
e=null}if(e)for(let[t,i]of Object.entries(e))l.setAttribute(t,i)
i&&u(l,i)
return l}function o(...t){let e=[]
for(let i of t){let t=document.createElement("div")
t.innerHTML=i
e.push(...Array.from(t.childNodes))}return e}function a(t,e){return(e||document).querySelector(t)}function h(t,e){return Array.from((e||document).querySelectorAll(t))}function $(t){if(typeof t=="string")return[t]
if(t instanceof Node)return[t]
if(t.length)return Array.from(t)
return null}function u(t,e){let i=$(e)
i&&t.append(...i)}function N(t,e){let i=$(e)
i&&t.prepend(...i)}function c(t){if(!t)return
while(t.lastChild)t.removeChild(t.lastChild)}function d(t){if(Array.isArray(t))for(let e of t)d(e)
else t&&t.remove&&t.remove()}function f(t,e,i,n){if(!t||!e||!i)return
let r=typeof i=="function"?function(t){let e=null
try{i(t)}catch(t){e=t}if(s)s(e)
else if(e)throw e}:i
let o=l.get(t)
let a={T:e,W:r,N$lNl:i,N$cNl:!!n}
t.addEventListener(a.T,a.W,a.N$cNl)
if(o)o.push(a)
else{o=[a]
l.set(t,o)}}function g(t,e,i,s){if(!t)return
let n=l.get(t)
if(!n)return
let r=[]
s=!!s
for(let l of n)e&&e!=l.T||i&&i!=l.N$lNl||s!=l.N$cNl?r.push(l):t.removeEventListener(l.T,l.W,l.N$cNl)
r.length>0?l.set(t,r):l.delete(t)}function p(t,l,r,o){if(!n(l)){o=r
r=l
l=0}let a=Date.now()+l
let h=e++
function $(){if(i.has(h))try{let e=(Date.now()-a)/t
if(e>=1)w(h)
else{e>0&&r&&r(e)
requestAnimationFrame($)}}catch(t){s&&s(t)
w(h)}}i.set(h,[r,o])
requestAnimationFrame($)
r&&r(0)
return h}function m(t,e){p(t,0,null,e)}function w(t){let e=i.get(t)
if(!e)return
let[l,s]=e
l&&l(1)
i.delete(t)
s&&s()}function v(t,e,i){return t+(e-t)*i}function x(t){t*=5
if(t<1)return k(t)*.3
{t=(t-1)/4
let e=t-1
return.7*(.9*(e*e*e+1)+t*.1)+.3}}function k(t){return-.9*Math.cos(t*(Math.PI/2))+.9+.1*t}function b(t){return Math.sin(t*(Math.PI/2))*.9+.1*t}function y(t){return-.5*(Math.cos(Math.PI*t)-1)}function C(t,e,i,l,s,r){if(!t)return
let o,a
l!==void 0&&s!==void 0&&(o=(l?l+",":"0,")+(s||"0"))
if(e||i||!o){n(e)&&(e+="px")
n(i)&&(i+="px")
a=(e||"0")+","+(i||"0")}a=a?"translate3d("+a+",0)":""
o=o?"scale3d("+o+",1)":""
t.style.transform=a+" "+o
r!==void 0&&(t.style.opacity=String(r))}function M(t,e){if(e===void 0||e===1){t&=16777215
return`#${t.toString(16).padStart(6,"0")}`}{let i=(t&16711680)>>16
let l=(t&65280)>>8
let s=t&255
return`rgba(${i},${l},${s},${e})`}}function D(t){s=t}function T(t){document.addEventListener("DOMContentLoaded",t)}const I=Object.assign(a,{html:o,create:r,query:a,queryAll:h,append:u,prepend:N,empty:c,remove:d,listen:f,unlisten:g,animate:p,delay:m,stop:w,lerp:v,ease:x,easeIn:k,easeOut:b,easeInOut:y,transform:C,color:M,N$hNl:D,ready:T})
t.$.N$tFl=I
Object.defineProperty(I,"scaleFactor",{get:function(){return Math.ceil(window.devicePixelRatio||1)}})
Object.defineProperty(I,"eventHandler",{set:function(t){s=t},get:function(){return s}})})();(function(){"use strict"
const e=t.$.N$tFl
let i="_musictheory_net_"
let l=window.localStorage
let s=false
function n(t){l.removeItem(t)}function r(t,e){if(e===void 0){n(t)
return}l.setItem(t,JSON.stringify(e))
return e}function o(t){let e=l.getItem(t)
if(!e)return
try{return JSON.parse(e)}catch(t){return e||void 0}}try{r(i,i)
o(i)!=i&&(s=true)
n(i)}catch(t){s=true}e.store={enabled:!s,set:r,get:o,remove:n}})();(function(){"use strict"
const e=t.$.N$dn
let i=false
function l(){let t=null
try{t=document&&document.location&&document.location.href}catch(t){}return t}function s(){let t=null
try{t=navigator&&navigator.userAgent}catch(t){}return t}function n(){let t=null
try{window.parent&&window.parent.location&&window.parent.location!=window.location&&(t=window.parent.location.href)}catch(t){}return t}function r(){function t(t){let e=document.createElement("img")
e.src=t
return e.src}function e(i,l){if(!i)return
if(i.getAttribute){let e=i.getAttribute("src")||i.getAttribute("href")
e&&(e=e.indexOf("data:")==0?null:t(e))
e&&i.nodeName&&i.nodeName.toUpperCase()!="A"&&e.search("musictheory.net")==-1&&e.search("musictheory.local")==-1&&l.push(e)}if(i.hasChildNodes()){let t=i.childNodes
for(let i=0,s=t.length;i<s;i++)e(t[i],l)}}let i=[]
e(document.documentElement,i)
return i}function o(t){let i=null
try{i=window.localStorage.getItem("t")
if(!i||i.length>7){i=String(Math.random()*1048575|0)
window.localStorage.setItem("t",i)}}catch(t){}let o={uid:i?parseInt(i,10):0,build:{name:"Site",bundle:"net.musictheory.Site",version:"3032",uuid:"483f0b0f565247c090dacc04116ec159"},request:{url:l(),parent:n(),ua:s(),externals:r()}}
t.title&&(o["title"]=t.title)
t.message&&(o["message"]=t.message)
t.N$pNl&&(o["where"]=t.N$pNl)
t.log&&(o["log"]=t.log)
if(t.error){let i=t.error
if(i instanceof Error){o["error"]={name:i.name,message:i.message,string:i.toString()}
if(i.stack){let t=[]
try{for(let e of i.stack.split("\n")){let i=e.trim()
i&&t.push(i)}}catch(t){}o["error"]["stack"]=t}}else o["error"]={string:e.inspect(i)}}false
function a(t){if(!o["fallback"]){o["fallback"]=true
let t=new XMLHttpRequest
t.open("POST","/s/trace",true)
t.send(JSON.stringify(o))}}try{let t=new Worker("/vc/26/0/0e07728e4eb98a6eb1bfb60a0c5491dd8777cb99/traceworker.js")
t.onerror=function(e){a(e.error)
t.terminate()}
t.postMessage(JSON.stringify(o))}catch(t){a(t)}}function a(t,e,i){let l=new XMLHttpRequest
l.open("POST","/s/tally",true)
l.send(JSON.stringify({name:"vc",hash:e,value:i}))}const h={N$dNl:function(t,e,i){setTimeout(function(){a(t,e,i)},1)},trace:function(t){i&&setTimeout(function(){o(t)},1)},enable:function(){i=true}}
t.$.N$nFl=h})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,l=t.$.N$nFl
let s="beta"
let n="4.1"
let r=[]
let o=new Map
function a(t){r.push(t)}function h(t,e){o.set(t,e)}function $(t,e){let i=o.get(t)
i&&i(e)}function u(t,e){return["/","v26","/",t,"/",e].join("")}function N(){return i.store.enabled&&i.store.get(s)===n}function c(t){if(i.store.enabled)try{t?i.store.set(s,n):i.store.remove(s)}catch(t){}}function d(){false
let t=document.cookie.split(";")
for(let e=0,i=t.length;e<i;e++)if(t[e].match(/B=/))return
window.fetch("/s/b")}let f=window.open
function g(){try{f("/piano","PopUpPiano","width=829,height=262,popup")}catch(t){window.location.href="//www.musictheory.net/piano"}}i.ready(function(){let t=i("[data-musictheory-id]").getAttribute("data-musictheory-id")??""
let s=document.location.hash
false
i.eventHandler=t=>{t&&l.trace({error:t,N$pNl:"v"})}
l.enable()
try{for(let e of r)e(t)}catch(t){l.trace({error:t,N$pNl:"r"})
try{e.log(t)}catch(t){}}$(t,s)})
const p={N$vNl:a,N$mNl:h,N$gNl:$,N$yNl:u,N$W4:N,setBetaEnabled:c,N$bNl:g,N$wNl:d}
t.$.N$rFl=p})();(function(){"use strict"
const e=t.$.N$tFl
let i=null
let l=false
let s=false
let n=false
let r=false
let o=false
let a=false
let h=false
function $(){if(l)return
l=true
let t=navigator.userAgent
let e=/WebKit/.test(t)
let i=/Chrome\//.test(t)
let a=e&&/Apple.*Mobile.*Safari/.test(t)
o="ontouchstart"in document.documentElement
s=a&&/iPad.*Apple.*Safari/.test(t)||/iPad.*AppleWebKit/.test(t)
n=!s&&(a&&/(iPhone|iPod).*Apple.*Safari/.test(t)||/(iPhone|iPod).*AppleWebKit/.test(t))
let h=e&&!!/Safari\//.test(t)&&!i
let $=a||s||n
let u=e&&i&&/Mobile /.test(t)
r=$||u
!n&&h&&/OS X/.test(t)&&o&&(s=true)}function u(){$()
return s}function N(){$()
return n}function c(){$()
return r}function d(){return window.top!=window}function f(t){if(!i){i=e.create("meta",{name:"viewport"})
e.query("head").appendChild(i)}i.setAttribute("content",t)}function g(){f("width=device-width,initial-scale=1,shrink-to-fit=no,user-scalable=no")}function p(){if(!a){$()
let t=s||n
let e=navigator.userAgent
t||(t=/(iPad|iPhone|iPod).*AppleWebKit/.test(e))
if(!t){let i=e.match(/Android\s+([0-9.]+)/)
t=!!i&&parseFloat(i[1])>=1.5}t&&(t=o)
h=t}return h}const m={N$ENl:u,N$SNl:N,N$xNl:c,N$TNl:d,N$NNl:f,N$CNl:g,N$x5:p}
t.$.N$iFl=m})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$rFl,l=t.$.N$wn,s=t.$.N$gn
let n=null
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$oFl",["N$XNl",this.#t,"N$zNl",this.#e,"N$DNl",this.#i,"N$jNl",this.#l,"N$HNl",this.#s,"N$LNl",this.#n,"N$RNl",this.#r,"N$INl",this.#o,"N$ONl",this.#a])}#n=0
#a=null
#i=[]
#s=null
get N$HNl(){return this.#s}#l=null
get N$jNl(){return this.#l}#o=null
get N$INl(){return this.#o}#r=null
get N$RNl(){return this.#r}#e=0
get N$zNl(){return this.#e}#t=null
set N$XNl(e){this.#t=e
t.gs("N$XNl",e)}get N$XNl(){return this.#t}static#h=null
static get N$4t(){this.#h||(this.#h=new this)
return this.#h}static get N$JNl(){false
return false}N$KNl(e){true
{this.#n||(this.#n=window.top!=window?32:44)
let i=new t.$.N$uFl(t.n,"N$QNl",e)
i.N$LNl=this.#n
this.#r||(this.#r=[])
this.#r.push(i)
this.#s?.N$GNl(i)
return i}}N$YNl(t){location.href=t}N$ZNl(t,e){return i.N$yNl(t,e)}N$0Nl(e,i,l){let s=window.TenutoBridge?.getDebugReportObject()
s?.N$vZ&&(i=i?i+"\n\n"+s.N$vZ:s.N$vZ)
let r=new t.$.N$aFl(t.n,"N$5Nl",e,i,l)
s?.N$zrt&&r.N$1Nl(s.N$zrt)
n&&r.N$1Nl(n.N$Q)
r.send()}N$6Nl(){i.N$bNl()}N$3Nl(){true
{if(!this.#r)return
let e=this.#r[0]
let i=false
for(let t of this.#r){t.N$LNl=this.#n
t.N$7Nl||(i=true)}if(!i&&this.#r.length<3){let i=new t.$.N$uFl(t.n,"N$QNl",e?.N$2Nl)
i.N$LNl=this.#n
this.#s?.N$GNl(i)
this.#r.push(i)}}}N$9Nl(l){false
t.r=t=>{this.N$0Nl(null,null,t)}
t.$.N$fFl.N$8Nl(t=>{this.log("$D$8G$")
this.N$0Nl(null,null,t)})
e.eventHandler=t=>{if(t){this.log("$D$9G$")
this.N$0Nl(null,null,t)}}
window.addEventListener("error",t=>{let e=t.message
let i=t.error
if(e.match(/^Script error\.?$/))return
let l=[`$D$AG$${e}`,`$D$BG$${t.filename}:${t.lineno||0}:${t.colno||0}`]
if(i&&i.stack){l.push("","$D$CG$")
try{for(let t of i.stack.split("\n")){let e=t.trim()
e&&l.push(e)}}catch(t){}}this.log(l.join("\n"))})
let s=l.N$4Nl
s===void 0&&(s=true)
this.#l=l
this.#s=new t.$.N$lFl
this.#s.N$eCl("_t0a")
let n=document.body.classList
let r=l.N$tCl
if(r){n.add("_n0a")
let e=new t.$.N$cFl(t.n,"N$nCl","_r0a")
e.N$GNl(l.view)
this.#s.N$GNl(e)}else{n.add("_i0a")
window.top!=window?n.add("_s0a"):n.add("_o0a")
let t=l.view
t.N$eCl("_r0a")
this.#s.N$GNl(t)}if(l.N$rCl){let t=this.N$KNl(l.N$rCl)
t&&this.#s.N$GNl(t)}n.add("_u0a")
n.add("_a0a")
true
n.add("_f0a")
i.N$wNl()
false
false
false
l.N$iCl()
if(s){let e=new t.$.N$hFl
e.N$eCl("_d0a")
e.title=l.title
this.#o=e
l.N$sCl&&l.N$sCl(e)
this.#a=new t.$.N$cFl(t.n,"N$nCl","_v0a")
this.#a.N$GNl(e)
this.#s.N$GNl(this.#a)}l.start()
this.N$oCl()
e.listen(window,"resize",()=>this.N$oCl())}N$oCl(){let t=Math.max(document.documentElement.clientWidth,window.innerWidth||0)
let e=44
let i=new s(0,0,t,e)
this.#o&&(this.#o.frame=i)
for(let t of this.#i)t.N$kNl()}N$uCl(t){this.#i.push(t)}get N$aCl(){true
if(t.$.N$pFl.N$xNl)return screen.width>=600&&screen.height>=600?2:1
return 0}N$fCl(){true
{let t=Math.max(document.documentElement.clientHeight,window.innerHeight||0)
let e=644-t
e<1&&(e=0)
let i=function(t){let i=0
if(t>e){i=e
e=0}else{i=t
e-=t}return i}
let l=0
let s=0
l+=i(12)
s+=i(12)
l+=i(20)
let n=66-l
let r=44-s
document.body.style.paddingTop=n+"px"
if(this.#n!=r){this.#n=r
this.N$3Nl()}}}set N$zNl(t){false}N$u3(t,e){false}log(t){n||(n=new l)
n.log(t)}}t.$.N$sFl=r})();(function(){"use strict"
const e=t.$.N$dn
t.$.N$Pn,t.$.N$Mn
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$vFl",["N$hCl",this.#$,"N$lCl",this.#u])}#u=new Set
#$=null
set N$hCl(e){this.#$=e
t.gs("N$hCl",e)}get N$hCl(){return this.#$}N$dCl(){for(let t of this.#u)t.N$vCl()}N$mCl(){for(let t of this.#u)t.N$gCl()}N$yCl(){for(let t of this.#u)t.N$bCl()}N$wCl(){for(let t of this.#u)t.N$ECl()}N$SCl(t){for(let e of this.#u)e.N$xCl(t)}N$TCl(t){for(let e of this.#u)e.N$NCl(t)}N$CCl(t){e.assert(t)
this.#u.add(t)}N$kCl(t){this.#u.delete(t)}N$LCl(t,e){}N$ACl(t,e){}stop(){}}t.$.N$dFl=i})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$sFl,l=(t.$.N$dFl,t.$.N$Pn)
t.$.N$Mn
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$gFl",["N$UCl",this.#N,"N$hCl",this.#$,"error",this.#c,"N$BQ",this.#d,"N$PCl",this.#f,"N$VCl",this.#g,"platform",this.#p,"N$qCl",this.#m,"N$BCl",this.#w,"N$FCl",this.#v,"state",this.#x])}#p=null
#$=null
#f=[]
#w=0
#v=0
#m=0
#N=[]
#d=null
#c=0
get error(){return this.#c}#x=0
get state(){return this.#x}#g=0
get N$VCl(){return this.#g}init(){let e=t.$.N$pFl.N$KCl
let i=!!window.WebAssembly
if(e&&i){this.#p=t.$.N$yFl.N$4t
this.#p.N$CCl(this)}else e?setTimeout(()=>{this.N$xCl(9)},0):setTimeout(()=>{this.N$xCl(8)},0)}N$QCl(){if(!this.#d)return
let t=this.#d.type
let e={0:["/vc/26/0/ab7f3fa3ff988db7f7a7fb941879761ccf104439/i0.ins","/vc/26/0/ab7f3fa3ff988db7f7a7fb941879761ccf104439/i0.xins","/vc/26/0/16a9dbaa1343ec7919ffb8ee516c452ba2c29835/i0.js"],1:["/vc/26/0/0daa9bf48a2438747332e86af81f5fcc02ead47f/i1.ins","/vc/26/0/0daa9bf48a2438747332e86af81f5fcc02ead47f/i1.xins","/vc/26/0/6af84ba79b98682c49f7a8056d5e90ce5a8d0d7c/i1.js"],2:["/vc/26/0/b61116e1955d75c5cf646a8e8176d6e75d4c1e09/i2.ins","/vc/26/0/b61116e1955d75c5cf646a8e8176d6e75d4c1e09/i2.xins","/vc/26/0/7b41ece39233cae392a1192cf72c1c143a1d1445/i2.js"],5:["/vc/26/0/34351d4576c8f9cc222a12f5029561ba1a9c5071/i5.ins","/vc/26/0/34351d4576c8f9cc222a12f5029561ba1a9c5071/i5.xins","/vc/26/0/e9e3df759768a05dc93bbf99a0b70ef77281ddfc/i5.js"],6:["/vc/26/0/619e77feae3fbccd15247471c9d5c03091769861/i6.ins","/vc/26/0/619e77feae3fbccd15247471c9d5c03091769861/i6.xins","/vc/26/0/178309652b35ec08c72cb6d0bb25f77cc8cdab89/i6.js"],10:["/vc/26/0/b0cfdeb4797ac951104dcf209861c062e34fb925/i10.ins","/vc/26/0/b0cfdeb4797ac951104dcf209861c062e34fb925/i10.xins","/vc/26/0/c0354d77f3fe3d36c3d8fb9c19eca0b3578a9c0d/i10.js"],11:["/vc/26/0/8a7b29699ead26d2dd8bb1169ae86113e7a142d9/i11.ins","/vc/26/0/8a7b29699ead26d2dd8bb1169ae86113e7a142d9/i11.xins","/vc/26/0/e1b0d3195e5fffd5d7698fce9606216b65b8a1b8/i11.js"],12:["/vc/26/0/2514aea7e6cf8523920fd68f5c4de85e56689308/i12.ins","/vc/26/0/2514aea7e6cf8523920fd68f5c4de85e56689308/i12.xins","/vc/26/0/dd9f94b8e03a7ec64d75ae486b7ddb5c1acd4a3d/i12.js"],13:["/vc/26/0/1ea3770dc636bb5ea046d00047dee8b32e73cd66/i13.ins","/vc/26/0/1ea3770dc636bb5ea046d00047dee8b32e73cd66/i13.xins","/vc/26/0/14fa6d9a049a888eed8b696a1c8f7b1717bd4c2a/i13.js"],14:["/vc/26/0/135965fa760eea960d5ff35d900d465ac128d3cc/i14.ins","/vc/26/0/135965fa760eea960d5ff35d900d465ac128d3cc/i14.xins","/vc/26/0/a57512e2503e6841a3c533b638a4269e38a7d274/i14.js"],15:["/vc/26/0/7ae32025b187e4ac87fecc973846e3adc37a8bfe/i15.ins","/vc/26/0/7ae32025b187e4ac87fecc973846e3adc37a8bfe/i15.xins","/vc/26/0/e1df57741f1f7b90bb8d6eed5e5094fd659bc2fa/i15.js"],16:["/vc/26/0/8abf08ad51d42781ad97939cf3f9f1d2ea7b428f/i16.ins","/vc/26/0/8abf08ad51d42781ad97939cf3f9f1d2ea7b428f/i16.xins","/vc/26/0/75e43a7d7ae92f51eeeaebcf723be93830a4c6f3/i16.js"],17:["/vc/26/0/e041dfe1bb63fcd84f1d27a1b3725f7aea2dc646/i17.ins","/vc/26/0/e041dfe1bb63fcd84f1d27a1b3725f7aea2dc646/i17.xins","/vc/26/0/effcf499b04460f90a95c0a0358e66f7600fff83/i17.js"],18:["/vc/26/0/286a1355d04f4ccae3dafc9dfe29017d8b04c1b9/i18.ins","/vc/26/0/286a1355d04f4ccae3dafc9dfe29017d8b04c1b9/i18.xins","/vc/26/0/6ecb722d70b80022a998e990fa144e5e36f92c59/i18.js"],19:["/vc/26/0/75fd6907ecbccdf3c312c6d8030881adc42bbf09/i19.ins","/vc/26/0/75fd6907ecbccdf3c312c6d8030881adc42bbf09/i19.xins","/vc/26/0/f6412744301c6e97739a205105dd027480f86102/i19.js"],20:["/vc/26/0/7912bff79a10db90eadc4662e2755db380eba283/i20.ins","/vc/26/0/7912bff79a10db90eadc4662e2755db380eba283/i20.xins","/vc/26/0/ea757d0c44105e3b3d72eec033055341a1b182b8/i20.js"],21:["/vc/26/0/19ddcba97f0beca975f09238b914e9dcf644c312/i21.ins","/vc/26/0/19ddcba97f0beca975f09238b914e9dcf644c312/i21.xins","/vc/26/0/4bbc9f1f35ed87c021d3410cea49c8eb6030194d/i21.js"],22:["/vc/26/0/2618dd2a1e964de1fe8174c8182870b88a870391/i22.ins","/vc/26/0/2618dd2a1e964de1fe8174c8182870b88a870391/i22.xins","/vc/26/0/283a102c4ba3bb54407ea693dc16e3c09012ac08/i22.js"],23:["/vc/26/0/84e5842964c2d0115001e3b26794e7704f26b0d5/i23.ins","/vc/26/0/84e5842964c2d0115001e3b26794e7704f26b0d5/i23.xins","/vc/26/0/33b8d52ba4bc579b9c045bfa3129486f677fcab3/i23.js"],24:["/vc/26/0/5aebef5b5a61238f5975b1c6554179ae1d4cf9ae/i24.ins","/vc/26/0/5aebef5b5a61238f5975b1c6554179ae1d4cf9ae/i24.xins","/vc/26/0/56c0bbff2f78ec46c42e00a09a83c89e6e01995a/i24.js"],25:["/vc/26/0/ced607aaa32994399f06454695823c475b79b493/i25.ins","/vc/26/0/ced607aaa32994399f06454695823c475b79b493/i25.xins","/vc/26/0/b04bb3636b0dfd44467278b2fd700bb9236cc9f0/i25.js"],26:["/vc/26/0/5068adb2711fc701d5ee5d09a95dcbe76026a743/i26.ins","/vc/26/0/5068adb2711fc701d5ee5d09a95dcbe76026a743/i26.xins","/vc/26/0/e7db2ec7152ea2d2eed8cadaded5066dcb0ebaeb/i26.js"],27:["/vc/26/0/0f969e9bae0a467b45ffbeb5803da28d05b9d97e/i27.ins","/vc/26/0/0f969e9bae0a467b45ffbeb5803da28d05b9d97e/i27.xins","/vc/26/0/dc9660b399d81661f9c29d1ed86a73166e093b20/i27.js"],28:["/vc/26/0/1fe084f2c42ad57c90bc9068f95cf4399dee0c7e/i28.ins","/vc/26/0/1fe084f2c42ad57c90bc9068f95cf4399dee0c7e/i28.xins","/vc/26/0/a79c7c4c50f48744c794afe83feb414e1f54ed0d/i28.js"],29:["/vc/26/0/e4537de4893aa0bd9224580dc9ec79058536390f/i29.ins","/vc/26/0/e4537de4893aa0bd9224580dc9ec79058536390f/i29.xins","/vc/26/0/f49ac9ff681f6a9083c0666bf956a70a9f3fe8cf/i29.js"],100:["/vc/26/0/da65296b4ffbb7d7476cc009396ec09be6d9cca5/i100.ins","/vc/26/0/da65296b4ffbb7d7476cc009396ec09be6d9cca5/i100.xins","/vc/26/0/a2cdc898108ba25381be16d83e401fab6e199172/i100.js"],102:["/vc/26/0/e19bc1e1685287d10b9fae62312d9f192e335253/i102.ins","/vc/26/0/e19bc1e1685287d10b9fae62312d9f192e335253/i102.xins","/vc/26/0/63b583d8a9d21ed575a939a58a6e6aa6ebc69319/i102.js"]}[t]
this.#p?.N$LCl(this.#d,e)}N$GCl(t,e,i,l){let s=t!=this.#x||l
this.#x=t
this.#c=e
this.#g=i
if(s)for(let t of this.#f)t.N$OCl?.(this)}N$YCl(){let t=(Date.now()-this.#v)/1e3
if(this.#m<this.#N.length){let e=this.#N[this.#m]
if(t>=e.N$35){for(let t of this.#f)t.N$MCl?.(this,this.#m,e.d)
this.#m++}}}N$vCl(){this.#x<2&&this.N$GCl(2,0,0,false)
this.#d&&this.N$QCl()}N$xCl(t){this.N$GCl(1,t,0,this.#c!=t)
n.N$4t.N$ZCl(t)}N$NCl(t){this.N$GCl(3,0,t,true)}N$gCl(){this.N$GCl(4,0,1,true)
this.#$&&this.N$ACl(this.#$,true)}N$bCl(){if(this.#p?.N$hCl==this.#$){this.#v=Date.now()
this.#m=0
this.#w&&clearInterval(this.#w)
this.#w=setInterval(()=>{this.N$YCl()})
this.N$GCl(5,0,1,false)}}N$ECl(){if(this.#w){clearInterval(this.#w)
this.#w=0}this.N$GCl(4,0,1,false)}N$0Cl(){if(this.#x<4)return
if(!this.#$)return
this.N$GCl(4,0,1,false)
this.#p?.N$ACl(this.#$,true)}N$5Cl(e){if(!this.#d||this.#d.type!=e){this.#$=null
this.#d=new l(t.n,"N$Xt",e)
this.#x>=2&&this.N$QCl()}}N$1Cl(t){this.N$ACl(t,false)}N$ACl(t,e){if(this.#$!=t){let e=new Map
for(let i of t.N$Ft){let t=i.N$Nt
let l=i.duration
let s=Math.floor(t*1e3)
let n=e.get(s)??null
e.set(s,{N$35:s/1e3,d:n?Math.max(l,n.d):l})}this.#N=Array.from(e.values()).sort((t,e)=>t.N$35-e.N$35)}this.#$=t
if(!this.#$)return
if(this.#x<4)return
this.N$GCl(4,0,1,false)
this.#p?.N$ACl(t,e)}stop(){this.#p?.stop()
this.#w&&clearInterval(this.#w)
this.#w=0}addListener(t){this.#f.push(t)}removeListener(t){this.#f.length&&(this.#f=e.without(this.#f,t))}get duration(){return this.#$?.N$Bt??0}get N$Pt(){return this.#$?.N$Pt??0}}t.$.N$mFl=s
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$wFl",["N$6Cl",this.#k,"N$7Cl",this.#b])}#k=null
#b=""
static#h=null
static get N$4t(){this.#h||(this.#h=new this)
return this.#h}N$ZCl(e){if(this.#k)return
let i=null
this.#b="/faq#exercise-audio"
e==2?i="A firewall or filter blocked the audio file.":e==3?i="The audio file download was interrupted.":e==6?i="Your web browser could not decode the audio file.":e==7?i="The audio file download was corrupted.":e==8?i="The Web Audio API is blocked or disabled.":e==9?i="WebAssembly is blocked or disabled.":e&&(i="The audio system encountered an error.")
if(!i)return
this.#k=new t.$.N$EFl(t.n,"N$9Cl",this,"Unable to Play Audio",i,"OK",null,this.#b?["View Help"]:null)
this.#k.N$8Cl(true)}N$4Cl(t,e){if(t==this.#k){e!=t.N$ekl&&i.N$4t.N$YNl(this.#b)
t.delegate=null
this.#k=null}}}t.$.N$bFl=n})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$iFl
let l=null
class s{constructor(...e){t.i(this,...e)}static get N$ENl(){return i.N$ENl()}static get N$SNl(){return i.N$SNl()}static get N$xNl(){return i.N$xNl()}static N$tkl(t){i.N$NNl(t)}static N$CNl(){i.N$CNl()}static get N$x5(){return i.N$x5()}static get N$KCl(){try{let t=this.N$nkl
if(!t||!e.isFunction(t.createDynamicsCompressor))return false
let i=t.createBufferSource()
if(!i||!i.playbackRate||!e.isFunction(i.start)||!e.isFunction(i.stop)||!e.isFunction(i.connect))return false
let l=t.createDynamicsCompressor()
if(!l||!l.threshold||!l.knee||!l.ratio||!l.attack||!e.isFunction(l.connect))return false
let s=t.createGain()
if(!s||!e.isFunction(s.connect))return false
if(!t.destination)return false
let n=document.createElement("audio")
if(n&&e.isFunction(n.canPlayType)&&!n.canPlayType("audio/mpeg;"))return false}catch(t){return false}return true}static get N$nkl(){if(!l)try{let t=window.AudioContext
t||(t=window.webkitAudioContext)
l=t?new t:null}catch(t){}return l}}t.$.N$pFl=s})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}static N$rkl(t){if(t==10)return"Return"
if(t==13)return"Enter"
if(t==27)return"Escape"
if(t==32)return"Space"
if(t==37)return"Left"
if(t==38)return"Up"
if(t==39)return"Right"
if(t==40)return"Down"
if(t==46)return"Delete"
if(t==8)return"Backspace"
return String.fromCharCode(t)}static N$ikl(t){return t>=37&&t<=40}static N$skl(t){return t>=48&&t<=57}static N$okl(t){return t-48}}t.$.N$SFl=e})();(function(){"use strict"
t.$.N$Cn
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$TFl",["N$PCl",this.#f])}#f=new Set
static#h=null
static get N$4t(){this.#h||(this.#h=new this)
return this.#h}init(){navigator.requestMIDIAccess&&navigator.requestMIDIAccess().then(t=>{t.inputs.forEach(t=>{t.onmidimessage=t=>{if(t.data&&t.data.length){let e=t.data
this.N$akl(e)}}})})}N$akl(t){if((t[0]&240)==144){let e=t[1]||0
let i=t[2]||0
if(e&&i)for(let t of this.#f)t.N$ukl(this,e)}}addListener(t){this.#f.add(t)}removeListener(t){this.#f.delete(t)}}t.$.N$xFl=e})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$sFl
let l=[]
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$CFl",["N$Ekl",this.#y,"N$bkl",this.#C,"N$fkl",this.#M,"N$vkl",this.#D,"N$gkl",this.#T,"N$ckl",this.#I,"N$pkl",this.#A])}#M
#I
#A
#D
#T
get N$gkl(){return this.#T}#C
get N$bkl(){return this.#C}#y=false
get N$Ekl(){return this.#y}static N$xkl(){return l.length>0}N$Tkl(e,s){let n=new t.$.N$cFl(t.n,"N$nCl","_y0a")
let r=new t.$.N$cFl(t.n,"N$nCl","_b0a")
this.#T=e
this.#C=s
i.N$4t.N$aCl!=1&&n.N$eCl("_w0a")
let o=r.N$Nkl
let a=n.N$Nkl
document.body.appendChild(o)
document.body.appendChild(a)
this.#A=new t.$.N$kFl(t.n,"N$Ckl",o,1,this)
this.#D=new t.$.N$kFl(t.n,"N$Ckl",a,1,this)
let h=t.$.N$LFl.N$4t
h.N$kkl(o)
h.N$kkl(a)
this.#I=r
this.#M=n
l.push(this)
document.body.classList.add("_x0a")
this.#M.N$GNl(this.#T)}set N$Ekl(t){this.#y=t
let e="_k0a"
this.#M.N$Lkl(e,t)
this.#I.N$Lkl(e,t)}get N$Akl(){return this.#I.style}N$Okl(t){return true}N$Mkl(t){}N$Dkl(t){t.isActive&&this.#C?.(this)}end(){let i=this.#I.N$Nkl
let s=this.#M.N$Nkl
i.parentNode&&i.parentNode.removeChild(i)
s.parentNode&&s.parentNode.removeChild(s)
l=e.without(l,this)
l.length==0&&document.body.classList.remove("_x0a")
t.$.N$AFl.N$4t.N$Pkl("ModalSessionDidEndNotification")}}t.$.N$NFl=s})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,l=t.$.N$Bn,s=t.$.N$jn
function n(t){let e=new r
e.N$tn=t
l.N$4t.N$en(e)
return e.N$Hkl}t.$.N$OFl=n
class r extends s{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$DFl",["N$Wkl",this.#L,"N$Bkl",this.#S,"N$Ukl",this.#V,"N$Hkl",this.#E,"N$Fkl",this.#B,"N$qkl",this.#F])}#S=[]
#B=null
#F=0
#V=false
set N$Ukl(e){this.#V=e
t.gs("N$Ukl",e)}get N$Ukl(){return this.#V}#L=0
set N$Wkl(e){this.#L=e
t.gs("N$Wkl",e)}get N$Wkl(){return this.#L}#E=null
N$Jkl(){if(!this.#B)return
let t=i.create("span",null,this.#B)
let l=this.#F
l&1&&(t.style.fontWeight="bold")
l&2&&(t.style.fontStyle="italic")
l&4&&(t=i.create("sup",null,[t]))
l&8&&(t=i.create("sub",null,[t]))
l&32768&&t.classList.add("use-theory-font")
l&65536&&t.classList.add("invalid")
let s=e.last(this.#S)
s&&s.appendChild(t)
this.#B=null}N$Kkl(t,l){e.assert(this.#E)
let s=i.create("span",{class:t})
this.#S.push(s)
l()
this.N$Jkl()
let n=this.#S.pop()
n&&this.#E.appendChild(n)}N$Qkl(t,e){e!=this.#F&&this.N$Jkl()
this.#B?this.#B+=t:this.#B=t
this.#F=e}N$Gkl(t){if(t==-4)return"bbbb"
if(t==-3)return"bbb"
if(t==-2)return"bb"
if(t==-1)return"b"
if(t==0)return"n"
if(t==1)return"#"
if(t==2)return"x"
if(t==3)return"#x"
if(t==4)return"xx"
let e=""
if(t<-4||t>4){let i=t
while(i-- >0)e+="#"
i=t
while(i++<0)e+="b"}return e}N$cn(){this.#E=i.create("span",{class:"MusicType"})
this.#S=[this.#E]}N$nn(t,e){this.N$Qkl(t,e)}N$ln(t,e,i,l){this.N$fn(t,e,i,l,void 0)}N$fn(t,e,i,l,s){this.N$Kkl("MusicType-note",()=>{let e=l?65536:0
let n=this.#V?32768:0
this.N$Qkl(t,n|e)
if(i!=0){let t=i
this.N$Qkl(this.N$Gkl(t),32768|e)}s!==void 0&&s!==null&&this.N$Qkl(""+s,4|e)})}N$on(t){this.N$Qkl(this.N$Gkl(t),32768)}N$in(t,e){this.N$Kkl("MusicType-lone-quality-and-number",()=>{t=="h"&&(t=String.fromCharCode(248))
this.N$Qkl(t,32768)
this.N$Qkl(""+e,0)})}N$sn(t,e){t=="h"&&(t=String.fromCharCode(248))
this.N$Qkl(t,e|32768)}N$un(t,e){this.N$Kkl("MusicType-scale-degree",()=>{let i=""
e!=1&&e!=-1||(i+=this.N$Gkl(e))
i+="^"+t
this.N$Qkl(i,32768)})}N$rn(t){t=="up"?this.N$Qkl(String.fromCharCode(8593),32768):t=="down"?this.N$Qkl(String.fromCharCode(8595),32768):t=="blank"&&this.N$Qkl("__",32768)}N$an(t,e,i,l,s){this.N$Kkl("MusicType-roman-numeral",()=>{e!=-100&&this.N$Qkl(this.N$Gkl(e),32768)
let n=this.#V?32768:0
this.N$Qkl(t,n)
if(i){i=="h"&&(i=String.fromCharCode(248))
this.N$Qkl(i,32772)}s&&this.N$Qkl(""+s,32776)
l&&this.N$Qkl(""+l,32772)})}get N$Hkl(){e.assert(this.#E)
this.#B&&this.N$Jkl()
return this.#E}}t.$.N$MFl=r})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$HFl",["N$1kl",this.#P,"N$0kl",this.#O,"title",this.#H,"N$Ykl",this.#j])}#j=null
set N$Ykl(e){this.#j=e
t.gs("N$Ykl",e)}get N$Ykl(){return this.#j}#O=null
set N$0kl(e){this.#O=e
t.gs("N$0kl",e)}get N$0kl(){return this.#O}#H=null
get title(){return this.#H}#P=false
get N$1kl(){return this.#P}set N$1kl(t){if(this.#P!=t){this.#P=t
this.#O?.N$3kl(this)}}set title(t){if(this.#H!=t){this.#H=t
this.#O?.N$3kl(this)}}}t.$.N$PFl=e})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$jFl",["name",this.#R,"object",this.#G])}#R
get name(){return this.#R}#G
get object(){return this.#G}N$2kl(t,e){this.#R=t
this.#G=e}}t.$.N$BFl=e})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$FFl",["N$9kl",this.#W])}#W=new Map
static#h=null
static get N$4t(){this.#h||(this.#h=new this)
return this.#h}N$4kl(t,e){let i=this.#W.get(t)
i?i.push(e):this.#W.set(t,[e])}N$Pkl(t){let e=this.#W.get(t)
if(e)for(let t of e)t()}}t.$.N$AFl=e})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$vn
let l=null
let s=null
let n=null
let r=0
let o=false
function a(){if(r){clearTimeout(r)
r=0}s=null}function h(t,e){a()
n&&(r=setTimeout(function(){n?.(t,e)},500))}function $(t){a()
n?.(new i(t.pageX,t.pageY),false)
t.stopPropagation()
t.preventDefault()}function u(t){if(t==s)return
let e=t.touches.length>0?t.touches[0]:null
if(!e)return
h(new i(e.pageX,e.pageY),true)}function N(t){if(t==s)return
h(new i(t.pageX,t.pageY),false)}class c{constructor(...e){t.i(this,...e)}static get N$4t(){l||(l=new this)
return l}N$kkl(t){e.listen(t,"contextmenu",t=>{t.stopPropagation()
t.preventDefault()})
e.listen(t,"touchstart",t=>{s=t})
e.listen(t,"mousedown",t=>{s=t})}set N$ctt(t){let e=document.documentElement
if(n){e.removeEventListener("contextmenu",$,false)
e.removeEventListener("touchstart",u,false)
e.removeEventListener("mousedown",N,false)}n=t
if(n){if(!o){e.addEventListener("contextmenu",a,true)
e.addEventListener("touchstart",a,true)
e.addEventListener("touchcancel",a,true)
e.addEventListener("touchend",a,true)
e.addEventListener("mousedown",a,true)
e.addEventListener("mouseup",a,true)
o=true}e.addEventListener("contextmenu",$,false)
e.addEventListener("touchstart",u,false)
e.addEventListener("mousedown",N,false)}}get N$ctt(){return n}}t.$.N$LFl=c})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$qFl",["action",this.#_,"buttons",this.#z,"N$eLl",this.#Q,"N$rLl",this.#q])}#Q=null
get N$eLl(){return this.#Q}#z=[]
get buttons(){return this.#z}#q=0
get N$rLl(){return this.#q}#_=null
set action(e){this.#_=e
t.gs("action",e)}get action(){return this.#_}init(){this.#z=[]}N$oLl(e,i,l){let s=new t.$.N$RFl
s.tag=l
s.title=e
s.N$e1=i
s.action=()=>{this.N$uLl(s)
this.#_?.()}
this.#z.push(s)
return s}N$aLl(t,e){return this.N$oLl(t,null,e)}N$fLl(t){return this.#z.find(e=>e.tag==t)??null}N$lLl(t){return!!this.N$fLl(t)}N$cLl(t){let e=this.N$fLl(t)
if(!e)throw new Error(`$D$DG$${t}`)
return e}N$uLl(t){for(let t of this.#z)t.N$78=false
t.N$78=true
this.#Q=t
this.#q=t.tag}N$hLl(t){let e=this.N$cLl(t)
e&&this.N$uLl(e)}}t.$.N$IFl=e})();(function(){"use strict"
t.$.N$dn,t.$.N$cut
const e=t.$.N$nFl
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$UFl",["N$Q",this.#X,"error",this.#c,"message",this.#U,"title",this.#H])}#X=[]
#H=null
get title(){return this.#H}#U=null
get message(){return this.#U}#c=null
get error(){return this.#c}N$5Nl(t,e,i){this.#H=t
this.#U=e
this.#c=i}N$vLl(){let t=1/0
let e=this.#X
e.sort(function(t,e){return t.N$R==e.N$R?t.N$q-e.N$q:t.N$R-e.N$R})
for(let i of e){let e=i.N$R
e<t&&(t=e)}let i=e.map(e=>{let i=e.N$R-t
let l=Math.floor(i/6e4)
let s=i%6e4/1e3
return"+"+l+":"+(s<10?"0":"")+s.toFixed(2)+" "+e.s}).join("\n")
return i}N$1Nl(t){t.length&&(this.#X=this.#X.concat(t))}send(){let t=["Log:",this.N$vLl(),""].join("\n")
e.trace({title:this.#H,message:this.#U,error:this.#c,log:t,N$pNl:"a"})}}t.$.N$aFl=i})();(function(){"use strict"
function e(t,e){let i=t.length
let l=0,s=0
let n=0
while(i--)n+=t[l++]*e[s++]
return n}function i(t){let e=0
for(let i=0;i<t.length;i++){let l=t[i]
e+=l*l}return Math.sqrt(e)}function l(t,e){let i=[]
for(let l=0;l<t;l++){let t=[]
for(let i=0;i<e;i++)t[i]=0
i[l]=t}return i}function s(t,s,n){let r=[]
let o=t.length
let a=l(n,o)
for(let e=0;e<o;e++){a[0][e]=1
for(let i=1;i<n;i++)a[i][e]=a[i-1][e]*t[e]}let h=l(n,o)
let $=l(n,n)
for(let t=0;t<n;t++){for(let e=0;e<o;e++)h[t][e]=a[t][e]
for(let i=0;i<t;i++){let l=e(h[t],h[i])
for(let e=0;e<o;e++)h[t][e]-=l*h[i][e]}let l=i(h[t])
if(l<1e-6)return null
let s=1/l
for(let e=0;e<o;e++)h[t][e]*=s
for(let i=0;i<n;i++)$[t][i]=i<t?0:e(h[t],a[i])}for(let t=n;t--!=0;){r[t]=e(h[t],s)
for(let e=n-1;e>t;e--)r[t]-=$[t][e]*r[e]
r[t]/=$[t][t]}return r}class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$WFl",["N$gLl",this.#J,"data",this.#Y])}#Y=[]
#J=0
clear(){this.#Y=[]
this.#J=0}N$bLl(t){this.#Y[this.#J++]=[Date.now(),t]
this.#J>20&&(this.#J=0)}get N$wLl(){if(!this.#Y.length)return 0
this.#Y.sort(function(t,e){return e[0]-t[0]})
let t=[]
let e=[]
let i=this.#Y[0][0]
for(let l=0;l<this.#Y.length;l++){let s=i-this.#Y[l][0]
if(s<200){t.push(s*.001)
e.push(this.#Y[l][1])}}if(t.length<3)return 0
let l=s(t,e,3)
return l?l[1]:0}}t.$.N$zFl=n})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$sFl
t.$.N$Cn
function l(t){i.N$4t.log(t)}function s(t){if(!t)return"null"
return[t.sampleRate,t.length,t.duration,t.numberOfChannels].join(", ")}function n(t,e,i){if(window.Worker){let l=new Worker("/vc/26/0/e72e43d3492f23a6f17b11c184a1b57aba6863ff/mp3worker.js")
l.onmessage=function(e){let l=e.data
let s=l.N$ELl
let n=null
if(s&&l.sampleRate){n=t.createBuffer(s.length,s[0].length,l.sampleRate)
for(let t=0;t<l.N$ELl.length;t++)n.getChannelData(t).set(l.N$ELl[t])}i(n)}
l.postMessage(e)}}class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$VFl",["N$OLl",this.#Z,"N$ctt",this.#K,"error",this.#c,"N$kLl",this.#tt,"N$NLl",this.#et,"N$VCl",this.#g,"path",this.#it,"request",this.#lt,"N$DLl",this.#st,"N$xLl",this.#nt,"state",this.#x])}#lt=null
#nt=new Map
#et=0
#tt=0
#it
get path(){return this.#it}#Z
get N$OLl(){return this.#Z}#st=null
get N$DLl(){return this.#st}#K=null
set N$ctt(e){this.#K=e
t.gs("N$ctt",e)}get N$ctt(){return this.#K}#x=0
get state(){return this.#x}#g=0
get N$VCl(){return this.#g}#c=0
get error(){return this.#c}N$HLl(t,e){this.#it=t
this.#Z=e
l(`$D$EG$${t}`)}N$BLl(){this.#x=3
this.#g=1
this.#K?.()}N$jLl(t){this.#x=1
this.#g=t
this.#K?.()}N$FLl(t){this.#x=2
this.#c=t
this.#K?.()}N$ILl(t,e){let i=t.getChannelData(0)
for(let s=0,n=i.length;s<n;s++)if(i[s]>.5){let i=s/t.sampleRate
let n=26/44100
l(`$D$FG$${i}`)
return e+(i-n)}l("$D$GG$")
return 0}N$qLl(t,e,l){const s=s=>{window.Worker?n(this.#Z,t,t=>{if(t){i.N$4t.N$0Nl("Decode Recovery",null,s)
e(t)}else l(6)}):l(6)}
false
true
this.#Z.decodeAudioData(t,t=>{t?e(t):s(null)},s)}N$RLl(t){let e=new Uint8Array(t)
function i(t){if(t>=97&&t<=102)return t-87
if(t>=48&&t<58)return t-48
return 0}let l=0
for(let t=1;t<e.length;){if(e[t++]==34)break
l++}l/=2
let s=new ArrayBuffer(l)
let n=new Uint8Array(s)
let r=0
for(let t=1;t<e.length-1;){let l=e[t++]
let s=e[t++]
if(l==34||s==34)break
n[r++]=(i(l)<<4)+i(s)}return s}N$ULl(t,e,i){let l=new DataView(t)
if(l.getUint8(0)==34){let e=this.N$RLl(t)
if(e){t=e
l=new DataView(t)}}let s=[18766,1,0,0,65500,32768,170]
let n=0
function r(t){return l.getUint8(t)}function o(t){return l.getUint16(t)}function a(t){return l.getUint32(t)}function h(t,e){return l.setUint8(t,e)}function $(t,e){return l.setUint16(t,e)}function u(){function t(){let t=o(n)
n+=2
return t}function u(){return r(n++)}function N(){let t=a(n)
n+=4
return t}function c(t,e){let i=1,s=0
let n=new Uint8Array(l.buffer)
for(let l=t;l<e;l++){i=(i+n[l])%65521
s=(s+i)%65521}return[s,i]}function d(){let e=t()
let i=N()
let a=[t(),t()]
let u=n
let d=n+i
if(e<=s[4]||i>l.buffer.byteLength-u)return null
while(n<d){let t=o(n)
$(n,e)
if(t&s[5]){t&=s[5]-1
for(let e=n+2,i=n+t;e<i;e++)h(e,r(e)^s[6])}n+=t}let f=c(u,d)
if(a[0]==f[0]&&a[1]==f[1])return l.buffer.slice(u,d)
return null}let f=true
f=f&&t()==s[0]
f=f&&u()==s[1]
if(!f){i(7)
return}u()
let g=u()
let p=u()
let m=u()
let w=u()
N()
let v=N()
let x=w==3||w==4
if(!f){i()
return}let k=d()
let b=x&&k&&d()
!k||x&&!b?i(7):e(g,p,m,v,k,b)}u()}N$zLl(){let e=false
let i=false
let n=this.#lt&&this.#lt.response
let r=n&&n.byteLength<8192
l(`$D$HG$${n?n.byteLength:0}`)
if(!n||r||false){this.N$FLl(2)
return}this.N$ULl(n,(n,r,o,a,h,$)=>{let u=null
let N=null
l("$D$IG$"+[n,r,o,a,h?h.toString():"?",h?h.byteLength:"?",$?$.toString():"?",$?$.byteLength:"?"].join(", "))
const c=()=>{if(!u||!N)return
try{let t=u
let e=this.N$ILl(t,.05)
let i=Math.floor(e*t.sampleRate)
let l=this.#Z.createBuffer(N.numberOfChannels,t.length-i,t.sampleRate)
for(let e=0;e<N.numberOfChannels;e++){let s=t.getChannelData(0)
let n=l.getChannelData(e)
for(let e=i,l=0,r=t.length;e<r;e++)n[l++]=s[e]}this.#st=l}catch(t){t instanceof Error&&l(`$D$JG$${t.toString()}`)}e=true}
const d=()=>{if(!N)return
let e=this.N$ILl(N,.1)
let l=0
this.#et=n
this.#tt=r
this.#nt=new Map
for(let i=n;i<=r;i+=o){let s=e+l/44100
let n=new t.$.N$JFl(t.n,"N$WLl",i,N,s,1)
this.#nt.set(i,n)
l+=a}i=true}
const f=()=>{if(!N)return
if(!u&&!e)return
u&&c()
d()
e&&i&&this.N$BLl()}
$?this.N$qLl($,t=>{l(`$D$KG$${s(t)}`)
u=t
f()},t=>{l(`$D$LG$${t}`)
this.N$FLl(t)}):e=true
this.N$qLl(h,t=>{l(`$D$MG$${s(t)}`)
N=t
f()},t=>{l(`$D$NG$${t}`)
this.N$FLl(t)})},t=>{this.N$FLl(t)})}load(){if(this.#lt)return
let t=new XMLHttpRequest
let i=this.#it?e.last(this.#it.split("/")):""
const s=()=>{l("$D$OG$")
this.N$zLl()
a()}
const n=t=>{l(`${i}$D$PG$${t.loaded/t.total}`)
this.N$jLl(t.loaded/t.total)}
const r=()=>{l(`${i}$D$QG$${e.inspect(t)}`)
this.N$FLl(3)}
const o=()=>{l(`${i}$D$RG$${e.inspect(t)}`)
this.N$FLl(2)}
const a=()=>{l(`${i}$D$SG$`)
t.removeEventListener("load",s)
t.removeEventListener("progress",n)
t.removeEventListener("abort",r)
t.removeEventListener("error",o)
this.#lt=null}
t.addEventListener("load",s,false)
t.addEventListener("progress",n,false)
t.addEventListener("abort",r,false)
t.addEventListener("error",o,false)
l(`${i}$D$TG$${this.#it}`)
t.open("GET",this.#it,true)
t.responseType="arraybuffer"
t.send()
this.#lt=t}N$XLl(e){const i=t=>Math.pow(2,(t-69)/12)*440
const l=l=>{let s=this.#nt.get(l)
if(!s)return null
let n=i(l)
let r=i(e)
let o=s.N$VLl
let a=s.N$JLl
let h=r/n
let $=new t.$.N$JFl(t.n,"N$WLl",e,o,a,h)
return $}
if(e<this.#et)return l(this.#et)
if(e>this.#tt)return l(this.#tt)
return this.#nt.get(e)||l(e-1)||l(e+1)||l(e-2)||l(e+2)}}t.$.N$XFl=r})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$sFl,l=t.$.N$dFl,s=t.$.N$pFl,n=(t.$.N$Pn,t.$.N$Mn,t.$.N$kn,t.$.N$XFl)
function r(t){i.N$4t.log(t)}function o(t){r(t.join("\n"))}function a(t){let e="Web Audio: "+t
i.N$4t.N$0Nl(e,null,null)}function h(t){let e="Web Audio Error"
i.N$4t.N$0Nl(e,null,t)}class $ extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$KFl",["N$OLl",this.#Z,"N$tAl",this.#rt,"N$ZLl",this.#ot,"N$4Ll",this.#at,"N$7Ll",this.#ht,"N$rAl",this.#$t,"N$5Ll",this.#ut,"N$6Ll",this.#Nt,"N$9Ll",this.#ct,"N$GLl",this.#dt,"N$KLl",this.#ft])}#Z
#ft=[]
#dt=null
#ot=null
#ut=null
#Nt=null
#ht=null
#ct
#at=new Map
#rt=0
#$t=0
static#h=null
static get N$4t(){this.#h||(this.#h=new this)
return this.#h}init(){let t=s.N$nkl
if(!t)throw new Error("$D$UG$")
this.#Z=t
this.N$sAl()
r("$D$VG$")
setTimeout(()=>{this.N$dCl()},0)}N$oAl(){let t=this.#ut
if(!t)return
let i=t.state
if(i==1)this.N$TCl(t.N$VCl)
else if(i==2){let i=t.path
let l=e.last(i.split("."))
this.#ht||(this.#ht=[])
this.#ht.push(l)
if(this.N$uAl())return
this.N$SCl(t.error)}else if(i==3){let i=!!t.N$DLl
this.N$aAl(i)
for(let e=0;e<128;e++)this.#ct[e]=t.N$XLl(e)
this.N$mCl()
if(this.#ht?.length&&this.#ut){let t=this.#ut.path
let i=e.last(t.split("."))
let l=this.#ht.slice(0)
l.push(i)
r(`$D$WG$${l.join(" -> ")}`)}this.#ut=null
this.#ht=null
this.#Nt=null}}N$uAl(){let e=this.#Nt?.shift()
if(!e)return false
if(this.#ut){this.#ut.N$ctt=null
this.#ut=null}this.#ut=new n(t.n,"N$HLl",e,this.#Z)
this.#ut.N$ctt=()=>{this.N$oAl()}
this.#ut.load()
return true}N$sAl(){let t=[]
for(let e=0;e<128;e++)t[e]=null
this.#ct=t}N$aAl(t){for(let t of this.#ft)t.disconnect()
let e=[]
let i=this.#Z
let l=i.createGain()
let s=i.createDynamicsCompressor()
let n=i.createDynamicsCompressor()
let r=null
let o=null
s.threshold.value=-3
s.knee.value=0
s.ratio.value=2
s.attack.value=0
s.release.value=1
n.threshold.value=-.25
n.knee.value=0
n.ratio.value=20
n.attack.value=0
n.release.value=.5
l.connect(s)
s.connect(n)
n.connect(i.destination)
if(t){r=i.createConvolver()
o=i.createGain()
r.normalize=false
o.gain.value=.25
l.connect(o)
o.connect(r)
r.connect(s)
e.push(r,o)}this.#ft=e
this.#dt=l}N$fAl(){let t=this.#ot
this.#ot=null
r(`$D$XG$${t}`)
if(t)if(t.gain&&t.gain.setValueAtTime&&t.gain.linearRampToValueAtTime){let e=this.#Z.currentTime
t.gain.setValueAtTime(1,e)
t.gain.linearRampToValueAtTime(0,e+.05)
r(`$D$YG$${e}, ${e+.05}`)
setTimeout(function(){r(`$D$ZG$${t}`)
t.disconnect()},250)}else{r(`$D$ZG$${t}`)
t.disconnect()}}N$LCl(t,e){this.N$TCl(0)
this.N$sAl()
this.#Nt=e?e.slice(0):null
this.N$uAl()}N$ACl(t,i){let l=this.#Z
let s=this.#at
let n=l.currentTime
let $=l.sampleRate
let u=0
let N=0
const c=()=>{this.N$wCl()
clearInterval(this.#rt)
this.#rt=0
clearTimeout(this.#$t)
this.#$t=0}
const d=()=>{if(l.currentTime>=u){r(`$D$aG$${l.currentTime}, ${u}`)
c()}}
const f=(t,i)=>{let s=null
let a=t.N$JLl
let $=t.playbackRate
let u=i.N$dt
let c=i.N$ht
a+=i.N$lt*$
let d=u+c
o([`$D$bG$${i}`,`$D$cG$${$}`,`$D$dG$${n}`,`$D$eG$${u}`,`$D$fG$${c}`])
try{s=l.createBufferSource()
s.buffer=t.N$VLl
s.playbackRate.value=$
s.start(n+u,a)
s.stop(n+d+.1)}catch(i){r(`$D$gG$${e.inspect(t)}`)
r(`$D$hG$${e.inspect(t.N$VLl)}`)
h(i)}d>N&&(N=d)
return s}
const g=(t,e,i)=>{let l=t+","+e+","+(i?1:0)
let n=s.get(l)
if(!n){n=new Float32Array(t)
let r=1
e==4?r=2:e==3&&(r=3)
if(i)for(let e=0;e<t;e++)n[e]=Math.pow(e/t,r)
else for(let e=0;e<t;e++)n[e]=Math.pow(1-e/t,r)
s.set(l,n)}return n}
const p=t=>{let e=l.createGain()
let i=t.N$dt
let s=t.N$mt
let r=t.N$yt
let a=t.N$wt
let h=t.N$St
let u=n+i
let N=u+t.N$ht
let c=u+r
let d=N-h
o([`$D$iG$${t}`,`$D$jG$${s}`,`$D$kG$${r}`,`$D$lG$${a}`,`$D$mG$${h}`,`$D$nG$${u}`,`$D$oG$${N}`,`$D$pG$${c}`,`$D$qG$${d}`])
if(s==1){e.gain.setValueAtTime(0,u)
e.gain.linearRampToValueAtTime(1,c)}else if(s==2){e.gain.setValueAtTime(1/32768,u)
e.gain.exponentialRampToValueAtTime(1,c)}else if(e.gain.setValueCurveAtTime&&s!=0){let t=Math.floor(r*$)
let i=g(t,s,true)
e.gain.setValueCurveAtTime(i,u,t/$)}else e.gain.setValueAtTime(1,u)
if(a==1){e.gain.setValueAtTime(1,d)
e.gain.linearRampToValueAtTime(0,N)}else if(a==2){e.gain.setValueAtTime(1,d)
e.gain.exponentialRampToValueAtTime(1/32768,N-.01)
e.gain.linearRampToValueAtTime(0,N)}else if(e.gain.setValueCurveAtTime&&a!=0){let t=Math.floor(h*$)
let i=g(t,a,false)
e.gain.setValueCurveAtTime(i,d,t/$)}return e}
this.N$hCl=t
this.N$fAl()
let m=null
try{m=l.createGain()
this.#dt&&m.connect(this.#dt)
for(let e of t.N$qt){let t=e.N$at
let i=this.#ct[t]
if(!i)throw new Error(`$D$rG$${t}`)
let l=f(i,e)
if(!l)throw new Error(`$D$sG$${t}`)
let s=p(e)
l.connect(s)
s.connect(m)}}catch(t){h(t)}if(l.state=="closed"){r("$D$tG$")
a("closed")}else if(l.state=="interrupted")r("$D$uG$")
else if(l.state=="suspended"){r("$D$vG$")
l.resume().then(()=>{r("$D$wG$")
this.N$yCl()}).catch(t=>{r(`$D$xG$${t}`)})}else this.N$yCl()
o(["$D$yG$",`$D$dG$${n}`,`$D$zG$${u}`,`$D$0H$${$}`,`$D$1H$${l.state}`])
u=n+t.N$Bt
this.#rt&&clearInterval(this.#rt)
this.#rt=setInterval(d,0)
this.#$t&&clearTimeout(this.#$t)
this.#$t=setTimeout(c,(N+.1)*1e3)
this.#ot=m
d()}stop(){this.N$fAl()}}t.$.N$yFl=$})();(function(){"use strict"
t.$.N$Cn
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$QFl",["N$at",this.#gt,"N$VLl",this.#pt,"N$JLl",this.#mt,"playbackRate",this.#wt])}#gt
get N$at(){return this.#gt}#pt
get N$VLl(){return this.#pt}#mt
get N$JLl(){return this.#mt}#wt
get playbackRate(){return this.#wt}N$WLl(t,e,i,l){this.#gt=t
this.#pt=e
this.#mt=i
this.#wt=l}}t.$.N$JFl=e})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$yn,l=(t.$.N$vn,t.$.N$gn)
t.$.N$mn
let s=new Map
let n=(Math.SQRT2-1)/3*4
function r(t){let e
if(e=t.match(/#([0-9A-F]{2})([0-9A-F]{2})([0-9A-F]{2})/i))return[parseInt(e[1],16),parseInt(e[2],16),parseInt(e[3],16),1]
if(e=t.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/))return[parseInt(e[1],10),parseInt(e[2],10),parseInt(e[3],10),1]
if(e=t.match(/rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9]+\.?[0-9]*)\s*\)/))return[parseInt(e[1],10),parseInt(e[2],10),parseInt(e[3],10),parseFloat(e[4])]
return null}function o(t,e,i,l,s,n,r,o,a,h){let $=t.x
let u=t.y
let N=$+t.width
let c=u+t.height
let d=1.2
let f=.761
let g=.291
let p=.207
let m=g+p
let w=g-p
e.moveTo($+d*i,u)
e.lineTo(N-d*s,u)
e.bezierCurveTo(N-f*s,u,N-m*s,u+w*n,N-g*s,u+g*n)
e.bezierCurveTo(N-w*s,u+m*n,N,u+f*n,N,u+d*n)
e.lineTo(N,c-d*h)
e.bezierCurveTo(N,c-f*h,N-w*a,c-m*h,N-g*a,c-g*h)
e.bezierCurveTo(N-m*a,c-w*h,N-f*a,c,N-d*a,c)
e.lineTo($+d*r,c)
e.bezierCurveTo($+f*r,c,$+m*r,c-w*o,$+g*r,c-g*o)
e.bezierCurveTo($+w*r,c-m*o,$,c-f*o,$,c-d*o)
e.lineTo($,u+d*l)
e.bezierCurveTo($,u+f*l,$+w*i,u+m*l,$+g*i,u+g*l)
e.bezierCurveTo($+m*i,u+w*l,$+f*i,u,$+d*i,u)
e.closePath()}function a(t,e,i,l,s,r,o,a,h,$){let u=t.x
let N=t.y
let c=u+t.width
let d=N+t.height
let f=t.width/2
let g=t.height/2
i=Math.min(i,f)
s=Math.min(s,f)
o=Math.min(o,f)
h=Math.min(h,f)
l=Math.min(l,g)
r=Math.min(r,g)
a=Math.min(a,g)
$=Math.min($,g)
let p=1-n
e.moveTo(u+i,N)
e.lineTo(c-s,N)
e.bezierCurveTo(c-p*s,N,c,N+p*r,c,N+r)
e.lineTo(c,d-$)
e.bezierCurveTo(c,d-p*$,c-p*h,d,c-h,d)
e.lineTo(u+o,d)
e.bezierCurveTo(u+p*o,d,u,d-p*a,u,d-a)
e.lineTo(u,N+l)
e.bezierCurveTo(u,N+p*l,u+p*i,N,u+i,N)
e.closePath()}class h{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$YFl",["N$yAl",this.#vt,"N$mAl",this.#xt,"context",this.#kt,"N$wAl",this.#bt,"N$pAl",this.#yt])}#yt
#kt
#xt=null
#vt
get N$yAl(){return this.#vt}#bt
set N$wAl(e){this.#bt=e
t.gs("N$wAl",e)}get N$wAl(){return this.#bt}static N$SAl(t){let i
i=navigator.userAgent.match(/(Gecko|Chrome)\//)?t.getContext("2d",{willReadFrequently:true}):t.getContext("2d")
e.assert(i)
return i}static N$xAl(e,i,l,s){let n=Math.floor(i.height*l)
let r=Math.floor(i.width*l)
let o=h.N$SAl(e)
let a=new h(t.n,"N$TAl",o,i.N$n())
e.width=r
e.height=n
o.setTransform(1,0,0,1,0,0)
let $=Math.floor(r/2)
o.clearRect(0,0,$,n)
o.clearRect($,0,r-$,n)
o.beginPath()
o.save()
a.N$NAl(l,l)
a.N$CAl(s)
o.restore()}static N$kAl(){s=new Map}N$TAl(t,e){this.#kt=t
this.#vt=e
this.#bt=new i
this.#yt=[]}N$CAl(t){if(!t)return
t(this)
if(this.#yt.length!=0)throw new Error(`$D$2H$${this.#yt.length}`)}save(){this.#yt.push({c:this.#xt,N$nnt:this.#bt})
this.#kt.save()}restore(){let t=this.#yt.pop()
if(!t)throw new Error("$D$3H$")
this.#bt=t.N$nnt
this.#xt=t.c
this.#kt.restore()}N$NAl(t,e){this.#bt=this.#bt.scale(t,e)
this.#kt.scale(t,e)}N$LAl(t,e){this.#bt=this.#bt.translate(t,e)
this.#kt.translate(t,e)}N$AAl(t){this.#bt=this.#bt.rotate(t)
this.#kt.rotate(t)}fillRect(t){this.#kt.fillRect(t.x,t.y,t.width,t.height)}clearRect(t){this.#kt.clearRect(t.x,t.y,t.width,t.height)}beginPath(){this.#kt.beginPath()}closePath(){this.#kt.closePath()}N$OAl(t){this.#kt.moveTo(t.x,t.y)}N$MAl(t){this.#kt.lineTo(t.x,t.y)}N$DAl(t,e,i){this.#kt.bezierCurveTo(e.x,e.y,i.x,i.y,t.x,t.y)}N$PAl(t,e){this.#kt.quadraticCurveTo(e.x,e.y,t.x,t.y)}N$HAl(t){this.#kt.rect(t.x,t.y,t.width,t.height)}N$BAl(t){let e=t.x
let i=t.y
let l=e+t.width
let s=i+t.height
let r=t.width/2
let o=t.height/2
let a=(1-n)*r
let h=(1-n)*o
let $=this.#kt
$.moveTo(e+r,i)
$.bezierCurveTo(l-a,i,l,i+h,l,i+o)
$.bezierCurveTo(l,s-h,l-a,s,l-r,s)
$.bezierCurveTo(e+a,s,e,s-h,e,s-o)
$.bezierCurveTo(e,i+h,e+a,i,e+r,i)
$.closePath()}N$jAl(t,e,i,l,s){a(t,this.#kt,e,e,i,i,l,l,s,s)}N$FAl(t,e){a(t,this.#kt,e,e,e,e,e,e,e,e)}N$IAl(t,e,i,l){let s=e&1?i:l
let n=e&2?i:l
let r=e&4?i:l
let o=e&8?i:l
a(t,this.#kt,s,s,n,n,r,r,o,o)}N$qAl(t,e,i){let l=e&1?i:0
let s=e&2?i:0
let n=e&4?i:0
let r=e&8?i:0
a(t,this.#kt,l,l,s,s,n,n,r,r)}N$RAl(t,e,i){let l=e&1
let s=e&2
let n=e&4
let r=e&8
let o=i.width
let h=i.height
a(t,this.#kt,l?o:0,l?h:0,s?o:0,s?h:0,n?o:0,n?h:0,r?o:0,r?h:0)}N$UAl(t,e,i){let l=e&1
let s=e&2
let n=e&4
let r=e&8
let a=i.width
let h=i.height
o(t,this.#kt,l?a:0,l?h:0,s?a:0,s?h:0,n?a:0,n?h:0,r?a:0,r?h:0)}N$zAl(t){if(this.#xt){this.#xt=l.N$o(this.#xt,t)
this.#xt||(this.#xt=new l)}else this.#xt=t
if(this.#xt){let t=this.#kt
let e=this.#xt
t.beginPath()
t.rect(e.x,e.y,e.width,e.height)
t.clip()}}N$WAl(t,e){let i=t.N$XAl
let l=t.N$VAl
if(i.length!=2||l.length!=2||l[0]!=0||l[1]!=1)return null
let n=i[0]
let o=i[1]
let a=r(n)
let $=r(o)
e=Math.ceil(e/4)*4
let u=n+"|"+o+"|"+e
let N=u?s.get(u):null
if(N)return N
if(!a||!$)return null
N=document.createElement("canvas")
N.width=4
N.height=e
let c=h.N$SAl(N)
let d=c.createImageData(4,e)
let f=d.data
let g=e-1
let p=a[0]
let m=a[1]
let w=a[2]
let v=Math.round(a[3]*255)
let x=$[0]-p
let k=$[1]-m
let b=$[2]-w
let y=Math.round($[3]*255)-v
let C=[1/17,9/17,3/17,11/17,13/17,5/17,15/17,7/17,4/17,12/17,2/17,10/17,16/17,8/17,14/17,6/17]
for(let t=0;t<e;t++){let e=t/g
let i=d.width*4*t
let l=p+x*e
let s=m+k*e
let n=w+b*e
let r=v+y*e
for(let e=0;e<4;e++){let o=C[t%4*4+e%4]
f[i++]=l+o
f[i++]=s+o
f[i++]=n+o
f[i++]=r+o}}c.putImageData(d,0,0)
s.set(u,N)
return N}N$JAl(t){let e=this.#kt
e.fillStyle=t
e.fill()}N$KAl(t,e){let i=this.#kt
i.fillStyle=t
i.fill(e)}N$QAl(t,e){this.N$GAl(t,e,"nonzero")}N$GAl(t,i,l){let s=this.#bt.N$j(i)
let n=this.N$WAl(t,s.height)
if(n){let t=this.#kt
let i=t.createPattern(n,"repeat")
e.assert(i)
t.save()
t.setTransform(1,0,0,1,0,s.y)
t.fillStyle=i
t.fill(l)
t.restore()}else this.N$YAl(t,i,-90,l)}N$ZAl(t,e,i){this.N$YAl(t,e,i,"nonzero")}N$YAl(t,e,i,l){let s=this.#kt
let n=Math.PI
let r=n/2
let o=i-360*Math.floor(i/360)-180
let a=o*n/180
let h=e.width
let $=e.height
let u=e.x
let N=e.y
let c=e.x+h
let d=e.y+$
let f=Math.atan2($,h)
let g=Math.sqrt(h*h+$*$)
let p=null
if(a>=0&&a<r){let t=g*Math.sin(a-f)
p=s.createLinearGradient(u,N,c-Math.cos(r-a)*t,d+Math.sin(r-a)*t)}else if(a>=r){a=3*r-a
let t=g*Math.sin(a-f-r)
p=s.createLinearGradient(c,N,u-Math.sin(r-a)*t,d+Math.cos(r-a)*t)}else if(a<=-r){let t=g*Math.sin(a-f-n)
p=s.createLinearGradient(c,d,u-Math.cos(r-a)*t,N+Math.sin(r-a)*t)}else if(a>=-r&&a<0){a=3*r-a
let t=g*Math.sin(a-f+r)
p=s.createLinearGradient(u,d,c-Math.sin(r-a)*t,N+Math.cos(r-a)*t)}if(!p)return
let m=t.N$XAl
let w=t.N$VAl
for(let t=0,e=m.length;t<e;t++)p.addColorStop(w[t],m[t])
s.fillStyle=p
s.fill(l)}N$0Al(t,e,i){let l=this.#kt
l.shadowBlur=i
l.shadowOffsetX=e?e.x:0
l.shadowOffsetY=e?e.y:0
l.shadowColor=t||"rgba(0,0,0,0)"}N$5Al(){this.N$0Al(null,null,0)}N$1Al(t,e){let i=this.#kt
i.save()
e=this.#bt.N$B(e)
i.setTransform(1,0,0,1,0,0)
i.drawImage(t.N$6Al,e.x,e.y)
i.restore()}N$3Al(t,e){this.N$1Al(t,e.center(t.size))}N$7Al(t){let e=this.#kt
e.save()
t(e)
e.restore()}}t.$.N$GFl=h})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$0Fl",["N$XAl",this.#Ct,"N$VAl",this.#Mt])}#Ct
get N$XAl(){return this.#Ct}#Mt
get N$VAl(){return this.#Mt}N$8Al(t){let e=[]
for(let i=0,l=t.length;i<l;i++)e.push(i/(l-1))
this.N$4Al(t,e)}N$4Al(t,e){this.#Ct=t
this.#Mt=e}}t.$.N$ZFl=e})();(function(){"use strict"
const e=t.$.N$tFl,i=(t.$.N$5Fl,t.$.N$mn,t.$.N$GFl)
class l{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$6Fl",["N$6Al",this.#Dt,"scale",this.#Tt,"size",this.#It])}#It
get size(){return this.#It}#Tt
get scale(){return this.#Tt}#Dt
get N$6Al(){return this.#Dt}N$nOl(t,l,s){this.#It=t
this.#Tt=l||e.scaleFactor
this.#Dt=document.createElement("canvas")
i.N$xAl(this.#Dt,t,this.#Tt,s)}}t.$.N$1Fl=l})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$GFl,l=(t.$.N$5Fl,t.$.N$gn),s=t.$.N$mn
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$7Fl",["N$ctt",this.#K,"N$6Al",this.#Dt,"frame",this.#At,"N$rOl",this.#Lt,"N$fOl",this.#St,"N$uOl",this.#Vt,"N$sOl",this.#Et,"scale",this.#Tt])}#Lt=false
#Et=0
#Vt=0
#St=null
#At
#Tt
get scale(){return this.#Tt}#K
get N$ctt(){return this.#K}#Dt
get N$6Al(){return this.#Dt}N$W6(t){this.#K=t
this.#Dt=document.createElement("canvas")
this.N$cOl(new l,0)}N$cOl(t,i){this.#At=t.N$t()
this.#Tt=i
i=i||e.scaleFactor
let l=this.#Dt.style
l.position="absolute"
l.left=t.x+"px"
l.top=t.y+"px"
l.width=t.width+"px"
l.height=t.height+"px"
let s=Math.floor(t.height*i)
let n=Math.floor(t.width*i)
if(this.#Et!=n||this.#Vt!=s){this.#Et=n
this.#Vt=s
this.N$hOl()}}N$pOl(t){this.#St=t}N$dOl(){this.#Lt&&t.$.N$2Fl.N$4t.N$vOl(this)}N$hOl(){if(!this.#Lt){this.#Lt=true
this.#Dt.isConnected&&t.$.N$2Fl.N$4t.N$vOl(this)}}N$mOl(){if(!this.#Lt)return
if(this.#Et>0&&this.#Vt>0){let t=this.#Tt||e.scaleFactor
let l=new s(this.#Et/t,this.#Vt/t)
i.N$xAl(this.#Dt,l,t,t=>{this.#K(t)})}this.#Lt=false}remove(){this.#St?.N$gOl(this)}get frame(){return this.#At.N$t()}set frame(t){this.N$cOl(t,this.#Tt)}set scale(t){this.N$cOl(this.#At,t)}}t.$.N$3Fl=n})();(function(){"use strict"
t.$.N$dn,t.$.N$3Fl
const e=t.$.N$gn
function i(t){let e=0
let i=t
while(i){e++
i=i.parentNode}return e}function l(t){t.sort((t,e)=>t.N$bOl>e.N$bOl?1:e.N$bOl>t.N$bOl?-1:0)}class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$9Fl",["N$GOl",this.#Bt,"N$KOl",this.#Ft,"N$NOl",this.#Pt,"N$VOl",this.#Ot,"N$qOl",this.#Ht,"N$MOl",this.#jt,"N$xOl",this.#Rt,"N$UOl",this.#Gt,"N$POl",this.#Wt,"N$WOl",this.#_t,"N$FOl",this.#zt,"N$BOl",this.#Qt,"N$AOl",this.#qt,"N$kOl",this.#Xt])}#Rt
#Pt=new Map
#Xt=new Set
#qt=new Set
#jt=new Set
#Wt=new Set
#Qt=new Map
#zt=new Map
#Ht=[]
#Gt=0
#_t
#Ot
#Ft
#Bt=0
static#h=null
static get N$4t(){this.#h||(this.#h=new this)
return this.#h}init(){this.#Rt=new ResizeObserver(t=>{this.N$ZOl(t)})
const t=()=>{let t=document.createElement("div")
let e={N$EOl:t,N$SOl:0}
document.body.appendChild(t)
this.N$0Ol(e)
this.#Rt.observe(t,{box:"border-box"})
return e}
this.#_t=t()
this.#Ot=t()
this.#Ft=document.createElement("div")
this.N$5Ol(this.#Ft,1)
document.body.appendChild(this.#Ft)
this.N$1Ol()}N$1Ol(){let t=1
for(let e of this.#Pt.keys()){let i=1
if(e.isConnected){let l=e
while(l&&l!=document.body){i++
l=l?.parentElement}i>t&&(t=i)}}if(t>this.#Bt){let e=this.#Ft
for(let i=0;i<t;i++){let t=document.createElement("div")
this.N$5Ol(t,1)
e.replaceChildren(t)
e=t}e.replaceChildren(this.#Ot.N$EOl)
this.#Bt=t}}N$5Ol(t,e){t.style.position="absolute"
t.style.top=t.style.left="0"
t.style.width=t.style.height=`${e}px`}N$0Ol(t){t.N$SOl=t.N$SOl>0?0:1
this.N$5Ol(t.N$EOl,t.N$SOl)}N$6Ol(t){try{throw new Error(t)}catch(t){console.error(t)
this.#Ht.push(t)}}N$3Ol(){let t=this.#Qt
while(this.#Xt.size>0)for(let e of Array.from(this.#Xt)){let i=t.get(e)??0
if(i<e.N$7Ol){e.N$2Ol()
this.#Xt.delete(e)
t.set(e,i+1)}else this.N$6Ol(`$D$4H$${e.toString()}'`)}}N$9Ol(t){let e=this.#zt
let i=t.N$yOl
let l=e.get(i)??0
if(l<i.N$8Ol){let s=(i.frame??i.size)?.N$n()??t.N$wOl
if(!s){this.N$6Ol(`$D$5H$${i.toString()}'`)
return}i.N$4Ol(s)
this.#qt.delete(i)
e.set(i,l+1)}else this.N$6Ol(`$D$6H$${i.toString()}'`)}N$eMl(){let t=this.#Wt
function e(t){return t.N$Nkl.isConnected&&(t.frame??t.size)?{N$yOl:t,N$bOl:i(t.N$Nkl),N$wOl:null}:null}while(this.#qt.size){let i=[]
for(let l of Array.from(t)){let s=e(l)
if(s){i.push(s)
t.delete(l)}}for(let l of this.#qt){let s=e(l)
s?i.push(s):t.add(l)}this.#qt.clear()
l(i)
for(let t of i)this.N$9Ol(t)}}N$tMl(t){let s=[]
for(let l of t){let t=l.target
let n=i(t)
let r=this.#Pt.get(t)
if(!r)continue
let o=l.borderBoxSize[0]
let a=o?.inlineSize??0
let h=o?.blockSize??0
let $=new e(0,0,a,h)
s.push({N$yOl:r,N$bOl:n,N$wOl:$})}l(s)
this.N$3Ol()
this.N$eMl()
while(this.#qt.size>0||s.length>0){let t=s.shift()
if(t){let e=t.N$yOl
e.N$Nkl.isConnected&&e.frame===null&&e.size===null&&this.N$9Ol(t)}this.N$3Ol()
this.N$eMl()}}N$nMl(){let t=new Set
for(let e of this.#jt){e.N$mOl()
t.add(e)}this.#jt.clear()}N$ZOl(t){let e=t.length==1&&t[0].target==this.#Ot.N$EOl
if(this.#Gt<2){this.N$1Ol()
this.#Gt=2
this.#Wt.clear()
this.#Qt.clear()
this.#zt.clear()}this.#Gt==2&&this.N$tMl(t)
if(e){this.#Wt.clear()
this.#Qt.clear()
this.#zt.clear()
this.#Gt=3
this.N$nMl()
this.#Gt=0
for(let t of this.#Ht)window.reportError(t)
this.#Ht=[]}else this.N$0Ol(this.#Ot)}N$rMl(){if(this.#Gt!=0)return
this.#Gt=1
this.N$0Ol(this.#_t)}N$iMl(t){let e=t.N$Nkl
this.#Pt.set(e,t)
this.#Rt.unobserve(e)
this.#Rt.observe(e,{box:"border-box"})}N$sMl(t){let e=t.N$Nkl
this.#Pt.delete(e)
this.#Rt.unobserve(e)}N$oMl(t){if(this.#Gt<=2){this.#Xt.add(t)
this.N$rMl()}else this.#Gt==3&&this.N$6Ol("$D$7H$")}N$uMl(t){if(this.#Gt<=2){if(t.frame??t.size){this.N$sMl(t)
this.#qt.add(t)}else{this.N$iMl(t)
this.#qt.delete(t)}this.N$rMl()}else this.N$6Ol("$D$8H$")}N$vOl(t){if(this.#Gt<=2){this.#jt.add(t)
this.N$rMl()}else this.N$6Ol("$D$9H$")}}t.$.N$2Fl=s})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$vn
let i=null
let l=null
let s=null
let n=false
let r=0
let o=0
function a(e){t.$.N$fFl.N$aMl(e)}function h(){if(n)return
document.addEventListener("touchstart",t=>{r>0&&t.preventDefault()},true)
for(let t of["mousedown","mouseup","mousemove","click"])document.addEventListener(t,t=>{if(o>0){t.stopPropagation()
t.preventDefault()}},true)
n=true}function $(){document.removeEventListener("touchstart",d,false)
document.removeEventListener("touchend",c,false)
document.removeEventListener("touchmove",f,false)
document.removeEventListener("touchcancel",g,false)
document.removeEventListener("mouseup",p,false)
document.removeEventListener("mousemove",m,false)
document.removeEventListener("contextmenu",w,true)
if(s){let t=s.element
t.removeEventListener("mouseover",v,false)
t.removeEventListener("mouseout",x,false)}s=null}function u(t,e){$()
if(e){document.addEventListener("touchstart",d,false)
document.addEventListener("touchend",c,false)
document.addEventListener("touchmove",f,false)
document.addEventListener("touchcancel",g,false)}else{document.addEventListener("mouseup",p,false)
document.addEventListener("mousemove",m,false)
document.addEventListener("contextmenu",w,true)}if(!e){let e=t.element
e.addEventListener("mouseover",v,false)
e.addEventListener("mouseout",x,false)}s=t}function N(){let t=i
let e=null
s!=t||t?.N$fMl||(e=l)
s?.N$lMl()
$()
i=l=null
if(e&&t){let i=t.N$cMl
e.N$hMl(i.x,i.y,t.N$pMl)
setTimeout(()=>{e.N$lMl()},0)
$()}}function c(t){a(()=>{t.stopPropagation()
t.preventDefault()
N()
o++
r++
setTimeout(function(){r--},500)
setTimeout(function(){o--},1e3)})}function d(t){a(()=>{t.touches.length>1&&s?.N$dMl(false)})}function f(t){a(()=>{let e=t.touches.length>0?t.touches[0]:null
if(!e)return
s?.N$vMl(e.pageX,e.pageY,true)})}function g(t){a(()=>{s?.N$dMl(false)})}function p(t){a(()=>{N()})}function m(t){a(()=>{s?.N$vMl(t.pageX,t.pageY,false)})}function w(t){a(()=>{s?.N$dMl(false)
s?.N$lMl()
$()
i=l=null})}function v(t){a(()=>{s?.N$dMl(true)})}function x(t){a(()=>{s?.N$dMl(false)})}class k{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$8Fl",["delegate",this.#Ut,"N$fMl",this.#Jt,"N$xMl",this.#Yt,"element",this.#Zt,"isActive",this.#Kt,"N$pMl",this.#te,"mode",this.#ee,"N$cMl",this.#ie])}#te=false
get N$pMl(){return this.#te}#Kt=false
get isActive(){return this.#Kt}#Jt=false
get N$fMl(){return this.#Jt}#Zt
get element(){return this.#Zt}#ee=0
get mode(){return this.#ee}#Ut=null
get delegate(){return this.#Ut}#ie
get N$cMl(){return this.#ie}#Yt
N$Ckl(t,i,l){this.#Zt=t
this.#ee=i
this.#Ut=l
this.#ie=new e
this.#Yt=new e
h()
this.N$NMl()}N$NMl(){let t=this.#Zt
let e=this.#ee
const s=t=>{e==3?i=this:e==1&&(l=this)}
t.addEventListener("touchstart",s,true)
t.addEventListener("mousedown",s,true)
t.addEventListener("touchstart",t=>{a(()=>{if(i&&l==this)return
e!=2&&e!=3||t.preventDefault()
if(e!=0)if(t.touches.length>1)this.N$dMl(false)
else{let e=t.touches[0]
this.N$hMl(e.pageX,e.pageY,true)}t.stopPropagation()})},false)
t.addEventListener("mousedown",t=>{a(()=>{if(i&&l==this)return
t.stopPropagation()
e!=0&&this.N$hMl(t.pageX,t.pageY,false)})},false)}N$hMl(t,i,l){this.#ie=new e(t,i)
this.#Yt=this.#ie
this.#te=l
this.#Jt=false
let s=this.#Ut?.N$Okl?.(this)??true
if(s){u(this,l)
this.N$dMl(true)}}N$vMl(t,i,l){this.#ie=new e(t,i)
if(l){let e=t-this.#Yt.x
let l=i-this.#Yt.y
if(Math.abs(e)>10||Math.abs(l)>10){this.#Jt=true
this.#ee==1&&s?.N$dMl(false)}}this.#Ut?.N$Mkl?.(this)}N$dMl(t){if(this.#Kt!=t){this.#Kt=t
this.#Ut?.N$Mkl?.(this)}}N$lMl(){this.#Ut?.N$Dkl?.(this)
this.N$dMl(false)
this.#ie=this.#Yt=new e}}t.$.N$kFl=k})();(function(){"use strict"
let e=null
class i{constructor(...e){t.i(this,...e)}static N$aMl(t){try{t()}catch(t){e&&e(t)}}static N$8Nl(t){e=t}static N$CMl(){return Math.ceil(window.devicePixelRatio||1)}}t.$.N$fFl=i})();(function(){"use strict"
const e=t.$.N$dn,i=(t.$.N$GFl,t.$.N$3Fl),l=t.$.N$gn,s=t.$.N$mn,n=(t.$.N$fFl,t.$.N$2Fl)
let r=null
function o(){if(!r){let t=window.customElements
for(let e=0;e<1e3;e++){let i="x-uiview"+(e>0?`-${e}`:"")
try{t.define(i,a)}finally{}if(t.get(i)==a){r=i
break}}e.assert(r)}return r}class a extends HTMLElement{N$yOl=null
N$kMl(){this.N$yOl?.N$LMl()}N$AMl(){this.N$yOl?.N$OMl()}}function h(t){let e=document.createElement(o())
e.N$yOl=t
return e}class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$4Fl",["frame",this.#At,"N$PMl",this.#le,"N$MMl",this.#se,"N$RMl",this.#ne,"N$Q2",this.#re,"N$FMl",this.#oe,"N$BMl",this.#ae,"N$Nkl",this.#he,"size",this.#It,"N$XMl",this.#$e,"N$zMl",this.#ue])}#se=false
#le=false
#ae=null
#oe=[]
#he
get N$Nkl(){return this.#he}#ne
get N$RMl(){return this.#ne}#ue=null
get N$zMl(){return this.#ue}#$e=[]
get N$XMl(){return this.#$e}#At=null
#It=null
#re=false
get N$Q2(){return this.#re}static get tagName(){return null}static get className(){return null}N$JMl(t,e){this.N$KMl(t)
this.N$eCl(e)}N$nCl(t){this.init()
this.N$eCl(t)}N$KMl(e){let l
this.#se=this["N$QMl"]!=$.prototype["N$QMl"]
this.#le=this["N$GMl"]!=$.prototype["N$GMl"]
if(this.#se||this.#le)if(e){l=document.createElement(e)
this.#ae=h(this)
l.append(this.#ae)}else l=this.#ae=h(this)
else l=document.createElement(e??"div")
let s=$
let n=this.constructor
while(n!=s){let t=n.className
t&&l.classList.add(t)
n=Object.getPrototypeOf(n)}this.#he=l
this.#le&&this.N$YMl(new i(t.n,"N$W6",t=>{this.N$GMl(t)}))
this.N$ZMl()}init(){this.N$KMl(this.constructor.tagName)}[t.p](){this.#ne=this.N$0Ml()
this.N$5Ml()
this.N$1Ml()
this.N$2Ol()}[t.o](t){t==1?this.N$6Ml():t==2?this.N$ZMl():t==3&&this.N$hOl()}N$LMl(){n.N$4t.N$uMl(this)
for(let t of this.#oe)t.N$dOl()}N$OMl(){n.N$4t.N$sMl(this)}N$3Ml(t,e){e>0&&t(this)
let i=e+1
for(let e=0,l=this.#$e.length;e<l;e++)this.#$e[e].N$3Ml(t,i)}N$7Ml(t){this.#ue=t}N$2Ml(t){this.N$ZMl()
this.#$e=e.without(this.#$e,t)}N$GNl(t){if(!this.#ne)throw new Error("$D$AH$")
if(t.N$zMl!=this){t.N$7Ml(this)
this.N$RMl.appendChild(t.N$Nkl)
this.#$e.push(t)
this.N$ZMl()}}N$9Ml(t){for(let e of t)this.N$GNl(e)}N$8Ml(){for(let t of this.#$e.slice(0))t.N$4Ml()}N$4Ml(){let t=this.N$zMl
if(!t)return
t.N$2Ml(this)
this.N$7Ml(null)
n.N$4t.N$sMl(this)
let e=this.N$Nkl
e&&e.parentNode&&e.parentNode.removeChild(e)}N$eDl(t,i){e.assert(t)
let l=this.#$e[i]
this.N$GNl(t)
if(l){this.#$e=e.without(this.#$e,t)
this.#$e.splice(i,0,t)
this.N$Nkl.insertBefore(t.N$Nkl,l.N$Nkl)}}N$tDl(t,e){let i=this.#$e.indexOf(e)
this.N$eDl(t,i)}N$nDl(t,e){let i=this.#$e.indexOf(e)
this.N$eDl(t,i+1)}N$rDl(t){let e=this
if(t)while(e){if(e==t)return true
e=e.N$zMl}return false}set N$Q2(t){if(this.#re!=t){this.#re=t
let e=this.style
this.#re?e.display="none":e.removeProperty("display")}}N$eCl(t){this.#he.classList.add(t)}N$iDl(t){this.#he.classList.remove(t)}N$sDl(t){this.#he.classList.toggle(t)}N$Lkl(t,e){this.#he.classList.toggle(t,!!e)}setAttribute(t,e){this.#he.setAttribute(t,e)}getAttribute(t){return this.#he.getAttribute(t)}removeAttribute(t){this.#he.removeAttribute(t)}get textContent(){return this.#ne.textContent}set textContent(t){this.#ne.textContent=t}set N$oDl(t){this.#ne.innerHTML=t}get N$oDl(){return this.#ne.innerHTML}get style(){return this.#he.style}N$2Ol(){}N$6Ml(){n.N$4t.N$oMl(this)}get N$7Ol(){return 3}N$QMl(t){}N$4Ol(t){this.#le&&(this.#oe[0].frame=t)
this.N$QMl(t)}N$ZMl(){this.#ae&&n.N$4t.N$uMl(this)}N$uDl(){if(!this.#se)throw new Error("$D$BH$")
if(!this.#At)throw new Error("$D$CH$")
this.N$4Ol(this.#At.N$n())}get N$8Ol(){return 3}N$aDl(t,e,i){let l=this.#he.style
let s=this.#At
let n=this.#It
this.#At=t?.N$t()??null
this.#It=e?.N$t()??null
let r=s?.x??null
let o=s?.y??null
let a=(s??n)?.width??null
let h=(s??n)?.height??null
let $=t?.x??null
let u=t?.y??null
let N=(t??e)?.width??null
let c=(t??e)?.height??null
t?l.position="absolute":e?l.position="relative":l.removeProperty("position")
if(r!==$||o!==u){$!==null?l.left=`${$}px`:l.removeProperty("left")
u!==null?l.top=`${u}px`:l.removeProperty("top")}if(a!==N||h!==c){N!==null?l.width=`${N}px`:l.removeProperty("width")
c!==null?l.height=`${c}px`:l.removeProperty("height")
i&&this.N$ZMl()}}get frame(){return this.#At?.N$t()??null}set frame(t){if(l.N$e(this.#At,t))return
this.N$aDl(t,null,true)}get size(){return this.#It?.N$t()??null}set size(t){if(s.N$e(this.#It,t))return
this.N$aDl(null,t,true)}N$fDl(t,e){this.frame=t.N$n()
e&&(this.N$Nkl.style.position="relative")}N$YMl(t){if(!this.#ae){this.#ae=h(this)
this.N$Nkl.prepend(this.#ae)}this.#oe=e.without(this.#oe,t)
let i=this.#oe.at(-1)
this.#oe.push(t)
let l=t.N$6Al
i?i.N$6Al.after(l):this.#ae!=this.N$Nkl?this.#ae.after(l):this.N$Nkl.prepend(l)
t.N$pOl(this)
this.N$Nkl.isConnected&&t.N$dOl()
this.N$ZMl()}N$gOl(t){let i=t.N$6Al
i&&i.parentNode==this.N$Nkl&&i.parentNode.removeChild(i)
this.#oe=e.without(this.#oe,t)
this.N$ZMl()
t.N$pOl(null)}N$GMl(t){}N$hOl(){for(let t of this.#oe)t.N$hOl()}set N$e1(t){t?this.setAttribute("aria-label",t):this.removeAttribute("aria-label")}get N$e1(){return this.getAttribute("aria-label")}N$0Ml(){return this.#he}N$5Ml(){}N$1Ml(){}}t.$.N$cFl=$})();(function(){"use strict"
const e=t.$.N$cFl
class i extends e{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}static get className(){return"_j0a"}init(){super.init()
document.body.appendChild(this.N$Nkl)}N$4Ml(){this.N$Nkl.remove()}}t.$.N$lFl=i})();(function(){"use strict"
const e=t.$.N$dn,i=(t.$.N$tFl,t.$.N$PFl),l=t.$.N$cFl
t.$.N$gn
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$tIl",["N$hDl",this.#Ne,"N$vDl",this.#ce,"N$lDl",this.#de,"view",this.#fe])}#de=null
get N$lDl(){return this.#de}#Ne=[]
get N$hDl(){return this.#Ne}#fe
get view(){return this.#fe}#ce
get N$vDl(){return this.#ce}static get className(){return"_q0a"}init(){this.#ce=new i
this.#ce.N$Ykl=this
let e=new n(t.n,"N$gDl",this)
let l=s
let r=this.constructor
while(r!=l){e.N$eCl(r.className)
r=Object.getPrototypeOf(r)}e.N$eCl("_q0a")
this.#fe=e}[t.p](){this.N$yDl()
this.N$bDl()}[t.o](t){if(t==1)this.view.N$6Ml()
else if(t==2)this.view.N$ZMl()
else if(t==3)throw new Error("$D$DH$")}N$yDl(){}N$wDl(t){this.N$EDl(t)
for(let e of this.#Ne)e.N$wDl(t)}N$SDl(t){this.N$xDl(t)
for(let e of this.#Ne)e.N$SDl(t)}N$TDl(t){this.N$NDl(t)
for(let e of this.#Ne)e.N$TDl(t)}N$CDl(t){this.N$kDl(t)
for(let e of this.#Ne)e.N$CDl(t)}N$EDl(t){}N$xDl(t){}N$NDl(t){}N$kDl(t){}get N$LDl(){let e=this.N$lDl
while(e){if(e instanceof t.$.N$nIl)return e
e=e.N$lDl}return null}N$ADl(t){t.N$ODl(this)
this.#Ne.push(t)
t.N$MDl(this)}N$DDl(t){t.N$lDl==this&&t.N$MDl(null)
t.N$PDl(null)
this.#Ne=e.without(this.#Ne,t)}N$MDl(t){this.#de=t}N$HDl(){this.#de?.N$DDl(this)}N$ODl(t){}N$PDl(t){}N$2Ol(){}N$QMl(t){}N$bDl(){}set title(t){this.#ce.title=t}get title(){return this.#ce.title}}t.$.N$eIl=s
class n extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$iIl",["N$Ykl",this.#j])}#j
get N$Ykl(){return this.#j}N$gDl(t){super.init()
this.#j=t}N$2Ol(){super.N$2Ol()
this.#j.N$2Ol()}N$QMl(t){super.N$QMl(t)
this.#j.N$QMl(t)}}t.$.N$rIl=n})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$eIl
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$sIl",["N$jDl",this.#ge,"delegate",this.#Ut,"N$0kl",this.#O,"N$IDl",this.#pe])}#ge=0
#pe
set N$IDl(e){this.#pe=e
t.gs("N$IDl",e)}get N$IDl(){return this.#pe}#Ut=null
set delegate(e){this.#Ut=e
t.gs("delegate",e)}get delegate(){return this.#Ut}#O
set N$0kl(e){this.#O=e
t.gs("N$0kl",e)}get N$0kl(){return this.#O}static get className(){return"_z0a"}N$RDl(e){super.init()
this.#pe=[e]
this.#O=new t.$.N$oIl(t.n,"N$UDl",this)}N$yDl(){super.N$yDl()
this.N$zDl(null,this.N$WDl,false,true)}N$wDl(t){this.N$EDl(t)
this.N$WDl.N$wDl(t)}N$SDl(t){this.N$xDl(t)
this.N$WDl.N$SDl(t)}N$TDl(t){this.N$NDl(t)
this.N$WDl.N$TDl(t)}N$CDl(t){this.N$kDl(t)
this.N$WDl.N$CDl(t)}N$zDl(i,l,s,n){if(this.#ge){e.stop(this.#ge)
this.#ge=0}if(i==l)return
let r=n?i:l
let o=n?l:i
let a=r?.view
let h=o?.view
let $=a?.N$Nkl
let u=h?.N$Nkl
const N=t=>{let i=e.lerp(d,f,e.ease(t))
let l=i+320
$&&($.style.transform="translate3d("+i+"px, 0, 0)")
u&&(u.style.transform="translate3d("+l+"px, 0, 0)")}
const c=()=>{if(i){i.view.N$4Ml()
i.N$HDl()
i.N$kDl(true)}this.view.N$GNl(l.view)
l.N$PDl(this)
l.N$xDl(true)
t.$.N$uIl.N$XDl()
this.#Ut?.N$BDl?.(this,l,s)}
let d=n?0:-320
let f=n?-320:0
i?.N$TDl(s)
l.N$wDl(s)
N(0)
a&&this.view.N$GNl(a)
h&&this.view.N$GNl(h)
this.N$ADl(l)
i?.N$ODl(null)
if(s)this.#ge=e.animate(300,N,c)
else{N(1)
c()}n?this.#O.N$VDl(l.N$vDl,s):this.#O.N$JDl(s)}N$KDl(t,e){let i=this.N$WDl
this.#pe.push(t)
this.N$zDl(i,t,e,true)}N$JDl(t){if(this.#pe.length<2)return
let e=this.#pe.pop()
let i=this.N$WDl
this.N$zDl(e,i,t,false)}N$QDl(t,e){let i=this.#pe.indexOf(t)
let l=this.N$WDl
this.#pe.splice(i+1,this.#pe.length-(i+1))
let s=this.N$WDl
this.N$zDl(l,s,e,false)}N$GDl(t){if(this.#pe.length<2)return
this.N$QDl(this.#pe[0],t)}get N$WDl(){return this.#pe.at(-1)}}t.$.N$nIl=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$dn,l=t.$.N$eIl
class s extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$fIl",["N$YDl",this.#me])}#me=false
get N$tCl(){return false}get N$4Nl(){return true}get N$rCl(){return""}N$sCl(t){}start(){}N$iCl(){let t=this.N$0Dl
if(!t)return
let l=null
let s=null
if(this.N$5Dl){try{if(window.sessionStorage){let e=window.sessionStorage.getItem(t)
i.isString(e)&&(l=JSON.parse(e))}}catch(t){}l||(l={})}if(e.store.enabled){let l=e.store.get(t)
i.isString(l)&&(s=JSON.parse(l))}s||(s={})
let n=this.#me
this.#me=true
l&&this.N$1Dl(l)
s&&this.N$06(s)
this.#me=n}N$6Dl(){if(this.#me)return
let t=this.N$0Dl
if(!t)return
try{if(this.N$5Dl&&window.sessionStorage){let e={}
this.N$3Dl(e)
window.sessionStorage.setItem(t,JSON.stringify(e))}}catch(t){}if(e.store.enabled)try{let i={}
this.N$u9(i)
e.store.set(t,JSON.stringify(i))}catch(t){}}get N$0Dl(){return null}get N$5Dl(){return false}N$u9(t){}N$06(t){}N$3Dl(t){}N$1Dl(t){}}t.$.N$aIl=s})();(function(){"use strict"
t.$.N$dn,t.$.N$tFl
const e=t.$.N$sFl,i=t.$.N$cFl
t.$.N$gn
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$lIl",["N$sPl",this.#we,"N$uPl",this.#ve,"N$tPl",this.#xe,"N$9Dl",this.#ke,"N$4Dl",this.#be,"N$rPl",this.#ye,"title",this.#H,"N$7Dl",this.#Ce,"N$fPl",this.#Me])}#Ce
#ke=[]
#be=[]
#xe=new Map
#H=null
get title(){return this.#H}#ye
get N$rPl(){return this.#ye}#we=null
get N$sPl(){return this.#we}#ve=0
get N$uPl(){return this.#ve}#Me=false
get N$fPl(){return this.#Me}static get tagName(){return"nav"}static get className(){return"_e1a"}init(){super.init()
this.#ye=-1
this.N$rPl=1}N$5Ml(){super.N$5Ml()
this.#Ce=new i(t.n,"N$nCl","_t1a")
this.N$GNl(this.#Ce)}N$QMl(t){super.N$QMl(t)
let e=0
let i=0
let l=52
let s=t.height
false
let n=t.N$m(l,s)
let r=n.N$t()
n.left=t.left+e+i
for(let t of this.#ke)if(!t.N$Q2){t.frame=n
n.left=n.right+i}r.right=t.right-i
for(let t of this.#be)if(!t.N$Q2){t.frame=r
r.right=r.left-i}let o=Math.max(n.x,t.width-r.N$i)
let a=t.inset(o,0)
this.#Ce.frame=a
if(this.#we){this.#ve&&this.#ve<a.width&&(a.width=this.#ve)
this.#we.frame=t.center(a)}}N$cPl(){let t=window.top!=window
this.N$Lkl("_n1a",t)
this.#H?t?this.#Ce.N$oDl="<span>&ldquo;"+this.#H+"&rdquo; by <a target='_top' href='https://www.musictheory.net/'>musictheory.net</a></span>":this.#Ce.textContent=this.#H:this.#Ce.textContent=""}N$hPl(t){return this.#xe.get(t)??null}N$pPl(t){let i=this.N$hPl(0)
i||this.N$dPl(0,()=>{e.N$4t.N$YNl(t)})}N$dPl(e,l){if(this.#xe.has(e))return
let s=new i(t.n,"N$nCl","_r1a")
let n=false
let r=new t.$.N$cIl(t.n,"N$nCl","_i1a")
if(e==0){s.N$eCl("_s1a")
r.N$e1="Back"
n=true}else if(e==1){s.N$eCl("_o1a")
r.N$e1="Settings"}else if(e==2){s.N$eCl("_u1a")
r.N$e1="Piano"}else if(e==4){s.N$eCl("_o1a")
r.N$e1="Customize"}else if(e==3){s.N$eCl("_a1a")
r.N$e1="Actions"}r.N$GNl(s)
r.action=l
this.N$GNl(r)
n?this.#ke.push(r):this.#be.unshift(r)
this.#xe.set(e,r)}set title(t){if(this.#H!=t){this.#H=t
this.N$cPl()}}set N$fPl(t){this.#Me=t
let e=!!this.#we&&this.#Me
this.N$Lkl("_f1a",e)}set N$uPl(t){if(this.#ve!=t){this.#ve=t
this.N$ZMl()}}set N$sPl(t){if(this.#we!=t){if(this.#we){this.#we.N$iDl("_l1a")
this.#we.N$4Ml()}this.#we=t
if(t){t.N$eCl("_l1a")
this.N$GNl(t)}}let e=!!this.#we&&this.#Me
this.N$Lkl("_f1a",e)}set N$rPl(t){if(this.#ye!=t){this.#ye=t
this.N$Lkl("_c1a",t==0)
this.N$Lkl("_h1a",t==1)}}}t.$.N$hFl=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$sFl,l=t.$.N$pFl,s=t.$.N$cFl
let n=null
function r(t){n=t
window.addEventListener("orientationchange",a,false)
document.body.addEventListener("touchmove",h,false)}function o(){n=null
window.removeEventListener("orientationchange",a,false)
document.body.removeEventListener("touchmove",h,false)}function a(){n?.resize()}function h(t){t.preventDefault()
t.stopPropagation()}class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$pIl",["N$6Cl",this.#k,"N$yPl",this.#De,"N$mPl",this.#Te,"url",this.#Ie])}#Ie
#Te=null
get N$mPl(){return this.#Te}#De=null
#k=null
static N$wPl(){return(l.N$SNl||l.N$ENl)&&!i.N$JNl}N$EPl(e,i,s){this.#Te=s
this.#Ie="//tenuto.link"+i
if(l.N$SNl){this.#De=new u(t.n,"N$SPl",this,e,this.#Ie)
this.#De.resize()}else{let i=new t.$.N$EFl(t.n,"N$9Cl",this,null,null,"Use Web Version",null,[e,"Download on the App Store"])
i.N$xPl=0
setTimeout(()=>{i.N$8Cl(true)},0)
this.#k=i}}N$4Cl(t,e){e===0?i.N$4t.N$YNl(this.#Ie):e==1&&i.N$4t.N$YNl("/buy/tenuto")}N$TPl(t,e){this.#Te?.()}}t.$.N$hIl=$
class u extends s{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$vIl",["N$kPl",this.#Ae,"N$MPl",this.#Le,"N$NPl",this.#Se,"N$RPl",this.#Ve,"N$YNl",this.#Ee,"parent",this.#Be,"N$APl",this.#Fe,"N$BPl",this.#Pe,"N$PPl",this.#Oe,"N$FPl",this.#He])}#Se=false
#Ae=0
#Fe
#Le
#Oe
#Pe
#He
#Be
get parent(){return this.#Be}#Ve
get N$RPl(){return this.#Ve}#Ee
get N$YNl(){return this.#Ee}static get className(){return"_p1a"}N$SPl(t,e,i){super.init()
this.#Be=t
this.#Ve=e
this.#Ee=i
o()
r(this)
this.N$RMl
document.body.appendChild(this.N$Nkl)}N$0Ml(){let t=super.N$0Ml()
e.listen(t,"click",t=>{t.stopPropagation()
this.N$WPl()})
e.listen(t,"contextmenu",t=>{t.stopPropagation()
t.preventDefault()})
return t}N$5Ml(){super.N$5Ml()
let e=new s(t.n,"N$nCl","_d1a")
let l=new s(t.n,"N$nCl","_v1a")
let n=new t.$.N$cIl(t.n,"N$nCl","_m1a")
let r=new t.$.N$cIl(t.n,"N$nCl","_g1a")
let o=new t.$.N$cIl(t.n,"N$nCl","_y1a")
n.action=()=>{this.#Se||i.N$4t.N$YNl(this.#Ee)}
r.action=()=>{this.#Se||i.N$4t.N$YNl("/buy/tenuto")}
o.action=()=>{this.#Se||this.N$WPl()
o.N$eCl("_b1a")}
n.textContent=this.#Ve
r.textContent="Download on the App Store"
o.textContent="Use Web Version"
l.N$GNl(n)
l.N$GNl(r)
l.N$GNl(o)
this.N$GNl(e)
this.N$GNl(l)
this.#Fe=e
this.#Le=l
this.#Oe=n
this.#Pe=r
this.#He=o}resize(){let t=this.N$Nkl.getBoundingClientRect()
let e
e=t.width>t.height?screen.height/t.width:screen.width/t.width
let i=13/e+"px"
let l=t.width-20/e+"px"
let s=58/e+"px"
let n=this.#Oe.style
let r=this.#Pe.style
let o=this.#He.style
let a=this.#Le.style
a.fontSize=20/e+"px"
a.width=l
n.height=s
n.borderTopLeftRadius=i
n.borderTopRightRadius=i
n.marginBottom=1/e+"px"
r.height=s
r.borderBottomLeftRadius=i
r.borderBottomRightRadius=i
r.marginBottom=8/e+"px"
o.height=s
o.borderRadius=i
o.marginBottom=8/e+"px"}N$WPl(){e.stop(this.#Ae)
this.#Ae=0
if(!this.#Se){this.#Se=true
o()
let t=this.#Fe.N$Nkl
let i=this.#Le.N$Nkl
let l=i.getBoundingClientRect().height
this.#Ae=e.animate(250,s=>{let n=e.lerp(1,0,s)
let r=e.lerp(0,l+32,e.easeIn(s))
e.transform(t,0,0,1,1,n)
e.transform(i,0,r,1,1)},()=>{document.body.removeChild(this.N$Nkl)
this.#Be.N$mPl?.()})}}}t.$.N$dIl=u})();(function(){"use strict"
t.$.N$dn,t.$.N$GFl,t.$.N$3Fl
const e=t.$.N$cFl
t.$.N$gn
class i extends e{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$gIl",["color",this.#je,"N$JPl",this.#Re,"N$XPl",this.#Ge,"N$GPl",this.#We])}#Ge
#Re=0
set N$JPl(e){this.#Re=e
t.gs("N$JPl",e)}get N$JPl(){return this.#Re}#je=null
set color(e){this.#je=e
t.gs("color",e)}get color(){return this.#je}#We=0
set N$GPl(e){this.#We=e
t.gs("N$GPl",e)}get N$GPl(){return this.#We}}t.$.N$mIl=i})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$AFl,l=t.$.N$vn,s=t.$.N$cFl
function n(t){let e=0
do{e+=t.offsetTop||0
t=t.offsetParent}while(t)
return e}class r extends s{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$yIl",["N$kPl",this.#Ae,"N$ZPl",this.#_e])}#Ae=0
#_e=null
get N$ZPl(){return this.#_e}static N$XDl(){i.N$4t.N$Pkl("ScrollViewFlashIndicatorsNotification")}static get className(){return"_w1a"}N$0Ml(){let t=super.N$0Ml()
let l=e.create("div",{class:"_x1a"})
i.N$4t.N$4kl("ScrollViewFlashIndicatorsNotification",()=>{this.N$XDl()})
t.appendChild(l)
t.style.overflowY="scroll"
t.style.webkitOverflowScrolling!==void 0&&(t.style.webkitOverflowScrolling="touch")
return l}N$XDl(){let t=this.N$Nkl
let e=t.scrollTop
t.scrollTop=e>0?e-1:e+1
t.scrollTop=e}N$5Pl(t){let i=this.N$Nkl
let l=t.N$Nkl
let s=n(i)
let r=n(l)
let o=i.clientHeight
let a=l.clientHeight
let h=r-s+Math.round((o+a)/2)-o
let $=i.scrollTop
let u=h
e.stop(this.#Ae)
this.#Ae=e.animate(100,t=>{i.scrollTop=e.lerp($,u,e.easeInOut(t))})}N$1Pl(t){let i=this.N$Nkl
let l=t.N$Nkl
let s=i.clientHeight
let r=i.scrollTop
let o=n(i)
let a=n(l)
let h=a+l.clientHeight
let $=a-o
let u=h-o
let N=null
u>r+s?N=u+1-s:$<r&&(N=$)
if(N!==null){e.stop(this.#Ae)
this.#Ae=e.animate(100,t=>{i.scrollTop=e.lerp(r,N,e.easeInOut(t))})}}set N$ZPl(t){if(this.#_e!=t){this.#_e&&e.unlisten(this.N$Nkl,"scroll",this.#_e)
this.#_e=t
t&&e.listen(this.N$Nkl,"scroll",t)}}get N$6Pl(){let t=this.N$Nkl
return new l(t.scrollLeft,t.scrollTop)}set N$6Pl(t){let e=this.N$Nkl
e.scrollLeft=t.x
e.scrollTop=t.y}}t.$.N$uIl=r})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=(t.$.N$GFl,t.$.N$3Fl,t.$.N$cFl)
t.$.N$gn
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$wIl",["N$2Pl",this.#ze,"N$3Pl",this.#Qe,"scrollWidth",this.#qe])}#Qe=0
set N$3Pl(e){if(this.#Qe!==e){this.#Qe=e
this[t.o](3)}t.gs("N$3Pl",e)}get N$3Pl(){return this.#Qe}#ze=0
set N$2Pl(e){if(this.#ze!==e){this.#ze=e
this[t.o](3)}t.gs("N$2Pl",e)}get N$2Pl(){return this.#ze}#qe=0
set scrollWidth(e){if(this.#qe!==e){this.#qe=e
this[t.o](3)}t.gs("scrollWidth",e)}get scrollWidth(){return this.#qe}N$GMl(t){if(!this.#ze)return
let i=t.N$yAl.inset(0,3)
let l=i.N$t()
let s=i.N$t()
let n=l.height/2
s.x=Math.ceil(s.width*(this.#Qe/this.#ze))
s.width=Math.floor(s.width*(this.#qe/this.#ze))
if(s.x<0){s.width+=s.x
s.x=0}else s.N$i>i.width&&(s.width=i.width-s.x)
t.beginPath()
t.N$FAl(l,n)
t.N$JAl(e.color(4934994,1))
t.beginPath()
t.N$FAl(s,n)
t.N$JAl(e.color(14869220,1))}}t.$.N$bIl=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$cFl
let l
function s(t){let e=(Math.imul(t,6733)>>>0)%175760
function i(t){let i=t.length
let l=t.charAt(e%i)
e=Math.floor(e/i)
return l}let l="zqjkxwbygmvdphclfauosirnte"
let s="0123456789"
return"_"+i(l)+i(s)+i(l)+i(l)}function n(){let t=Math.floor(Date.now()/2242e3)
l=s(t)
let e=document.createElement("style")
document.head.appendChild(e)
let i=["@media (prefers-color-scheme: dark) {."+l+" { color: #d0d0d0; }."+l+" a { color: white; }}","."+l+"{text-align: center; font-size: 13px; color: #6d6d6d; overflow: hidden;font-family: -apple-system, Helvetica, Arial, sans; --bg: #fcfcfc;}","."+l+" a {color: #202020; font-weight: bold; text-decoration: none; cursor: pointer;}","."+l+" span {display: inline-block; user-select: none;}"]
try{for(let t of i)e.sheet?.insertRule(t,0)}catch(t){e.textContent=i.join("\n")}}class r extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$EIl",["N$4Pl",this.#Xe,"N$tHl",this.#Ue,"N$2Nl",this.#Je,"N$LNl",this.#n])}#Xe
#Ue
#Je
get N$2Nl(){return this.#Je}#n=0
get N$LNl(){return this.#n}N$QNl(t){super.init()
l||n()
this.#Je=t}N$0Ml(){let t=window.top!=window
let i=super.N$0Ml()
{let e=i.style
e.setProperty("display","block","important")
e.setProperty("visibility","visible","important")
if(t){e.position="fixed"
e.width="100%"
e.zIndex="500"
e.bottom="0px"
e.backgroundColor="#fcfcfc"
e.color="#707070"}}let s=e.create("div")
{let t=s.style
t.setProperty("display","inline-block","important")
t.setProperty("visibility","visible","important")}let n=e.create("a",{href:"/products"})
{let i=n.style
t&&(i.color="#000000")
i.setProperty("display","inline","important")
i.setProperty("visibility","visible","important")
n.textContent=t?"purchase the musictheory.net apps":"purchase our apps"
e.listen(n,"mouseover",()=>{i.textDecoration="underline"})
e.listen(n,"mouseout",()=>{i.textDecoration="none"})}e.append(s,["If this "+this.#Je+" helps you, please ",n,t?".":" to support our site."])
this.#Xe=s
this.#Ue=n
i.appendChild(this.#Xe)
this.N$eCl(l)
return i}get N$7Nl(){function t(t){let e=window.getComputedStyle(t)
return e.display=="none"||e.visibility=="hidden"}return!this.N$Nkl.parentElement||t(this.N$Nkl)||t(this.#Xe)||t(this.#Ue)}set N$LNl(t){if(this.#n!=t){this.#n=t
let e=this.N$Nkl.style
e.height=e.lineHeight=this.#n+"px"}}}t.$.N$uFl=r})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=(t.$.N$nIl,t.$.N$PFl,t.$.N$cFl)
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$SIl",["N$kPl",this.#Ae,"N$iHl",this.#Ye,"N$aHl",this.#Ze,"N$oHl",this.#Ke,"items",this.#ti,"N$LDl",this.#ei,"N$cHl",this.#ii])}#Ye=null
#Ke=null
#Ze=null
#ti=[]
#Ae=0
#ei
get N$LDl(){return this.#ei}#ii=false
set N$cHl(e){this.#ii=e
t.gs("N$cHl",e)}get N$cHl(){return this.#ii}static get className(){return"_k1a"}N$UDl(t){super.init()
this.#ei=t}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_j1a"})
t.appendChild(i)
return i}N$pHl(){let e=new t.$.N$cIl(t.n,"N$nCl","_q1a")
let l=new i(t.n,"N$nCl","_z1a")
e.N$e1="Back"
e.action=()=>{this.#ei.N$JDl(true)}
e.N$GNl(l)
this.N$GNl(e)
return e}N$dHl(){let t=e.create("div",{class:"_e2a"})
this.N$Nkl.appendChild(t)
return t}N$vHl(t){if(t.N$1kl)return 44
let i=t.title
let l=e.create("span",{class:"_t2a"})
l.innerHTML=i??""
document.body.appendChild(l)
let s=l.offsetWidth
l.remove()
return s}N$mHl(){return this.N$Nkl.clientWidth}N$gHl(i,l,n){this.N$vHl(i)
this.N$vHl(l)
let r=this.#Ke
let o=new s(t.n,"N$yHl",l)
this.N$GNl(o)
let a=this.#Ye
let h=this.#ti.length>1?this.#Ye??this.N$pHl():null
let $=a!=h
let u=this.#Ze
let N=l.N$1kl?this.#Ze??this.N$dHl():null
let c=u!=N
this.#Ke=o
this.#Ye=h
this.#Ze=N
let d=r?.N$bHl??0
let f=o.N$bHl
let g=this.N$Nkl.getBoundingClientRect().width
let p=18
let m=0
let w=0
let v=0
let x=0
if(n){w=-(d-p)
v=g-f}else{w=g-d
v=-(f-p)}let k=r?.style
let b=o.style
let y=h?.style
let C=a?.style
let M=N?.style??null
let D=u?.style??null
e.stop(this.#Ae)
this.#Ae=e.animate(300,t=>{t=e.ease(t)
let i=String(t)
let l=String(1-t)
if(k){k.opacity=l
k.left=e.lerp(m,w,t)+"px"}if(b){b.opacity=i
b.left=e.lerp(v,x,t)+"px"}if($){y&&(y.opacity=i)
C&&(C.opacity=l)}if(c){M&&(M.opacity=i)
D&&(D.opacity=l)}},()=>{r?.N$4Ml()
h||a?.N$4Ml()
N||e.remove(u)})}N$3kl(t){t==this.#ti.at(-1)&&this.N$wHl()}N$wHl(){let i=this.#ti.at(-1)
this.#Ye?.N$4Ml()
this.#Ke?.N$4Ml()
e.remove(this.#Ze)
this.#Ke=new s(t.n,"N$yHl",i)
this.N$GNl(this.#Ke)
this.#Ye=this.#ti.length>1?this.N$pHl():null
this.#Ze=i.N$1kl?this.N$dHl():null}N$VDl(t,e){let i=this.#ti.at(-1)
this.#ti.push(t)
i&&(i.N$0kl=null)
t&&(t.N$0kl=this)
e&&i!=t?this.N$gHl(i,t,true):this.N$wHl()}N$JDl(t){if(this.#ti.length<2)return
let e=this.#ti.pop()
let i=this.#ti.at(-1)
e&&(e.N$0kl=null)
i&&(i.N$0kl=this)
t&&e!=i?this.N$gHl(e,i,false):this.N$wHl()}}t.$.N$oIl=l
class s extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$TIl",["item",this.#li])}#li
get item(){return this.#li}static get className(){return"_n2a"}N$yHl(t){super.init()
this.#li=t}N$0Ml(){let t=super.N$0Ml()
let i
if(this.#li?.N$1kl)i=e.create("div",{class:"_r2a"})
else{i=e.create("div",{class:"_i2a"})
i.innerHTML=this.#li?.title??""}t.appendChild(i)
return i}get N$bHl(){let t=this.N$Nkl.getBoundingClientRect()
let e=this.N$RMl.getBoundingClientRect()
return e.left-t.left}}t.$.N$xIl=s})();(function(){"use strict"
const e=t.$.N$kFl,i=t.$.N$cFl
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$CIl",["N$SHl",this.#si])}#si
static get className(){return"_s2a"}N$0Ml(){let i=super.N$0Ml()
i.setAttribute("role","dialog")
this.#si=new e(t.n,"N$Ckl",i,1,this)
return i}N$Okl(t){return true}N$Mkl(t){}}t.$.N$NIl=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$NIl,l=t.$.N$NFl,s=t.$.N$nIl,n=t.$.N$uIl
t.$.N$mn,t.$.N$cFl,t.$.N$eIl
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$LIl",["N$kPl",this.#Ae,"N$LHl",this.#ni,"N$IHl",this.#ri,"N$OHl",this.#oi,"delegate",this.#Ut,"N$HHl",this.#ai,"N$jHl",this.#hi,"N$CHl",this.#$i,"N$DHl",this.#ui])}#$i=null
#ni=null
#Ae=0
#oi
get N$OHl(){return this.#oi}#ui
get N$DHl(){return this.#ui}#ai=false
get N$HHl(){return this.#ai}#hi=false
get N$jHl(){return this.#hi}#Ut=null
set delegate(e){this.#Ut=e
t.gs("delegate",e)}get delegate(){return this.#Ut}#ri=null
set N$IHl(e){this.#ri=e
t.gs("N$IHl",e)}get N$IHl(){return this.#ri}N$RHl(t,e,i){this.#Ut=t
this.#oi=e
this.#ui=i}N$8Cl(i){if(this.#hi)return
this.#hi=true
let s=new o(t.n,"N$UHl",this.#oi,true)
s.N$Lkl("_o2a",this.#ai)
let r=new l(t.n,"N$Tkl",s,()=>{this.N$zHl(true)
this.#Ut?.N$NHl?.(this)})
r.N$Ekl=true
this.#Ut?.N$THl?.(this)
s.N$WHl(this.#ri,this.#ui)
let a=s.N$Nkl
this.#ni=s
this.#$i=r
e.stop(this.#Ae)
if(i){let t=r.N$Akl
this.#Ae=e.animate(250,i=>{i=e.ease(i)
let l=e.lerp(.85,1,i)
e.transform(a,0,0,l,l,i)
t.opacity=String(i)},()=>{n.N$XDl()})}}N$zHl(t){if(!this.#hi)return
this.#hi=false
let i=this.#$i
let l=this.#ni
let s=l?.N$Nkl??null
this.#$i=null
this.#ni=null
e.stop(this.#Ae)
if(t){let t=i?.N$Akl
this.#Ae=e.animate(250,i=>{i=e.ease(i)
let l=e.lerp(1,.85,i)
let n=e.lerp(1,0,i)
e.transform(s,0,0,l,l,n)
t&&(t.opacity=String(n))},()=>{i?.end()})}else i?.end()}set N$HHl(t){if(this.#ai!=t){this.#ai=t
this.#ni?.N$sDl("_o2a")}}}t.$.N$kIl=r
class o extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$OIl",["N$XHl",this.#Ni,"N$OHl",this.#oi,"N$JHl",this.#ci])}#Ni=null
#oi
get N$OHl(){return this.#oi}#ci
get N$JHl(){return this.#ci}static get className(){return"_u2a"}N$UHl(t,e){super.init()
this.#oi=t
this.#ci=e}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_a2a"})
t.appendChild(i)
if(this.#ci){let i=e.create("div",{class:"_f2a"})
t.appendChild(i)
this.#Ni=i}return i}N$5Ml(){super.N$5Ml()
if(this.#oi instanceof s){this.N$eCl("_l2a")
this.N$GNl(this.#oi.N$0kl)}this.N$GNl(this.#oi.view)}N$WHl(t,e){let i=this.N$Nkl
let l=this.style
t?.width&&(l.width=t.width+"px")
t?.height&&(l.height=t.height+"px")
let s=e.N$Nkl.getBoundingClientRect()
let n=i.getBoundingClientRect()
if(this.#Ni){let t=this.#Ni.getBoundingClientRect()
let e=t.width/2
let i=Math.round(s.width/2-(n.left-s.left)-e)
this.#Ni.style.left=i+"px"
l.transformOrigin=Math.round(100*(i+e)/n.width)+"% 0%"}else l.transformOrigin="50% 0%"}}t.$.N$AIl=o})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$cFl
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$DIl",["N$YHl",this.#di,"N$QHl",this.#fi,"rows",this.#gi])}#fi=null
#di=null
#gi=[]
get rows(){return this.#gi}static get tagName(){return"table"}N$0Ml(){let t=super.N$0Ml()
let i=e.create("tbody")
t.appendChild(i)
return i}N$kNl(){let t=0
function i(e,i){if(!e)return
let l=e.width
l||(l=i/t)
e.setAttribute("colSpan",String(i))
e.N$Nkl.style.width=l==-1?"":l*100+"%"}for(let e of this.#gi){let i=0
for(let t of e.cells){let e=t.columnSpan
e||(e=1)
i+=e}i>t&&(t=i)}this.#fi&&this.#fi.remove()
let l=e.create("tr")
l.style.padding="0"
l.style.margin="0"
l.style.border="none"
for(let i=0;i<t;i++){let i=e.create("td")
i.style.padding="0"
i.style.margin="0"
i.style.width=100/t+"%"
l.appendChild(i)}e.prepend(this.N$RMl,l)
this.#fi=l
for(let e of this.#gi){let l=0
let s=null
for(let t of e.cells){let e=t.columnSpan
e||(e=1)
l+=e
i(t,e)
s=t}l!=t&&i(s,t-l+1)}}N$0Hl(){this.#fi?.remove()
this.#di=null
this.#fi=null
this.#gi=[]
this.N$8Ml()}N$5Hl(){let t=new s
this.N$GNl(t)
this.#gi.push(t)
this.#di=t
return t}N$1Hl(e){this.#di||this.N$5Hl()
let i=new n(t.n,"N$KMl",e)
this.#di?.N$6Hl(i)
return i}N$3Hl(){return this.N$1Hl("th")}N$7Hl(){return this.N$1Hl("td")}}t.$.N$MIl=l
class s extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$HIl",["cells",this.#pi])}#pi=[]
get cells(){return this.#pi}static get tagName(){return"tr"}N$6Hl(t){this.#pi.push(t)
this.N$GNl(t)}}t.$.N$PIl=s
class n extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$jIl",["columnSpan",this.#mi,"width",this.#wi])}#mi=0
set columnSpan(e){this.#mi=e
t.gs("columnSpan",e)}get columnSpan(){return this.#mi}#wi=0
set width(e){this.#wi=e
t.gs("width",e)}get width(){return this.#wi}}t.$.N$BIl=n})();(function(){"use strict"
const e=t.$.N$cFl
class i extends e{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$IIl",["URL",this.#vi,"target",this.#xi])}#xi="_self"
get target(){return this.#xi}#vi="#"
get URL(){return this.#vi}static get tagName(){return"a"}N$0Ml(){let t=super.N$0Ml()
t.setAttribute("href",this.#vi)
t.setAttribute("target",this.#xi)
t.addEventListener("contextmenu",t=>t.stopPropagation())
return t}set URL(t){if(this.#vi!=t){this.#vi=t
this.setAttribute("href",t)}}set target(t){if(this.#xi!=t){this.#xi=t
this.setAttribute("target",t)}}}t.$.N$FIl=i})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$gn,i=t.$.N$mn,l=t.$.N$cFl
class s extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$RIl",["N$iBl",this.#ki,"padding",this.#bi,"N$nBl",this.#yi,"N$eBl",this.#Ci])}#Ci
#yi=null
#ki=null
#bi
static get className(){return"_c2a"}N$uBl(t){super.init()
this.#Ci=t
this.#bi=new i(0,0)}init(){this.N$uBl([])}N$5Ml(){super.N$5Ml()
for(let t of this.#Ci)for(let e of t)e&&this.N$GNl(e)}N$QMl(t){super.N$QMl(t)
this.#yi=t.N$C(this.#Ci.length,this.#bi.height)
let e=[]
for(let t=0;t<this.#yi.length;t++){let i=this.#yi[t]
let l=this.#Ci[t]
let s=i.N$T(l.length,this.#bi.width)
e[t]=s
for(let t=0;t<s.length;t++){let e=l[t]
e&&(e.frame=s[t])}}this.#ki=e}N$aBl(t){return new e((this.frame?.x??0)+t.x,(this.frame?.y??0)+t.y,t.width,t.height)}N$fBl(t){if(!this.#yi)throw new Error("$D$EH$")
let e=this.#yi[t]
if(!e)throw new Error(`$D$FH$${t})`)
return this.N$aBl(e)}N$lBl(t,e){if(!this.#ki)throw new Error("$D$GH$")
let i=this.#ki[t]?.[e]
if(!i)throw new Error(`$D$FH$${t}$D$HH$${e})`)
return this.N$aBl(i)}N$cBl(t,e){let i=this.#Ci[t]?.[e]
if(!i)throw new Error(`$D$IH$${t}$D$HH$${e})`)
return i}get padding(){return this.#bi.N$t()}set padding(t){if(!this.#bi.N$e(t)){this.#bi=t.N$t()
this.N$ZMl()}}}t.$.N$qIl=s})();(function(){"use strict"
const e=t.$.N$cFl
class i extends e{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$zIl",["action",this.#_,"N$9Q",this.#Mi,"N$hBl",this.#Di])}#_=null
set action(e){if(this.#_!==e){this.#_=e
this[t.o](1)}t.gs("action",e)}get action(){return this.#_}#Di=null
set N$hBl(e){if(this.#Di!==e){this.#Di=e
this[t.o](1)}t.gs("N$hBl",e)}get N$hBl(){return this.#Di}#Mi=true
set N$9Q(e){if(this.#Mi!==e){this.#Mi=e
this[t.o](1)}t.gs("N$9Q",e)}get N$9Q(){return this.#Mi}N$2Ol(){super.N$2Ol()
let t=!this.#Mi
let e=this.#Di
let i=!!this.#_&&!t
this.N$Lkl("actionable",i)
this.N$Lkl("disabled",t)
e&&!t?this.setAttribute("title",e):this.removeAttribute("title")}sendAction(){this.#_&&this.#_()}}t.$.N$UIl=i})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$UIl,i=t.$.N$vn,l=t.$.N$kFl
t.$.N$cFl
class s extends e{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$XIl",["N$xMl",this.#Yt,"N$dBl",this.#Ti,"N$SHl",this.#si])}#Yt=null
#Ti=false
#si
static get className(){return"_h2a"}N$0Ml(){let e=super.N$0Ml()
e.setAttribute("role","button")
this.#si=new l(t.n,"N$Ckl",e,2,this)
return e}N$1Ml(){super.N$1Ml()
this.N$mBl?.N$eCl("_p2a")}N$2Ol(){super.N$2Ol()
let t=!this.N$9Q
this.N$Lkl("active",!t&&this.#Ti)
document.body.classList.toggle("_d2a",!t&&this.#Ti)}N$Okl(t){if(!this.N$9Q)return false
if(!this.action)return false
let e=this.N$mBl
let l=t.N$cMl
let s=l.x-window.pageXOffset
let n=l.y-window.pageYOffset
this.#Yt=l
if(e){let t=e.N$Nkl.getBoundingClientRect()
if(s<t.left||s>t.right||n<t.top||n>t.bottom){let t=this.N$Nkl.getBoundingClientRect()
this.N$gBl(new i(s-t.left,n-t.top))}}if(!this.#Ti){this.N$yBl()
this.#Ti=true}this.N$6Ml()
return true}N$Mkl(t){if(!this.#Yt)return
let e=t.N$cMl
let i=e.x-this.#Yt.x
let l=e.y-this.#Yt.y
this.#Ti&&this.N$bBl(i,l)}N$Dkl(t){if(this.#Ti){this.#Ti=false
this.N$wBl()
this.#Yt=null}this.N$6Ml()}N$gBl(t){}N$yBl(){}N$bBl(t,e){}N$wBl(){}get N$mBl(){return null}}t.$.N$WIl=s})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$WIl,l=(t.$.N$vn,t.$.N$mn),s=t.$.N$cFl
t.$.N$gn
class n extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$JIl",["N$jBl",this.#Ii,"N$OBl",this.#Ai,"N$LBl",this.#Li,"N$DBl",this.#Si,"N$zBl",this.#Vi,"N$CBl",this.#Ei,"N$mBl",this.#Bi,"N$XBl",this.#Fi,"N$RBl",this.#Pi,"N$xBl",this.#Oi,"N$IBl",this.#Hi,"N$EBl",this.#ji,"N$HBl",this.#Ri,"N$JBl",this.#Gi,"value",this.#Wi])}#ji
#Oi
#Bi
#Ei=0
#Li=0
#Ai=0
#Si=0
#Wi=0
get value(){return this.#Wi}#Ri=0
get N$HBl(){return this.#Ri}#Ii=null
set N$jBl(e){if(this.#Ii!==e){this.#Ii=e
this[t.o](1)}t.gs("N$jBl",e)}get N$jBl(){return this.#Ii}#Hi
set N$IBl(e){if(this.#Hi!==e){this.#Hi=e
this[t.o](1)}t.gs("N$IBl",e)}get N$IBl(){return this.#Hi}#Pi
set N$RBl(e){if(this.#Pi!==e){this.#Pi=e
this[t.o](1)}t.gs("N$RBl",e)}get N$RBl(){return this.#Pi}#Vi
set N$zBl(e){if(this.#Vi!==e){this.#Vi=e
this[t.o](2)}t.gs("N$zBl",e)}get N$zBl(){return this.#Vi}#Fi=0
set N$XBl(e){if(this.#Fi!==e){this.#Fi=e
this[t.o](2)}t.gs("N$XBl",e)}get N$XBl(){return this.#Fi}#Gi=0
set N$JBl(e){if(this.#Gi!==e){this.#Gi=e
this[t.o](2)}t.gs("N$JBl",e)}get N$JBl(){return this.#Gi}static get className(){return"_v2a"}init(){super.init()
this.N$zBl=new l(28,28)
this.N$IBl="rgba(0, 0, 0, 0.5)"
this.N$RBl="rgba(0, 0, 0, 0.2)"}N$5Ml(){super.N$5Ml()
this.#ji=new s(t.n,"N$nCl","_m2a")
this.#Oi=new s(t.n,"N$nCl","_g2a")
this.#Bi=new s(t.n,"N$nCl","_y2a")
this.#Bi.setAttribute("role","slider")
this.N$9Ml([this.#ji,this.#Oi,this.#Bi])}N$2Ol(){super.N$2Ol()
let t=this.#Ri?this.#Ri-1:1
let e=this.#Wi/t
this.#ji.style.backgroundColor=this.#Hi
this.#Oi.style.backgroundColor=this.#Pi
this.#Bi.setAttribute("aria-valuemin","0")
this.#Bi.setAttribute("aria-valuemax",""+t)
this.#Bi.setAttribute("aria-valuenow",""+this.#Wi)
this.#Ii?this.#Bi.setAttribute("aria-valuetext",this.#Ii):this.#Bi.removeAttribute("aria-valuetext")
if(this.#Si!=e){this.#Si=e
this.N$ZMl()}}N$QMl(t){super.N$QMl(t)
let e=this.#Vi.width
let i=this.#Vi.height
let l=this.#Bi.style
l.width=e+"px"
l.height=i+"px"
l.top=Math.round((t.height-i)/2)+"px"
l.borderRadius=Math.round(e/2)+"px"
let s=this.#Fi
let n=t.width-(this.#Fi+this.#Gi+this.#Vi.width)
this.#Li=s
this.#Ai=n
let r=t.N$y(2).N$d(this.#Fi,this.#Fi+this.#Gi)
let[o,a]=r.N$k(Math.round(r.width*this.#Si),0)
let h=t.N$m(e,i)
h.x=s+this.#Si*n
this.#Bi.frame=h
this.#ji.frame=o
this.#Oi.frame=a}N$QBl(t){let i=this.#Ri?this.#Ri-1:1
let l=Math.round(e.clamp((t-this.#Li)/this.#Ai,0,1)*i)
let s=this.value
if(s!=l){this.value=l
this.sendAction()}}get N$mBl(){return this.#Bi}N$gBl(t){this.N$QBl(t.x-Math.round(this.#Vi.width/2))
this.N$ZMl()}N$yBl(){let t=this.N$Nkl.getBoundingClientRect()
let e=this.#Bi.N$Nkl.getBoundingClientRect()
this.#Ei=e.left-t.left}N$bBl(t,e){this.N$QBl(this.#Ei+t)}N$wBl(){this.sendAction()}set value(t){this.#Ri&&(t=e.clamp(t,0,this.#Ri-1))
if(t!=this.#Wi){this.#Wi=t
this.N$6Ml()}}set N$HBl(t){if(this.#Ri!=t){this.#Ri=t
this.value=this.value
this.N$6Ml()}}}t.$.N$VIl=n})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$UIl,l=t.$.N$SFl,s=t.$.N$kFl
class n extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$QIl",["N$GBl",this.#_i,"N$SHl",this.#si])}#_i
#si
static get tagName(){return"input"}static get className(){return"_b2a"}N$0Ml(){let i=super.N$0Ml()
i.setAttribute("type","text")
e.listen(i,"keydown",t=>{let e=l.N$rkl(t.keyCode)
if(this.isActive){if(e=="Escape"){this.blur()
t.preventDefault()}else if(e=="Return"||e=="Enter"){this.sendAction()
t.preventDefault()}t.stopPropagation()}})
e.listen(i,"keyup",t=>{this.isActive&&t.stopPropagation()})
this.#si=new s(t.n,"N$Ckl",i,0,null)
this.#_i=i
return i}get isActive(){return document.activeElement==this.#_i}blur(){this.#_i.blur()}set placeholder(t){t?this.setAttribute("placeholder",t):this.removeAttribute("placeholder")}get placeholder(){return this.getAttribute("placeholder")}get N$9Q(){return super.N$9Q}set N$9Q(t){super.N$9Q=t
t?this.#_i.removeAttribute("disabled"):this.#_i.setAttribute("disabled","disabled")}set text(t){this.#_i.value=t}get text(){return this.#_i.value}}t.$.N$KIl=n})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$UIl,l=t.$.N$SFl,s=t.$.N$vn,n=t.$.N$kFl
class r extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$GIl",["N$7Bl",this.#zi,"N$5Bl",this.#Qi,"N$6Bl",this.#qi,"N$9Bl",this.#Xi,"N$4Bl",this.#Ui,"N$ZBl",this.#Ji,"N$SHl",this.#si])}#Ji=0
#si
#Qi=false
#qi=false
#zi=0
set N$7Bl(e){this.#zi=e
t.gs("N$7Bl",e)}get N$7Bl(){return this.#zi}#Xi=0
set N$9Bl(e){this.#Xi=e
t.gs("N$9Bl",e)}get N$9Bl(){return this.#Xi}#Ui=0
set N$4Bl(e){this.#Ui=e
t.gs("N$4Bl",e)}get N$4Bl(){return this.#Ui}static get className(){return"_w2a"}N$0Ml(){let e=super.N$0Ml()
e.setAttribute("role","button")
this.#si=new n(t.n,"N$Ckl",e,1,this)
return e}N$tjl(){if(this.#Ji){clearTimeout(this.#Ji)
this.#Ji=0}}N$njl(){this.N$tjl()
this.#si.isActive&&this.N$rjl()
this.#Ui&&(this.#Ji=setTimeout(()=>{this.N$njl()},this.#Ui))}N$Okl(t){if(!this.N$9Q)return false
if(!this.action)return false
this.N$tjl()
let e=this.#zi
let i=this.#Xi||this.#Ui
if(e==2&&i){this.#Ji=setTimeout(()=>{this.N$njl()},i)
this.N$rjl()}else e==1&&this.N$rjl()
let l=this.#si.N$cMl
let n=l.x-window.pageXOffset
let r=l.y-window.pageYOffset
let o=this.N$Nkl.getBoundingClientRect()
this.N$ijl(new s(n-o.left,r-o.top))
this.N$6Ml()
return true}N$Mkl(t){this.N$6Ml()}N$Dkl(t){this.N$tjl()
this.#zi==0&&t.isActive&&this.N$rjl()
this.N$sjl()
this.N$6Ml()}N$2Ol(){super.N$2Ol()
this.N$Lkl("pressed",this.N$ojl)}get N$ojl(){return this.N$9Q&&(this.#Qi||this.#si.isActive)}N$ujl(){if(this.#qi)return
this.setAttribute("tabindex","0")
e.listen(this.N$Nkl,"keydown",t=>{let e=l.N$rkl(t.keyCode)
if(this.N$9Q){if(e=="Return"||e=="Enter"){this.sendAction()
t.preventDefault()}t.stopPropagation()}})
this.#qi=true}N$ajl(){if(this.N$9Q){this.#Qi=true
this.N$6Ml()
setTimeout(()=>{this.#Qi=false
this.N$6Ml()
this.N$rjl()},100)}}N$ijl(t){}N$sjl(){}N$rjl(){this.sendAction()}}t.$.N$cIl=r})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$sFl,l=t.$.N$cIl,s=t.$.N$OFl
t.$.N$vn
class n extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$YIl",["N$pjl",this.#Yi,"N$vjl",this.#Zi,"N$Sjl",this.#Ki,"icon",this.#tl,"N$fjl",this.#el,"N$78",this.#il,"N$yjl",this.#ll,"N$wjl",this.#sl,"N$cjl",this.#nl,"N$Cjl",this.#rl,"N$Tjl",this.#ol,"tag",this.#al,"title",this.#H])}#el=null
#nl=0
#Yi
#Zi
#al=0
set tag(e){this.#al=e
t.gs("tag",e)}get tag(){return this.#al}#H=null
get title(){return this.#H}#tl=0
get icon(){return this.#tl}#ll=false
get N$yjl(){return this.#ll}#sl=null
set N$wjl(e){this.#sl=e
t.gs("N$wjl",e)}get N$wjl(){return this.#sl}#Ki=0
set N$Sjl(e){if(this.#Ki!==e){this.#Ki=e
this[t.o](1)}t.gs("N$Sjl",e)}get N$Sjl(){return this.#Ki}#ol=0
set N$Tjl(e){if(this.#ol!==e){this.#ol=e
this[t.o](1)}t.gs("N$Tjl",e)}get N$Tjl(){return this.#ol}#rl=0
set N$Cjl(e){if(this.#rl!==e){this.#rl=e
this[t.o](1)}t.gs("N$Cjl",e)}get N$Cjl(){return this.#rl}#il=false
set N$78(e){if(this.#il!==e){this.#il=e
this[t.o](1)}t.gs("N$78",e)}get N$78(){return this.#il}static get className(){return"_x2a"}init(){super.init()
let t=i.N$JNl
this.#ol=t?12:11
this.#rl=t?2:0}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_k2a"})
let l=e.create("div",{class:"_j2a"})
t.setAttribute("role","button")
t.appendChild(l)
l.appendChild(i)
this.#Yi=l
this.#Zi=i
return i}N$2Ol(){super.N$2Ol()
{let t=this.#Yi.style
let e=this.#Ki
let i=this.#ol+"px"
let l=this.#rl+"px"
t.borderTopLeftRadius=e&1?i:l
t.borderTopRightRadius=e&2?i:l
t.borderBottomLeftRadius=e&4?i:l
t.borderBottomRightRadius=e&8?i:l}this.N$Lkl("selected",this.N$78)
if(this.#el){let t=false
t=!!i.N$JNl||this.N$78&&this.N$9Q
this.#el.N$Ajl=t
this.#el.N$9Q=this.N$9Q}}N$Ojl(){if(this.#nl){clearTimeout(this.#nl)
this.#nl=0}}N$ijl(t){if(this.#sl){let t=this.#sl
this.#nl=setTimeout(()=>{this.N$Ojl()
t()},500)}}N$sjl(){super.N$sjl()
this.N$Ojl()}N$Mjl(t){this.N$Sjl=this.N$Sjl|t}N$Djl(t){this.N$Sjl=this.N$Sjl&~t}set title(t){if(this.#H!=t){this.icon=0
this.#H=t
let i=this.N$RMl
e.empty(i)
t&&e.append(i,s(t))}}set icon(e){if(this.#tl!=e){this.title=null
this.#tl=e
this.#el?.N$4Ml()
this.#el=null
if(e!=0){this.#el=new t.$.N$ZIl(t.n,"N$Pjl",e)
this.N$GNl(this.#el)}this.N$6Ml()}}set N$yjl(t){if(this.#ll!=t){this.#ll=t
this.N$Lkl("_q2a",this.#ll)}}}t.$.N$RFl=n})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$cFl
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}static get className(){return"_z2a"}N$0Ml(){let t=super.N$0Ml()
let i
t.appendChild(e.create("div",{class:"_e3a"},i=e.create("div",{class:"_t3a"})))
return i}}t.$.N$0Il=l})();(function(){"use strict"
const e=t.$.N$sFl,i=(t.$.N$xit,t.$.N$cFl)
class l extends i{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$5Il",["icon",this.#tl,"N$9Q",this.#Mi,"N$Ajl",this.#hl])}#tl
get icon(){return this.#tl}#hl=false
get N$Ajl(){return this.#hl}#Mi=false
get N$9Q(){return this.#Mi}static get className(){return"_n3a"}static N$Bjl(t){let e=0
t==34?e=38:t==22?e=39:t==28?e=40:t==26?e=41:t==32?e=42:t==30?e=43:t==24?e=44:t==-1&&(e=45)
return e}static N$jjl(t){let e=0
t>=-7&&t<=7&&(e=[13,12,11,10,9,8,7,6,14,15,16,17,18,19,20][t+7])
return e}N$Pjl(t){super.init()
this.#tl=t
this.#Mi=true
this.N$Fjl()}N$Fjl(){let t=1
let i=[0,0,0,0]
let l=this.#tl
l==1?i=[120,0,13,20]:l==2?i=[135,0,7,20]:l==3?i=[144,0,5,20]:l==4?i=[151,0,6,20]:l==5?i=[159,0,10,10]:l==6?i=[175,0,13,1]:l==7?i=[60,0,6,18]:l==8?i=[60,0,14,26]:l==9?i=[60,0,22,26]:l==10?i=[60,0,30,26]:l==11?i=[60,0,38,26]:l==12?i=[60,0,46,26]:l==13?i=[60,0,54,26]:l==14?i=[0,0,6,20]:l==15?i=[0,0,14,30]:l==16?i=[0,0,22,30]:l==17?i=[0,0,30,30]:l==18?i=[0,0,38,30]:l==19?i=[0,0,46,30]:l==20?i=[0,0,54,30]:l==21?i=[0,64,23,14]:l==22?i=[24,64,16,24]:l==23?i=[42,64,15,27]:l==24?i=[58,64,45,24]:l==25?i=[104,64,26,30]:l==26?i=[131,64,18,22]:l==27?i=[150,64,18,22]:l==28?i=[169,64,24,26]:l==29?i=[195,64,12,26]:l==30?i=[209,64,30,20]:l==31?i=[240,64,22,20]:l==32?i=[0,202,20,20]:l==33?i=[20,202,20,20]:l==34?i=[40,202,20,20]:l==35?i=[60,202,20,20]:l==36?i=[80,202,20,20]:l==37?i=[102,202,30,20]:l==38?i=[0,135,43,65]:l==39?i=[43,135,43,65]:l==40?i=[86,135,43,65]:l==41?i=[129,135,43,65]:l==42?i=[172,135,43,65]:l==43?i=[215,135,43,65]:l==44?i=[258,135,43,65]:l==45?i=[172,204,73,41]:l==46?i=[254,204,46,37]:l==47?i=[266,0,8,10]:l==48?i=[172,248,79,32]:l==49&&(i=[254,248,79,32])
e.N$JNl||(l==1?i=[220,0,11,18]:l==2?i=[232,0,6,18]:l==3?i=[240,0,5,18]:l==4?i=[246,0,6,20]:l==5?i=[254,0,9,9]:l==26?i=[190,0,12,16]:l==27&&(i=[204,0,12,16]))
0
this.#hl&&(this.#tl>=1&&this.#tl<=37?i[1]+=32:this.#tl>=48&&this.#tl<=49&&(i[1]+=36))
this.#Mi||(t*=.35)
this.#tl==6&&(t*=.35)
let s=this.style
s.opacity=String(t)
s.backgroundPosition="-"+i[0]+"px -"+i[1]+"px"
s.width=i[2]+"px"
s.height=i[3]+"px"}set N$9Q(t){if(this.#Mi!=t){this.#Mi=t
this.N$Fjl()}}set N$Ajl(t){if(this.#hl!=t){this.#hl=t
this.N$Fjl()}}}t.$.N$ZIl=l})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$0Il,l=t.$.N$cIl,s=t.$.N$NIl,n=t.$.N$NFl,r=t.$.N$cFl
class o{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$1Il",["N$Rjl",this.#$l,"N$kPl",this.#Ae,"N$xPl",this.#ul,"buttons",this.#z,"N$ekl",this.#Nl,"delegate",this.#Ut,"N$Wjl",this.#cl,"N$jHl",this.#hi,"message",this.#U,"N$Ijl",this.#dl,"N$CHl",this.#$i,"title",this.#H])}#$i=null
#dl=null
#$l=null
#z=[]
#Ae=0
#Nl=-1
get N$ekl(){return this.#Nl}#cl=-1
get N$Wjl(){return this.#cl}#ul=-1
get N$xPl(){return this.#ul}#H
get title(){return this.#H}#U
get message(){return this.#U}#hi=false
get N$jHl(){return this.#hi}#Ut
set delegate(e){this.#Ut=e
t.gs("delegate",e)}get delegate(){return this.#Ut}N$9Cl(t,e,i,l,s,n){this.#H=e
this.#U=i
this.#Ut=t
if(n)for(let t of n)this.N$Jjl(t)
if(s){let t=this.N$Jjl(s)
this.N$Wjl=t}if(l){let t=this.N$Jjl(l)
this.N$ekl=t}}N$8Cl(e){if(this.#hi)return
this.#hi=true
let l=new i
l.N$eCl("_r3a")
let r=new n(t.n,"N$Tkl",l,()=>{this.N$zHl(true)})
let o=new s
let h=new a(t.n,"N$Kjl",this.#H,this.#U)
o.N$GNl(h)
l.N$GNl(o)
this.#z.length>2&&(this.#z[this.#z.length-1].N$Qjl=true)
h.N$9Ml(this.#z)
this.#$i=r
this.#dl=o
this.#$l=h
this.N$Gjl(true,e,null)}N$zHl(t){this.N$Yjl(t,this.#Nl)}N$Gjl(t,i,l){let s=t?0:1
let n=t?1:0
e.stop(this.#Ae)
if(i&&this.#$i&&this.#dl){let i=this.#$i.N$Akl
this.#dl.N$Nkl.offsetHeight
let r=this.#dl.N$Nkl
let o=t?.85:1
let a=t?1:.85
this.#Ae=e.animate(250,t=>{t=e.ease(t)
let l=e.lerp(o,a,t)
let h=e.lerp(s,n,t)
e.transform(r,0,0,l,l,h)
i.opacity=String(h)},l)}else l&&l()}N$Jjl(e){let i=this.N$Zjl
let l=new h(t.n,"N$0jl",e)
this.#z.push(l)
i==this.#cl&&(l.N$5jl=true)
i==this.#Nl&&(l.cancel=true)
l.action=()=>{this.N$1jl(l)}
return i}N$Yjl(t,e){if(!this.#hi)return
this.#hi=false
this.#Ut?.N$4Cl?.(this,e)
let i=this.#$i
this.#dl
this.N$Gjl(false,t,()=>{i?.end()})
this.#$i=null
this.#dl=null
this.#$l=null
setTimeout(()=>{this.#Ut?.N$TPl?.(this,e)},500)}N$1jl(t){let e=this.#z.indexOf(t)
if(e<0)return
this.N$Yjl(true,e)}N$6jl(t){if(t<0||t>=this.#z.length)return null
return this.#z[t]}N$3jl(t){return this.N$6jl(t)?.title??null}set N$Wjl(t){if(this.#cl!=t){let e=this.N$6jl(this.#cl)
e&&(e.N$5jl=false)
this.#cl=t
let i=this.N$6jl(t)
i&&(i.N$5jl=true)}}set N$xPl(t){if(this.#ul!=t){let e=this.N$6jl(this.#ul)
e&&(e.bold=false)
this.#ul=t
let i=this.N$6jl(t)
i&&(i.bold=true)}}set N$ekl(t){if(this.#Nl!=t){let e=this.N$6jl(this.#Nl)
e&&(e.cancel=false)
this.#Nl=t
let i=this.N$6jl(t)
i&&(i.cancel=true)}}get N$Zjl(){return this.#z.length}}t.$.N$EFl=o
class a extends r{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$3Il",["message",this.#U,"N$7jl",this.#fl,"title",this.#H,"N$7Dl",this.#Ce])}#Ce=null
#fl=null
#H
get title(){return this.#H}#U
get message(){return this.#U}static get className(){return"_i3a"}N$Kjl(t,e){super.init()
this.#H=t
this.#U=e}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_s3a"})
t.appendChild(i)
return i}N$5Ml(){super.N$5Ml()
if(this.#H){let e=new r(t.n,"N$nCl","_o3a")
e.N$oDl=this.#H
this.N$GNl(e)
this.#Ce=e}if(this.#U){let e=new r(t.n,"N$nCl","_u3a")
e.N$oDl=this.#U
this.N$GNl(e)
this.#fl=e}}}t.$.N$6Il=a
class h extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$2Il",["bold",this.#gl,"cancel",this.#pl,"N$5jl",this.#ml,"N$Qjl",this.#wl,"title",this.#H])}#H
get title(){return this.#H}#ml=false
get N$5jl(){return this.#ml}#pl=false
get cancel(){return this.#pl}#gl=false
get bold(){return this.#gl}#wl=false
get N$Qjl(){return this.#wl}static get className(){return"_a3a"}N$0jl(t){super.init()
this.#H=t}N$0Ml(){let t=super.N$0Ml()
t.textContent=this.#H
return t}set N$5jl(t){if(this.#ml!=t){this.#ml=t
this.N$Lkl("destructive",t)}}set cancel(t){if(this.#pl!=t){this.#pl=t
this.N$Lkl("cancel",t)}}set bold(t){if(this.#gl!=t){this.#gl=t
this.N$Lkl("bold",t)}}set N$Qjl(t){if(this.#wl!=t){this.#wl=t
this.N$Lkl("top-margin",t)}}}t.$.N$7Il=h})()})()
