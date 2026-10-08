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
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$wFl,l=(t.$.N$kpC,t.$.N$fFl),n=t.$.N$ljl,r=t.$.N$4t
class o extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ApC",["N$zDl",this.#t,"N$o6",this.#e,"N$2eC",this.#i,"delegate",this.#s,"N$mtC",this.#l,"N$etC",this.#n,"N$ytC",this.#r,"N$otC",this.#o,"N$ntC",this.#$,"N$wtC",this.#h,"N$itC",this.#N,"N$dtC",this.#a,"N$8eC",this.#u,"N$htC",this.#c,"N$atC",this.#C,"N$ltC",this.#d])}#i
#u
#n
#$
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
get N$ytC(){return this.#r}#h=null
get N$wtC(){return this.#h}#s=null
set delegate(e){this.#s=e
t.gs("delegate",e)}get delegate(){return this.#s}static get N$eMl(){return"_l5l"}N$DMl(){super.N$DMl()
let e=new n(t.n,"N$rCl","_c5l")
this.#a=new s(t.n,"N$rCl","_h5l")
this.#a.action=()=>{this.N$StC()}
let i=new t.$.N$OpC
let l=new n(t.n,"N$rCl","_p5l")
let r=new s(t.n,"N$rCl","_d5l")
r.textContent="Start Challenge"
let o=new s(t.n,"N$rCl","_d5l")
o.textContent="View Report"
let $=new n(t.n,"N$rCl","_v5l")
let h=new t.$.N$MpC
let N=new t.$.N$MpC
let a=new t.$.N$DpC
h.action=()=>{this.#s?.N$7eC(this,"last")}
N.action=()=>{this.#s?.N$7eC(this,"high")}
o.action=()=>{this.#s?.N$7eC(this,"high")}
r.action=()=>{this.#s?.N$3eC(this)}
e.N$GNl(i)
e.N$GNl($)
e.N$GNl(l)
e.N$GNl(h)
e.N$GNl(N)
e.N$GNl(a)
e.N$GNl(o)
e.N$GNl(r)
this.view.N$GNl(e)
this.#u=e
this.#n=i
this.#i=$
this.#$=l
this.#N=h
this.#o=N
this.#C=a
this.#d=o
this.#c=r}N$GMl(){let t=this.#u
let i=this.#n
let s=this.#i
this.#$
let l=this.#N
let n=this.#o
let o=this.#C
let $=this.#d
let h=this.#c
super.N$GMl()
let N=this.view.N$COl
e.assert(N)
let a=new r(0,0,288,288)
e.rect.center(a,N)
t.frame=a
N=t.N$COl
e.assert(N)
s.frame=N
this.#a.frame=N
let u=48
let c=48
let C=8
let d=N.N$h(u+C,C+c+C)
let p=N.copy()
let f=N.inset(8,0)
p.height=u
f.height=c
p.top=N.top
f.bottom=N.bottom-8
i.frame=p
h.frame=f
if(l.N$Q2&&n.N$Q2)if(o.N$Q2)this.#$.frame=d.inset(8,0)
else{let t=f.copy()
let e=d.inset(8,0)
t.bottom=f.top-8
e.height=t.y-e.y-16
o.frame=e
$.frame=t}else{let t=new r
let i=new r
e.rect.multisectVertical([t,i],d.inset(8,16),[8])
n.N$Q2?e.rect.center(i,d):l.N$Q2&&e.rect.center(t,d)
l.frame=i
n.frame=t}}N$xtC(t){let e=this.#u
let i=this.#n
let s=this.#i
let l=this.#$
let n=this.#N
let r=this.#o
let o=this.#C
let $=this.#d
let h=this.#c
const N=t=>{i.reset()
l.N$Q2=false
n.N$Q2=true
r.N$Q2=true
o.N$Q2=true
$.N$Q2=true
s.N$4Ol()
this.#$.N$bMl=t}
const a=(t,e)=>{i.reset()
r.title="High Score"
r.N$TtC=this.#r
r.N$Q2=!t
n.title="Last Score"
n.N$TtC=this.#h
n.N$Q2=!e
l.N$Q2=true
o.N$Q2=true
$.N$Q2=true
s.N$4Ol()}
const u=()=>{i.reset()
o.N$TtC=this.#r
l.N$Q2=true
n.N$Q2=true
r.N$Q2=true
o.N$Q2=false
$.N$Q2=false}
if(t==1)N("Tap below to start a challenge with your current exercise customizations.")
else if(t==2)N("Tap below to start a challenge with your current exercise customizations.<br><br>Your existing score will be reset.")
else if(t==5){let e=!this.#r?.N$NtC
a(e,true)
this.N$CtC(t)}else if(t==4){u()
this.N$CtC(t)}else if(t==3){let t=!this.#r?.N$NtC
let e=this.#r?.N$83!=this.#h?.N$83
t||(e=true)
a(t,e)}else if(t==7){this.N$StC()
e.N$GNl(this.#a)
h.N$9Q=false
$.N$9Q=false
n.N$9Q=false
r.N$9Q=false
this.#l=setTimeout(()=>{this.N$StC()},5e3)}}N$StC(){if(this.#l){clearTimeout(this.#l)
this.#l=0}this.#a?.N$4Ol()
this.#N.N$9Q=true
this.#o.N$9Q=true
this.#c.N$9Q=true
this.#d.N$9Q=true}N$CtC(t){let e=this.view.N$Bkl
let s=this.#u?.N$Bkl
i.stop(this.#t)
this.#C.N$ktC()
this.#n.N$ktC()
t==4?this.#n.N$LtC():t==5&&this.#n.N$AtC()
this.#t=i.animate(300,t=>{t=i.easeOut(t)
i.transform(e,0,0,1,1,t)
let l=i.lerp(.001,1,t)
i.transform(s,0,0,l,l,1)},()=>{t==4&&this.#C.N$LtC()})}N$OtC(t){let e=this.view.N$Bkl
let s=this.#u?.N$Bkl
i.stop(this.#t)
this.#t=i.animate(300,t=>{t=i.easeIn(1-t)
i.transform(e,0,0,1,1,t)
let l=i.lerp(.001,1,t)
i.transform(s,0,0,l,l,1)},()=>{t()})}N$MtC(t,e,i){this.#r=e
this.#h=i
let s=i?.N$NtC&&e?.N$NtC
if(this.#e!=t||s){this.N$xtC(t)
this.#e=t
this.view.N$rMl()}}}t.$.N$LpC=o})();(function(){"use strict"
const e=t.$.N$2t,i=(t.$.N$PpC,t.$.N$fFl),s=t.$.N$ljl,l=t.$.N$4t
class n extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$BpC",["N$HtC",this.#p,"N$8eC",this.#u,"N$DtC",this.#f])}#u
#f
#p=0
set N$HtC(e){if(this.#p!==e){this.#p=e
this[t.o](0)}t.gs("N$HtC",e)}get N$HtC(){return this.#p}static get N$eMl(){return"_m5l"}N$DMl(){super.N$DMl()
this.#u=new s(t.n,"N$rCl","_g5l")
this.#f=new s(t.n,"N$rCl","_y5l")
this.N$jtC()
this.#u.N$GNl(this.#f)
this.view.N$GNl(this.#u)}N$GMl(){super.N$GMl()
let t=this.view.N$COl
let i=new l(0,0,288,288)
e.rect.center(i,t)
this.#u.frame=i}N$uMl(){this.N$jtC()}N$jtC(){let t
this.#p==2?t="This customized exercise isn't valid.<br><br>The link you followed may be broken, or the web address may be incorrect.":this.#p==1&&(t="The exercise couldn't generate a question matching the selected customizations.")
this.#f.N$bMl=t??""}}t.$.N$HpC=n})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$8Fl,s=t.$.N$wFl,l=t.$.N$BFl,n=t.$.N$Mjl,r=t.$.N$8t,o=t.$.N$ljl
class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$FpC",["N$zDl",this.#t,"N$kkl",this.#g,"N$etC",this.#n,"N$UtC",this.#w,"N$qtC",this.#m,"N$UPl",this.#b,"N$WtC",this.#y,"N$FtC",this.#v,"N$lDl",this.#V])}#b=null
#t=0
#v
#m
#n
#w=null
#y=null
#V
get N$lDl(){return this.#V}#g
get N$kkl(){return this.#g}static get N$eMl(){return"_b5l"}[t.p](){this.N$DMl()}N$DMl(){let e=this.N$5Pl
let n=new l
n.N$tCl("_w5l")
let r=n.style
if(e.height){let t=new i
t.N$GNl(n)
r.display="inline-block"
r.height=e.height+"px"
this.#v=t}else{let e=new o(t.n,"N$rCl","_x5l")
e.N$GNl(n)
r.height="100%"
r.display="block"
this.#v=e}r.width=(e&&e.width||540)+"px"
let $=new o(t.n,"N$rCl","_k5l")
let h=new o(t.n,"N$rCl","_j5l")
let N=new o(t.n,"N$tMl","span","_q5l")
let a=new o(t.n,"N$tMl","div","_z5l")
let u=this.N$VtC
let c=this.N$JtC
if(u){let t=new s
t.N$tCl("_e6l")
t.N$tCl("_t6l")
t.textContent=u
t.action=()=>{this.N$KtC()}
h.N$GNl(t)
this.#w=t}else{let e=new o(t.n,"N$rCl","_n6l")
e.N$bMl="&nbsp;&nbsp;&nbsp;&nbsp;"
h.N$GNl(e)}h.N$GNl(N)
if(c){let t=new s
t.N$tCl("_e6l")
t.N$tCl("_r6l")
t.textContent=c
t.action=()=>{this.N$QtC()}
h.N$GNl(t)
this.#y=t}else{let e=new o(t.n,"N$rCl","_n6l")
e.N$bMl="&nbsp;&nbsp;&nbsp;&nbsp;"
h.N$GNl(e)}$.N$GNl(h)
n.N$GNl($)
n.N$GNl(a)
this.#m=n
this.#n=$
this.#V=N
this.#g=a}N$QBl(t,i,s){if(!this.#b)return
let l=this.#m
let n=t?0:1
let r=t?1:0
let o=this.#b.N$qkl
let $=l.N$Bkl
$.offsetHeight
this.N$GtC()
e.stop(this.#t)
this.#t=0
if(i){let i=t?.85:1
let l=t?1:.85
this.#t=e.animate(250,t=>{t=e.ease(t)
let s=e.lerp(i,l,t)
let h=e.lerp(n,r,t)
e.transform($,0,0,s,s,h)
o.opacity=String(h)},s)}else s&&s()}get N$5Pl(){return new r(540,0)}get N$VtC(){return null}get N$JtC(){return"Done"}N$KtC(){}N$QtC(){}N$GtC(){}N$YtC(){}N$ekl(e){this.#b=new n(t.n,"N$Hkl",this.#v,()=>{this.N$YtC()})
this.N$QBl(true,e,null)}N$7Pl(t){this.N$QBl(false,t,()=>{this.#b?.end()})}}t.$.N$jpC=$})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$jpC,l=t.$.N$kjl,n=(t.$.N$IpC,t.$.N$mFl),r=t.$.N$ljl
class o extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$RpC",["delegate",this.#s,"format",this.#M,"identifier",this.#x,"N$7tC",this.#S,"N$6tC",this.#k,"N$4tC",this.#L,"N$9tC",this.#B])}#k
#S
#B
#L=null
#x
get identifier(){return this.#x}#M
#s=null
set delegate(e){this.#s=e
t.gs("delegate",e)}get delegate(){return this.#s}static get N$eMl(){return"_i6l"}N$nnC(t,e){this.#s=t
this.#M=0
this.#x=e}N$DMl(){super.N$DMl()
let e=new t.$.N$UpC
let i=new t.$.N$zpC
i.N$rnC=t=>{this.#s?.N$0tC(this,t)
this.update()}
let s=new n
s.N$tCl("_s6l")
s.N$GNl(i)
s.N$GNl(e)
this.N$kkl.N$GNl(s)
this.#k=s
this.#B=i
this.#S=e
this.update()}N$sqv(t){if(t.type!="keydown")return false
l.N$pkl(t.keyCode)
document.activeElement
if(this.#B.N$sqv(t))return true
return false}N$inC(t){return this.#B.N$inC(t)}N$snC(t){if(!this.#L)return
let e=this.#L.N$ZOl
i.empty(e)
let s=i.create("iframe",{srcdoc:t,style:"width: 528px; height: 320px;"})
e.appendChild(s)}N$onC(t){let e=t["name"]
let i=t["code"]
let s=t["url"]
let l=t["sections"]
if(!l||l.length==0)return
let n=this.N$lDl
n&&(n.textContent=e?"Progress Report for "+e:"Progress Report")
this.#B.N$unC(i,s)
this.#S.N$anC(l)
this.N$fnC(e,i,l)}N$fnC(t,s,l){true
{let n=this.#s?.N$ZtC(this)
if(!n)return
i.empty(n)
let r=i.create("table")
let o=i.create("tbody")
let $=t?"Progress Report for "+t:"Progress Report"
let h=i.create("h1",{},$)
s&&i.append(o,[i.create("tr",{},[i.create("th",{colSpan:"2"},"Verification Code")]),i.create("tr",{},[i.create("td",{colSpan:"2"},[i.create("div",{class:"verify-code"},s),i.create("div",{class:"verify-footer"},[i.create("span",{class:"verify-span"},"Verify online at "),i.create("a",{class:"verify-a"},"musictheory.net/verify")])])])])
for(let t of l){let s=t["title"]
let l=t["rows"]
i.append(o,i.create("tr",{},[i.create("th",{colSpan:"2"},s)]))
e.each(l,t=>{i.append(o,i.create("tr",{},[i.create("td",{class:"td-left"},t["name"]),i.create("td",{class:"td-right"},t["string"])]))})}i.append(n,[h,r])
i.append(r,o)}}get N$VtC(){return"Print"}get N$JtC(){return"Done"}N$KtC(){try{window.print()}catch(t){if(t.number==-2147023673)return
throw t}}N$QtC(){this.#s?.N$5tC(this)}N$GtC(){this.#B.N$lnC()}N$YtC(){this.#s?.N$5tC(this)}update(){if(!this.#s)return
let t=this.#s.N$1tC(this,this.#M)
let e=this.#M!=0
if(e){if(!this.#L){this.#L=new r
this.#k.N$GNl(this.#L)}this.N$snC(t)}else this.N$onC(t)
this.#B.N$Q2=e
this.#S.N$Q2=e
this.#L&&(this.#L.N$Q2=!e)}N$cnC(){let t=window.getSelection?window.getSelection():null
t&&t.removeAllRanges()}}t.$.N$qpC=o})();(function(){"use strict"
t.$.N$2t,t.$.N$zst
const e=t.$.N$Bjl,i=(t.$.N$4st,t.$.N$9it),s=t.$.N$Gst,l=t.$.N$fFl
t.$.N$9t
class n extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$XpC",["N$mnC",this.#T,"N$SnC",this.#_,"N$dnC",this.#I,"N$wnC",this.#P,"N$ynC",this.#R,"N$hnC",this.#D])}#D
#I=null
#T=null
#R=null
get N$ynC(){return this.#R}#P=null
get N$wnC(){return this.#P}#_={}
set N$SnC(e){this.#_=e
t.gs("N$SnC",e)}N$DMl(){super.N$DMl()
this.#D=new t.$.N$VpC
this.#D.N$TnC=t=>{this.N$NnC(t)}
this.view.setAttribute("role","menu")
this.view.N$GNl(this.#D)}N$BMl(t){super.N$BMl(t)
this.#T=null
this.#R=null
this.view.N$rMl()
if(this.#P){this.#P=null
e.N$Wt.N$Wkl("SettingsExerciseListControllerDidSelectExerciseNotification")}}N$qMl(t){super.N$qMl(t)
this.#I=this.#D.N$uPl}N$FMl(t){super.N$FMl(t)
for(let t of this.#D.N$CnC)t.N$78=false}N$GMl(){super.N$GMl()
if(this.#I){this.#D.N$uPl=this.#I
this.#I=null}}N$NnC(e){if(e instanceof t.$.N$JpC){let t=e.N$knC
if(t){this.N$LnC(t,true)
e.N$78=true}}}N$AnC(){this.#D.N$AnC()}N$OnC(){this.#D.N$OnC()}N$MnC(t){this.#D.N$DnC(t,null)}N$PnC(e){let i=new t.$.N$JpC
let l=s.N$A2(e)
let n=l.N$U6
let r=n.N$a7
i.title=r
i.N$HnC=45
i.N$knC=e
this.#D.N$lkl()
this.#D.N$iHl(i)}N$LnC(l,n){if(this.#R)return
this.#R=l
let r=s.N$A2(l)
let o=new r
let $=o.N$T6
let h=i.N$Wt.N$Zrt(o)
$.N$06(this.#_[l]??{})
$.N$Z3()
let N=new t.$.N$KpC(t.n,"N$BnC",h,null)
N.title=$.constructor.N$a7
this.#P=o
e.N$Wt.N$Wkl("SettingsExerciseListControllerDidSelectExerciseNotification")
this.#T=N
this.N$zMl?.N$eDl(N,n)}get N$SnC(){if(this.#R&&this.#P){let t=this.#P.N$T6.N$56
this.#_[this.#R]=t}return this.#_}}t.$.N$WpC=n})();(function(){"use strict"
const e=t.$.N$2t,i=(t.$.N$QpC,t.$.N$GpC,t.$.N$on),s=t.$.N$Bjl,l=(t.$.N$YpC,t.$.N$5Fl,t.$.N$fFl)
t.$.N$9t
class n extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ZpC",["N$XnC",this.#E,"N$RnC",this.#G,"N$dnC",this.#I,"N$InC",this.#A,"N$znC",this.#j,"N$jnC",this.#q,"N$hnC",this.#D])}#q
#I=null
#D=null
#A=null
#G=null
#j
set N$znC(e){this.#j=e
t.gs("N$znC",e)}get N$znC(){return this.#j}#E
set N$XnC(e){this.#E=e
t.gs("N$XnC",e)}get N$XnC(){return this.#E}static get N$eMl(){return"_o6l"}N$BnC(t,e){super.init()
this.#E=t
this.#j=e
this.N$JnC()}N$DMl(){super.N$DMl()
this.view
if(this.#q["range-picker"])this.N$KnC()
else if(this.#q["pitch-picker"])this.N$QnC()
else{this.view.setAttribute("role","menu")
let e=new t.$.N$VpC
e.N$TnC=t=>{this.N$GnC(t)}
e.setAttribute("role","group")
this.view.N$GNl(e)
this.#D=e
this.N$YnC()}}N$BMl(t){super.N$BMl(t)
if(!this.#j){let t=this.N$XnC
t&&t.sendAction(3018)
s.N$Wt.N$Wkl("SettingsTableControllerDidModifyNotificationName")}this.view.N$rMl()
this.N$JnC()}N$qMl(t){super.N$qMl(t)
this.#D&&(this.#I=this.#D.N$uPl)}N$FMl(t){super.N$FMl(t)
if(this.#D)for(let t of this.#D.N$CnC)t.N$78=false}N$GMl(){super.N$GMl()
if(this.#I&&this.#D){this.#D.N$uPl=this.#I
this.#I=null}}N$ZnC(t,e){let i=this.N$XnC
if(!i)return
i.sendAction(3201,{["key"]:t,["value"]:e})
this.#j||i.sendAction(3018)
s.N$Wt.N$Wkl("SettingsTableControllerDidModifyNotificationName")}N$KnC(){let e=this.#q["range-picker"]
let s=e["clef"]
let l=new i(t.n,"N$Q",e["range"])
let n=new i(t.n,"N$Q",e["valid-range"])
if(!this.#A){let e=new t.$.N$0pC(t.n,"N$0nC",s,l,n)
e.N$5nC=()=>{this.N$ZnC(this.#j,e.range.N$G)}
this.#A=e}this.view.N$GNl(this.#A)}N$QnC(){if(!this.#G){let s=this.#q["pitch-picker"]
let l=s["shows-reset-button"]
let n=s["shows-side-labels"]
s["explanatory-text"]
let r=s["musictype-map"]
let o=s["voiceover-map"]
let $=[]
e.each(s["rows"],e=>{let s=e["value"]
let l=e["default-value"]
let n=new i(t.n,"N$Q",e["valid-range"])
$.push(new t.$.N$5pC(t.n,"N$1nC",s,l,n))})
let h=new t.$.N$1pC(t.n,"N$6nC",$,r,o,l,n)
h.action=()=>{let t=h.rows.map(t=>t.value)
this.N$ZnC(this.#j,t)}
this.#G=h}this.view.N$GNl(this.#G)}N$3nC(e){if(!this.#D)return null
let i=e["id"]
let s=e["type"]
let l=e["ax-label"]??null
let n=e["ax-value"]??null
let r=e["minimum-height"]
let o=null
if(s==0){let e=this.#D.N$7nC(i,t.$.N$6pC)
o=e}else if(s==2){let s=this.#D.N$7nC(i,t.$.N$3pC)
let n=e["title"]
let r=e["subtitle"]
let $=e["image-identifier"]
let h=e["modify-target"]
let N=e["modify-value"]
let a=e["allows-multiple"]
let u=e["checked"]
let c=e["smaller"]
l||(l=n)
s.title=n
s.N$2nC=r
s.N$9nC=a
s.N$8nC=u
s.N$4nC=h
s.N$erC=N
s.N$m8=$
s.N$trC=c
o=s}else if(s==1){let s=this.#D.N$7nC(i,t.$.N$JpC)
let r=e["title"]
let $=e["preview-text"]??null
let h=e["image-identifiers"]
let N=e["target-table-id"]
let a=e["uses-red-color"]
l||(l=r)
n||(n=$)
s.title=r
s.N$U2=$
s.N$nrC=h
s.N$rrC=a
s.N$knC=N
o=s}else if(s==4){let s=this.#D.N$7nC(i,t.$.N$7pC)
let l=e["title"]??null
let n=e["explanation"]??null
let r=e["remedy"]??null
s.title=l
s.N$Det=n
s.N$Het=r
o=s}else if(s==5){let s=this.#D.N$7nC(i,t.$.N$2pC)
let l=e["title"]
let n=e["current-value"]
let r=e["all-values"]
let $=e["modify-target"]
s.title=l
s.N$4nC=$
s.title=l
s.N$irC=n
s.N$srC=r
o=s}else if(s==3){let s=this.#D.N$7nC(i,t.$.N$9pC)
let n=e["title"]
let r=e["modify-target"]
let $=e["on"]
l||(l=n)
s.title=n
s.N$4nC=r
s.N$orC=$
o=s}if(o){o.N$urC=i
o.N$arC=s
o.N$e1=l
o.N$DHl=n
o.N$HnC=r}return o}N$YnC(){let t=this.#D
if(!t)return
t.N$AnC()
e.each(this.#q["sections"],i=>{let s=i["header"]??null
let l=i["footer"]??null
t.N$DnC(s,l)
e.each(i["rows"],i=>{t.N$lkl()
e.each(i,e=>{let i=this.N$3nC(e)
i&&t.N$iHl(i)})})})
t.N$OnC()}N$GnC(e){if(e instanceof t.$.N$9pC){this.N$ZnC(e.N$4nC,e.N$orC)
this.N$JnC()}else if(e instanceof t.$.N$3pC){this.N$ZnC(e.N$4nC,e.N$erC)
this.N$JnC()}else if(e instanceof t.$.N$2pC){this.N$ZnC(e.N$4nC,e.N$irC)
this.N$JnC()}else if(e instanceof t.$.N$JpC&&this.N$zMl?.N$2Ml==this){e.N$78=true
let i=new n(t.n,"N$BnC",this.#E,e.N$knC)
this.N$zMl?.N$eDl(i,true)}}N$JnC(){let t=this.N$XnC
if(!t)return
let e=t.sendRequest(1204,{["id"]:this.#j})
let i=e["title"]??null
let s=e["has-issue"]??false
i&&(this.title=i)
this.N$AMl.N$nLl=s
this.#q=e
this.N$YnC()}}t.$.N$KpC=n})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$jpC,i=t.$.N$8t,s=t.$.N$ljl
class l extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$4pC",["N$crC",this.#Q,"N$prC",this.#O,"N$vrC",this.#F,"N$MDl",this.#H,"N$frC",this.#z,"N$hnC",this.#D])}#D
#z
#Q
#O
#F
#H=null
set N$MDl(e){this.#H=e
t.gs("N$MDl",e)}get N$MDl(){return this.#H}static get N$eMl(){return"_u6l"}N$DMl(){super.N$DMl()
let e=t.$.N$edC.N$Wt
let i=new t.$.N$VpC
i.N$tCl("_a6l")
i.N$TnC=t=>{this.N$GnC(t)}
function l(e,s){let l=new t.$.N$9pC
l.title=e
l.N$orC=s
l.N$HnC=48
i.N$DnC(null,null)
i.N$lkl()
i.N$iHl(l)
return l}i.N$AnC()
this.#D=i
this.#z=l("Remember Score",e.N$grC)
this.#Q=l("Bottom Shortcuts",e.N$yrC)
this.#O=l("Keyboard Shortcuts",e.N$brC)
i.N$OnC()
i.N$Bkl.style.overflowY=""
this.#F=new s(t.n,"N$rCl","_f6l")
let n=new s(t.n,"N$nMl","a")
n.textContent="Learn more about keyboard shortcuts"
n.setAttribute("target","_blank")
n.setAttribute("href","//www.musictheory.net/faq#exercise-shortcuts")
this.#F.N$GNl(n)
this.N$kkl.N$GNl(this.#D)
this.N$kkl.N$GNl(this.#F)
this.N$lDl.textContent="Web Settings"}N$GnC(e){let i=t.$.N$edC.N$Wt
e==this.#z?i.N$grC=this.#z.N$orC:e==this.#Q?i.N$yrC=this.#Q.N$orC:e==this.#O&&(i.N$brC=this.#O.N$orC)}get N$JtC(){return"Done"}get N$5Pl(){return new i(320,286)}N$QtC(){this.#H?.()}N$YtC(){this.#H?.()}}t.$.N$8pC=l})();(function(){"use strict"
const e=t.$.N$rjl,i=t.$.N$njl,s=t.$.N$ijl,l=(t.$.N$gFl,t.$.N$tjl),n=t.$.N$9it
t.$.N$fFl
i.N$vNl(function(r){let o=r.split(":")
let $=null
if(o[0]!="exercise")return
try{o[1]
n.N$Wt.N$x5=e.N$x5()
n.N$Wt.N$W4=i.N$W4()
if(r=="exercise:customize")$=new t.$.N$tdC
else if(r=="exercise:checker")$=new t.$.N$ndC
else if(o[0]=="exercise"){let e=window.TenutoBridge.getRegistryInfo(window.location.href)
let i=e.identifier
let l=e.path
let r=e.prefix
let o=e.options
if(r&&o&&o.match(/[A-Zl02v]/)){$=new t.$.N$rdC
s.N$Wt.N$9Nl($)
return}!e.valid&&e.options&&(n.N$Wt.N$W4=true)
let h=o?r+"."+o:r
$=new t.$.N$idC(t.n,"N$wrC",i,l,h)}$&&s.N$Wt.N$9Nl($)}catch(t){let e=window.performance.getEntries().map(t=>t.toJSON())
l.trace({error:t,log:JSON.stringify(e,null,"    "),N$pNl:"ei"})}})})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=(t.$.N$ijl,t.$.N$hjl),l=t.$.N$gFl,n=(t.$.N$IpC,t.$.N$Yst),r=t.$.N$Jst,o=(t.$.N$1st,t.$.N$3st),$=t.$.N$tjl,h=(t.$.N$cjl,t.$.N$sdC,t.$.N$fFl,t.$.N$ljl)
function N(t,e){i.listen(t,"mousedown",t=>{t.preventDefault()})
i.listen(t,"click",function(t){e()
t.preventDefault()
t.stopPropagation()})
i.listen(t,"keydown",t=>{if(t.keyCode==10||t.keyCode==13||t.keyCode==32){e()
t.preventDefault()
t.stopPropagation()}})}class a{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$udC",["code",this.#W,"N$A6",this.#U,"N$SrC",this.#Z,"N$J2",this.#K,"N$CrC",this.#J,"N$btt",this.#X,"N$TrC",this.#Y,"N$M6",this.#tt,"validity",this.#et])}#W
get code(){return this.#W}#X=null
get N$btt(){return this.#X}#U=0
get N$A6(){return this.#U}#tt=0
get N$M6(){return this.#tt}#Z=null
get N$SrC(){return this.#Z}#Y=null
get N$TrC(){return this.#Y}#J=null
get N$CrC(){return this.#J}#K=[]
get N$J2(){return this.#K}#et=0
set validity(e){this.#et=e
t.gs("validity",e)}get validity(){return this.#et}N$ArC(t){this.#W=(t||"").trim()
let i=new r
let s,l
if(i.N$i9(this.#W)){let t=i.N$16
this.#J=e.map(i.N$16,t=>{let i=t.N$T6
e.assert(i)
return i.prefix+"/"+i.N$l7}).join("|")
s=n.N$Wt.N$o3(i,0)
this.N$OrC(this.#W,t)}if(s){this.#X=s["name"]
this.#U=s["correct"]
this.#tt=s["total"]
this.#Z=s["percent"]
this.#Y=s["time"]
l=s["sections"]}if(l&&l.length>0){this.#K=l
this.#et=1}}N$OrC(t,e){let s=e.length>1
let l=false
for(let t of e)l||=!!t.N$T6?.N$i3
let n="s"
s&&!l?n="m":!s&&l?n="c":s&&l&&(n="mc")
if(i.store.enabled){let e=o.N$f9(t)
let s=parseInt(i.store.get("vc"),10)
e&&s!=e&&$.N$dNl("vc",e,n)}}}t.$.N$odC=a
class u extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$adC",["N$FrC",this.#it,"N$PrC",this.#st,"N$BrC",this.#lt,"N$MrC",this.#nt])}#nt
#st
#lt=null
#it=null
get N$nCl(){return true}static get N$eMl(){return"_l6l"}get title(){return"Code Checker"}N$DMl(){super.N$DMl()
s.N$ENl?s.N$CNl():s.N$xNl&&s.N$rkl("width=616")
function t(t,e){let s=i.create("button",{class:"_c6l"},t)
i.listen(s,"click",t=>e())
return s}let e=i.create("textarea",{class:"_h6l",rows:"4"})
let l=i.create("div",{class:"_p6l"},[i.create("div",{class:"_d6l"},[i.create("div",{class:"_v6l"},["Enter one or more verification codes:"]),e,i.create("div",{class:"_m6l"},[t("Clear",()=>{this.N$qrC()}),t("Verify",()=>{this.N$RrC()})])])])
this.#nt=e
this.#st=new h
this.view.N$GNl(this.N$UrC(l))
this.view.N$GNl(this.#st)
let n=this.N$zrC()
if(n){this.#nt.value=this.N$WrC(n)
this.N$RrC()}else setTimeout(()=>{this.N$qrC()},0)}N$oCl(t){t.N$LDl("/exercises")
t.N$yDl=0}N$UrC(t){let e=new h
i.append(e.N$ZOl,t)
return e}N$XrC(t){return t==1?"Valid":t==0?"Invalid":"Issue"}N$VrC(t){let e=i.create("div",{class:"_g6l",role:"img","aria-label":this.N$XrC(t)})
let s
s=t==1?"_y6l":t==0?"_b6l":"_w6l"
s&&e.classList.add(s)
return e}N$JrC(t){let s=this.N$KrC("Results",false,this.N$QrC())
let l=i.create("tbody",{},[i.create("tr",{},[i.create("th",{}),i.create("th",{},"Signature"),i.create("th",{colspan:"2"},"Score"),i.create("th",{},"Time"),i.create("th",{})])])
e.each(this.#lt,t=>{let e=i.create("tr",{tabindex:"0"})
let s=t?.N$A6+"/"+t?.N$M6
i.append(e,[i.create("td",{},this.N$VrC(t?.validity)),i.create("td",{},t?.N$btt||"-"),i.create("td",{},s||"-"),i.create("td",{},t?.N$SrC||"-"),i.create("td",{},t?.N$TrC||"-"),i.create("td",{},i.create("div",{class:"_x6l"}))])
N(e,()=>{this.#it=t
this.N$GrC()})
l.append(e)})
return i.create("div",{class:"_p6l"},[s,i.create("div",{class:"_k6l"},[i.create("table",{},l)])])}N$YrC(e){let s=e.N$btt
let l=new h(t.n,"N$rCl","_p6l")
let n=new h(t.n,"N$rCl","_j6l")
let r="Progress Report for "+s
let o=this.N$KrC(r,!!this.#lt,false)
l.N$GNl(this.N$UrC(o))
let $=e.validity
if($==2){let t=i.create("div",{class:"_q6l"},[i.create("div",{class:"_z6l"},[this.N$VrC($),"Settings Mismatch"]),i.create("p",{},"The customized settings for this report differ from the other reports. The student may have used an outdated version of the exercise or clicked the wrong link.")])
l.N$GNl(this.N$UrC(t))}l.N$GNl(n)
let N=new t.$.N$UpC
N.N$anC(e.N$J2)
n.N$GNl(N)
return l}N$KrC(t,e,s){let l=i.create("div",{class:"_e7l"})
let n=i.create("span",{class:"_t7l"},t)
i.append(l,n)
if(e||s){let t=i.create("span",{class:"_n7l"})
let r=i.create("span",{class:"_r7l"})
if(e){let e=i.create("a",{tabindex:"0",role:"link"},[i.create("span",{class:"_i7l"}),"Back"])
N(e,()=>{this.#it=null
this.N$GrC()})
i.append(t,e)}if(s){let t=i.create("a",{tabindex:"0",role:"link",title:"Copy results as tab-delimited text."},"Copy")
N(t,()=>{this.N$ZrC()})
i.append(r,t)}i.append(l,[t,n,r])}else i.append(l,n)
return l}N$0rC(t){let e=this.N$WrC(t)
let s=this.N$KrC("Invalid Code",!!this.#lt,false)
let l=i.create("div",{class:"_s7l"},[i.create("div",{class:"_o7l"},e+" is not a valid code"),i.create("ul",{},[i.create("li",{},"A verification code should begin with an A and end with a Z."),i.create("li",{},"Each additional segment of a verification code should contain five letters or numbers."),i.create("li",{},"We do not recommend typing or writing codes. Transfer them via copy/paste functionality when possible.")])])
return i.create("div",{class:"_p6l"},[s,l])}N$5rC(){return i.create("div",{class:"_u7l"},[i.create("p",{},i.html("Verification codes help teachers assign exercises as homework. Read ","<a href='/faq#exercise-assign'>How can I assign exercises as homework?</a>"," to learn more."))])}N$QrC(){return!!(window.isSecureContext&&navigator.clipboard&&navigator.clipboard.writeText)}N$ZrC(){let t=[]
t.push(["Signature","Correct","Total","Percent","Time","Validity"].join("\t"))
e.each(this.#lt,e=>{t.push([e.N$btt,e.N$A6,e.N$M6,e.N$SrC,e.N$TrC,this.N$XrC(e.validity)].join("\t"))})
this.N$QrC()&&navigator.clipboard.writeText(t.join("\n"))}N$zrC(){let t=document.location.pathname
let i=document.location.hash
let s=t?t.split("/"):[]
function l(t){t=t?t.replace(/[^A-Za-z0-9]/g,""):""
return t.toUpperCase()}let n=["verify","checker","report","progress","certificate"]
let r=null
let o=false
for(let t=0,i=s.length;t<i;t++){if(o){r=l(s[t])
if(r)break}e.includes(n,s[t].toLowerCase())&&(o=true)}r||(r=l(i))
return r}N$GrC(){let t=null
let e=null
this.#it?this.#it.validity==0?e=this.N$0rC(this.#it.code):t=this.N$YrC(this.#it):e=this.#lt?this.N$JrC(this.#lt):this.N$5rC()
e&&(t=this.N$UrC(e))
this.#st.N$hMl()
t&&this.#st.N$GNl(t)}N$qrC(){this.#lt=null
this.#it=null
this.N$GrC()
this.#nt.value=""
this.#nt.focus()
this.#nt.select()}N$1rC(){let t=new Map
let i=0
let s=(this.#lt||[]).filter(t=>t.validity!=0)
for(let l of s){let s=l.N$CrC
e.assert(s)
let n=(t.get(s)??0)+1
i=Math.max(n,i)
t.set(s,n)}for(let l of s){let s=l.N$CrC
e.assert(s)
t.get(s)<i&&(l.validity=2)}}N$RrC(){let i=this.#nt.value
let s=(i?i.trim():"").split("\n")
let l=[]
e.each(s,e=>{e=e.trim()
e&&l.push(new a(t.n,"N$ArC",e))})
this.#lt=null
this.#it=null
l.length>1?this.#lt=l:l.length==1&&(this.#it=l[0])
this.N$1rC()
this.N$GrC()}N$WrC(t){let i=t.trim().replace(/O/g,"0").replace(/I/g,"1").replace(/L/g,"1").replace(/[ \-]/g,"").split("")
let s=e.first(i)=="A"
let l=e.last(i)=="Z"
s&&i.shift()
l&&i.pop()
if(s)for(let t=5;t<i.length;t+=5){i.splice(t,0,"-")
t++}else if(l)for(let t=i.length-5;t>0;t-=5)i.splice(t,0,"-")
return(s?"A-":"")+i.join("")+(l?"-Z":"")}}t.$.N$ndC=u})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$ijl,s=t.$.N$hjl,l=t.$.N$wFl,n=t.$.N$gFl,r=t.$.N$cFl,o=t.$.N$Bjl,$=t.$.N$qFl,h=t.$.N$FFl,N=t.$.N$WpC,a=(t.$.N$cjl,t.$.N$fdC,t.$.N$sdC,t.$.N$8t),u=t.$.N$ljl,c=t.$.N$fFl
t.$.N$fjl
const C="tenuto"
const d="prefix"
const p="all-settings"
class f extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ldC",["N$iiC",this.#rt,"N$oiC",this.#ot,"N$7rC",this.#$t,"N$9rC",this.#ht,"N$4rC",this.#Nt,"N$6rC",this.#at,"N$zMl",this.#ut,"N$liC",this.#ct,"N$aiC",this.#Ct,"N$tiC",this.#dt,"N$f8",this.#pt])}#at
#ut
#$t
#ht
#Nt
#dt
#pt
#rt=null
#ot=null
#Ct=false
#ct=null
get N$sDl(){return"customizer"}get N$oDl(){return true}get N$nCl(){return true}get title(){return"Exercise Customizer"}N$DMl(){super.N$DMl()
let i=o.N$Wt
i.N$fLl("SettingsExerciseListControllerDidSelectExerciseNotification",()=>{this.N$hiC()})
i.N$fLl("SettingsTableControllerDidModifyNotificationName",()=>{this.N$piC()})
let s=new N
s.title="Exercises"
s.N$AnC()
s.N$MnC("Staff Identification")
s.N$PnC("note")
s.N$PnC("keysig")
s.N$PnC("interval")
s.N$PnC("scale")
s.N$PnC("chord")
s.N$MnC("Staff Construction")
s.N$PnC("note-construction")
s.N$PnC("keysig-construction")
s.N$PnC("interval-construction")
s.N$PnC("scale-construction")
s.N$PnC("chord-construction")
s.N$MnC("Keyboard Identification")
s.N$PnC("keyboard")
s.N$PnC("keyboard-reverse")
s.N$PnC("keyboard-interval")
s.N$PnC("keyboard-scale")
s.N$PnC("keyboard-chord")
s.N$MnC("Fretboard Identification")
s.N$PnC("fretboard")
s.N$PnC("fretboard-interval")
s.N$PnC("fretboard-scale")
s.N$PnC("fretboard-chord")
s.N$MnC("Ear Training")
s.N$PnC("ear-keyboard")
s.N$PnC("ear-note")
s.N$PnC("ear-interval")
s.N$PnC("ear-scale")
s.N$PnC("ear-chord")
s.N$OnC()
this.#at=s
let l=new r(t.n,"N$6Ml",s)
l.delegate=this
this.#ut=l
let n=new u(t.n,"N$rCl","_a7l")
this.view.N$GNl(n)
let h=new $(t.n,"N$3Pl",this.#ut,false)
h.N$tCl("_f7l")
n.N$GNl(h)
this.view.N$Bkl.appendChild(this.#$t=e.create("div",{class:"_l7l"},[e.create("div",{class:"_c7l"},[this.#ht=e.create("span",{},"This exercise is permanently available at: "),e.create("br"),this.#Nt=e.create("a",{},"musictheory.net"),this.#dt=e.create("br"),this.#pt=e.create("a",{},"musictheory.net")])]))}N$fDl(t){super.N$fDl(t)
t[d]=this.#at.N$ynC}N$uDl(t){super.N$uDl(t)
this.#ct=t[d]??null}N$u9(t){super.N$u9(t)
t[p]=this.#at.N$SnC
t[C]=this.#Ct}N$06(t){super.N$06(t)
let e=t[C]
e!==true&&e!==false&&(e=false)
let i=t[p]
i&&typeof i=="object"||(i={})
this.#Ct=e
this.#at.N$SnC=i}N$oCl(t){t.N$LDl("/exercises")
t.N$yDl=0
t.N$ADl(3,()=>{this.N$diC()})}start(){s.N$ENl?s.N$CNl():s.N$xNl&&s.N$rkl("width=414")
if(this.#ct){this.#at.N$LnC(this.#ct,false)
this.#ct=null}}N$diC(){if(this.#rt){this.N$viC()
return}let e=i.N$Wt.N$INl?.N$kDl(3)
if(!e)return
let s=new g
s.N$miC(this.#Ct?"Hide Tenuto URLs":"Show Tenuto URLs")
s.N$giC=this
this.#ot=s
this.#rt=new h(t.n,"N$6Pl",this,s,e)
this.#rt.N$ekl(true)}N$yiC(){let t=this.#at.N$wnC?.N$T6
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
this.#Nt.setAttribute("href",e)}N$piC(){this.N$yiC()
this.N$aDl()}N$hiC(){if(this.#at.N$wnC){this.N$yiC()
this.#$t.classList.add("_h7l")}else this.#$t.classList.remove("_h7l")
this.N$aDl()}N$YMl(t,e,i){this.N$aDl()}N$viC(){if(this.#rt){this.#rt.N$7Pl(true)
this.#rt.delegate=null
this.#rt=null}if(this.#ot){this.#ot.N$giC=null
this.#ot=null}}N$qPl(t){t==this.#rt&&(t.N$5Pl=new a(268,132))}N$biC(){this.#Ct=!this.#Ct
this.N$viC()
this.N$yiC()}N$wiC(){this.#ut.N$nDl(true)
this.#at.N$SnC={}
this.N$viC()
this.N$aDl()}}t.$.N$tdC=f
class g extends c{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$hdC",["N$JDl",this.#ft,"N$giC",this.#gt,"N$EiC",this.#wt,"N$QDl",this.#mt])}#ft
#mt
#wt
#gt=null
set N$giC(e){this.#gt=e
t.gs("N$giC",e)}get N$giC(){return this.#gt}static get N$eMl(){return"_p7l"}N$DMl(){super.N$DMl()
let e=new u(t.n,"N$rCl","_d7l")
let i=new l(t.n,"N$rCl","_v7l")
i.action=()=>{this.#gt?.N$biC()}
let s=new l(t.n,"N$rCl","_m7l")
s.textContent="Reset All Customizations"
s.action=()=>{this.#gt?.N$wiC()}
e.N$GNl(i)
e.N$GNl(s)
this.view.N$GNl(e)
this.#ft=e
this.#mt=i
this.#wt=s}N$miC(t){this.#mt.textContent=t}}t.$.N$cdC=g})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$ijl,l=(t.$.N$Ojl,t.$.N$vjl),n=(t.$.N$pdC,t.$.N$hjl),r=t.$.N$LpC,o=t.$.N$wFl,$=t.$.N$HpC,h=(t.$.N$QpC,t.$.N$kpC,t.$.N$ddC,t.$.N$xot,t.$.N$Not,t.$.N$PpC,t.$.N$vdC,t.$.N$kot,t.$.N$mdC,t.$.N$GpC,t.$.N$5st),N=t.$.N$kjl,a=t.$.N$gFl,u=t.$.N$pn,c=t.$.N$Mjl,C=t.$.N$cFl,d=(t.$.N$zjl,t.$.N$Bjl),p=t.$.N$Hjl,f=t.$.N$FFl,g=(t.$.N$1st,t.$.N$qpC),w=(t.$.N$IpC,t.$.N$KpC),m=t.$.N$EFl,b=t.$.N$9it,y=(t.$.N$cjl,t.$.N$fdC,t.$.N$sdC,t.$.N$9t,t.$.N$4t),v=t.$.N$8t,V=(t.$.N$fFl,t.$.N$ljl),M=t.$.N$8pC
class x extends a{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$gdC",["N$9iC",this.#bt,"N$iiC",this.#rt,"N$6iC",this.#yt,"N$5iC",this.#vt,"N$XnC",this.#E,"N$WiC",this.#Vt,"N$fsC",this.#Mt,"N$o6",this.#e,"N$usC",this.#xt,"N$GiC",this.#St,"N$kkl",this.#g,"N$NsC",this.#kt,"N$4iC",this.#Lt,"N$EsC",this.#Bt,"N$ZiC",this.#Tt,"N$AiC",this.#_t,"N$psC",this.#It,"N$BiC",this.#Pt,"N$CiC",this.#Rt,"N$KiC",this.#Dt,"N$ViC",this.#Et,"N$PiC",this.#Gt,"N$7iC",this.#At,"N$bsC",this.#jt,"N$xsC",this.#qt,"N$TiC",this.#Qt,"N$B6",this.#Ot,"N$FiC",this.#Ft,"N$MiC",this.#Ht,"N$qiC",this.#zt,"N$rsC",this.#Wt,"N$tsC",this.#Ut,"N$ssC",this.#Zt,"N$csC",this.#Kt,"N$vsC",this.#Jt,"N$sDl",this.#Xt,"N$UiC",this.#Yt,"N$gsC",this.#te])}#Qt=null
#E
#Rt=null
#Xt=null
#g
get N$kkl(){return this.#g}#_t
get N$AiC(){return this.#_t}#Ht
#Ot=0
#Gt=new Set
#Pt=0
#Ft=0
#zt=0
#Yt=false
#Vt=false
#Et=false
#Dt=false
#St
#Tt
#vt=null
#yt=null
#At=0
#rt=null
#bt=null
#Lt=null
#Ut=null
#Wt=null
#Zt=false
#xt=null
#e=0
#Mt=false
#Kt=false
#It=null
#Jt=false
#te=null
#jt=null
#Bt=null
#qt=null
#kt=null
static get N$eMl(){return"_g7l"}get N$nCl(){return s.N$JNl}get N$iCl(){return"exercise"}N$wrC(t,i,s){super.init()
let l=b.N$Wt.N$0rt(t)
e.assert(l)
l.handleCommand=(t,e)=>{this.N$ksC(t,e)}
setInterval(()=>{Date.now()>=l.nextTick&&l.sendTick()},100)
this.#E=l
this.#Rt=i
this.#Xt=s
let n=this.sendRequest(1e3)
let r=this.sendRequest(1006)
let o=this.sendRequest(1007)
this.title=n
this.N$LsC(r,o)
d.N$Wt.N$fLl("ModalSessionDidEndNotification",()=>{this.N$AsC()})}N$LsC(e,i){if(e==1)this.#St=new t.$.N$ydC(t.n,"N$OsC",this,e)
else if(e==2)this.#St=new t.$.N$bdC(t.n,"N$OsC",this,e)
else if(e==3)this.#St=new t.$.N$wdC(t.n,"N$OsC",this,e)
else if(e==4)this.#St=new t.$.N$EdC(t.n,"N$OsC",this,e)
else{if(e!=5)throw new Error(`$D$Ke$${e}`)
{let i=new t.$.N$EdC(t.n,"N$OsC",this,e)
i.N$MsC=true
this.#St=i}}if(i==1)this.#Tt=new t.$.N$SdC(t.n,"N$DsC",this,i)
else if(i==2)this.#Tt=new t.$.N$xdC(t.n,"N$DsC",this,i)
else if(i==3)this.#Tt=new t.$.N$TdC(t.n,"N$DsC",this,i)
else{if(i!=4)throw new Error(`$D$Le$${i}`)
this.#Tt=new t.$.N$NdC(t.n,"N$DsC",this,i)}}N$DMl(){super.N$DMl()
let e=this.view
let l=t.$.N$edC.N$Wt
this.#g=new V(t.n,"N$rCl","_y7l")
this.#_t=new V(t.n,"N$rCl","_b7l")
e.N$GNl(this.#g)
e.N$GNl(this.#_t)
this.#Ht=new t.$.N$CdC
this.#Ht.N$PsC=l.N$PsC
this.#g.N$GNl(this.#St.view)
this.#St.view.N$tCl("_w7l")
this.#_t.N$GNl(this.#Tt.view)
this.#Tt.view.N$tCl("_w7l")
if(!s.N$JNl){this.#qt=i.create("div",{class:"_x7l"})
i.prepend(document.body,this.#qt)
this.N$HsC()}s.N$Wt.N$fCl(this)
e.frame=new y
e.N$rMl()
this.#Dt=true
setTimeout(()=>{this.N$BsC()},s.N$JNl?300:1e3)}N$oCl(e){let i=this.sendRequest(1004)
s.N$Wt
let l=t.$.N$edC.N$Wt
e.N$LDl("/exercises")
e.N$yDl=0
if(i==0){e.N$ADl(4,()=>{this.N$jsC()})
l.N$FsC&&setTimeout(()=>{this.N$IsC()},250)}i!=2&&e.N$ADl(3,()=>{this.N$diC()})}start(){super.start()
let e=s.N$Wt.N$lCl
e==2?n.N$CNl():e==1&&(m.N$BDl()?n.N$rkl("width=616,user-scalable=no"):n.N$rkl("width=616"))
if(m.N$BDl()){let i=this.sendRequest(1200)
new m(t.n,"N$jDl","Open Exercise in Tenuto",i,()=>{e==1&&n.N$rkl("width=616")})}e!=2&&e!=0||(p.N$Wt.N$ctt=(t,e)=>{this.N$qsC(t,e)})
this.N$RsC()
this.sendAction(3e3)
this.#St.N$UsC()
this.#Tt.N$UsC()
i.listen(document,"keydown",t=>{this.N$zsC(t)})
i.listen(document,"keyup",t=>{this.N$zsC(t)})
i.listen(window,"unload",t=>{this.N$aDl()})
i.listen(document,"copy",t=>{this.N$WsC(t)})
this.N$XsC(true)
this.N$kNl()}N$kNl(){this.view.N$rMl()}N$GMl(){super.N$GMl()
let t=s.N$JNl
let e=0
let i=this.N$VsC()
let l=i?this.#vt:null
let n=this.view
let r=new y(0,0,Math.max(document.documentElement.clientWidth,window.innerWidth||0),Math.max(document.documentElement.clientHeight,window.innerHeight||0))
t&&(e=r.height<420?32:44)
let o={["input-frame"]:r,["top-length"]:e,["is-tenuto"]:t,["wants-bottom-area"]:i}
this.#St.N$JsC(o)
this.#Tt.N$JsC(o)
let $=this.N$KsC(1008,o)
let h=$["output-size"]
let N=$["content-frame"]
let a=$["dashboard-frame"]
let u=$["bottom-area"]
let c=$["top-bar-has-customize"]
let C=s.N$Wt
let d=C.N$INl
if(t)n.frame=h.N$t()
else{n.frame=h.N$t()
n.style.position="relative"}this.#St.N$QsC($)
this.#Tt.N$QsC($)
this.#g.frame=N
this.#_t.frame=a
if(d){let t=d.N$kDl(4)
if(t){t.N$Q2=!c
d.N$rMl()}d.N$SDl=320
d.N$wDl=this.#Ht}u&&l&&(l.frame=u)
this.#xt&&(this.#xt.view.frame=n.N$COl)
this.#It&&(this.#It.view.frame=n.N$COl)
t||C.N$cCl()}N$VsC(){let e=t.$.N$edC.N$Wt
let i=window.top!=window
let l=this.#e!=0
if(s.N$JNl||i||l)return false
if(e.N$yrC)return true
return false}N$RsC(){let e=t.$.N$edC.N$Wt
let i=this.N$VsC()
let s=i&&e.N$yrC
if(s&&!this.#vt){this.#vt=new t.$.N$kdC(t.n,"N$GsC",this)
this.view.N$vMl(this.#vt,this.#_t)}else if(!s&&this.#vt){this.#vt.N$4Ol()
this.#vt=null}}N$YsC(e){let i=t.$.N$edC.N$Wt.N$PsC
i||(i=this.#e!=0&&this.#Mt)
this.#Ht.N$PsC=i}N$ZsC(t){this.N$0sC(true,"background")
this.N$5sC(false)}N$1sC(t){this.N$0sC(false,"background")
this.N$5sC(false)}N$0sC(t,e){if(!e)return
this.N$6sC(3010,{["pause"]:t,["name"]:e})}N$5sC(t){}get N$sDl(){return this.#Xt}N$06(e){super.N$06(e)
let i=t.$.N$edC.N$Wt
let s=i.N$grC
this.#Yt=i.N$PsC
this.N$6sC(3001,{["state"]:e||{},["remembers"]:s,["path"]:this.#Rt})
if(this.sendRequest(1013)){this.#St.N$06(e)
this.#Tt.N$06(e)}}N$u9(i){super.N$u9(i)
if(t.$.N$edC.N$Wt.N$grC){let t=this.sendRequest(1003)
e.each(t,(e,s)=>{i[s]=t[s]})
if(this.#Ot==0){this.#St.N$u9(i)
this.#Tt.N$u9(i)}}}N$zsC(e){let i=e.type=="keydown"
i&&(this.#Vt=e.altKey&&e.shiftKey)
if(e.ctrlKey||e.metaKey||e.altKey)return
if(!t.$.N$edC.N$Wt.N$brC)return
let s=N.N$pkl(e.keyCode)
let l=false
if(i){l=this.#Gt.has(e.keyCode)
this.#Gt.add(e.keyCode)}else this.#Gt.delete(e.keyCode)
let n=false
if(this.#Qt){n=this.#Qt.N$sqv(e)
if(n&&s!="Escape")return}if(!n&&i)if(s=="N"&&e.shiftKey){if(this.#e==0){!!l||this.sendAction(3005)
n=true}}else if(s=="R"&&e.shiftKey){if(this.#e==0){l||this.sendAction(3006)
n=true}}else if(s=="P"&&e.shiftKey){if(this.#e==0){l||this.N$3sC(4)
n=true}}else if(s=="Escape"){l||this.N$3sC(0)
n=true}n||(n=this.#St.N$sqv(e))
n||(n=this.#Tt.N$sqv(e))
if(n){e.stopPropagation()
e.preventDefault()}}N$WsC(t){let e=this.#Qt?.N$inC(t)??false
if(e){t.stopPropagation()
t.preventDefault()}}N$BsC(){this.#Dt=false
this.N$XsC(true)}N$XsC(t){let e=false
let i=this.#Dt||e||this.#Jt||this.#Kt||this.#At!=0
let l=s.N$Wt.N$INl
l&&(l.N$TDl=!i)}N$qsC(e,i){if(this.#At!=0||this.#e!=0)return
let s=i?1:0
let l=this.#Ot
let n=new t.$.N$LdC(t.n,"N$7sC",this,e,s)
if(l==2)n.N$2sC("Skip Question",3005)
else if(l==0){n.N$2sC("Reveal Answer",3006)
n.N$9sC()
n.N$2sC("Skip Question",3005)}else n.N$2sC("Next Question",3005)
this.#jt=n
n.N$ekl(true)}N$8sC(t,e){e==3006?this.sendAction(3006):e==3005&&this.sendAction(3005)
if(this.#jt){this.#jt.N$7Pl(true)
this.#jt.delegate=null
this.#jt=null}}N$4sC(t){if(this.#jt){this.#jt.delegate=null
this.#jt=null}}N$eoC(t){e.assert(this.#te==null)
let i=new M
i.N$MDl=()=>{this.N$RsC()
this.N$3sC(0)}
this.#te=i
i.N$ekl(t)}N$toC(t){if(this.#te){this.#te.N$7Pl(t)
this.#te.N$MDl=null
this.#te=null}}N$3sC(e){let i=this.#At
let s=true
function l(t){return t==3||t==2}function n(t){return t==4||t==5||t==6}i==e&&(l(e)||n(e))&&(e=0)
l(i)&&l(e)&&(s=false)
n(i)&&n(e)&&(s=false)
e==2&&(t.$.N$edC.N$Wt.N$FsC=false)
this.N$noC()
this.N$roC(s)
this.N$ioC(s)
this.N$soC(s)
this.N$toC(s)
e==3?this.N$ooC(s):e==2?this.N$uoC(s):e==4?this.N$aoC("default",s):e==5?this.N$aoC("last",s):e==6?this.N$aoC("high",s):e==7&&this.N$eoC(s)
this.#At=e
this.N$XsC(s)}N$qPl(t){if(t==this.#rt){e.assert(this.#bt)
t.N$5Pl=new v(268,this.#bt.N$foC)}}N$RPl(t){this.N$3sC(0)}N$diC(){this.N$3sC(3)}N$ooC(i){e.assert(this.#rt==null)
e.assert(this.#bt==null)
let l=t.$.N$edC.N$Wt
let n=l.N$PsC
let r=s.N$Wt.N$INl?.N$kDl(3)
e.assert(r)
let o=new t.$.N$AdC
if(this.#e!=0){this.#e>=6&&o.N$loC(8)
this.#e>=1&&this.#e<6&&o.N$loC(2)}else{o.N$loC(1)
n?o.N$loC(4):o.N$loC(3)
let t=this.#Ot
t==2?o.N$loC(6):t==0?o.N$loC(5):o.N$loC(7)
o.N$loC(9)}o.N$loC(12)
this.#Vt&&o.N$loC(13)
o.N$coC()
o.N$hoC=t=>{this.N$poC(t)}
this.#bt=o
let $=new f(t.n,"N$6Pl",this,o,r)
$.N$GPl=true
this.#rt=$
$.N$ekl(i)}N$roC(t){if(this.#rt){this.#rt.N$7Pl(t)
this.#rt=null}if(this.#bt){this.#bt.N$hoC=null
this.#bt=null}}N$poC(e){let i=0
if(e==9)i=4
else if(e==1||e==2){this.N$6sC(3004,null)
this.#xt&&this.N$doC()}else if(e==3||e==4){let e=t.$.N$edC.N$Wt
e.N$PsC=!e.N$PsC
this.N$YsC(true)}else if(e==5)this.sendAction(3006)
else if(e==6||e==7)this.sendAction(3005)
else if(e==8)this.N$voC()
else if(e==12)i=7
else if(e==13){s.N$Wt.N$0Nl("Debug Report",null,null)
alert("Report Sent")}this.N$3sC(i)}N$jsC(){this.N$3sC(2)}N$uoC(i){e.assert(this.#Lt==null)
if(!this.#Wt){this.#Wt=new w(t.n,"N$BnC",this.#E,null)
this.#Wt.title="Customize"
this.#Wt.view}if(!this.#Ut){this.#Ut=new C(t.n,"N$6Ml",this.#Wt)
this.#Ut.view}if(!this.#Lt){let i=s.N$Wt.N$INl?.N$kDl(4)
e.assert(i)
this.#Lt=new f(t.n,"N$6Pl",this,this.#Ut,i)}if(this.#Zt){this.#Ut.N$nDl(false)
this.#Zt=false}this.#Lt.N$ekl(i)}N$ioC(t){if(this.#Lt){this.#Lt.N$7Pl(t)
let e=this.sendRequest(1202)
this.sendAction(3003)
this.#Zt=e
this.#Lt=null}}N$IsC(){if(this.#kt)return
let i=s.N$Wt.N$INl?.N$kDl(4)
e.assert(i)
this.#kt=new t.$.N$OdC(t.n,"N$moC","Customize this exercise")
this.#kt.show()}N$noC(){if(this.#kt){this.#kt.N$goC()
this.#kt=null}}N$HsC(){if(!this.#qt)return
i.empty(this.#qt)
this.#qt.appendChild(i.create("div",{class:"_k7l"},"No Report Selected"))}N$aoC(i,s){e.assert(this.#Qt==null)
let l=new g(t.n,"N$nnC",this,i)
this.N$0sC(true,"progress-report")
l.N$ekl(s)
this.#Qt=l}N$soC(t){if(this.#Qt){this.#Qt.N$7Pl(t)
this.#Qt=null
this.N$0sC(false,"progress-report")
this.N$HsC()}}N$yoC(t,e){return this.N$KsC(1002,{["format"]:t,["identifier"]:e})}N$5tC(t){this.N$3sC(0)}N$1tC(t,e){return this.N$yoC(e,t.identifier)}N$0tC(e,i){t.$.N$edC.N$Wt.N$boC=i
this.N$6sC(3009,{["name"]:i,["identifier"]:e.identifier})}N$ZtC(t){return this.#qt}N$doC(){if(this.#e==0)return
let e=this.N$yoC(9,"high")
let i=this.N$yoC(9,"last")
let s=new t.$.N$MdC(t.n,"N$woC",e,"high")
let l=new t.$.N$MdC(t.n,"N$woC",i,"last")
this.#xt?.N$MtC(this.#e,s,l)}N$EoC(e){if(e>=1&&e<6){if(!this.#xt){this.#xt=new r
this.#xt.delegate=this}if(!this.#xt.N$NMl){this.N$WMl(this.#xt)
this.view.N$GNl(this.#xt.view)
this.#xt.N$KMl(this)
this.#xt.view?.N$TMl(this.view.N$COl)
this.#Kt=true}}else if(e==7){let t=!c.N$Pkl()
t&&setTimeout(()=>{this.N$voC()},0)}else if(e>=6){let t=this.#xt
this.#xt=null
t?.N$XMl(null)
t?.N$OtC(()=>{t?.view?.N$4Ol()
t?.N$QMl()})
this.#Kt=false}else if(e==0){this.#xt?.N$XMl(null)
this.#xt?.view?.N$4Ol()
this.#xt?.N$QMl()
this.#xt=null
this.#Kt=false}let i=null
let s=null
if(e!=0){let e=this.N$yoC(9,"high")
let l=this.N$yoC(9,"last")
i=new t.$.N$MdC(t.n,"N$woC",e,"high")
s=new t.$.N$MdC(t.n,"N$woC",l,"last")}if(this.#xt){this.#e==7&&this.#xt.N$MtC(7,null,null)
this.#xt.N$MtC(e,i,s)}this.#e=e
this.N$XsC(true)
this.view.N$rMl()}N$3eC(t){this.N$6sC(3012,null)}N$7eC(t,e){e=="high"?this.N$3sC(6):e=="last"&&this.N$3sC(5)}N$voC(){this.N$6sC(3013,null)}N$AsC(){c.N$Pkl()||this.#e==7&&this.N$voC()}N$DCl(t){let e=t.state
let i=t.N$vt
let s=e==5
let l=false;(s&&!this.#Et||!s&&this.#Et)&&(l=true)
l&&setTimeout(()=>{this.N$6sC(3011,{["playing"]:s,["sequence-id"]:i})
s||i!=this.#zt||this.sendAction(3005)},0)
this.#Et=s}N$PCl(t,e,i){this.#St.N$SoC(e,i)}sendRequest(t){return this.#E.sendRequest(t,null)}N$KsC(t,e){return this.#E.sendRequest(t,e)}sendAction(t){this.#E.sendAction(t,null)}N$6sC(t,e){this.#E.sendAction(t,e)}N$xoC(){this.#Ft&&clearTimeout(this.#Ft)
this.#Ft=setTimeout(()=>{this.N$aDl()
this.#Ft=0},0)}N$ToC(e){let i=e["status"]
let s=e["duration"]
let l=i==1||i==2
if(l){if(!this.#Bt){let e=new o(t.n,"N$rCl","_j7l")
e.action=()=>{this.#St.N$NoC()
this.#Tt.N$NoC()
this.sendAction(3005)}
this.#Bt=e}this.#_t.N$GNl(this.#Bt)}else l||this.#Bt?.N$4Ol()
this.#Ot=i
if(this.#Pt){clearTimeout(this.#Pt)
this.#Pt=0}i==1&&s!=1/0&&(this.#Pt=setTimeout(()=>{this.sendAction(3007)},s*1e3))
if(i!=1){this.#yt?.stop()
this.#zt=0}}N$CoC(t){let e=t["status"]
if(e==0){this.#It?.N$XMl(null)
this.#It?.view?.N$4Ol()
this.#It?.N$QMl()
this.#It=null
this.#Jt=false}else{this.#It||(this.#It=new $)
if(!this.#It.N$NMl){this.N$WMl(this.#It)
this.view.N$GNl(this.#It.view)
this.#It.N$KMl(this)
this.#It.view.frame=this.view.N$COl
this.#Jt=true}this.#It.N$HtC=e}}N$koC(t){let e=t["status"]
t["question-limit"]
let i=t["time-limit"]
this.#Mt=e>0&&i>0
this.N$EoC(e)
this.N$YsC(false)
this.N$RsC()}N$LoC(e){let i=e["instrument"]
if(!this.#yt){this.#yt=new l
this.#yt.addListener(this)
this.#St instanceof t.$.N$EdC&&(this.#St.N$6iC=this.#yt)}this.#yt.N$6Cl(i)}N$AoC(e){let i=e["sequence"]
let s=new u(t.n,"N$Q",i)
this.#yt?.N$3Cl(s)}N$OoC(t){let e=t["title"]
let i=t["message"]||""
s.N$Wt.N$0Nl(e,i,null)}N$MoC(t){let e=t["sequence-id"]
e&&(this.#zt=e)}N$DoC(t){if(this.#e>=1&&this.#e<6)return
let e=t["correct"]
let i=t["total"]
let l=t["question-count"]
let n=t["question-limit"]
this.#Ht.N$PoC(e,i,l,n)
s.N$Wt.N$3Nl()
i>0&&this.N$noC()}N$HoC(t){let e=t["seconds"]
this.#Ht.N$BoC=h.N$r2(e)}N$ksC(t,e){t==2e3?this.N$xoC():t==2001?this.N$ToC(e):t==2019?this.N$koC(e):t==2004?this.N$CoC(e):t==2014?this.N$MoC(e):t==2002?this.N$DoC(e):t==2003?this.N$HoC(e):t==2017?this.N$LoC(e):t==2018?this.N$AoC(e):t==2022&&this.N$OoC(e)
this.#St.N$ksC(t,e)
this.#Tt.N$ksC(t,e)}}t.$.N$idC=x})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$ijl,s=t.$.N$hjl,l=t.$.N$gFl,n=(t.$.N$9it,t.$.N$cjl,t.$.N$sdC,t.$.N$ljl)
class r extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$DdC",["N$kkl",this.#g])}#g
static get N$eMl(){return"_q7l"}get title(){return"Error"}N$DMl(){super.N$DMl()
this.#g=new n(t.n,"N$rCl","_z7l")
this.view.N$GNl(this.#g)}N$oCl(t){t.N$LDl("/exercises")
t.N$yDl=0}start(){super.start()
s.N$ENl?s.N$CNl():s.N$xNl&&s.N$rkl("width=616")
let t=window.TenutoBridge.getRegistryInfo(window.location.href)
t.prefix
let l=t.options
let n=l.toLowerCase().replaceAll("l","1").replaceAll("0","o").replaceAll("2","z").replaceAll("v","u")
let r=e.create("a",{class:"TypoWarner-mono",href:"/exercises/"+t.prefix+"/"+l})
let o=e.create("a",{class:"TypoWarner-mono",href:"https://www.musictheory.net/exercises/"+t.prefix+"/"+n})
i.N$Wt.N$0Nl("Exercise URL Typo",l+" -> "+n,null)
e.append(r,"www.musictheory.net/exercises/"+t.prefix+"/")
e.append(o,"www.musictheory.net/exercises/"+t.prefix+"/")
if(l.length==n.length)for(let t=0;t<l.length;t++){let i=l[t]
let s=n[t]
let $=e.create("span",{},i)
let h=e.create("span",{},s)
if(i!=s){$.classList.add("_e8l")
h.classList.add("_t8l")}e.append(r,$)
e.append(o,h)}else{e.append(r,l)
e.append(o,n)}e.append(this.#g.N$ZOl,[e.create("p",{},"The specified web address contains an invalid letter or number:"),r,e.create("p",{},[e.create("span",{},"Please notify your teacher if you followed a link to this web address."),e.create("br"),e.create("span",{},"The corrected address is:")]),o])}}t.$.N$rdC=r})();(function(){"use strict"
const e=t.$.N$5st
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$PdC",["N$83",this.#ee,"N$A6",this.#U,"elapsedTime",this.#ie,"N$joC",this.#se,"N$btt",this.#X,"N$M6",this.#tt,"N$Z2",this.#le,"N$02",this.#ne])}#se
get N$joC(){return this.#se}#ee
get N$83(){return this.#ee}#U
get N$A6(){return this.#U}#tt
get N$M6(){return this.#tt}#ie
get elapsedTime(){return this.#ie}#le
get N$Z2(){return this.#le}#ne
get N$02(){return this.#ne}#X
get N$btt(){return this.#X}N$woC(t,e){this.#se=e
this.#X=t["name"]||null
this.#le=t["code"]||null
this.#ne=t["url"]||null
this.#ee=t["uuid"]||null
this.#U=t["correct"]||0
this.#tt=t["total"]||0
this.#ie=t["elapsed"]||0}get N$qoC(){return this.#U+"/"+this.#tt}get N$RoC(){return(this.#tt>0?Math.round(this.#U/this.#tt*100):0)+"%"}get N$UoC(){return e.N$r2(this.#ie)}get N$NtC(){return this.#tt==0&&this.#ie==0}}t.$.N$MdC=i})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$ijl
t.$.N$Ojl
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$HdC",["N$FsC",this.#re,"N$grC",this.#oe,"N$boC",this.#$e,"N$yrC",this.#he,"N$PsC",this.#Ne,"N$brC",this.#ae])}#Ne
get N$PsC(){return this.#Ne}#oe
get N$grC(){return this.#oe}#he
get N$yrC(){return this.#he}#ae
get N$brC(){return this.#ae}#re
get N$FsC(){return this.#re}#$e
get N$boC(){return this.#$e}static#ue=null
static get N$Wt(){this.#ue||(this.#ue=new this)
return this.#ue}init(){let t={timer:false,score:true,buttons:false,keyboard:true,customizeHint:true,savedName:null}
i.N$Wt.N$lCl==1&&(t["buttons"]=true)
t=Object.assign(t,e.store.enabled&&e.store.get("exercises"))
this.#Ne=t["timer"]
this.#oe=t["score"]
this.#he=t["buttons"]
this.#ae=t["keyboard"]
this.#$e=t["savedName"]
this.#re=t["customizeHint"]}N$QoC(){if(e.store.enabled)try{e.store.set("exercises",{timer:this.#Ne,score:this.#oe,savedName:this.#$e,buttons:this.#he,keyboard:this.#ae,customizeHint:this.#re})}catch(t){console.log(t)}}set N$PsC(t){if(this.#Ne!=t){this.#Ne=t
this.N$QoC()}}set N$grC(t){if(this.#oe!=t){this.#oe=t
this.N$QoC()}}set N$yrC(t){if(this.#he!=t){this.#he=t
this.N$QoC()}}set N$brC(t){if(this.#ae!=t){this.#ae=t
this.N$QoC()}}set N$FsC(t){if(this.#re!=t){this.#re=t
this.N$QoC()}}set N$boC(t){if(this.#$e!=t){this.#$e=t
this.N$QoC()}}}t.$.N$edC=s})();(function(){"use strict"
t.$.N$QpC,t.$.N$ddC,t.$.N$xot,t.$.N$Not,t.$.N$GpC,t.$.N$idC,t.$.N$tn,t.$.N$ljl
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$jdC",["N$GoC",this.#ce,"N$8kl",this.#Ce])}#Ce
get N$8kl(){return this.#Ce}#ce=false
set N$GoC(e){this.#ce=e
t.gs("N$GoC",e)}get N$GoC(){return this.#ce}N$MMl(t){this.#Ce=t}[t.p](){this.N$DMl()}N$DMl(){}N$UsC(){}N$u9(t){}N$06(t){}N$sqv(t){return false}N$ksC(t,e){}sendRequest(t){return this.#Ce.sendRequest(t)}N$KsC(t,e){return this.#Ce.N$KsC(t,e)}sendAction(t){this.#Ce.sendAction(t)}N$6sC(t,e){this.#Ce.N$6sC(t,e)}N$JsC(t){}N$QsC(t){}get view(){throw new Error("$D$Me$")}N$NoC(){}}t.$.N$BdC=e
class i extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$IdC",["N$p7",this.#de])}#de
get N$p7(){return this.#de}N$OsC(t,e){super.N$MMl(t)
this.#de=e}N$JsC(t){super.N$JsC(t)
t["content-module-type"]=this.N$p7}N$SoC(t,e){}}t.$.N$FdC=i
class s extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$RdC",["N$d7",this.#pe])}#pe
get N$d7(){return this.#pe}N$DsC(t,e){super.N$MMl(t)
this.#pe=e}N$JsC(t){super.N$JsC(t)
t["dashboard-module-type"]=this.#pe}}t.$.N$qdC=s})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$ijl,l=t.$.N$hjl,n=(t.$.N$QpC,t.$.N$UdC,t.$.N$zdC,t.$.N$WdC,t.$.N$ddC,t.$.N$qdC),r=(t.$.N$Cot,t.$.N$Ejl),o=(t.$.N$xjl,t.$.N$kjl),$=(t.$.N$4t,t.$.N$ljl)
const h="button-state"
class N extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$XdC",["N$3oC",this.#fe,"N$ZMl",this.#ge,"buttons",this.#we,"N$JDl",this.#ft,"grid",this.#me,"N$2oC",this.#be,"N$iuC",this.#ye,"N$1oC",this.#ve,"N$euC",this.#Ve,"N$nuC",this.#Me,"N$8oC",this.#xe])}#ft
#me
#ve=null
#we=[]
get buttons(){return this.#we}#fe=[]
#be=new Map
#xe=new Map
#Ve=new Map
#Me=new Set
#ye=null
#ge=0
N$DMl(){super.N$DMl()
this.#me=new r
this.#me.padding=4
this.#ft=new $(t.n,"N$rCl","_n8l")
this.N$ouC()}N$06(t){super.N$06(t)
this.#ve=t[h]}N$u9(t){let e=null
for(let t of this.#fe){let i=t.N$uuC
if(i){let s=t.tag
e||(e={})
e[s]=i}}e&&(t[h]=e)}N$UsC(){if(this.#ve){for(let t of this.#we){let e=t.tag
let i=this.#ve[e]
i&&(t.N$uuC=i)}this.#ve=null}}get view(){return this.#ft}N$JsC(t){super.N$JsC(t)
t["dashboard-button-layouts"]=this.#ye}N$QsC(t){let e=t["dashboard-frame"]
let i=e.N$t()
let s=i.N$t()
this.#ft.frame=i
this.#me.N$akl(s)}N$NoC(){i.stop(this.#ge)
this.#ge=0
for(let t of this.#fe)t.N$NoC()}N$sqv(t){if(l.N$xNl)return false
let e=t.type=="keydown"
let i=o.N$pkl(t.keyCode)
let s=false
if(o.N$dkl(t.keyCode)){this.#Me.delete(i)
e&&this.#Me.add(i)
let t=Array.from(this.#Me).at(-1)??null
let l=t?this.#Ve.get(t):[]
if(l?.length)for(let t of this.#we){let e=l.includes(t)
t.N$auC=e}s=true}else if(e){let t=null
let e=Array.from(this.#Me).at(-1)??null
t=e?this.#be.get(e+" "+i)??null:this.#be.get(i)??null
if(t?.N$9Q){t.N$sBl()
s=true}}return s}N$fuC(t){let i=this.#fe.map(t=>t.tag)
let l=JSON.stringify(e.inspect(i))
s.N$Wt.N$0Nl("All Buttons Disabled",l,null)}N$ouC(){this.#we=[]
this.#fe=[]
this.#be=new Map
this.#xe=new Map
this.#Ve=new Map
this.#ft.N$hMl()
this.#me.N$fkl()}N$luC(){let t=this.#fe.filter(t=>t.N$cuC)
let e=t.map(t=>t.N$Bkl)
i.stop(this.#ge)
this.#ge=i.animate(500,t=>{let s=1-i.easeInOut(t)*.5
for(let t of e)t.style.opacity=String(s)})}N$huC(e){let i=e["tag"]
let s=e["title"]
let l=e["shortcut"]
let n=e["active"]
let r=new t.$.N$VdC
r.N$puC(s,2)
r.tag=i
r.action=()=>{this.N$8kl.N$6sC(3008,{["tag"]:i})}
n?this.#fe.push(r):r.N$duC()
this.#xe.set(i,r)
this.#we.push(r)
if(l){let t=l.split(" ")
if(t.length>1){let e=t[0]
this.#Ve.has(e)?this.#Ve.get(e).push(r):this.#Ve.set(e,[r])}this.#be.set(l,r)}return r}N$vuC(i,s,l){let n=new Map
for(let t=0,e=i.length;t<e;t++){let e=i[t]
n.set(e.tag,e)}let o=new r
o.padding=4
e.each(s["default"],i=>{o.N$lkl()
e.each(i,e=>{let i=o.N$ckl()
let s=e!==null?n.get(e):null
if(s){let e=null
if(s["textOnly"]){e=new $(t.n,"N$rCl","_r8l")
e.textContent=s.title}else e=this.N$huC(s)
i.view=e
this.#ft.N$GNl(e)}})})
this.#me=o}N$muC(t){let e=t["buttons"]
let i=t["layouts"]
let s=t["options"]
this.#ye=i
this.N$ouC()
this.N$vuC(e,i,s)}N$guC(){i.stop(this.#ge)
this.#ge=0
for(let t of this.#fe){t.N$9Q=true
t.reset()
t.N$Bkl.style.opacity=String(1)}}N$MoC(i){let s=!!i["correct"]
let l=!!i["reference"]
let n=i["duration"]
let r=i["intent"]
let o=i["object"]
n===void 0&&(n=t.$.N$VdC.N$yuC)
e.each(o,t=>{let e=this.#xe.get(t)
if(!e)return
if(l)e.N$buC(n)
else if(r==1)s?e.N$wuC(n):e.N$EuC(n)
else if(s)e.N$SuC()
else{e.N$xuC()
e.N$9Q=false}})
this.#fe.every(t=>!t.N$9Q)&&this.N$fuC("All Buttons Disabled")
if(r==1&&s)for(let t of this.#fe)t.N$TuC(n)
else r==2&&this.N$luC()}N$NuC(t){let i=t["object"]
let s=[]
e.each(i,t=>{let e=this.#xe.get(t)
e&&this.#fe.includes(e)&&s.push(e)})
e.each(s,t=>{t.N$SuC()})
for(let t of this.#fe)e.includes(s,t)||t&&(t.N$9Q=false)
this.N$luC()}N$ksC(t,e){t==2005?this.N$muC(e):t==2015?this.N$guC():t==2014?this.N$MoC(e):t==2016?this.N$NuC(e):super.N$ksC(t,e)}}t.$.N$SdC=N})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$ijl,l=(t.$.N$Zjl,t.$.N$vjl,t.$.N$pdC,t.$.N$hjl),n=(t.$.N$tUv,t.$.N$9Fl),r=t.$.N$wFl,o=(t.$.N$ddC,t.$.N$FdC),$=(t.$.N$JdC,t.$.N$Fjl),h=t.$.N$kjl,N=t.$.N$pn,a=(t.$.N$8jl,t.$.N$sFl),u=t.$.N$ljl,c=t.$.N$4t
class C extends o{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$KdC",["N$6iC",this.#yt,"N$JDl",this.#ft,"N$HuC",this.#Se,"N$DuC",this.#ke,"N$MsC",this.#Le,"N$OuC",this.#Be,"N$CuC",this.#Te,"N$9nt",this.#_e,"N$LuC",this.#Ie])}#ft
#Te
#Ie=null
#Be=null
#_e=null
#ke=0
#Se=0
#yt=null
get N$6iC(){return this.#yt}#Le=false
set N$MsC(e){this.#Le=e
t.gs("N$MsC",e)}get N$MsC(){return this.#Le}N$DMl(){super.N$DMl()
this.#ft=new u(t.n,"N$rCl","_i8l")
this.#Te=new d(t.n,"N$FuC",this)
this.#ft.N$GNl(this.#Te)}get view(){return this.#ft}N$QsC(t){let i=s.N$JNl
let l=this.#ft
let n=this.#Te
let r=this.#Ie
let o=t["content-frame"].N$t()
l.frame=o
let $=t["content-corner-radius"]
let h=t["audio-player-plan"]
let N=64
let a=new c
let u=new c
let C=new c
if(h==1)a=l.N$COl
else if(h==2){e.rect.bisectVertical(a,u,l.N$COl,i?2:4)
C=new c(a.x,a.N$r,a.width,1)}else if(h==3){e.rect.bisectHorizontal(a,u,l.N$COl,2)
C=new c(a.N$n,a.y,2,a.height)}let d=(r?.N$IuC??0)+16
d>N&&(N=d)
n.frame=a
n.N$yIv=$
n.N$quC=N
if(r){r.frame=u
r.N$yIv=$
r.N$quC=N}}N$sqv(t){if(l.N$xNl)return false
let e=h.N$pkl(t.keyCode)
t.type=="keydown"&&e=="Space"&&(t.shiftKey?this.#_e&&this.#yt?.N$3Cl(this.#_e):this.#Be?this.#yt?.N$3Cl(this.#Be):this.#yt?.N$1Cl())
return false}N$RuC(t){if(t==3&&this.#Se)return
this.#Se=t
let e=""
t==2?e="The exercise could not load because a firewall or filter<br>blocked the audio file.":t==3?e="The exercise could not load because the audio file download was interrupted.":t==6?e="The exercise could not load because your web browser could not decode the audio file.":t==7?e="The exercise could not load because the audio file download was corrupted.":t==8?e="The exercise could not load because the Web Audio API is blocked or disabled.":t==9?e="The exercise could not load because WebAssembly is blocked or disabled.":t&&(e="The exercise could not load because the audio system encountered an error.")
this.#Te.N$UuC(t,e)
this.#Ie?.N$UuC(t,null)}N$zuC(t){let e=null
t==this.#Te?e=this.#Be:t==this.#Ie&&(e=this.#_e)
e?this.#yt?.N$3Cl(e):this.#yt?.N$1Cl()}N$DCl(t){let e=t.state
let i=e>=4
i&&this.N$RuC(0)
let l=this.#Te
let n=this.#Ie
let r=t.error
this.N$RuC(r)
if(!s.N$JNl)if(e==3){let e=t.N$KCl
l.N$WuC(true,e)
n?.N$WuC(true,0)}else if(this.#ke==3){l.N$WuC(false,0)
n?.N$WuC(false,0)}if(this.#ke!=5&&e==5){let e=this.#Be
let i=this.#_e
e&&e.N$vt!=t.N$vt?i?.N$vt==t.N$vt&&n?.N$XuC(t.duration):l.N$XuC(t.duration)}this.#ke=e}N$VuC(e){let i=e["reference-label"]
let s=e["question-sequence"]
let l=e["reference-sequence"]
if(!this.#Ie){this.#Ie=new d(t.n,"N$FuC",this)
this.#ft.N$GNl(this.#Ie)}this.#Be=new N(t.n,"N$Q",s)
this.#_e=l?new N(t.n,"N$Q",l):null
let n=this.#_e!=null
let r=i?"?":null
n||(r=i=null)
this.#Te.N$JuC(i?"Question Note":null,r,true)
this.#Ie?.N$JuC(i?"Reference Note":null,i,!!this.#_e)}N$ksC(t,e){t==2009?this.N$VuC(e):super.N$ksC(t,e)}set N$6iC(t){if(this.#yt!=t){this.#yt=t
if(t){t.addListener(this)
this.N$DCl(t)}}}}t.$.N$EdC=C
class d extends u{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$GdC",["N$zDl",this.#t,"N$aaC",this.#Pe,"N$JFv",this.#Re,"N$yIv",this.#De,"error",this.#Ee,"N$raC",this.#Ge,"N$taC",this.#Ae,"N$quC",this.#je,"N$9Q",this.#qe,"N$saC",this.#Qe,"N$KCl",this.#Oe,"N$5uC",this.#Fe,"N$KuC",this.#He,"N$ZuC",this.#ze,"N$GuC",this.#We,"N$4uC",this.#Ue,"N$9uC",this.#Ze,"N$IuC",this.#Ke,"N$7uC",this.#Je,"N$6uC",this.#Xe])}#Re
#He
#We
#ze
#Fe
#Xe
#Je=null
#Ze
#Ue=null
#Ae
#Ee=0
#Ge=null
#qe=true
#t=0
#Qe=false
get N$saC(){return this.#Qe}#Oe=0
get N$KCl(){return this.#Oe}#je=0
get N$quC(){return this.#je}#De=0
get N$yIv(){return this.#De}#Pe
set N$aaC(e){this.#Pe=e
t.gs("N$aaC",e)}get N$aaC(){return this.#Pe}#Ke=0
get N$IuC(){return this.#Ke}static get N$eMl(){return"_s8l"}N$FuC(t){super.init()
this.#Pe=t}N$sMl(){super.N$sMl()
this.#Re=new u(t.n,"N$rCl","_o8l")
this.#Xe=new u(t.n,"N$rCl","_u8l")
this.#Ze=new u(t.n,"N$rCl","_a8l")
this.#Ae=new u(t.n,"N$rCl","_f8l")
this.#Fe=new p
this.#He=new u(t.n,"N$rCl","_l8l")
this.#We=new n(t.n,"N$DBl",36)
this.#ze=new r(t.n,"N$rCl","_c8l")
this.#ze.action=()=>{this.#Pe.N$zuC(this)}
this.#He.N$GNl(this.#We)
this.N$GNl(this.#Re)
this.N$GNl(this.#He)
this.N$GNl(this.#Fe)
this.N$GNl(this.#Xe)
this.N$GNl(this.#Ze)
this.N$GNl(this.#ze)
this.N$caC()}N$EMl(){super.N$EMl()
let t=this.N$COl
e.assert(t)
let i=s.N$JNl
i||(t=t.inset(1,0))
let l=t.inset(this.#je,0)
let n=t.copy()
n.width=this.#je
n.left=t.left
let r=t.copy()
r.width=this.#je
r.right=t.right
let o=l.copy()
o.height=3
e.rect.centerVertical(o,t)
this.#Ue||(o.width+=Math.floor(this.#je/2))
let $=l.copy()
$.y=0
$.height=o.y
this.#Ae.frame=l
this.#He.frame=n
this.#Fe.frame=o
this.#Ze.frame=r
this.#Xe.frame=$
this.#ze.frame=t}N$caC(){this.#Re.style.borderRadius=this.#De+"px"}N$XuC(t){this.#Fe.N$XuC(t)
let e=this.#We.N$Bkl
i.stop(this.#t)
this.#t=i.animate(350,t=>{let s=0
s=t<.5?i.lerp(1,1.05,i.easeInOut(t*2)):i.lerp(1.05,1,i.easeInOut(2*(t-.5)))
i.transform(e,0,0,s,s)})}N$haC(){let t=this.#Ee!=0
this.N$Ikl("_h8l",!this.#qe)
this.#Xe.N$Q2=this.#Qe||t||!this.#Je
this.#Ze.N$Q2=this.#Qe||t||!this.#Ue
this.#ze.N$Q2=this.#Qe||t
this.#We.N$Q2=t||!this.#qe
this.#ze.N$9Q=this.#qe
this.#Fe.N$Q2=!this.#Qe&&(t||!this.#qe)
this.#We.style.opacity=String(this.#Qe?.25:1)
this.N$Ikl("_p8l",t)
this.N$rMl()}N$UuC(t,e){if(this.#Ee==t&&this.#Ge==e)return
this.#Ee=t
this.#Ge=e
this.#Ee?this.N$GNl(this.#Ae):this.#Ae.N$4Ol()
this.#Ae.N$bMl=e??""
this.N$haC()}N$WuC(t,e){this.#Qe=t
this.#Oe=e
this.#Fe.N$WuC(t,e)
this.N$haC()}N$JuC(t,e,s){if(this.#Je==t&&this.#Ue==e&&this.#qe==s)return
this.#Xe.textContent=t??""
let l=this.#Ze.N$ZOl
i.empty(l)
if(e){let t=$(e)
t.style.fontSize="16px"
t.style.visibility="hidden"
document.body.appendChild(t)
let s=t.offsetWidth
t.remove()
t.style.fontSize=""
t.style.visibility=""
this.#Ke=s
i.append(l,t)}else this.#Ke=0
this.#Je=t
this.#Ue=e
this.#qe=s
this.N$haC()}set N$yIv(t){if(this.#De!=t){this.#De=t
this.N$caC()}}set N$quC(t){if(this.#je!=t){this.#je=t
this.N$rMl()}}}t.$.N$QdC=d
class p extends u{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ZdC",["N$zDl",this.#t,"N$saC",this.#Qe,"N$sOl",this.#Ye,"N$KCl",this.#Oe,"opacity",this.#ti,"percent",this.#ei])}#Ye
#t=0
#ei=0
#ti=0
#Qe=false
get N$saC(){return this.#Qe}#Oe=0
get N$KCl(){return this.#Oe}N$sMl(){super.N$sMl()
let e=new a(t.n,"N$W6",t=>{this.N$vaC(t)})
this.N$wMl(e)
this.#Ye=e}N$vaC(t){let e=this.N$COl
if(!e)return
let s=e.copy()
let l=s.height/2
let n=this.#ei
this.#ti
let r=i.color(0,.25)
let o=i.color(0,this.#ti)
if(this.#Qe){if(!this.#Oe)return
n=this.#Oe
r=i.color(12105912,.5)
o=i.color(12105912,1)}s.width=Math.round(s.width*n)
t.beginPath()
t.N$zAl(e,l)
t.N$ZAl(r)
t.N$KAl(s)
t.beginPath()
t.N$UAl(e,l,0,l,0)
t.N$ZAl(o)}N$XuC(t){let e=t*1e3
let s=(e-250)/e
s<0&&(s=0)
i.stop(this.#t)
this.#t=i.animate(e,t=>{let e=1-(t-s)/(1-s)
e>1&&(e=1)
this.#ei=t
this.#ti=e
this.#Ye.N$EOl()
this.#Ye.N$lOl()})}N$WuC(t,e){this.#Qe=t
this.#Oe=e
this.#Ye.N$EOl()}}t.$.N$YdC=p})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$ijl,s=(t.$.N$ddC,t.$.N$FdC),l=(t.$.N$Cot,t.$.N$GpC,t.$.N$0dC,t.$.N$Pst),n=t.$.N$8Rv,r=t.$.N$ljl
class o extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$5dC",["N$JDl",this.#ft,"N$yaC",this.#ii,"N$maC",this.#si])}#ft
#si
get N$maC(){return this.#si}#ii=null
N$DMl(){super.N$DMl()
this.#ft=new r(t.n,"N$rCl","_d8l")
this.#si=new n
this.#ft.N$GNl(this.#si)}get view(){return this.#ft}N$QsC(t){let s=t["content-helper-width"]
let l=t["content-frame"].N$t()
this.#ft.frame=l
let n=this.#ft.N$COl
n=n.inset(t["content-inset-width"],0)
this.#ii={["width"]:n.width,["height"]:n.height,["scale"]:e.scaleFactor,["simple"]:!i.N$JNl,["helper-width"]:s}
this.#si.N$yIv=t["content-corner-radius"]
this.#si.frame=n
this.N$waC()}N$SoC(t,e){this.#si.N$VIv(1,e,t)}N$EaC(){this.#si.N$LIv=true}N$SaC(){this.#si.N$LIv=false}N$waC(){if(!this.#ii)return
let e=this.N$KsC(1010,this.#ii)
if(!e)return
let i=new l(t.n,"N$Q",e)
this.#si.N$QIv(i)}N$MoC(t){let e=t["duration"]
let i=t["intent"]
let s=t["correct"]
let l=t["sequence-id"]
s&&(e>0?l||this.#si.N$XIv(1,e):i==2&&this.#si.N$XIv(2,.5))}N$ksC(t,e){t==2012?this.N$waC():t==2014?this.N$MoC(e):super.N$ksC(t,e)}}t.$.N$wdC=o})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$hjl,l=(t.$.N$QpC,t.$.N$ddC,t.$.N$qdC),n=(t.$.N$Cot,t.$.N$kot,t.$.N$nUv),r=t.$.N$kjl,o=t.$.N$9it,$=t.$.N$4t,h=t.$.N$ljl
class N extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$1dC",["N$JDl",this.#ft,"N$xaC",this.#li,"N$B6",this.#Ot,"N$NaC",this.#ni,"N$kaC",this.#ri,"N$AaC",this.#oi])}#ft
#li
#ni
#ri
#Ot=0
#oi=0
N$DMl(){super.N$DMl()
let e=new h(t.n,"N$rCl","_v8l")
let i=new n
i.action=()=>{this.N$MaC()}
let s=new t.$.N$VdC
s.action=()=>{this.N$DaC()}
s.title="Submit Answer"
let l=new h(t.n,"N$rCl","_m8l")
let r=o.N$Wt.N$x5
l.textContent=r?"Tap for Next Question":"Click or Tap for Next Question"
e.N$GNl(i)
e.N$GNl(s)
this.#ft=e
this.#ni=i
this.#ri=s
this.#li=l}get view(){return this.#ft}N$QsC(t){let i=t["dashboard-frame"]
let s=i.N$t()
this.#ft.frame=s
this.#li.frame=s
let l=s.N$t()
let n=new $
let r=new $
e.rect.splitVertical(n,r,l,Math.round(l.height/3*2),4)
this.#ni.frame=n
this.#ri.frame=r}N$sqv(t){if(s.N$xNl)return false
if(t.type=="keydown"){let e=t.keyCode
if((r.N$dkl(e)||r.N$vkl(e))&&this.#ni.N$sqv(t))return true
let i=r.N$pkl(e)
if(i=="Enter"||i=="Return"||i=="Space"){if(this.#Ot==0){this.#ri.N$sBl()
return true}this.N$8kl.N$6sC(3007,null)}}return false}N$MaC(){this.N$6sC(3017,{["tag"]:this.#ni.N$bZ})}N$DaC(){this.#Ot==0?this.N$6sC(3008,{}):this.sendAction(3005)}N$ToC(t){let e=t["status"]
let i=e==2
let s=e==1
i?this.view.N$vMl(this.#li,this.#ft):this.#li.N$4Ol()
let l=!s&&!i
this.#ni.N$9Q=l
this.#ni.N$Q2=i
this.#ri.N$9Q=l
this.#ri.N$Q2=i
this.#Ot=e}N$PaC(t){let e=t["tag"]
this.#ni.N$bZ=e}N$guC(){this.#ri.reset()
if(this.#oi){i.stop(this.#oi)
this.#oi=0}i.transform(this.#ni.N$Bkl,0,0,1,1,1)}N$MoC(e){let s=e["duration"]
let l=e["correct"]
let n=e["intent"]
let r=this.#ri
l?n==1?s!==void 0?r.N$wuC(s):r.N$wuC(t.$.N$VdC.N$yuC):r.N$SuC():n==1||n==0?s!==void 0?r.N$EuC(s):r.N$EuC(.2):r.N$xuC()
i.stop(this.#oi)
this.#oi=0
if(n==2){let t=this.#ni.N$Bkl
this.#oi=i.animate(500,e=>{e=i.easeOut(e)
i.transform(t,0,0,1,1,i.lerp(1,.5,e))})}}N$ksC(t,e){t==2021?this.N$PaC(e):t==2015?this.N$guC():t==2001?this.N$ToC(e):t==2014?this.N$MoC(e):super.N$ksC(t,e)}}t.$.N$NdC=N})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$ijl,s=(t.$.N$ddC,t.$.N$FdC),l=(t.$.N$Cot,t.$.N$GpC,t.$.N$6dC,t.$.N$3dC,t.$.N$Sst),n=(t.$.N$lUv,t.$.N$cUv),r=t.$.N$ljl
class o extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$7dC",["N$JDl",this.#ft,"N$yaC",this.#ii,"N$HaC",this.#$i])}#ft
#$i
get N$HaC(){return this.#$i}#ii=null
N$DMl(){super.N$DMl()
this.#ft=new r(t.n,"N$rCl","_g8l")
let e=i.N$JNl?1:0
this.#$i=new n(t.n,"N$Pqv",e)
this.#ft.N$GNl(this.#$i)}get view(){return this.#ft}N$QsC(t){let s=t["content-frame"].N$t()
this.#ft.frame=s
let l=this.#ft.N$COl
l=l.inset(t["content-inset-width"],0)
let n=(this.N$GoC?1:0)|(i.N$JNl?0:4)
this.#ii={["width"]:l.width,["height"]:l.height,["scale"]:e.scaleFactor,["options"]:n}
this.#$i.frame=l
this.N$waC()}N$SoC(t,e){this.#$i.N$VIv(1,e,t)}N$EaC(){this.#$i.N$LIv=true}N$SaC(){this.#$i.N$LIv=false}N$waC(){if(!this.#ii)return
let e=this.N$KsC(1011,this.#ii)
if(!e)return
let i=new l(t.n,"N$Q",e)
this.#$i.N$QIv(i)}N$MoC(t){let e=t["duration"]
let i=t["intent"]
let s=t["correct"]
let l=t["sequence-id"]
s&&(e>0?l||this.#$i.N$XIv(1,e):i==2&&this.#$i.N$XIv(2,.5))}N$ksC(t,e){t==2011?this.N$waC():t==2014?this.N$MoC(e):super.N$ksC(t,e)}}t.$.N$bdC=o})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$ijl,l=(t.$.N$QpC,t.$.N$ddC,t.$.N$qdC),n=(t.$.N$Cot,t.$.N$GpC,t.$.N$iUv),r=(t.$.N$3dC,t.$.N$Sst),o=(t.$.N$fUv,t.$.N$lUv,t.$.N$Ljl),$=(t.$.N$an,t.$.N$on),h=t.$.N$LFl,N=t.$.N$mFl,a=t.$.N$NFl,u=(t.$.N$4t,t.$.N$9jl,t.$.N$ljl)
const c="incorrect-keys"
const C=.5
const d=.5
const p=.33
class f extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$2dC",["N$JDl",this.#ft,"N$XaC",this.#hi,"N$RaC",this.#Ni,"N$HaC",this.#$i,"N$JaC",this.#ai,"range",this.#ui,"N$zaC",this.#ci,"N$6tC",this.#k,"N$jaC",this.#Ci,"N$IaC",this.#di])}#ft
#$i
#k=null
#Ci=null
#di=null
#Ni=null
#ci=false
#hi=false
#ai=null
#ui=null
N$DMl(){super.N$DMl()
let e=new u(t.n,"N$rCl","_y8l")
o.N$Wt.addListener(this)
let l=new n(t.n,"N$Pqv",s.N$JNl?1:0)
l.N$Aqv=t=>{this.N$DaC(t)}
if(s.N$JNl){let t=new h
let s=new a
s.N$9Dl=1
s.color=i.color(0,1)
s.style.zIndex=String(100)
let n=new a
n.N$9Dl=2
n.color=i.color(0,1)
n.style.zIndex=String(100)
let r=new N
r.N$GNl(l)
r.N$rPl=()=>{this.N$QaC()}
e.N$GNl(t)
e.N$GNl(r)
e.N$GNl(s)
e.N$GNl(n)
this.#Ni=t
this.#k=r
this.#Ci=s
this.#di=n}else e.N$GNl(l)
this.#ft=e
this.#$i=l
this.N$GaC()}N$06(t){super.N$06(t)
this.#ai=t[c]}N$u9(t){t[c]=this.#$i.N$Wqv}N$UsC(){if(this.#ai){this.#$i.N$Wqv=this.#ai
this.#ai=null}}get view(){return this.#ft}N$JsC(t){super.N$JsC(t)
let e=this.#ui?.N$G??null
t["dashboard-keyboard-range"]=e}N$QsC(l){let n=l["dashboard-frame"]
let o=l["visible-white-key-count"]
this.#ft.frame=n.N$t()
this.#ft.N$COl
this.#ui
let $=3
let h=0
let N=0
if(s.N$JNl);else{let t=this.#ft.N$COl
e.assert(t)
h=t.width
N=t.height
$|=36}let a=this.#ui?.N$G??null
let u=this.N$KsC(1012,{["range"]:a,["visible-width"]:h,["visible-height"]:N,["visible-white-key-count"]:o,["scale"]:i.scaleFactor,["options"]:$})
this.#$i.N$QIv(new r(t.n,"N$Q",u))
if(s.N$JNl)if(this.#ui){let t=this.#$i.N$Jqv
let e=t.N$t()
this.#$i.frame=e
this.#$i.style.position="relative"
this.N$QaC()}else this.#$i.frame=this.#ft.N$COl
else this.#$i.frame=this.#ft.N$COl}N$QaC(){if(!this.#k||!this.#Ni)return
let t=this.#k.N$uPl.x
let e=this.#k.frame.width
let i=this.#$i.frame.width
let s=this.#Ni
s.N$aPl=t
s.N$lPl=i
s.scrollWidth=e}N$GaC(){this.#Ni&&(this.#Ni.N$Q2=this.#ui==null)
this.#$i.N$Mqv=this.#ui!=null}N$YaC(t){let e=t?.map(t=>t%12)??[]
let i=new Set(e)
return this.#$i.N$frt.filter(t=>i.has(t%12))}N$ZaC(t,e,i,s,l){let n=this.#$i
this.#hi&&(t=this.N$YaC(t))
for(let i of t)n.N$zqv(i,e)
n.N$Vqv(s)
if(l)for(let t of n.N$frt)n.N$zqv(t,0)
for(let e of t)n.N$zqv(e,i)}N$gkl(t,e){if(this.#ci)return
if(!this.#ui){this.#hi=true
e%=12}let i=this.#$i.getState(e)
let s=i==0||i==1
if(s){this.N$ZaC([e],4,2,p,false)
this.N$DaC(e)}this.#ui||(this.#hi=false)}N$DaC(t){this.N$6sC(3008,{["tag"]:t})}N$0aC(e){let i=e["range"]
let s=i?new $(t.n,"N$Q",i):null
if(!(s==this.#ui||s?.N$e(this.#ui))){this.#ui=s
this.N$GaC()}}N$guC(){this.#ci=false
this.#$i.reset()}N$MoC(t){let e=!!t["correct"]
let i=!!t["reference"]
let s=t["duration"]
let l=t["object"]
let n=t["intent"]
if(i){s||(s=d)
this.N$ZaC(l,6,0,s,false)}else if(e){s||(s=d)
n==1?this.N$ZaC(l,5,0,s,true):this.N$ZaC(l,5,3,s,false)}else{s||(s=p)
n==1?this.N$ZaC(l,4,0,s,true):this.N$ZaC(l,4,2,s,false)}}N$NuC(t){let i=t["object"]
let s=[]
let l=[]
for(let t of this.#$i.N$frt)e.includes(i,t)?s.push(t):l.push(t)
for(let t of s)this.#$i.N$zqv(t,5)
this.#$i.N$Vqv(C)
for(let t of s)this.#$i.N$zqv(t,3)
for(let t of l)this.#$i.N$zqv(t,0)
e.first(s)
this.#ci=true}N$ksC(t,e){t==2007?this.N$0aC(e):t==2015?this.N$guC():t==2014?this.N$MoC(e):t==2016?this.N$NuC(e):super.N$ksC(t,e)}}t.$.N$xdC=f})();(function(){"use strict"
const e=t.$.N$2t,i=(t.$.N$ejl,t.$.N$ijl),s=t.$.N$hjl,l=(t.$.N$tUv,t.$.N$QpC,t.$.N$ddC,t.$.N$qdC),n=(t.$.N$Cot,t.$.N$kot,t.$.N$kjl),r=(t.$.N$gn,t.$.N$Kjl),o=t.$.N$Vjl,$=(t.$.N$9dC,t.$.N$9it),h=t.$.N$4t,N=(t.$.N$9jl,t.$.N$ljl)
class a extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$8dC",["N$cfC",this.#pi,"N$Mrt",this.#fi,"N$JDl",this.#ft,"N$7aC",this.#gi,"N$sfC",this.#wi,"N$6aC",this.#mi,"N$9aC",this.#bi,"N$pfC",this.#yi,"N$ufC",this.#vi,"N$ffC",this.#Vi,"N$4aC",this.#Mi,"N$xaC",this.#li,"N$tfC",this.#xi,"N$B6",this.#Ot,"N$rfC",this.#Si,"N$kaC",this.#ri,"N$5aC",this.#ki])}#ft
#ki
#mi
#gi
#bi
#Mi
#xi
#Si
#wi
#ri
#vi
#Vi
#li
#pi
#fi=0
#yi=false
#Ot=0
N$DMl(){super.N$DMl()
let e=new N(t.n,"N$rCl","_b8l")
const i=t=>{let i=new r
i.action=()=>{this.N$vfC(t)}
e.N$GNl(i)
return i}
let s=i(1)
let l=i(-1)
s.icon=32
l.icon=33
s.N$bBl=3
l.N$bBl=12
let n=new o
n.action=()=>{this.N$mfC()}
let h=n.N$mLl(null,"Double Flat",-2)
let a=n.N$mLl(null,"Flat",-1)
let u=n.N$mLl(null,"Natural",0)
let c=n.N$yLl("None",-100)
let C=n.N$mLl(null,"Sharp",1)
let d=n.N$mLl(null,"Double Sharp",2)
h.icon=1
a.icon=2
u.icon=3
C.icon=4
d.icon=5
h.N$bBl=5
d.N$bBl=10
e.N$GNl(h)
e.N$GNl(a)
e.N$GNl(u)
e.N$GNl(c)
e.N$GNl(C)
e.N$GNl(d)
let p=new t.$.N$VdC
p.N$tCl("_w8l")
p.action=()=>{this.N$DaC()}
p.title="Submit Answer"
e.N$GNl(p)
this.#vi=new N(t.n,"N$rCl","_x8l")
this.#Vi=new N(t.n,"N$tMl","span","_k8l")
this.#vi.N$GNl(this.#Vi)
let f=new N(t.n,"N$rCl","_j8l")
let g=$.N$Wt.N$x5
let w=g?"Tap for Next Question":"Click for Next Question"
f.textContent=w
this.#ft=e
this.#ki=s
this.#mi=l
this.#pi=n
this.#gi=h
this.#bi=a
this.#Mi=u
this.#xi=c
this.#Si=C
this.#wi=d
this.#ri=p
this.#li=f}get view(){return this.#ft}N$QsC(t){let s=t["dashboard-frame"]
let l=s.N$t()
this.#ft.frame=l
this.#li.frame=l
let n=false
let r=32
l.height<=138?n=true:l.height<=192&&(r=16)
let o=i.N$JNl
let $=o?2:-1
let N
let a
let u
if(n){const t=128
const e=24
N=l.copy()
u=l.copy()
a=l.inset(t,0)
N.width=t-e
u.width=t-e
N.left=l.left
u.right=l.right
this.#ri.N$gfC=2}else{let t=e.rect.makeZeroArray(3)
let i=[$,r]
e.rect.multisectVertical(t,l,i)
let s=e.rect.makeZeroArray(5)
let n=[16,2,2,2]
e.rect.multisectHorizontal(s,l,n)
let o=e.rect.union(t[0],t[1])
u=t[2].copy()
N=o.copy()
a=o.copy()
N.N$o=s[0].left
N.N$u=s[0].right
a.N$o=s[1].left
a.N$u=s[4].right
this.#ri.N$gfC=1}{let t=this.#fi
let i=new h
let s=new h
e.rect.bisectVertical(i,s,a,$)
let l=new h
let r=new h
let o=new h
let N=new h
let c=new h
let C=new h
let d=1
let p=0
let f=2
if(t==4||t==2){i.width=Math.round(a.width*.84)
e.rect.centerHorizontal(i,s)
t==2?e.rect.multisectHorizontal([r,o,c],i,[$,$]):e.rect.multisectHorizontal([r,c],i,[$])
l.y=N.y=C.y=s.y
l.height=N.height=C.height=s.height
l.width=C.width=Math.round(a.width*.28)
l.left=s.left
C.right=s.right
N.x=l.N$n+$
N.width=C.x-(N.x+$)
if(!n){u.N$o=l.left
u.N$u=C.right}}else if(t==1){e.rect.multisectHorizontal([r,o,c],i,[$,$])
e.rect.assign(N,s)
p=12}else if(t==3){e.rect.multisectHorizontal([r,N,c],a,[$,$])
d=5
f=10}this.#bi.frame=r
this.#Mi.frame=o
this.#Si.frame=c
this.#gi.frame=l
this.#xi.frame=N
this.#wi.frame=C
this.#vi.frame=a
this.#bi.N$bBl=d
this.#Si.N$bBl=f
this.#xi.N$bBl=p}let c=new h
let C=new h
e.rect.bisectVertical(c,C,N,$)
this.#ki.frame=c
this.#mi.frame=C
this.#ri.frame=u}N$sqv(t){if(s.N$xNl)return false
let e=n.N$pkl(t.keyCode)
if(t.type=="keydown"){let i="Up"
let s="Down"
let l="Right"
let n="Left"
if(e==i){this.N$vfC(t.shiftKey?4:1)
return true}if(e==s){this.N$vfC(t.shiftKey?-4:-1)
return true}if(e==l){this.N$yfC(1)
return true}if(e==n){this.N$yfC(-1)
return true}if(e=="Enter"||e=="Return"||e=="Space"){if(this.#Ot==0){this.#ri.N$sBl()
return true}this.N$8kl?.N$6sC(3007,null)}}return false}N$yfC(t){let i
let s=false
if(this.#fi==2)i=[-2,-1,-100,0,1,2]
else if(this.#fi==4)i=[-2,-1,-100,1,2]
else if(this.#fi==1){i=[-100,-1,0,1]
s=true}else{if(this.#fi!=3)return
i=[-1,-100,1]}let l=this.#pi.N$pLl
let n=i.indexOf(l)
let r=n+t
s&&(r=e.mod(r,i.length))
let o=i[r]
if(o===void 0)return
this.N$6sC(3015,{["accidental-type"]:o})}N$vfC(t){this.N$6sC(3015,{["delta"]:t})}N$bfC(){let t=this.#pi.buttons
let e=this.#Ot
this.#fi
let s=e==1
let l=e==2
let n=this.#yi
if(l)if(i.N$JNl){for(let e of t)e.N$Q2=true
this.#ki.N$Q2=true
this.#mi.N$Q2=true
this.#ri.N$Q2=true
this.view.N$GNl(this.#li)}else this.#ri.title="Next Question"
else{if(this.#fi==1)for(let e of t)e.N$Q2=e==this.#wi||e==this.#gi
else if(this.#fi==3)for(let e of t)e.N$Q2=e==this.#wi||e==this.#gi||e==this.#Mi
else if(this.#fi==2)for(let e of t)e.N$Q2=false
else if(this.#fi==4)for(let e of t)e.N$Q2=e==this.#Mi
else for(let e of t)e.N$Q2=true
if(n){this.view.N$GNl(this.#vi)
for(let e of t){e.N$78=false
e.N$vBl=true}}else{this.#vi.N$4Ol()
for(let e of t)e.N$vBl=false}this.#ki.N$Q2=false
this.#mi.N$Q2=false
this.#ri.N$Q2=false
this.#ri.title="Submit Answer"
this.#li.N$4Ol()}for(let e of t)e.N$9Q=!n&&!s&&!l
this.#ki.N$9Q=!s&&!l
this.#mi.N$9Q=!s&&!l
this.view.N$rMl()}N$mfC(){this.N$6sC(3015,{["accidental-type"]:this.#pi.N$pLl})}N$DaC(){this.#Ot==0?this.N$6sC(3008,{}):this.sendAction(3005)}N$ToC(t){this.#Ot=t["status"]
this.N$bfC()}N$guC(){this.#ri.reset()}N$wfC(t){let e=t["accidental-type"]
let i=t["accidental-layout"]
let s=t["immutable-label"]
if(s){this.#Vi&&(this.#Vi.textContent=s)
this.#yi=true}else this.#yi=false
this.#fi=i
this.#pi.N$wLl(e)
this.N$bfC()}N$MoC(e){let i=e["duration"]
let s=e["correct"]
let l=e["intent"]
s?l==1?this.#ri.N$wuC(t.$.N$VdC.N$yuC):this.#ri.N$SuC():l==1||l==0?i!==void 0?this.#ri.N$EuC(i):this.#ri.N$EuC(t.$.N$VdC.N$yuC):this.#ri.N$xuC()}N$ksC(t,e){t==2020?this.N$wfC(e):t==2001?this.N$ToC(e):t==2015?this.N$guC():t==2014?this.N$MoC(e):super.N$ksC(t,e)}}t.$.N$TdC=a})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=(t.$.N$QpC,t.$.N$ddC,t.$.N$FdC),s=(t.$.N$Cot,t.$.N$GpC,t.$.N$4dC,t.$.N$8it),l=t.$.N$bUv,n=t.$.N$ljl
class r extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$evC",["N$JDl",this.#ft,"N$yaC",this.#ii,"N$EfC",this.#Li])}#ft
#Li
get N$EfC(){return this.#Li}#ii=null
N$DMl(){super.N$DMl()
this.#ft=new n(t.n,"N$rCl","_q8l")
this.#Li=new l
this.#Li.N$5Rv=(t,e)=>{this.N$6sC(3016,{["active"]:t,["position"]:e})}
this.#ft.N$GNl(this.#Li)}N$waC(){if(!this.#ii)return
let e=this.N$KsC(1009,this.#ii)
if(!e)return
let i=new s(t.n,"N$Q",e)
this.#Li.N$QIv(i)}N$SoC(t,e){this.#Li.N$VIv(2,e,t)}N$xfC(t){this.N$waC()}N$MoC(t){let e=t["duration"]
let i=t["correct"]
let s=t["intent"]
let l=t["sequence-id"]
let n=i?2:1
let r=this.#Li
s==1&&e>0?l||r.N$XIv(n,e):r.N$9Rv&&r.N$XIv(n,.5)}N$ksC(t,e){t==2010?this.N$xfC(e):t==2014?this.N$MoC(e):super.N$ksC(t,e)}N$QsC(t){let i=t["content-frame"].N$t()
this.#ft.frame=i
let s=this.#ft.style
s.borderRadius=t["content-corner-radius"]+"px"
let l=t["content-inset-width"]
let n=i.inset(l,0)
this.#ii={["width"]:n.width,["height"]:n.height,["scale"]:e.scaleFactor,["helper-width"]:t["content-helper-width"]}
this.#Li.frame=n
this.N$waC()}get view(){return this.#ft}}t.$.N$ydC=r})();(function(){"use strict"
const e=t.$.N$ejl,i=(t.$.N$tUv,t.$.N$9Fl),s=t.$.N$wFl,l=t.$.N$Fjl,n=t.$.N$ljl
class r extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$tvC",["N$ZMl",this.#ge,"N$DuC",this.#ke,"icon",this.#Bi,"N$auC",this.#Ti,"N$TfC",this.#_i,"N$uuC",this.#Ii,"tag",this.#Pi,"title",this.#Ri,"N$kfC",this.#Di,"N$gfC",this.#Ei])}#_i
#ke=1
#ge=0
#Pi=0
set tag(e){this.#Pi=e
t.gs("tag",e)}get tag(){return this.#Pi}#Ti=false
get N$auC(){return this.#Ti}#Ri=null
get title(){return this.#Ri}#Di=0
set N$kfC(e){this.#Di=e
t.gs("N$kfC",e)}get N$kfC(){return this.#Di}#Bi=0
get icon(){return this.#Bi}#Ei=0
set N$gfC(e){this.#Ei=e
t.gs("N$gfC",e)}get N$gfC(){return this.#Ei}#Ii=0
get N$uuC(){return this.#Ii}static get N$yuC(){return.5}static get N$eMl(){return"_z8l"}N$sMl(){super.N$sMl()
this.N$Bkl.setAttribute("role","button")
this.#_i=new o
this.#_i.state=this.#ke
this.N$GNl(this.#_i)
this.reset()}N$hHl(){super.N$hHl()
this.#ke!=1&&this.#ke!=2||(this.N$rBl?this.N$MfC(0,2,0,0):this.N$9Q&&this.N$MfC(0,1,0,0))
this.#_i.N$9Q=this.N$9Q}N$MfC(t,i,s,l){if(!t&&i==this.#ke)return
t||(t=this.#ke)
this.#ke=i
this.#_i.state=i
if(s){let i=new o
i.state=t
this.#Bi&&(i.icon=this.#Bi)
this.#Ri&&i.N$puC(this.#Ri,this.#Di)
this.N$GNl(i)
let n=i.N$Bkl
e.stop(this.#ge)
this.#ge=e.animate(s*1e3,l*1e3,t=>{t=e.easeOut(t)
e.transform(n,0,0,1,1,1-t)},()=>{i.N$4Ol()})}}N$NoC(){e.stop(this.#ge)
this.#ge=0}N$TuC(t){let e=t/3
this.N$MfC(0,1,e,e*2)}reset(){this.N$9Q=true
this.#Ii=0
this.N$MfC(0,1,0,0)}N$SuC(){this.N$MfC(8,5,.5,0)}N$xuC(){this.#Ii=1
this.N$MfC(7,4,1/3,0)
this.N$9Q=false}N$wuC(t){this.N$MfC(8,1,t,0)}N$EuC(t){this.N$MfC(7,1,t,0)}N$buC(t){this.N$MfC(9,this.#ke,t,0)}N$duC(){this.N$9Q=false
this.N$MfC(0,3,0,0)}N$puC(t,e){if(this.#Ri!=t||this.#Di!=e){this.#Ri=t
this.#Di=e
this.#_i.N$puC(t,e)}}set title(t){this.N$puC(t,0)}set icon(t){this.#Bi=t
this.#_i.icon=t}set N$uuC(t){if(this.#Ii!=t){this.#Ii=t
if(this.#Ii&1){this.N$MfC(0,4,0,0)
this.N$9Q=false}}}get N$cuC(){return this.#ke==1}set N$auC(t){if(this.#Ti!=t){this.#Ti=t
this.#_i.N$auC=t}}}t.$.N$VdC=r
class o extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$rvC",["icon",this.#Bi,"N$oBl",this.#Gi,"N$9Q",this.#qe,"N$auC",this.#Ti,"state",this.#Ai,"N$DfC",this.#ji,"title",this.#Ri,"N$kfC",this.#Di])}#ji=null
#Gi=null
#Ri=null
get title(){return this.#Ri}#Di=0
set N$kfC(e){this.#Di=e
t.gs("N$kfC",e)}get N$kfC(){return this.#Di}#Bi=0
get icon(){return this.#Bi}#Ai=0
get state(){return this.#Ai}#qe=true
get N$9Q(){return this.#qe}#Ti=false
get N$auC(){return this.#Ti}static get N$eMl(){return"_e9l"}N$iMl(){let t=super.N$iMl()
let i=e.create("div",{class:"_t9l"})
t.appendChild(i)
return i}N$puC(t,i){if(this.#Ri!=t||this.#Di!=i){this.#Ri=t
this.#Di=i
let s=this.N$ZOl
if(this.#Di==0)s.textContent=this.#Ri
else if(this.#Di==1)s.innerHTML=this.#Ri??""
else if(this.#Di==2){e.empty(s)
s.appendChild(l(this.#Ri??""))}}}set title(t){this.N$puC(t,0)}set icon(e){if(this.#Gi?.icon!=e){this.#Gi?.N$4Ol()
this.#Gi=null
if(e){this.#Gi=new i(t.n,"N$DBl",e)
this.#Gi.N$9Q=this.N$9Q
this.#Gi.N$tCl("_n9l")
this.N$GNl(this.#Gi)}}}set state(t){if(this.#Ai!=t){let e={[0]:null,[1]:"_r9l",[2]:"_i9l",[3]:"_s9l",[4]:"_o9l",[5]:"_u9l",[6]:"_a9l",[7]:"_f9l",[8]:"_l9l",[9]:"_c9l"}[t]
this.#ji&&this.N$gMl(this.#ji)
e&&this.N$tCl(e)
this.#ji=e
this.#Ai=t}}set N$9Q(t){if(this.#qe!=t){this.#qe=t
this.#Gi&&(this.#Gi.N$9Q=t)}}set N$auC(t){if(this.#Ti!=t){this.#Ti=t
this.N$yMl("_h9l")}}}t.$.N$nvC=o})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$ljl
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ivC",["N$HfC",this.#qi,"N$jfC",this.#Qi])}#qi=[]
#Qi
static get N$eMl(){return"_p9l"}N$iMl(){let t=super.N$iMl()
let i=e.create("div",{class:"_d9l"})
t.appendChild(i)
return i}N$sMl(){super.N$sMl()
let e=new i(t.n,"N$rCl","_v9l")
e.textContent="Challenge Mode"
this.N$GNl(e)
this.#Qi=e}N$IfC(e,i,s){this.N$hMl()
let n=0
let r=[]
for(let s=0;s<e.length;s++){let n=e.charAt(s)
let o=i[s%i.length]
let $=new l(t.n,"N$qfC",n,o)
this.N$GNl($)
r.push($)}this.#qi=r
for(let t of this.#qi){setTimeout(function(){s(t)},n)
n+=40}}N$ktC(){this.N$hMl()}reset(){this.N$hMl()
this.N$GNl(this.#Qi)
this.N$Ikl("_m9l",false)}N$LtC(){this.reset()
this.N$Ikl("_m9l",true)
this.N$IfC("New High Score!",["#ff0000","#ff8000","#ff00ff","#0000ff","#00cc00"],t=>{t.N$LtC()})}N$AtC(){this.reset()
this.N$IfC("Challenge Over!",["#c00000"],t=>{t.N$AtC()})}}t.$.N$OpC=s
class l extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$ovC",["N$zfC",this.#Oi,"color",this.#Fi,"N$RfC",this.#Hi,"N$RG",this.#zi])}#Hi
#Oi
#zi
get N$RG(){return this.#zi}#Fi
get color(){return this.#Fi}static get tagName(){return"span"}static get N$eMl(){return"_g9l"}N$qfC(t,e){super.init()
this.#zi=t
this.#Fi=e}N$iMl(){let t=super.N$iMl()
let i=e.create("span",{class:"_y9l"},this.#zi)
let s=e.create("span",{class:"_b9l"},this.#zi)
t.innerHTML=this.#zi
t.appendChild(i)
t.appendChild(s)
s.style.color=this.#Fi
i.style.opacity=String(0)
e.transform(s,0,0,1,1,0)
this.#Oi=i
this.#Hi=s
return t}N$LtC(){this.N$Bkl
let t=this.#Oi
let i=this.#Hi
e.animate(300,t=>{let s
let l
let n
if(t<.5){s=e.easeOut(t*2)
n=e.lerp(.001,1.1,s)
l=e.lerp(64,-8,s)}else{s=e.easeInOut(2*(t-.5))
n=e.lerp(1.1,1,s)
l=e.lerp(-8,0,s)}e.transform(i,0,l,n,n,t)},()=>{e.animate(500,s=>{e.transform(t,0,0,1,1,s)
e.transform(i,0,0,1,1,1-s)})})}N$AtC(){this.N$Bkl
let t=this.#Oi
let i=this.#Hi
e.animate(500,t=>{e.transform(i,0,0,1,1,t)},()=>{e.animate(500,s=>{t.style.opacity=String(s)
e.transform(i,0,0,1,1,1-s)})})}}t.$.N$svC=l})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$ijl,l=(t.$.N$8jl,t.$.N$sFl),n=(t.$.N$9jl,t.$.N$ljl),r=t.$.N$9t
class o extends n{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$avC",["N$sOl",this.#Ye,"N$f3",this.#Wi,"N$XfC",this.#Ui])}#Ye
#Wi=0
set N$f3(e){if(this.#Wi!==e){this.#Wi=e
this[t.o](0)}t.gs("N$f3",e)}get N$f3(){return this.#Wi}#Ui=0
set N$XfC(e){if(this.#Ui!==e){this.#Ui=e
this[t.o](0)}t.gs("N$XfC",e)}get N$XfC(){return this.#Ui}N$sMl(){super.N$sMl()
let e=new l(t.n,"N$W6",t=>{this.N$nPl(t)})
this.N$wMl(e)
this.#Ye=e}N$nPl(t){let l=this.N$COl
e.assert(l)
let n=l.height/2
let o=s.N$JNl?15790320:16777215
let $=this.#Wi
let h=this.#Ui
if(!h||!$){t.beginPath()
t.N$zAl(l,n)
t.N$ZAl(i.color(o,.33))
return}let N=l.copy()
N.width=Math.max(Math.ceil(l.width/h),l.height)
N.x=Math.floor(($-1)/h*l.width)
let a=l.copy()
let u=a.copy()
let c=a.copy()
u.width=Math.ceil(N.N$i)-u.x
c.x=Math.floor(N.N$i)
c.width=a.N$n-c.x
t.beginPath()
t.N$XAl(u,5,n)
t.N$ZAl(i.color(o,.66))
t.beginPath()
t.N$XAl(c,10,n)
t.N$ZAl(i.color(o,.33))
t.beginPath()
t.N$zAl(N,n)
t.N$7Al(i.color(0,1),new r(0,0),1)
t.N$ZAl(i.color(o,1))}N$uMl(){this.N$rMl()
this.#Ye.N$EOl()}}t.$.N$uvC=o})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$wFl,s=(t.$.N$MdC,t.$.N$LpC,t.$.N$ljl),l=t.$.N$4t
class n extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$fvC",["N$YfC",this.#Zi,"N$JfC",this.#Ki,"N$0fC",this.#Ji,"N$TtC",this.#Xi,"N$1fC",this.#Yi,"title",this.#Ri,"N$QfC",this.#ts])}#Ki=0
#ts
#Zi
#Ji
#Yi
#Xi=null
get N$TtC(){return this.#Xi}#Ri=null
get title(){return this.#Ri}static get tagName(){return"a"}static get N$eMl(){return"_w9l"}N$iMl(){let t=super.N$iMl()
t.addEventListener("click",t=>t.preventDefault())
t.addEventListener("contextmenu",t=>t.stopPropagation())
return t}N$sMl(){super.N$sMl()
let e=new s(t.n,"N$rCl","_x9l")
let i=new s(t.n,"N$rCl","_k9l")
let l=new s(t.n,"N$rCl","_j9l")
let n=new s(t.n,"N$rCl","_q9l")
this.#ts=e
this.#Zi=i
this.#Ji=l
this.#Yi=n
this.N$cMl([e,i,l,n])}N$EMl(){super.N$EMl()
let t=this.N$COl
e.assert(t)
let i=new l
let s=new l
let n=new l
let r=new l
let o=new l
e.rect.multisectVertical([i,s],t.inset(this.#Ki,t.height/8),null)
e.rect.multisectHorizontal([n,r,o],s,null)
this.#ts.frame=i
this.#Zi.frame=n
this.#Ji.frame=r
this.#Yi.frame=o}set title(t){if(this.#Ri!=t){this.#Ri=t
this.#ts.textContent=t??""}}set N$TtC(t){if(this.#Xi!=t){this.#Xi=t
let e=t?.N$qoC??""
let i=t?.N$RoC??""
let s=t?.N$UoC??""
let l=32;(e.length>=8||s.length>=6)&&(l=0)
this.#Ki=l
this.#Zi.textContent=e
this.#Ji.textContent=i
this.#Yi.textContent=s
t?.N$02?this.setAttribute("href",t.N$02):this.removeAttribute("href")
this.N$rMl()}}}t.$.N$MpC=n})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=(t.$.N$MdC,t.$.N$ljl)
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$lvC",["N$YfC",this.#Zi,"N$0fC",this.#Ji,"N$TtC",this.#Xi,"N$1fC",this.#Yi])}#Zi
#Ji
#Yi
#Xi=null
get N$TtC(){return this.#Xi}static get N$eMl(){return"_z9l"}N$sMl(){super.N$sMl()
let e=new i(t.n,"N$rCl","_e0m")
let s=new i(t.n,"N$rCl","_t0m")
let l=new i(t.n,"N$rCl","_n0m")
let n=new i(t.n,"N$rCl","_r0m")
this.#Zi=s
this.#Ji=l
this.#Yi=n
e.N$cMl([s,l,n])
this.N$GNl(e)}N$ktC(){for(let t of[this.#Zi,this.#Ji,this.#Yi])e.transform(t.N$Bkl,0,0,1,1,0)}N$LtC(){function t(t){let i=t.N$Bkl
e.animate(1e3,t=>{let s
let l
let n
if(t<.5){s=e.easeOut(t*2)
n=e.lerp(.001,1.1,s)
l=e.lerp(32,0,s)}else{s=e.easeInOut(2*(t-.5))
n=e.lerp(1.1,1,s)
l=e.lerp(0,0,s)}e.transform(i,0,0,n,n,t)})}setTimeout(()=>{t(this.#Zi)},250)
setTimeout(()=>{t(this.#Ji)},500)
setTimeout(()=>{t(this.#Yi)},750)}set N$TtC(t){if(this.#Xi!=t){this.#Xi=t
this.#Zi.textContent=t?.N$qoC??""
this.#Ji.textContent=t?.N$RoC??""
this.#Yi.textContent=t?.N$UoC??""}}}t.$.N$DpC=s})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$wFl,s=t.$.N$fFl,l=t.$.N$ljl
class n extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$cvC",["N$7fC",this.#es,"N$JDl",this.#ft,"N$hoC",this.#is])}#ft
#es=[]
#is=null
set N$hoC(e){this.#is=e
t.gs("N$hoC",e)}get N$hoC(){return this.#is}static get N$eMl(){return"_i0m"}N$DMl(){super.N$DMl()
this.#ft=new l(t.n,"N$rCl","_s0m")
this.view.N$GNl(this.#ft)}N$coC(){this.#ft.N$hMl()
let t=new Map
let e=[[1,2],[3,4],[5,6,7,8],[12,13],[9],[11],[0]]
for(let e of this.#es)t.set(e.N$8fC,e)
for(let i of e)for(let e of i){let i=t.get(e)
if(!i)continue
this.#ft.N$GNl(i)}}N$4fC(t){this.#is?.(t)}N$loC(e){this.#es.push(new r(t.n,"N$elC",e,this))}get N$foC(){let t=this.#ft.N$Bkl.getBoundingClientRect()
return t.height}}t.$.N$AdC=n
class r extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$pvC",["N$slC",this.#ss,"N$rlC",this.#ls,"parent",this.#ns,"N$8fC",this.#rs,"N$tlC",this.#os])}#os
#ls=null
#ss=null
#rs
get N$8fC(){return this.#rs}#ns
get parent(){return this.#ns}static get N$eMl(){return"_o0m"}N$elC(t,e){super.init()
this.#ns=e
this.#rs=t}N$alC(){let s=this.#ls
if(!s)return
this.action=null
this.#ss?.N$4Ol()
let l=new i(t.n,"N$rCl","_u0m")
l.textContent="Reset"
l.action=()=>{this.#ns.N$4fC(1)}
this.N$GNl(l)
this.#ss=l
let n=this.#os
let r=l.N$Bkl
let o=l.N$Bkl.getBoundingClientRect()
let $=o.width
e.animate(250,t=>{let i=e.lerp($,0,e.easeOut(t))
e.transform(r,i,0)
n.style.opacity=String(1-e.easeIn(t))
s.style.opacity=String(e.easeOut(t))})}N$iMl(){let t=this.#rs
let i=super.N$iMl()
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
if(o){this.#ls=e.create("div",{class:"_w0m"},o)
s.append(this.#ls)
this.action=()=>{this.N$alC()}}else this.action=()=>{this.#ns.N$4fC(this.#rs)}
this.#os=l
return i}}t.$.N$hvC=r})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$wFl,s=(t.$.N$QpC,t.$.N$idC,t.$.N$ljl)
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$dvC",["N$plC",this.#$s,"N$flC",this.#hs,"N$clC",this.#Ns])}#hs
#Ns
#$s
get N$plC(){return this.#$s}static get N$eMl(){return"_x0m"}N$GsC(t){super.init()
this.#$s=t}N$iMl(){let t=super.N$iMl()
let i=e.create("div",{class:"_k0m"})
t.appendChild(i)
return i}N$sMl(){super.N$sMl()
let e=new i(t.n,"N$rCl","_j0m")
e.N$tCl("_q0m")
e.textContent="Reveal Answer"
let s=new i(t.n,"N$rCl","_j0m")
s.N$tCl("_z0m")
s.textContent="Skip Question"
s.action=()=>{this.#$s.sendAction(3005)}
e.action=()=>{this.#$s.sendAction(3006)}
this.N$GNl(e)
this.N$GNl(s)
this.#hs=e
this.#Ns=s}}t.$.N$kdC=l})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$ljl,s=t.$.N$fjl
class l extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$vvC",["N$zDl",this.#t,"textContent",this.#as,"window",this.#us])}#us=null
#t=0
#as
get textContent(){return this.#as}N$moC(t){super.init()
this.#as=t}show(){this.#us&&this.N$goC()
this.#us=new s
this.#us.N$tCl("_e1m")
let l=new i(t.n,"N$rCl","_t1m")
let n=new i(t.n,"N$rCl","_n1m")
let r=new i(t.n,"N$rCl","_r1m")
this.#us.N$GNl(l)
l.N$GNl(n)
l.N$GNl(r)
r.textContent=this.#as
let o=this.#us.N$Bkl
e.stop(this.#t)
this.#t=e.animate(350,t=>{t=e.ease(t)
let i=e.lerp(16,0,t)
let s=e.lerp(.75,1,t)
e.transform(o,0,i,s,s,t)})}N$goC(){let t=this.#us
this.#us=null
e.stop(this.#t)
this.#t=0
t&&(this.#t=e.animate(250,i=>{i=e.ease(i)
let s=e.lerp(1,.85,i)
let l=e.lerp(1,0,i)
e.transform(t.N$Bkl,0,0,s,s,l)},()=>{t.N$4Ol()}))}}t.$.N$OdC=l})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$wFl,s=t.$.N$Mjl,l=(t.$.N$9t,t.$.N$ljl)
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$mvC",["N$zDl",this.#t,"N$xlC",this.#cs,"N$ElC",this.#Cs,"delegate",this.#s,"N$ZPl",this.#ds,"N$glC",this.#ps,"N$UPl",this.#b,"N$blC",this.#fs,"N$yDl",this.#gs])}#ps
#fs
set N$blC(e){this.#fs=e
t.gs("N$blC",e)}get N$blC(){return this.#fs}#s
set delegate(e){this.#s=e
t.gs("delegate",e)}get delegate(){return this.#s}#b=null
#Cs=null
#cs=false
#t=0
#ds=false
get N$ZPl(){return this.#ds}#gs
get N$yDl(){return this.#gs}N$7sC(t,e,i){this.#s=t
this.#ps=new r
this.#fs=e
this.#gs=i
this.#ps.N$Ikl("_i1m",i==0)
this.#ps.N$Ikl("_s1m",i==1)}N$2sC(t,e){let i=new o
i.textContent=t
i.action=()=>{this.#s?.N$8sC?.(this,e)}
this.#ps.N$GNl(i)}N$9sC(){if(this.#gs==0){let t=new $
this.#ps.N$GNl(t)}}N$ekl(i){if(this.#ds)return
this.#ds=true
this.#b=new s(t.n,"N$Hkl",this.#ps,()=>{this.N$7Pl(true)
this.#s?.N$4sC?.(this)})
let n=this.#ps.style
let r=this.#fs.y
let o=this.#fs.x
n.position="absolute"
n.top=r+"px"
n.left=o+"px"
n.opacity="1"
if(this.#gs==0){let t=this.#ps.N$Bkl.getBoundingClientRect()
t.right>window.innerWidth&&(o-=t.right-window.innerWidth)
t.bottom>window.innerHeight&&(r-=t.bottom-window.innerHeight)
this.#Cs?.N$4Ol()
this.#Cs=null}else if(this.#gs==1){let e=this.#ps.N$Bkl.getBoundingClientRect()
let i=e.top
this.#Cs?.N$4Ol()
this.#Cs=new l(t.n,"N$rCl","_o1m")
if(r-(e.height+16)>0){r-=16
i=r
r-=e.height
this.#Cs.N$tCl("_u1m")
this.#cs=true}else r+=16
o-=Math.round(e.width/2)
o<0?o=0:o+e.width>window.innerWidth&&(o-=o+e.width-window.innerWidth)
let s=this.#fs.x-17
let n=o+10
let $=o+e.width-44
s<n?s=n:s>$&&(s=$)
this.#ps.N$5Ol?.N$GNl(this.#Cs)
let h=this.#Cs.style
h.left=s+"px"
h.top=i+"px"}n.top=r+"px"
n.left=o+"px"
this.#b.N$qkl.opacity="0"
e.stop(this.#t)
this.#t=0}N$7Pl(t){if(!this.#ds)return
this.#ds=false
let i=this.#b
let s=this.#ps.N$Bkl
let l=this.#Cs?.N$Bkl??null
let n=this.#cs
this.#b=null
e.stop(this.#t)
if(t){this.#t=e.animate(250,t=>{t=e.ease(t)
e.transform(s,0,0,1,1,e.lerp(1,0,t))
e.transform(l,0,0,1,n?-1:1,e.lerp(1,0,t))},()=>{i?.end()})}else i?.end()}}t.$.N$LdC=n
class r extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$yvC",["N$9Pl",this.#ws])}#ws=null
static get N$eMl(){return"_a1m"}N$iMl(){let t=super.N$iMl()
t.setAttribute("role","menu")
t.addEventListener("click",t=>{t.stopPropagation()})
t.addEventListener("contextmenu",t=>{t.stopPropagation()
t.preventDefault()})
return t}N$NlC(){e.remove(this.#ws)
this.#ws=null}N$ClC(t){if(!this.#ws){this.#ws=e.create("div",{class:"_f1m"})
this.N$Bkl.appendChild(this.#ws)}this.#ws.style.left=t.x+"px"
this.#ws.style.top=t.y+"px"
this.#ws.classList.toggle("_l1m",t.y>0)}}t.$.N$gvC=r
class o extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}static get N$eMl(){return"_c1m"}N$iMl(){let t=super.N$iMl()
t.setAttribute("role","menuitem")
return t}}t.$.N$bvC=o
class $ extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}static get N$eMl(){return"_h1m"}N$iMl(){let t=super.N$iMl()
e.append(t,e.create("div",{class:"_p1m"}))
return t}}t.$.N$wvC=$})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,s=t.$.N$uvC,l=t.$.N$ljl,n=t.$.N$4t
class r extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$EvC",["N$klC",this.#ms,"N$AlC",this.#bs,"N$MlC",this.#ys,"N$YfC",this.#Zi,"N$0fC",this.#Ji,"N$PsC",this.#Ne,"N$1fC",this.#Yi,"N$BoC",this.#vs])}#Ji
#Zi
#Yi
#ms=null
#bs=0
set N$AlC(e){if(this.#bs!==e){this.#bs=e
this[t.o](0)}t.gs("N$AlC",e)}get N$AlC(){return this.#bs}#ys=0
set N$MlC(e){if(this.#ys!==e){this.#ys=e
this[t.o](0)}t.gs("N$MlC",e)}get N$MlC(){return this.#ys}#vs=null
get N$BoC(){return this.#vs}#Ne=false
get N$PsC(){return this.#Ne}static get N$eMl(){return"_d1m"}N$sMl(){super.N$sMl()
this.#Ji=new o
this.#Zi=new o
this.#Yi=new o
this.#Ji.N$tCl("_v1m")
this.#Zi.N$tCl("_m1m")
this.#Yi.N$tCl("_g1m")
this.N$GNl(this.#Zi)
this.N$GNl(this.#Ji)}N$uMl(){this.N$rMl()}N$EMl(){super.N$EMl()
let t=this.N$COl
e.assert(t)
let i=t.copy()
let s=new n
let l=t.copy()
if(this.#bs){i=new n(0,0,Math.floor(t.width/2-this.#ys),t.height)
s=i
s.right=t.right
if(this.#Ne){l=s
e.rect.centerHorizontal(s,t)}}else if(this.#Ne)e.rect.multisectHorizontal([i,s,l],t,[0,0])
else{let l=Math.floor(t.width/6)
e.rect.multisectHorizontal([i,s],t.inset(l,0),[8])}let r=16
this.#Zi.N$ZOl
this.#Ji.N$ZOl
this.#Yi.N$ZOl
let o=0
let $=0
let h=0
const N=()=>{this.style.fontSize=r+"px"
o=this.#Zi.N$HlC
$=this.#Ji.N$HlC
h=this.#Yi.N$HlC
let t=o<=s.width&&$<=i.width&&h<=l.width
return t}
if(!N()&&this.#Ne&&!this.#bs){s.width=e.scaleCeil(o,.5)+8
e.rect.centerHorizontal(s,t)
i.width=s.x
l.x=s.N$n
l.width=t.N$n-l.x}while(r>=10&&!N())r--
this.#Zi.frame=i
this.#Ji.frame=s
this.#Yi.frame=this.#Ne?l:new n
if(this.#ms){let e=t.copy()
e.height=3
e.bottom=t.bottom-3
this.#ms.frame=e}}N$PoC(t,e,i,l){let n=t+"/"+e
let r=(e>0?Math.round(t/e*100):0)+"%"
let o=t+" of "+e+" correct"
this.#Ji.text=r
this.#Zi.text=n
this.#Zi.N$e1=o
if(l&&!this.#ms){this.#ms=new s
this.N$GNl(this.#ms)}else if(!l&&this.#ms){this.#ms.N$4Ol()
this.#ms=null}if(this.#ms){this.#ms.N$f3=i
this.#ms.N$XfC=l}}set N$BoC(t){if(this.#vs!=t){this.#vs=t
this.#Yi.text=t??""
this.N$rMl()}}set N$PsC(t){if(this.#Ne!=t){this.#Ne=t
this.#Ne?this.N$GNl(this.#Yi):this.#Yi.N$4Ol()
this.N$rMl()}}}t.$.N$CdC=r
class o extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$xvC",["text",this.#Vs])}#Vs=null
get text(){return this.#Vs}static get N$eMl(){return"_y1m"}N$iMl(){let t=super.N$iMl()
let e=i.create("span")
t.appendChild(e)
return e}set text(t){if(this.#Vs!=t){this.#Vs=t
this.N$ZOl.textContent=t??""}}get N$HlC(){let t=this.N$ZOl
return t?t.getBoundingClientRect().width:0}}t.$.N$SvC=o})();(function(){"use strict"
const e=t.$.N$ejl,i=(t.$.N$Tit,t.$.N$on,t.$.N$Rit,t.$.N$ljl)
const s=4
const l=9
class n extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$NvC",["N$gZ",this.#Ms,"range",this.#ui])}#Ms
#ui
static get N$eMl(){return"_b1m"}N$BlC(t,e){super.init()
this.#Ms=t
this.#ui=e}N$iMl(){let t=super.N$iMl()
let i=this.#Ms==-2
let n=this.#ui.minimum
let r=this.#ui.maximum
let o=Math.min(Math.min(n,r),i?-12:-6)
let $=Math.max(Math.max(n,r),i?12:6)
t.style.height=h(o)+"px"
function h(t){return Math.round(s/2*($-t))}function N(i,s,l,n,r){let o=h(s)
let $=e.create("div",{class:i})
$.style.top=o+r+"px"
$.style.left=l+"px"
$.style.width=n+"px"
t.appendChild($)
return $}function a(t,e,i){return N("_w1m",t,e,i,0)}(function(){let t=l*5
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
return t}}t.$.N$TvC=n})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$hjl,s=t.$.N$wFl,l=t.$.N$KFl,n=t.$.N$kjl,r=t.$.N$3st,o=t.$.N$6Fl,$=t.$.N$ljl
class h extends ${constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$CvC",["N$jlC",this.#xs,"N$zlC",this.#Ss,"N$RlC",this.#ks,"N$QlC",this.#Ls,"N$YlC",this.#Bs,"N$0lC",this.#Ts,"N$rnC",this.#_s,"N$JlC",this.#Is,"N$IlC",this.#Ps,"N$XlC",this.#Rs,"N$Z2",this.#le,"N$02",this.#ne])}#xs
#Ps
#ks
#Ss
#Rs
#Is
#Ls
#Bs
#le=null
#ne=null
#Ts=false
#_s=null
set N$rnC(e){this.#_s=e
t.gs("N$rnC",e)}get N$rnC(){return this.#_s}static get N$eMl(){return"_k1m"}N$iMl(){let t=super.N$iMl()
let i=e.create("div",{class:"_j1m"},"Verification Code")
let s=e.create("div",{class:"_q1m"})
t.appendChild(i)
t.appendChild(s)
return s}N$sMl(){super.N$sMl()
let e=new $(t.n,"N$rCl","_z1m")
let i=new $(t.n,"N$rCl","_e2m")
let n=new $(t.n,"N$rCl","_t2m")
let r=new l(t.n,"N$rCl","_n2m")
let h=new $(t.n,"N$rCl","_r2m")
let N=new $(t.n,"N$rCl","_i2m")
let a=new $(t.n,"N$rCl","_s2m")
r.target="_blank"
N.textContent="Sign the report to generate a verification code.  Once signed, the text cannot be changed until the score is reset."
a.textContent="Sign the report to generate a verification code."
n.N$GNl(r)
n.N$GNl(h)
i.N$GNl(N)
i.N$GNl(a)
let u=new $(t.n,"N$rCl","_o2m")
let c=new o
c.N$tCl("_u2m")
c.action=()=>{this.N$6lC()}
let C=new s(t.n,"N$rCl","_a2m")
C.textContent="Sign Report"
C.action=()=>{this.N$6lC()}
u.N$GNl(c)
u.N$GNl(C)
i.N$GNl(u)
e.N$GNl(n)
let d=new $(t.n,"N$rCl","_f2m")
let p=new s(t.n,"N$rCl","_a2m")
p.textContent="Copy Link"
p.action=()=>{this.N$3lC(this.#ne)}
let f=new s(t.n,"N$rCl","_a2m")
f.textContent="Copy Code"
f.action=()=>{this.N$3lC(this.#le)}
d.N$GNl(p)
d.N$GNl(f)
e.N$GNl(d)
this.N$GNl(e)
this.N$GNl(i)
this.#xs=e
this.#Ps=i
this.#ks=n
this.#Rs=c
this.#Is=C
this.#Bs=p
this.#Ls=f
this.#Ss=r}N$lnC(){this.N$7lC()}N$sqv(t){let e=n.N$pkl(t.keyCode)
document.activeElement
if(this.#Rs.isActive&&t.type=="keydown"){e=="Escape"&&this.#Rs.blur()
return true}return false}N$inC(t){if(!this.#Ts&&this.#le)try{t.clipboardData?.setData("text/plain",this.#le)
return true}catch(t){}return false}N$3lC(t){t||(t="")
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
this.#Ts=true
document.execCommand("copy")
e.blur()
document.body.removeChild(e)
this.#Ts=false}}N$7lC(){let t=this.#ks.N$Bkl.getBoundingClientRect()
if(!t.width||!t.height)return
let e=16
let i=this.#Ss.N$Bkl
let s=this.#Ss.style
let l=null
while(!l||l.height>t.height-16){s.fontSize=e+"px"
l=i.getBoundingClientRect()
e--
if(e<9)break}let n=Math.round((t.width-l.width)/2)
s.left=n+"px"}N$6lC(){let t=this.#Rs.text
t=t.trim().replace(/\s+/g," ")
if(t)this.#_s?.(t)
else{this.#Rs.text=""
this.#Rs.blur()}}N$unC(t,i){let s=this.#Ss
if(t){s.textContent=t
s.URL=i}else{s.textContent="None"
s.URL="#"}this.#le=t
this.#ne=i
if(t){let i=r.N$f9(t)
e.store.set("vc",i)}this.N$Ikl("_l2m",!!t)
this.N$7lC()}}t.$.N$zpC=h})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$wFl,s=t.$.N$UFl,l=(t.$.N$WFl,t.$.N$on),n=t.$.N$TvC,r=t.$.N$ljl
class o extends r{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$kvC",["N$ncC",this.#Ds,"N$ecC",this.#Es,"N$8lC",this.#Gs,"N$2lC",this.#As,"table",this.#js])}#As=[]
#Gs=[]
#Es=[]
#Ds=0
#js
static get N$eMl(){return"_c2m"}N$sMl(){super.N$sMl()
this.#js=new s
this.#js.N$tCl("_h2m")
this.N$GNl(this.#js)}N$scC(){for(let t=0,e=this.#As.length;t<e;t++)for(let e=0,i=this.#As[t].length;e<i;e++)this.#As[t][e].N$Q2=this.#Ds!=t
let t=this.#Ds===0
let e=this.#Ds===this.#As.length-1
for(let e of this.#Gs)e.N$9Q=!t
for(let t of this.#Es)t.N$9Q=!e}N$ocC(){this.#Ds--
this.#Ds<0&&(this.#Ds=0)
this.N$scC()}N$ucC(){this.#Ds++
this.#Ds>=this.#As.length&&(this.#Ds=this.#As.length-1)
this.N$scC()}N$anC(s){if(!s||s.length==0)return
const o=t=>{let e=this.#js.N$lkl()
e.N$tCl(t)
return e}
const $=t=>{let e=o("_p2m")
let i=this.#js.N$sHl()
i.N$tCl("_d2m")
i.textContent=t
return{N$acC:e,column:i}}
const h=()=>{o("_v2m")
let t=this.#js.N$ckl()
t.N$tCl("_d2m")
t.N$bMl="&nbsp;"}
const N=(s,h)=>{let N=[]
let a=$(s["title"])
N.push(a.N$acC)
if(h){let e=new i(t.n,"N$rCl","_m2m")
let s=new i(t.n,"N$rCl","_m2m")
e.N$GNl(new r(t.n,"N$rCl","_g2m"))
s.N$GNl(new r(t.n,"N$rCl","_y2m"))
e.action=()=>{this.N$ocC()}
s.action=()=>{this.N$ucC()}
e.N$iBl()
s.N$iBl()
this.#Gs.push(e)
this.#Es.push(s)
a.column.N$GNl(s)
a.column.N$GNl(e)}e.each(s["rows"],i=>{let s=i["name"]
let r=i["value"]
N.push(o("_b2m"))
let $=this.#js.N$ckl()
let h=this.#js.N$ckl()
$.width=-1
h.width=-1
$.N$bMl=s
if(e.isArray(r)){let e=i["clef"]
let s=i["string"]
let o=new l(t.n,"N$Q",r)
let $=new n(t.n,"N$BlC",e,o)
$.N$e1=s
h.N$GNl($)}else h.N$bMl=r})
return N}
this.#js.N$fkl()
let a=s.length==2
this.#As=[]
this.#Gs=[]
this.#Es=[]
N(s[0],false)
h()
for(let t=1;t<s.length;t++)this.#As.push(N(s[t],!a))
this.N$scC()
this.#js.N$kNl()}}t.$.N$UpC=o})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$Fjl,s=(t.$.N$Tit,t.$.N$Ait,t.$.N$Lit,t.$.N$on),l=t.$.N$Kit,n=t.$.N$8jl,r=t.$.N$4t
t.$.N$8t
const o="rgba(0,0,0,0.5)"
const $="#000"
function h(t,e){let i=document.createElement("canvas")
let s=n.N$LAl(i)
let l=Math.ceil(window.devicePixelRatio||1)
let r=t.width
let o=t.height
let $=r+"px"
let h=o+"px"
r*=l
o*=l
if(i.width!=r||i.height!=o){i.style.width=$
i.style.height=h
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
static get N$Wt(){this.#ue||(this.#ue=new this)
return this.#ue}N$fcC(t,e){let i=t.substring(9).split(",")
let s=[[6,16,26,36,46,56,66],[5,15,25,35,45,55,65],[4,14,24,34,44,54,64]]
return h(e,t=>{s.forEach((e,s)=>{e.forEach((e,l)=>{let n=i.indexOf(""+e)>=0
N(t,l*9,s*9,7,n)})})})}N$lcC(t,e){let i=t.substring(8).split(",")
return h(e,t=>{N(t,0,5,7,i.indexOf("0")>=0)
for(let e=1;e<=7;e++){let s=e*9
N(t,s,0,7,i.indexOf(""+e)>=0)
N(t,s,10,7,i.indexOf("-"+e)>=0)}})}N$ccC(e,i){let n=e.substring(6).split(",")
let r=parseInt(n[0],10)
let N=parseInt(n[1],10)
let a=parseInt(n[2],10)
let u=new s(t.n,"N$J",N,a)
return h(i,e=>{let s=new l
s.N$JZ=7
s.N$XZ=Math.floor(i.height/2)
let n=new t.$.N$AvC(t.n,"N$hcC",r,u,s,i)
n.N$pcC(e,$,o)})}N$dcC(t){let e=t.substring(6).split(",")
let i=parseInt(e[0],10)
let s=parseInt(e[1],10)
let l=parseInt(e[2],10)
let n=Math.abs(s)
Math.abs(l)>n&&(n=Math.abs(l))
let r=7
let o=Math.round(n*2*(r/2))
i==-2?o<82&&(o=82):o<45&&(o=45)
return o}N$vcC(t,e){let i={"keysig:7":[0,0,66,37],"keysig:6":[0,0,56,37],"keysig:5":[0,0,46,37],"keysig:4":[0,0,36,37],"keysig:3":[0,0,26,37],"keysig:2":[0,0,16,37],"keysig:1":[0,0,6,25],"keysig:0":[220,64,5,21],"keysig:-1":[0,50,7,37],"keysig:-2":[0,44,17,37],"keysig:-3":[0,44,27,37],"keysig:-4":[0,44,37,37],"keysig:-5":[0,44,47,37],"keysig:-6":[0,44,57,37],"keysig:-7":[0,44,67,37],"notevalue:w":[255,10,13,9],"notevalue:0":[255,26,10,7],"notevalue:1":[270,10,10,23],"notevalue:2":[285,10,10,23],"interval-playmode:0":[0,100,80,33],"interval-playmode:1":[80,100,80,33],"interval-playmode:2":[160,100,80,33],"interval-playmode:3":[0,140,120,33],"interval-playmode:4":[120,140,120,33],"chord-playmode:0":[0,180,80,33],"chord-playmode:1":[80,180,80,33],"chord-playmode:2":[160,180,80,33],"chord-playmode:3":[0,220,120,33],"chord-playmode:4":[120,220,120,33],"scale-playmode:0":[0,256,87,41],"scale-playmode:1":[68,256,87,41],"scale-playmode:2":[136,256,120,41],"clef:-2":[72,1,36,97],"clef:34":[108,1,36,49],"clef:28":[144,1,36,49],"clef:26":[180,1,36,49],"clef:32":[216,1,36,49],"clef:22":[108,49,36,49],"clef:30":[144,49,36,49],"clef:24":[180,49,36,49]}
let s=i[t]
return s?new r(s[0],s[1],s[2],s[3]):new r}N$mcC(t){if(t.length==1&&t[0]=="notevalue:0")return["notevalue:w"]
let e=[]
for(let i of t)i.startsWith("keysig:")&&e.push(parseInt(i.slice(7),10))
if(e.length)return["keyfork:"+e.join(",")]
return t}N$gcC(t,s){let l=s==1
let n=e.create("div",{class:"_w2m"})
let o=0
let $=0
t||(t=[])
l&&(t=this.N$mcC(t))
for(let h of t){let t=null
let N
if(h.startsWith("range:")){let e=this.N$dcC(h)
N=new r(0,0,88,e+16)
t=this.N$ccC(h,N.N$l())}else if(h.startsWith("notegrid:")){N=new r(0,0,61,25)
t=this.N$fcC(h,N.N$l())}else if(h.startsWith("keyfork:")){N=new r(0,0,70,17)
t=this.N$lcC(h,N.N$l())}else if(h.startsWith("musictype:")){t=i(h.slice(10))
t.classList.add("_x2m")
document.body.appendChild(t)
N=new r(0,0,t.offsetWidth+2,t.offsetHeight)}else{N=this.N$vcC(h,s)
if(N){t=e.create("div",{class:"_k2m"})
t.style.backgroundPosition="-"+N.x+"px -"+N.y+"px"}}if(t){if(N&&N.width&&N.height){t.style.width=N.width+"px"
t.style.height=N.height+"px"
N.height>o&&(o=N.height)
$+=N.width}l&&t.classList.add("_j2m")
n.appendChild(t)}}$+=8*(t.length-1)
n.style.height=o+"px"
n.style.width=$+"px"
return n}}t.$.N$LvC=a})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$8Fl,s=t.$.N$wFl,l=t.$.N$GFl,n=t.$.N$Fjl,r=(t.$.N$on,t.$.N$5Fl),o=t.$.N$ljl,$=t.$.N$8t
class h extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$OvC",["N$wcC",this.#qs,"N$EiC",this.#wt,"N$ycC",this.#Qs,"rows",this.#Os,"N$TcC",this.#Fs,"N$CcC",this.#Hs,"N$ScC",this.#zs])}#Qs
#wt=null
#Os
get rows(){return this.#Os}#qs
get N$wcC(){return this.#qs}#zs
get N$ScC(){return this.#zs}#Fs
get N$TcC(){return this.#Fs}#Hs
get N$CcC(){return this.#Hs}static get N$eMl(){return"_q2m"}N$6nC(t,e,i,s,l){super.init()
this.#Os=t
this.#qs=e
this.#zs=i
this.#Fs=s
this.#Hs=l}N$sMl(){super.N$sMl()
let e=1
this.#Qs=this.#Os.map(i=>{let s=this.#Hs?String(e++):null
let l=new N(t.n,"N$LcC",i,this.#qs,this.#zs,s)
l.action=()=>{let t=this.#Os.indexOf(i)
t>=0&&this.sendAction()}
this.N$GNl(l)
return l})
if(this.#Fs){let t=new s
t.N$tCl("_z2m")
t.textContent="Reset"
t.action=()=>{for(let t=0,e=this.#Os.length;t<e;t++)this.#Qs[t].value=this.#Os[t].defaultValue
this.sendAction()}
this.N$GNl(t)
this.#wt=t}}}t.$.N$1pC=h
class N extends l{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$DvC",["N$HcC",this.#Ws,"N$jcC",this.#Us,"N$wcC",this.#qs,"N$IcC",this.#Zs,"N$acC",this.#Ks,"N$DcC",this.#Js,"N$OcC",this.#Xs,"N$NaC",this.#ni,"N$ScC",this.#zs])}#Ks
#Xs
#Js
#ni
#Ws
#Us
#Zs
#qs
get N$wcC(){return this.#qs}#zs
get N$ScC(){return this.#zs}static get N$eMl(){return"_e3m"}N$LcC(t,e,i,s){super.init()
this.#Ks=t
this.#qs=e
this.#zs=i
this.#Xs=s}N$sMl(){super.N$sMl()
let e=new o(t.n,"N$rCl","_t3m")
this.N$GNl(e)
let s=new $(196,40)
if(this.#Xs){e.textContent=this.#Xs
s.width-=24}let l=this.#Ks.value
let n=this.#Ks.range
let h=new r
h.N$tCl("_n3m")
h.N$OHl=n.size
h.value=l-n.minimum
h.N$HHl=new $(80,28)
h.N$xMl(s,true)
h.N$RHl="#a0a0a0"
h.N$zHl="#a0a0a0"
h.action=()=>{this.N$RcC(h.value+this.#Ks.range.minimum,true)}
this.N$GNl(h)
let N=new i
h.N$vHl?.N$GNl(N)
let a=new t.$.N$PvC(t.n,"N$UcC",3)
let u=new t.$.N$PvC(t.n,"N$UcC",1)
a.N$tCl("_r3m")
u.N$tCl("_i3m")
a.action=()=>{this.N$RcC(this.#Ks.value-1,true)}
u.action=()=>{this.N$RcC(this.#Ks.value+1,true)}
this.N$GNl(a)
this.N$GNl(u)
this.#Js=e
this.#ni=h
this.#Ws=N
this.#Us=a
this.#Zs=u
this.N$zcC()}N$zcC(){let t=this.#Ks.value
let i=this.#qs[t]
let s=this.#zs[t]
let l=this.#Ws.N$ZOl
e.empty(l)
e.append(l,n(i))
this.#ni.value=this.#Ks.value-this.#Ks.range.minimum
this.#ni.N$DHl=s
this.#ni.N$SMl()}N$RcC(t,e){if(this.#Ks.value!=t&&this.#Ks.range.includes(t)){this.#Ks.value=t
this.N$zcC()
e&&this.sendAction()}}set value(t){this.N$RcC(t,false)}get value(){return this.#Ks.value}}t.$.N$MvC=N
class a{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$HvC",["defaultValue",this.#Ys,"range",this.#ui,"value",this.#tl])}#tl
set value(e){this.#tl=e
t.gs("value",e)}get value(){return this.#tl}#Ys
get defaultValue(){return this.#Ys}#ui
get range(){return this.#ui}N$1nC(t,e,i){this.#tl=t
this.#Ys=e
this.#ui=i}}t.$.N$5pC=a})();(function(){"use strict"
t.$.N$2t,t.$.N$Tit,t.$.N$on,t.$.N$Wit,t.$.N$Rit
const e=t.$.N$Kit,i=t.$.N$yUv,s=t.$.N$4t
t.$.N$8t
class l{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$BvC",["N$I0",this.#el,"N$gZ",this.#Ms,"N$WcC",this.#il,"N$KcC",this.#sl,"N$GcC",this.#ll,"range",this.#ui,"N$ZcC",this.#nl,"N$5cC",this.#rl,"N$VcC",this.#ol,"size",this.#$l])}#il
#ol
#Ms
get N$gZ(){return this.#Ms}#ui
get range(){return this.#ui}#el
get N$I0(){return this.#el}#$l
get size(){return this.#$l}#sl
get N$KcC(){return this.#sl}#ll
get N$GcC(){return this.#ll}#nl
get N$ZcC(){return this.#nl}#rl
get N$5cC(){return this.#rl}N$hcC(t,i,l,n){let r=0
let o=null
let $=null
if(t==-2){o=l.N$8Z(12,0,4)
$=l.N$8Z(13,0,-4)
r=Math.max(o.width,$.width)}else if(t!=0){let i=e.N$YZ(t)
let s=e.N$5Z(t)
o=l.N$8Z(i,0,s)
r=Math.max(o.width)}let h=(n.width-r)/5
let N=Math.floor(r+h*1.5)
let a=Math.ceil(r+h*3.5)
let u=l.N$8Z(30,0,i.N$z)
u.x=Math.round(N-u.width/2)
this.#sl=u
let c=l.N$8Z(30,0,i.N$X)
c.x=Math.round(a-c.width/2)
this.#nl=c
let C=u.width*1.6
this.#ll=new s(Math.round(N-C/2),0,C,n.height)
this.#rl=new s(Math.round(a-C/2),0,C,n.height)
this.#il=o
this.#ol=$
this.#Ms=t
this.#ui=i
this.#el=l
this.#$l=n}N$pcC(t,l,n){let r=this.#el
let o=Math.ceil(window.devicePixelRatio||1)
const $=(e,s)=>{i.N$XRv(t,o,e,s)}
const h=e=>{t.fillStyle=n
if(this.#Ms==-2){$(e,r.N$9Z(this.#$l.width,6))
$(e,r.N$9Z(this.#$l.width,-6))}else $(e,r.N$2Z(this.#$l.width))}
const N=(e,i)=>{if(!i)return
t.fillStyle=l
$(e,i)}
const a=(e,i)=>{let l=i<0?-1:1
let o=r.N$7Z(30)
Math.round(o*1.6)
i*=l
i%2&&i--
let h=this.#Ms==-2
let N=h?10:4
h&&!i&&(N=-2)
while(i>N){let o=r.N$1Z(i*l)
let h=new s(e.x,o,e.width,1)
t.fillStyle=n
t.strokeStyle=n
$(4,h)
i-=2}}
const u=(e,i,s)=>{this.#Ms==-2?(s<-11||s>11||s===0)&&a(i,s):(s<-5||s>5)&&a(i,s)
t.fillStyle=l
$(30,e)}
h(3)
if(this.#Ms==-2){N(12,this.#il)
N(13,this.#ol)}else this.#Ms!=0&&N(e.N$YZ(this.#Ms),this.#il)
u(this.#sl,this.#ll,this.#ui.N$z)
u(this.#nl,this.#rl,this.#ui.N$X)
h(100)}}t.$.N$AvC=l})();(function(){"use strict"
t.$.N$2t,t.$.N$Tit,t.$.N$on,t.$.N$Rit
const e=t.$.N$AvC,i=t.$.N$Kit,s=t.$.N$ZFl,l=t.$.N$sFl,n=(t.$.N$9t,t.$.N$4t,t.$.N$8t),r=t.$.N$ljl
class o extends r{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$jvC",["N$I0",this.#el,"N$gZ",this.#Ms,"N$6cC",this.#hl,"N$kkl",this.#g,"N$9cC",this.#Nl,"N$5nC",this.#al,"range",this.#ui,"N$7cC",this.#ul,"N$4cC",this.#cl,"N$JZ",this.#Cl,"N$thC",this.#dl])}#el
#g
#hl
#ul
#Nl
#cl
#ui
get range(){return this.#ui}#dl
get N$thC(){return this.#dl}#Ms
get N$gZ(){return this.#Ms}#Cl
set N$JZ(e){this.#Cl=e
t.gs("N$JZ",e)}get N$JZ(){return this.#Cl}#al=null
set N$5nC(e){this.#al=e
t.gs("N$5nC",e)}get N$5nC(){return this.#al}static get N$eMl(){return"_s3m"}N$0nC(t,e,s){super.init()
this.#Cl=17
this.#Ms=t
this.#ui=e
this.#dl=s
let l=new i
l.N$JZ=this.#Cl
l.N$zZ=0
l.N$XZ=160
this.#el=l}N$sMl(){super.N$sMl()
function e(e,i,s){let l=new r(t.n,"N$rCl",e)
i.N$tCl("_o3m")
l.N$GNl(i)
s.N$tCl("_u3m")
l.N$GNl(s)
return l}let i=new $(t.n,"N$ihC",this.#el)
i.action=()=>{this.N$shC(i)}
let s=new $(t.n,"N$ihC",this.#el)
s.action=()=>{this.N$shC(s)}
let o=new t.$.N$PvC(t.n,"N$UcC",0)
let h=new t.$.N$PvC(t.n,"N$UcC",2)
let N=new t.$.N$PvC(t.n,"N$UcC",0)
let a=new t.$.N$PvC(t.n,"N$UcC",2)
o.action=()=>{i.position+=1}
h.action=()=>{i.position-=1}
N.action=()=>{s.position+=1}
a.action=()=>{s.position-=1}
let u=new r(t.n,"N$rCl","_a3m")
u.N$xMl(new n(198,320),true)
let c=new l(t.n,"N$W6",t=>{t.N$eOl(t=>{this.#ul.N$pcC(t,"#000","#000")})})
u.N$wMl(c)
this.N$GNl(e("_f3m",o,h))
this.N$GNl(u)
this.N$GNl(e("_l3m",N,a))
u.N$GNl(i)
u.N$GNl(s)
this.#Nl=i
this.#cl=s
this.#g=u
this.#hl=c
this.N$GrC()}N$GrC(){let i=this.#Nl
let s=this.#cl
this.#Ms
let l=this.#dl.maximum
let r=this.#dl.minimum
i.N$ohC=l
i.position=this.#ui.N$z
i.N$uhC=r
s.N$ohC=l
s.position=this.#ui.N$X
s.N$uhC=r
let o=new e(t.n,"N$hcC",this.#Ms,this.#ui,this.#el,new n(198,320))
this.#ul=o
i.N$ahC(o.N$GcC,o.N$KcC)
s.N$ahC(o.N$5cC,o.N$ZcC)
this.#hl.N$EOl()}N$shC(t){let e=t.position
let i=false
if(t==this.#Nl){let t=this.#ui.N$z
if(e!=t){this.#ui.N$z=e
i=true}}else if(t==this.#cl){let t=this.#ui.N$X
if(e!=t){this.#ui.N$X=e
i=true}}if(i){this.N$GrC()
this.#al?.()}}}t.$.N$0pC=o
class $ extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$IvC",["N$I0",this.#el,"N$uhC",this.#pl,"N$fhC",this.#fl,"N$vHl",this.#gl,"position",this.#wl,"N$ohC",this.#ml])}#el
get N$I0(){return this.#el}#gl
#fl=0
#ml=0
set N$ohC(e){this.#ml=e
t.gs("N$ohC",e)}get N$ohC(){return this.#ml}#pl=0
set N$uhC(e){this.#pl=e
t.gs("N$uhC",e)}get N$uhC(){return this.#pl}#wl=0
get position(){return this.#wl}static get N$eMl(){return"_c3m"}N$ihC(t){super.init()
this.#el=t}N$sMl(){super.N$sMl()
this.#gl=new r(t.n,"N$rCl","_h3m")
this.N$GNl(this.#gl)}N$ahC(t,e){let i=this.style
i.left=t.x+"px"
i.width=t.width+"px"
let s=this.#gl.style
s.top=e.y+"px"
s.height=e.height+"px"}set position(t){t>this.#ml&&(t=this.#ml)
t<this.#pl&&(t=this.#pl)
if(this.#wl!=t){this.#wl=t
this.sendAction()}}get N$vHl(){return this.#gl}N$mHl(t){this.position=this.#el.N$6Z(t.y)}N$gHl(){let t=this.N$Bkl.getBoundingClientRect()
let e=this.#gl.N$Bkl.getBoundingClientRect()
this.#fl=e.top-t.top+e.height/2}N$yHl(t,e){this.position=this.#el.N$6Z(this.#fl+e)}}t.$.N$FvC=$})();(function(){"use strict"
const e=t.$.N$ejl,i=(t.$.N$tUv,t.$.N$9Fl),s=t.$.N$wFl
t.$.N$qvC
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$RvC",["direction",this.#bl,"N$oBl",this.#Gi])}#Gi
#bl
get direction(){return this.#bl}static get N$eMl(){return"_p3m"}N$UcC(t){super.init()
this.#bl=t
this.N$1Hl=2
this.N$3Hl=500
this.N$2Hl=100}N$iMl(){let t=super.N$iMl()
let i=e.create("div",{class:"_d3m"})
t.appendChild(i)
return i}N$sMl(){super.N$sMl()
let e=["_v3m","_m3m","_g3m","_y3m"][this.#bl]
let s=[32,35,33,34][this.#bl]
let l=new i(t.n,"N$DBl",s)
this.N$tCl(e)
this.N$GNl(l)
this.#Gi=l}}t.$.N$PvC=l})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$wFl
t.$.N$YpC
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$zvC",["N$e1",this.#yl,"N$DHl",this.#vl,"N$urC",this.#Vl,"N$arC",this.#Ml,"N$hBl",this.#xl,"N$78",this.#Sl,"N$HnC",this.#kl,"N$hnC",this.#D])}#Vl=null
set N$urC(e){this.#Vl=e
t.gs("N$urC",e)}get N$urC(){return this.#Vl}#Ml=0
set N$arC(e){this.#Ml=e
t.gs("N$arC",e)}get N$arC(){return this.#Ml}#kl=0
get N$HnC(){return this.#kl}#D=null
set N$hnC(e){this.#D=e
t.gs("N$hnC",e)}get N$hnC(){return this.#D}#yl=null
set N$e1(e){this.#yl=e
t.gs("N$e1",e)}get N$e1(){return this.#yl}#vl=null
set N$DHl(e){this.#vl=e
t.gs("N$DHl",e)}get N$DHl(){return this.#vl}#Sl=false
get N$78(){return this.#Sl}#xl
set N$hBl(e){this.#xl=e
t.gs("N$hBl",e)}get N$hBl(){return this.#xl}static get N$eMl(){return"_b3m"}N$hHl(){super.N$hHl()
this.N$Ikl("selected",this.N$78)}get N$ghC(){return false}N$yhC(){this.#D?.N$bhC(this)}N$iMl(){let t=super.N$iMl()
let i=e.create("div",{class:"_w3m"})
this.#xl=i
t.appendChild(i)
this.N$whC()
return i}N$EhC(t){this.#D=t
this.N$ghC?this.action=()=>{this.N$yhC()}:this.action=null}N$whC(){}set N$78(t){if(this.#Sl!=t){this.#Sl=t
this.N$hHl()}}set N$HnC(t){if(this.#kl!=t){this.#kl=t
this.#xl.style.minHeight=t+"px"}}}t.$.N$UvC=s
class l extends s{}t.$.N$6pC=l})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$LvC,s=(t.$.N$WvC,t.$.N$UvC)
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$XvC",["N$9nC",this.#Ll,"N$m8",this.#Bl,"N$8nC",this.#Tl,"N$trC",this.#_l,"N$ChC",this.#Il,"N$DhC",this.#Pl,"N$OhC",this.#Rl,"N$4nC",this.#Dl,"N$erC",this.#El,"N$LhC",this.#Gl,"N$2nC",this.#Al,"N$ThC",this.#jl,"title",this.#Ri,"N$tlC",this.#os,"N$ShC",this.#ql])}#ql=null
#os=null
#jl=null
#Il=null
#Gl=null
#Rl=null
#Pl=null
#Tl=false
get N$8nC(){return this.#Tl}#Ri=null
set title(e){if(this.#Ri!==e){this.#Ri=e
this[t.o](0)}t.gs("title",e)}get title(){return this.#Ri}#Al=null
set N$2nC(e){if(this.#Al!==e){this.#Al=e
this[t.o](0)}t.gs("N$2nC",e)}get N$2nC(){return this.#Al}#Bl=null
get N$m8(){return this.#Bl}#Ll=false
set N$9nC(e){if(this.#Ll!==e){this.#Ll=e
this[t.o](0)}t.gs("N$9nC",e)}get N$9nC(){return this.#Ll}#_l=false
set N$trC(e){if(this.#_l!==e){this.#_l=e
this[t.o](0)}t.gs("N$trC",e)}get N$trC(){return this.#_l}#Dl=null
set N$4nC(e){this.#Dl=e
t.gs("N$4nC",e)}get N$4nC(){return this.#Dl}#El=null
set N$erC(e){this.#El=e
t.gs("N$erC",e)}get N$erC(){return this.#El}static get N$eMl(){return"_x3m"}get N$ghC(){return true}N$uMl(){let t=this.N$hBl
if(!t)return
function i(i,s,l){e.remove(s)
i&&!s?s=e.create("div",{class:l}):!i&&s&&(s=null)
s&&e.append(t,s)
return s}this.#Il=i(this.#Ll,this.#Il,"_k3m")
this.#Rl=i(this.#Bl,this.#Rl,"_j3m")
this.#ql=i(this.#Ri||this.#Al,this.#ql,"_q3m")
this.#os=i(this.#Ri,this.#os,"_z3m")
this.#jl=i(this.#Al,this.#jl,"_e4m")
this.#Gl=i(!this.#Ll,this.#Gl,"_t4m")
if(this.#ql){if(this.#os){this.#ql.appendChild(this.#os)
this.#os.innerHTML=this.#Ri??""}if(this.#jl){this.#ql.appendChild(this.#jl)
this.#jl.innerHTML=this.#Al??""}}if(this.#Rl){e.empty(this.#Rl)
this.#Pl&&e.append(this.#Rl,this.#Pl)}this.N$Ikl("_n4m",this.#_l)
{let t=this.#Ll?"menuitemcheckbox":"menuitemradio"
this.setAttribute("role",t)
let e=this.N$e1
e&&e!=this.#Ri?this.setAttribute("aria-label",e):this.removeAttribute("aria-label")
this.setAttribute("aria-checked",this.#Tl?"true":"false")}}set N$8nC(t){if(this.#Tl!=t){this.#Tl=t
this.N$Ikl("_r4m",t)}}set N$m8(t){if(this.#Bl!=t){this.#Bl=t
this.#Pl=t?i.N$Wt.N$gcC([t],0):null
this.N$whC()}}}t.$.N$3pC=l})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$LvC,s=(t.$.N$WvC,t.$.N$UvC)
class l extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$VvC",["N$zhC",this.#Ql,"N$JhC",this.#Ol,"N$XhC",this.#Fl,"N$nrC",this.#Hl,"N$U2",this.#zl,"N$RhC",this.#Wl,"N$knC",this.#Ul,"title",this.#Ri,"N$tlC",this.#os,"N$rrC",this.#Zl])}#os=null
#Wl=null
#Ql=null
#Fl=null
#Ol=null
#Ri=null
set title(e){if(this.#Ri!==e){this.#Ri=e
this[t.o](0)}t.gs("title",e)}get title(){return this.#Ri}#Hl=null
get N$nrC(){return this.#Hl}#zl=null
set N$U2(e){if(this.#zl!==e){this.#zl=e
this[t.o](0)}t.gs("N$U2",e)}get N$U2(){return this.#zl}#Zl=false
get N$rrC(){return this.#Zl}#Ul=null
set N$knC(e){this.#Ul=e
t.gs("N$knC",e)}get N$knC(){return this.#Ul}static get N$eMl(){return"_i4m"}get N$ghC(){return true}N$uMl(){this.N$whC()}N$whC(){let t=this.N$hBl
if(!t)return
function i(i,s,l){e.remove(s)
i&&!s?s=e.create("div",{class:l}):!i&&s&&(s=null)
s&&e.append(t,s)
return s}this.#os=i(this.#Ri,this.#os,"_s4m")
this.#Wl=i(this.#zl,this.#Wl,"_o4m")
this.#Fl=i(this.#Hl,this.#Fl,"_u4m")
this.#Ql=i(true,this.#Ql,"_a4m")
this.#os&&(this.#os.innerHTML=this.#Ri??"")
this.#Wl&&(this.#Wl.innerHTML=this.#zl??"")
if(this.#Fl){e.empty(this.#Fl)
this.#Ol&&e.append(this.#Fl,this.#Ol)}{this.setAttribute("role","menuitem")
this.setAttribute("aria-haspopup","true")
let t=this.N$e1
t&&t!=this.#Ri?this.setAttribute("aria-label",t):this.removeAttribute("aria-label")}}set N$rrC(t){if(this.#Zl!=t){this.#Zl=t
this.N$Ikl("_f4m",this.#Zl)}}set N$nrC(t){if(this.#Hl!=t){this.#Hl=t
this.#Ol=t?i.N$Wt.N$gcC(t,1):null
this.N$whC()}}}t.$.N$JpC=l})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$UvC
class s extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$JvC",["N$Det",this.#Kl,"N$ZhC",this.#Jl,"N$Het",this.#Xl,"N$5hC",this.#Yl,"title",this.#Ri,"N$tlC",this.#os])}#os=null
#Jl=null
#Yl=null
#Ri=null
set title(e){this.#Ri=e
t.gs("title",e)}get title(){return this.#Ri}#Kl=null
set N$Det(e){this.#Kl=e
t.gs("N$Det",e)}get N$Det(){return this.#Kl}#Xl=null
set N$Het(e){this.#Xl=e
t.gs("N$Het",e)}get N$Het(){return this.#Xl}static get N$eMl(){return"_l4m"}N$whC(){let t=this.N$hBl
if(!t)return
t.classList.add("_c4m")
function i(i,s,l){e.remove(s)
i&&!s?s=e.create("div",{class:l}):!i&&s&&(s=null)
s&&e.append(t,s)
return s}this.#os=i(this.#Ri,this.#os,"_h4m")
this.#Jl=i(this.#Kl,this.#Jl,"_p4m")
this.#Yl=i(this.#Xl,this.#Yl,"_d4m")
this.#os&&(this.#os.innerHTML=this.#Ri??"")
this.#Jl&&(this.#Jl.innerHTML=this.#Kl??"")
this.#Yl&&(this.#Yl.innerHTML=this.#Xl??"")}}t.$.N$7pC=s})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$UvC,i=t.$.N$5Fl,s=t.$.N$8t,l=t.$.N$ljl
class n extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$KvC",["N$srC",this.#tn,"N$irC",this.#en,"N$4nC",this.#Dl,"N$NaC",this.#ni,"title",this.#Ri,"N$QfC",this.#ts])}#ts
#ni
#Ri=null
get title(){return this.#Ri}#Dl=null
set N$4nC(e){this.#Dl=e
t.gs("N$4nC",e)}get N$4nC(){return this.#Dl}#en=null
get N$irC(){return this.#en}#tn=[]
get N$srC(){return this.#tn}static get N$eMl(){return"_v4m"}N$sMl(){super.N$sMl()
let e=new l(t.n,"N$rCl","_m4m")
e.N$bMl=this.#Ri??""
let n=new i
n.N$tCl("_g4m")
n.N$RHl="#0070FF"
n.N$xMl(new s(241,44),true)
n.N$jHl=10
n.N$IHl=15
n.action=()=>{this.N$7hC()}
this.N$GNl(e)
this.N$GNl(n)
this.#ts=e
this.#ni=n}N$7hC(){if(!this.#tn)return
let t=this.#ni.value
let e=this.#tn[t]
if(this.#en!=e){this.#en=e
this.N$yhC()}}N$2hC(){let t=this.#tn.indexOf(this.#en)??-1
if(t>=0){this.#ni.value=t
this.#ni.N$OHl=this.#tn.length}}set title(t){if(this.#Ri!=t){this.#Ri=t
this.#ts.N$bMl=t}}set N$irC(t){if(this.#en!=t){this.#en=t
this.N$2hC()}}set N$srC(t){if(this.#tn!=t){this.#tn=t
this.N$2hC()}}}t.$.N$2pC=n})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$wFl,s=t.$.N$UvC,l=t.$.N$ljl,n=t.$.N$8t
class r extends s{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$QvC",["control",this.#in,"N$4nC",this.#Dl,"title",this.#Ri,"N$QfC",this.#ts])}#ts
#in
#Ri=null
get title(){return this.#Ri}#Dl=null
set N$4nC(e){this.#Dl=e
t.gs("N$4nC",e)}get N$4nC(){return this.#Dl}static get N$eMl(){return"_y4m"}N$sMl(){super.N$sMl()
let e=new l(t.n,"N$rCl","_b4m")
let i=new o
i.N$tCl("_w4m")
i.N$xMl(new n(50,30),true)
i.action=()=>{this.N$yhC()}
this.N$GNl(e)
this.N$GNl(i)
this.#ts=e
this.#in=i}set title(t){if(this.#Ri!=t){this.#Ri=t
this.#ts.N$bMl=t}}set N$orC(t){this.#in.N$orC=t}get N$orC(){return this.#in.N$orC}}t.$.N$9pC=r
class o extends i{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$YvC",["N$ZMl",this.#ge,"N$orC",this.#sn,"N$tpC",this.#ln,"N$9hC",this.#nn,"N$4hC",this.#rn])}#nn
#rn
#ln
#ge=0
#sn=false
get N$orC(){return this.#sn}N$iMl(){let t=super.N$iMl()
t.setAttribute("role","checkbox")
e.append(t,[this.#nn=e.create("div",{class:"_x4m"}),this.#rn=e.create("div",{class:"_k4m"}),this.#ln=e.create("div",{class:"_j4m"})])
this.N$ipC(false)
return t}N$ipC(t){if(this.#ge){e.stop(this.#ge)
this.#ge=0}let i=24
let s=4
let l=this.#sn
let n=l?s:i
let r=l?i:s
let o=l?0:1
let $=l?1:0
if(t)this.#ge=e.animate(t?200:0,t=>{t=e.ease(t)
let i=e.lerp(n,r,t)
let s=e.lerp(o,$,t)
this.#ln.style.left=i+"px"
this.#rn.style.opacity=String(s)})
else{this.#ln.style.left=r+"px"
this.#rn.style.opacity=String($)}}N$spC(t,e){if(this.#sn!=t){this.#sn=t
this.setAttribute("aria-checked",t?"true":"false")
this.N$ipC(e)}}N$eBl(){this.N$spC(!this.#sn,true)
super.N$eBl()}set N$orC(t){this.N$spC(t,false)}}t.$.N$GvC=o})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$mFl,i=(t.$.N$UvC,t.$.N$ljl)
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$0vC",["N$apC",this.#on,"N$opC",this.#$n,"rows",this.#Os])}#$n=null
get N$opC(){return this.#$n}#on=null
get N$apC(){return this.#on}#Os=[]
get rows(){return this.#Os}N$lpC(t,e){this.#$n=t
this.#on=e}}t.$.N$ZvC=s
class l{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$1vC",["cells",this.#hn])}#hn=[]
get cells(){return this.#hn}}t.$.N$5vC=l
class n extends e{constructor(e,i,...s){let l=t.x
e==l||e==t.n?super(l,i,...s):super(l,"",e,i,...s)
t.i(this,e,i,...s)}[t.g](){super[t.g]?.()
t.gi("N$6vC",["N$CnC",this.#Nn,"N$bpC",this.#an,"N$TnC",this.#un,"N$gpC",this.#cn,"N$vpC",this.#Cn,"N$ppC",this.#dn,"N$EpC",this.#pn,"N$xpC",this.#fn,"N$J2",this.#K,"N$cpC",this.#gn])}#gn=0
#dn=[]
#Cn=[]
#cn=[]
#K=[]
#an=new Map
#pn=null
#fn=0
#Nn=[]
get N$CnC(){return this.#Nn}#un=null
set N$TnC(e){this.#un=e
t.gs("N$TnC",e)}get N$TnC(){return this.#un}static get N$eMl(){return"_q4m"}N$bhC(t){this.#pn=t
this.#un?.(t)}N$AnC(){this.#gn++
this.#dn=[]
this.#Cn=[]
this.#cn=[]
this.#pn&&(this.#fn=this.#pn.N$Bkl.offsetTop-this.N$uPl.y)}N$OnC(){this.#gn--
if(this.#gn)return
this.N$hMl()
let e=new Map
let s=[]
for(let l of this.#dn){let n=l.N$opC
let r=l.N$apC
if(n){let e=new i(t.n,"N$rCl","_z4m")
e.textContent=n
this.N$GNl(e)}let o=new i(t.n,"N$rCl","_e5m")
this.N$GNl(o)
for(let n of l.rows){let l=new i(t.n,"N$rCl","_t5m")
for(let t of n.cells){let i=t.N$urC
i&&e.set(i,t)
s.push(t)
t.N$EhC(this)
l.N$GNl(t)}o.N$GNl(l)}if(r){let e=new i(t.n,"N$rCl","_n5m")
e.textContent=r
this.N$GNl(e)}}this.#an=e
this.#Nn=s
this.#K=this.#dn
this.#dn=[]
this.#Cn=[]
this.#cn=[]
if(this.#pn){let t=this.N$uPl
let e=this.#pn.N$Bkl.offsetTop-t.y
if(e!=this.#fn){t.y+=e-this.#fn
this.N$uPl=t}}}N$DnC(e,i){let l=new s(t.n,"N$lpC",e,i)
this.#dn.push(l)
this.#Cn=l.rows}N$lkl(){let t=new l
this.#Cn.push(t)
this.#cn=t.cells}N$iHl(t){this.#cn.push(t)}N$7nC(t,e){let i=this.#an.get(t)
i instanceof e||(i=new e)
return i}}t.$.N$VpC=n})()})()
