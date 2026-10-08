/*! @license

(c) 2000-2025 musictheory.net, LLC. All rights reserved.

This file is licensed only for use in providing musictheory.net's
online services and is subject to the Source Code Policy stated
at https://www.musictheory.net/legal 

*/
(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")]
const e=Symbol()
function s(e,s){let i=[]
for(let t=0;t<s.length;){let e=s[t++]
let l=s[t++]
l===void 0&&i.push(`'${e}'`)}if(i.length)try{throw new Error(`'${e}' has undefined props after init: ${i}`)}catch(e){t.r?.(e)}}function i(e,s){if(s===void 0)try{throw new Error(`'${e}' is undefined`)}catch(e){t.r?.(e)}}function l(e,s){if(s===void 0)try{throw new Error(`Setting '${e}' to undefined.`)}catch(e){t.r?.(e)}}function n(t){globalThis.console?.log(t)}if(!t.g){t.g=e
t.gi=s
t.gg=i
t.gs=l
t.r=n
let $=t.i
t.i=function(s,i,...l){$(s,i,...l)
i!==t.x&&s[e]?.()}}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")];(function(){"use strict"
const e=t.$.N$dn,s=t.$.N$tFl,i=t.$.N$mFl,l=t.$.N$pFl,n=t.$.N$cIl,$=t.$.N$aIl,N=t.$.N$Mn,r=(t.$.N$Cn,t.$.N$Tn),h=t.$.N$cFl
class a extends ${constructor(e,s,...i){let l=t.x
e==l||e==t.n?super(l,s,...i):super(l,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$nkj",["buttons",this.#t,"N$aCj",this.#e,"N$vCj",this.#s,"N$E3",this.#i,"N$gCj",this.#l,"N$pCj",this.#n,"loading",this.#$,"N$oCj",this.#N,"N$N1",this.#r,"mode",this.#h,"N$iCj",this.#a,"N$cCj",this.#o,"N$eLl",this.#u])}#a
#N
#e
#t
#$
#o
#u=null
#n=new Map
#r=new Set
#s=new Set
#h=-1
#l=false
#i=false
static get className(){return"_w0x"}get N$4Nl(){return false}get N$tCl(){return true}get N$0Dl(){return"tools.piano"}N$yDl(){super.N$yDl()
let e=new h(t.n,"N$nCl","_x0x")
let l=new h(t.n,"N$nCl","_k0x")
let n=new h(t.n,"N$nCl","_j0x")
let $=new h(t.n,"N$nCl","_q0x")
let N=new h(t.n,"N$nCl","_z0x")
let a=2
let o=document.location.href
let u=new r(t.n,"N$nt",48,84)
let c=new i
c.addListener(this)
c.N$5Cl(a)
o.match("debug")&&(u=new r(t.n,"N$nt",24,108))
this.N$wCj(l,u)
N.N$Nkl.style.visibility="hidden"
for(let t of this.#n.values())t.N$9Q=false
let d=new t.$.N$rkj(t.n,"N$ECj",1)
d.textContent="Play"
d.N$eCl("_e1x")
d.action=()=>{this.N$SCj(0)}
let p=new t.$.N$rkj(t.n,"N$ECj",3)
p.textContent="Mark"
p.N$eCl("_t1x")
p.action=()=>{this.N$SCj(1)}
let C=new t.$.N$rkj(t.n,"N$ECj",0)
C.textContent="Clear"
C.N$eCl("_n1x")
C.action=()=>{this.N$xCj()}
N.N$GNl(d)
N.N$GNl(p)
N.N$GNl(C)
this.#h
s.listen(document,"keydown",t=>{this.N$TCj(t)})
s.listen(document,"keyup",t=>{this.N$NCj(t)})
n.N$GNl(N)
n.N$GNl($)
this.view.N$GNl(n)
e.N$GNl(l)
this.view.N$GNl(e)
$.N$oDl="Loading&hellip;"
this.#a=d
this.#N=p
this.#e=C
this.#$=$
this.#t=N
this.#o=c}N$u9(t){super.N$u9(t)
t["markers"]=[...this.#r]
t["mode"]=this.#h}N$06(t){super.N$06(t)
let e=t["markers"]
Array.isArray(e)||(e=[])
for(let t of e)if(Number.isInteger(t)){let e=this.#n.get(t)
if(e){e.N$CCj=true
this.#r.add(t)}}let s=t["mode"]
s!==0&&s!==1&&(s=0)
this.N$SCj(s)}start(){l.N$ENl?l.N$CNl():l.N$xNl&&l.N$tkl("width=768")}N$SCj(t){if(this.#h!=t){let e=t?this.#N:this.#a
if(e){e.select()
this.#u?.reset()
this.#u=e}let s=t?0:1
for(let t of this.#n.values())t.N$7Bl=s
this.#h=t
this.N$6Dl()}}N$xCj(){for(let t of this.#r)this.N$kCj(t).N$CCj=false
this.#r.clear()
this.N$6Dl()}N$wCj(e,s){let i=s.minimum
let l=s.maximum
let n=35
let $=24
let N=-1
let r=2
let h=[[0],[1,-1],[1],[2,1],[2],[3],[4,-1],[4],[5,0],[5],[6,1],[6]]
function a(t){return h[t%12][0]+Math.floor(t/12)*7}function u(t){return h[t%12][1]!==void 0}function c(t){return h[t%12][1]*r}let d=null
let p=null
for(let s=i;s<=l;s++){let i=a(s)*(n+N)-(d||0)
let l=null
let r
let h
s%12==0&&(l="C"+(Math.floor(s/12)-1))
if(d===null){d=i
i=0}if(u(s)){i-=Math.floor(($+N)/2)
i+=c(s)
h=true
r=$}else{h=false
r=n}let C=s==60
let f=new o(t.n,"N$LCj",s,h,C,l)
f.style.left=i+"px"
f.action=()=>this.N$ACj(s)
this.#n.set(s,f)
e.N$GNl(f)
p=i+r}p!==null&&(e.style.width=p+"px")}N$TCj(t){this.#l=t.shiftKey}N$NCj(t){if(this.#l&&!t.shiftKey){if(this.#s.size>0){let t=new N
for(let e of this.#s){t.N$Gt(e,0,1)
this.N$kCj(e).N$OCj=false}this.#o.N$ACl(t,true)
this.#s.clear()}this.#l=t.shiftKey}}N$kCj(t){let s=this.#n.get(t)
e.assert(s)
return s}N$OCl(t){let e=t.state
if(!this.#i&&(e>=4||e==1)){this.#i=true
for(let t of this.#n.values())t.N$9Q=true
this.#t.style.visibility="visible"
s.animate(250,t=>{this.#t.style.opacity=String(t)
this.#$.style.opacity=String(1-t)},()=>{this.#$.N$4Ml()})}}N$ACj(t){let e=this.N$kCj(t)
if(this.#h===0)if(this.#l)if(this.#s.has(t)){e.N$OCj=false
this.#s.delete(t)}else{e.N$OCj=true
this.#s.add(t)}else{let e=new N
e.N$Qt(t,1)
this.#o.N$ACl(e,true)}else if(this.#h==1){if(this.#r.has(t)){e.N$CCj=false
this.#r.delete(t)}else{e.N$CCj=true
this.#r.add(t)}this.N$6Dl()}}}t.$.N$tkj=a
class o extends n{constructor(e,s,...i){let l=t.x
e==l||e==t.n?super(l,s,...i):super(l,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$skj",["N$at",this.#c,"N$pjl",this.#d,"N$FCj",this.#p,"N$MCj",this.#C,"N$OCj",this.#f,"N$CCj",this.#j,"label",this.#k,"N$NRv",this.#m,"N$BCj",this.#w,"N$PCj",this.#g])}#c
get N$at(){return this.#c}#C
get N$MCj(){return this.#C}#g
get N$PCj(){return this.#g}#k=null
get label(){return this.#k}#d
#w
#p=null
#m=null
#j=false
set N$CCj(e){if(this.#j!==e){this.#j=e
this[t.o](1)}t.gs("N$CCj",e)}get N$CCj(){return this.#j}#f=false
set N$OCj(e){if(this.#f!==e){this.#f=e
this[t.o](1)}t.gs("N$OCj",e)}get N$OCj(){return this.#f}N$LCj(t,e,s,i){super.init()
this.#c=t
this.#C=e
this.#g=s
this.#k=i}N$0Ml(){let t=super.N$0Ml()
t.classList.add(this.#C?"_r1x":"_i1x")
s.append(t,[this.#d=s.create("div",{class:"_s1x"}),this.#w=s.create("div",{class:"_o1x"})])
if(this.#k){this.#m=s.create("span",{class:"_u1x"})
this.#m.textContent=this.#k
t.appendChild(this.#m)}if(this.#g){this.#p=s.create("div",{class:"_a1x"})
t.appendChild(this.#p)}return t}N$2Ol(){super.N$2Ol()
this.N$Lkl("_f1x",this.#f)
this.#w.style.display=this.#j?"":"none"
this.#m&&(this.#m.style.display=this.#j?"none":"")}}t.$.N$ikj=o})();(function(){"use strict"
t.$.N$sFl
const e=t.$.N$pFl,s=t.$.N$aIl,i=(t.$.N$hFl,t.$.N$cFl)
class l extends s{constructor(e,s,...i){let l=t.x
e==l||e==t.n?super(l,s,...i):super(l,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$ukj",["N$UCj",this.#y,"N$GCj",this.#x,"N$VCj",this.#b,"N$WCj",this.#_,"N$KCj",this.#B,"url",this.#E])}#E
#y
#_
#b
#B
#x
static get className(){return"_l1x"}get title(){return"Staff Paper Generator"}get N$rCl(){return"tool"}N$yDl(){super.N$yDl()
let e=new i(t.n,"N$nCl","_c1x")
let s=new i(t.n,"N$nCl","_h1x")
this.view.N$GNl(e)
this.view.N$GNl(s)
let l=new t.$.N$rkj(t.n,"N$ECj",1)
let n=new t.$.N$rkj(t.n,"N$ECj",3)
let $=new t.$.N$rkj(t.n,"N$ECj",0)
l.N$eCl("_p1x")
n.N$eCl("_d1x")
$.N$eCl("_v1x")
l.action=()=>{this.N$ZCj(false)}
n.action=()=>{this.N$ZCj(true)}
$.action=()=>{window.location.href=this.#E}
l.textContent="Blank"
n.textContent="Piano"
$.textContent="Download"
s.N$GNl(l)
s.N$GNl(n)
s.N$GNl($)
this.#B=e
this.#x=s
this.#y=l
this.#_=n
this.#b=$
this.N$ZCj(false)}N$sCl(t){t.N$rPl=0
t.N$pPl("/tools")}start(){e.N$ENl&&e.N$CNl()}N$ZCj(t){if(t){this.#E="https://static.musictheory.net/pdf/piano.pdf"
this.#y.reset()
this.#_.select()}else{this.#E="https://static.musictheory.net/pdf/blank.pdf"
this.#y.select()
this.#_.reset()}this.#B.N$Lkl("_m1x",t)
this.#B.N$Lkl("_g1x",!t)}}t.$.N$okj=l})();(function(){"use strict"
t.$.N$sFl
const e=t.$.N$pFl,s=t.$.N$aIl,i=(t.$.N$hFl,t.$.N$cFl)
class l extends s{constructor(e,s,...i){let l=t.x
e==l||e==t.n?super(l,s,...i):super(l,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$fkj",["N$0Cj",this.#M,"N$7Cj",this.#v,"N$1Cj",this.#S,"total",this.#D])}#M
#S=0
#D=0
#v=[]
static get className(){return"_y1x"}get title(){return"Tempo Tapper"}get N$rCl(){return"tool"}N$yDl(){super.N$yDl()
this.#M=new i(t.n,"N$nCl","_b1x")
this.view.N$GNl(this.#M)
let e=new t.$.N$rkj(t.n,"N$ECj",0)
e.action=()=>{this.N$9Cj()}
e.textContent="Tap"
this.view.N$GNl(e)
this.N$8Cj("&nbsp;","&nbsp;")}N$sCl(t){t.N$rPl=0
t.N$pPl("/tools")}start(){e.N$ENl&&e.N$CNl()}N$8Cj(t,e){this.#M.N$oDl='<span class="number">'+t+'</span><span class="suffix">'+e+"</span>"}N$9Cj(){let t=Date.now()
let e=t-this.#S
let s=this.#v
if(e<3e3){s.push(e)
this.#D+=e
s.length>8&&(this.#D-=s.shift())
let t=Math.round(6e4*s.length/this.#D)
this.N$8Cj(""+t,"bpm")}else{this.#v=[]
this.#D=0}this.#S=t}}t.$.N$akj=l})();(function(){"use strict"
const e=t.$.N$sFl,s=t.$.N$iFl,i=t.$.N$rFl,l=(t.$.N$aIl,t.$.N$tkj),n=t.$.N$okj,$=t.$.N$akj,N=t.$.N$Jit
t.$.N$eIl
i.N$vNl(function(t){let r=t.split(":")
if(r[0]!="tool")return
N.N$4t.N$x5=s.N$x5()
N.N$4t.N$W4=i.N$W4()
let h
if(t=="tool:tapper")h=new $
else if(t=="tool:paper")h=new n
else{if(t!="tool:piano")throw new Error(`$D$qs$${t}`)
h=new l}e.N$4t.N$9Nl(h)})})();(function(){"use strict"
const e=t.$.N$cIl
class s extends e{constructor(e,s,...i){let l=t.x
e==l||e==t.n?super(l,s,...i):super(l,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$lkj",["N$78",this.#I,"shape",this.#G])}#G
get shape(){return this.#G}#I=false
set N$78(e){this.#I=e
t.gs("N$78",e)}get N$78(){return this.#I}static get className(){return"_w1x"}N$ECj(t){super.init()
this.#G=t
this.reset()}N$0Ml(){let t=super.N$0Ml()
t.setAttribute("role","button")
this.N$ekj()
return t}select(){this.#I=true
this.N$ekj()}reset(){this.#I=false
this.N$ekj()}N$ekj(){this.N$Lkl("_x1x",this.#I)
let t=this.#G!=3&&this.#G!=2
let e=this.#G!=1&&this.#G!=2
this.N$Lkl("_k1x",t)
this.N$Lkl("_j1x",e)}get N$9Q(){return super.N$9Q}set N$9Q(t){if(t!=this.N$9Q){super.N$9Q=t
let e="disabled"
t?this.removeAttribute(e):this.setAttribute(e,e)
this.N$ekj()}}}t.$.N$rkj=s})()})()
