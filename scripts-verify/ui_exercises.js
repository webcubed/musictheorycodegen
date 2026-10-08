/*! @license

(c) 2000-2025 musictheory.net, LLC. All rights reserved.

This file is licensed only for use in providing musictheory.net's
online services and is subject to the Source Code Policy stated
at https://www.musictheory.net/legal 

*/
(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")]
const e=Symbol()
function i(e,i){let s=[]
for(let t=0;t<i.length;){let e=i[t++]
let l=i[t++]
l===void 0&&s.push(`'${e}'`)}if(s.length)try{throw new Error(`'${e}' has undefined props after init: ${s}`)}catch(e){t.r?.(e)}}function s(e,i){if(i===void 0)try{throw new Error(`'${e}' is undefined`)}catch(e){t.r?.(e)}}function l(e,i){if(i===void 0)try{throw new Error(`Setting '${e}' to undefined.`)}catch(e){t.r?.(e)}}function n(t){globalThis.console?.log(t)}if(!t.g){t.g=e
t.gi=i
t.gg=s
t.gs=l
t.r=n
let r=t.i
t.i=function(i,s,...l){r(i,s,...l)
s!==t.x&&i[e]?.()}}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")];(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$cIl,s=t.$.N$eIl,l=t.$.N$cFl
t.$.N$gn
class n extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$CpC",["N$kPl",this.#t,"N$o6",this.#e,"N$2eC",this.#i,"delegate",this.#s,"N$mtC",this.#l,"N$etC",this.#n,"N$ytC",this.#r,"N$otC",this.#o,"N$ntC",this.#h,"N$wtC",this.#$,"N$itC",this.#N,"N$dtC",this.#a,"N$8eC",this.#u,"N$htC",this.#c,"N$atC",this.#C,"N$ltC",this.#d])}#i
#u
#n
#h
#N
#o
#C
#d
#c
#a
#l=0
#t=0
#e=0
get N$o6(){return this.#e}#r=null
get N$ytC(){return this.#r}#$=null
get N$wtC(){return this.#$}#s=null
set delegate(e){this.#s=e
t.gs("delegate",e)}get delegate(){return this.#s}static get className(){return"_l5l"}N$yDl(){super.N$yDl()
let e=new l(t.n,"N$nCl","_c5l")
this.#a=new i(t.n,"N$nCl","_h5l")
this.#a.action=()=>{this.N$StC()}
let s=new t.$.N$kpC
let n=new l(t.n,"N$nCl","_p5l")
let r=new i(t.n,"N$nCl","_d5l")
r.textContent="Start Challenge"
let o=new i(t.n,"N$nCl","_d5l")
o.textContent="View Report"
let h=new l(t.n,"N$nCl","_v5l")
let $=new t.$.N$LpC
let N=new t.$.N$LpC
let a=new t.$.N$ApC
$.action=()=>{this.#s?.N$7eC(this,"last")}
N.action=()=>{this.#s?.N$7eC(this,"high")}
o.action=()=>{this.#s?.N$7eC(this,"high")}
r.action=()=>{this.#s?.N$3eC(this)}
e.N$GNl(s)
e.N$GNl(h)
e.N$GNl(n)
e.N$GNl($)
e.N$GNl(N)
e.N$GNl(a)
e.N$GNl(o)
e.N$GNl(r)
this.view.N$GNl(e)
this.#u=e
this.#n=s
this.#i=h
this.#h=n
this.#N=$
this.#o=N
this.#C=a
this.#d=o
this.#c=r}N$QMl(t){super.N$QMl(t)
let e=this.#u
let i=this.#n
let s=this.#i
this.#h
let l=this.#N
let n=this.#o
let r=this.#C
let o=this.#d
let h=this.#c
let $=t.N$m(288,288)
e.frame=$
t=$.N$n()
s.frame=t
this.#a.frame=t
let N=48
let a=48
let u=8
let c=t.N$v(N+u,u+a+u)
let C=t.N$t()
let d=t.inset(8,0)
C.height=N
d.height=a
C.top=t.top
d.bottom=t.bottom-8
i.frame=C
h.frame=d
if(l.N$Q2&&n.N$Q2)if(r.N$Q2)this.#h.frame=c.inset(8,0)
else{let t=d.N$t()
let e=c.inset(8,0)
t.bottom=d.top-8
e.height=t.y-e.y-16
r.frame=e
o.frame=t}else{let[t,e]=c.inset(8,16).N$C(2,8)
n.N$Q2?e=c.center(e):l.N$Q2&&(t=c.center(t))
l.frame=e
n.frame=t}}N$xtC(t){let e=this.#u
let i=this.#n
let s=this.#i
let l=this.#h
let n=this.#N
let r=this.#o
let o=this.#C
let h=this.#d
let $=this.#c
const N=t=>{i.reset()
l.N$Q2=false
n.N$Q2=true
r.N$Q2=true
o.N$Q2=true
h.N$Q2=true
s.N$4Ml()
this.#h.N$oDl=t}
const a=(t,e)=>{i.reset()
r.title="High Score"
r.N$TtC=this.#r
r.N$Q2=!t
n.title="Last Score"
n.N$TtC=this.#$
n.N$Q2=!e
l.N$Q2=true
o.N$Q2=true
h.N$Q2=true
s.N$4Ml()}
const u=()=>{i.reset()
o.N$TtC=this.#r
l.N$Q2=true
n.N$Q2=true
r.N$Q2=true
o.N$Q2=false
h.N$Q2=false}
if(t==1)N("Tap below to start a challenge with your current exercise customizations.")
else if(t==2)N("Tap below to start a challenge with your current exercise customizations.<br><br>Your existing score will be reset.")
else if(t==5){let e=!this.#r?.N$NtC
a(e,true)
this.N$CtC(t)}else if(t==4){u()
this.N$CtC(t)}else if(t==3){let t=!this.#r?.N$NtC
let e=this.#r?.N$83!=this.#$?.N$83
t||(e=true)
a(t,e)}else if(t==7){this.N$StC()
e.N$GNl(this.#a)
$.N$9Q=false
h.N$9Q=false
n.N$9Q=false
r.N$9Q=false
this.#l=setTimeout(()=>{this.N$StC()},5e3)}}N$StC(){if(this.#l){clearTimeout(this.#l)
this.#l=0}this.#a?.N$4Ml()
this.#N.N$9Q=true
this.#o.N$9Q=true
this.#c.N$9Q=true
this.#d.N$9Q=true}N$CtC(t){let i=this.view.N$Nkl
let s=this.#u?.N$Nkl
e.stop(this.#t)
this.#C.N$ktC()
this.#n.N$ktC()
t==4?this.#n.N$LtC():t==5&&this.#n.N$AtC()
this.#t=e.animate(300,t=>{t=e.easeOut(t)
e.transform(i,0,0,1,1,t)
let l=e.lerp(.001,1,t)
e.transform(s,0,0,l,l,1)},()=>{t==4&&this.#C.N$LtC()})}N$OtC(t){let i=this.view.N$Nkl
let s=this.#u?.N$Nkl
e.stop(this.#t)
this.#t=e.animate(300,t=>{t=e.easeIn(1-t)
e.transform(i,0,0,1,1,t)
let l=e.lerp(.001,1,t)
e.transform(s,0,0,l,l,1)},()=>{t()})}N$MtC(t,e,i){this.#r=e
this.#$=i
let s=i?.N$NtC&&e?.N$NtC
if(this.#e!=t||s){this.N$xtC(t)
this.#e=t
this.view.N$ZMl()}}}t.$.N$NpC=n})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$eIl,i=t.$.N$cFl
t.$.N$gn
class s extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$MpC",["N$HtC",this.#p,"N$8eC",this.#u,"N$DtC",this.#g])}#u
#g
#p=0
get N$HtC(){return this.#p}static get className(){return"_m5l"}N$yDl(){super.N$yDl()
this.#u=new i(t.n,"N$nCl","_g5l")
this.#g=new i(t.n,"N$nCl","_y5l")
this.#u.N$GNl(this.#g)
this.view.N$GNl(this.#u)}N$QMl(t){super.N$QMl(t)
let e=t.N$m(288,288)
this.#u.frame=e}set N$HtC(t){if(this.#p!=t){let e
e=t==2?"This customized exercise isn't valid.<br><br>The link you followed may be broken, or the web address may be incorrect.":t==1?"The exercise couldn't generate a question matching the selected customizations.":""
this.#g.N$oDl=e??""
this.#p=t}}}t.$.N$OpC=s})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$0Il,s=t.$.N$cIl,l=t.$.N$NIl,n=t.$.N$NFl,r=t.$.N$mn,o=t.$.N$cFl
class h{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$PpC",["N$kPl",this.#t,"N$gkl",this.#f,"N$etC",this.#n,"N$RtC",this.#w,"N$ItC",this.#m,"N$CHl",this.#b,"N$ztC",this.#y,"N$jtC",this.#V,"N$7Dl",this.#v])}#b=null
#t=0
#V
#m
#n
#w=null
#y=null
#v
get N$7Dl(){return this.#v}#f
get N$gkl(){return this.#f}static get className(){return"_b5l"}[t.p](){this.N$yDl()}N$yDl(){let e=this.N$IHl
let n=new l
n.N$eCl("_w5l")
let r=n.style
if(e.height){let t=new i
t.N$GNl(n)
r.display="inline-block"
r.height=e.height+"px"
this.#V=t}else{let e=new o(t.n,"N$nCl","_x5l")
e.N$GNl(n)
r.height="100%"
r.display="block"
this.#V=e}r.width=(e&&e.width||540)+"px"
let h=new o(t.n,"N$nCl","_k5l")
let $=new o(t.n,"N$nCl","_j5l")
let N=new o(t.n,"N$JMl","span","_q5l")
let a=new o(t.n,"N$JMl","div","_z5l")
let u=this.N$XtC
let c=this.N$VtC
if(u){let t=new s
t.N$eCl("_e6l")
t.N$eCl("_t6l")
t.textContent=u
t.action=()=>{this.N$JtC()}
$.N$GNl(t)
this.#w=t}else{let e=new o(t.n,"N$nCl","_n6l")
e.N$oDl="&nbsp;&nbsp;&nbsp;&nbsp;"
$.N$GNl(e)}$.N$GNl(N)
if(c){let t=new s
t.N$eCl("_e6l")
t.N$eCl("_r6l")
t.textContent=c
t.action=()=>{this.N$KtC()}
$.N$GNl(t)
this.#y=t}else{let e=new o(t.n,"N$nCl","_n6l")
e.N$oDl="&nbsp;&nbsp;&nbsp;&nbsp;"
$.N$GNl(e)}h.N$GNl($)
n.N$GNl(h)
n.N$GNl(a)
this.#m=n
this.#n=h
this.#v=N
this.#f=a}N$Gjl(t,i,s){if(!this.#b)return
let l=this.#m
let n=t?0:1
let r=t?1:0
let o=this.#b.N$Akl
let h=l.N$Nkl
h.offsetHeight
this.N$QtC()
e.stop(this.#t)
this.#t=0
if(i){let i=t?.85:1
let l=t?1:.85
this.#t=e.animate(250,t=>{t=e.ease(t)
let s=e.lerp(i,l,t)
let $=e.lerp(n,r,t)
e.transform(h,0,0,s,s,$)
o.opacity=String($)},s)}else s&&s()}get N$IHl(){return new r(540,0)}get N$XtC(){return null}get N$VtC(){return"Done"}N$JtC(){}N$KtC(){}N$QtC(){}N$GtC(){}N$8Cl(e){this.#b=new n(t.n,"N$Tkl",this.#V,()=>{this.N$GtC()})
this.N$Gjl(true,e,null)}N$zHl(t){this.N$Gjl(false,t,()=>{this.#b?.end()})}}t.$.N$DpC=h})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,s=t.$.N$DpC,l=t.$.N$SFl,n=t.$.N$uIl,r=t.$.N$cFl
class o extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$BpC",["delegate",this.#s,"format",this.#x,"identifier",this.#S,"N$3tC",this.#M,"N$1tC",this.#k,"N$8tC",this.#L,"N$2tC",this.#I])}#k
#M
#I
#L=null
#S
get identifier(){return this.#S}#x
#s=null
set delegate(e){this.#s=e
t.gs("delegate",e)}get delegate(){return this.#s}static get className(){return"_i6l"}N$tnC(t,e){this.#s=t
this.#x=0
this.#S=e}N$yDl(){super.N$yDl()
let e=new t.$.N$jpC
let i=new t.$.N$FpC
i.N$nnC=t=>{this.#s?.N$ZtC(this,t)
this.update()}
let s=new n
s.N$eCl("_s6l")
s.N$GNl(i)
s.N$GNl(e)
this.N$gkl.N$GNl(s)
this.#k=s
this.#I=i
this.#M=e
this.update()}N$sqv(t){if(t.type!="keydown")return false
l.N$rkl(t.keyCode)
document.activeElement
if(this.#I.N$sqv(t))return true
return false}N$rnC(t){return this.#I.N$rnC(t)}N$inC(t){if(!this.#L)return
let e=this.#L.N$RMl
i.empty(e)
let s=i.create("iframe",{srcdoc:t,style:"width: 528px; height: 320px;"})
e.appendChild(s)}N$snC(t){let e=t["name"]
let i=t["code"]
let s=t["url"]
let l=t["sections"]
if(!l||l.length==0)return
let n=this.N$7Dl
n&&(n.textContent=e?"Progress Report for "+e:"Progress Report")
this.#I.N$onC(i,s)
this.#M.N$unC(l)
this.N$anC(e,i,l)}N$anC(t,s,l){true
{let n=this.#s?.N$YtC(this)
if(!n)return
i.empty(n)
let r=i.create("table")
let o=i.create("tbody")
let h=t?"Progress Report for "+t:"Progress Report"
let $=i.create("h1",{},h)
s&&i.append(o,[i.create("tr",{},[i.create("th",{colSpan:"2"},"Verification Code")]),i.create("tr",{},[i.create("td",{colSpan:"2"},[i.create("div",{class:"verify-code"},s),i.create("div",{class:"verify-footer"},[i.create("span",{class:"verify-span"},"Verify online at "),i.create("a",{class:"verify-a"},"musictheory.net/verify")])])])])
for(let t of l){let s=t["title"]
let l=t["rows"]
i.append(o,i.create("tr",{},[i.create("th",{colSpan:"2"},s)]))
e.each(l,t=>{i.append(o,i.create("tr",{},[i.create("td",{class:"td-left"},t["name"]),i.create("td",{class:"td-right"},t["string"])]))})}i.append(n,[$,r])
i.append(r,o)}}get N$XtC(){return"Print"}get N$VtC(){return"Done"}N$JtC(){try{window.print()}catch(t){if(t.number==-2147023673)return
throw t}}N$KtC(){this.#s?.N$0tC(this)}N$QtC(){this.#I.N$fnC()}N$GtC(){this.#s?.N$0tC(this)}update(){if(!this.#s)return
let t=this.#s.N$5tC(this,this.#x)
let e=this.#x!=0
if(e){if(!this.#L){this.#L=new r
this.#k.N$GNl(this.#L)}this.N$inC(t)}else this.N$snC(t)
this.#I.N$Q2=e
this.#M.N$Q2=e
this.#L&&(this.#L.N$Q2=!e)}N$lnC(){let t=window.getSelection?window.getSelection():null
t&&t.removeAllRanges()}}t.$.N$HpC=o})();(function(){"use strict"
t.$.N$dn,t.$.N$Sst
const e=t.$.N$AFl,i=(t.$.N$Rst,t.$.N$Jit),s=t.$.N$Ast,l=t.$.N$eIl
t.$.N$vn,t.$.N$gn
class n extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$qpC",["N$vnC",this.#T,"N$EnC",this.#D,"N$pnC",this.#R,"N$bnC",this.#_,"N$gnC",this.#P,"N$cnC",this.#B])}#B
#R=null
#T=null
#P=null
get N$gnC(){return this.#P}#_=null
get N$bnC(){return this.#_}#D={}
set N$EnC(e){this.#D=e
t.gs("N$EnC",e)}N$yDl(){super.N$yDl()
this.#B=new t.$.N$RpC
this.#B.N$xnC=t=>{this.N$TnC(t)}
this.view.setAttribute("role","menu")
this.view.N$GNl(this.#B)}N$EDl(t){super.N$EDl(t)
this.#T=null
this.#P=null
this.view.N$ZMl()
if(this.#_){this.#_=null
e.N$4t.N$Pkl("SettingsExerciseListControllerDidSelectExerciseNotification")}}N$NDl(t){super.N$NDl(t)
this.#R=this.#B.N$6Pl}N$xDl(t){super.N$xDl(t)
for(let t of this.#B.N$NnC)t.N$78=false}N$QMl(t){super.N$QMl(t)
if(this.#R){this.#B.N$6Pl=this.#R
this.#R=null}}N$TnC(e){if(e instanceof t.$.N$UpC){let t=e.N$CnC
if(t){this.N$knC(t,true)
e.N$78=true}}}N$LnC(){this.#B.N$LnC()}N$AnC(){this.#B.N$AnC()}N$OnC(t){this.#B.N$MnC(t,null)}N$DnC(e){let i=new t.$.N$UpC
let l=s.N$A2(e)
let n=l.N$U6
let r=n.N$a7
i.title=r
i.N$PnC=45
i.N$CnC=e
this.#B.N$5Hl()
this.#B.N$6Hl(i)}N$knC(l,n){if(this.#P)return
this.#P=l
let r=s.N$A2(l)
let o=new r
let h=o.N$T6
let $=i.N$4t.N$Zrt(o)
h.N$06(this.#D[l]??{})
h.N$Z3()
let N=new t.$.N$zpC(t.n,"N$HnC",$,null)
N.title=h.constructor.N$a7
this.#_=o
e.N$4t.N$Pkl("SettingsExerciseListControllerDidSelectExerciseNotification")
this.#T=N
this.N$LDl?.N$KDl(N,n)}get N$EnC(){if(this.#P&&this.#_){let t=this.#_.N$T6.N$56
this.#D[this.#P]=t}return this.#D}}t.$.N$IpC=n})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$Tn,s=t.$.N$AFl,l=(t.$.N$VIl,t.$.N$eIl)
t.$.N$vn,t.$.N$gn
class n extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$WpC",["N$WnC",this.#E,"N$qnC",this.#A,"N$pnC",this.#R,"N$FnC",this.#F,"N$UnC",this.#G,"N$BnC",this.#q,"N$cnC",this.#B])}#q
#R=null
#B=null
#F=null
#A=null
#G
set N$UnC(e){this.#G=e
t.gs("N$UnC",e)}get N$UnC(){return this.#G}#E
set N$WnC(e){this.#E=e
t.gs("N$WnC",e)}get N$WnC(){return this.#E}static get className(){return"_o6l"}N$HnC(t,e){super.init()
this.#E=t
this.#G=e
this.N$VnC()}N$yDl(){super.N$yDl()
this.view
if(this.#q["range-picker"])this.N$JnC()
else if(this.#q["pitch-picker"])this.N$KnC()
else{this.view.setAttribute("role","menu")
let e=new t.$.N$RpC
e.N$xnC=t=>{this.N$QnC(t)}
e.setAttribute("role","group")
this.view.N$GNl(e)
this.#B=e
this.N$GnC()}}N$EDl(t){super.N$EDl(t)
if(!this.#G){let t=this.N$WnC
t&&t.sendAction(3018)
s.N$4t.N$Pkl("SettingsTableControllerDidModifyNotificationName")}this.view.N$ZMl()
this.N$VnC()}N$NDl(t){super.N$NDl(t)
this.#B&&(this.#R=this.#B.N$6Pl)}N$xDl(t){super.N$xDl(t)
if(this.#B)for(let t of this.#B.N$NnC)t.N$78=false}N$QMl(t){super.N$QMl(t)
if(this.#R&&this.#B){this.#B.N$6Pl=this.#R
this.#R=null}}N$YnC(t,e){let i=this.N$WnC
if(!i)return
i.sendAction(3201,{["key"]:t,["value"]:e})
this.#G||i.sendAction(3018)
s.N$4t.N$Pkl("SettingsTableControllerDidModifyNotificationName")}N$JnC(){let e=this.#q["range-picker"]
let s=e["clef"]
let l=new i(t.n,"N$it",e["range"])
let n=new i(t.n,"N$it",e["valid-range"])
if(!this.#F){let e=new t.$.N$XpC(t.n,"N$ZnC",s,l,n)
e.N$0nC=()=>{this.N$YnC(this.#G,e.range.N$st)}
this.#F=e}this.view.N$GNl(this.#F)}N$KnC(){if(!this.#A){let s=this.#q["pitch-picker"]
let l=s["shows-reset-button"]
let n=s["shows-side-labels"]
s["explanatory-text"]
let r=s["musictype-map"]
let o=s["voiceover-map"]
let h=[]
e.each(s["rows"],e=>{let s=e["value"]
let l=e["default-value"]
let n=new i(t.n,"N$it",e["valid-range"])
h.push(new t.$.N$VpC(t.n,"N$5nC",s,l,n))})
let $=new t.$.N$JpC(t.n,"N$1nC",h,r,o,l,n)
$.action=()=>{let t=$.rows.map(t=>t.value)
this.N$YnC(this.#G,t)}
this.#A=$}this.view.N$GNl(this.#A)}N$6nC(e){if(!this.#B)return null
let i=e["id"]
let s=e["type"]
let l=e["ax-label"]??null
let n=e["ax-value"]??null
let r=e["minimum-height"]
let o=null
if(s==0){let e=this.#B.N$3nC(i,t.$.N$KpC)
o=e}else if(s==2){let s=this.#B.N$3nC(i,t.$.N$QpC)
let n=e["title"]
let r=e["subtitle"]
let h=e["image-identifier"]
let $=e["modify-target"]
let N=e["modify-value"]
let a=e["allows-multiple"]
let u=e["checked"]
let c=e["smaller"]
l||(l=n)
s.title=n
s.N$7nC=r
s.N$2nC=a
s.N$9nC=u
s.N$8nC=$
s.N$4nC=N
s.N$m8=h
s.N$erC=c
o=s}else if(s==1){let s=this.#B.N$3nC(i,t.$.N$UpC)
let r=e["title"]
let h=e["preview-text"]??null
let $=e["image-identifiers"]
let N=e["target-table-id"]
let a=e["uses-red-color"]??false
l||(l=r)
n||(n=h)
s.title=r
s.N$U2=h
s.N$trC=$
s.N$nrC=a
s.N$CnC=N
o=s}else if(s==4){let s=this.#B.N$3nC(i,t.$.N$GpC)
let l=e["title"]??null
let n=e["explanation"]??null
let r=e["remedy"]??null
s.title=l
s.N$Det=n
s.N$Het=r
o=s}else if(s==5){let s=this.#B.N$3nC(i,t.$.N$YpC)
let l=e["title"]
let n=e["current-value"]
let r=e["all-values"]
let h=e["modify-target"]
s.title=l
s.N$8nC=h
s.title=l
s.N$rrC=n
s.N$irC=r
o=s}else if(s==3){let s=this.#B.N$3nC(i,t.$.N$ZpC)
let n=e["title"]
let r=e["modify-target"]
let h=e["on"]
l||(l=n)
s.title=n
s.N$8nC=r
s.N$srC=h
o=s}if(o){o.N$orC=i
o.N$urC=s
o.N$e1=l
o.N$jBl=n
o.N$PnC=r}return o}N$GnC(){let t=this.#B
if(!t)return
t.N$LnC()
e.each(this.#q["sections"],i=>{let s=i["header"]??null
let l=i["footer"]??null
t.N$MnC(s,l)
e.each(i["rows"],i=>{t.N$5Hl()
e.each(i,e=>{let i=this.N$6nC(e)
i&&t.N$6Hl(i)})})})
t.N$AnC()}N$QnC(e){if(e instanceof t.$.N$ZpC){this.N$YnC(e.N$8nC,e.N$srC)
this.N$VnC()}else if(e instanceof t.$.N$QpC){this.N$YnC(e.N$8nC,e.N$4nC)
this.N$VnC()}else if(e instanceof t.$.N$YpC){this.N$YnC(e.N$8nC,e.N$rrC)
this.N$VnC()}else if(e instanceof t.$.N$UpC&&this.N$LDl?.N$WDl==this){e.N$78=true
let i=new n(t.n,"N$HnC",this.#E,e.N$CnC)
this.N$LDl?.N$KDl(i,true)}}N$VnC(){let t=this.N$WnC
if(!t)return
let e=t.sendRequest(1204,{["id"]:this.#G})
let i=e["title"]??null
let s=e["has-issue"]??false
i&&(this.title=i)
this.N$vDl.N$1kl=s
this.#q=e
this.N$GnC()}}t.$.N$zpC=n})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$DpC,i=t.$.N$mn,s=t.$.N$cFl
class l extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$5pC",["N$lrC",this.#Q,"N$hrC",this.#O,"N$drC",this.#H,"N$mPl",this.#z,"N$arC",this.#j,"N$cnC",this.#B])}#B
#j
#Q
#O
#H
#z=null
set N$mPl(e){this.#z=e
t.gs("N$mPl",e)}get N$mPl(){return this.#z}static get className(){return"_u6l"}N$yDl(){super.N$yDl()
let e=t.$.N$1pC.N$4t
let i=new t.$.N$RpC
i.N$eCl("_a6l")
i.N$xnC=t=>{this.N$QnC(t)}
function l(e,s){let l=new t.$.N$ZpC
l.title=e
l.N$srC=s
l.N$PnC=48
i.N$MnC(null,null)
i.N$5Hl()
i.N$6Hl(l)
return l}i.N$LnC()
this.#B=i
this.#j=l("Remember Score",e.N$mrC)
this.#Q=l("Bottom Shortcuts",e.N$grC)
this.#O=l("Keyboard Shortcuts",e.N$yrC)
i.N$AnC()
i.N$Nkl.style.overflowY=""
this.#H=new s(t.n,"N$nCl","_f6l")
let n=new s(t.n,"N$KMl","a")
n.textContent="Learn more about keyboard shortcuts"
n.setAttribute("target","_blank")
n.setAttribute("href","//www.musictheory.net/faq#exercise-shortcuts")
this.#H.N$GNl(n)
this.N$gkl.N$GNl(this.#B)
this.N$gkl.N$GNl(this.#H)
this.N$7Dl.textContent="Web Settings"}N$QnC(e){let i=t.$.N$1pC.N$4t
e==this.#j?i.N$mrC=this.#j.N$srC:e==this.#Q?i.N$grC=this.#Q.N$srC:e==this.#O&&(i.N$yrC=this.#O.N$srC)}get N$VtC(){return"Done"}get N$IHl(){return new i(320,286)}N$KtC(){this.#z?.()}N$GtC(){this.#z?.()}}t.$.N$0pC=l})();(function(){"use strict"
const e=t.$.N$iFl,i=t.$.N$rFl,s=t.$.N$sFl,l=(t.$.N$aIl,t.$.N$nFl),n=t.$.N$Jit
t.$.N$eIl
i.N$vNl(function(r){let o=r.split(":")
let h=null
if(o[0]!="exercise")return
try{o[1]
n.N$4t.N$x5=e.N$x5()
n.N$4t.N$W4=i.N$W4()
if(r=="exercise:customize")h=new t.$.N$6pC
else if(r=="exercise:checker")h=new t.$.N$3pC
else if(o[0]=="exercise"){let e=window.TenutoBridge.getRegistryInfo(window.location.href)
let i=e.identifier
let l=e.path
let r=e.prefix
let o=e.options
if(r&&o&&o.match(/[A-Zl02v]/)){h=new t.$.N$7pC
s.N$4t.N$9Nl(h)
return}!e.valid&&e.options&&(n.N$4t.N$W4=true)
let $=o?r+"."+o:r
h=new t.$.N$2pC(t.n,"N$brC",i,l,$)}h&&s.N$4t.N$9Nl(h)}catch(t){let e=window.performance.getEntries().map(t=>t.toJSON())
l.trace({error:t,log:JSON.stringify(e,null,"    "),N$pNl:"ei"})}})})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,s=(t.$.N$sFl,t.$.N$pFl),l=t.$.N$aIl,n=t.$.N$Ost,r=t.$.N$Cst,o=(t.$.N$Hst,t.$.N$jst),h=t.$.N$nFl,$=(t.$.N$hFl,t.$.N$eIl,t.$.N$cFl)
function N(t,e){i.listen(t,"mousedown",t=>{t.preventDefault()})
i.listen(t,"click",function(t){e()
t.preventDefault()
t.stopPropagation()})
i.listen(t,"keydown",t=>{if(t.keyCode==10||t.keyCode==13||t.keyCode==32){e()
t.preventDefault()
t.stopPropagation()}})}class a{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$8pC",["code",this.#U,"N$A6",this.#K,"N$ErC",this.#Z,"N$J2",this.#J,"N$NrC",this.#W,"N$btt",this.#Y,"N$xrC",this.#X,"N$M6",this.#tt,"validity",this.#et])}#U
get code(){return this.#U}#Y=null
get N$btt(){return this.#Y}#K=0
get N$A6(){return this.#K}#tt=0
get N$M6(){return this.#tt}#Z=null
get N$ErC(){return this.#Z}#X=null
get N$xrC(){return this.#X}#W=null
get N$NrC(){return this.#W}#J=[]
get N$J2(){return this.#J}#et=0
set validity(e){this.#et=e
t.gs("validity",e)}get validity(){return this.#et}N$LrC(t){this.#U=(t||"").trim()
let i=new r
let s,l
if(i.N$i9(this.#U)){let t=i.N$16
this.#W=e.map(i.N$16,t=>{let i=t.N$T6
e.assert(i)
return i.prefix+"/"+i.N$l7}).join("|")
s=n.N$4t.N$o3(i,0)
this.N$ArC(this.#U,t)}if(s){this.#Y=s["name"]
this.#K=s["correct"]
this.#tt=s["total"]
this.#Z=s["percent"]
this.#X=s["time"]
l=s["sections"]}if(l&&l.length>0){this.#J=l
this.#et=1}}N$ArC(t,e){let s=e.length>1
let l=false
for(let t of e)l||=!!t.N$T6?.N$i3
let n="s"
s&&!l?n="m":!s&&l?n="c":s&&l&&(n="mc")
if(i.store.enabled){let e=o.N$f9(t)
let s=parseInt(i.store.get("vc"),10)
e&&s!=e&&h.N$dNl("vc",e,n)}}}t.$.N$9pC=a
class u extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$4pC",["N$jrC",this.#it,"N$DrC",this.#st,"N$HrC",this.#lt,"N$OrC",this.#nt])}#nt
#st
#lt=null
#it=null
get N$tCl(){return true}static get className(){return"_l6l"}get title(){return"Code Checker"}N$yDl(){super.N$yDl()
s.N$ENl?s.N$CNl():s.N$xNl&&s.N$tkl("width=616")
function t(t,e){let s=i.create("button",{class:"_c6l"},t)
i.listen(s,"click",t=>e())
return s}let e=i.create("textarea",{class:"_h6l",rows:"4"})
let l=i.create("div",{class:"_p6l"},[i.create("div",{class:"_d6l"},[i.create("div",{class:"_v6l"},["Enter one or more verification codes:"]),e,i.create("div",{class:"_m6l"},[t("Clear",()=>{this.N$IrC()}),t("Verify",()=>{this.N$qrC()})])])])
this.#nt=e
this.#st=new $
this.view.N$GNl(this.N$RrC(l))
this.view.N$GNl(this.#st)
let n=this.N$UrC()
if(n){this.#nt.value=this.N$zrC(n)
this.N$qrC()}else setTimeout(()=>{this.N$IrC()},0)}N$sCl(t){t.N$pPl("/exercises")
t.N$rPl=0}N$RrC(t){let e=new $
i.append(e.N$RMl,t)
return e}N$WrC(t){return t==1?"Valid":t==0?"Invalid":"Issue"}N$XrC(t){let e=i.create("div",{class:"_g6l",role:"img","aria-label":this.N$WrC(t)})
let s
s=t==1?"_y6l":t==0?"_b6l":"_w6l"
s&&e.classList.add(s)
return e}N$VrC(t){let s=this.N$JrC("Results",false,this.N$KrC())
let l=i.create("tbody",{},[i.create("tr",{},[i.create("th",{}),i.create("th",{},"Signature"),i.create("th",{colspan:"2"},"Score"),i.create("th",{},"Time"),i.create("th",{})])])
e.each(this.#lt,t=>{let e=i.create("tr",{tabindex:"0"})
let s=t?.N$A6+"/"+t?.N$M6
i.append(e,[i.create("td",{},this.N$XrC(t?.validity)),i.create("td",{},t?.N$btt||"-"),i.create("td",{},s||"-"),i.create("td",{},t?.N$ErC||"-"),i.create("td",{},t?.N$xrC||"-"),i.create("td",{},i.create("div",{class:"_x6l"}))])
N(e,()=>{this.#it=t
this.N$QrC()})
l.append(e)})
return i.create("div",{class:"_p6l"},[s,i.create("div",{class:"_k6l"},[i.create("table",{},l)])])}N$GrC(e){let s=e.N$btt
let l=new $(t.n,"N$nCl","_p6l")
let n=new $(t.n,"N$nCl","_j6l")
let r="Progress Report for "+s
let o=this.N$JrC(r,!!this.#lt,false)
l.N$GNl(this.N$RrC(o))
let h=e.validity
if(h==2){let t=i.create("div",{class:"_q6l"},[i.create("div",{class:"_z6l"},[this.N$XrC(h),"Settings Mismatch"]),i.create("p",{},"The customized settings for this report differ from the other reports. The student may have used an outdated version of the exercise or clicked the wrong link.")])
l.N$GNl(this.N$RrC(t))}l.N$GNl(n)
let N=new t.$.N$jpC
N.N$unC(e.N$J2)
n.N$GNl(N)
return l}N$JrC(t,e,s){let l=i.create("div",{class:"_e7l"})
let n=i.create("span",{class:"_t7l"},t)
i.append(l,n)
if(e||s){let t=i.create("span",{class:"_n7l"})
let r=i.create("span",{class:"_r7l"})
if(e){let e=i.create("a",{tabindex:"0",role:"link"},[i.create("span",{class:"_i7l"}),"Back"])
N(e,()=>{this.#it=null
this.N$QrC()})
i.append(t,e)}if(s){let t=i.create("a",{tabindex:"0",role:"link",title:"Copy results as tab-delimited text."},"Copy")
N(t,()=>{this.N$YrC()})
i.append(r,t)}i.append(l,[t,n,r])}else i.append(l,n)
return l}N$ZrC(t){let e=this.N$zrC(t)
let s=this.N$JrC("Invalid Code",!!this.#lt,false)
let l=i.create("div",{class:"_s7l"},[i.create("div",{class:"_o7l"},e+" is not a valid code"),i.create("ul",{},[i.create("li",{},"A verification code should begin with an A and end with a Z."),i.create("li",{},"Each additional segment of a verification code should contain five letters or numbers."),i.create("li",{},"We do not recommend typing or writing codes. Transfer them via copy/paste functionality when possible.")])])
return i.create("div",{class:"_p6l"},[s,l])}N$0rC(){return i.create("div",{class:"_u7l"},[i.create("p",{},i.html("Verification codes help teachers assign exercises as homework. Read ","<a href='/faq#exercise-assign'>How can I assign exercises as homework?</a>"," to learn more."))])}N$KrC(){return!!(window.isSecureContext&&navigator.clipboard&&navigator.clipboard.writeText)}N$YrC(){let t=[]
t.push(["Signature","Correct","Total","Percent","Time","Validity"].join("\t"))
e.each(this.#lt,e=>{t.push([e.N$btt,e.N$A6,e.N$M6,e.N$ErC,e.N$xrC,this.N$WrC(e.validity)].join("\t"))})
this.N$KrC()&&navigator.clipboard.writeText(t.join("\n"))}N$UrC(){let t=document.location.pathname
let i=document.location.hash
let s=t?t.split("/"):[]
function l(t){t=t?t.replace(/[^A-Za-z0-9]/g,""):""
return t.toUpperCase()}let n=["verify","checker","report","progress","certificate"]
let r=null
let o=false
for(let t=0,i=s.length;t<i;t++){if(o){r=l(s[t])
if(r)break}e.includes(n,s[t].toLowerCase())&&(o=true)}r||(r=l(i))
return r}N$QrC(){let t=null
let e=null
this.#it?this.#it.validity==0?e=this.N$ZrC(this.#it.code):t=this.N$GrC(this.#it):e=this.#lt?this.N$VrC(this.#lt):this.N$0rC()
e&&(t=this.N$RrC(e))
this.#st.N$8Ml()
t&&this.#st.N$GNl(t)}N$IrC(){this.#lt=null
this.#it=null
this.N$QrC()
this.#nt.value=""
this.#nt.focus()
this.#nt.select()}N$5rC(){let t=new Map
let i=0
let s=(this.#lt||[]).filter(t=>t.validity!=0)
for(let l of s){let s=l.N$NrC
e.assert(s)
let n=(t.get(s)??0)+1
i=Math.max(n,i)
t.set(s,n)}for(let l of s){let s=l.N$NrC
e.assert(s)
t.get(s)<i&&(l.validity=2)}}N$qrC(){let i=this.#nt.value
let s=(i?i.trim():"").split("\n")
let l=[]
e.each(s,e=>{e=e.trim()
e&&l.push(new a(t.n,"N$LrC",e))})
this.#lt=null
this.#it=null
l.length>1?this.#lt=l:l.length==1&&(this.#it=l[0])
this.N$5rC()
this.N$QrC()}N$zrC(t){let i=t.trim().replace(/O/g,"0").replace(/I/g,"1").replace(/L/g,"1").replace(/[ \-]/g,"").split("")
let s=e.first(i)=="A"
let l=e.last(i)=="Z"
s&&i.shift()
l&&i.pop()
if(s)for(let t=5;t<i.length;t+=5){i.splice(t,0,"-")
t++}else if(l)for(let t=i.length-5;t>0;t-=5)i.splice(t,0,"-")
return(s?"A-":"")+i.join("")+(l?"-Z":"")}}t.$.N$3pC=u})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$sFl,s=t.$.N$pFl,l=t.$.N$cIl,n=t.$.N$aIl,r=t.$.N$nIl,o=t.$.N$AFl,h=t.$.N$AIl,$=t.$.N$kIl,N=t.$.N$IpC,a=(t.$.N$hFl,t.$.N$mn),u=t.$.N$cFl,c=t.$.N$eIl
t.$.N$lFl
const C="tenuto"
const d="prefix"
const p="all-settings"
class g extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$edC",["N$riC",this.#rt,"N$siC",this.#ot,"N$3rC",this.#ht,"N$2rC",this.#$t,"N$8rC",this.#Nt,"N$1rC",this.#at,"N$LDl",this.#ut,"N$fiC",this.#ct,"N$uiC",this.#Ct,"N$eiC",this.#dt,"N$f8",this.#pt])}#at
#ut
#ht
#$t
#Nt
#dt
#pt
#rt=null
#ot=null
#Ct=false
#ct=null
get N$0Dl(){return"customizer"}get N$5Dl(){return true}get N$tCl(){return true}get title(){return"Exercise Customizer"}N$yDl(){super.N$yDl()
let i=o.N$4t
i.N$4kl("SettingsExerciseListControllerDidSelectExerciseNotification",()=>{this.N$ciC()})
i.N$4kl("SettingsTableControllerDidModifyNotificationName",()=>{this.N$hiC()})
let s=new N
s.title="Exercises"
s.N$LnC()
s.N$OnC("Staff Identification")
s.N$DnC("note")
s.N$DnC("keysig")
s.N$DnC("interval")
s.N$DnC("scale")
s.N$DnC("chord")
s.N$OnC("Staff Construction")
s.N$DnC("note-construction")
s.N$DnC("keysig-construction")
s.N$DnC("interval-construction")
s.N$DnC("scale-construction")
s.N$DnC("chord-construction")
s.N$OnC("Keyboard Identification")
s.N$DnC("keyboard")
s.N$DnC("keyboard-reverse")
s.N$DnC("keyboard-interval")
s.N$DnC("keyboard-scale")
s.N$DnC("keyboard-chord")
s.N$OnC("Fretboard Identification")
s.N$DnC("fretboard")
s.N$DnC("fretboard-interval")
s.N$DnC("fretboard-scale")
s.N$DnC("fretboard-chord")
s.N$OnC("Ear Training")
s.N$DnC("ear-keyboard")
s.N$DnC("ear-note")
s.N$DnC("ear-interval")
s.N$DnC("ear-scale")
s.N$DnC("ear-chord")
s.N$AnC()
this.#at=s
let l=new r(t.n,"N$RDl",s)
l.delegate=this
this.#ut=l
let n=new u(t.n,"N$nCl","_a7l")
this.view.N$GNl(n)
let $=new h(t.n,"N$UHl",this.#ut,false)
$.N$eCl("_f7l")
n.N$GNl($)
this.view.N$Nkl.appendChild(this.#ht=e.create("div",{class:"_l7l"},[e.create("div",{class:"_c7l"},[this.#$t=e.create("span",{},"This exercise is permanently available at: "),e.create("br"),this.#Nt=e.create("a",{},"musictheory.net"),this.#dt=e.create("br"),this.#pt=e.create("a",{},"musictheory.net")])]))}N$3Dl(t){super.N$3Dl(t)
t[d]=this.#at.N$gnC}N$1Dl(t){super.N$1Dl(t)
this.#ct=t[d]??null}N$u9(t){super.N$u9(t)
t[p]=this.#at.N$EnC
t[C]=this.#Ct}N$06(t){super.N$06(t)
let e=t[C]
e!==true&&e!==false&&(e=false)
let i=t[p]
i&&typeof i=="object"||(i={})
this.#Ct=e
this.#at.N$EnC=i}N$sCl(t){t.N$pPl("/exercises")
t.N$rPl=0
t.N$dPl(3,()=>{this.N$piC()})}start(){s.N$ENl?s.N$CNl():s.N$xNl&&s.N$tkl("width=414")
if(this.#ct){this.#at.N$knC(this.#ct,false)
this.#ct=null}}N$piC(){if(this.#rt){this.N$diC()
return}let e=i.N$4t.N$INl?.N$hPl(3)
if(!e)return
let s=new f
s.N$viC(this.#Ct?"Hide Tenuto URLs":"Show Tenuto URLs")
s.N$miC=this
this.#ot=s
this.#rt=new $(t.n,"N$RHl",this,s,e)
this.#rt.N$8Cl(true)}N$giC(){let t=this.#at.N$bnC?.N$T6
if(!t||t.N$Y6())return
let e=t.N$u8
let i=e
if(this.#Ct){let e=t.N$f8
this.#pt.textContent=e
this.#pt.setAttribute("href",e)
this.#pt.style.display=""
this.#dt.style.display=""}else{this.#pt.style.display="none"
this.#dt.style.display="none"
i=i.replace("https://","")
e=e.replace("https://www.musictheory.net/","/")}this.#Nt.textContent=i
this.#Nt.setAttribute("href",e)}N$hiC(){this.N$giC()
this.N$6Dl()}N$ciC(){if(this.#at.N$bnC){this.N$giC()
this.#ht.classList.add("_h7l")}else this.#ht.classList.remove("_h7l")
this.N$6Dl()}N$BDl(t,e,i){this.N$6Dl()}N$diC(){if(this.#rt){this.#rt.N$zHl(true)
this.#rt.delegate=null
this.#rt=null}if(this.#ot){this.#ot.N$miC=null
this.#ot=null}}N$THl(t){t==this.#rt&&(t.N$IHl=new a(268,132))}N$yiC(){this.#Ct=!this.#Ct
this.N$diC()
this.N$giC()}N$biC(){this.#ut.N$GDl(true)
this.#at.N$EnC={}
this.N$diC()
this.N$6Dl()}}t.$.N$6pC=g
class f extends c{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ndC",["N$MPl",this.#gt,"N$miC",this.#ft,"N$wiC",this.#wt,"N$PPl",this.#mt])}#gt
#mt
#wt
#ft=null
set N$miC(e){this.#ft=e
t.gs("N$miC",e)}get N$miC(){return this.#ft}static get className(){return"_p7l"}N$yDl(){super.N$yDl()
let e=new u(t.n,"N$nCl","_d7l")
let i=new l(t.n,"N$nCl","_v7l")
i.action=()=>{this.#ft?.N$yiC()}
let s=new l(t.n,"N$nCl","_m7l")
s.textContent="Reset All Customizations"
s.action=()=>{this.#ft?.N$biC()}
e.N$GNl(i)
e.N$GNl(s)
this.view.N$GNl(e)
this.#gt=e
this.#mt=i
this.#wt=s}N$viC(t){this.#mt.textContent=t}}t.$.N$tdC=f})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,s=t.$.N$sFl,l=t.$.N$mFl,n=t.$.N$pFl,r=t.$.N$NpC,o=t.$.N$cIl,h=t.$.N$OpC,$=(t.$.N$rdC,t.$.N$Pst),N=t.$.N$SFl,a=t.$.N$aIl,u=t.$.N$Mn,c=t.$.N$NFl,C=t.$.N$nIl,d=(t.$.N$BFl,t.$.N$AFl),p=t.$.N$LFl,g=t.$.N$kIl,f=(t.$.N$Hst,t.$.N$HpC),w=t.$.N$zpC,m=t.$.N$hIl,b=t.$.N$Jit,y=(t.$.N$hFl,t.$.N$vn,t.$.N$gn),V=t.$.N$mn,v=(t.$.N$eIl,t.$.N$cFl),x=t.$.N$0pC
class S extends a{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$idC",["N$2iC",this.#bt,"N$riC",this.#rt,"N$1iC",this.#yt,"N$0iC",this.#Vt,"N$WnC",this.#E,"N$ziC",this.#vt,"N$asC",this.#xt,"N$o6",this.#e,"N$osC",this.#St,"N$QiC",this.#Mt,"N$gkl",this.#f,"N$TsC",this.#kt,"N$8iC",this.#Lt,"N$wsC",this.#It,"N$YiC",this.#Tt,"N$LiC",this.#Dt,"N$hsC",this.#Rt,"N$HiC",this.#_t,"N$NiC",this.#Pt,"N$JiC",this.#Bt,"N$XiC",this.#Et,"N$DiC",this.#At,"N$3iC",this.#Ft,"N$ysC",this.#Gt,"N$SsC",this.#qt,"N$xiC",this.#Qt,"N$B6",this.#Ot,"N$jiC",this.#Ht,"N$OiC",this.#zt,"N$IiC",this.#jt,"N$nsC",this.#Ut,"N$esC",this.#Kt,"N$isC",this.#Zt,"N$lsC",this.#Jt,"N$dsC",this.#Wt,"N$0Dl",this.#Yt,"N$RiC",this.#Xt,"N$msC",this.#te])}#Qt=null
#E
#Pt=null
#Yt=null
#f
get N$gkl(){return this.#f}#Dt
get N$LiC(){return this.#Dt}#zt
#Ot=0
#At=new Set
#_t=0
#Ht=0
#jt=0
#Xt=false
#vt=false
#Et=false
#Bt=false
#Mt
#Tt
#Vt=null
#yt=null
#Ft=0
#rt=null
#bt=null
#Lt=null
#Kt=null
#Ut=null
#Zt=false
#St=null
#e=0
#xt=false
#Jt=false
#Rt=null
#Wt=false
#te=null
#Gt=null
#It=null
#qt=null
#kt=null
static get className(){return"_g7l"}get N$tCl(){return s.N$JNl}get N$rCl(){return"exercise"}N$brC(t,i,s){super.init()
let l=b.N$4t.N$0rt(t)
e.assert(l)
l.handleCommand=(t,e)=>{this.N$CsC(t,e)}
setInterval(()=>{Date.now()>=l.nextTick&&l.sendTick()},100)
this.#E=l
this.#Pt=i
this.#Yt=s
let n=this.sendRequest(1e3)
let r=this.sendRequest(1006)
let o=this.sendRequest(1007)
this.title=n
this.N$ksC(r,o)
d.N$4t.N$4kl("ModalSessionDidEndNotification",()=>{this.N$LsC()})}N$ksC(e,i){if(e==1)this.#Mt=new t.$.N$sdC(t.n,"N$AsC",this,e)
else if(e==2)this.#Mt=new t.$.N$odC(t.n,"N$AsC",this,e)
else if(e==3)this.#Mt=new t.$.N$udC(t.n,"N$AsC",this,e)
else if(e==4)this.#Mt=new t.$.N$adC(t.n,"N$AsC",this,e)
else{if(e!=5)throw new Error(`$D$Ke$${e}`)
{let i=new t.$.N$adC(t.n,"N$AsC",this,e)
i.N$OsC=true
this.#Mt=i}}if(i==1)this.#Tt=new t.$.N$fdC(t.n,"N$MsC",this,i)
else if(i==2)this.#Tt=new t.$.N$ldC(t.n,"N$MsC",this,i)
else if(i==3)this.#Tt=new t.$.N$cdC(t.n,"N$MsC",this,i)
else{if(i!=4)throw new Error(`$D$Le$${i}`)
this.#Tt=new t.$.N$hdC(t.n,"N$MsC",this,i)}}N$yDl(){super.N$yDl()
let e=this.view
let l=t.$.N$1pC.N$4t
this.#f=new v(t.n,"N$nCl","_y7l")
this.#Dt=new v(t.n,"N$nCl","_b7l")
e.N$GNl(this.#f)
e.N$GNl(this.#Dt)
this.#zt=new t.$.N$pdC
this.#zt.N$DsC=l.N$DsC
this.#f.N$GNl(this.#Mt.view)
this.#Mt.view.N$eCl("_w7l")
this.#Dt.N$GNl(this.#Tt.view)
this.#Tt.view.N$eCl("_w7l")
if(!s.N$JNl){this.#qt=i.create("div",{class:"_x7l"})
i.prepend(document.body,this.#qt)
this.N$PsC()}s.N$4t.N$uCl(this)
e.frame=new y
e.N$ZMl()
this.#Bt=true
setTimeout(()=>{this.N$HsC()},s.N$JNl?300:1e3)}N$sCl(e){let i=this.sendRequest(1004)
s.N$4t
let l=t.$.N$1pC.N$4t
e.N$pPl("/exercises")
e.N$rPl=0
if(i==0){e.N$dPl(4,()=>{this.N$BsC()})
l.N$jsC&&setTimeout(()=>{this.N$FsC()},250)}i!=2&&e.N$dPl(3,()=>{this.N$piC()})}start(){super.start()
let e=s.N$4t.N$aCl
e==2?n.N$CNl():e==1&&(m.N$wPl()?n.N$tkl("width=616,user-scalable=no"):n.N$tkl("width=616"))
if(m.N$wPl()){let i=this.sendRequest(1200)
new m(t.n,"N$EPl","Open Exercise in Tenuto",i,()=>{e==1&&n.N$tkl("width=616")})}e!=2&&e!=0||(p.N$4t.N$ctt=(t,e)=>{this.N$IsC(t,e)})
this.N$qsC()
this.sendAction(3e3)
this.#Mt.N$RsC()
this.#Tt.N$RsC()
i.listen(document,"keydown",t=>{this.N$UsC(t)})
i.listen(document,"keyup",t=>{this.N$UsC(t)})
i.listen(window,"unload",t=>{this.N$6Dl()})
i.listen(document,"copy",t=>{this.N$zsC(t)})
this.N$WsC(true)
this.N$kNl()}N$kNl(){this.view.N$ZMl()}N$QMl(t){super.N$QMl(t)
let e=s.N$JNl
let i=0
let l=this.N$XsC()
let n=l?this.#Vt:null
let r=this.view
let o=new y(0,0,Math.max(document.documentElement.clientWidth,window.innerWidth||0),Math.max(document.documentElement.clientHeight,window.innerHeight||0))
e&&(i=o.height<420?32:44)
let h={["input-frame"]:o,["top-length"]:i,["is-tenuto"]:e,["wants-bottom-area"]:l}
this.#Mt.N$VsC(h)
this.#Tt.N$VsC(h)
let $=this.N$JsC(1008,h)
let N=$["output-size"]
let a=$["content-frame"]
let u=$["dashboard-frame"]
let c=$["bottom-area"]
let C=$["top-bar-has-customize"]
let d=s.N$4t
let p=d.N$INl
t=N.N$n()
if(e)r.frame=t
else{r.N$aDl(t,null,false)
r.style.position="relative"}this.#Mt.N$KsC($)
this.#Tt.N$KsC($)
this.#f.frame=a
this.#Dt.frame=u
if(p){let t=p.N$hPl(4)
if(t){t.N$Q2=!C
p.N$ZMl()}p.N$uPl=320
p.N$sPl=this.#zt}c&&n&&(n.frame=c)
this.#St&&(this.#St.view.frame=t)
this.#Rt&&(this.#Rt.view.frame=t)
e||d.N$fCl()}N$XsC(){let e=t.$.N$1pC.N$4t
let i=window.top!=window
let l=this.#e!=0
if(s.N$JNl||i||l)return false
if(e.N$grC)return true
return false}N$qsC(){let e=t.$.N$1pC.N$4t
let i=this.N$XsC()
let s=i&&e.N$grC
if(s&&!this.#Vt){this.#Vt=new t.$.N$ddC(t.n,"N$QsC",this)
this.view.N$nDl(this.#Vt,this.#Dt)}else if(!s&&this.#Vt){this.#Vt.N$4Ml()
this.#Vt=null}}N$GsC(e){let i=t.$.N$1pC.N$4t.N$DsC
i||(i=this.#e!=0&&this.#xt)
this.#zt.N$DsC=i}N$YsC(t){this.N$ZsC(true,"background")
this.N$0sC(false)}N$5sC(t){this.N$ZsC(false,"background")
this.N$0sC(false)}N$ZsC(t,e){if(!e)return
this.N$1sC(3010,{["pause"]:t,["name"]:e})}N$0sC(t){}get N$0Dl(){return this.#Yt}N$06(e){super.N$06(e)
let i=t.$.N$1pC.N$4t
let s=i.N$mrC
this.#Xt=i.N$DsC
this.N$1sC(3001,{["state"]:e||{},["remembers"]:s,["path"]:this.#Pt})
if(this.sendRequest(1013)){this.#Mt.N$06(e)
this.#Tt.N$06(e)}}N$u9(i){super.N$u9(i)
if(t.$.N$1pC.N$4t.N$mrC){let t=this.sendRequest(1003)
e.each(t,(e,s)=>{i[s]=t[s]})
if(this.#Ot==0){this.#Mt.N$u9(i)
this.#Tt.N$u9(i)}}}N$UsC(e){let i=e.type=="keydown"
i&&(this.#vt=e.altKey&&e.shiftKey)
if(e.ctrlKey||e.metaKey||e.altKey)return
if(!t.$.N$1pC.N$4t.N$yrC)return
let s=N.N$rkl(e.keyCode)
let l=false
if(i){l=this.#At.has(e.keyCode)
this.#At.add(e.keyCode)}else this.#At.delete(e.keyCode)
let n=false
if(this.#Qt){n=this.#Qt.N$sqv(e)
if(n&&s!="Escape")return}if(!n&&i)if(s=="N"&&e.shiftKey){if(this.#e==0){!!l||this.sendAction(3005)
n=true}}else if(s=="R"&&e.shiftKey){if(this.#e==0){l||this.sendAction(3006)
n=true}}else if(s=="P"&&e.shiftKey){if(this.#e==0){l||this.N$6sC(4)
n=true}}else if(s=="Escape"){l||this.N$6sC(0)
n=true}n||(n=this.#Mt.N$sqv(e))
n||(n=this.#Tt.N$sqv(e))
if(n){e.stopPropagation()
e.preventDefault()}}N$zsC(t){let e=this.#Qt?.N$rnC(t)??false
if(e){t.stopPropagation()
t.preventDefault()}}N$HsC(){this.#Bt=false
this.N$WsC(true)}N$WsC(t){let e=false
let i=this.#Bt||e||this.#Wt||this.#Jt||this.#Ft!=0
let l=s.N$4t.N$INl
l&&(l.N$fPl=!i)}N$IsC(e,i){if(this.#Ft!=0||this.#e!=0)return
let s=i?1:0
let l=this.#Ot
let n=new t.$.N$vdC(t.n,"N$3sC",this,e,s)
if(l==2)n.N$7sC("Skip Question",3005)
else if(l==0){n.N$7sC("Reveal Answer",3006)
n.N$2sC()
n.N$7sC("Skip Question",3005)}else n.N$7sC("Next Question",3005)
this.#Gt=n
n.N$8Cl(true)}N$9sC(t,e){e==3006?this.sendAction(3006):e==3005&&this.sendAction(3005)
if(this.#Gt){this.#Gt.N$zHl(true)
this.#Gt.delegate=null
this.#Gt=null}}N$8sC(t){if(this.#Gt){this.#Gt.delegate=null
this.#Gt=null}}N$4sC(t){e.assert(this.#te==null)
let i=new x
i.N$mPl=()=>{this.N$qsC()
this.N$6sC(0)}
this.#te=i
i.N$8Cl(t)}N$eoC(t){if(this.#te){this.#te.N$zHl(t)
this.#te.N$mPl=null
this.#te=null}}N$6sC(e){let i=this.#Ft
let s=true
function l(t){return t==3||t==2}function n(t){return t==4||t==5||t==6}i==e&&(l(e)||n(e))&&(e=0)
l(i)&&l(e)&&(s=false)
n(i)&&n(e)&&(s=false)
e==2&&(t.$.N$1pC.N$4t.N$jsC=false)
this.N$toC()
this.N$noC(s)
this.N$roC(s)
this.N$ioC(s)
this.N$eoC(s)
e==3?this.N$soC(s):e==2?this.N$ooC(s):e==4?this.N$uoC("default",s):e==5?this.N$uoC("last",s):e==6?this.N$uoC("high",s):e==7&&this.N$4sC(s)
this.#Ft=e
this.N$WsC(s)}N$THl(t){if(t==this.#rt){e.assert(this.#bt)
t.N$IHl=new V(268,this.#bt.N$aoC)}}N$NHl(t){this.N$6sC(0)}N$piC(){this.N$6sC(3)}N$soC(i){e.assert(this.#rt==null)
e.assert(this.#bt==null)
let l=t.$.N$1pC.N$4t
let n=l.N$DsC
let r=s.N$4t.N$INl?.N$hPl(3)
e.assert(r)
let o=new t.$.N$mdC
if(this.#e!=0){this.#e>=6&&o.N$foC(8)
this.#e>=1&&this.#e<6&&o.N$foC(2)}else{o.N$foC(1)
n?o.N$foC(4):o.N$foC(3)
let t=this.#Ot
t==2?o.N$foC(6):t==0?o.N$foC(5):o.N$foC(7)
o.N$foC(9)}o.N$foC(12)
this.#vt&&o.N$foC(13)
o.N$loC()
o.N$coC=t=>{this.N$hoC(t)}
this.#bt=o
let h=new g(t.n,"N$RHl",this,o,r)
h.N$HHl=true
this.#rt=h
h.N$8Cl(i)}N$noC(t){if(this.#rt){this.#rt.N$zHl(t)
this.#rt=null}if(this.#bt){this.#bt.N$coC=null
this.#bt=null}}N$hoC(e){let i=0
if(e==9)i=4
else if(e==1||e==2){this.N$1sC(3004,null)
this.#St&&this.N$poC()}else if(e==3||e==4){let e=t.$.N$1pC.N$4t
e.N$DsC=!e.N$DsC
this.N$GsC(true)}else if(e==5)this.sendAction(3006)
else if(e==6||e==7)this.sendAction(3005)
else if(e==8)this.N$doC()
else if(e==12)i=7
else if(e==13){s.N$4t.N$0Nl("Debug Report",null,null)
alert("Report Sent")}this.N$6sC(i)}N$BsC(){this.N$6sC(2)}N$ooC(i){e.assert(this.#Lt==null)
if(!this.#Ut){this.#Ut=new w(t.n,"N$HnC",this.#E,null)
this.#Ut.title="Customize"
this.#Ut.view}if(!this.#Kt){this.#Kt=new C(t.n,"N$RDl",this.#Ut)
this.#Kt.view}if(!this.#Lt){let i=s.N$4t.N$INl?.N$hPl(4)
e.assert(i)
this.#Lt=new g(t.n,"N$RHl",this,this.#Kt,i)}if(this.#Zt){this.#Kt.N$GDl(false)
this.#Zt=false}this.#Lt.N$8Cl(i)}N$roC(t){if(this.#Lt){this.#Lt.N$zHl(t)
let e=this.sendRequest(1202)
this.sendAction(3003)
this.#Zt=e
this.#Lt=null}}N$FsC(){if(this.#kt)return
let i=s.N$4t.N$INl?.N$hPl(4)
e.assert(i)
this.#kt=new t.$.N$gdC(t.n,"N$voC","Customize this exercise")
this.#kt.show()}N$toC(){if(this.#kt){this.#kt.N$moC()
this.#kt=null}}N$PsC(){if(!this.#qt)return
i.empty(this.#qt)
this.#qt.appendChild(i.create("div",{class:"_k7l"},"No Report Selected"))}N$uoC(i,s){e.assert(this.#Qt==null)
let l=new f(t.n,"N$tnC",this,i)
this.N$ZsC(true,"progress-report")
l.N$8Cl(s)
this.#Qt=l}N$ioC(t){if(this.#Qt){this.#Qt.N$zHl(t)
this.#Qt=null
this.N$ZsC(false,"progress-report")
this.N$PsC()}}N$goC(t,e){return this.N$JsC(1002,{["format"]:t,["identifier"]:e})}N$0tC(t){this.N$6sC(0)}N$5tC(t,e){return this.N$goC(e,t.identifier)}N$ZtC(e,i){t.$.N$1pC.N$4t.N$yoC=i
this.N$1sC(3009,{["name"]:i,["identifier"]:e.identifier})}N$YtC(t){return this.#qt}N$poC(){if(this.#e==0)return
let e=this.N$goC(9,"high")
let i=this.N$goC(9,"last")
let s=new t.$.N$ydC(t.n,"N$boC",e,"high")
let l=new t.$.N$ydC(t.n,"N$boC",i,"last")
this.#St?.N$MtC(this.#e,s,l)}N$woC(i){if(i>=1&&i<6){if(!this.#St){this.#St=new r
this.#St.delegate=this}if(!this.#St.N$lDl){this.N$ADl(this.#St)
this.view.N$GNl(this.#St.view)
this.#St.N$PDl(this)
let t=this.view.frame
e.assert(t)
this.#St.view.frame=t.N$n()
this.#Jt=true}}else if(i==7){let t=!c.N$xkl()
t&&setTimeout(()=>{this.N$doC()},0)}else if(i>=6){let t=this.#St
this.#St=null
t?.N$ODl(null)
t?.N$OtC(()=>{t?.view?.N$4Ml()
t?.N$HDl()})
this.#Jt=false}else if(i==0){this.#St?.N$ODl(null)
this.#St?.view?.N$4Ml()
this.#St?.N$HDl()
this.#St=null
this.#Jt=false}let s=null
let l=null
if(i!=0){let e=this.N$goC(9,"high")
let i=this.N$goC(9,"last")
s=new t.$.N$ydC(t.n,"N$boC",e,"high")
l=new t.$.N$ydC(t.n,"N$boC",i,"last")}if(this.#St){this.#e==7&&this.#St.N$MtC(7,null,null)
this.#St.N$MtC(i,s,l)}this.#e=i
this.N$WsC(true)
this.view.N$ZMl()}N$3eC(t){this.N$1sC(3012,null)}N$7eC(t,e){e=="high"?this.N$6sC(6):e=="last"&&this.N$6sC(5)}N$doC(){this.N$1sC(3013,null)}N$LsC(){c.N$xkl()||this.#e==7&&this.N$doC()}N$OCl(t){let e=t.state
let i=t.N$Pt
let s=e==5
let l=false;(s&&!this.#Et||!s&&this.#Et)&&(l=true)
l&&setTimeout(()=>{this.N$1sC(3011,{["playing"]:s,["sequence-id"]:i})
s||i!=this.#jt||this.sendAction(3005)},0)
this.#Et=s}N$MCl(t,e,i){this.#Mt.N$EoC(e,i)}sendRequest(t){return this.#E.sendRequest(t,null)}N$JsC(t,e){return this.#E.sendRequest(t,e)}sendAction(t){this.#E.sendAction(t,null)}N$1sC(t,e){this.#E.sendAction(t,e)}N$SoC(){this.#Ht&&clearTimeout(this.#Ht)
this.#Ht=setTimeout(()=>{this.N$6Dl()
this.#Ht=0},0)}N$xoC(e){let i=e["status"]
let s=e["duration"]
let l=i==1||i==2
if(l){if(!this.#It){let e=new o(t.n,"N$nCl","_j7l")
e.action=()=>{this.#Mt.N$ToC()
this.#Tt.N$ToC()
this.sendAction(3005)}
this.#It=e}this.#Dt.N$GNl(this.#It)}else l||this.#It?.N$4Ml()
this.#Ot=i
if(this.#_t){clearTimeout(this.#_t)
this.#_t=0}i==1&&s!=1/0&&(this.#_t=setTimeout(()=>{this.sendAction(3007)},s*1e3))
if(i!=1){this.#yt?.stop()
this.#jt=0}}N$NoC(t){let i=t["status"]
if(i==0){this.#Rt?.N$ODl(null)
this.#Rt?.view?.N$4Ml()
this.#Rt?.N$HDl()
this.#Rt=null
this.#Wt=false}else{this.#Rt||(this.#Rt=new h)
if(!this.#Rt.N$lDl){this.N$ADl(this.#Rt)
this.view.N$GNl(this.#Rt.view)
this.#Rt.N$PDl(this)
let t=this.view.frame
e.assert(t)
this.#Rt.view.frame=t.N$n()
this.#Wt=true}this.#Rt.N$HtC=i}}N$CoC(t){let e=t["status"]
t["question-limit"]
let i=t["time-limit"]
this.#xt=e>0&&i>0
this.N$woC(e)
this.N$GsC(false)
this.N$qsC()}N$koC(e){let i=e["instrument"]
if(!this.#yt){this.#yt=new l
this.#yt.addListener(this)
this.#Mt instanceof t.$.N$adC&&(this.#Mt.N$1iC=this.#yt)}this.#yt.N$5Cl(i)}N$LoC(e){let i=e["sequence"]
let s=new u(t.n,"N$it",i)
this.#yt?.N$1Cl(s)}N$AoC(t){let e=t["title"]
let i=t["message"]||""
s.N$4t.N$0Nl(e,i,null)}N$OoC(t){let e=t["sequence-id"]
e&&(this.#jt=e)}N$MoC(t){if(this.#e>=1&&this.#e<6)return
let e=t["correct"]
let i=t["total"]
let l=t["question-count"]
let n=t["question-limit"]
this.#zt.N$DoC(e,i,l,n)
s.N$4t.N$3Nl()
i>0&&this.N$toC()}N$PoC(t){let e=t["seconds"]
this.#zt.N$HoC=$.N$r2(e)}N$CsC(t,e){t==2e3?this.N$SoC():t==2001?this.N$xoC(e):t==2019?this.N$CoC(e):t==2004?this.N$NoC(e):t==2014?this.N$OoC(e):t==2002?this.N$MoC(e):t==2003?this.N$PoC(e):t==2017?this.N$koC(e):t==2018?this.N$LoC(e):t==2022&&this.N$AoC(e)
this.#Mt.N$CsC(t,e)
this.#Tt.N$CsC(t,e)}}t.$.N$2pC=S})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$sFl,s=t.$.N$pFl,l=t.$.N$aIl,n=(t.$.N$Jit,t.$.N$hFl,t.$.N$cFl)
class r extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$bdC",["N$gkl",this.#f])}#f
static get className(){return"_q7l"}get title(){return"Error"}N$yDl(){super.N$yDl()
this.#f=new n(t.n,"N$nCl","_z7l")
this.view.N$GNl(this.#f)}N$sCl(t){t.N$pPl("/exercises")
t.N$rPl=0}start(){super.start()
s.N$ENl?s.N$CNl():s.N$xNl&&s.N$tkl("width=616")
let t=window.TenutoBridge.getRegistryInfo(window.location.href)
t.prefix
let l=t.options
let n=l.toLowerCase().replaceAll("l","1").replaceAll("0","o").replaceAll("2","z").replaceAll("v","u")
let r=e.create("a",{class:"TypoWarner-mono",href:"/exercises/"+t.prefix+"/"+l})
let o=e.create("a",{class:"TypoWarner-mono",href:"https://www.musictheory.net/exercises/"+t.prefix+"/"+n})
i.N$4t.N$0Nl("Exercise URL Typo",l+" -> "+n,null)
e.append(r,"www.musictheory.net/exercises/"+t.prefix+"/")
e.append(o,"www.musictheory.net/exercises/"+t.prefix+"/")
if(l.length==n.length)for(let t=0;t<l.length;t++){let i=l[t]
let s=n[t]
let h=e.create("span",{},i)
let $=e.create("span",{},s)
if(i!=s){h.classList.add("_e8l")
$.classList.add("_t8l")}e.append(r,h)
e.append(o,$)}else{e.append(r,l)
e.append(o,n)}e.append(this.#f.N$RMl,[e.create("p",{},"The specified web address contains an invalid letter or number:"),r,e.create("p",{},[e.create("span",{},"Please notify your teacher if you followed a link to this web address."),e.create("br"),e.create("span",{},"The corrected address is:")]),o])}}t.$.N$7pC=r})();(function(){"use strict"
const e=t.$.N$Pst
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$wdC",["N$83",this.#ee,"N$A6",this.#K,"elapsedTime",this.#ie,"N$BoC",this.#se,"N$btt",this.#Y,"N$M6",this.#tt,"N$Z2",this.#le,"N$02",this.#ne])}#se
get N$BoC(){return this.#se}#ee
get N$83(){return this.#ee}#K
get N$A6(){return this.#K}#tt
get N$M6(){return this.#tt}#ie
get elapsedTime(){return this.#ie}#le
get N$Z2(){return this.#le}#ne
get N$02(){return this.#ne}#Y
get N$btt(){return this.#Y}N$boC(t,e){this.#se=e
this.#Y=t["name"]||null
this.#le=t["code"]||null
this.#ne=t["url"]||null
this.#ee=t["uuid"]||null
this.#K=t["correct"]||0
this.#tt=t["total"]||0
this.#ie=t["elapsed"]||0}get N$IoC(){return this.#K+"/"+this.#tt}get N$qoC(){return(this.#tt>0?Math.round(this.#K/this.#tt*100):0)+"%"}get N$RoC(){return e.N$r2(this.#ie)}get N$NtC(){return this.#tt==0&&this.#ie==0}}t.$.N$ydC=i})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$sFl
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$EdC",["N$jsC",this.#re,"N$mrC",this.#oe,"N$yoC",this.#he,"N$grC",this.#$e,"N$DsC",this.#Ne,"N$yrC",this.#ae])}#Ne
get N$DsC(){return this.#Ne}#oe
get N$mrC(){return this.#oe}#$e
get N$grC(){return this.#$e}#ae
get N$yrC(){return this.#ae}#re
get N$jsC(){return this.#re}#he
get N$yoC(){return this.#he}static#ue=null
static get N$4t(){this.#ue||(this.#ue=new this)
return this.#ue}init(){let t={timer:false,score:true,buttons:false,keyboard:true,customizeHint:true,savedName:null}
i.N$4t.N$aCl==1&&(t["buttons"]=true)
t=Object.assign(t,e.store.enabled&&e.store.get("exercises"))
this.#Ne=t["timer"]
this.#oe=t["score"]
this.#$e=t["buttons"]
this.#ae=t["keyboard"]
this.#he=t["savedName"]
this.#re=t["customizeHint"]}N$KoC(){if(e.store.enabled)try{e.store.set("exercises",{timer:this.#Ne,score:this.#oe,savedName:this.#he,buttons:this.#$e,keyboard:this.#ae,customizeHint:this.#re})}catch(t){console.log(t)}}set N$DsC(t){if(this.#Ne!=t){this.#Ne=t
this.N$KoC()}}set N$mrC(t){if(this.#oe!=t){this.#oe=t
this.N$KoC()}}set N$grC(t){if(this.#$e!=t){this.#$e=t
this.N$KoC()}}set N$yrC(t){if(this.#ae!=t){this.#ae=t
this.N$KoC()}}set N$jsC(t){if(this.#re!=t){this.#re=t
this.N$KoC()}}set N$yoC(t){if(this.#he!=t){this.#he=t
this.N$KoC()}}}t.$.N$1pC=s})();(function(){"use strict"
t.$.N$2pC,t.$.N$bn,t.$.N$cFl
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$xdC",["N$QoC",this.#ce,"N$Ykl",this.#Ce])}#Ce
get N$Ykl(){return this.#Ce}#ce=false
set N$QoC(e){this.#ce=e
t.gs("N$QoC",e)}get N$QoC(){return this.#ce}N$gDl(t){this.#Ce=t}[t.p](){this.N$yDl()}N$yDl(){}N$RsC(){}N$u9(t){}N$06(t){}N$sqv(t){return false}N$CsC(t,e){}sendRequest(t){return this.#Ce.sendRequest(t)}N$JsC(t,e){return this.#Ce.N$JsC(t,e)}sendAction(t){this.#Ce.sendAction(t)}N$1sC(t,e){this.#Ce.N$1sC(t,e)}N$VsC(t){}N$KsC(t){}get view(){throw new Error("$D$Me$")}N$ToC(){}}t.$.N$SdC=e
class i extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$NdC",["N$p7",this.#de])}#de
get N$p7(){return this.#de}N$AsC(t,e){super.N$gDl(t)
this.#de=e}N$VsC(t){super.N$VsC(t)
t["content-module-type"]=this.N$p7}N$EoC(t,e){}}t.$.N$TdC=i
class s extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$kdC",["N$d7",this.#pe])}#pe
get N$d7(){return this.#pe}N$MsC(t,e){super.N$gDl(t)
this.#pe=e}N$VsC(t){super.N$VsC(t)
t["dashboard-module-type"]=this.#pe}}t.$.N$CdC=s})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,s=t.$.N$sFl,l=t.$.N$pFl,n=(t.$.N$LdC,t.$.N$AdC,t.$.N$CdC),r=t.$.N$qIl,o=t.$.N$SFl,h=(t.$.N$gn,t.$.N$cFl),$=t.$.N$mn
const N="button-state"
class a extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$OdC",["N$3oC",this.#ge,"N$jDl",this.#fe,"buttons",this.#we,"N$MPl",this.#gt,"N$0oC",this.#me,"N$2oC",this.#be,"N$iuC",this.#ye,"N$1oC",this.#Ve,"N$euC",this.#ve,"N$nuC",this.#xe,"N$8oC",this.#Se])}#gt
#me
#Ve=null
#we=[]
get buttons(){return this.#we}#ge=[]
#be=new Map
#Se=new Map
#ve=new Map
#xe=new Set
#ye=null
#fe=0
N$yDl(){super.N$yDl()
this.#me=new r
this.#me.padding=new $(4,4)
this.#gt=new h(t.n,"N$nCl","_n8l")
this.N$ouC()}N$06(t){super.N$06(t)
this.#Ve=t[N]}N$u9(t){let e=null
for(let t of this.#ge){let i=t.N$uuC
if(i){let s=t.tag
e||(e={})
e[s]=i}}e&&(t[N]=e)}N$RsC(){if(this.#Ve){for(let t of this.#we){let e=t.tag
let i=this.#Ve[e]
i&&(t.N$uuC=i)}this.#Ve=null}}get view(){return this.#gt}N$VsC(t){super.N$VsC(t)
t["dashboard-button-layouts"]=this.#ye}N$KsC(t){let e=t["dashboard-frame"]
let i=e.N$n()
this.#gt.frame=i
this.#me.frame=i.N$n()}N$ToC(){i.stop(this.#fe)
this.#fe=0
for(let t of this.#ge)t.N$ToC()}N$sqv(t){if(l.N$xNl)return false
let e=t.type=="keydown"
let i=o.N$rkl(t.keyCode)
let s=false
if(o.N$ikl(t.keyCode)){this.#xe.delete(i)
e&&this.#xe.add(i)
let t=Array.from(this.#xe).at(-1)??null
let l=t?this.#ve.get(t):[]
if(l?.length)for(let t of this.#we){let e=l.includes(t)
t.N$auC=e}s=true}else if(e){let t=null
let e=Array.from(this.#xe).at(-1)??null
t=e?this.#be.get(e+" "+i)??null:this.#be.get(i)??null
if(t?.N$9Q){t.N$ajl()
s=true}}return s}N$fuC(t){let i=this.#ge.map(t=>t.tag)
let l=JSON.stringify(e.inspect(i))
s.N$4t.N$0Nl("All Buttons Disabled",l,null)}N$ouC(){this.#we=[]
this.#ge=[]
this.#be=new Map
this.#Se=new Map
this.#ve=new Map
this.#gt.N$8Ml()
this.#me.N$8Ml()}N$luC(){let t=this.#ge.filter(t=>t.N$cuC)
let e=t.map(t=>t.N$Nkl)
i.stop(this.#fe)
this.#fe=i.animate(500,t=>{let s=1-i.easeInOut(t)*.5
for(let t of e)t.style.opacity=String(s)})}N$huC(e){let i=e["tag"]
let s=e["title"]
let l=e["shortcut"]
let n=e["active"]
let r=new t.$.N$MdC
r.N$puC(s,2)
r.tag=i
r.action=()=>{this.N$Ykl.N$1sC(3008,{["tag"]:i})}
n?this.#ge.push(r):r.N$duC()
this.#Se.set(i,r)
this.#we.push(r)
if(l){let t=l.split(" ")
if(t.length>1){let e=t[0]
this.#ve.has(e)?this.#ve.get(e).push(r):this.#ve.set(e,[r])}this.#be.set(l,r)}return r}N$vuC(i,s,l){let n=new Map
for(let t=0,e=i.length;t<e;t++){let e=i[t]
n.set(e.tag,e)}let o=e.map(s["default"],i=>e.map(i,e=>{let i=null
let s=e!==null?n.get(e):null
if(s)if(s["textOnly"]){i=new h(t.n,"N$nCl","_r8l")
i.textContent=s.title}else i=this.N$huC(s)
return i}))
this.#me.N$4Ml()
this.#me=new r(t.n,"N$uBl",o)
this.#me.padding=new $(4,4)
this.#gt.N$GNl(this.#me)}N$muC(t){let e=t["buttons"]
let i=t["layouts"]
let s=t["options"]
this.#ye=i
this.N$ouC()
this.N$vuC(e,i,s)}N$guC(){i.stop(this.#fe)
this.#fe=0
for(let t of this.#ge){t.N$9Q=true
t.reset()
t.N$Nkl.style.opacity=String(1)}}N$OoC(i){let s=!!i["correct"]
let l=!!i["reference"]
let n=i["duration"]
let r=i["intent"]
let o=i["object"]
n===void 0&&(n=t.$.N$MdC.N$yuC)
e.each(o,t=>{let e=this.#Se.get(t)
if(!e)return
if(l)e.N$buC(n)
else if(r==1)s?e.N$wuC(n):e.N$EuC(n)
else if(s)e.N$SuC()
else{e.N$xuC()
e.N$9Q=false}})
this.#ge.every(t=>!t.N$9Q)&&this.N$fuC("All Buttons Disabled")
if(r==1&&s)for(let t of this.#ge)t.N$TuC(n)
else r==2&&this.N$luC()}N$NuC(t){let i=t["object"]
let s=[]
e.each(i,t=>{let e=this.#Se.get(t)
e&&this.#ge.includes(e)&&s.push(e)})
e.each(s,t=>{t.N$SuC()})
for(let t of this.#ge)e.includes(s,t)||t&&(t.N$9Q=false)
this.N$luC()}N$CsC(t,e){t==2005?this.N$muC(e):t==2015?this.N$guC():t==2014?this.N$OoC(e):t==2016?this.N$NuC(e):super.N$CsC(t,e)}}t.$.N$fdC=a})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$sFl,s=(t.$.N$mFl,t.$.N$pFl),l=t.$.N$ZIl,n=t.$.N$cIl,r=t.$.N$TdC,o=t.$.N$OFl,h=t.$.N$SFl,$=t.$.N$Mn,N=(t.$.N$GFl,t.$.N$3Fl,t.$.N$cFl),a=t.$.N$gn
class u extends r{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$DdC",["N$1iC",this.#yt,"N$MPl",this.#gt,"N$HuC",this.#Me,"N$DuC",this.#ke,"N$OsC",this.#Le,"N$OuC",this.#Ie,"N$CuC",this.#Te,"N$9nt",this.#De,"N$LuC",this.#Re])}#gt
#Te
#Re=null
#Ie=null
#De=null
#ke=0
#Me=0
#yt=null
get N$1iC(){return this.#yt}#Le=false
set N$OsC(e){this.#Le=e
t.gs("N$OsC",e)}get N$OsC(){return this.#Le}N$yDl(){super.N$yDl()
this.#gt=new N(t.n,"N$nCl","_i8l")
this.#Te=new c(t.n,"N$FuC",this)
this.#gt.N$GNl(this.#Te)}get view(){return this.#gt}N$KsC(t){let e=i.N$JNl
let s=this.#gt
let l=this.#Te
let n=this.#Re
let r=t["content-frame"].N$n()
s.frame=r
let o=r
let h=t["content-corner-radius"]
let $=t["audio-player-plan"]
let N=64
let u=new a
let c=new a
let C=new a
if($==1)u=r.N$n()
else if($==2){[u,c]=o.N$C(2,e?2:4)
C=new a(u.x,u.N$s,u.width,1)}else if($==3){[u,c]=o.N$T(2,2)
C=new a(u.N$i,u.y,2,u.height)}let d=(n?.N$IuC??0)+16
d>N&&(N=d)
l.frame=u
l.N$yIv=h
l.N$quC=N
if(n){n.frame=c
n.N$yIv=h
n.N$quC=N}}N$sqv(t){if(s.N$xNl)return false
let e=h.N$rkl(t.keyCode)
t.type=="keydown"&&e=="Space"&&(t.shiftKey?this.#De&&this.#yt?.N$1Cl(this.#De):this.#Ie?this.#yt?.N$1Cl(this.#Ie):this.#yt?.N$0Cl())
return false}N$RuC(t){if(t==3&&this.#Me)return
this.#Me=t
let e=""
t==2?e="The exercise could not load because a firewall or filter<br>blocked the audio file.":t==3?e="The exercise could not load because the audio file download was interrupted.":t==6?e="The exercise could not load because your web browser could not decode the audio file.":t==7?e="The exercise could not load because the audio file download was corrupted.":t==8?e="The exercise could not load because the Web Audio API is blocked or disabled.":t==9?e="The exercise could not load because WebAssembly is blocked or disabled.":t&&(e="The exercise could not load because the audio system encountered an error.")
this.#Te.N$UuC(t,e)
this.#Re?.N$UuC(t,null)}N$zuC(t){let e=null
t==this.#Te?e=this.#Ie:t==this.#Re&&(e=this.#De)
e?this.#yt?.N$1Cl(e):this.#yt?.N$0Cl()}N$OCl(t){let e=t.state
let s=e>=4
s&&this.N$RuC(0)
let l=this.#Te
let n=this.#Re
let r=t.error
this.N$RuC(r)
if(!i.N$JNl)if(e==3){let e=t.N$VCl
l.N$WuC(true,e)
n?.N$WuC(true,0)}else if(this.#ke==3){l.N$WuC(false,0)
n?.N$WuC(false,0)}if(this.#ke!=5&&e==5){let e=this.#Ie
let i=this.#De
e&&e.N$Pt!=t.N$Pt?i?.N$Pt==t.N$Pt&&n?.N$XuC(t.duration):l.N$XuC(t.duration)}this.#ke=e}N$VuC(e){let i=e["reference-label"]
let s=e["question-sequence"]
let l=e["reference-sequence"]
if(!this.#Re){this.#Re=new c(t.n,"N$FuC",this)
this.#gt.N$GNl(this.#Re)}this.#Ie=new $(t.n,"N$it",s)
this.#De=l?new $(t.n,"N$it",l):null
let n=this.#De!=null
let r=i?"?":null
n||(r=i=null)
this.#Te.N$JuC(i?"Question Note":null,r,true)
this.#Re?.N$JuC(i?"Reference Note":null,i,!!this.#De)}N$CsC(t,e){t==2009?this.N$VuC(e):super.N$CsC(t,e)}set N$1iC(t){if(this.#yt!=t){this.#yt=t
if(t){t.addListener(this)
this.N$OCl(t)}}}}t.$.N$adC=u
class c extends N{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$HdC",["N$kPl",this.#t,"N$aaC",this.#_e,"N$JFv",this.#Pe,"N$yIv",this.#Be,"error",this.#Ee,"N$raC",this.#Ae,"N$taC",this.#Fe,"N$quC",this.#Ge,"N$9Q",this.#qe,"N$saC",this.#Qe,"N$VCl",this.#Oe,"N$5uC",this.#He,"N$KuC",this.#ze,"N$ZuC",this.#je,"N$GuC",this.#Ue,"N$4uC",this.#Ke,"N$9uC",this.#Ze,"N$IuC",this.#Je,"N$7uC",this.#We,"N$6uC",this.#Ye])}#Pe
#ze
#Ue
#je
#He
#Ye
#We=null
#Ze
#Ke=null
#Fe
#Ee=0
#Ae=null
#qe=true
#t=0
#Qe=false
get N$saC(){return this.#Qe}#Oe=0
get N$VCl(){return this.#Oe}#Ge=0
get N$quC(){return this.#Ge}#Be=0
get N$yIv(){return this.#Be}#_e
set N$aaC(e){this.#_e=e
t.gs("N$aaC",e)}get N$aaC(){return this.#_e}#Je=0
get N$IuC(){return this.#Je}static get className(){return"_s8l"}N$FuC(t){super.init()
this.#_e=t}N$5Ml(){super.N$5Ml()
this.#Pe=new N(t.n,"N$nCl","_o8l")
this.#Ye=new N(t.n,"N$nCl","_u8l")
this.#Ze=new N(t.n,"N$nCl","_a8l")
this.#Fe=new N(t.n,"N$nCl","_f8l")
this.#He=new C
this.#ze=new N(t.n,"N$nCl","_l8l")
this.#Ue=new l(t.n,"N$Pjl",36)
this.#je=new n(t.n,"N$nCl","_c8l")
this.#je.action=()=>{this.#_e.N$zuC(this)}
this.#ze.N$GNl(this.#Ue)
this.N$GNl(this.#Pe)
this.N$GNl(this.#ze)
this.N$GNl(this.#He)
this.N$GNl(this.#Ye)
this.N$GNl(this.#Ze)
this.N$GNl(this.#je)
this.N$caC()}N$QMl(t){super.N$QMl(t)
let e=i.N$JNl
e||(t=t.inset(1,0))
let s=t.inset(this.#Ge,0)
let l=t.N$t()
l.width=this.#Ge
l.left=t.left
let n=t.N$t()
n.width=this.#Ge
n.right=t.right
let r=s.N$y(3)
this.#Ke||(r.width+=Math.floor(this.#Ge/2))
let o=s.N$t()
o.y=0
o.height=r.y
this.#Fe.frame=s
this.#ze.frame=l
this.#He.frame=r
this.#Ze.frame=n
this.#Ye.frame=o
this.#je.frame=t}N$caC(){this.#Pe.style.borderRadius=this.#Be+"px"}N$XuC(t){this.#He.N$XuC(t)
let i=this.#Ue.N$Nkl
e.stop(this.#t)
this.#t=e.animate(350,t=>{let s=0
s=t<.5?e.lerp(1,1.05,e.easeInOut(t*2)):e.lerp(1.05,1,e.easeInOut(2*(t-.5)))
e.transform(i,0,0,s,s)})}N$haC(){let t=this.#Ee!=0
this.N$Lkl("_h8l",!this.#qe)
this.#Ye.N$Q2=this.#Qe||t||!this.#We
this.#Ze.N$Q2=this.#Qe||t||!this.#Ke
this.#je.N$Q2=this.#Qe||t
this.#Ue.N$Q2=t||!this.#qe
this.#je.N$9Q=this.#qe
this.#He.N$Q2=!this.#Qe&&(t||!this.#qe)
this.#Ue.style.opacity=String(this.#Qe?.25:1)
this.N$Lkl("_p8l",t)
this.N$ZMl()}N$UuC(t,e){if(this.#Ee==t&&this.#Ae==e)return
this.#Ee=t
this.#Ae=e
this.#Ee?this.N$GNl(this.#Fe):this.#Fe.N$4Ml()
this.#Fe.N$oDl=e??""
this.N$haC()}N$WuC(t,e){this.#Qe=t
this.#Oe=e
this.#He.N$saC=t
this.#He.N$VCl=e
this.N$haC()}N$JuC(t,i,s){if(this.#We==t&&this.#Ke==i&&this.#qe==s)return
this.#Ye.textContent=t??""
let l=this.#Ze.N$RMl
e.empty(l)
if(i){let t=o(i)
t.style.fontSize="16px"
t.style.visibility="hidden"
document.body.appendChild(t)
let s=t.offsetWidth
t.remove()
t.style.fontSize=""
t.style.visibility=""
this.#Je=s
e.append(l,t)}else this.#Je=0
this.#We=t
this.#Ke=i
this.#qe=s
this.N$haC()}set N$yIv(t){if(this.#Be!=t){this.#Be=t
this.N$caC()}}set N$quC(t){if(this.#Ge!=t){this.#Ge=t
this.N$ZMl()}}}t.$.N$PdC=c
class C extends N{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$jdC",["N$kPl",this.#t,"N$saC",this.#Qe,"N$VCl",this.#Oe,"opacity",this.#Xe,"percent",this.#ti])}#t=0
#ti=0
#Xe=0
#Qe=false
set N$saC(e){if(this.#Qe!==e){this.#Qe=e
this[t.o](3)}t.gs("N$saC",e)}get N$saC(){return this.#Qe}#Oe=0
set N$VCl(e){if(this.#Oe!==e){this.#Oe=e
this[t.o](3)}t.gs("N$VCl",e)}get N$VCl(){return this.#Oe}N$GMl(t){let i=t.N$yAl
let s=i.N$t()
let l=s.height/2
let n=this.#ti
this.#Xe
let r=e.color(0,.25)
let o=e.color(0,this.#Xe)
if(this.#Qe){if(!this.#Oe)return
n=this.#Oe
r=e.color(12105912,.5)
o=e.color(12105912,1)}s.width=Math.round(s.width*n)
t.beginPath()
t.N$FAl(i,l)
t.N$JAl(r)
t.N$zAl(s)
t.beginPath()
t.N$jAl(i,l,0,l,0)
t.N$JAl(o)}N$XuC(t){let i=t*1e3
let s=(i-250)/i
s<0&&(s=0)
e.stop(this.#t)
this.#t=e.animate(i,t=>{let e=1-(t-s)/(1-s)
e>1&&(e=1)
this.#ti=t
this.#Xe=e
this.N$hOl()})}}t.$.N$BdC=C})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$sFl,s=t.$.N$TdC,l=t.$.N$dst,n=t.$.N$8Rv,r=t.$.N$cFl
class o extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$FdC",["N$MPl",this.#gt,"N$gaC",this.#ei,"N$vaC",this.#ii])}#gt
#ii
get N$vaC(){return this.#ii}#ei=null
N$yDl(){super.N$yDl()
this.#gt=new r(t.n,"N$nCl","_d8l")
this.#ii=new n
this.#gt.N$GNl(this.#ii)}get view(){return this.#gt}N$KsC(t){let s=t["content-helper-width"]
let l=t["content-frame"].N$n()
this.#gt.frame=l
let n=l.N$n()
n=n.inset(t["content-inset-width"],0)
this.#ei={["width"]:n.width,["height"]:n.height,["scale"]:e.scaleFactor,["simple"]:!i.N$JNl,["helper-width"]:s}
this.#ii.N$yIv=t["content-corner-radius"]
this.#ii.frame=n
this.N$baC()}N$EoC(t,e){this.#ii.N$VIv(1,e,t)}N$waC(){this.#ii.N$LIv=true}N$EaC(){this.#ii.N$LIv=false}N$baC(){if(!this.#ei)return
let e=this.N$JsC(1010,this.#ei)
if(!e)return
let i=new l(t.n,"N$it",e)
this.#ii.N$QIv(i)}N$OoC(t){let e=t["duration"]
let i=t["intent"]
let s=t["correct"]
let l=t["sequence-id"]
s&&(e>0?l||this.#ii.N$XIv(1,e):i==2&&this.#ii.N$XIv(2,.5))}N$CsC(t,e){t==2012?this.N$baC():t==2014?this.N$OoC(e):super.N$CsC(t,e)}}t.$.N$udC=o})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$pFl,s=t.$.N$CdC,l=t.$.N$tUv,n=t.$.N$SFl,r=t.$.N$Jit,o=(t.$.N$gn,t.$.N$cFl)
class h extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$IdC",["N$MPl",this.#gt,"N$SaC",this.#si,"N$B6",this.#Ot,"N$TaC",this.#li,"N$CaC",this.#ni,"N$LaC",this.#ri])}#gt
#si
#li
#ni
#Ot=0
#ri=0
N$yDl(){super.N$yDl()
let e=new o(t.n,"N$nCl","_v8l")
let i=new l
i.action=()=>{this.N$OaC()}
let s=new t.$.N$MdC
s.action=()=>{this.N$MaC()}
s.title="Submit Answer"
let n=new o(t.n,"N$nCl","_m8l")
let h=r.N$4t.N$x5
n.textContent=h?"Tap for Next Question":"Click or Tap for Next Question"
e.N$GNl(i)
e.N$GNl(s)
this.#gt=e
this.#li=i
this.#ni=s
this.#si=n}get view(){return this.#gt}N$KsC(t){let e=t["dashboard-frame"]
let i=e.N$n()
this.#gt.frame=i
this.#si.frame=i
let s=i.N$n()
let l=Math.round(s.height/3*2)
let[n,r]=s.N$A(l,4)
this.#li.frame=n
this.#ni.frame=r}N$sqv(t){if(i.N$xNl)return false
if(t.type=="keydown"){let e=t.keyCode
if((n.N$ikl(e)||n.N$skl(e))&&this.#li.N$sqv(t))return true
let i=n.N$rkl(e)
if(i=="Enter"||i=="Return"||i=="Space"){if(this.#Ot==0){this.#ni.N$ajl()
return true}this.N$Ykl.N$1sC(3007,null)}}return false}N$OaC(){this.N$1sC(3017,{["tag"]:this.#li.N$bZ})}N$MaC(){this.#Ot==0?this.N$1sC(3008,{}):this.sendAction(3005)}N$xoC(t){let e=t["status"]
let i=e==2
let s=e==1
i?this.view.N$nDl(this.#si,this.#gt):this.#si.N$4Ml()
let l=!s&&!i
this.#li.N$9Q=l
this.#li.N$Q2=i
this.#ni.N$9Q=l
this.#ni.N$Q2=i
this.#Ot=e}N$DaC(t){let e=t["tag"]
this.#li.N$bZ=e}N$guC(){this.#ni.reset()
if(this.#ri){e.stop(this.#ri)
this.#ri=0}e.transform(this.#li.N$Nkl,0,0,1,1,1)}N$OoC(i){let s=i["duration"]
let l=i["correct"]
let n=i["intent"]
let r=this.#ni
l?n==1?s!==void 0?r.N$wuC(s):r.N$wuC(t.$.N$MdC.N$yuC):r.N$SuC():n==1||n==0?s!==void 0?r.N$EuC(s):r.N$EuC(.2):r.N$xuC()
e.stop(this.#ri)
this.#ri=0
if(n==2){let t=this.#li.N$Nkl
this.#ri=e.animate(500,i=>{i=e.easeOut(i)
e.transform(t,0,0,1,1,e.lerp(1,.5,i))})}}N$CsC(t,e){t==2021?this.N$DaC(e):t==2015?this.N$guC():t==2001?this.N$xoC(e):t==2014?this.N$OoC(e):super.N$CsC(t,e)}}t.$.N$hdC=h})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$sFl,s=t.$.N$TdC,l=t.$.N$ist,n=t.$.N$aUv,r=t.$.N$cFl
class o extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$qdC",["N$MPl",this.#gt,"N$gaC",this.#ei,"N$PaC",this.#oi])}#gt
#oi
get N$PaC(){return this.#oi}#ei=null
N$yDl(){super.N$yDl()
this.#gt=new r(t.n,"N$nCl","_g8l")
let e=i.N$JNl?1:0
this.#oi=new n(t.n,"N$Pqv",e)
this.#gt.N$GNl(this.#oi)}get view(){return this.#gt}N$KsC(t){let s=t["content-frame"].N$n()
this.#gt.frame=s
let l=s.N$n()
l=l.inset(t["content-inset-width"],0)
let n=(this.N$QoC?1:0)|(i.N$JNl?0:4)
this.#ei={["width"]:l.width,["height"]:l.height,["scale"]:e.scaleFactor,["options"]:n}
this.#oi.frame=l
this.N$baC()}N$EoC(t,e){this.#oi.N$VIv(1,e,t)}N$waC(){this.#oi.N$LIv=true}N$EaC(){this.#oi.N$LIv=false}N$baC(){if(!this.#ei)return
let e=this.N$JsC(1011,this.#ei)
if(!e)return
let i=new l(t.n,"N$it",e)
this.#oi.N$QIv(i)}N$OoC(t){let e=t["duration"]
let i=t["intent"]
let s=t["correct"]
let l=t["sequence-id"]
s&&(e>0?l||this.#oi.N$XIv(1,e):i==2&&this.#oi.N$XIv(2,.5))}N$CsC(t,e){t==2011?this.N$baC():t==2014?this.N$OoC(e):super.N$CsC(t,e)}}t.$.N$odC=o})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,s=t.$.N$sFl,l=t.$.N$CdC,n=t.$.N$rUv,r=t.$.N$ist,o=t.$.N$xFl,h=(t.$.N$Cn,t.$.N$Tn),$=t.$.N$bIl,N=t.$.N$uIl,a=t.$.N$mIl,u=(t.$.N$gn,t.$.N$cFl)
const c="incorrect-keys"
const C=.5
const d=.5
const p=.33
class g extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$RdC",["N$MPl",this.#gt,"N$WaC",this.#hi,"N$qaC",this.#$i,"N$PaC",this.#oi,"N$VaC",this.#Ni,"range",this.#ai,"N$UaC",this.#ui,"N$1tC",this.#k,"N$BaC",this.#ci,"N$FaC",this.#Ci])}#gt
#oi
#k=null
#ci=null
#Ci=null
#$i=null
#ui=false
#hi=false
#Ni=null
#ai=null
N$yDl(){super.N$yDl()
let e=new u(t.n,"N$nCl","_y8l")
o.N$4t.addListener(this)
let l=new n(t.n,"N$Pqv",s.N$JNl?1:0)
l.N$Aqv=t=>{this.N$MaC(t)}
if(s.N$JNl){let t=new $
let s=new a
s.N$JPl=1
s.color=i.color(0,1)
s.style.zIndex=String(100)
let n=new a
n.N$JPl=2
n.color=i.color(0,1)
n.style.zIndex=String(100)
let r=new N
r.N$GNl(l)
r.N$ZPl=()=>{this.N$KaC()}
e.N$GNl(t)
e.N$GNl(r)
e.N$GNl(s)
e.N$GNl(n)
this.#$i=t
this.#k=r
this.#ci=s
this.#Ci=n}else e.N$GNl(l)
this.#gt=e
this.#oi=l
this.N$QaC()}N$06(t){super.N$06(t)
this.#Ni=t[c]}N$u9(t){t[c]=this.#oi.N$Wqv}N$RsC(){if(this.#Ni){this.#oi.N$Wqv=this.#Ni
this.#Ni=null}}get view(){return this.#gt}N$VsC(t){super.N$VsC(t)
let e=this.#ai?.N$st??null
t["dashboard-keyboard-range"]=e}N$KsC(e){let l=e["dashboard-frame"]
let n=e["visible-white-key-count"]
let o=l.N$n()
this.#gt.frame=o
let h=o.N$n()
this.#ai
let $=3
let N=0
let a=0
if(s.N$JNl);else{N=h.width
a=h.height
$|=36}let u=this.#ai?.N$st??null
let c=this.N$JsC(1012,{["range"]:u,["visible-width"]:N,["visible-height"]:a,["visible-white-key-count"]:n,["scale"]:i.scaleFactor,["options"]:$})
this.#oi.N$QIv(new r(t.n,"N$it",c))
if(s.N$JNl)if(this.#ai){let t=this.#oi.N$Jqv
let e=t.N$n()
this.#oi.frame=e
this.#oi.style.position="relative"
this.N$KaC()}else this.#oi.frame=h
else this.#oi.frame=h}N$KaC(){if(!this.#k||!this.#$i)return
let t=this.#k.N$6Pl.x
let e=this.#k.frame.width
let i=this.#oi.frame.width
let s=this.#$i
s.N$3Pl=t
s.N$2Pl=i
s.scrollWidth=e}N$QaC(){this.#$i&&(this.#$i.N$Q2=this.#ai==null)
this.#oi.N$Mqv=this.#ai!=null}N$GaC(t){let e=t?.map(t=>t%12)??[]
let i=new Set(e)
return this.#oi.N$frt.filter(t=>i.has(t%12))}N$YaC(t,e,i,s,l){let n=this.#oi
this.#hi&&(t=this.N$GaC(t))
for(let i of t)n.N$zqv(i,e)
n.N$Vqv(s)
if(l)for(let t of n.N$frt)n.N$zqv(t,0)
for(let e of t)n.N$zqv(e,i)}N$ukl(t,e){if(this.#ui)return
if(!this.#ai){this.#hi=true
e%=12}let i=this.#oi.getState(e)
let s=i==0||i==1
if(s){this.N$YaC([e],4,2,p,false)
this.N$MaC(e)}this.#ai||(this.#hi=false)}N$MaC(t){this.N$1sC(3008,{["tag"]:t})}N$ZaC(e){let i=e["range"]
let s=i?new h(t.n,"N$it",i):null
if(!(s==this.#ai||s?.N$e(this.#ai))){this.#ai=s
this.N$QaC()}}N$guC(){this.#ui=false
this.#oi.reset()}N$OoC(t){let e=!!t["correct"]
let i=!!t["reference"]
let s=t["duration"]
let l=t["object"]
let n=t["intent"]
if(i){s||(s=d)
this.N$YaC(l,6,0,s,false)}else if(e){s||(s=d)
n==1?this.N$YaC(l,5,0,s,true):this.N$YaC(l,5,3,s,false)}else{s||(s=p)
n==1?this.N$YaC(l,4,0,s,true):this.N$YaC(l,4,2,s,false)}}N$NuC(t){let i=t["object"]
let s=[]
let l=[]
for(let t of this.#oi.N$frt)e.includes(i,t)?s.push(t):l.push(t)
for(let t of s)this.#oi.N$zqv(t,5)
this.#oi.N$Vqv(C)
for(let t of s)this.#oi.N$zqv(t,3)
for(let t of l)this.#oi.N$zqv(t,0)
e.first(s)
this.#ui=true}N$CsC(t,e){t==2007?this.N$ZaC(e):t==2015?this.N$guC():t==2014?this.N$OoC(e):t==2016?this.N$NuC(e):super.N$CsC(t,e)}}t.$.N$ldC=g})();(function(){"use strict"
const e=t.$.N$dn,i=(t.$.N$tFl,t.$.N$sFl),s=t.$.N$pFl,l=t.$.N$CdC,n=t.$.N$SFl,r=t.$.N$RFl,o=t.$.N$IFl,h=t.$.N$Jit,$=t.$.N$gn,N=t.$.N$cFl
class a extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$UdC",["N$lfC",this.#di,"N$Mrt",this.#pi,"N$MPl",this.#gt,"N$3aC",this.#gi,"N$ifC",this.#fi,"N$1aC",this.#wi,"N$2aC",this.#mi,"N$hfC",this.#bi,"N$ofC",this.#yi,"N$afC",this.#Vi,"N$8aC",this.#vi,"N$SaC",this.#si,"N$efC",this.#xi,"N$B6",this.#Ot,"N$nfC",this.#Si,"N$CaC",this.#ni,"N$0aC",this.#Mi])}#gt
#Mi
#wi
#gi
#mi
#vi
#xi
#Si
#fi
#ni
#yi
#Vi
#si
#di
#pi=0
#bi=false
#Ot=0
N$yDl(){super.N$yDl()
let e=new N(t.n,"N$nCl","_b8l")
const i=t=>{let i=new r
i.action=()=>{this.N$dfC(t)}
e.N$GNl(i)
return i}
let s=i(1)
let l=i(-1)
s.icon=32
l.icon=33
s.N$Sjl=3
l.N$Sjl=12
let n=new o
n.action=()=>{this.N$vfC()}
let $=n.N$oLl(null,"Double Flat",-2)
let a=n.N$oLl(null,"Flat",-1)
let u=n.N$oLl(null,"Natural",0)
let c=n.N$aLl("None",-100)
let C=n.N$oLl(null,"Sharp",1)
let d=n.N$oLl(null,"Double Sharp",2)
$.icon=1
a.icon=2
u.icon=3
C.icon=4
d.icon=5
$.N$Sjl=5
d.N$Sjl=10
e.N$GNl($)
e.N$GNl(a)
e.N$GNl(u)
e.N$GNl(c)
e.N$GNl(C)
e.N$GNl(d)
let p=new t.$.N$MdC
p.N$eCl("_w8l")
p.action=()=>{this.N$MaC()}
p.title="Submit Answer"
e.N$GNl(p)
this.#yi=new N(t.n,"N$nCl","_x8l")
this.#Vi=new N(t.n,"N$JMl","span","_k8l")
this.#yi.N$GNl(this.#Vi)
let g=new N(t.n,"N$nCl","_j8l")
let f=h.N$4t.N$x5
let w=f?"Tap for Next Question":"Click for Next Question"
g.textContent=w
this.#gt=e
this.#Mi=s
this.#wi=l
this.#di=n
this.#gi=$
this.#mi=a
this.#vi=u
this.#xi=c
this.#Si=C
this.#fi=d
this.#ni=p
this.#si=g}get view(){return this.#gt}N$KsC(t){let s=t["dashboard-frame"]
let l=s.N$n()
this.#gt.frame=l
this.#si.frame=l
let n=false
let r=32
l.height<=138?n=true:l.height<=192&&(r=16)
let o=i.N$JNl
let h=o?2:-1
let N
let a
let u
if(n){const t=128
const e=24
N=l.N$t()
u=l.N$t()
a=l.inset(t,0)
N.width=t-e
u.width=t-e
N.left=l.left
u.right=l.right
this.#ni.N$mfC=2}else{let t=[h,r]
let e=l.N$gfC(3,t)
let i=[16,2,2,2]
let s=l.N$yfC(5,i)
let n=$.N$r(e[0],e[1])
u=e[2].N$t()
N=n.N$t()
a=n.N$t()
N.N$f=s[0].left
N.N$l=s[0].right
a.N$f=s[1].left
a.N$l=s[4].right
this.#ni.N$mfC=1}{let t=this.#pi
let[i,s]=a.N$C(2,h)
let l=new $
let r=new $
let o=new $
let N=new $
let c=new $
let C=new $
let d=1
let p=0
let g=2
if(t==4||t==2){i.width=Math.round(a.width*.84)
e.rect.centerHorizontal(i,s)
t==2?[r,o,c]=i.N$T(3,h):[r,c]=i.N$T(2,h)
l.y=N.y=C.y=s.y
l.height=N.height=C.height=s.height
l.width=C.width=Math.round(a.width*.28)
l.left=s.left
C.right=s.right
N.x=l.N$i+h
N.width=C.x-(N.x+h)
if(!n){u.N$f=l.left
u.N$l=C.right}}else if(t==1){[r,o,c]=i.N$T(3,h)
N=s.N$t()
p=12}else if(t==3){[r,N,c]=a.N$T(3,h)
d=5
g=10}this.#mi.frame=r
this.#vi.frame=o
this.#Si.frame=c
this.#gi.frame=l
this.#xi.frame=N
this.#fi.frame=C
this.#yi.frame=a
this.#mi.N$Sjl=d
this.#Si.N$Sjl=g
this.#xi.N$Sjl=p}let[c,C]=N.N$C(2,h)
this.#Mi.frame=c
this.#wi.frame=C
this.#ni.frame=u}N$sqv(t){if(s.N$xNl)return false
let e=n.N$rkl(t.keyCode)
if(t.type=="keydown"){let i="Up"
let s="Down"
let l="Right"
let n="Left"
if(e==i){this.N$dfC(t.shiftKey?4:1)
return true}if(e==s){this.N$dfC(t.shiftKey?-4:-1)
return true}if(e==l){this.N$bfC(1)
return true}if(e==n){this.N$bfC(-1)
return true}if(e=="Enter"||e=="Return"||e=="Space"){if(this.#Ot==0){this.#ni.N$ajl()
return true}this.N$Ykl?.N$1sC(3007,null)}}return false}N$bfC(t){let i
let s=false
if(this.#pi==2)i=[-2,-1,-100,0,1,2]
else if(this.#pi==4)i=[-2,-1,-100,1,2]
else if(this.#pi==1){i=[-100,-1,0,1]
s=true}else{if(this.#pi!=3)return
i=[-1,-100,1]}let l=this.#di.N$rLl
let n=i.indexOf(l)
let r=n+t
s&&(r=e.mod(r,i.length))
let o=i[r]
if(o===void 0)return
this.N$1sC(3015,{["accidental-type"]:o})}N$dfC(t){this.N$1sC(3015,{["delta"]:t})}N$wfC(){let t=this.#di.buttons
let e=this.#Ot
this.#pi
let s=e==1
let l=e==2
let n=this.#bi
if(l)if(i.N$JNl){for(let e of t)e.N$Q2=true
this.#Mi.N$Q2=true
this.#wi.N$Q2=true
this.#ni.N$Q2=true
this.view.N$GNl(this.#si)}else this.#ni.title="Next Question"
else{if(this.#pi==1)for(let e of t)e.N$Q2=e==this.#fi||e==this.#gi
else if(this.#pi==3)for(let e of t)e.N$Q2=e==this.#fi||e==this.#gi||e==this.#vi
else if(this.#pi==2)for(let e of t)e.N$Q2=false
else if(this.#pi==4)for(let e of t)e.N$Q2=e==this.#vi
else for(let e of t)e.N$Q2=true
if(n){this.view.N$GNl(this.#yi)
for(let e of t){e.N$78=false
e.N$yjl=true}}else{this.#yi.N$4Ml()
for(let e of t)e.N$yjl=false}this.#Mi.N$Q2=false
this.#wi.N$Q2=false
this.#ni.N$Q2=false
this.#ni.title="Submit Answer"
this.#si.N$4Ml()}for(let e of t)e.N$9Q=!n&&!s&&!l
this.#Mi.N$9Q=!s&&!l
this.#wi.N$9Q=!s&&!l
this.view.N$ZMl()}N$vfC(){this.N$1sC(3015,{["accidental-type"]:this.#di.N$rLl})}N$MaC(){this.#Ot==0?this.N$1sC(3008,{}):this.sendAction(3005)}N$xoC(t){this.#Ot=t["status"]
this.N$wfC()}N$guC(){this.#ni.reset()}N$EfC(t){let e=t["accidental-type"]
let i=t["accidental-layout"]
let s=t["immutable-label"]
if(s){this.#Vi&&(this.#Vi.textContent=s)
this.#bi=true}else this.#bi=false
this.#pi=i
this.#di.N$hLl(e)
this.N$wfC()}N$OoC(e){let i=e["duration"]
let s=e["correct"]
let l=e["intent"]
s?l==1?this.#ni.N$wuC(t.$.N$MdC.N$yuC):this.#ni.N$SuC():l==1||l==0?i!==void 0?this.#ni.N$EuC(i):this.#ni.N$EuC(t.$.N$MdC.N$yuC):this.#ni.N$xuC()}N$CsC(t,e){t==2020?this.N$EfC(e):t==2001?this.N$xoC(e):t==2015?this.N$guC():t==2014?this.N$OoC(e):super.N$CsC(t,e)}}t.$.N$cdC=a})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$TdC,s=t.$.N$Kit,l=t.$.N$mUv,n=t.$.N$cFl
class r extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$zdC",["N$MPl",this.#gt,"N$gaC",this.#ei,"N$SfC",this.#ki])}#gt
#ki
get N$SfC(){return this.#ki}#ei=null
N$yDl(){super.N$yDl()
this.#gt=new n(t.n,"N$nCl","_q8l")
this.#ki=new l
this.#ki.N$5Rv=(t,e)=>{this.N$1sC(3016,{["active"]:t,["position"]:e})}
this.#gt.N$GNl(this.#ki)}N$baC(){if(!this.#ei)return
let e=this.N$JsC(1009,this.#ei)
if(!e)return
let i=new s(t.n,"N$it",e)
this.#ki.N$QIv(i)}N$EoC(t,e){this.#ki.N$VIv(2,e,t)}N$TfC(t){this.N$baC()}N$OoC(t){let e=t["duration"]
let i=t["correct"]
let s=t["intent"]
let l=t["sequence-id"]
let n=i?2:1
let r=this.#ki
s==1&&e>0?l||r.N$XIv(n,e):r.N$9Rv&&r.N$XIv(n,.5)}N$CsC(t,e){t==2010?this.N$TfC(e):t==2014?this.N$OoC(e):super.N$CsC(t,e)}N$KsC(t){let i=t["content-frame"].N$n()
this.#gt.frame=i
let s=this.#gt.style
s.borderRadius=t["content-corner-radius"]+"px"
let l=t["content-inset-width"]
let n=i.inset(l,0)
this.#ei={["width"]:n.width,["height"]:n.height,["scale"]:e.scaleFactor,["helper-width"]:t["content-helper-width"]}
this.#ki.frame=n
this.N$baC()}get view(){return this.#gt}}t.$.N$sdC=r})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$ZIl,s=t.$.N$cIl,l=t.$.N$OFl,n=t.$.N$cFl
class r extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$WdC",["N$jDl",this.#fe,"N$DuC",this.#ke,"icon",this.#Li,"N$auC",this.#Ii,"N$NfC",this.#Ti,"N$uuC",this.#Di,"tag",this.#Ri,"title",this.#_i,"N$LfC",this.#Pi,"N$mfC",this.#Bi])}#Ti
#ke=1
#fe=0
#Ri=0
set tag(e){this.#Ri=e
t.gs("tag",e)}get tag(){return this.#Ri}#Ii=false
get N$auC(){return this.#Ii}#_i=null
get title(){return this.#_i}#Pi=0
set N$LfC(e){this.#Pi=e
t.gs("N$LfC",e)}get N$LfC(){return this.#Pi}#Li=0
get icon(){return this.#Li}#Bi=0
set N$mfC(e){this.#Bi=e
t.gs("N$mfC",e)}get N$mfC(){return this.#Bi}#Di=0
get N$uuC(){return this.#Di}static get N$yuC(){return.5}static get className(){return"_z8l"}N$5Ml(){super.N$5Ml()
this.N$Nkl.setAttribute("role","button")
this.#Ti=new o
this.#Ti.state=this.#ke
this.N$GNl(this.#Ti)
this.reset()}N$2Ol(){super.N$2Ol()
this.#ke!=1&&this.#ke!=2||(this.N$ojl?this.N$DfC(0,2,0,0):this.N$9Q&&this.N$DfC(0,1,0,0))
this.#Ti.N$9Q=this.N$9Q}N$DfC(t,i,s,l){if(!t&&i==this.#ke)return
t||(t=this.#ke)
this.#ke=i
this.#Ti.state=i
if(s){let i=new o
i.state=t
this.#Li&&(i.icon=this.#Li)
this.#_i&&i.N$puC(this.#_i,this.#Pi)
this.N$GNl(i)
let n=i.N$Nkl
e.stop(this.#fe)
this.#fe=e.animate(s*1e3,l*1e3,t=>{t=e.easeOut(t)
e.transform(n,0,0,1,1,1-t)},()=>{i.N$4Ml()})}}N$ToC(){e.stop(this.#fe)
this.#fe=0}N$TuC(t){let e=t/3
this.N$DfC(0,1,e,e*2)}reset(){this.N$9Q=true
this.#Di=0
this.N$DfC(0,1,0,0)}N$SuC(){this.N$DfC(8,5,.5,0)}N$xuC(){this.#Di=1
this.N$DfC(7,4,1/3,0)
this.N$9Q=false}N$wuC(t){this.N$DfC(8,1,t,0)}N$EuC(t){this.N$DfC(7,1,t,0)}N$buC(t){this.N$DfC(9,this.#ke,t,0)}N$duC(){this.N$9Q=false
this.N$DfC(0,3,0,0)}N$puC(t,e){if(this.#_i!=t||this.#Pi!=e){this.#_i=t
this.#Pi=e
this.#Ti.N$puC(t,e)}}set title(t){this.N$puC(t,0)}set icon(t){this.#Li=t
this.#Ti.icon=t}set N$uuC(t){if(this.#Di!=t){this.#Di=t
if(this.#Di&1){this.N$DfC(0,4,0,0)
this.N$9Q=false}}}get N$cuC(){return this.#ke==1}set N$auC(t){if(this.#Ii!=t){this.#Ii=t
this.#Ti.N$auC=t}}}t.$.N$MdC=r
class o extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$VdC",["icon",this.#Li,"N$fjl",this.#Ei,"N$9Q",this.#qe,"N$auC",this.#Ii,"state",this.#Ai,"N$PfC",this.#Fi,"title",this.#_i,"N$LfC",this.#Pi])}#Fi=null
#Ei=null
#_i=null
get title(){return this.#_i}#Pi=0
set N$LfC(e){this.#Pi=e
t.gs("N$LfC",e)}get N$LfC(){return this.#Pi}#Li=0
get icon(){return this.#Li}#Ai=0
get state(){return this.#Ai}#qe=true
get N$9Q(){return this.#qe}#Ii=false
get N$auC(){return this.#Ii}static get className(){return"_e9l"}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_t9l"})
t.appendChild(i)
return i}N$puC(t,i){if(this.#_i!=t||this.#Pi!=i){this.#_i=t
this.#Pi=i
let s=this.N$RMl
if(this.#Pi==0)s.textContent=this.#_i
else if(this.#Pi==1)s.innerHTML=this.#_i??""
else if(this.#Pi==2){e.empty(s)
s.appendChild(l(this.#_i??""))}}}set title(t){this.N$puC(t,0)}set icon(e){if(this.#Ei?.icon!=e){this.#Ei?.N$4Ml()
this.#Ei=null
if(e){this.#Ei=new i(t.n,"N$Pjl",e)
this.#Ei.N$9Q=this.N$9Q
this.#Ei.N$eCl("_n9l")
this.N$GNl(this.#Ei)}}}set state(t){if(this.#Ai!=t){let e={[0]:null,[1]:"_r9l",[2]:"_i9l",[3]:"_s9l",[4]:"_o9l",[5]:"_u9l",[6]:"_a9l",[7]:"_f9l",[8]:"_l9l",[9]:"_c9l"}[t]
this.#Fi&&this.N$iDl(this.#Fi)
e&&this.N$eCl(e)
this.#Fi=e
this.#Ai=t}}set N$9Q(t){if(this.#qe!=t){this.#qe=t
this.#Ei&&(this.#Ei.N$9Q=t)}}set N$auC(t){if(this.#Ii!=t){this.#Ii=t
this.N$sDl("_h9l")}}}t.$.N$XdC=o})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$cFl
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$JdC",["N$BfC",this.#Gi,"N$FfC",this.#qi])}#Gi=[]
#qi
static get className(){return"_p9l"}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_d9l"})
t.appendChild(i)
return i}N$5Ml(){super.N$5Ml()
let e=new i(t.n,"N$nCl","_v9l")
e.textContent="Challenge Mode"
this.N$GNl(e)
this.#qi=e}N$qfC(e,i,s){this.N$8Ml()
let n=0
let r=[]
for(let s=0;s<e.length;s++){let n=e.charAt(s)
let o=i[s%i.length]
let h=new l(t.n,"N$RfC",n,o)
this.N$GNl(h)
r.push(h)}this.#Gi=r
for(let t of this.#Gi){setTimeout(function(){s(t)},n)
n+=40}}N$ktC(){this.N$8Ml()}reset(){this.N$8Ml()
this.N$GNl(this.#qi)
this.N$Lkl("_m9l",false)}N$LtC(){this.reset()
this.N$Lkl("_m9l",true)
this.N$qfC("New High Score!",["#ff0000","#ff8000","#ff00ff","#0000ff","#00cc00"],t=>{t.N$LtC()})}N$AtC(){this.reset()
this.N$qfC("Challenge Over!",["#c00000"],t=>{t.N$AtC()})}}t.$.N$kpC=s
class l extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$QdC",["N$WfC",this.#Qi,"color",this.#Oi,"N$UfC",this.#Hi,"N$RG",this.#zi])}#Hi
#Qi
#zi
get N$RG(){return this.#zi}#Oi
get color(){return this.#Oi}static get tagName(){return"span"}static get className(){return"_g9l"}N$RfC(t,e){super.init()
this.#zi=t
this.#Oi=e}N$0Ml(){let t=super.N$0Ml()
let i=e.create("span",{class:"_y9l"},this.#zi)
let s=e.create("span",{class:"_b9l"},this.#zi)
t.innerHTML=this.#zi
t.appendChild(i)
t.appendChild(s)
s.style.color=this.#Oi
i.style.opacity=String(0)
e.transform(s,0,0,1,1,0)
this.#Qi=i
this.#Hi=s
return t}N$LtC(){this.N$Nkl
let t=this.#Qi
let i=this.#Hi
e.animate(300,t=>{let s
let l
let n
if(t<.5){s=e.easeOut(t*2)
n=e.lerp(.001,1.1,s)
l=e.lerp(64,-8,s)}else{s=e.easeInOut(2*(t-.5))
n=e.lerp(1.1,1,s)
l=e.lerp(-8,0,s)}e.transform(i,0,l,n,n,t)},()=>{e.animate(500,s=>{e.transform(t,0,0,1,1,s)
e.transform(i,0,0,1,1,1-s)})})}N$AtC(){this.N$Nkl
let t=this.#Qi
let i=this.#Hi
e.animate(500,t=>{e.transform(i,0,0,1,1,t)},()=>{e.animate(500,s=>{t.style.opacity=String(s)
e.transform(i,0,0,1,1,1-s)})})}}t.$.N$KdC=l})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$sFl,s=(t.$.N$GFl,t.$.N$cFl),l=t.$.N$vn
class n extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$YdC",["N$f3",this.#ji,"N$VfC",this.#Ui])}#ji=0
set N$f3(e){if(this.#ji!==e){this.#ji=e
this[t.o](3)}t.gs("N$f3",e)}get N$f3(){return this.#ji}#Ui=0
set N$VfC(e){if(this.#Ui!==e){this.#Ui=e
this[t.o](3)}t.gs("N$VfC",e)}get N$VfC(){return this.#Ui}N$GMl(t){let s=t.N$yAl
let n=s.height/2
let r=i.N$JNl?15790320:16777215
let o=this.#ji
let h=this.#Ui
if(!h||!o){t.beginPath()
t.N$FAl(s,n)
t.N$JAl(e.color(r,.33))
return}let $=s.N$t()
$.width=Math.max(Math.ceil(s.width/h),s.height)
$.x=Math.floor((o-1)/h*s.width)
let N=s.N$t()
let a=N.N$t()
let u=N.N$t()
a.width=Math.ceil($.N$u)-a.x
u.x=Math.floor($.N$u)
u.width=N.N$i-u.x
t.beginPath()
t.N$qAl(a,5,n)
t.N$JAl(e.color(r,.66))
t.beginPath()
t.N$qAl(u,10,n)
t.N$JAl(e.color(r,.33))
t.beginPath()
t.N$FAl($,n)
t.N$0Al(e.color(0,1),new l(0,0),1)
t.N$JAl(e.color(r,1))}}t.$.N$GdC=n})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$cIl,i=(t.$.N$ydC,t.$.N$NpC,t.$.N$cFl),s=t.$.N$gn
class l extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ZdC",["N$ZfC",this.#Ki,"N$KfC",this.#Zi,"N$5fC",this.#Ji,"N$TtC",this.#Wi,"N$6fC",this.#Yi,"title",this.#_i,"N$GfC",this.#Xi])}#Zi=0
#Xi
#Ki
#Ji
#Yi
#Wi=null
get N$TtC(){return this.#Wi}#_i=null
get title(){return this.#_i}static get tagName(){return"a"}static get className(){return"_w9l"}N$0Ml(){let t=super.N$0Ml()
t.addEventListener("click",t=>t.preventDefault())
t.addEventListener("contextmenu",t=>t.stopPropagation())
return t}N$5Ml(){super.N$5Ml()
let e=new i(t.n,"N$nCl","_x9l")
let s=new i(t.n,"N$nCl","_k9l")
let l=new i(t.n,"N$nCl","_j9l")
let n=new i(t.n,"N$nCl","_q9l")
this.#Xi=e
this.#Ki=s
this.#Ji=l
this.#Yi=n
this.N$9Ml([e,s,l,n])}N$QMl(t){super.N$QMl(t)
let e=new s
let i=new s
let l=new s
let n=new s
let r=new s
t=t.inset(this.#Zi,t.height/8);[e,i]=t.N$N(2);[l,n,r]=i.N$x(3)
this.#Xi.frame=e
this.#Ki.frame=l
this.#Ji.frame=n
this.#Yi.frame=r}set title(t){if(this.#_i!=t){this.#_i=t
this.#Xi.textContent=t??""}}set N$TtC(t){if(this.#Wi!=t){this.#Wi=t
let e=t?.N$IoC??""
let i=t?.N$qoC??""
let s=t?.N$RoC??""
let l=32;(e.length>=8||s.length>=6)&&(l=0)
this.#Zi=l
this.#Ki.textContent=e
this.#Ji.textContent=i
this.#Yi.textContent=s
t?.N$02?this.setAttribute("href",t.N$02):this.removeAttribute("href")
this.N$ZMl()}}}t.$.N$LpC=l})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=(t.$.N$ydC,t.$.N$cFl)
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$0dC",["N$ZfC",this.#Ki,"N$5fC",this.#Ji,"N$TtC",this.#Wi,"N$6fC",this.#Yi])}#Ki
#Ji
#Yi
#Wi=null
get N$TtC(){return this.#Wi}static get className(){return"_z9l"}N$5Ml(){super.N$5Ml()
let e=new i(t.n,"N$nCl","_e0m")
let s=new i(t.n,"N$nCl","_t0m")
let l=new i(t.n,"N$nCl","_n0m")
let n=new i(t.n,"N$nCl","_r0m")
this.#Ki=s
this.#Ji=l
this.#Yi=n
e.N$9Ml([s,l,n])
this.N$GNl(e)}N$ktC(){for(let t of[this.#Ki,this.#Ji,this.#Yi])e.transform(t.N$Nkl,0,0,1,1,0)}N$LtC(){function t(t){let i=t.N$Nkl
e.animate(1e3,t=>{let s
let l
let n
if(t<.5){s=e.easeOut(t*2)
n=e.lerp(.001,1.1,s)
l=e.lerp(32,0,s)}else{s=e.easeInOut(2*(t-.5))
n=e.lerp(1.1,1,s)
l=e.lerp(0,0,s)}e.transform(i,0,0,n,n,t)})}setTimeout(()=>{t(this.#Ki)},250)
setTimeout(()=>{t(this.#Ji)},500)
setTimeout(()=>{t(this.#Yi)},750)}set N$TtC(t){if(this.#Wi!=t){this.#Wi=t
this.#Ki.textContent=t?.N$IoC??""
this.#Ji.textContent=t?.N$qoC??""
this.#Yi.textContent=t?.N$RoC??""}}}t.$.N$ApC=s})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$cIl,s=t.$.N$eIl,l=t.$.N$cFl
class n extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$5dC",["N$2fC",this.#ts,"N$MPl",this.#gt,"N$coC",this.#es])}#gt
#ts=[]
#es=null
set N$coC(e){this.#es=e
t.gs("N$coC",e)}get N$coC(){return this.#es}static get className(){return"_i0m"}N$yDl(){super.N$yDl()
this.#gt=new l(t.n,"N$nCl","_s0m")
this.view.N$GNl(this.#gt)}N$loC(){this.#gt.N$8Ml()
let t=new Map
let e=[[1,2],[3,4],[5,6,7,8],[12,13],[9],[11],[0]]
for(let e of this.#ts)t.set(e.N$4fC,e)
for(let i of e)for(let e of i){let i=t.get(e)
if(!i)continue
this.#gt.N$GNl(i)}}N$elC(t){this.#es?.(t)}N$foC(e){this.#ts.push(new r(t.n,"N$tlC",e,this))}get N$aoC(){let t=this.#gt.N$Nkl.getBoundingClientRect()
return t.height}}t.$.N$mdC=n
class r extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$6dC",["N$olC",this.#is,"N$ilC",this.#ss,"parent",this.#ls,"N$4fC",this.#ns,"N$nlC",this.#rs])}#rs
#ss=null
#is=null
#ns
get N$4fC(){return this.#ns}#ls
get parent(){return this.#ls}static get className(){return"_o0m"}N$tlC(t,e){super.init()
this.#ls=e
this.#ns=t}N$flC(){let s=this.#ss
if(!s)return
this.action=null
this.#is?.N$4Ml()
let l=new i(t.n,"N$nCl","_u0m")
l.textContent="Reset"
l.action=()=>{this.#ls.N$elC(1)}
this.N$GNl(l)
this.#is=l
let n=this.#rs
let r=l.N$Nkl
let o=l.N$Nkl.getBoundingClientRect()
let h=o.width
e.animate(250,t=>{let i=e.lerp(h,0,e.easeOut(t))
e.transform(r,i,0)
n.style.opacity=String(1-e.easeIn(t))
s.style.opacity=String(e.easeOut(t))})}N$0Ml(){let t=this.#ns
let i=super.N$0Ml()
let s=e.create("div",{class:"_a0m"})
i.append(s)
let l=e.create("div")
s.append(l)
let n={[0]:null,[1]:"_f0m",[2]:"_f0m",[3]:"_l0m",[4]:"_l0m",[5]:"_c0m",[6]:"_h0m",[7]:"_h0m",[8]:"_p0m",[9]:"_d0m",[11]:"_v0m",[10]:"_m0m",[12]:"_g0m",[13]:"_y0m"}[t]??null
let r={[0]:"Cancel",[1]:"Reset Score",[2]:"Reset Scores",[3]:"Show Timer",[4]:"Hide Timer",[5]:"Reveal Answer",[6]:"Skip Question",[7]:"Next Question",[8]:"End Challenge",[9]:"Show Progress Report",[11]:"Customize",[10]:"SetupMIDI",[12]:"Show Web Settings",[13]:"Send Debug Report"}[t]??null
if(n){let t=e.create("div",{class:"_b0m"})
t.classList.add(n)
i.appendChild(t)}l.textContent=r
let o=null
t==1?o="Reset Score?":t==2&&(o="Reset Scores?")
if(o){this.#ss=e.create("div",{class:"_w0m"},o)
s.append(this.#ss)
this.action=()=>{this.N$flC()}}else this.action=()=>{this.#ls.N$elC(this.#ns)}
this.#rs=l
return i}}t.$.N$1dC=r})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$cIl,s=(t.$.N$2pC,t.$.N$cFl)
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$3dC",["N$dlC",this.#os,"N$llC",this.#hs,"N$hlC",this.#$s])}#hs
#$s
#os
get N$dlC(){return this.#os}static get className(){return"_x0m"}N$QsC(t){super.init()
this.#os=t}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_k0m"})
t.appendChild(i)
return i}N$5Ml(){super.N$5Ml()
let e=new i(t.n,"N$nCl","_j0m")
e.N$eCl("_q0m")
e.textContent="Reveal Answer"
let s=new i(t.n,"N$nCl","_j0m")
s.N$eCl("_z0m")
s.textContent="Skip Question"
s.action=()=>{this.#os.sendAction(3005)}
e.action=()=>{this.#os.sendAction(3006)}
this.N$GNl(e)
this.N$GNl(s)
this.#hs=e
this.#$s=s}}t.$.N$ddC=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$cFl,s=t.$.N$lFl
class l extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$7dC",["N$kPl",this.#t,"textContent",this.#Ns,"window",this.#as])}#as=null
#t=0
#Ns
get textContent(){return this.#Ns}N$voC(t){super.init()
this.#Ns=t}show(){this.#as&&this.N$moC()
this.#as=new s
this.#as.N$eCl("_e1m")
let l=new i(t.n,"N$nCl","_t1m")
let n=new i(t.n,"N$nCl","_n1m")
let r=new i(t.n,"N$nCl","_r1m")
this.#as.N$GNl(l)
l.N$GNl(n)
l.N$GNl(r)
r.textContent=this.#Ns
let o=this.#as.N$Nkl
e.stop(this.#t)
this.#t=e.animate(350,t=>{t=e.ease(t)
let i=e.lerp(16,0,t)
let s=e.lerp(.75,1,t)
e.transform(o,0,i,s,s,t)})}N$moC(){let t=this.#as
this.#as=null
e.stop(this.#t)
this.#t=0
t&&(this.#t=e.animate(250,i=>{i=e.ease(i)
let s=e.lerp(1,.85,i)
let l=e.lerp(1,0,i)
e.transform(t.N$Nkl,0,0,s,s,l)},()=>{t.N$4Ml()}))}}t.$.N$gdC=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$cIl,s=t.$.N$NFl,l=(t.$.N$vn,t.$.N$cFl)
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$2dC",["N$kPl",this.#t,"N$TlC",this.#us,"N$SlC",this.#cs,"delegate",this.#s,"N$jHl",this.#Cs,"N$ylC",this.#ds,"N$CHl",this.#b,"N$wlC",this.#ps,"N$rPl",this.#gs])}#ds
#ps
set N$wlC(e){this.#ps=e
t.gs("N$wlC",e)}get N$wlC(){return this.#ps}#s
set delegate(e){this.#s=e
t.gs("delegate",e)}get delegate(){return this.#s}#b=null
#cs=null
#us=false
#t=0
#Cs=false
get N$jHl(){return this.#Cs}#gs
get N$rPl(){return this.#gs}N$3sC(t,e,i){this.#s=t
this.#ds=new r
this.#ps=e
this.#gs=i
this.#ds.N$Lkl("_i1m",i==0)
this.#ds.N$Lkl("_s1m",i==1)}N$7sC(t,e){let i=new o
i.textContent=t
i.action=()=>{this.#s?.N$9sC?.(this,e)}
this.#ds.N$GNl(i)}N$2sC(){if(this.#gs==0){let t=new h
this.#ds.N$GNl(t)}}N$8Cl(i){if(this.#Cs)return
this.#Cs=true
this.#b=new s(t.n,"N$Tkl",this.#ds,()=>{this.N$zHl(true)
this.#s?.N$8sC?.(this)})
let n=this.#ds.style
let r=this.#ps.y
let o=this.#ps.x
n.position="absolute"
n.top=r+"px"
n.left=o+"px"
n.opacity="1"
if(this.#gs==0){let t=this.#ds.N$Nkl.getBoundingClientRect()
t.right>window.innerWidth&&(o-=t.right-window.innerWidth)
t.bottom>window.innerHeight&&(r-=t.bottom-window.innerHeight)
this.#cs?.N$4Ml()
this.#cs=null}else if(this.#gs==1){let e=this.#ds.N$Nkl.getBoundingClientRect()
let i=e.top
this.#cs?.N$4Ml()
this.#cs=new l(t.n,"N$nCl","_o1m")
if(r-(e.height+16)>0){r-=16
i=r
r-=e.height
this.#cs.N$eCl("_u1m")
this.#us=true}else r+=16
o-=Math.round(e.width/2)
o<0?o=0:o+e.width>window.innerWidth&&(o-=o+e.width-window.innerWidth)
let s=this.#ps.x-17
let n=o+10
let h=o+e.width-44
s<n?s=n:s>h&&(s=h)
this.#ds.N$zMl?.N$GNl(this.#cs)
let $=this.#cs.style
$.left=s+"px"
$.top=i+"px"}n.top=r+"px"
n.left=o+"px"
this.#b.N$Akl.opacity="0"
e.stop(this.#t)
this.#t=0}N$zHl(t){if(!this.#Cs)return
this.#Cs=false
let i=this.#b
let s=this.#ds.N$Nkl
let l=this.#cs?.N$Nkl??null
let n=this.#us
this.#b=null
e.stop(this.#t)
if(t){this.#t=e.animate(250,t=>{t=e.ease(t)
e.transform(s,0,0,1,1,e.lerp(1,0,t))
e.transform(l,0,0,1,n?-1:1,e.lerp(1,0,t))},()=>{i?.end()})}else i?.end()}}t.$.N$vdC=n
class r extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$8dC",["N$XHl",this.#fs])}#fs=null
static get className(){return"_a1m"}N$0Ml(){let t=super.N$0Ml()
t.setAttribute("role","menu")
t.addEventListener("click",t=>{t.stopPropagation()})
t.addEventListener("contextmenu",t=>{t.stopPropagation()
t.preventDefault()})
return t}N$ClC(){e.remove(this.#fs)
this.#fs=null}N$klC(t){if(!this.#fs){this.#fs=e.create("div",{class:"_f1m"})
this.N$Nkl.appendChild(this.#fs)}this.#fs.style.left=t.x+"px"
this.#fs.style.top=t.y+"px"
this.#fs.classList.toggle("_l1m",t.y>0)}}t.$.N$9dC=r
class o extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}static get className(){return"_c1m"}N$0Ml(){let t=super.N$0Ml()
t.setAttribute("role","menuitem")
return t}}t.$.N$4dC=o
class h extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}static get className(){return"_h1m"}N$0Ml(){let t=super.N$0Ml()
e.append(t,e.create("div",{class:"_p1m"}))
return t}}t.$.N$evC=h})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,s=t.$.N$GdC,l=t.$.N$cFl,n=t.$.N$gn
class r extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$tvC",["N$LlC",this.#ws,"N$OlC",this.#ms,"N$DlC",this.#bs,"N$ZfC",this.#Ki,"N$5fC",this.#Ji,"N$DsC",this.#Ne,"N$6fC",this.#Yi,"N$HoC",this.#ys])}#Ji
#Ki
#Yi
#ws=null
#ms=0
set N$OlC(e){if(this.#ms!==e){this.#ms=e
this[t.o](2)}t.gs("N$OlC",e)}get N$OlC(){return this.#ms}#bs=0
set N$DlC(e){if(this.#bs!==e){this.#bs=e
this[t.o](2)}t.gs("N$DlC",e)}get N$DlC(){return this.#bs}#ys=null
get N$HoC(){return this.#ys}#Ne=false
get N$DsC(){return this.#Ne}static get className(){return"_d1m"}N$5Ml(){super.N$5Ml()
this.#Ji=new o
this.#Ki=new o
this.#Yi=new o
this.#Ji.N$eCl("_v1m")
this.#Ki.N$eCl("_m1m")
this.#Yi.N$eCl("_g1m")
this.N$GNl(this.#Ki)
this.N$GNl(this.#Ji)}N$QMl(t){super.N$QMl(t)
let i=t.N$t()
let s=new n
let l=t.N$t()
if(this.#ms){i=new n(0,0,Math.floor(t.width/2-this.#bs),t.height)
s=i
s.right=t.right
if(this.#Ne){l=s
e.rect.centerHorizontal(s,t)}}else if(this.#Ne)[i,s,l]=t.N$T(3,0)
else{let e=Math.floor(t.width/6);[i,s]=t.inset(e,0).N$T(2,8)}let r=16
this.#Ki.N$RMl
this.#Ji.N$RMl
this.#Yi.N$RMl
let o=0
let h=0
let $=0
const N=()=>{this.style.fontSize=r+"px"
o=this.#Ki.N$BlC
h=this.#Ji.N$BlC
$=this.#Yi.N$BlC
let t=o<=s.width&&h<=i.width&&$<=l.width
return t}
if(!N()&&this.#Ne&&!this.#ms){s.width=e.scaleCeil(o,.5)+8
e.rect.centerHorizontal(s,t)
i.width=s.x
l.x=s.N$i
l.width=t.N$i-l.x}while(r>=10&&!N())r--
this.#Ki.frame=i
this.#Ji.frame=s
this.#Yi.frame=this.#Ne?l:new n
if(this.#ws){let e=t.N$t()
e.height=3
e.bottom=t.bottom-3
this.#ws.frame=e}}N$DoC(t,e,i,l){let n=t+"/"+e
let r=(e>0?Math.round(t/e*100):0)+"%"
let o=t+" of "+e+" correct"
this.#Ji.text=r
this.#Ki.text=n
this.#Ki.N$e1=o
if(l&&!this.#ws){this.#ws=new s
this.N$GNl(this.#ws)}else if(!l&&this.#ws){this.#ws.N$4Ml()
this.#ws=null}if(this.#ws){this.#ws.N$f3=i
this.#ws.N$VfC=l}}set N$HoC(t){if(this.#ys!=t){this.#ys=t
this.#Yi.text=t??""
this.N$ZMl()}}set N$DsC(t){if(this.#Ne!=t){this.#Ne=t
this.#Ne?this.N$GNl(this.#Yi):this.#Yi.N$4Ml()
this.N$ZMl()}}}t.$.N$pdC=r
class o extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$rvC",["text",this.#Vs])}#Vs=null
get text(){return this.#Vs}static get className(){return"_y1m"}N$0Ml(){let t=super.N$0Ml()
let e=i.create("span")
t.appendChild(e)
return e}set text(t){if(this.#Vs!=t){this.#Vs=t
this.N$RMl.textContent=t??""}}get N$BlC(){let t=this.N$RMl
return t?t.getBoundingClientRect().width:0}}t.$.N$nvC=o})();(function(){"use strict"
const e=t.$.N$tFl,i=(t.$.N$Tn,t.$.N$Oit,t.$.N$cFl)
const s=4
const l=9
class n extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$svC",["N$gZ",this.#vs,"range",this.#ai])}#vs
#ai
static get className(){return"_b1m"}N$jlC(t,e){super.init()
this.#vs=t
this.#ai=e}N$0Ml(){let t=super.N$0Ml()
let i=this.#vs==-2
let n=this.#ai.minimum
let r=this.#ai.maximum
let o=Math.min(Math.min(n,r),i?-12:-6)
let h=Math.max(Math.max(n,r),i?12:6)
t.style.height=$(o)+"px"
function $(t){return Math.round(s/2*(h-t))}function N(i,s,l,n,r){let o=$(s)
let h=e.create("div",{class:i})
h.style.top=o+r+"px"
h.style.left=l+"px"
h.style.width=n+"px"
t.appendChild(h)
return h}function a(t,e,i){return N("_w1m",t,e,i,0)}(function(){let t=l*5
if(i){a(10,0,t)
a(8,0,t)
a(6,0,t)
a(4,0,t)
a(2,0,t)
a(-2,0,t)
a(-4,0,t)
a(-6,0,t)
a(-8,0,t)
a(-10,0,t)}else{a(4,0,t)
a(2,0,t)
a(0,0,t)
a(-2,0,t)
a(-4,0,t)}})();(function(){let t=[18,16,14,12,10,8,6,-6,-8,-10,-12]
let e=l-1
let s=l*3-1
let o=l+2
for(let i=0;i<11;i++){let l=t[i];(n>=l&&l>0||n<=l&&l<0)&&a(l,e,o);(r>=l&&l>0||r<=l&&l<0)&&a(l,s,o)}if(i){n===0&&a(0,e,o)
r===0&&a(0,s,o)}})();(function(){function t(t,e){let i=N("_x1m",t,e,1,-2)
i.style.height="1px"}t(n,l+2)
t(r,l*3+2)})()
return t}}t.$.N$ivC=n})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$pFl,s=t.$.N$cIl,l=t.$.N$FIl,n=t.$.N$SFl,r=t.$.N$jst,o=t.$.N$KIl,h=t.$.N$cFl
class $ extends h{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ovC",["N$FlC",this.#xs,"N$WlC",this.#Ss,"N$UlC",this.#Ms,"N$GlC",this.#ks,"N$ZlC",this.#Ls,"N$5lC",this.#Is,"N$nnC",this.#Ts,"N$KlC",this.#Ds,"N$qlC",this.#Rs,"N$VlC",this.#_s,"N$Z2",this.#le,"N$02",this.#ne])}#xs
#Rs
#Ms
#Ss
#_s
#Ds
#ks
#Ls
#le=null
#ne=null
#Is=false
#Ts=null
set N$nnC(e){this.#Ts=e
t.gs("N$nnC",e)}get N$nnC(){return this.#Ts}static get className(){return"_k1m"}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_j1m"},"Verification Code")
let s=e.create("div",{class:"_q1m"})
t.appendChild(i)
t.appendChild(s)
return s}N$5Ml(){super.N$5Ml()
let e=new h(t.n,"N$nCl","_z1m")
let i=new h(t.n,"N$nCl","_e2m")
let n=new h(t.n,"N$nCl","_t2m")
let r=new l(t.n,"N$nCl","_n2m")
let $=new h(t.n,"N$nCl","_r2m")
let N=new h(t.n,"N$nCl","_i2m")
let a=new h(t.n,"N$nCl","_s2m")
r.target="_blank"
N.textContent="Sign the report to generate a verification code.  Once signed, the text cannot be changed until the score is reset."
a.textContent="Sign the report to generate a verification code."
n.N$GNl(r)
n.N$GNl($)
i.N$GNl(N)
i.N$GNl(a)
let u=new h(t.n,"N$nCl","_o2m")
let c=new o
c.N$eCl("_u2m")
c.action=()=>{this.N$3lC()}
let C=new s(t.n,"N$nCl","_a2m")
C.textContent="Sign Report"
C.action=()=>{this.N$3lC()}
u.N$GNl(c)
u.N$GNl(C)
i.N$GNl(u)
e.N$GNl(n)
let d=new h(t.n,"N$nCl","_f2m")
let p=new s(t.n,"N$nCl","_a2m")
p.textContent="Copy Link"
p.action=()=>{this.N$7lC(this.#ne)}
let g=new s(t.n,"N$nCl","_a2m")
g.textContent="Copy Code"
g.action=()=>{this.N$7lC(this.#le)}
d.N$GNl(p)
d.N$GNl(g)
e.N$GNl(d)
this.N$GNl(e)
this.N$GNl(i)
this.#xs=e
this.#Rs=i
this.#Ms=n
this.#_s=c
this.#Ds=C
this.#Ls=p
this.#ks=g
this.#Ss=r}N$fnC(){this.N$2lC()}N$sqv(t){let e=n.N$rkl(t.keyCode)
document.activeElement
if(this.#_s.isActive&&t.type=="keydown"){e=="Escape"&&this.#_s.blur()
return true}return false}N$rnC(t){if(!this.#Is&&this.#le)try{t.clipboardData?.setData("text/plain",this.#le)
return true}catch(t){}return false}N$7lC(t){t||(t="")
if(window.isSecureContext&&navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t)
else{let e=document.createElement("textarea")
e.value=t
e.contentEditable="true"
e.readOnly=true
document.body.appendChild(e)
if(i.N$ENl||i.N$SNl){let t=document.createRange()
t.selectNodeContents(e)
let i=window.getSelection()
if(i){i.removeAllRanges()
i.addRange(t)}}else e.select()
e.setSelectionRange(0,e.value.length)
this.#Is=true
document.execCommand("copy")
e.blur()
document.body.removeChild(e)
this.#Is=false}}N$2lC(){let t=this.#Ms.N$Nkl.getBoundingClientRect()
if(!t.width||!t.height)return
let e=16
let i=this.#Ss.N$Nkl
let s=this.#Ss.style
let l=null
while(!l||l.height>t.height-16){s.fontSize=e+"px"
l=i.getBoundingClientRect()
e--
if(e<9)break}let n=Math.round((t.width-l.width)/2)
s.left=n+"px"}N$3lC(){let t=this.#_s.text
t=t.trim().replace(/\s+/g," ")
if(t)this.#Ts?.(t)
else{this.#_s.text=""
this.#_s.blur()}}N$onC(t,i){let s=this.#Ss
if(t){s.textContent=t
s.URL=i}else{s.textContent="None"
s.URL="#"}this.#le=t
this.#ne=i
if(t){let i=r.N$f9(t)
e.store.set("vc",i)}this.N$Lkl("_l2m",!!t)
this.N$2lC()}}t.$.N$FpC=$})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$cIl,s=t.$.N$MIl,l=(t.$.N$PIl,t.$.N$Tn),n=t.$.N$ivC,r=t.$.N$cFl
class o extends r{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$uvC",["N$rcC",this.#Ps,"N$tcC",this.#Bs,"N$4lC",this.#Es,"N$9lC",this.#As,"table",this.#Fs])}#As=[]
#Es=[]
#Bs=[]
#Ps=0
#Fs
static get className(){return"_c2m"}N$5Ml(){super.N$5Ml()
this.#Fs=new s
this.#Fs.N$eCl("_h2m")
this.N$GNl(this.#Fs)}N$ocC(){for(let t=0,e=this.#As.length;t<e;t++)for(let e=0,i=this.#As[t].length;e<i;e++)this.#As[t][e].N$Q2=this.#Ps!=t
let t=this.#Ps===0
let e=this.#Ps===this.#As.length-1
for(let e of this.#Es)e.N$9Q=!t
for(let t of this.#Bs)t.N$9Q=!e}N$ucC(){this.#Ps--
this.#Ps<0&&(this.#Ps=0)
this.N$ocC()}N$acC(){this.#Ps++
this.#Ps>=this.#As.length&&(this.#Ps=this.#As.length-1)
this.N$ocC()}N$unC(s){if(!s||s.length==0)return
const o=t=>{let e=this.#Fs.N$5Hl()
e.N$eCl(t)
return e}
const h=t=>{let e=o("_p2m")
let i=this.#Fs.N$3Hl()
i.N$eCl("_d2m")
i.textContent=t
return{N$fcC:e,column:i}}
const $=()=>{o("_v2m")
let t=this.#Fs.N$7Hl()
t.N$eCl("_d2m")
t.N$oDl="&nbsp;"}
const N=(s,$)=>{let N=[]
let a=h(s["title"])
N.push(a.N$fcC)
if($){let e=new i(t.n,"N$nCl","_m2m")
let s=new i(t.n,"N$nCl","_m2m")
e.N$GNl(new r(t.n,"N$nCl","_g2m"))
s.N$GNl(new r(t.n,"N$nCl","_y2m"))
e.action=()=>{this.N$ucC()}
s.action=()=>{this.N$acC()}
e.N$ujl()
s.N$ujl()
this.#Es.push(e)
this.#Bs.push(s)
a.column.N$GNl(s)
a.column.N$GNl(e)}e.each(s["rows"],i=>{let s=i["name"]
let r=i["value"]
N.push(o("_b2m"))
let h=this.#Fs.N$7Hl()
let $=this.#Fs.N$7Hl()
h.width=-1
$.width=-1
h.N$oDl=s
if(e.isArray(r)){let e=i["clef"]
let s=i["string"]
let o=new l(t.n,"N$it",r)
let h=new n(t.n,"N$jlC",e,o)
h.N$e1=s
$.N$GNl(h)}else $.N$oDl=r})
return N}
this.#Fs.N$0Hl()
let a=s.length==2
this.#As=[]
this.#Es=[]
this.#Bs=[]
N(s[0],false)
$()
for(let t=1;t<s.length;t++)this.#As.push(N(s[t],!a))
this.N$ocC()
this.#Fs.N$kNl()}}t.$.N$jpC=o})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$OFl,s=t.$.N$Tn,l=t.$.N$jit,n=t.$.N$GFl,r=t.$.N$gn
t.$.N$mn
const o="rgba(0,0,0,0.5)"
const h="#000"
function $(t,e){let i=document.createElement("canvas")
let s=n.N$SAl(i)
let l=Math.ceil(window.devicePixelRatio||1)
let r=t.width
let o=t.height
let h=r+"px"
let $=o+"px"
r*=l
o*=l
if(i.width!=r||i.height!=o){i.style.width=h
i.style.height=$
i.width=r
i.height=o}s.setTransform(1,0,0,1,0,0)
s.clearRect(0,0,r,o)
s.setTransform(l,0,0,l,0,0)
s.save()
e(s)
s.restore()
return i}function N(t,e,i,s,l){let n=s/2
let r=l?n:n-.5
t.beginPath()
t.ellipse(e+n,i+n,r,r,0,0,2*Math.PI)
t.closePath()
l?t.fill():t.stroke()}class a{constructor(...e){t.i(this,...e)}static#ue=null
static get N$4t(){this.#ue||(this.#ue=new this)
return this.#ue}N$lcC(t,e){let i=t.substring(9).split(",")
let s=[[6,16,26,36,46,56,66],[5,15,25,35,45,55,65],[4,14,24,34,44,54,64]]
return $(e,t=>{s.forEach((e,s)=>{e.forEach((e,l)=>{let n=i.indexOf(""+e)>=0
N(t,l*9,s*9,7,n)})})})}N$ccC(t,e){let i=t.substring(8).split(",")
return $(e,t=>{N(t,0,5,7,i.indexOf("0")>=0)
for(let e=1;e<=7;e++){let s=e*9
N(t,s,0,7,i.indexOf(""+e)>=0)
N(t,s,10,7,i.indexOf("-"+e)>=0)}})}N$hcC(e,i){let n=e.substring(6).split(",")
let r=parseInt(n[0],10)
let N=parseInt(n[1],10)
let a=parseInt(n[2],10)
let u=new s(t.n,"N$nt",N,a)
return $(i,e=>{let s=new l
s.N$JZ=7
s.N$XZ=Math.floor(i.height/2)
let n=new t.$.N$fvC(t.n,"N$pcC",r,u,s,i)
n.N$dcC(e,h,o)})}N$vcC(t){let e=t.substring(6).split(",")
let i=parseInt(e[0],10)
let s=parseInt(e[1],10)
let l=parseInt(e[2],10)
let n=Math.abs(s)
Math.abs(l)>n&&(n=Math.abs(l))
let r=7
let o=Math.round(n*2*(r/2))
i==-2?o<82&&(o=82):o<45&&(o=45)
return o}N$mcC(t,e){let i={"keysig:7":[0,0,66,37],"keysig:6":[0,0,56,37],"keysig:5":[0,0,46,37],"keysig:4":[0,0,36,37],"keysig:3":[0,0,26,37],"keysig:2":[0,0,16,37],"keysig:1":[0,0,6,25],"keysig:0":[220,64,5,21],"keysig:-1":[0,50,7,37],"keysig:-2":[0,44,17,37],"keysig:-3":[0,44,27,37],"keysig:-4":[0,44,37,37],"keysig:-5":[0,44,47,37],"keysig:-6":[0,44,57,37],"keysig:-7":[0,44,67,37],"notevalue:w":[255,10,13,9],"notevalue:0":[255,26,10,7],"notevalue:1":[270,10,10,23],"notevalue:2":[285,10,10,23],"interval-playmode:0":[0,100,80,33],"interval-playmode:1":[80,100,80,33],"interval-playmode:2":[160,100,80,33],"interval-playmode:3":[0,140,120,33],"interval-playmode:4":[120,140,120,33],"chord-playmode:0":[0,180,80,33],"chord-playmode:1":[80,180,80,33],"chord-playmode:2":[160,180,80,33],"chord-playmode:3":[0,220,120,33],"chord-playmode:4":[120,220,120,33],"scale-playmode:0":[0,256,87,41],"scale-playmode:1":[68,256,87,41],"scale-playmode:2":[136,256,120,41],"clef:-2":[72,1,36,97],"clef:34":[108,1,36,49],"clef:28":[144,1,36,49],"clef:26":[180,1,36,49],"clef:32":[216,1,36,49],"clef:22":[108,49,36,49],"clef:30":[144,49,36,49],"clef:24":[180,49,36,49]}
let s=i[t]
return s?new r(s[0],s[1],s[2],s[3]):new r}N$gcC(t){if(t.length==1&&t[0]=="notevalue:0")return["notevalue:w"]
let e=[]
for(let i of t)i.startsWith("keysig:")&&e.push(parseInt(i.slice(7),10))
if(e.length)return["keyfork:"+e.join(",")]
return t}N$ycC(t,s){let l=s==1
let n=e.create("div",{class:"_w2m"})
let o=0
let h=0
t||(t=[])
l&&(t=this.N$gcC(t))
for(let $ of t){let t=null
let N
if($.startsWith("range:")){let e=this.N$vcC($)
N=new r(0,0,88,e+16)
t=this.N$hcC($,N.N$p())}else if($.startsWith("notegrid:")){N=new r(0,0,61,25)
t=this.N$lcC($,N.N$p())}else if($.startsWith("keyfork:")){N=new r(0,0,70,17)
t=this.N$ccC($,N.N$p())}else if($.startsWith("musictype:")){t=i($.slice(10))
t.classList.add("_x2m")
document.body.appendChild(t)
N=new r(0,0,t.offsetWidth+2,t.offsetHeight)}else{N=this.N$mcC($,s)
if(N){t=e.create("div",{class:"_k2m"})
t.style.backgroundPosition="-"+N.x+"px -"+N.y+"px"}}if(t){if(N&&N.width&&N.height){t.style.width=N.width+"px"
t.style.height=N.height+"px"
N.height>o&&(o=N.height)
h+=N.width}l&&t.classList.add("_j2m")
n.appendChild(t)}}h+=8*(t.length-1)
n.style.height=o+"px"
n.style.width=h+"px"
return n}}t.$.N$avC=a})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$0Il,s=t.$.N$cIl,l=t.$.N$UIl,n=t.$.N$OFl,r=(t.$.N$Tn,t.$.N$VIl),o=t.$.N$cFl,h=t.$.N$mn
class $ extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$lvC",["N$EcC",this.#Gs,"N$wiC",this.#wt,"N$bcC",this.#qs,"rows",this.#Qs,"N$NcC",this.#Os,"N$kcC",this.#Hs,"N$xcC",this.#zs])}#qs
#wt=null
#Qs
get rows(){return this.#Qs}#Gs
get N$EcC(){return this.#Gs}#zs
get N$xcC(){return this.#zs}#Os
get N$NcC(){return this.#Os}#Hs
get N$kcC(){return this.#Hs}static get className(){return"_q2m"}N$1nC(t,e,i,s,l){super.init()
this.#Qs=t
this.#Gs=e
this.#zs=i
this.#Os=s
this.#Hs=l}N$5Ml(){super.N$5Ml()
let e=1
this.#qs=this.#Qs.map(i=>{let s=this.#Hs?String(e++):null
let l=new N(t.n,"N$AcC",i,this.#Gs,this.#zs,s)
l.action=()=>{let t=this.#Qs.indexOf(i)
t>=0&&this.sendAction()}
this.N$GNl(l)
return l})
if(this.#Os){let t=new s
t.N$eCl("_z2m")
t.textContent="Reset"
t.action=()=>{for(let t=0,e=this.#Qs.length;t<e;t++)this.#qs[t].value=this.#Qs[t].defaultValue
this.sendAction()}
this.N$GNl(t)
this.#wt=t}}}t.$.N$JpC=$
class N extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$hvC",["N$BcC",this.#js,"N$FcC",this.#Us,"N$EcC",this.#Gs,"N$qcC",this.#Ks,"N$fcC",this.#Zs,"N$PcC",this.#Js,"N$McC",this.#Ws,"N$TaC",this.#li,"N$xcC",this.#zs])}#Zs
#Ws
#Js
#li
#js
#Us
#Ks
#Gs
get N$EcC(){return this.#Gs}#zs
get N$xcC(){return this.#zs}static get className(){return"_e3m"}N$AcC(t,e,i,s){super.init()
this.#Zs=t
this.#Gs=e
this.#zs=i
this.#Ws=s}N$5Ml(){super.N$5Ml()
let e=new o(t.n,"N$nCl","_t3m")
this.N$GNl(e)
let s=new h(196,40)
if(this.#Ws){e.textContent=this.#Ws
s.width-=24}let l=this.#Zs.value
let n=this.#Zs.range
let $=new r
$.N$eCl("_n3m")
$.N$HBl=n.size
$.value=l-n.minimum
$.N$zBl=new h(80,28)
$.N$fDl(s,true)
$.N$IBl="#a0a0a0"
$.N$RBl="#a0a0a0"
$.action=()=>{this.N$UcC($.value+this.#Zs.range.minimum,true)}
this.N$GNl($)
let N=new i
$.N$mBl?.N$GNl(N)
let a=new t.$.N$pvC(t.n,"N$zcC",3)
let u=new t.$.N$pvC(t.n,"N$zcC",1)
a.N$eCl("_r3m")
u.N$eCl("_i3m")
a.action=()=>{this.N$UcC(this.#Zs.value-1,true)}
u.action=()=>{this.N$UcC(this.#Zs.value+1,true)}
this.N$GNl(a)
this.N$GNl(u)
this.#Js=e
this.#li=$
this.#js=N
this.#Us=a
this.#Ks=u
this.N$WcC()}N$WcC(){let t=this.#Zs.value
let i=this.#Gs[t]
let s=this.#zs[t]
let l=this.#js.N$RMl
e.empty(l)
e.append(l,n(i))
this.#li.value=this.#Zs.value-this.#Zs.range.minimum
this.#li.N$jBl=s
this.#li.N$ZMl()}N$UcC(t,e){if(this.#Zs.value!=t&&this.#Zs.range.includes(t)){this.#Zs.value=t
this.N$WcC()
e&&this.sendAction()}}set value(t){this.N$UcC(t,false)}get value(){return this.#Zs.value}}t.$.N$cvC=N
class a{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$dvC",["defaultValue",this.#Ys,"range",this.#ai,"value",this.#Xs])}#Xs
set value(e){this.#Xs=e
t.gs("value",e)}get value(){return this.#Xs}#Ys
get defaultValue(){return this.#Ys}#ai
get range(){return this.#ai}N$5nC(t,e,i){this.#Xs=t
this.#Ys=e
this.#ai=i}}t.$.N$VpC=a})();(function(){"use strict"
t.$.N$dn,t.$.N$Tn,t.$.N$Oit
const e=t.$.N$jit,i=t.$.N$vUv,s=t.$.N$gn
t.$.N$mn
class l{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$vvC",["N$I0",this.#tl,"N$gZ",this.#vs,"N$XcC",this.#el,"N$QcC",this.#il,"N$YcC",this.#sl,"range",this.#ai,"N$0cC",this.#ll,"N$1cC",this.#nl,"N$JcC",this.#rl,"size",this.#ol])}#el
#rl
#vs
get N$gZ(){return this.#vs}#ai
get range(){return this.#ai}#tl
get N$I0(){return this.#tl}#ol
get size(){return this.#ol}#il
get N$QcC(){return this.#il}#sl
get N$YcC(){return this.#sl}#ll
get N$0cC(){return this.#ll}#nl
get N$1cC(){return this.#nl}N$pcC(t,i,l,n){let r=0
let o=null
let h=null
if(t==-2){o=l.N$8Z(12,0,4)
h=l.N$8Z(13,0,-4)
r=Math.max(o.width,h.width)}else if(t!=0){let i=e.N$YZ(t)
let s=e.N$5Z(t)
o=l.N$8Z(i,0,s)
r=Math.max(o.width)}let $=(n.width-r)/5
let N=Math.floor(r+$*1.5)
let a=Math.ceil(r+$*3.5)
let u=l.N$8Z(30,0,i.N$8)
u.x=Math.round(N-u.width/2)
this.#il=u
let c=l.N$8Z(30,0,i.N$et)
c.x=Math.round(a-c.width/2)
this.#ll=c
let C=u.width*1.6
this.#sl=new s(Math.round(N-C/2),0,C,n.height)
this.#nl=new s(Math.round(a-C/2),0,C,n.height)
this.#el=o
this.#rl=h
this.#vs=t
this.#ai=i
this.#tl=l
this.#ol=n}N$dcC(t,l,n){let r=this.#tl
let o=Math.ceil(window.devicePixelRatio||1)
const h=(e,s)=>{i.N$XRv(t,o,e,s)}
const $=e=>{t.fillStyle=n
if(this.#vs==-2){h(e,r.N$9Z(this.#ol.width,6))
h(e,r.N$9Z(this.#ol.width,-6))}else h(e,r.N$2Z(this.#ol.width))}
const N=(e,i)=>{if(!i)return
t.fillStyle=l
h(e,i)}
const a=(e,i)=>{let l=i<0?-1:1
let o=r.N$7Z(30)
Math.round(o*1.6)
i*=l
i%2&&i--
let $=this.#vs==-2
let N=$?10:4
$&&!i&&(N=-2)
while(i>N){let o=r.N$1Z(i*l)
let $=new s(e.x,o,e.width,1)
t.fillStyle=n
t.strokeStyle=n
h(4,$)
i-=2}}
const u=(e,i,s)=>{this.#vs==-2?(s<-11||s>11||s===0)&&a(i,s):(s<-5||s>5)&&a(i,s)
t.fillStyle=l
h(30,e)}
$(3)
if(this.#vs==-2){N(12,this.#el)
N(13,this.#rl)}else this.#vs!=0&&N(e.N$YZ(this.#vs),this.#el)
u(this.#il,this.#sl,this.#ai.N$8)
u(this.#ll,this.#nl,this.#ai.N$et)
$(100)}}t.$.N$fvC=l})();(function(){"use strict"
t.$.N$dn,t.$.N$Tn,t.$.N$Oit
const e=t.$.N$fvC,i=t.$.N$jit,s=t.$.N$WIl,l=(t.$.N$vn,t.$.N$gn,t.$.N$mn),n=t.$.N$cFl
t.$.N$GFl
class r extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$mvC",["N$I0",this.#tl,"N$gZ",this.#vs,"N$gkl",this.#f,"N$2cC",this.#hl,"N$0nC",this.#$l,"range",this.#ai,"N$3cC",this.#Nl,"N$8cC",this.#al,"N$JZ",this.#ul,"N$ehC",this.#cl])}#tl
#f
#Nl
#hl
#al
#ai
get range(){return this.#ai}#cl
get N$ehC(){return this.#cl}#vs
get N$gZ(){return this.#vs}#ul
set N$JZ(e){this.#ul=e
t.gs("N$JZ",e)}get N$JZ(){return this.#ul}#$l=null
set N$0nC(e){this.#$l=e
t.gs("N$0nC",e)}get N$0nC(){return this.#$l}static get className(){return"_s3m"}N$ZnC(t,e,s){super.init()
this.#ul=17
this.#vs=t
this.#ai=e
this.#cl=s
let l=new i
l.N$JZ=this.#ul
l.N$zZ=0
l.N$XZ=160
this.#tl=l}N$5Ml(){super.N$5Ml()
function e(e,i,s){let l=new n(t.n,"N$nCl",e)
i.N$eCl("_o3m")
l.N$GNl(i)
s.N$eCl("_u3m")
l.N$GNl(s)
return l}let i=new h(t.n,"N$rhC",this.#tl)
i.action=()=>{this.N$ihC(i)}
let s=new h(t.n,"N$rhC",this.#tl)
s.action=()=>{this.N$ihC(s)}
let r=new t.$.N$pvC(t.n,"N$zcC",0)
let $=new t.$.N$pvC(t.n,"N$zcC",2)
let N=new t.$.N$pvC(t.n,"N$zcC",0)
let a=new t.$.N$pvC(t.n,"N$zcC",2)
r.action=()=>{i.position+=1}
$.action=()=>{i.position-=1}
N.action=()=>{s.position+=1}
a.action=()=>{s.position-=1}
let u=new o
u.size=new l(198,320)
this.N$GNl(e("_a3m",r,$))
this.N$GNl(u)
this.N$GNl(e("_f3m",N,a))
u.N$GNl(i)
u.N$GNl(s)
this.#hl=i
this.#al=s
this.#f=u
this.N$QrC()}N$QrC(){let i=this.#hl
let s=this.#al
this.#vs
let n=this.#cl.maximum
let r=this.#cl.minimum
i.N$shC=n
i.position=this.#ai.N$8
i.N$ohC=r
s.N$shC=n
s.position=this.#ai.N$et
s.N$ohC=r
let o=new e(t.n,"N$pcC",this.#vs,this.#ai,this.#tl,new l(198,320))
this.#Nl=o
this.#f.N$3cC=o
i.N$uhC(o.N$YcC,o.N$QcC)
s.N$uhC(o.N$1cC,o.N$0cC)}N$ihC(t){let e=t.position
let i=false
if(t==this.#hl){let t=this.#ai.N$8
if(e!=t){this.#ai.N$8=e
i=true}}else if(t==this.#al){let t=this.#ai.N$et
if(e!=t){this.#ai.N$et=e
i=true}}if(i){this.N$QrC()
this.#$l?.()}}}t.$.N$XpC=r
class o extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$yvC",["N$3cC",this.#Nl])}#Nl
set N$3cC(e){if(this.#Nl!==e){this.#Nl=e
this[t.o](3)}t.gs("N$3cC",e)}get N$3cC(){return this.#Nl}N$GMl(t){t.N$7Al(t=>{this.#Nl.N$dcC(t,"#000","#000")})}}t.$.N$gvC=o
class h extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$wvC",["N$I0",this.#tl,"N$ohC",this.#Cl,"N$ahC",this.#dl,"N$mBl",this.#pl,"position",this.#gl,"N$shC",this.#fl])}#tl
get N$I0(){return this.#tl}#pl
#dl=0
#fl=0
set N$shC(e){this.#fl=e
t.gs("N$shC",e)}get N$shC(){return this.#fl}#Cl=0
set N$ohC(e){this.#Cl=e
t.gs("N$ohC",e)}get N$ohC(){return this.#Cl}#gl=0
get position(){return this.#gl}static get className(){return"_l3m"}N$rhC(t){super.init()
this.#tl=t}N$5Ml(){super.N$5Ml()
this.#pl=new n(t.n,"N$nCl","_c3m")
this.N$GNl(this.#pl)}N$uhC(t,e){let i=this.style
i.left=t.x+"px"
i.width=t.width+"px"
let s=this.#pl.style
s.top=e.y+"px"
s.height=e.height+"px"}set position(t){t>this.#fl&&(t=this.#fl)
t<this.#Cl&&(t=this.#Cl)
if(this.#gl!=t){this.#gl=t
this.sendAction()}}get N$mBl(){return this.#pl}N$gBl(t){this.position=this.#tl.N$6Z(t.y)}N$yBl(){let t=this.N$Nkl.getBoundingClientRect()
let e=this.#pl.N$Nkl.getBoundingClientRect()
this.#dl=e.top-t.top+e.height/2}N$bBl(t,e){this.position=this.#tl.N$6Z(this.#dl+e)}}t.$.N$bvC=h})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$ZIl,s=t.$.N$cIl
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$EvC",["direction",this.#wl,"N$fjl",this.#Ei])}#Ei
#wl
get direction(){return this.#wl}static get className(){return"_h3m"}N$zcC(t){super.init()
this.#wl=t
this.N$7Bl=2
this.N$9Bl=500
this.N$4Bl=100}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_p3m"})
t.appendChild(i)
return i}N$5Ml(){super.N$5Ml()
let e=["_d3m","_v3m","_m3m","_g3m"][this.#wl]
let s=[32,35,33,34][this.#wl]
let l=new i(t.n,"N$Pjl",s)
this.N$eCl(e)
this.N$GNl(l)
this.#Ei=l}}t.$.N$pvC=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$cIl
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$xvC",["N$e1",this.#ml,"N$jBl",this.#bl,"N$orC",this.#yl,"N$urC",this.#Vl,"N$vjl",this.#vl,"N$78",this.#xl,"N$PnC",this.#Sl,"N$cnC",this.#B])}#yl=null
set N$orC(e){this.#yl=e
t.gs("N$orC",e)}get N$orC(){return this.#yl}#Vl=0
set N$urC(e){this.#Vl=e
t.gs("N$urC",e)}get N$urC(){return this.#Vl}#Sl=0
get N$PnC(){return this.#Sl}#B=null
set N$cnC(e){this.#B=e
t.gs("N$cnC",e)}get N$cnC(){return this.#B}#ml=null
set N$e1(e){this.#ml=e
t.gs("N$e1",e)}get N$e1(){return this.#ml}#bl=null
set N$jBl(e){this.#bl=e
t.gs("N$jBl",e)}get N$jBl(){return this.#bl}#xl=false
set N$78(e){if(this.#xl!==e){this.#xl=e
this[t.o](1)}t.gs("N$78",e)}get N$78(){return this.#xl}#vl
set N$vjl(e){this.#vl=e
t.gs("N$vjl",e)}get N$vjl(){return this.#vl}static get className(){return"_y3m"}N$2Ol(){super.N$2Ol()
this.N$Lkl("selected",this.N$78)}get N$mhC(){return false}N$ghC(){this.#B?.N$yhC(this)}N$0Ml(){let t=super.N$0Ml()
let i=e.create("div",{class:"_b3m"})
this.#vl=i
t.appendChild(i)
return i}N$bhC(t){this.#B=t
this.N$mhC?this.action=()=>{this.N$ghC()}:this.action=null}set N$PnC(t){if(this.#Sl!=t){this.#Sl=t
this.#vl.style.minHeight=t+"px"}}}t.$.N$SvC=s
class l extends s{}t.$.N$KpC=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$avC,s=t.$.N$SvC
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$TvC",["N$2nC",this.#Ml,"N$m8",this.#kl,"N$9nC",this.#Ll,"N$erC",this.#Il,"N$ThC",this.#Tl,"N$OhC",this.#Dl,"N$LhC",this.#Rl,"N$8nC",this.#_l,"N$4nC",this.#Pl,"N$ChC",this.#Bl,"N$7nC",this.#El,"N$ShC",this.#Al,"title",this.#_i,"N$nlC",this.#rs,"N$whC",this.#Fl])}#Fl=null
#rs=null
#Al=null
#Tl=null
#Bl=null
#Rl=null
#Dl=null
#Ll=false
set N$9nC(e){if(this.#Ll!==e){this.#Ll=e
this[t.o](1)}t.gs("N$9nC",e)}get N$9nC(){return this.#Ll}#_i=null
set title(e){if(this.#_i!==e){this.#_i=e
this[t.o](1)}t.gs("title",e)}get title(){return this.#_i}#El=null
set N$7nC(e){if(this.#El!==e){this.#El=e
this[t.o](1)}t.gs("N$7nC",e)}get N$7nC(){return this.#El}#kl=null
get N$m8(){return this.#kl}#Ml=false
set N$2nC(e){if(this.#Ml!==e){this.#Ml=e
this[t.o](1)}t.gs("N$2nC",e)}get N$2nC(){return this.#Ml}#Il=false
set N$erC(e){if(this.#Il!==e){this.#Il=e
this[t.o](1)}t.gs("N$erC",e)}get N$erC(){return this.#Il}#_l=null
set N$8nC(e){this.#_l=e
t.gs("N$8nC",e)}get N$8nC(){return this.#_l}#Pl=null
set N$4nC(e){this.#Pl=e
t.gs("N$4nC",e)}get N$4nC(){return this.#Pl}static get className(){return"_w3m"}get N$mhC(){return true}N$2Ol(){super.N$2Ol()
let t=this.N$vjl
function i(i,s,l){e.remove(s)
i&&!s?s=e.create("div",{class:l}):!i&&s&&(s=null)
s&&e.append(t,s)
return s}this.#Tl=i(this.#Ml,this.#Tl,"_x3m")
this.#Rl=i(this.#kl,this.#Rl,"_k3m")
this.#Fl=i(this.#_i||this.#El,this.#Fl,"_j3m")
this.#rs=i(this.#_i,this.#rs,"_q3m")
this.#Al=i(this.#El,this.#Al,"_z3m")
this.#Bl=i(!this.#Ml,this.#Bl,"_e4m")
if(this.#Fl){if(this.#rs){this.#Fl.appendChild(this.#rs)
this.#rs.innerHTML=this.#_i??""}if(this.#Al){this.#Fl.appendChild(this.#Al)
this.#Al.innerHTML=this.#El??""}}if(this.#Rl){e.empty(this.#Rl)
this.#Dl&&e.append(this.#Rl,this.#Dl)}this.N$Lkl("_t4m",this.#Il)
this.N$Lkl("_n4m",this.#Ll)
{let t=this.#Ml?"menuitemcheckbox":"menuitemradio"
this.setAttribute("role",t)
let e=this.N$e1
e&&e!=this.#_i?this.setAttribute("aria-label",e):this.removeAttribute("aria-label")
this.setAttribute("aria-checked",this.#Ll?"true":"false")}}set N$m8(t){if(this.#kl!=t){this.#kl=t
this.#Dl=t?i.N$4t.N$ycC([t],0):null
this.N$6Ml()}}}t.$.N$QpC=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$avC,s=t.$.N$SvC
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$NvC",["N$RhC",this.#Gl,"N$XhC",this.#ql,"N$zhC",this.#Ql,"N$trC",this.#Ol,"N$U2",this.#Hl,"N$IhC",this.#zl,"N$CnC",this.#jl,"title",this.#_i,"N$nlC",this.#rs,"N$nrC",this.#Ul])}#rs=null
#zl=null
#Gl=null
#Ql=null
#ql=null
#_i=null
set title(e){if(this.#_i!==e){this.#_i=e
this[t.o](1)}t.gs("title",e)}get title(){return this.#_i}#Ol=null
get N$trC(){return this.#Ol}#Hl=null
set N$U2(e){if(this.#Hl!==e){this.#Hl=e
this[t.o](1)}t.gs("N$U2",e)}get N$U2(){return this.#Hl}#Ul=false
set N$nrC(e){if(this.#Ul!==e){this.#Ul=e
this[t.o](1)}t.gs("N$nrC",e)}get N$nrC(){return this.#Ul}#jl=null
set N$CnC(e){this.#jl=e
t.gs("N$CnC",e)}get N$CnC(){return this.#jl}static get className(){return"_r4m"}get N$mhC(){return true}N$2Ol(){super.N$2Ol()
let t=this.N$vjl
function i(i,s,l){e.remove(s)
i&&!s?s=e.create("div",{class:l}):!i&&s&&(s=null)
s&&e.append(t,s)
return s}this.#rs=i(this.#_i,this.#rs,"_i4m")
this.#zl=i(this.#Hl,this.#zl,"_s4m")
this.#Ql=i(this.#Ol,this.#Ql,"_o4m")
this.#Gl=i(true,this.#Gl,"_u4m")
this.#rs&&(this.#rs.innerHTML=this.#_i??"")
this.#zl&&(this.#zl.innerHTML=this.#Hl??"")
if(this.#Ql){e.empty(this.#Ql)
this.#ql&&e.append(this.#Ql,this.#ql)}this.N$Lkl("_a4m",this.#Ul)
{this.setAttribute("role","menuitem")
this.setAttribute("aria-haspopup","true")
let t=this.N$e1
t&&t!=this.#_i?this.setAttribute("aria-label",t):this.removeAttribute("aria-label")}}set N$trC(t){if(this.#Ol!=t){this.#Ol=t
this.#ql=t?i.N$4t.N$ycC(t,1):null
this.N$6Ml()}}}t.$.N$UpC=l})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$SvC
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$CvC",["N$Det",this.#Kl,"N$GhC",this.#Zl,"N$Het",this.#Jl,"N$ZhC",this.#Wl,"title",this.#_i,"N$nlC",this.#rs])}#rs=null
#Zl=null
#Wl=null
#_i=null
set title(e){if(this.#_i!==e){this.#_i=e
this[t.o](1)}t.gs("title",e)}get title(){return this.#_i}#Kl=null
set N$Det(e){if(this.#Kl!==e){this.#Kl=e
this[t.o](1)}t.gs("N$Det",e)}get N$Det(){return this.#Kl}#Jl=null
set N$Het(e){if(this.#Jl!==e){this.#Jl=e
this[t.o](1)}t.gs("N$Het",e)}get N$Het(){return this.#Jl}static get className(){return"_f4m"}N$2Ol(){super.N$2Ol()
let t=this.N$vjl
t.classList.add("_l4m")
function i(i,s,l){e.remove(s)
i&&!s?s=e.create("div",{class:l}):!i&&s&&(s=null)
s&&e.append(t,s)
return s}this.#rs=i(this.#_i,this.#rs,"_c4m")
this.#Zl=i(this.#Kl,this.#Zl,"_h4m")
this.#Wl=i(this.#Jl,this.#Wl,"_p4m")
this.#rs&&(this.#rs.innerHTML=this.#_i??"")
this.#Zl&&(this.#Zl.innerHTML=this.#Kl??"")
this.#Wl&&(this.#Wl.innerHTML=this.#Jl??"")}}t.$.N$GpC=s})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$SvC,i=t.$.N$VIl,s=t.$.N$mn,l=t.$.N$cFl
class n extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$kvC",["N$irC",this.#Yl,"N$rrC",this.#Xl,"N$8nC",this.#_l,"N$TaC",this.#li,"title",this.#_i,"N$GfC",this.#Xi])}#Xi
#li
#_i=null
get title(){return this.#_i}#_l=null
set N$8nC(e){this.#_l=e
t.gs("N$8nC",e)}get N$8nC(){return this.#_l}#Xl=null
get N$rrC(){return this.#Xl}#Yl=[]
get N$irC(){return this.#Yl}static get className(){return"_d4m"}N$5Ml(){super.N$5Ml()
let e=new l(t.n,"N$nCl","_v4m")
e.N$oDl=this.#_i??""
let n=new i
n.N$eCl("_m4m")
n.N$IBl="#0070FF"
n.N$fDl(new s(236,44),true)
n.N$XBl=10
n.N$JBl=15
n.action=()=>{this.N$6hC()}
this.N$GNl(e)
this.N$GNl(n)
this.#Xi=e
this.#li=n}N$6hC(){if(!this.#Yl)return
let t=this.#li.value
let e=this.#Yl[t]
if(this.#Xl!=e){this.#Xl=e
this.N$ghC()}}N$3hC(){let t=this.#Yl.indexOf(this.#Xl)??-1
if(t>=0){this.#li.value=t
this.#li.N$HBl=this.#Yl.length}}set title(t){if(this.#_i!=t){this.#_i=t
this.#Xi.N$oDl=t}}set N$rrC(t){if(this.#Xl!=t){this.#Xl=t
this.N$3hC()}}set N$irC(t){if(this.#Yl!=t){this.#Yl=t
this.N$3hC()}}}t.$.N$YpC=n})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$cIl,s=t.$.N$SvC,l=t.$.N$cFl,n=t.$.N$mn
class r extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$LvC",["control",this.#tn,"N$8nC",this.#_l,"title",this.#_i,"N$GfC",this.#Xi])}#Xi
#tn
#_i=null
get title(){return this.#_i}#_l=null
set N$8nC(e){this.#_l=e
t.gs("N$8nC",e)}get N$8nC(){return this.#_l}static get className(){return"_g4m"}N$5Ml(){super.N$5Ml()
let e=new l(t.n,"N$nCl","_y4m")
let i=new o
i.N$eCl("_b4m")
i.N$fDl(new n(50,30),true)
i.action=()=>{this.N$ghC()}
this.N$GNl(e)
this.N$GNl(i)
this.#Xi=e
this.#tn=i}set title(t){if(this.#_i!=t){this.#_i=t
this.#Xi.N$oDl=t}}set N$srC(t){this.#tn.N$srC=t}get N$srC(){return this.#tn.N$srC}}t.$.N$ZpC=r
class o extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$OvC",["N$jDl",this.#fe,"N$srC",this.#en,"N$4hC",this.#in,"N$7hC",this.#sn,"N$9hC",this.#ln])}#sn
#ln
#in
#fe=0
#en=false
get N$srC(){return this.#en}N$0Ml(){let t=super.N$0Ml()
t.setAttribute("role","checkbox")
e.append(t,[this.#sn=e.create("div",{class:"_w4m"}),this.#ln=e.create("div",{class:"_x4m"}),this.#in=e.create("div",{class:"_k4m"})])
this.N$npC(false)
return t}N$npC(t){if(this.#fe){e.stop(this.#fe)
this.#fe=0}let i=24
let s=4
let l=this.#en
let n=l?s:i
let r=l?i:s
let o=l?0:1
let h=l?1:0
if(t)this.#fe=e.animate(t?200:0,t=>{t=e.ease(t)
let i=e.lerp(n,r,t)
let s=e.lerp(o,h,t)
this.#in.style.left=i+"px"
this.#ln.style.opacity=String(s)})
else{this.#in.style.left=r+"px"
this.#ln.style.opacity=String(h)}}N$rpC(t,e){if(this.#en!=t){this.#en=t
this.setAttribute("aria-checked",t?"true":"false")
this.N$npC(e)}}N$rjl(){this.N$rpC(!this.#en,true)
super.N$rjl()}set N$srC(t){this.N$rpC(t,false)}}t.$.N$AvC=o})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$uIl,i=(t.$.N$SvC,t.$.N$cFl)
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$DvC",["N$opC",this.#nn,"N$ipC",this.#rn,"rows",this.#Qs])}#rn=null
get N$ipC(){return this.#rn}#nn=null
get N$opC(){return this.#nn}#Qs=[]
get rows(){return this.#Qs}N$apC(t,e){this.#rn=t
this.#nn=e}}t.$.N$MvC=s
class l{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$HvC",["cells",this.#on])}#on=[]
get cells(){return this.#on}}t.$.N$PvC=l
class n extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$BvC",["N$NnC",this.#hn,"N$gpC",this.#$n,"N$xnC",this.#Nn,"N$vpC",this.#an,"N$ppC",this.#un,"N$cpC",this.#cn,"N$bpC",this.#Cn,"N$EpC",this.#dn,"N$J2",this.#J,"N$fpC",this.#pn])}#pn=0
#cn=[]
#un=[]
#an=[]
#J=[]
#$n=new Map
#Cn=null
#dn=0
#hn=[]
get N$NnC(){return this.#hn}#Nn=null
set N$xnC(e){this.#Nn=e
t.gs("N$xnC",e)}get N$xnC(){return this.#Nn}static get className(){return"_j4m"}N$yhC(t){this.#Cn=t
this.#Nn?.(t)}N$LnC(){this.#pn++
this.#cn=[]
this.#un=[]
this.#an=[]
this.#Cn&&(this.#dn=this.#Cn.N$Nkl.offsetTop-this.N$6Pl.y)}N$AnC(){this.#pn--
if(this.#pn)return
this.N$8Ml()
let e=new Map
let s=[]
for(let l of this.#cn){let n=l.N$ipC
let r=l.N$opC
if(n){let e=new i(t.n,"N$nCl","_q4m")
e.textContent=n
this.N$GNl(e)}let o=new i(t.n,"N$nCl","_z4m")
this.N$GNl(o)
for(let n of l.rows){let l=new i(t.n,"N$nCl","_e5m")
for(let t of n.cells){let i=t.N$orC
i&&e.set(i,t)
s.push(t)
t.N$bhC(this)
l.N$GNl(t)}o.N$GNl(l)}if(r){let e=new i(t.n,"N$nCl","_t5m")
e.textContent=r
this.N$GNl(e)}}this.#$n=e
this.#hn=s
this.#J=this.#cn
this.#cn=[]
this.#un=[]
this.#an=[]
if(this.#Cn){let t=this.N$6Pl
let e=this.#Cn.N$Nkl.offsetTop-t.y
if(e!=this.#dn){t.y+=e-this.#dn
this.N$6Pl=t}}}N$MnC(e,i){let l=new s(t.n,"N$apC",e,i)
this.#cn.push(l)
this.#un=l.rows}N$5Hl(){let t=new l
this.#un.push(t)
this.#an=t.cells}N$6Hl(t){this.#an.push(t)}N$3nC(t,e){let i=this.#$n.get(t)
i instanceof e||(i=new e)
return i}}t.$.N$RpC=n})()})()
