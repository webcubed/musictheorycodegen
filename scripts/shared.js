/*! @license

(c) 2000-2025 musictheory.net, LLC. All rights reserved.

This file is licensed only for use in providing musictheory.net's
online services and is subject to the Source Code Policy stated
at https://www.musictheory.net/legal 

*/
(function(){"use strict"
const t=Symbol()
const e=Symbol()
const i=Symbol()
const s=Symbol()
function n(s,n,r,...h){if(n===t)return
n===e?s[r](...h):s.init?.(n,r,...h)
s[i]?.()}globalThis[Symbol.for("__N$$__")]={$:{},f:{},i:n,x:t,n:e,p:i,o:s,r:null}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")]
const e=Symbol()
function i(e,i){let s=[]
for(let t=0;t<i.length;){let e=i[t++]
let n=i[t++]
n===void 0&&s.push(`'${e}'`)}if(s.length)try{throw new Error(`'${e}' has undefined props after init: ${s}`)}catch(e){t.r?.(e)}}function s(e,i){if(i===void 0)try{throw new Error(`'${e}' is undefined`)}catch(e){t.r?.(e)}}function n(e,i){if(i===void 0)try{throw new Error(`Setting '${e}' to undefined.`)}catch(e){t.r?.(e)}}function r(t){globalThis.console?.log(t)}if(!t.g){t.g=e
t.gi=i
t.gg=s
t.gs=n
t.r=r
let h=t.i
t.i=function(i,s,...n){h(i,s,...n)
s!==t.x&&i[e]?.()}}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")];(function(){"use strict"
function e(t,e){if(e===void 0){e=t
t=0}return t+Math.floor(Math.random()*(e-t+1))}const i={isArray(t){return Array.isArray(t)},isBoolean(t){return t===true||t===false},isFunction(t){return typeof t=="function"},isNumber(t){return typeof t=="number"},isString(t){return typeof t=="string"},each(t,e){Array.isArray(t)?t.forEach(e):t&&Object.keys(t).forEach(i=>e(t[i],i,t))},map(t,e){return Array.isArray(t)?t.map(e):t?Object.keys(t).map(i=>e(t[i],i,t)):[]},every(t,e){return!!t&&t.every(e)},some(t,e){return!!t&&t.some(e)},first(t){return t?t[0]:void 0},last(t){return t?t[t.length-1]:void 0},includes(t,e){return!!t&&t.includes(e)},sample(t){let i=t.length
return i?t[e(0,i-1)]:void 0},clamp(t,e,i){if(t===t){t=t<=i?t:i
t=t>=e?t:e}return t},mixin(t){Object.assign(i,t)},without(t,...e){return t?t.filter(t=>!e.includes(t)):[]},uniq(t){return[...new Set(t)]},random:e}
t.$.N$2t=i})();(function(){"use strict"
const e=t.$.N$2t
function i(t,e){if(!t){e=e?`: ${e}`:""
throw new Error(`Assertion failed${e}`)}}function s(t){let e=arguments
for(let i=1,s=e.length;i<s;i++)t=t.replace(new RegExp("%"+i,"g"),e[i])
return t}function n(t){let e=[]
function i(t,i){if(typeof i!=="object"||i===null)return i
while(e.length>0&&e[e.length-1]!==this)e.pop()
if(e.includes(i)||i instanceof globalThis.Node)return i.toString()
e.push(i)
return i}return JSON.stringify(t,i,"    ")}function r(){let t=""
for(let e=0;e<16;e++){let i=Math.random()*256|0
e!=4&&e!=6&&e!=8&&e!=10||(t+="-")
e==6?i=64|i&15:e==8&&(i=128|i&63)
let s=i.toString(16)
t+=s.length==1?"0"+s:s}return t}function h(){let t=Array.prototype.join.apply(arguments,[" "])
if(globalThis.console&&globalThis.console.log)globalThis.console.log(t)
else try{console.log(t)}catch(t){}}function l(t){return t.sort((t,e)=>t-e)}function u(t,e){return t-e*Math.floor(t/e)}e.mixin({assert:i,format:s,inspect:n,log:h,uuid:r,nsort:l,mod:u})})();(function(){"use strict"})();(function(){"use strict"
class e{x
y
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t,e){this.x=t??0
this.y=e??0}copy(){return new e(this.x,this.y)}N$e(t){return this.x==t.x&&this.y==t.y}}t.$.N$9t=e})();(function(){"use strict"
class e{width
height
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t,e){this.width=t??0
this.height=e??0}copy(){return new e(this.width,this.height)}N$t(){return new t.$.N$4t(0,0,this.width,this.height)}N$e(t){return this.width==t.width&&this.height==t.height}}t.$.N$8t=e})();(function(){"use strict"
t.$.N$9t
const e=t.$.N$8t
class i{x
y
width
height
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t,e,i,s){this.x=t??0
this.y=e??0
this.width=i??0
this.height=s??0}get N$n(){return this.x+this.width}get N$r(){return this.y+this.height}set N$n(t){this.x=t-this.width}set N$r(t){this.y=t-this.height}get N$i(){return this.x+Math.round(this.width/2)}get N$s(){return this.y+Math.round(this.height/2)}get left(){return this.x}get right(){return this.x+this.width}get top(){return this.y}get bottom(){return this.y+this.height}set left(t){this.x=t}set right(t){this.x=t-this.width}set top(t){this.y=t}set bottom(t){this.y=t-this.height}get N$o(){return this.x}get N$u(){return this.x+this.width}get N$a(){return this.y}get N$f(){return this.y+this.height}set N$o(t){this.width+=this.x-t
this.x=t}set N$u(t){this.width=t-this.left}set N$a(t){this.height+=this.y-t
this.y=t}set N$f(t){this.height=t-this.left}copy(){return new i(this.x,this.y,this.width,this.height)}N$t(){return new i(0,0,this.width,this.height)}N$l(){return new e(this.width,this.height)}inset(t,e){return new i(this.x+t,this.y+e,this.width-t*2,this.height-e*2)}N$c(t,e){return new i(this.x+t,this.y,this.width-(t+e),this.height)}N$h(t,e){return new i(this.x,this.y+t,this.width,this.height-(t+e))}N$p(t,e,s,n){return new i(this.x+t,this.y+e,this.width-(t+s),this.height-(e+n))}N$e(t){return this.x==t.x&&this.y==t.y&&this.width==t.width&&this.height==t.height}N$d(t){return t.x>=this.x&&t.x<=this.N$n&&t.y>=this.y&&t.y<=this.N$r}}t.$.N$4t=i})();(function(){"use strict"
const e=t.$.N$9t,i=t.$.N$4t
class s{a
b
c
d
N$v
N$m
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t=1,e=0,i=0,s=1,n=0,r=0){this.a=t
this.b=e
this.c=i
this.d=s
this.N$v=n
this.N$m=r}copy(){return new s(this.a,this.b,this.c,this.d,this.N$v,this.N$m)}N$e(t){return this.a==t.a&&this.b==t.b&&this.c==t.c&&this.d==t.d&&this.N$v==t.N$v&&this.N$m==t.N$m}N$g(t,e){return[t*this.a+e*this.c+this.N$v,t*this.b+e*this.d+this.N$m]}N$y(t,i){return new e(...this.N$g(t,i))}N$b(t){return new e(...this.N$g(t.x,t.y))}N$w(t){let e=t.x
let s=t.y
let n=t.x+t.width
let r=t.y+t.height
let[h,l]=this.N$g(e,s)
let[u,o]=this.N$g(n,s)
let[$,a]=this.N$g(e,r)
let[N,f]=this.N$g(n,r)
e=Math.min(h,u,$,N)
n=Math.max(h,u,$,N)
s=Math.min(l,o,a,f)
r=Math.max(l,o,a,f)
return new i(e,s,n-e,r-s)}scale(t,e){return new s(this.a*t,this.b*t,this.c*e,this.d*e,this.N$v,this.N$m)}translate(t,e){return new s(this.a,this.b,this.c,this.d,this.N$v+this.a*t+this.c*e,this.N$m+this.b*t+this.d*e)}rotate(t){let e=Math.sin(t)
let i=Math.cos(t)
return new s(this.a*i+this.c*e,this.b*i+this.d*e,this.c*i-this.a*e,this.d*i-this.b*e,this.N$v,this.N$m)}concat(t){return new s(this.a*t.a+this.b*t.c,this.a*t.b+this.b*t.d,this.c*t.a+this.d*t.c,this.c*t.b+this.d*t.d,this.N$v*t.a+this.N$m*t.c+t.N$v,this.N$v*t.b+this.N$m*t.d+t.N$m)}}t.$.N$en=s})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$4t
t.$.N$9t,t.$.N$8t,t.$.N$en,t.$.N$tn
e.mixin({scaleRound(t,e){return Math.round(t*e)/e},scaleFloor(t,e){return Math.floor(t*e)/e},scaleCeil(t,e){return Math.ceil(t*e)/e},interpolate(t,e){let i=e[0]
let s=e[1]
let n=i
let r=s
let h=2
let l=e.length-1
if(t<=s)return i
while(h<l){n=e[h++]
r=e[h++]
if(t>s&&t<=r)return i+(n-i)*(t-s)/(r-s)
i=n
s=r}return n}})
e.edgeInsets={make:function(t,e,i,s){return{top:t,left:e,bottom:i,right:s}},makeZero:function(){return{top:0,left:0,bottom:0,right:0}},copy:function(t){return t?{top:t.top,left:t.left,bottom:t.bottom,right:t.right}:null},equalToEdgeInsets:function(t,e){return(t?t.left:0)===(e?e.left:0)&&(t?t.top:0)===(e?e.top:0)&&(t?t.right:0)===(e?e.right:0)&&(t?t.bottom:0)===(e?e.bottom:0)},insetRect(t,e){return new i(t.x+e.left,t.y+e.top,t.width-(e.left+e.right),t.height-(e.top+e.bottom))}}
e.rect={assign:function(t,e){if(t&&e){t.x=e.x
t.y=e.y
t.width=e.width
t.height=e.height}},union:function(t,e){if(!t)return e
if(!e)return t
let s=Math.min(t.x,e.x)
let n=Math.min(t.y,e.y)
let r=Math.max(t.x+t.width,e.x+e.width)
let h=Math.max(t.y+t.height,e.y+e.height)
return new i(s,n,r-s,h-n)},intersection:function(t,e){if(!t||!e)return null
let s=Math.max(t.x,e.x)
let n=Math.max(t.y,e.y)
let r=Math.min(t.x+t.width,e.x+e.width)-s
let h=Math.min(t.y+t.height,e.y+e.height)-n
if(r<0||h<0)return null
return new i(s,n,r,h)},makeZeroArray:function(t){let e=[]
for(let s=0;s<t;s++)e.push(new i)
return e},center:function(t,e){if(!t||!e)return
t.x=e.x+Math.round((e.width-t.width)/2)
t.y=e.y+Math.round((e.height-t.height)/2)},centerHorizontal:function(t,e){if(!t||!e)return
t.x=e.x+Math.round((e.width-t.width)/2)},centerVertical:function(t,e){if(!t||!e)return
t.y=e.y+Math.round((e.height-t.height)/2)},splitHorizontal:function(t,s,n,r,h){if(!n)return
t||(t=new i)
s||(s=new i)
e.rect.assign(t,n)
e.rect.assign(s,n)
if(r>=0){t.width=r
s.x=t.N$n+h
s.width=n.N$n-s.x}else{s.width=-r
s.x=n.width-s.width
t.width=s.x-t.x-h}},splitVertical:function(t,s,n,r,h){if(!n)return
t||(t=new i)
s||(s=new i)
e.rect.assign(t,n)
e.rect.assign(s,n)
if(r>=0){t.height=r
s.y=t.N$r+h
s.height=n.N$r-s.y}else{s.height=-r
s.y=n.height-s.height
t.height=s.y-t.y-h}},bisectHorizontal:function(t,s,n,r){if(!n)return
t||(t=new i)
s||(s=new i)
e.rect.assign(t,n)
e.rect.assign(s,n)
t.width=Math.round((n.width-r)/2)
s.x=t.N$n+r
s.width=n.N$n-s.x},bisectVertical:function(t,s,n,r){if(!n)return
t||(t=new i)
s||(s=new i)
e.rect.assign(t,n)
e.rect.assign(s,n)
t.height=Math.round((n.height-r)/2)
s.y=t.N$r+r
s.height=n.N$r-s.y},multisectHorizontal:function(t,i,s){let n=t.length-1
let r=0
if(s)for(let t=0;t<n;t++)r+=s[t]||0
let h=(i.width-r)/t.length
let l=0
let u=i.copy()
for(let i=0;i<=n;i++){let r=h+l
let o=Math.round(r)
l=r-o
u.width=o
e.rect.assign(t[i],u)
i<n&&(u.x=u.N$n+(s&&s[i]||0))}},multisectVertical:function(t,i,s){let n=t.length-1
let r=0
if(s)for(let t=0;t<n;t++)r+=s[t]||0
let h=(i.height-r)/t.length
let l=0
let u=i.copy()
for(let i=0;i<=n;i++){let r=h+l
let o=Math.round(r)
l=r-o
u.height=o
e.rect.assign(t[i],u)
i<n&&(u.y=u.N$r+(s&&s[i]||0))}}}})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$rn",["N$C",this.#t,"N$T",this.#e,"index",this.#i])}#i=0
#e=[]
#t
get N$C(){return this.#t}init(){this.N$L(512)}N$L(t){this.#t=t}N$A(){let t=this.#e.length-this.#t
t>0&&(this.#e=this.#e.slice(t))}log(t){this.#e.push({N$E:this.#i++,s:t,N$S:Date.now()})
let e=Math.max(this.#t*1.25,4)
this.#e.length>e&&this.N$A()}get N$O(){this.N$A()
return this.#e}}t.$.N$nn=e})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$4t
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$sn",["N$M",this.#s,"index",this.#i])}#s
#i
N$P(t){this.#s=t
this.#i=0}N$H(){throw new Error("$D$00$")}N$B(){let t=this.#s[this.#i++]
if(e.isBoolean(t))return!!t
if(e.isNumber(t))return t!=0
this.N$H()}N$j(){let t=this.#s[this.#i++]
if(e.isNumber(t))return t
this.N$H()}N$F(){let t=this.N$j()
let e=this.N$j()
let s=this.N$j()
let n=this.N$j()
return new i(t,e,s,n)}N$I(){let t=this.#s[this.#i++]
if(e.isString(t))return t
if(t===null)return null
this.N$H()}N$q(){let t=this.N$I()
t===null&&this.N$H()
return t}N$R(){let t=this.#s[this.#i++]
if(e.isArray(t))return t
this.N$H()}N$U(){return new s(t.n,"N$P",this.N$R())}map(t){let e=[]
let i=this.#s.length
while(this.#i<i){let i=t(this.#s[this.#i++])
i&&e.push(i)}return e}}t.$.N$in=s})();(function(){"use strict"})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$in
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$un",["N$z",this.#n,"N$X",this.#r])}#n
set N$z(e){this.#n=e
t.gs("N$z",e)}get N$z(){return this.#n}#r
set N$X(e){this.#r=e
t.gs("N$X",e)}get N$X(){return this.#r}N$J(t,e){this.#n=t
this.#r=e}N$K(t){let e=-1/0
let i=1/0
if(t.length)for(let s of t){let t=s.maximum
let n=s.minimum
t>e&&(e=t)
n<i&&(i=n)}else e=i=0
this.N$J(i,e)}N$Q(i){let s=new e(t.n,"N$P",i)
let n=s.N$j()
let r=s.N$j()
this.N$J(n,r)}N$e(t){return!!t&&this.#n==t.N$z&&this.#r==t.N$X}copy(){return new i(t.n,"N$J",this.#n,this.#r)}get N$G(){return[this.#n,this.#r]}includes(t){return t>=this.minimum&&t<=this.maximum}get minimum(){return Math.min(this.#n,this.#r)}get maximum(){return Math.max(this.#n,this.#r)}N$Y(){let t=this.minimum
let e=this.maximum
let i=[]
for(let s=t;s<=e;s++)i.push(s)
return i}get size(){let t=this.minimum
let e=this.maximum
return e-t+1}clamp(t){let e=this.minimum
let i=this.maximum
return t<e?e:t>i?i:t}N$Z(t,e){let i=this.minimum
let s=false
if(this.maximum-i<t){if(i+t>e){this.#r=e
this.#n=e-t}else{this.#n=i
this.#r=i+t}s=true}return s}}t.$.N$on=i})();(function(){"use strict"
const e=t.$.N$in
t.$.N$an
let i=1
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$ln",["N$0",this.#h,"N$et",this.#l,"N$8",this.#u,"N$it",this.#o,"N$nt",this.#$,"N$3",this.#a,"N$1",this.#N,"N$2",this.#f])}#h
get N$0(){return this.#h}#N
get N$1(){return this.#N}#a
get N$3(){return this.#a}#f
get N$2(){return this.#f}#u
get N$8(){return this.#u}#l
get N$et(){return this.#l}#$
get N$nt(){return this.#$}#o
get N$it(){return this.#o}N$ot(t,e,i,s,n,r,h,l){this.#h=t
this.#N=e
this.#a=i
this.#f=s
this.#u=n
this.#l=r
this.#$=h
this.#o=l}}t.$.N$fn=s
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$hn",["N$0",this.#h,"duration",this.#c,"N$ut",this.#g])}#h
get N$0(){return this.#h}#g
get N$ut(){return this.#g}#c
get duration(){return this.#c}N$lt(t,e,i){this.#h=t
this.#g=e
this.#c=i}}t.$.N$cn=n
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$dn",["N$pt",this.#d,"N$Et",this.#m,"N$bt",this.#y,"N$ct",this.#w,"N$vt",this.#p,"N$gt",this.#x])}#w=0
#d
get N$pt(){return this.#d}#p
get N$vt(){return this.#p}#x
get N$gt(){return this.#x}#y
get N$bt(){return this.#y}#m
init(){this.N$xt(2)}N$xt(t){this.N$Tt(i++,t,0,[],[])}N$Tt(t,e,i,s,n){this.#p=t
this.#d=e
this.#x=i
this.#y=s
this.#m=n}N$Q(i){let r=new e(t.n,"N$P",i)
let h=r.N$j()
let l=r.N$j()
let u=r.N$j()
let o=r.N$U().map(i=>{let s=new e(t.n,"N$P",i)
let r=s.N$j()
let h=s.N$j()
let l=s.N$j()
return new n(t.n,"N$lt",r,h,l)})
let $=r.N$U().map(i=>{let n=new e(t.n,"N$P",i)
let r=n.N$j()
let h=n.N$j()
let l=n.N$j()
let u=n.N$j()
let o=n.N$j()
let $=n.N$j()
let a=n.N$j()
let N=n.N$j()
return new s(t.n,"N$ot",r,h,l,u,o,$,a,N)})
this.N$Tt(h,l,u,o,$)}N$Nt(){function e(t){return Math.round(t*100)/100}let i=1/0
let n=-1/0
let r=[]
let h=new t.$.N$vn(t.n,"N$Ct",this.N$pt)
let l=h.N$kt
let u=h.N$Lt
let o=h.N$At
let $=l?l[0]:0
let a=l?l[1]:0
let N=l?l[2]:0
let f=l?l[3]:0
for(let t of this.N$bt){let e=t.N$ut
let s=e+t.duration
i=Math.min(i,e)
n=Math.max(n,s)}for(let h of this.N$bt){let c=h.N$0
let g=h.N$ut
let d=h.duration
let m=0
let y=0
let w=0
let p=0
let x=0
let I=h.N$ut
let b=I+h.duration
if(l){if(I==i){if(d<$){m=$-a
w=2
y=a}}else{m=$
w=1
y=N}if(b==n){d+=o
x=4
p=o}else{d+=f
x=1
p=f}d+m>u&&(m=u-d)}else{d+=o
x=4
p=o}r.push(new s(t.n,"N$ot",c,e(m),e(d),e(g),w,e(y),x,e(p)))}return r}N$Ot(t,e){this.N$Mt(t,this.#w,e)
this.#w+=e}N$Mt(e,i,s){let r=i+s
r>this.#x&&(this.#x=r)
let h=new n(t.n,"N$lt",e,i,s)
this.N$bt.push(h)}get N$G(){return[this.N$vt,this.N$pt,this.N$gt,this.N$bt.map(t=>[t.N$0,t.N$ut,t.duration]),this.N$Et.map(t=>[t.N$0,t.N$1,t.N$3,t.N$2,t.N$8,t.N$et,t.N$nt,t.N$it])]}get N$Et(){this.N$bt.length!=this.#m.length&&(this.#m=this.N$Nt())
return this.#m}}t.$.N$pn=r})();(function(){"use strict"
const e=t.$.N$on
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$mn",["N$At",this.#I,"N$Bt",this.#b,"N$qt",this.#M,"N$kt",this.#D,"N$Lt",this.#S,"N$Pt",this.#j,"type",this.#v])}#v
get type(){return this.#v}#j
get N$Pt(){return this.#j}#b
get N$Bt(){return this.#b}#S
get N$Lt(){return this.#S}#I
get N$At(){return this.#I}#M
get N$qt(){return this.#M}#D
get N$kt(){return this.#D}static get N$zt(){return[0,1,2,5,6,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]}N$Ct(i){const s=(i,s,n,r,h,l)=>{this.#j=new e(t.n,"N$J",i,s)
this.#b=new e(t.n,"N$J",n,r)
this.#I=h
this.#D=l}
this.#v=i
this.#S=1.25
this.#M=i==1||i==2
if(i==0)s(36,86,48,72,.25,null)
else if(i==1)s(36,86,48,72,.25,null)
else if(i==2)s(36,86,48,72,.25,null)
else if(i==5)s(36,86,48,72,.15,null)
else if(i==6)s(36,86,48,72,.15,null)
else if(i==28)s(45,96,48,72,.1,null)
else if(i==29)s(53,89,60,84,.1,null)
else if(i==15)s(72,108,79,103,.1,[.3,.1,.02,.02])
else if(i==10)s(58,98,60,91,.1,[.3,.1,.02,.02])
else if(i==11)s(58,93,58,82,.1,[.3,.1,.02,.02])
else if(i==12)s(50,94,53,77,.1,[.3,.1,.02,.02])
else if(i==14)s(37,77,41,65,.1,[.3,.1,.02,.02])
else if(i==13)s(34,76,34,62,.1,[.3,.1,.02,.02])
else if(i==16)s(56,87,60,87,.1,[.3,.1,.02,.02])
else if(i==17)s(49,80,53,80,.1,[.3,.1,.02,.02])
else if(i==18)s(44,75,48,75,.1,[.3,.1,.02,.02])
else if(i==19)s(36,69,40,67,.1,[.3,.1,.02,.02])
else if(i==20)s(54,88,58,82,.1,[.3,.1,.02,.02])
else if(i==21)s(40,77,41,70,.1,[.3,.1,.04,.02])
else if(i==22)s(35,77,48,72,.1,[.5,.1,.02,.02])
else if(i==23)s(24,64,28,60,.1,[.5,.1,.02,.02])
else if(i==24)s(55,91,55,79,.1,[.2,.1,.03,.03])
else if(i==25)s(48,84,48,72,.1,[.2,.1,.03,.03])
else if(i==26)s(36,79,36,60,.1,[.2,.1,.03,.03])
else if(i==27)s(28,55,31,55,.1,[.3,.1,.02,.02])
else if(i==100)s(36,86,48,72,.1,null)
else{if(i!=102)throw new Error(`$D$10$${i}`)
s(36,86,48,72,.1,null)}}}t.$.N$vn=i})();(function(){"use strict"
t.$.N$gn,t.$.N$yn,t.$.N$bn
let e=null
class i{constructor(...e){t.i(this,...e)}static get N$Wt(){e||(e=new this)
return e}N$Xt(t){let e
let i
let s
let n=0
let r
let h
let l
let u=false
let o=false
let $=false
let a=false
let N=false
if(!t)return
{let n=t.N$Vt??""
s=n.length
e=n.split("")
for(let t=0;t<4;t++)e.push("")
i=[]
r=e[0]
h=e[1]
l=e[2]}function f(t){i.push(t)}function c(t,e){i.push(t)
y(e)}function g(){let t=null
if(i.length){t=i.join("")
i=[]}return t}function d(){let t=0
u&&(t|=1)
o&&(t|=2)
a&&(t|=4)
N&&(t|=8)
return t}function m(){let e=g()
e&&t.N$Jt(e,d())}function y(t){let i=n
i+=t
if(t==1){r=h
h=l
l=e[i+2]}else if(t==2){r=l
h=e[i+1]
l=e[i+2]}else if(t==3){r=e[i]
h=e[i+1]
l=e[i+2]}n=i}function w(){let e=s
let i=""
let l=false
while(!l&&n<e){if(r=="}"&&h=="}"){y(1)
l=true}else i+=r
y(1)}i&&t.N$Kt(i)
return}function p(){let e=s
let i=-1
let h=0
let l=0
let u=0
let o=0
let $=""
let a=false
let N=false
let c=false
let m=false
let w=false
let p=false
let x=false
let I
while(!m&&n<e){let t=r
if(t!="b"||w)if(t=="#")h+=1
else if(t=="x")h+=2
else if(t=="n")c=true
else if(t=="+"||t=="h"||t=="o")$=t
else if(t=="!")x=true
else if(t=="_")w=true
else if(t=="^")a=true
else if(isNaN(I=parseInt(t,10)))if(t=="}")m=true
else{if(t=="i"||t=="I"||t=="v"||t=="V"||t=="N"||t=="S")N=true
else if(t!="r"||i!=4&&i!=3){if(t=="C"||t=="c")i=0
else if(t=="D"||t=="d")i=1
else if(t=="E"||t=="e")i=2
else if(t=="F"||t=="f")i=3
else if(t=="G"||t=="g")i=4
else if(t=="A"||t=="a")i=5
else if(t=="B"||t=="b"){i=6
w=false}}else{N=true
i=-1}f(t)}else if(i>=0){o=I
p=true}else l===0?l=I:u=I
else h+=-1
y(1)}let b=g()
if(b||c||a)if(a)t.N$Zt(l,h)
else if(N){h!=0||c||(h=-100)
t.N$0t(b,h,$,l,u)}else{let e=h
p?t.N$5t(b,i,e,x,o):t.N$1t(b,i,e,x)}else $&&l?t.N$Qt($,l):$?t.N$Gt($,d()):t.N$Yt(h)}function x(){while(n<s){let t=r
let e=h
let i=l
if(t=="*"){m()
y(1)
u=!u}else if(t=="_"){m()
y(1)
o=!o}else if(t=="^"){m()
y(1)
a=!a}else if(t==","&&e==","){m()
y(2)
N=!N}else if(t=="'"&&e=="'"){c($?String.fromCharCode(8221):String.fromCharCode(8220),2)
$=!$}else if(t=="-"&&e=="-"&&i=="-")c(String.fromCharCode(8212),3)
else if(t=="-"&&e=="-")c(String.fromCharCode(8202)+String.fromCharCode(8211)+String.fromCharCode(8202),2)
else if(t=="-"&&e==">")c(String.fromCharCode(8594),2)
else if(t=="{"&&e=="{"){y(2)
m()
w()}else if(t=="{"){y(1)
m()
p()}else c(t,1)}m()}t.N$6t()
x()
t.N$3t()}}t.$.N$wn=i
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Sn",["N$Vt",this.#O])}#O=null
set N$Vt(e){this.#O=e
t.gs("N$Vt",e)}get N$Vt(){return this.#O}N$6t(){}N$Jt(t,e){}N$3t(){}N$1t(t,e,i,s){}N$5t(t,e,i,s,n){}N$Yt(t){}N$Qt(t,e){}N$Gt(t,e){}N$Zt(t,e){}N$Kt(t){}N$0t(t,e,i,s,n){}}t.$.N$En=s})()})()
