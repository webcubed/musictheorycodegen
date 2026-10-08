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
t.$.N$dn=i})();(function(){"use strict"
const e=t.$.N$dn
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
else try{console.log(t)}catch(t){}}function l(t){return t.sort((t,e)=>t-e)}function $(t,e){return t-e*Math.floor(t/e)}e.mixin({assert:i,format:s,inspect:n,log:h,uuid:r,nsort:l,mod:$})})();(function(){"use strict"
class e{x
y
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t,e){this.x=t??0
this.y=e??0}N$t(){return new e(this.x,this.y)}N$e(t){return this.x==t.x&&this.y==t.y}}t.$.N$vn=e})();(function(){"use strict"
class e{width
height
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t,e){this.width=t??0
this.height=e??0}N$t(){return new e(this.width,this.height)}N$n(){return new t.$.N$gn(0,0,this.width,this.height)}N$e(t){return this.width==t.width&&this.height==t.height}}t.$.N$mn=e})();(function(){"use strict"
t.$.N$vn
const e=t.$.N$mn
class i{x
y
width
height
static N$e(t,e){return t&&e?t.N$e(e):t===e}static N$r(t,e){if(!t)return e
if(!e)return t
let s=Math.min(t.x,e.x)
let n=Math.min(t.y,e.y)
let r=Math.max(t.N$i,e.N$i)-s
let h=Math.max(t.N$s,e.N$s)-n
return new i(s,n,r,h)}static N$o(t,e){if(!t||!e)return null
let s=Math.max(t.x,e.x)
let n=Math.max(t.y,e.y)
let r=Math.min(t.N$i,e.N$i)-s
let h=Math.min(t.N$s,e.N$s)-n
if(r<0||h<0)return null
return new i(s,n,r,h)}constructor(t,e,i,s){this.x=t??0
this.y=e??0
this.width=i??0
this.height=s??0}get N$i(){return this.x+this.width}get N$s(){return this.y+this.height}set N$i(t){this.x=t-this.width}set N$s(t){this.y=t-this.height}get N$u(){return this.x+Math.round(this.width/2)}get N$a(){return this.y+Math.round(this.height/2)}get left(){return this.x}get right(){return this.x+this.width}get top(){return this.y}get bottom(){return this.y+this.height}set left(t){this.x=t}set right(t){this.x=t-this.width}set top(t){this.y=t}set bottom(t){this.y=t-this.height}get N$f(){return this.x}get N$l(){return this.x+this.width}get N$c(){return this.y}get N$h(){return this.y+this.height}set N$f(t){this.width+=this.x-t
this.x=t}set N$l(t){this.width=t-this.left}set N$c(t){this.height+=this.y-t
this.y=t}set N$h(t){this.height=t-this.left}N$t(){return new i(this.x,this.y,this.width,this.height)}N$n(){return new i(0,0,this.width,this.height)}N$p(){return new e(this.width,this.height)}inset(t,e){return new i(this.x+t,this.y+e,this.width-t*2,this.height-e*2)}N$d(t,e){return new i(this.x+t,this.y,this.width-(t+e),this.height)}N$v(t,e){return new i(this.x,this.y+t,this.width,this.height-(t+e))}N$m(t,e){return new i(this.x+Math.round((this.width-t)/2),this.y+Math.round((this.height-e)/2),t,e)}N$g(t){return this.N$m(t,this.height)}N$y(t){return this.N$m(this.width,t)}center(t){return this.N$m(t.width,t.height)}N$b(t,e,s,n){return new i(this.x+t,this.y+e,this.width-(t+s),this.height-(e+n))}N$w(t){return this.N$b(t.left,t.top,t.right,t.bottom)}N$e(t){return this.x==t.x&&this.y==t.y&&this.width==t.width&&this.height==t.height}N$E(t){return t.x>=this.x&&t.x<=this.N$i&&t.y>=this.y&&t.y<=this.N$s}N$S(t,e,i,s){let n=[]
let r=0
if(Array.isArray(s))for(let t=0;t<i-1;t++)r+=s[t]??0
else r=s*(i-1)
let h=(e-r)/i
let l=0
let $=t
for(let t=0;t<i;t++){let e=h+l
let i=Math.round(e)
l=e-i
n.push([$,i])
Array.isArray(s)?$+=(s[t]??0)+i:$+=s+i}return n}N$x(t){return this.N$T(t,0)}N$T(t,e){let s=[]
for(let[n,r]of this.N$S(this.x,this.width,t,e))s.push(new i(n,this.y,r,this.height))
return s}N$N(t){return this.N$C(t,0)}N$C(t,e){let s=[]
for(let[n,r]of this.N$S(this.y,this.height,t,e))s.push(new i(this.x,n,this.width,r))
return s}N$k(t,e){let i=this.N$t()
let s=this.N$t()
i.width=t
s.x=i.N$i+e
s.width=this.N$i-s.x
return[i,s]}N$L(t,e){let i=this.N$t()
let s=this.N$t()
s.width=t
s.x=this.width-t
i.width=s.x-i.x-e
return[i,s]}N$A(t,e){let i=this.N$t()
let s=this.N$t()
i.height=t
s.y=i.N$s+e
s.height=this.N$s-s.y
return[i,s]}N$O(t,e){let i=this.N$t()
let s=this.N$t()
s.height=t
s.y=this.height-s.height
i.height=s.y-i.y-e
return[i,s]}}t.$.N$gn=i})();(function(){"use strict"
const e=t.$.N$vn,i=t.$.N$gn
class s{a
b
c
d
N$M
N$D
static N$e(t,e){return t&&e?t.N$e(e):t===e}constructor(t=1,e=0,i=0,s=1,n=0,r=0){this.a=t
this.b=e
this.c=i
this.d=s
this.N$M=n
this.N$D=r}N$t(){return new s(this.a,this.b,this.c,this.d,this.N$M,this.N$D)}N$e(t){return this.a==t.a&&this.b==t.b&&this.c==t.c&&this.d==t.d&&this.N$M==t.N$M&&this.N$D==t.N$D}N$P(t,e){return[t*this.a+e*this.c+this.N$M,t*this.b+e*this.d+this.N$D]}N$H(t,i){return new e(...this.N$P(t,i))}N$B(t){return new e(...this.N$P(t.x,t.y))}N$j(t){let e=t.x
let s=t.y
let n=t.x+t.width
let r=t.y+t.height
let[h,l]=this.N$P(e,s)
let[$,u]=this.N$P(n,s)
let[N,o]=this.N$P(e,r)
let[a,f]=this.N$P(n,r)
e=Math.min(h,$,N,a)
n=Math.max(h,$,N,a)
s=Math.min(l,u,o,f)
r=Math.max(l,u,o,f)
return new i(e,s,n-e,r-s)}scale(t,e){return new s(this.a*t,this.b*t,this.c*e,this.d*e,this.N$M,this.N$D)}translate(t,e){return new s(this.a,this.b,this.c,this.d,this.N$M+this.a*t+this.c*e,this.N$D+this.b*t+this.d*e)}rotate(t){let e=Math.sin(t)
let i=Math.cos(t)
return new s(this.a*i+this.c*e,this.b*i+this.d*e,this.c*i-this.a*e,this.d*i-this.b*e,this.N$M,this.N$D)}concat(t){return new s(this.a*t.a+this.b*t.c,this.a*t.b+this.b*t.d,this.c*t.a+this.d*t.c,this.c*t.b+this.d*t.d,this.N$M*t.a+this.N$D*t.c+t.N$M,this.N$M*t.b+this.N$D*t.d+t.N$D)}}t.$.N$yn=s})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}left=0
top=0
right=0
bottom=0
static N$e(t,e){return t&&e?t.N$e(e):t===e}N$F(t,e,i,s){this.left=t
this.top=e
this.right=i
this.bottom=s}N$I(t,e){this.left=this.right=t
this.top=this.bottom=e}N$t(){return new e(t.n,"N$F",this.left,this.top,this.right,this.bottom)}N$e(t){return this.left==t.left&&this.top==t.top&&this.right==t.right&&this.bottom==t.bottom}}t.$.N$bn=e})();(function(){"use strict"
const e=t.$.N$dn
t.$.N$gn,t.$.N$vn,t.$.N$mn,t.$.N$yn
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
e.rect={assign:function(t,e){if(t&&e){t.x=e.x
t.y=e.y
t.width=e.width
t.height=e.height}},center:function(t,e){if(!t||!e)return
t.x=e.x+Math.round((e.width-t.width)/2)
t.y=e.y+Math.round((e.height-t.height)/2)},centerHorizontal:function(t,e){if(!t||!e)return
t.x=e.x+Math.round((e.width-t.width)/2)},centerVertical:function(t,e){if(!t||!e)return
t.y=e.y+Math.round((e.height-t.height)/2)}}})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$En",["N$X",this.#t,"N$z",this.#e,"index",this.#i])}#i=0
#e=[]
#t
get N$X(){return this.#t}init(){this.N$J(512)}N$J(t){this.#t=t}N$K(){let t=this.#e.length-this.#t
t>0&&(this.#e=this.#e.slice(t))}log(t){this.#e.push({N$q:this.#i++,s:t,N$R:Date.now()})
let e=Math.max(this.#t*1.25,4)
this.#e.length>e&&this.N$K()}get N$Q(){this.N$K()
return this.#e}}t.$.N$wn=e})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$gn
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$xn",["N$G",this.#s,"index",this.#i])}#s
#i
N$Z(t){this.#s=t
this.#i=0}N$0(){throw new Error("$D$00$")}N$5(){let t=this.#s[this.#i++]
if(e.isBoolean(t))return!!t
if(e.isNumber(t))return t!=0
this.N$0()}N$1(){let t=this.#s[this.#i++]
if(e.isNumber(t))return t
this.N$0()}N$6(){let t=this.N$1()
let e=this.N$1()
let s=this.N$1()
let n=this.N$1()
return new i(t,e,s,n)}N$3(){let t=this.#s[this.#i++]
if(e.isString(t))return t
if(t===null)return null
this.N$0()}N$7(){let t=this.N$3()
t===null&&this.N$0()
return t}N$2(){let t=this.#s[this.#i++]
if(e.isArray(t))return t
this.N$0()}N$9(){return new s(t.n,"N$Z",this.N$2())}map(t){let e=[]
let i=this.#s.length
while(this.#i<i){let i=t(this.#s[this.#i++])
i&&e.push(i)}return e}}t.$.N$Sn=s})();(function(){"use strict"})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$Sn
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Nn",["N$8",this.#n,"N$et",this.#r])}#n
set N$8(e){this.#n=e
t.gs("N$8",e)}get N$8(){return this.#n}#r
set N$et(e){this.#r=e
t.gs("N$et",e)}get N$et(){return this.#r}N$nt(t,e){this.#n=t
this.#r=e}N$rt(t){let e=-1/0
let i=1/0
if(t.length)for(let s of t){let t=s.maximum
let n=s.minimum
t>e&&(e=t)
n<i&&(i=n)}else e=i=0
this.N$nt(i,e)}N$it(i){let s=new e(t.n,"N$Z",i)
let n=s.N$1()
let r=s.N$1()
this.N$nt(n,r)}N$e(t){return!!t&&this.#n==t.N$8&&this.#r==t.N$et}N$t(){return new i(t.n,"N$nt",this.#n,this.#r)}get N$st(){return[this.#n,this.#r]}includes(t){return t>=this.minimum&&t<=this.maximum}get minimum(){return Math.min(this.#n,this.#r)}get maximum(){return Math.max(this.#n,this.#r)}N$ot(){let t=this.minimum
let e=this.maximum
let i=[]
for(let s=t;s<=e;s++)i.push(s)
return i}get size(){let t=this.minimum
let e=this.maximum
return e-t+1}clamp(t){let e=this.minimum
let i=this.maximum
return t<e?e:t>i?i:t}N$ut(t,e){let i=this.minimum
let s=false
if(this.maximum-i<t){if(i+t>e){this.#r=e
this.#n=e-t}else{this.#n=i
this.#r=i+t}s=true}return s}}t.$.N$Tn=i})();(function(){"use strict"
const e=t.$.N$Sn
t.$.N$Cn
let i=1
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Ln",["N$at",this.#h,"N$yt",this.#l,"N$mt",this.#$,"N$St",this.#u,"N$wt",this.#N,"N$ht",this.#o,"N$lt",this.#a,"N$dt",this.#f])}#h
get N$at(){return this.#h}#a
get N$lt(){return this.#a}#o
get N$ht(){return this.#o}#f
get N$dt(){return this.#f}#$
get N$mt(){return this.#$}#l
get N$yt(){return this.#l}#N
get N$wt(){return this.#N}#u
get N$St(){return this.#u}N$Tt(t,e,i,s,n,r,h,l){this.#h=t
this.#a=e
this.#o=i
this.#f=s
this.#$=n
this.#l=r
this.#N=h
this.#u=l}}t.$.N$kn=s
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$On",["N$at",this.#h,"duration",this.#c,"N$Nt",this.#g])}#h
get N$at(){return this.#h}#g
get N$Nt(){return this.#g}#c
get duration(){return this.#c}N$Lt(t,e,i){this.#h=t
this.#g=e
this.#c=i}}t.$.N$An=n
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Dn",["N$Mt",this.#d,"N$qt",this.#m,"N$Ft",this.#y,"N$At",this.#w,"N$Pt",this.#x,"N$Bt",this.#p])}#w=0
#d
get N$Mt(){return this.#d}#x
get N$Pt(){return this.#x}#p
get N$Bt(){return this.#p}#y
get N$Ft(){return this.#y}#m
init(){this.N$Ut(2)}N$Ut(t){this.N$zt(i++,t,0,[],[])}N$zt(t,e,i,s,n){this.#x=t
this.#d=e
this.#p=i
this.#y=s
this.#m=n}N$it(i){let r=new e(t.n,"N$Z",i)
let h=r.N$1()
let l=r.N$1()
let $=r.N$1()
let u=r.N$9().map(i=>{let s=new e(t.n,"N$Z",i)
let r=s.N$1()
let h=s.N$1()
let l=s.N$1()
return new n(t.n,"N$Lt",r,h,l)})
let N=r.N$9().map(i=>{let n=new e(t.n,"N$Z",i)
let r=n.N$1()
let h=n.N$1()
let l=n.N$1()
let $=n.N$1()
let u=n.N$1()
let N=n.N$1()
let o=n.N$1()
let a=n.N$1()
return new s(t.n,"N$Tt",r,h,l,$,u,N,o,a)})
this.N$zt(h,l,$,u,N)}N$Wt(){function e(t){return Math.round(t*100)/100}let i=1/0
let n=-1/0
let r=[]
let h=new t.$.N$Pn(t.n,"N$Xt",this.N$Mt)
let l=h.N$Vt
let $=h.N$Jt
let u=h.N$Kt
let N=l?l[0]:0
let o=l?l[1]:0
let a=l?l[2]:0
let f=l?l[3]:0
for(let t of this.N$Ft){let e=t.N$Nt
let s=e+t.duration
i=Math.min(i,e)
n=Math.max(n,s)}for(let h of this.N$Ft){let c=h.N$at
let g=h.N$Nt
let d=h.duration
let m=0
let y=0
let w=0
let x=0
let p=0
let I=h.N$Nt
let M=I+h.duration
if(l){if(I==i){if(d<N){m=N-o
w=2
y=o}}else{m=N
w=1
y=a}if(M==n){d+=u
p=4
x=u}else{d+=f
p=1
x=f}d+m>$&&(m=$-d)}else{d+=u
p=4
x=u}r.push(new s(t.n,"N$Tt",c,e(m),e(d),e(g),w,e(y),p,e(x)))}return r}N$Qt(t,e){this.N$Gt(t,this.#w,e)
this.#w+=e}N$Gt(e,i,s){let r=i+s
r>this.#p&&(this.#p=r)
let h=new n(t.n,"N$Lt",e,i,s)
this.N$Ft.push(h)}get N$st(){return[this.N$Pt,this.N$Mt,this.N$Bt,this.N$Ft.map(t=>[t.N$at,t.N$Nt,t.duration]),this.N$qt.map(t=>[t.N$at,t.N$lt,t.N$ht,t.N$dt,t.N$mt,t.N$yt,t.N$wt,t.N$St])]}get N$qt(){this.N$Ft.length!=this.#m.length&&(this.#m=this.N$Wt())
return this.#m}}t.$.N$Mn=r})();(function(){"use strict"
const e=t.$.N$Tn
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Hn",["N$Kt",this.#I,"N$5t",this.#M,"N$7t",this.#D,"N$Vt",this.#b,"N$Jt",this.#S,"N$Zt",this.#T,"type",this.#O])}#O
get type(){return this.#O}#T
get N$Zt(){return this.#T}#M
get N$5t(){return this.#M}#S
get N$Jt(){return this.#S}#I
get N$Kt(){return this.#I}#D
get N$7t(){return this.#D}#b
get N$Vt(){return this.#b}static get N$8t(){return[0,1,2,5,6,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]}N$Xt(i){const s=(i,s,n,r,h,l)=>{this.#T=new e(t.n,"N$nt",i,s)
this.#M=new e(t.n,"N$nt",n,r)
this.#I=h
this.#b=l}
this.#O=i
this.#S=1.25
this.#D=i==1||i==2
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
s(36,86,48,72,.1,null)}}}t.$.N$Pn=i})();(function(){"use strict"
let e=null
class i{constructor(...e){t.i(this,...e)}static get N$4t(){e||(e=new this)
return e}N$en(t){let e
let i
let s
let n=0
let r
let h
let l
let $=false
let u=false
let N=false
let o=false
let a=false
if(!t)return
{let n=t.N$tn??""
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
$&&(t|=1)
u&&(t|=2)
o&&(t|=4)
a&&(t|=8)
return t}function m(){let e=g()
e&&t.N$nn(e,d())}function y(t){let i=n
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
y(1)}i&&t.N$rn(i)
return}function x(){let e=s
let i=-1
let h=0
let l=0
let $=0
let u=0
let N=""
let o=false
let a=false
let c=false
let m=false
let w=false
let x=false
let p=false
let I
while(!m&&n<e){let t=r
if(t!="b"||w)if(t=="#")h+=1
else if(t=="x")h+=2
else if(t=="n")c=true
else if(t=="+"||t=="h"||t=="o")N=t
else if(t=="!")p=true
else if(t=="_")w=true
else if(t=="^")o=true
else if(isNaN(I=parseInt(t,10)))if(t=="}")m=true
else{if(t=="i"||t=="I"||t=="v"||t=="V"||t=="N"||t=="S")a=true
else if(t!="r"||i!=4&&i!=3){if(t=="C"||t=="c")i=0
else if(t=="D"||t=="d")i=1
else if(t=="E"||t=="e")i=2
else if(t=="F"||t=="f")i=3
else if(t=="G"||t=="g")i=4
else if(t=="A"||t=="a")i=5
else if(t=="B"||t=="b"){i=6
w=false}}else{a=true
i=-1}f(t)}else if(i>=0){u=I
x=true}else l===0?l=I:$=I
else h+=-1
y(1)}let M=g()
if(M||c||o)if(o)t.N$un(l,h)
else if(a){h!=0||c||(h=-100)
t.N$an(M,h,N,l,$)}else{let e=h
x?t.N$fn(M,i,e,p,u):t.N$ln(M,i,e,p)}else N&&l?t.N$in(N,l):N?t.N$sn(N,d()):t.N$on(h)}function p(){while(n<s){let t=r
let e=h
let i=l
if(t=="*"){m()
y(1)
$=!$}else if(t=="_"){m()
y(1)
u=!u}else if(t=="^"){m()
y(1)
o=!o}else if(t==","&&e==","){m()
y(2)
a=!a}else if(t=="'"&&e=="'"){c(N?String.fromCharCode(8221):String.fromCharCode(8220),2)
N=!N}else if(t=="-"&&e=="-"&&i=="-")c(String.fromCharCode(8212),3)
else if(t=="-"&&e=="-")c(String.fromCharCode(8202)+String.fromCharCode(8211)+String.fromCharCode(8202),2)
else if(t=="-"&&e==">")c(String.fromCharCode(8594),2)
else if(t=="{"&&e=="{"){y(2)
m()
w()}else if(t=="{"){y(1)
m()
x()}else c(t,1)}m()}t.N$cn()
p()
t.N$hn()}}t.$.N$Bn=i
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Fn",["N$tn",this.#A])}#A=null
set N$tn(e){this.#A=e
t.gs("N$tn",e)}get N$tn(){return this.#A}N$cn(){}N$nn(t,e){}N$hn(){}N$ln(t,e,i,s){}N$fn(t,e,i,s,n){}N$on(t){}N$in(t,e){}N$sn(t,e){}N$un(t,e){}N$rn(t){}N$an(t,e,i,s,n){}}t.$.N$jn=s})()})()
