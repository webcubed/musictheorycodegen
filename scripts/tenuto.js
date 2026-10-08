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
let n=s[t++]
n===void 0&&i.push(`'${e}'`)}if(i.length)try{throw new Error(`'${e}' has undefined props after init: ${i}`)}catch(e){t.r?.(e)}}function i(e,s){if(s===void 0)try{throw new Error(`'${e}' is undefined`)}catch(e){t.r?.(e)}}function n(e,s){if(s===void 0)try{throw new Error(`Setting '${e}' to undefined.`)}catch(e){t.r?.(e)}}function l(t){globalThis.console?.log(t)}if(!t.g){t.g=e
t.gi=s
t.gg=i
t.gs=n
t.r=l
let r=t.i
t.i=function(s,i,...n){r(s,i,...n)
i!==t.x&&s[e]?.()}}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")];(function(){"use strict"
function e(t){let e=[[15,0],[25,1],[35,1],[45,0],[55,0],[65,1],[75,2],[65,4],[75,4],[15,4],[25,4],[35,4],[16,7],[26,7],[35,7],[46,7],[56,7],[16,8],[26,8],[35,8],[46,8],[56,8],[15,1],[25,2],[34,0],[45,1],[55,1],[55,0],[64,0],[74,0],[75,2],[74,4],[15,4],[25,4],[34,4],[45,4],[25,7],[35,7],[46,7],[55,7],[65,7],[25,8],[35,8],[46,8],[55,8],[65,8],[45,13],[64,9],[64,10],[64,11],[64,12],[34,3],[0,0],[0,0],[0,0],[26,7],[66,7],[35,0],[34,0],[34,1],[65,0],[64,0],[64,1],[34,1],[35,1],[35,0],[64,1],[65,1],[65,0],[15,5],[25,6],[35,6],[45,5],[55,4],[65,6],[75,8],[15,6],[25,8],[34,5],[34,16],[45,6],[55,6],[55,4],[64,5],[74,4],[75,7],[65,0],[75,0],[15,0],[25,0],[35,0],[74,0],[15,0],[25,0],[34,0],[45,0],[16,2],[26,2],[35,2],[46,2],[56,2],[25,2],[35,2],[46,2],[55,2],[65,2],[55,3],[55,15],[55,3],[55,15],[64,0]][t]
return e}class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$ait",["N$CQ",this.#t,"N$TQ",this.#e,"tag",this.#s])}#e
get N$TQ(){return this.#e}#t
get N$CQ(){return this.#t}#s
get tag(){return this.#s}N$AQ(s){let i=e(s)
if(!i)throw new Error(`$D$48$${s}`)
let[n,l]=i
this.#s=s
this.#e=new t.$.N$fit(t.n,"N$AQ",n)
this.#t=new t.$.N$lit(t.n,"N$AQ",l)}}t.$.N$uit=s})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$cit",["N$OQ",this.#i,"tag",this.#s])}#i
get N$OQ(){return this.#i}#s
get tag(){return this.#s}static N$DQ(t){let e=t>=0&&t<=3
if(e||t==10||t==13)return 3
return 4}N$AQ(e){let s=34
let i=35
let n=54
let l=55
let r=56
let $=66
let N=74
let a=75
let h={[0]:[i,l],[1]:[s,l],[2]:[s,n],[3]:[i,r],[4]:[i,l,N],[5]:[i,l,a],[6]:[s,l,N],[7]:[s,n,73],[8]:[s,n,N],[14]:[s,l,a],[15]:[i,r,N],[16]:[i,r,a],[9]:[i,l,$],[10]:[i,$],[11]:[i,46,$],[12]:[i,47,$],[13]:[s,64],[17]:[25,l],[18]:[45,l],[19]:[45,l,N]}[e]
if(!h)throw new Error(`$D$58$${e}`)
this.#s=e
this.#i=h.map(e=>new t.$.N$fit(t.n,"N$AQ",e))}N$PQ(t){let e=this.#s
let s=t.tag
if(e==s)return true
let i=false
function n(t,n){e==t&&s==n&&(i=true)
e==n&&s==t&&(i=true)}n(17,18)
return i}N$e(t){return this.#s==t.tag}}t.$.N$lit=e})();(function(){"use strict"
const e=t.$.N$2t
t.$.N$an
function s(t,e,s){if(e>=0&&e<t.length){let i=t[e]
return i.N$HQ(s)}return 0}class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$pit",["N$WQ",this.#n,"N$qQ",this.#l,"N$BQ",this.#r,"N$VQ",this.#$,"N$FQ",this.#N,"N$UQ",this.#a])}#r
get N$BQ(){return this.#r}#N
get N$FQ(){return this.#N}#l
get N$qQ(){return this.#l}#a
get N$UQ(){return this.#a}#n
get N$WQ(){return this.#n}#$
get N$VQ(){return this.#$}static get N$KQ(){return[0,3,1,4,7,5,8,9,2]}N$QQ(e){let s
let i
let r=false
let $=false
let N=0
function a(t){return(t+1)*12}function h(t){return 0+a(t)}function u(t){return 2+a(t)}function o(t){return 4+a(t)}function c(t){return 7+a(t)}function f(t){return 9+a(t)}function g(t){return 11+a(t)}function d(e,s,i){return new n(t.n,"N$GQ",e,s,i,0)}function p(e,s){return new l(t.n,"N$YQ",e,s)}if(e==0){s=[d(o(4),1,0),d(g(3),2,.1),d(c(3),3,.25),d(u(3),4,.5),d(f(2),5,.75),d(o(2),6,1)]
i=[p(3,false),p(5,false),p(7,false),p(9,false),p(12,true),p(15,false),p(17,false)]}else if(e==1){s=[d(c(2),5,.4),d(u(2),6,.6),d(f(1),7,.8),d(o(1),8,1)]
i=[p(3,false),p(5,false),p(7,false),p(9,false),p(12,true),p(15,false),p(17,false)]}else if(e==2){s=[d(o(5),1,0),d(f(4),1,0),d(u(4),2,.25),d(c(3),2,.5)]
i=[p(3,false),p(5,false),p(7,false),p(10,false),p(12,true),p(15,false),p(17,false)]
$=true}else if(e==3){s=[d(o(4),1,0),d(g(3),2,.1),d(c(3),3,.25),d(u(3),4,.5),d(f(2),5,.75),d(o(2),6,1),d(g(1),7,1)]
i=[p(3,false),p(5,false),p(7,false),p(9,false),p(12,true),p(15,false),p(17,false)]}else if(e==4){s=[d(c(2),5,.4),d(u(2),6,.6),d(f(1),7,.8),d(o(1),8,1),d(g(0),9,1)]
i=[p(3,false),p(5,false),p(7,false),p(9,false),p(12,true),p(15,false),p(17,false)]}else if(e==5){s=[d(c(4),2,.3),d(h(4),2,.2),d(o(4),1,.1),d(f(4),1,0)]
i=[p(5,false),p(7,false),p(10,false),p(12,true),p(15,false)]}else if(e==7){s=[d(h(3),4,.2),d(c(2),5,.4),d(u(2),6,.6),d(f(1),7,.8),d(o(1),8,1),d(g(0),9,1)]
i=[p(3,false),p(5,false),p(7,false),p(9,false),p(12,true)]}else if(e==8){s=[d(f(4),1,0),d(o(4),1,.1),d(h(4),2,.2),d(c(4),1,.3)]
i=[p(5,false),p(7,false),p(10,false),p(12,true),p(15,false)]}else{if(e!=9)throw new Error(`$D$68$${e}`)
s=[d(u(4),1,0),d(g(3),2,.1),d(c(3),3,.25),d(u(3),4,.5),new n(t.n,"N$GQ",c(4),1,0,5)]
i=[p(3,false),p(5,false),p(7,false),p(10,false),p(12,true),p(15,false),p(17,false)]
r=true
N=4}this.#r=e
this.#N=s
this.#l=i
this.#a=$
this.#n=r
this.#$=N}N$ZQ(t){return s(this.N$FQ,t.N$0Q,t.N$5Q)}N$1Q(t,e){return s(this.N$FQ,t,e)}set N$6Q(t){let e=this.N$FQ
for(let s=0,i=Math.min(e.length,t.length);s<i;s++)e[s].N$6Q=t[s]}get N$6Q(){return this.N$FQ.map(t=>t.N$6Q)}set N$3Q(t){let e=this.N$FQ
for(let s=0,i=Math.min(e.length,t.length);s<i;s++){let i=t[s]
let n=e[s]
let l=i-n.N$7Q
n.N$6Q=l}}get N$3Q(){return this.N$FQ.map(t=>t.N$7Q+t.N$6Q)}set N$2Q(t){let e=this.N$FQ
for(let t of e)t.N$9Q=false
for(let s of t)e[s].N$9Q=true}get N$2Q(){let t=[]
let e=0
for(let s of this.N$FQ){s.N$9Q&&t.push(e)
e++}return t}N$8Q(t,e){if(t<0||t>=this.N$FQ.length)return false
let s=this.N$FQ[t]
if(!s.N$9Q)return false
if(this.N$WQ)return e>=s.N$4Q
return true}N$eG(t){return this.N$8Q(t.N$0Q,t.N$5Q)}N$tG(s,i){let n=new $(t.n,"N$nG",i)
for(let i of this.N$2Q){let l=this.N$FQ[i]
let $=l.N$4Q
e.each(s,e=>{if(e>=$){let s=new r(t.n,"N$rG",i,e)
let $=l.N$HQ(e)
n.N$iG(s,$)}})}return n}}t.$.N$hit=i
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$vit",["N$4Q",this.#h,"N$9Q",this.#u,"N$lG",this.#o,"N$7Q",this.#c,"N$aG",this.#f,"N$6Q",this.#g])}#g=0
set N$6Q(e){this.#g=e
t.gs("N$6Q",e)}get N$6Q(){return this.#g}#u=true
set N$9Q(e){this.#u=e
t.gs("N$9Q",e)}get N$9Q(){return this.#u}#c
get N$7Q(){return this.#c}#f
get N$aG(){return this.#f}#o
get N$lG(){return this.#o}#h
get N$4Q(){return this.#h}N$GQ(t,e,s,i){this.#c=t
this.#f=e
this.#o=s
this.#h=i}N$HQ(t){return this.N$7Q+t-this.N$4Q+this.N$6Q}N$pG(){return this.N$7Q+this.N$6Q}}t.$.N$dit=n
class l{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$git",["N$5Q",this.#d,"N$vG",this.#p])}#d
get N$5Q(){return this.#d}#p
get N$vG(){return this.#p}N$YQ(t,e){this.#d=t
this.#p=e}}t.$.N$mit=l
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$bit",["N$5Q",this.#d,"N$0Q",this.#w])}#w
get N$0Q(){return this.#w}#d
get N$5Q(){return this.#d}static N$yG(e){return e.map(e=>new r(t.n,"N$rG",e[0],e[1]))}static N$bG(t){return e.map(t,t=>[t.N$0Q,t.N$5Q])}N$rG(t,e){this.#w=t
this.#d=e}N$e(t){return this.#w==t.N$0Q&&this.#d==t.N$5Q}compare(t){let e=t.N$0Q
if(this.#w==e)return this.#d-t.N$5Q
return this.#w-e}}t.$.N$yit=r
class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Eit",["N$wG",this.#y,"N$CG",this.#m,"N$SG",this.#T,"N$TG",this.#S])}#y
#T
#S
get N$TG(){return this.#S}#m
get N$CG(){return this.#m}N$nG(t){this.#y=new Map
this.#T=new Set
this.#S=[]
this.#m=t}N$iG(t,e){let s=this.#y
let i=this.#T
let n=this.#S
this.N$CG||(e%=12)
let l=s.get(e)
if(!l){l=[]
s.set(e,l)}l.push(t)
if(!i.has(e)){i.add(e)
n.push(e)
n.sort()}}N$LG(t){this.#m||(t%=12)
return this.#y.get(t)??[]}}t.$.N$wit=$})();(function(){"use strict"
t.$.N$2t,t.$.N$Sit,t.$.N$yn
function e(t){let e=t%7
return e==1||e==4||e==5}class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$xit",["N$DG",this.#b,"N$OG",this.#x,"quality",this.#v,"type",this.#M])}#v
get quality(){return this.#v}#M
get type(){return this.#M}#x
get N$OG(){return this.#x}#b
get N$DG(){return this.#b}static N$HG(t){return t+70}N$BG(t,s){let i=s-1
let n=0
let l=[0,2,4,5,7,9,11]
n+=l[i%7]
n+=12*Math.floor(i/7)
n+=t
t<=-2&&e(s)&&n++
this.#v=t
this.#M=s
this.#x=i
this.#b=n}N$jG(t,s){let i=s.N$FG-t.N$FG
let n=s.N$IG-t.N$IG
if(n<0){i=-i
n=-n}let l=Math.floor(n/7)*12
let r=[0,2,4,5,7,9,11][n%7]
let $=l+r
let N=i-$
let a=n+1
N<=-1&&e(a)&&N--
this.N$BG(N,a)}N$AQ(t){let s=Math.floor(t/10)
let i=t%10-5
e(s)&&i<0&&i--
this.N$BG(i,s)}N$e(t){return this.#x==t.N$OG&&this.#b==t.N$DG}N$qG(){return[15,16,24,25,26,34,35,45,46,54,55,56,64,65,66,74,75,0].includes(this.tag)}get tag(){let t=this.#M
let s=this.#v
let i=t*10+5+s
e(t)&&s<=-2&&i++
return i}}t.$.N$fit=s})();(function(){"use strict"
t.$.N$2t,t.$.N$gn,t.$.N$Tit,t.$.N$fit,t.$.N$Nit,t.$.N$an,t.$.N$yn,t.$.N$bn
function e(t,e,s){let i=[12,14,16,17,19,21,23]
let n=i[t%7]
n+=s*12
n+=e
return n}function s(t,e){if(e==0)return 0
let s=Math.abs(e)
let i=Math.floor(s/7)+1
return e<0?[6,4,2,7,5,3,1][t%7]<=s%7?-i:1-i:[2,4,6,1,3,5,7][t%7]<=s%7?i:i-1}function i(t,e,i){let n=s(t,i)
return e==n?-100:e}class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$kit",["N$RG",this.#Q,"N$zG",this.#k,"quality",this.#v])}#Q
get N$RG(){return this.#Q}#v
get quality(){return this.#v}#k
get N$zG(){return this.#k}static N$XG(t,e){t==-2&&(t=28)
return t+e}static N$VG(t){return Math.floor(t/10)}static N$JG(t){return t%10-5}static N$KG(t,e){return t*10+5+e}N$QG(t,e,s){this.#Q=t
this.#v=e
this.#k=s}N$GG(t,e){let s=Math.floor(t/10)
let i=t%10-5
this.N$QG(s,i,e)}N$YG(t,e){let s
if(e){let e=[5,6,15,16,25,35,36,45,46,55,56,65]
s=e[t%12]}else{let e=[5,14,15,24,25,35,44,45,54,55,64,65]
s=e[t%12]}let i=Math.floor(t/12)-1
this.N$GG(s,i)}N$ZG(t){this.N$YG(t,true)}N$0G(t,e,s,l){let r=n.N$XG(t,l)
let $=r%7
let N=Math.floor(r/7)
let a
if(s==-100){let t=i($,0,e)
a=t==0?e<0?-1:1:t==-100?0:t}else a=s
this.N$QG($,a,N)}N$5G(t,e,s){this.N$0G(t,e,-100,s)}N$e(t){return this.#Q==t.N$RG&&this.#k==t.N$zG&&this.#v==t.quality}N$1G(t){t==-2&&(t=28)
return this.#k*7+this.#Q-t}N$6G(t){return i(this.#Q,this.#v,t)}N$3G(t){return this.N$7G(t,true)}N$7G(s,i){let l=i?1:-1
let r=this.#Q+l*s.N$OG
let $=this.#k
let N=Math.floor(r/7)
$+=N
r<0&&(r+=N*-7)
r%=7
let a=e(r,0,$)
let h=this.N$0+l*s.N$DG-a
return new n(t.n,"N$QG",r,h,$)}N$2G(t){return this.N$9G(t,true,0)}N$9G(t,e,s){let i=[this].concat(t.map(t=>this.N$7G(t,e)))
while(s){let t=i[0]
if(t){i.shift()
i.push(t.N$8G(1))}--s}return i}N$8G(e){return new n(t.n,"N$QG",this.#Q,this.#v,this.#k+e)}get N$0(){return e(this.#Q,this.#v,this.#k)}get tag(){return this.#Q*10+5+this.#v}get N$FG(){return e(this.#Q,this.#v,this.#k)-12}get N$IG(){return this.#k*7+this.#Q}}t.$.N$Cit=n})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$fit,i=(t.$.N$Lit,t.$.N$Nit,t.$.N$Cit)
t.$.N$yn,t.$.N$bn,t.$.N$Ait
const n=[3,0,4,1,5,2,6]
function l(t){throw new Error(`$D$78$${t}`)}function r(t){let e=t==0||t==20
let s=t==1||t==10||t==11||t==12||t==25
if(e)return 0
if(s)return 3
if(t==21)return 2
if(t==22)return 4
if(t==23)return-1
if(t==24)return 1
if(t==26)return 5
l(t)}function $(t,s){let l=r(t)
let $=s+(l+1)
let N=n[e.mod($,7)]
let a=Math.floor($/7)
return i.N$KG(N,a)}function N(t,s,i){let l=r(t)
if(!e.isNumber(l))return 0
let $=n.indexOf(s)+i*7
return $-(l+1)}class a{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Mit",["N$4G",this.#A,"N$tY",this.#I,"tag",this.#s])}#A
#I
#s
get tag(){return this.#s}static N$rY(t,e){return $(t,e)}static N$iY(e,s,n){return new i(t.n,"N$GG",$(e,s),n)}static N$sY(t,e){return N(t,e.N$RG,e.quality)}static N$oY(t){return this.N$uY(t,0,false)}static N$uY(t,e,s){s&&(t!=12&&t!=11||(t=10))
return t==12&&e==1||t==25?10:t==20?0:t}static N$aY(t,e){return this.N$fY(t,e,0,false)}static N$fY(t,e,s,i){return this.N$uY(t,s,i)==this.N$uY(e,s,i)}static N$lY(t){if(t>=0&&t<=26)return 6
if(t==30)return 4
if(t==31||t==32)return 5
if(t==33)return 11
return 0}static N$cY(e,s){let n=new a(t.n,"N$AQ",e)
let l=new i(t.n,"N$ZG",0)
let r=n.N$hY(l,s)
return r.map(t=>t.N$0)}N$AQ(t){let e
let s=null
if(t==0||t==20)e=[25,35,45,55,65,75]
else if(t==1||t==10||t==25)e=[25,34,45,55,64,74]
else if(t==11)e=[25,34,45,55,64,75]
else if(t==12){e=[25,34,45,55,65,75]
s=[25,34,45,55,64,74]}else t==21?e=[25,34,45,55,65,74]:t==22?e=[24,34,45,55,64,74]:t==23?e=[25,35,46,55,65,75]:t==24?e=[25,35,45,55,65,74]:t==26?e=[24,34,45,54,64,74]:t==30?e=[25,35,55,65]:t==31?e=[34,45,46,55,74]:t==32?e=[25,35,46,56,66]:t==33?e=[24,25,34,35,45,54,55,64,65,74,75]:l(t)
s||(s=e.slice(0))
this.#s=t
this.#A=e
this.#I=s.reverse()}N$hY(e,i){let n=[]
let l=e.N$8G(1)
i==0||i==2?n.push(e):i==1&&n.push(l)
if(i==0||i==2){for(let i of this.#A){let l=new s(t.n,"N$AQ",i)
n.push(e.N$7G(l,true))}n.push(l)}if(i==1||i==2){for(let i of this.#I){let l=new s(t.n,"N$AQ",i)
n.push(e.N$7G(l,true))}n.push(e)}return n}N$pY(t,e){return a.N$iY(this.tag,t,e)}N$dY(t){return N(this.tag,t.N$RG,t.quality)}}t.$.N$Oit=a})();(function(){"use strict"})();(function(){"use strict"
const e=t.$.N$2t
t.$.N$gn
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Pit",["N$mY",this.#Z,"position",this.#D])}#D
get position(){return this.#D}#Z
get N$mY(){return this.#Z}static N$yY(i,n){return e.map(i,(e,i)=>new s(t.n,"N$bY",e,n[i]))}N$bY(t,e){this.#D=t
this.#Z=e}}t.$.N$Dit=s})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Hit,t.$.N$Bit,t.$.N$jit,t.$.N$Tit,t.$.N$Lit,t.$.N$Nit,t.$.N$an,t.$.N$Cit)
t.$.N$yn,t.$.N$Fit,t.$.N$bn,t.$.N$Ait,t.$.N$Iit,t.$.N$on,t.$.N$qit,t.$.N$Rit
const i=["{b}{b}{b}{b}","{b}{b}{b}","{bb}","{b}","{n}","{#}","{x}","{#}{#}{#}","{#}{#}{#}{#}"]
const n=["Quadruple Flat","Triple Flat","Double Flat","Flat","Natural","Sharp","Double Sharp","Triple Sharp","Quadruple Sharp"]
function l(t,e){return(e?e[t]:"")||""}function r(t,e){return(e?e[t- -4]:"")||""}function $(t,e){let s=[5,e?6:14,15,e?16:24,25,35,e?36:44,45,e?46:54,55,e?56:64,65]
return s[t%12]}function N(t){let e=s.N$VG(t)
let i=s.N$JG(t)
let n=l(e,["C","D","E","F","G","A","H"])
if(t==64)return"B"
if(i==0)return n
{let t=r(i,["eseseses","eseses","eses","es","","is","isis","isisis","isisisis"])
return i<=-1&&(e==2||e==5)?n+t.substr(1):n+t}}function a(t){let e=s.N$VG(t)
let i=s.N$JG(t)
let $=l(e,["C","D","E","F","G","A","B"])
return i==0?$:$+" "+r(i,n)}function h(t){let e=s.N$VG(t)
let i=s.N$JG(t)
let n=l(e,["C","D","E","F","G","A","_B"])
let $=r(i,["bbbb","bbb","bb","b","","#","x","###","####"])
return"{"+n+$+"}"}function u(t,e){if(e==13){if(t==6)return"Di"
if(t==14)return"Ra"
if(t==16)return"Ri"
if(t==24)return"Me"
if(t==36)return"Fi"
if(t==44)return"Se"
if(t==46)return"Si"
if(t==54)return"Le"
if(t==56)return"Li"
if(t==64)return"Te"}let n=e==3||e==4
let $=e==3||e==1
let N=s.N$VG(t)
let a=s.N$JG(t)
let h=l(N,[n?"Ut":"Do","Re","Mi","Fa","Sol","La",$?"Si":"Ti"])
return a==0?h:h+r(a,i)}function o(t){let e=s.N$VG(t)
let i=s.N$JG(t)
let $=l(e,["C","D","E","F","G","eh","B"])
return i==0?$.toLowerCase():$+" "+r(i,n)}function c(t,e){let i=e==3||e==4
let $=e==3||e==1
let N=s.N$VG(t)
let a=s.N$JG(t)
let h=l(N,[i?"Oot":"Doe","Ray","Mee","Fäh","Sol","La",$?"See":"Tea"])
return a==0?h:h+" "+r(a,n)}function f(e,s){return s==14?N(e):s==15?a(e):t.$.N$Uit.N$wY(s)?u(e,s):h(e)}function g(e,s){return s==14?N(e):t.$.N$Uit.N$wY(s)?c(e,s):o(e)}function d(e,s,i,n){let l=$(e,i)
let r=Math.floor(e/12)-1
let N=f(l,s)
n&&(N=t.$.N$Uit.N$wY(s)?N+"^"+(r-1)+"^":s==14?N+"^"+r+"^":N.replace("}",r+"}"))
return N}function p(e,s,i,n){let l=$(e,i)
let r=Math.floor(e/12-1)
let N=g(l,s)
n&&(N=t.$.N$Uit.N$wY(s)?N+" "+(r-1):N+" "+r)
return N}function w(t,e,s){let i=""
e==3||e==4||e==5?i=e==5?""+(t+1):e==3?""+(t-1):""+t:e==1&&(i=s[""+t])
return i}function y(t,e){return w(t,e,{1:"Contra",2:"Great",3:"Small",4:"One-line",5:"Two-line",6:"Three-line",7:"Four-line",8:"Five-line"})}function m(t){switch(t){case 16:return"A1"
case 15:return"P1"
case 14:return"d1"
case 26:return"A2"
case 25:return"M2"
case 24:return"m2"
case 23:return"d2"
case 36:return"A3"
case 35:return"M3"
case 34:return"m3"
case 33:return"d3"
case 46:return"A4"
case 45:return"P4"
case 44:return"d4"
case 56:return"A5"
case 55:return"P5"
case 54:return"d5"
case 66:return"A6"
case 65:return"M6"
case 64:return"m6"
case 63:return"d6"
case 76:return"A7"
case 75:return"M7"
case 74:return"m7"
case 73:return"d7"
case 86:return"A8"
case 85:return"P8"
case 84:return"d8"
case 96:return"A9"
case 95:return"M9"
case 94:return"m9"
case 93:return"d9"
case 106:return"A10"
case 105:return"M10"
case 104:return"m10"
case 103:return"d10"
case 116:return"A11"
case 115:return"P11"
case 114:return"d11"
case 126:return"A12"
case 125:return"P12"
case 124:return"d12"
case 136:return"A13"
case 135:return"M13"
case 134:return"m13"
case 133:return"d13"
case 146:return"A14"
case 145:return"M14"
case 144:return"m14"
case 143:return"d14"
case 156:return"A15"
case 155:return"P15"
case 154:return"d15"
case-1:return""}return""}function T(t){switch(t){case 16:return"Augmented 1st"
case 15:return"Perfect 1st"
case 14:return"Diminished 1st"
case 26:return"Augmented 2nd"
case 25:return"Major 2nd"
case 24:return"Minor 2nd"
case 23:return"Diminished 2nd"
case 36:return"Augmented 3rd"
case 35:return"Major 3rd"
case 34:return"Minor 3rd"
case 33:return"Diminished 3rd"
case 46:return"Augmented 4th"
case 45:return"Perfect 4th"
case 44:return"Diminished 4th"
case 56:return"Augmented 5th"
case 55:return"Perfect 5th"
case 54:return"Diminished 5th"
case 66:return"Augmented 6th"
case 65:return"Major 6th"
case 64:return"Minor 6th"
case 63:return"Diminished 6th"
case 76:return"Augmented 7th"
case 75:return"Major 7th"
case 74:return"Minor 7th"
case 73:return"Diminished 7th"
case 86:return"Augmented 8th"
case 85:return"Perfect 8th"
case 84:return"Diminished 8th"
case 96:return"Augmented 9th"
case 95:return"Major 9th"
case 94:return"Minor 9th"
case 93:return"Diminished 9th"
case 106:return"Augmented 10th"
case 105:return"Major 10th"
case 104:return"Minor 10th"
case 103:return"Diminished 10th"
case 116:return"Augmented 11th"
case 115:return"Perfect 11th"
case 114:return"Diminished 11th"
case 126:return"Augmented 12th"
case 125:return"Perfect 12th"
case 124:return"Diminished 12th"
case 136:return"Augmented 13th"
case 135:return"Major 13th"
case 134:return"Minor 13th"
case 133:return"Diminished 13th"
case 146:return"Augmented 14th"
case 145:return"Major 14th"
case 144:return"Minor 14th"
case 143:return"Diminished 14th"
case 156:return"Augmented 15th"
case 155:return"Perfect 15th"
case 154:return"Diminished 15th"
case-1:return""}return""}function S(t){switch(t){case 16:return"Augmented First"
case 15:return"Perfect First"
case 14:return"Diminished First"
case 26:return"Augmented Second"
case 25:return"Major Second"
case 24:return"Minor Second"
case 23:return"Diminished Second"
case 36:return"Augmented Third"
case 35:return"Major Third"
case 34:return"Minor Third"
case 33:return"Diminished Third"
case 46:return"Augmented Fourth"
case 45:return"Perfect Fourth"
case 44:return"Diminished Fourth"
case 56:return"Augmented Fifth"
case 55:return"Perfect Fifth"
case 54:return"Diminished Fifth"
case 66:return"Augmented Sixth"
case 65:return"Major Sixth"
case 64:return"Minor Sixth"
case 63:return"Diminished Sixth"
case 76:return"Augmented Seventh"
case 75:return"Major Seventh"
case 74:return"Minor Seventh"
case 73:return"Diminished Seventh"
case 86:return"Augmented Eighth"
case 85:return"Perfect Eighth"
case 84:return"Diminished Eighth"
case 96:return"Augmented Ninth"
case 95:return"Major Ninth"
case 94:return"Minor Ninth"
case 93:return"Diminished Ninth"
case 106:return"Augmented Tenth"
case 105:return"Major Tenth"
case 104:return"Minor Tenth"
case 103:return"Diminished Tenth"
case 116:return"Augmented Eleventh"
case 115:return"Perfect Eleventh"
case 114:return"Diminished Eleventh"
case 126:return"Augmented Twelfth"
case 125:return"Perfect Twelfth"
case 124:return"Diminished Twelfth"
case 136:return"Augmented Thirteenth"
case 135:return"Major Thirteenth"
case 134:return"Minor Thirteenth"
case 133:return"Diminished Thirteenth"
case 146:return"Augmented Fourteenth"
case 145:return"Major Fourteenth"
case 144:return"Minor Fourteenth"
case 143:return"Diminished Fourteenth"
case 156:return"Augmented Fifteenth"
case 155:return"Perfect Fifteenth"
case 154:return"Diminished Fifteenth"
case-1:return""}return""}function b(t,e,s){let i=0
switch(t){case 0:i=15
break
case 1:i=24
break
case 2:i=25
break
case 3:i=34
break
case 4:i=35
break
case 5:i=45
break
case 6:i=54
break
case 7:i=55
break
case 8:i=64
break
case 9:i=65
break
case 10:i=74
break
case 11:i=75
break
case 12:i=85
break
case 13:i=94
break
case 14:i=95
break
case 15:i=104
break
case 16:i=105
break
case 17:i=115
break
case 18:i=124
break
case 19:i=125
break
case 20:i=134
break
case 21:i=135
break
case 22:i=144
break
case 23:i=145
break
case 24:i=155
break}let n=e==m
let l=e==S
let r=t===0||t==6||t==12||t==24
if(s&&n)return e(i)
if(s&&r){if(t===0)return"Unison"
if(t==6)return l?"Tri-tone":"Tritone"
if(t==12)return"Octave"
if(t==24)return"Double Octave"
if(i)return e(i)}else if(i)return e(i)
return""}class x{constructor(...e){t.i(this,...e)}static N$EY(t,e){switch(t){case 34:return e?"Treble Clef":"Treble"
case 22:return e?"Bass Clef":"Bass"
case 28:return e?"Alto Clef":"Alto"
case 26:return e?"Tenor Clef":"Tenor"
case 32:return e?"Soprano Clef":"Soprano"
case 30:return e?"Mezzo-soprano Clef":"Mezzo-soprano"
case 24:return e?"Baritone Clef":"Baritone"
case 36:return e?"French Violin Clef":"French Violin"
case 20:return e?"Sub-bass Clef":"Sub-bass"
case-2:return"Grand Staff"
case-1:case 0:return""}return""}static N$SY(t){switch(t){case 7:return"Seven Sharps"
case 6:return"Six Sharps"
case 5:return"Five Sharps"
case 4:return"Four Sharps"
case 3:return"Three Sharps"
case 2:return"Two Sharps"
case 1:return"One Sharp"
case 0:return"No Key Signature"
case-1:return"One Flat"
case-2:return"Two Flats"
case-3:return"Three Flats"
case-4:return"Four Flats"
case-5:return"Five Flats"
case-6:return"Six Flats"
case-7:return"Seven Flats"}return""}static N$xY(t,e){let s=e==8
if(s&&t>9){if(t==10)return"t"
if(t==11)return"e"}return""+t}static N$TY(t,e){return f(t,e)}static N$NY(t,e){return g(t,e)}static N$CY(t,e){let i=s.N$JG(t)
let n=this.N$TY(t,0)
Math.abs(i)>=e&&(n=n.replace("{","{!"))
return n}static N$kY(t,e){let s=f(t,e)
s=s.replace("_B","B")
s=s.replace("{b}","-b")
s=s.replace("{","")
s=s.replace("}","")
return s}static N$LY(t,e,s,i){let n=this.N$TY(t,s)
let l=w(e,i,{0:"„",1:"‚",2:"",3:"",4:"′",5:"″",6:"‴",7:"⁗",8:"⁗′"})
return i==1?e>=3?n.toLowerCase()+l:n+l:s>=1&&s<=4?n+"^"+l+"^":n.replace("}",l+"}")}static N$AY(t,e,s,i){let n=this.N$NY(t,s)
let l=y(e,i)
return i==1?l+" "+n:n+" "+l}static N$OY(t,i,n,l){let r="B"
if(n==14){n=0
r="H"}else n==11||n==15||n==16||n==17||n==18?n=0:n==13&&(n=4)
if(n>=0&&n<=4){let $
$=l?[["C","D","E","F","G","eh",r],["Doe","Ray","Mee","Fäh","Sol","La","See"],["Doe","Ray","Mee","Fäh","Sol","La","Tea"],["Oot","Ray","Mee","Fäh","Sol","La","See"],["Oot","Ray","Mee","Fäh","Sol","La","Tea"]]:[["C","D","E","F","G","A",r],["Do","Re","Mi","Fa","Sol","La","Si"],["Do","Re","Mi","Fa","Sol","La","Ti"],["Ut","Re","Mi","Fa","Sol","La","Si"],["Ut","Re","Mi","Fa","Sol","La","Ti"]]
let N=s.N$XG(t,i)
return $[n][e.mod(N,7)]}throw new Error(`$D$88$${n}`)}static N$MY(t,e){let s=y(t,e)
return e==1?s+" Octave":"Octave "+s}static N$DY(t,s){let i=null
if(s==-2)if(t>=0){t-=6
i="treble staff"}else{t+=6
i="bass staff"}let n=e.mod(t,2)>0
if(t>=-4&&t<=4){let e=Math.floor((t+4)/2)+1
return(n?"space":"line")+" "+e+(i?" on "+i:"")}{let e=Math.floor((Math.abs(t)-5)/2)+1
let s=t<0?"below":"above"
let l
l=e==1?n?"space":"line":n?"spaces":"lines"
i||(i="staff")
return e+" "+l+" "+s+" "+i}}static N$PY(t,e){return this.N$DY(t.minimum,e)+" to "+this.N$DY(t.maximum,e)}static N$HY(t,e,s){let i=this.N$TY(e,s)
let n=this.N$BY(t)
return i+" "+n}static N$jY(t,e,s){return t==0?this.N$TY(e,s):t==1||t==10?this.N$TY(e,s).toLowerCase():this.N$HY(t,e,s)}static N$FY(t,e,s){let i=this.N$NY(e,s)
let n=this.N$BY(t)
return i+" "+n}static N$IY(t,e,s,i){if(s==1)return d(t,e,true,i)
if(s==2)return d(t,e,false,i)
{let s=d(t,e,true,i)
let n=d(t,e,false,i)
return s==n?s:s+" -- "+n}}static N$qY(t,e,s,i){let n=this.N$IY(t,e,s,i)
n=n.replace(/\{_B/g,"{B")
n=n.replace("{b}","-b")
n=n.replace(/[\{\}\^]/g,"")
n=n.replace(" -- "," - ")
return n}static N$RY(t,e,s,i){if(s==1)return p(t,e,true,i)
if(s==2)return p(t,e,false,i)
{let s=p(t,e,true,i)
let n=p(t,e,false,i)
return s==n?s:s+" or "+n}}static N$UY(t){switch(t){case 0:return"C"
case 1:return"D"
case 2:return"E"
case 3:return"F"
case 4:return"G"
case 5:return"A"
case 6:return"B"
case 7:return""}return""}static N$zY(t){return r(t,i)}static N$WY(t){return r(t,n)}static N$XY(t,e){if(e)switch(t){case 15:return"La"
case 16:return"Li"
case 24:return"Te"
case 25:return"Ti"
case 34:return"Do"
case 35:return"Di"
case 45:return"Re"
case 46:return"Ri"
case 54:return"Me"
case 55:return"Mi"
case 64:return"Fa"
case 65:return"Fi"
case 74:return"Sol"
case 75:return"Si"
default:return""}else switch(t){case 14:return"De"
case 15:return"Do"
case 16:return"Di"
case 24:return"Ra"
case 25:return"Re"
case 26:return"Ri"
case 34:return"Me"
case 35:return"Mi"
case 36:return"Ma"
case 44:return"Fe"
case 45:return"Fa"
case 46:return"Fi"
case 54:return"Se"
case 55:return"Sol"
case 56:return"Si"
case 64:return"Le"
case 65:return"La"
case 66:return"Li"
case 74:return"Te"
case 75:return"Ti"
case 76:return"To"
default:return""}}static N$VY(t,e){switch(t){case 14:return"De"
case 15:return"Doe"
case 16:return"Dee"
case 24:return"Ra"
case 25:return"Ray"
case 26:return"Ree"
case 34:return"May"
case 35:return"Mee"
case 44:return"Fay"
case 45:return"Fa"
case 46:return"Fee"
case 54:return"Say"
case 55:return"Sol"
case 56:return"See"
case 64:return"Lay"
case 65:return"Lah"
case 66:return"Lee"
case 74:return"Tay"
case 75:return"Tea"
default:return""}}static N$JY(t){return m(t)}static N$KY(t){return T(t)}static N$QY(t){return S(t)}static N$GY(t,e){switch(t){case 15:return"1"
case 16:return"#1"
case 24:return"b2"
case 25:return"2"
case 26:return"#2"
case 45:return"4"
case 46:return"#4"
case 54:return"b5"
case 55:return"5"
case 56:return"#5"
default:break}if(e==0)switch(t){case 34:return"b3"
case 35:return"3"
case 64:return"b6"
case 65:return"6"
case 66:return"#6"
case 74:return"b7"
case 75:return"7"
default:break}else switch(t){case 34:return"3"
case 35:return"#3"
case 64:return"6"
case 65:return"#6"
case 74:return"7"
case 75:return"#7"
default:break}return""}static N$YY(t,e){switch(t){case 15:return"{^1}"
case 16:return"{#^1}"
case 24:return"{b^2}"
case 25:return"{^2}"
case 26:return"{#^2}"
case 45:return"{^4}"
case 46:return"{#^4}"
case 54:return"{b^5}"
case 55:return"{^5}"
case 56:return"{#^5}"
default:break}if(e==0)switch(t){case 34:return"{b^3}"
case 35:return"{^3}"
case 64:return"{b^6}"
case 65:return"{^6}"
case 66:return"{#^6}"
case 74:return"{b^7}"
case 75:return"{^7}"
default:break}else switch(t){case 34:return"{^3}"
case 35:return"{#^3}"
case 64:return"{^6}"
case 65:return"{#^6}"
case 74:return"{^7}"
case 75:return"{#^7}"
default:break}return""}static N$ZY(t,e){switch(t){case 15:return"1"
case 16:return"Sharp 1"
case 24:return"Flat 2"
case 25:return"2"
case 26:return"Sharp 2"
case 45:return"4"
case 46:return"Sharp 4"
case 54:return"Flat 5"
case 55:return"5"
case 56:return"Sharp 5"
default:break}if(e==0)switch(t){case 34:return"Flat 3"
case 35:return"3"
case 64:return"Flat 6"
case 65:return"6"
case 66:return"Sharp 6"
case 74:return"Flat 7"
case 75:return"7"
default:break}else switch(t){case 34:return"3"
case 35:return"Sharp 3"
case 64:return"6"
case 65:return"Sharp 6"
case 74:return"7"
case 75:return"Sharp 7"
default:break}return""}static N$0Y(t){switch(t){case 1:return"1st"
case 2:return"2nd"
case 3:return"3rd"
case 4:return"4th"
case 5:return"5th"
case 6:return"6th"
case 7:return"7th"
case 8:return"8th"
case 9:return"9th"
case 10:return"10th"
case 11:return"11th"
case 12:return"12th"
case 13:return"13th"
case 14:return"14th"
case 15:return"15th"}return""}static N$5Y(t){switch(t){case 1:return"First"
case 2:return"Second"
case 3:return"Third"
case 4:return"Fourth"
case 5:return"Fifth"
case 6:return"Sixth"
case 7:return"Seventh"
case 8:return"Eighth"
case 9:return"Ninth"
case 10:return"Tenth"
case 11:return"Eleventh"
case 12:return"Twelfth"
case 13:return"Thirteenth"
case 14:return"Fourteenth"
case 15:return"Fifteenth"}return""}static N$1Y(t){return b(t,m,true)}static N$6Y(t){return b(t,m,false)}static N$3Y(t){return b(t,T,true)}static N$7Y(t){return b(t,S,true)}static N$2Y(t){switch(t){case 0:return"Maj. Triad"
case 1:return"Min. Triad"
case 2:return"Dim. Triad"
case 3:return"Aug. Triad"
case 4:return"Dom. 7th"
case 5:return"Maj. 7th"
case 6:return"Min. 7th"
case 7:return"Dim. 7th"
case 8:return"Half-dim. 7th"
case 14:return"Min-maj. 7th"
case 15:return"Aug. 7th"
case 16:return"Aug-maj. 7th"
case 17:return"Sus. 2nd"
case 18:return"Sus. 4th"
case 19:return"Dom. 7th, Sus. 4th"
case 9:case 10:case 11:case 12:case 13:return""}return""}static N$9Y(t){switch(t){case 0:return"Major Triad"
case 1:return"Minor Triad"
case 2:return"Diminished Triad"
case 3:return"Augmented Triad"
case 4:return"Dominant 7th"
case 5:return"Major 7th"
case 6:return"Minor 7th"
case 7:return"Diminished 7th"
case 8:return"Half-diminished 7th"
case 14:return"Minor-major 7th"
case 15:return"Augmented 7th"
case 16:return"Augmented-major 7th"
case 17:return"Suspended 2nd"
case 18:return"Suspended 4th"
case 19:return"Dominant 7th, Sus. 4th"
case 9:case 10:case 11:case 12:case 13:return""}return""}static N$8Y(t){switch(t){case 0:return"Major Triad"
case 1:return"Minor Triad"
case 2:return"Diminished Triad"
case 3:return"Augmented Triad"
case 4:return"Dominant Seventh"
case 5:return"Major Seventh"
case 6:return"Minor Seventh"
case 7:return"Diminished Seventh"
case 8:return"Half-diminished Seventh"
case 14:return"Minor-major Seventh"
case 15:return"Augmented Seventh"
case 16:return"Augmented-major Seventh"
case 17:return"Suspended Second"
case 18:return"Suspended Fourth"
case 19:return"Dominant Seventh, Suspended Fourth"
case 9:case 10:case 11:case 12:case 13:return""}return""}static N$4Y(t){switch(t){case 0:return"M"
case 1:return"m"
case 2:return"d"
case 3:return"A"
case 4:return"7"
case 5:return"M7"
case 6:return"m7"
case 7:return"{o7}"
case 8:return"{h7}"
case 14:return"mM7"
case 15:return"+7"
case 16:return"+M7"
case 17:return"sus2"
case 18:return"sus4"
case 19:return"7sus4"
case 9:case 10:case 11:case 12:case 13:return""}return""}static N$eZ(t,e){function s(){switch(e){case 0:return""
case 1:return"m"
case 2:return"^{o}^"
case 3:return"+"
case 4:return"7"
case 5:return"M7"
case 6:return"m7"
case 7:return"^{o}^7"
case 8:return"^{h}^7"
case 14:return"m^M7^"
case 15:return"+7"
case 16:return"+M7"
case 17:return"sus2"
case 18:return"sus4"
case 19:return"7sus4"
case 9:case 10:case 11:case 12:case 13:return""}return""}return h(t)+s()}static N$BY(t){switch(t){case 0:return"Major"
case 1:return"Minor"
case 10:return"Natural Minor"
case 11:return"Harmonic Minor"
case 12:return"Melodic Minor"
case 20:return"Ionian"
case 21:return"Dorian"
case 22:return"Phrygian"
case 23:return"Lydian"
case 24:return"Mixolydian"
case 25:return"Aeolian"
case 26:return"Locrian"
case 30:return"Pentatonic"
case 31:return"Blues"
case 32:return"Whole Tone"
case 33:return"Chromatic"}return""}static N$tZ(t){return this.N$BY(t)}static N$nZ(t){switch(t){case 0:return"{I}"
case 1:return"{ii}"
case 2:return"{iii}"
case 3:return"{IV}"
case 4:return"{V}"
case 5:return"{vi}"
case 6:return"{viio}"
case 7:return"{V7}/{ii}"
case 8:return"{V7}/{iii}"
case 9:return"{V7}/{IV}"
case 10:return"{V7}/{V}"
case 11:return"{V7}/{vi}"
case 12:return"{viio7}/{ii}"
case 13:return"{viio7}/{iii}"
case 14:return"{viio7}/{IV}"
case 15:return"{viio7}/{V}"
case 16:return"{viio7}/{vi}"
case 17:return"{viih7}/{ii}"
case 18:return"{viih7}/{iii}"
case 19:return"{viih7}/{IV}"
case 20:return"{viih7}/{V}"
case 21:return"{viih7}/{vi}"
case 22:return"{i}"
case 23:return"{iio}"
case 24:return"{III}"
case 25:return"{iv}"
case 26:return"{v}"
case 27:return"{V}"
case 28:return"{VI}"
case 29:return"{VII}"
case 30:return"{viio}"
case 31:return"{V7}/{III}"
case 32:return"{V7}/{iv}"
case 33:return"{V7}/{V}"
case 34:return"{V7}/{VI}"
case 35:return"{V7}/{VII}"
case 36:return"{viio7}/{III}"
case 37:return"{viio7}/{iv}"
case 38:return"{viio7}/{V}"
case 39:return"{viio7}/{VI}"
case 40:return"{viio7}/{VII}"
case 41:return"{viih7}/{III}"
case 42:return"{viih7}/{iv}"
case 43:return"{viih7}/{V}"
case 44:return"{viih7}/{VI}"
case 45:return"{viih7}/{VII}"
case 46:return"{N6}"
case 47:return"{Gr6}"
case 48:return"{It6}"
case 49:return"{Fr6}"
case 50:return"{Sw6}"
case 51:return"{III+}"
case 55:return"{#iio7}"
case 56:return"{#vio7}"
case 57:return"{III}"
case 58:return"{bIII}"
case 59:return"{biii}"
case 60:return"{VI}"
case 61:return"{bVI}"
case 62:return"{bvi}"
case 63:return"{iii}"
case 64:return"{#iii}"
case 65:return"{#III}"
case 66:return"{vi}"
case 67:return"{#vi}"
case 68:return"{#VI}"
case 69:return"{I7}"
case 70:return"{ii7}"
case 71:return"{iii7}"
case 72:return"{IV7}"
case 73:return"{V7}"
case 74:return"{vi7}"
case 75:return"{viih7}"
case 76:return"{i7}"
case 77:return"{iih7}"
case 78:return"{III7}"
case 79:return"{III+7}"
case 80:return"{iv7}"
case 81:return"{v7}"
case 82:return"{V7}"
case 83:return"{VI7}"
case 84:return"{VII7}"
case 85:return"{viio7}"
case 86:return"{V}/{ii}"
case 87:return"{V}/{iii}"
case 88:return"{V}/{IV}"
case 89:return"{V}/{V}"
case 90:return"{V}/{vi}"
case 91:return"{V}/{III}"
case 92:return"{V}/{iv}"
case 93:return"{V}/{V}"
case 94:return"{V}/{VI}"
case 95:return"{V}/{VII}"
case 96:return"{viio}/{ii}"
case 97:return"{viio}/{iii}"
case 98:return"{viio}/{IV}"
case 99:return"{viio}/{V}"
case 100:return"{viio}/{vi}"
case 101:return"{viio}/{III}"
case 102:return"{viio}/{iv}"
case 103:return"{viio}/{V}"
case 104:return"{viio}/{VI}"
case 105:return"{viio}/{VII}"
case 106:return"{V+}"
case 107:return"{V+7}"
case 108:return"{V+}"
case 109:return"{V+7}"
case 110:return"{bVI}"
case-1:return""}return""}}t.$.N$zit=x})();(function(){"use strict"
const e=t.$.N$lit,s=(t.$.N$jit,t.$.N$fit),i=(t.$.N$Lit,t.$.N$Nit,t.$.N$Cit),n=(t.$.N$Fit,t.$.N$Oit)
t.$.N$qit
class l{constructor(...e){t.i(this,...e)}static N$rZ(t){return t==0||t==11||t==15||t==16||t==17||t==18||t==13||t==1||t==2||t==3||t==4||t==14}static N$wY(t){return t==13||t==1||t==2||t==3||t==4}static N$iZ(t){return t==7||t==8}static N$sZ(t){return t==5||t==6||t==12||t==9||t==10}static N$oZ(t){return t==9||t==10}static N$uZ(t){let e=t==5||t==9
return e?0:1}static N$aZ(e,r,$){let N=l.N$uZ($)
let a=r.tag
let h=r.N$zG
let u=n.N$rY(N,e)
let o=h
i.N$VG(a)<i.N$VG(u)&&o--
let c=new i(t.n,"N$GG",u,o)
return new s(t.n,"N$jG",c,r)}static N$fZ(t,e){if(!e)return t==5||t==9?[15,25,35,45,55,65,75]:[15,25,34,45,55,64,74]
if(t==5||t==9)return[15,16,24,25,26,34,35,45,46,54,55,56,64,65,66,74,75]
if(t==6||t==10)return[15,16,24,25,26,34,35,45,46,54,55,56,64,65,74,75]
if(t==12)return[15,16,24,25,34,35,45,46,54,55,64,65,74,75]
return[]}static N$lZ(t,e,s){let i=this.N$fZ(e,s)
return i.includes(t)}static N$cZ(t,s){return t<e.N$DQ(s)}}t.$.N$Uit=l})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Tit,t.$.N$Nit,t.$.N$on,t.$.N$Wit,t.$.N$zit)
t.$.N$4t
function i(t){if(t==20)return"Quadruple Flat"
if(t==21)return"Triple Flat"
if(t==22)return"Double Flat"
if(t==23)return"Flat"
if(t==24)return"Natural"
if(t==25)return"Sharp"
if(t==26)return"Double Sharp"
if(t==27)return"Triple Sharp"
if(t==28)return"Quadruple Sharp"
return null}class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Vit",["N$kZ",this.#F,"N$gZ",this.#G,"N$NZ",this.#C,"N$EZ",this.#V,"N$bZ",this.#L,"N$xZ",this.#Y])}#G
#L
#V
#Y=[]
#C=[]
#F=[]
N$AZ(t,e){this.#G=t.N$gZ
this.#L=t.N$bZ
this.#V=t.N$EZ
for(let t=0;t<e;t++)this.#Y[t]={N$hZ:null,N$pZ:0,N$dZ:null,N$mZ:{},N$vZ:null}}N$OZ(t,s,i,n){let l=n.N$MZ
let r=n.N$DZ
let $=this.#Y[s]
if(!$)return
let N=t.frame
if(r==1){$.N$hZ=N
$.N$pZ=t.N$PZ}else if(r==2)$.N$dZ=e.rect.union($.N$dZ,N)
else if(r==3||r==4){let s=$.N$mZ[l]
s||(s=$.N$mZ[l]={})
let n=s[i]
n||(n=s[i]={r:null,a:0,s:0})
n.r=e.rect.union(n.r,N)
r==3?n.a=t.N$PZ:n.s=t.style}}N$HZ(t,s,i,n){let l=this.#Y[s]
let r=l.N$vZ
r||(r=l.N$vZ={r:null,s:{}})
r.r=e.rect.union(r.r,t.frame)
r.s[i]=n}N$BZ(t,e){this.#C.push({r:t.frame,s:"Highlighted Range, "+s.N$PY(e,this.#G)})}N$jZ(t,e){this.#F.push({r:t.frame,s:e})}get elements(){let n=[]
let l=0
const r=t=>e.nsort(Object.keys(t??{}).map(t=>parseInt(t,10)))
const $=(s,i,r,$,N)=>{if(!s)return
let a=s.copy()
a.width<48&&(a.width=48)
a.height<48&&(a.height=48)
e.rect.center(a,s)
n.push(new t.$.N$Jit(t.n,"N$FZ",a,i,r,4,"AX,"+l++,0,$,N))}
const N=(t,e)=>{$(t,93,0,e,0)}
for(let t of this.#Y){let n=t.N$hZ
if(n){let e=this.#G
e==-2&&(e=t.N$pZ==12?34:22)
N(n,s.N$EY(e,true))}let l=t.N$dZ
if(l){let t=s.N$SY(this.#L)+" in Key Signature"
N(l,t)}else if(n){let t="No Accidentals in Key Signature"
l=n.copy()
l.left=n.right
N(l,t)}t.N$mZ
let a=r(t.N$mZ)
e.each(a,n=>{let l=t.N$mZ[n]
let a=r(l)
e.each(a,t=>{let e=l[t]
let n="Note"
let r=i(e.a)
let a=s.N$DY(t,0)
r&&(n=r+" "+n)
a&&(n+=" "+a)
this.#V==3||this.#V==4?$(e.r,94,e.s,n,t):this.#V==1||this.#V==2&&e.s==3?N(e.r,"Movable "+n):N(e.r,n)})})
if(t.N$vZ&&t.N$vZ.r){let i=["Helpers"]
let n=t.N$vZ.s
e.each(r(n),t=>{i.push(n[t]+" "+s.N$DY(t,0))})
N(t.N$vZ.r,i.join(", "))}}for(let t of this.#C)N(t.r,t.s)
for(let t of this.#F)N(t.r,t.s)
return n}}t.$.N$Xit=n})();(function(){"use strict"
t.$.N$2t,t.$.N$Tit,t.$.N$Nit,t.$.N$yn,t.$.N$Wit,t.$.N$Rit
const e=t.$.N$4t
function s(t){if(t==25)return 5
return 0}function i(t,e){if(t==-2)return e==0?-6:6
return 0}class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Qit",["N$JZ",this.#R,"N$zZ",this.#P,"N$XZ",this.#O])}#P=0
set N$zZ(e){this.#P=e
t.gs("N$zZ",e)}get N$zZ(){return this.#P}#O=0
set N$XZ(e){this.#O=e
t.gs("N$XZ",e)}get N$XZ(){return this.#O}#R=0
set N$JZ(e){this.#R=e
t.gs("N$JZ",e)}get N$JZ(){return this.#R}static N$QZ(t){let e=[0,0,0,0]
let s=t
s==3?e=[0,0,.5,0]:s==12?e=[2.645,6.95,.615,0]:s==13?e=[2.85,3.2,.312,0]:s==14?e=[2.74,4,.5,1]:s==20?e=[2,2.016,.744,0]:s==21?e=[1.725,2.016,.744,0]:s==22?e=[1.579,2.688,.744,0]:s==23?e=[.855,2.688,.744,0]:s==24?e=[.666,2.755,.5,1]:s==25?e=[.828,3,.5,1]:s==26?e=[1,1,.5,1]:s==27?e=[1.9,3,.5,1]:s==28?e=[2,1,.5,1]:s==30?e=[1.6,1,.5,1]:(s==31||s==32)&&(e=[1.1353,1.013,.5,1])
return{N$IZ:e[0],N$qZ:e[1],N$RZ:e[2],N$UZ:e[3]}}static N$GZ(t,e,s){let i=[-1,2,-2,1,-3,0,-4,-2,1,-3,0,-4,-1,-5,4,0,3,-1,2,-2,1,3,-1,2,-2,1,-3,0,2,-2,1,-3,0,-4,-1,1,4,0,3,-1,2,-2,0,3,-1,2,-2,1,-3]
let n=[3,0,4,1,-2,2,-1,2,-1,3,0,-3,1,-2,1,-2,2,-1,3,0,4,0,-3,1,-2,2,-1,3,-1,-4,0,-3,1,-2,2,-2,2,-1,3,0,4,1,4,1,5,2,-1,3,0]
let l=t%7*7
return e<0?i[l+s]:n[l+s]}static N$YZ(t){if(t==34||t==36)return 12
if(t==22||t==24||t==20)return 13
if(t==32||t==30||t==28||t==26)return 14
return 0}static N$ZZ(t,e,s){if(t==-100)return-100
return t+i(e,s)}static N$0Z(t,e,s){if(t==-100)return-100
return t-i(e,s)}static N$5Z(t){if(t==34)return-2
if(t==22)return 2
if(t==28)return 0
if(t==26)return 2
if(t==32)return-4
if(t==30)return-2
if(t==24)return 0
if(t==20)return 4
if(t==36)return-4
return 0}N$1Z(t){return this.#O+Math.round(t*((this.#R-1)/-2))}N$6Z(t){return Math.round((t-this.#O)/((this.#R-1)/-2))}N$3Z(t){return Math.round((this.#R-1)*t)}N$7Z(t){let e=n.N$QZ(t)
let i=Math.round((this.#R-1)*e.N$IZ)
let l=s(t)
return i<l?l:i}N$2Z(t){let s=4*(this.#R-1)
return new e(this.#P,this.#O-Math.round(s/2),t,s+1)}N$9Z(t,s){let i=4*(this.#R-1)
return new e(this.#P,this.N$1Z(s)-Math.round(i/2),t,i+1)}N$8Z(t,i,l){let r=n.N$QZ(t)
let $=this.#R-1
let N=$*r.N$qZ
let a=$*r.N$IZ
let h=N+r.N$UZ
if(this.#R<10){a=Math.ceil(a)
h=Math.ceil(h)}else{a=Math.round(a)
h=Math.round(h)}let u=s(t)
a<u&&(a=u)
return new e(this.#P+i,this.N$1Z(l)-Math.round(N*r.N$RZ),a,h)}}t.$.N$Kit=n})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Yit",["N$MZ",this.#z,"items",this.#q,"width",this.#U,"x",this.#j,"N$DZ",this.#K])}#q
get items(){return this.#q}#K
get N$DZ(){return this.#K}#z
get N$MZ(){return this.#z}N$n0(t,e,s){this.#q=t
this.#K=e
this.#z=s}#j=0
get x(){return this.#j}#U=0
get width(){return this.#U}N$s0(t,e){this.#j=t
this.#U=e}}t.$.N$Git=e})();(function(){"use strict"
t.$.N$Tit
const e=t.$.N$Git
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$0it",["columns",this.#E,"N$a0",this.#H,"N$o0",this.#B])}#B
#H
get N$a0(){return this.#H}#E
get columns(){return this.#E}N$c0(e){this.#H=e
e.N$gZ==-2?this.#B=[new t.$.N$5it(t.n,"N$h0",this.#H,34,0),new t.$.N$5it(t.n,"N$h0",this.#H,22,1)]:this.#B=[new t.$.N$5it(t.n,"N$h0",this.#H,this.#H.N$gZ,0)]
this.N$p0()}N$d0(s,i){let n=s[0]?.N$DZ
let l=s[0]?.N$MZ
let r=0
let $=s.length
for(let t=0;t<$;t++){let e=s[t]
r=Math.max(e.N$v0,r)}let N=[]
if(r)for(let i=0;i<r;i++){let a=[]
for(let t=0;t<$;t++){let e=s[t]
let n=i
e.N$m0==1&&(n=r-1-i)
a.push(...e.N$g0(n))}N.push(new e(t.n,"N$n0",a,n,l))}else N.push(new e(t.n,"N$n0",[],n,l))
return N}N$p0(){let t=0
let e=[]
let s=[]
for(let e of this.#B){let i=e.N$y0
let n=i.length
n>t&&(t=n)
s.push(i)}for(let i=0;i<t;i++){let t=[]
for(let e=0;e<s.length;e++){let n=s[e]
n[i]&&t.push(n[i])}e.push(...this.N$d0(t,i))}this.#E=e}}t.$.N$Zit=s})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$in
t.$.N$Wit,t.$.N$4t
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$1it",["N$k0",this.#J,"N$T0",this.#X,"frame",this.#W,"N$PZ",this.#_,"identifier",this.#tt,"options",this.#et,"style",this.#st,"text",this.#it])}#W
get frame(){return this.#W}#_
get N$PZ(){return this.#_}#st
get style(){return this.#st}#et
get options(){return this.#et}#tt
get identifier(){return this.#tt}#X
get N$T0(){return this.#X}#it
get text(){return this.#it}#J
get N$k0(){return this.#J}static N$A0(e){return new s(t.n,"N$P",e).map(function(e){return new i(t.n,"N$Q",e)})}static N$O0(t){return e.map(t,t=>t.N$G)}N$FZ(t,e,s,i,n,l,r,$){this.#_=e
this.#tt=n
this.#X=l
this.#st=s
this.#et=i
this.#W=t
this.#it=r
this.#J=$}N$Q(e){let i=new s(t.n,"N$P",e)
let n=i.N$F()
let l=i.N$j()
let r=i.N$j()
let $=i.N$j()
let N=i.N$q()
let a=i.N$I()
let h=i.N$j()
let u=i.N$j()
this.N$FZ(n,l,r,$,N,u,a,h)}get N$G(){return[this.#W.x,this.#W.y,this.#W.width,this.#W.height,this.#_,this.#st,this.#et,this.#tt,this.#it,this.#J,this.#X]}}t.$.N$Jit=i})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$in,i=(t.$.N$Tit,t.$.N$Fit,t.$.N$on,t.$.N$Oit),n=(t.$.N$Wit,t.$.N$Rit,t.$.N$zit),l=t.$.N$Uit,r=t.$.N$Xit,$=t.$.N$Kit,N=(t.$.N$Git,t.$.N$Zit),a=t.$.N$Jit,h=(t.$.N$6it,t.$.N$3it,t.$.N$4t)
const u=9
const o=33
const c="M"
const f="S"
const g="H"
const d="V"
const p="L,K"
const w="L,C"
const y="L,G"
const m="TA"
const T="TW"
const S="LZ"
function b(t){return t==3||t==4||t==92?0:t==80?1:2}function x(t,e){let s=b(t.N$PZ)-b(e.N$PZ)
if(s!=0)return s
let i=t.style-e.style
if(i!=0)return i
let n=t.frame
let l=e.frame
let r=l.x-n.x
if(r!=0)return r
return 0}class v{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$2it",["N$I0",this.#nt,"N$Y0",this.#lt,"N$50",this.#rt,"elements",this.#$t,"N$70",this.#Nt,"height",this.#at,"N$J0",this.#ht,"N$Q0",this.#ut,"N$60",this.#ot,"scale",this.#ct,"N$a0",this.#H,"N$z0",this.#ft,"N$X0",this.#gt,"N$JZ",this.#R,"width",this.#U])}#nt
#H
#R
#U
#at
#ct
#ft
#gt
#ht
#ut
#lt
#$t=[]
#rt=null
#ot=null
#Nt
get N$70(){return this.#Nt}N$90(s,i,n,l,a){e.assert(s)
let h=s.N$gZ
s.N$bZ
let u=s.N$80
let o=s.N$40
let c=s.N$EZ
let f=this.N$e5(s)
let g=this.N$t5(h,i,n,s.N$n5,s.N$r5)
let d=new $
d.N$JZ=g
d.N$XZ=Math.round(n/2)
this.#nt=d
this.#H=s
this.#R=g
this.#U=i
this.#at=n
this.#ct=l||0
this.#ut=d.N$XZ
if(h==-2){this.#ft=[34,22]
this.#gt=[d.N$1Z(6),d.N$1Z(-6)]}else{this.#ft=[h]
this.#gt=[this.#ut]}if(o){let t=Math.round(d.N$7Z(30)*.75)
this.#ht=Math.min(t,a)}else this.#ht=0
this.#lt=new r(t.n,"N$AZ",s,this.#ft.length)
let p=new N(t.n,"N$c0",s)
let w=p.columns
this.N$i5(w,s.N$s5)
this.N$o5()
this.N$u5(w)
this.N$a5();(u||f)&&this.N$f5(w)
c!=0&&this.N$l5()
this.#$t.sort(x)
this.#Nt=new M(t.n,"N$c5",[...this.#$t,...this.#lt.elements])}N$e5(t){if(t.N$h5||t.N$p5)return true
return e.some(t.groups,t=>!!t.label)}N$d5(){let t=this.#H
let e=t.N$s5
let s=.5
if(e!=0){let e=Math.abs(t.N$bZ)
e>=7?s=.4:e>=6&&(s=.45)}return Math.round(this.#R*s)}N$v5(t){let s=0
let i=0
let n=0
let l=0
let r=[]
let $=[]
let N=this.#nt
let a=false
let h=Math.round(this.#R*.25)
let u=Math.round(this.#R*.5)
let o=Math.round(N.N$7Z(30)*.9)
let c=Math.round(N.N$7Z(22)*.8)
let f=Math.round(N.N$7Z(26)*.9)
let g=N.N$7Z(25)
let d=0
let p=e.map(t,t=>{let e=t.N$DZ
let p={x:0,w:0,c:t}
let w=t.items[0]?.N$PZ
if(e==1){p.w=N.N$7Z(w)
d+=p.w+u}else if(e==2){if(w){a=true
p.x=d
if(w==22){p.w=c
d+=p.w+1}else if(w==26){p.w=f
p.x-=Math.round((p.w-g)/2)
d+=g+h}else{p.w=g
d+=p.w+h}}}else if(e==3){r.push(p)
if(w){p.w=w==22?c:w==26?f:g
i+=p.w
l++}}else if(e==4){$.push(p)
p.w=w==30?o:N.N$7Z(w)
s+=p.w
n++}return p})
r[0].w?d+=h*4:d+=h*3
if(!a){i=0
l=0}let w=this.#U-(d+u+s+i)
let y=w/(3*(n-1)+l)
let m=0
function T(t){let e=y*t
let s=Math.round(e+m)
m+=e-s
return s}for(let t=0;t<$.length;t++){let e=r[t]
let s=$[t]
if(e.w)if(a){e.x=d
d+=e.w+T(1)}else{e.x=d-e.w
s.x+=h}s.x+=d
d+=s.w+T(3)}return p}N$m5(t){let s=this.#nt
let i=this.N$d5()
let n=0
let l=this.#U-this.#ht
let r=[]
let $=[]
let N=e.map(t,t=>{let e=t.N$DZ
let l=t.items[0]?.N$PZ
let N=s.N$7Z(l)
let a={x:n,w:N,c:t}
e==1?n+=N+i*2:e==2?n+=N+i:e==3?r.push(a):e==4&&$.push(a)
return a})
n-=i
let a=1.25
let h=(l-n)/(a*2+($.length-1))
for(let t=0;t<$.length;t++){let e=r[t]
let s=$[t]
if(!e||!s)continue
let l=n+h*(a+t)
s.x=Math.round(l-s.w/2)
e.x=s.x-(e.w+i)}return N}N$g5(t){let s=this.#nt
let i=[]
const n=()=>{let n=0
let l=null
let r=null
let $=2
let N=this.N$d5()
for(let a of t){let t=a.N$DZ
let h=0
for(let t of a.items){let e=s.N$7Z(t.N$PZ)
e>h&&(h=e)}let u={x:0,c:a,w:h,N$D0:0,N$M0:0,N$H0:0,N$P0:0}
if(t==1)u.N$H0=N*2
else if(t==2)u.N$H0=N
else if(t==4){u.N$H0=this.#R*2
u.N$P0=1
if(n==4&&l){let t=e.first(a.items)
let s=e.first(l.c.items)
if(t?.N$PZ==30)if(t?.position==s?.position){l.N$H0=0
l.N$P0=0}else{l.N$H0=Math.round(-.176777*this.#R)
l.N$P0=0}else{l.N$H0=-2
l.N$P0=0}}r=u}else if(t==3){if(n==2){u.N$D0=this.#R*2
u.N$M0=$}u.N$H0=u.w>0?N:0}if(l){n==2&&t!=2&&(l.N$H0=0)
n==1&&u.w==0&&(l.N$H0=0)}i.push(u)
l=u
n=t}r&&(r.N$P0=$)}
let l=0
let r=0
let $=0
let N=0
const a=()=>{e.each(i,t=>{let e=t.N$D0
let s=t.N$H0
l+=e+s
t.N$M0?N+=t.N$M0:r+=e
t.N$P0?N+=t.N$P0:r+=s
$+=t.w})}
const h=()=>{let t=$+l-(this.#U-this.#ht)
let s=0
let n=0
function r(e){if(!e)return 0
let i=t*(e/l)
let r=Math.floor(i+s)
s=i-r
n+=r
return e-r}e.each(i,t=>{t.N$D0=r(t.N$D0)
t.N$H0=r(t.N$H0)})}
const u=()=>{let t=this.#U-this.#ht-($+r)
let s=t/N
let n=0
function l(t){let e=s*t
let i=Math.floor(e+n)
n=e-i
return i}e.each(i,t=>{if(t.N$M0){t.N$D0=l(t.N$M0)
t.N$M0=0}if(t.N$P0){t.N$H0=l(t.N$P0)
t.N$P0=0}})}
function o(){let t=0
e.each(i,e=>{t+=e.N$D0
e.x=t
t+=e.w+e.N$H0})}n()
a()
$+l>=this.#U?h():u()
o()
return i}N$y5(t){let s=0
let i=1/0
let n=1/0
let l=0
let r=[]
e.each(t,t=>{let e=t.c
let $=e.N$DZ
if($==2||$==1)s=Math.max(s,t.x+t.w)
else if($==3){i=Math.min(i,t.x)
r.push(t)}else if($==4){n=Math.min(n,t.x)
l=Math.max(l,t.x+t.w)
r.push(t)}})
let $=n+Math.round((l-n)/2)
let N=s+Math.round(this.#U-this.#ht-s)/2
let a=$-N
let h=Math.min(i,n)-s-this.#R
a>h&&(a=h)
e.each(r,t=>{t.x-=a})}N$i5(t,e){if(!t)return
let s=this.#H.N$s5
let i=null
if(s==1)i=this.N$v5(t)
else if(s==3)i=this.N$m5(t)
else if(s==2){i=this.N$g5(t)
this.N$y5(i)}else i=this.N$g5(t)
for(let e=0;e<i.length;e++){let s=i[e]
t[e].N$s0(s.x,s.w)}}N$o5(){let e=this.#nt
for(let s=0;s<this.#ft.length;s++){e.N$XZ=this.#gt[s]
let i=new a(t.n,"N$FZ",e.N$2Z(this.#U),3,0,1,f+","+s,0,null,0)
this.#$t.push(i)}}N$b5(s){let i=s.N$B0
let n=s.N$j0
let l=s.N$mZ
let r=this.#nt
r.N$XZ=this.#gt[i]
let $=l[0]
let N=l[0]
let u=0
e.each(l,t=>{let e=t.N$F0
t.N$F0<$.N$F0&&($=t)
t.N$F0>N.N$F0&&(N=t)
u+=e})
let o=u<0
u==0&&i==0&&this.#gt.length>1&&(o=true)
let c=e.clamp(e.scaleRound(r.N$JZ*.1,this.#ct),1,2)
let f
let g
let p=new h(0,0,c,0)
let w=$.f.height*.35897
if(o){p.x=$.f.N$n-c
f=$.f.y+w
g=r.N$1Z(Math.max(N.N$F0+7,0))}else{p.x=N.f.x
f=N.f.N$r-w
g=r.N$1Z(Math.min($.N$F0-7,0))}p.y=Math.min(f,g)
p.height=Math.max(f,g)-p.y
let y=d+","+i+","+n+",1"
let m=new a(t.n,"N$FZ",p,1,0,2,y,n,null,0)
this.#$t.push(m)}N$u5(s){let i=this.#H
let n=this.#nt
let l=(i.options&4)>0
let r=new Map
let N=new Map
for(let u of s){let s=u.x
let o=u.width
let f=i.N$s5==1?.35:.5
let g=o+Math.floor(n.N$JZ*f)*2
for(let f of u.items){let d=f.N$w5
n.N$XZ=this.#gt[d]
let p=u.N$DZ
let w=f.N$PZ
let y=f.position
let m=w==4
let T
if(m){let t=s-(g-o)/2
T=new h(t,n.N$1Z(y),g,1)}else{T=n.N$8Z(w,s,f.position)
T.width>o&&(T.width=o)
T.x+=Math.round((o-T.width)/2)}let S=c+u.N$MZ+","+p+","+d+","+w+","+y
let b=r.get(S)??0
b++
r.set(S,b)
S+=","+b
let x=0
p==1?x|=1:l&&p==2?x|=2:m||p!=4&&p!=3||(x|=2)
let v=0
if(w==30)v=$.N$0Z(y,i.N$gZ,d)
else if(w==31||w==32){let t=u.N$MZ
let e=d+","+t
let s=N.get(e)
if(!s){s={N$B0:d,N$j0:t,N$mZ:[]}
N.set(e,s)}s.N$mZ.push({N$F0:y,f:T})}let M=new a(t.n,"N$FZ",T,w,f.style,x,S,u.N$MZ,null,v)
m||this.#lt.N$OZ(M,d,y,u)
p!=4&&p!=3||m?p!=1&&p!=2||(this.#rt=e.rect.union(this.#rt,T)):this.#ot=e.rect.union(this.#ot,T)
this.#$t.push(M)}}for(let t of N.values())this.N$b5(t)}N$a5(){let s=this.#H
let r=this.#nt
let $=s.N$40
if(!$)return
let N=$.N$E5
let u=$.N$S5
let o=!u||u==1
let c=!u||u==2
let f=r.N$2Z(this.#U)
let d=f.N$n
let p=r.N$JZ
let w=Math.round(r.N$3Z(.75))
e.mod(w,2)==e.mod(p,2)&&w++
l.N$wY(N)&&this.#ht<24&&w>13&&(w=13)
const y=(e,s,i,n,l)=>{let $=r.N$1Z(s)
let N=g+",91,"+i+","+s
let u=new a(t.n,"N$FZ",new h(e,$,0,0),91,0,0,N,0,l,w)
n&&this.#lt.N$HZ(u,i,s,n)
this.#$t.push(u)}
const m=(e,s)=>{let i=d-this.#ht
let n=r.N$1Z(e)
let l=g+",92,"+s+","+e
let $=new a(t.n,"N$FZ",new h(i,n,this.#ht,1),92,0,0,l,0,null,0)
this.#$t.push($)}
const T=()=>{let t=Math.floor(this.#ht/2)
let e=d-t
let s=d+t
for(let t=0;t<this.#ft.length;t++){r.N$XZ=this.#gt[t]
let i=true
for(let l=-4;l<=4;l++){i=!i
if(i&&!c)continue
if(!i&&!o)continue
let r=n.N$OY(this.#ft[t],l,N,false)
let $=n.N$OY(this.#ft[t],l,N,true)
y(i?e:s,l,t,$,r)}}}
const S=()=>{let t
let n
if(N==9||N==10)t=n="1"
else if(N==12)t=n="La"
else{t="Do"
n="Doe"}let $=s.N$bZ
let a=l.N$uZ(N)
let h=i.N$iY(a,$,4)
for(let s=0;s<this.#ft.length;s++){let i=this.#ft[s]
r.N$XZ=this.#gt[s]
let l=e.mod(h.N$1G(this.#ft[s]),7)
let $=r.N$2Z(this.#U)
let N=$.N$n
let a=-4
let u=4
i==34&&(a=-6)
i==22&&(u=s>0?5:6)
i==34&&l==2&&m(-6,s)
i==22&&l==5&&m(6,s)
for(let i=a;i<=u;i++){let r=e.mod(i,7)
if(r==l){e.mod(i,2)==0&&m(i,s)
y(N-this.#ht/2,i,s,n,t)}}}}
l.N$sZ($.N$E5)?S():T()}N$l5(){if(!this.#ot)return
let e=this.#ot.copy()
let s=this.#H
let i=this.#nt
const n=e=>{let s=i.N$8Z(82,0,e)
let n=new a(t.n,"N$FZ",s,82,0,4,T+","+e,0,null,e)
this.#$t.push(n)}
let l=s.N$r5
let r=s.N$gZ==-2
let $=r?-12:-6
let N=r?12:6
if(l){$=Math.min(l.minimum,$)
N=Math.max(l.maximum,N)}i.N$XZ=this.#ut
n($)
n(N)
let h=s.N$EZ
let u=t.$.N$9it.N$Wt.N$x5
let o=false
let c=false
if(h==4){c=true
o=true}else h!=1&&h!=2||(c=!u)
if(o){e.x=this.#rt?.N$n??0
e.width=this.#U-this.#ht-e.x}if(c){e.y=i.N$1Z(N)
e.height=i.N$1Z($)-e.y}if(e){let n=i.N$JZ
e=e.inset(-n,-n)
if(e.width<64){e.x+=Math.round((e.width-64)/2)
e.width=64}if(e.height<64){e.y+=Math.round((e.height-64)/2)
e.height=64}let l=0
s.N$EZ==4&&(l=1)
let r=new a(t.n,"N$FZ",e,81,0,4,m,0,null,l)
this.#$t.push(r)}}N$f5(s){let i=this.#H
let n=this.#nt
let l=false
let r=this.#U-this.#ht
let $=r
let N=0
let u=0
let o=0
let c=[]
let f=[]
let g=100
let d=this.#ft.length-1
let m=Math.round(e.interpolate(n.N$JZ,[13,13,24,30]))
const T=()=>{for(let t of s){let e=t.N$DZ
let s=t.N$MZ
let i=t.x
let n=i+t.width
if(e==1)u=n
else if(e==2){i<$&&($=i)
n>N&&(N=n)
l=true}else if(e==4){let e=c[s]||this.#U
let l=f[s]||0
c[s]=i<e?i:e
f[s]=n>l?n:l
for(let e of t.items){let t=e.N$w5
if(t==d){let t=e.position
t<g&&(g=t)}}}}if(c.length==1){let t=Math.round(Math.min(c[0]-N,r-f[0]))
c[0]-=t
f[0]+=t}}
const b=()=>{for(let t of this.#$t){let e=t.N$PZ
e!=3&&e!=30||(o=Math.max(t.frame.N$r,o))}}
const x=(e,s,i,l)=>{let r=Math.min(n.N$1Z(Math.min(-9,g-4)),o+Math.round((this.#at-o)/2))
let $=new a(t.n,"N$FZ",new h(s,r,i-s,0),90,0,0,e,0,l.N$T5,m)
l.N$N5&&this.#lt.N$jZ($,l.N$N5)
this.#$t.push($)}
const v=()=>{let t=i.N$h5
if(!t)return
let e=$
let s=N
if(!l){e=u+this.#R/2
s=u+this.#R}x(p,e,s,t)}
const M=()=>{let t=i.N$p5
if(!t)return
if(i.options&1)x(w,0,this.#U,t)
else{let e=Math.max(u,N)
x(w,e,this.#U,t)}}
const Q=()=>{let t=0
for(let e of i.groups){let s=e.label
if(s){let e=y+","+t
x(e,c[t],f[t],s)}t++}}
const k=()=>{let s=i.N$80
if(!s)return
let r=n.N$1Z(s.maximum+1)
let $=n.N$1Z(s.minimum-1)+1
let o=l?N:u
let c=new h(o,r,this.#U-this.#ht-o,$-r)
let f=c.copy()
f.width=Math.round(this.#R)*8
e.rect.center(f,c)
let g=new a(t.n,"N$FZ",f,80,0,0,S,0,null,0)
this.#lt.N$BZ(g,s)
this.#$t.unshift(g)}
n.N$XZ=e.last(this.#gt)
T()
b()
v()
M()
Q()
n.N$XZ=this.#ut
k()}N$t5(t,e,s,i,n){let l=o
let r=Math.round(s/2)
let N=new $
N.N$XZ=r
if(n&&s>=1){let e
let i=0
let r=6
let a=-6
if(t==-2){e=12
i=4
r=10
a=-10}else{e=$.N$YZ(t)
i=$.N$5Z(t)}let h=Math.max(n.maximum,r)
let o=Math.min(n.minimum,a)
let c=1
let f=s-1
while(l>=u){N.N$JZ=l
let t=N.N$8Z(23,0,h)
let s=N.N$8Z(25,0,o)
let n=N.N$8Z(e,0,i)
let r=t.y>=c
let $=s.N$r<=f
let a=n.y>=c&&n.N$r<=f
if(r&&$&&a)break
l-=2}}if(i&&s>=1){let t=l
while(l>=u){N.N$JZ=l
let s=N.N$8Z(30,0,0)
let n=e/s.width
if(n>i){l=t
break}t=l
l-=2}}return l}}t.$.N$7it=v
class M{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$4it",["elements",this.#$t])}#$t
get elements(){return this.#$t}N$c5(t){this.#$t=t}N$Q(e){let i=new s(t.n,"N$P",e)
let n=i.N$R()
this.N$c5(a.N$A0(n))}get N$G(){return[a.N$O0(this.#$t)]}}t.$.N$8it=M})();(function(){"use strict"
t.$.N$Wit,t.$.N$3it
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$tst",["N$k5",this.#dt,"N$PZ",this.#_,"position",this.#D,"N$w5",this.#pt,"style",this.#st])}#_
get N$PZ(){return this.#_}#D
get position(){return this.#D}#pt
get N$w5(){return this.#pt}#dt
get N$k5(){return this.#dt}#st
get style(){return this.#st}N$A5(t,e,s,i,n){this.#_=t
this.#D=e
this.#pt=s
this.#dt=i
this.#st=n
if(this.#D===null||this.#D===void 0)throw new Error("position is null")}}t.$.N$est=e})();(function(){"use strict"
t.$.N$Tit,t.$.N$Nit,t.$.N$Cit,t.$.N$Fit,t.$.N$nst,t.$.N$on,t.$.N$Dit
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$ist",["N$gZ",this.#G,"N$p5",this.#wt,"groups",this.#yt,"N$40",this.#mt,"N$EZ",this.#V,"N$bZ",this.#L,"N$h5",this.#Tt,"N$80",this.#St,"N$s5",this.#bt,"options",this.#et,"N$r5",this.#xt,"N$n5",this.#vt])}#G=0
set N$gZ(e){this.#G=e
t.gs("N$gZ",e)}get N$gZ(){return this.#G}#L=0
set N$bZ(e){this.#L=e
t.gs("N$bZ",e)}get N$bZ(){return this.#L}#Tt=null
set N$h5(e){this.#Tt=e
t.gs("N$h5",e)}get N$h5(){return this.#Tt}#wt=null
set N$p5(e){this.#wt=e
t.gs("N$p5",e)}get N$p5(){return this.#wt}#St=null
set N$80(e){this.#St=e
t.gs("N$80",e)}get N$80(){return this.#St}#yt=[]
set groups(e){this.#yt=e
t.gs("groups",e)}get groups(){return this.#yt}#mt=null
set N$40(e){this.#mt=e
t.gs("N$40",e)}get N$40(){return this.#mt}#et=0
set options(e){this.#et=e
t.gs("options",e)}get options(){return this.#et}#vt=0
set N$n5(e){this.#vt=e
t.gs("N$n5",e)}get N$n5(){return this.#vt}#xt=null
set N$r5(e){this.#xt=e
t.gs("N$r5",e)}get N$r5(){return this.#xt}#V=0
set N$EZ(e){this.#V=e
t.gs("N$EZ",e)}get N$EZ(){return this.#V}#bt=0
set N$s5(e){this.#bt=e
t.gs("N$s5",e)}get N$s5(){return this.#bt}N$I5(e){this.N$q5(new s(t.n,"N$R5",e))}N$q5(t){this.#yt.push(t)}}t.$.N$rst=e
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$ost",["N$U5",this.#Mt,"label",this.#Qt,"N$J5",this.#kt,"N$bt",this.#At,"N$W5",this.#It,"selectedIndex",this.#Zt])}#Mt
get N$U5(){return this.#Mt}#At=[]
get N$bt(){return this.#At}#It=[]
get N$W5(){return this.#It}#Qt=null
set label(e){this.#Qt=e
t.gs("label",e)}get label(){return this.#Qt}#kt=0
set N$J5(e){this.#kt=e
t.gs("N$J5",e)}get N$J5(){return this.#kt}#Zt=-1
set selectedIndex(e){this.#Zt=e
t.gs("selectedIndex",e)}get selectedIndex(){return this.#Zt}N$R5(t){this.#At=t
this.#Mt=true}N$G5(t){this.#It=t
this.#Mt=false}}t.$.N$sst=s
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$ast",["N$T5",this.#Dt,"N$N5",this.#Ft])}#Dt=null
set N$T5(e){this.#Dt=e
t.gs("N$T5",e)}get N$T5(){return this.#Dt}#Ft=null
set N$N5(e){this.#Ft=e
t.gs("N$N5",e)}get N$N5(){return this.#Ft}}t.$.N$ust=i
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$lst",["N$E5",this.#Gt,"N$S5",this.#Ct])}#Gt=0
set N$E5(e){this.#Gt=e
t.gs("N$E5",e)}get N$E5(){return this.#Gt}#Ct=0
set N$S5(e){this.#Ct=e
t.gs("N$S5",e)}get N$S5(){return this.#Ct}}t.$.N$fst=n})();(function(){"use strict"
t.$.N$2t,t.$.N$est
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$hst",["N$MZ",this.#z,"items",this.#q,"N$DZ",this.#K])}#q
get items(){return this.#q}#K
get N$DZ(){return this.#K}#z
get N$MZ(){return this.#z}N$15(t,e,s){this.#q=s
this.#K=t
this.#z=e}N$g0(t){return this.#q.filter(e=>e.N$k5==t)}get N$v0(){let t=-1
for(let e of this.#q){let s=e.N$k5
s>t&&(t=s)}return t+1}get N$m0(){return this.#K==3?1:0}}t.$.N$cst=e})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$gn,t.$.N$Tit,t.$.N$bn,t.$.N$nst,t.$.N$on),i=(t.$.N$Wit,t.$.N$Rit,t.$.N$Kit),n=(t.$.N$3it,t.$.N$est),l=(t.$.N$rst,t.$.N$sst,t.$.N$pst,t.$.N$cst)
t.$.N$dst
function r(t){let e=0
for(let s of t.groups){let i=false
let n=false
let l=0
function r(t){t<l&&(l=t)
t==0?i=true:t==-1&&(n=true)}if(s.N$U5){let $=t.N$gZ
for(let N of s.N$bt)r(N.N$1G($))}else for(let a of s.N$W5)r(a.position)
i&&n&&(e=l)}return e}class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$vst",["N$gZ",this.#G,"N$bZ",this.#L,"N$a0",this.#H,"N$w5",this.#pt,"N$y0",this.#Vt])}#H
get N$a0(){return this.#H}#Vt=[]
get N$y0(){return this.#Vt}#G
get N$gZ(){return this.#G}#L
get N$bZ(){return this.#L}#pt
get N$w5(){return this.#pt}N$h0(t,e,s){this.#H=t
this.#G=e
this.#L=t.N$bZ
this.#pt=s
this.N$25()
this.N$95()
this.N$85()}N$25(){let e=new n(t.n,"N$A5",i.N$YZ(this.#G),i.N$5Z(this.#G),this.#pt,0,0)
this.#Vt.push(new l(t.n,"N$15",1,0,[e]))}N$95(){let e=[]
this.#H.N$bZ
let s=Math.abs(this.#L)
let r=this.#L<0?23:25
let $=this.#L<0?-1:1
let N=[]
for(let t=0;t<s;t++){let e=t%7
e<N.length?N[e]+=$:N.push(r)}for(let s=0;s<N.length;s++){let l=i.N$GZ(this.#G,this.#L,s)
let $=N[s]
let a=0
$!=r&&(a=1)
let h=new n(t.n,"N$A5",N[s],l,this.#pt,s,a)
e.push(h)}this.#Vt.push(new l(t.n,"N$15",2,0,e))}N$85(){let t=function(t){return true}
let s=this.#H.N$gZ
let n=this.#pt
let l=0
if(s==-2){let e=r(this.#H)
if(this.#G==34){t=function(t){return t>=e}
l=-6}else if(this.#G==22){t=function(t){return t<e}
l=6}}let $=(this.#H.options&2)>0
let N=0
e.each(this.#H.groups,l=>{let r=l.selectedIndex
let a=[]
l.N$U5?e.each(l.N$bt,(e,i)=>{let n=e.N$1G(s)
let l=e.quality
t(n)&&a.push({N$F0:e.N$1G(this.#G),a:e.N$6G(this.#L),N$E:Math.abs(l)>=($?2:3),s:r==i})}):e.each(l.N$W5,(e,l)=>{let N=e.position
let h=e.N$mY
let u=h==-100?0:h
t(N)&&a.push({N$F0:i.N$ZZ(N,s,n),a:h,N$E:Math.abs(u)>=($?2:3),s:r==l})})
this.N$45(l,N,a)
N++})}N$45(r,$,N){N||(N=[])
let a=[]
let h=this.#H.N$80
if(h){let e=h.N$z
let n=h.N$X
e=i.N$ZZ(e,this.#H.N$gZ,this.#pt)
n=i.N$ZZ(n,this.#H.N$gZ,this.#pt)
h=new s(t.n,"N$J",e,n)}let u=r.N$J5
let o=32
u==0?o=30:u==1&&(o=31)
let c=[]
let f=[]
let g=[]
let d=[]
let p=0
const w=(s,i,l)=>{let r=i.N$F0
let $=0
h&&!h.includes(r)&&($=2)
l&&(i.s?$=3:e.includes(a,r)&&($=1))
let N=new n(t.n,"N$A5",i.N$65,r,this.#pt,i.N$35,$)
s.push(N)}
const y=(t,e)=>{let s=t<0?-1:1
t*=s
t%2&&t--
while(t>4){let i=t*s
w(f,{N$65:4,N$F0:i,N$35:e,s:false},false)
t-=2}}
N.sort(function(t,e){return t.N$F0-e.N$F0})
e.each(N,t=>{let e=t.N$F0
let s=t.a
let i=t.N$E
let n=t.s
g.push({N$F0:e,N$65:o,N$35:0,s:n})
s!=-100&&d.push({N$F0:e,N$65:s+24,N$35:0,s:n})
p+=e
i&&a.push(e)})
{let t=0
let e=0
let s=d.length
this.#H.options
if(s>1){let i=d[0]
let n=d[s-1]
n.N$35=t
let l=Math.abs(n.N$F0-i.N$F0)
let r=i.N$65>=20&&i.N$65<=23
let $=n.N$65>=20&&n.N$65<=24
let N=r&&!$
if(l>6||l>5&&!N){i.N$35=t
e++}t++
s--}for(;e<s;e++)d[e].N$35=t++
d=d.sort(function(t,e){return e.N$35-t.N$35})
for(let t=0,e=d.length;t<e;t++)w(c,d[t],true)}{let t=Number.POSITIVE_INFINITY
let e=Number.NEGATIVE_INFINITY
let s=Number.POSITIVE_INFINITY
let i=Number.NEGATIVE_INFINITY
let n=g.length
let l=[false]
let r=false
for(let t=1;t<n;t++){let e=g[t].N$F0-g[t-1].N$F0<2
l[t]=e
e&&(r=true)}if(r){let t=p>=0
if(t)for(let e=n-1;e>=0;e--){g[e].N$35=t?1:0
t=!l[e]||!t}else for(let e=1;e<n;e++){t=!!l[e]&&!t
g[e].N$35=t?1:0}}for(let l=0;l<n;l++){let n=g[l]
let r=n.N$F0
let $=n.N$35
if($>0){r<s&&(s=r)
r>i&&(i=r)}else{r<t&&(t=r)
r>e&&(e=r)}w(f,n,true)}t<-5&&y(t,0)
s<-5&&y(s,1)
e>5&&y(e,0)
i>5&&y(i,1)}this.#Vt.push(new l(t.n,"N$15",3,$,c))
this.#Vt.push(new l(t.n,"N$15",4,$,f))}}t.$.N$5it=$})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$in
t.$.N$an,t.$.N$4t
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$gst",["N$0",this.#Lt,"N$e1",this.#Yt,"N$k0",this.#J,"N$T0",this.#X,"frame",this.#W,"options",this.#et,"text",this.#it,"type",this.#M])}#M
get type(){return this.#M}#W
#et
get options(){return this.#et}#X
get N$T0(){return this.#X}#Lt
get N$0(){return this.#Lt}#Yt=null
get N$e1(){return this.#Yt}#it
get text(){return this.#it}#J
get N$k0(){return this.#J}static N$A0(e){return new s(t.n,"N$P",e).map(e=>new i(t.n,"N$Q",e))}static N$O0(t){return e.map(t,t=>t.N$G)}N$n1(t,e,s,i,n,l,r,$){this.#M=e
this.#W=t.copy()
this.#et=s
this.#Lt=i
this.#X=n
this.#Yt=l
this.#it=r
this.#J=$}N$Q(e){let i=new s(t.n,"N$P",e)
let n=i.N$F()
let l=i.N$j()
let r=i.N$j()
let $=i.N$j()
let N=i.N$j()
let a=i.N$I()
let h=i.N$I()
let u=i.N$j()
this.N$n1(n,l,r,$,N,a,h,u)}get N$G(){return[this.#W.x,this.#W.y,this.#W.width,this.#W.height,this.#M,this.#et,this.#Lt,this.#X,this.#Yt,this.#it,this.#J]}get frame(){return this.#W.copy()}}t.$.N$mst=i})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$in,i=t.$.N$mst,n=(t.$.N$yst,t.$.N$bst,t.$.N$an,t.$.N$on),l=t.$.N$4t
let r=[1,0,1,0,1,1,0,1,0,1,0,1]
class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Est",["N$E1",this.#Rt,"N$b1",this.#Pt,"N$s1",this.#Ot,"elements",this.#$t,"N$70",this.#Nt,"N$u1",this.#zt,"N$f1",this.#qt,"N$p1",this.#Ut,"N$c1",this.#jt,"N$g1",this.#Kt,"N$v1",this.#Et,"N$r1",this.#Ht])}#$t=[]
#Ht=new Map
#Ot=new Map
#zt=new Map
#qt=null
#jt
#Ut
#Et
#Kt
#Pt
#Rt
#Nt
get N$70(){return this.#Nt}static N$x1(t){let e=0
if(t){let s=t.maximum
for(let i=t.minimum;i<=s;i++)e+=r[i%12]}return e}N$T1(s,i,n,l,r){e.assert(s)
let a=s.range
s.N$N1
let h=s.N$C1
let u=(s.N$N1||[]).sort((t,e)=>t.N$0-e.N$0)
let o=s.N$k1
let c=s.N$L1
let f=!!o||!!c
let g=$.N$x1(a)
this.#$t=[]
this.#zt=new Map
for(let t of u){let e=t.N$0
this.#zt.set(e,t.N$T0)}this.N$A1(a,i,n,g,l,r,f)
this.N$O1(h,0)
h==1&&this.N$M1()
let d=this.#qt
e.assert(d)
if(o){let t=d.copy()
t.height=this.#jt
t.bottom=d.top
this.N$D1(o,5,t)}if(c){let t=d.copy()
t.height=this.#jt
t.top=d.bottom
this.N$D1(c,6,t)}this.#Nt=new N(t.n,"N$c5",this.#$t)}N$P1(e,s,i,n,l,r){this.#$t=[]
this.#zt=new Map
this.N$A1(e,s,i,n,l,r,false)
let $=e?2:1
this.N$O1(-1,$)
this.#Nt=new N(t.n,"N$c5",this.#$t)}N$A1(s,i,$,N,a,h,u){let o=h&4?-1:1
let c=(h&1)>0
let f=(h&2)>0
let g=[]
let d=[]
let p=0
let w=0
let y=new Map
let m=new Map
let T=null
if(N<=8)s||(s=new n(t.n,"N$J",0,12))
else if(N<=11){s||(s=new n(t.n,"N$J",0,17))
N=11}else if(h&32){if(!s){let e=Math.ceil((N-1)/7)
s=new n(t.n,"N$J",0,e*12)}}else{let e=Math.floor((N-1)/7)
N=e*7+1
s||(s=new n(t.n,"N$J",0,e*12))}let S=s.minimum
let b=s.maximum
if(h&8){S-=12
N+=7}if(u){p=h&16?Math.round(e.interpolate(i,[24,320,32,768])):Math.round(e.interpolate(i,[32,320,48,768]))
w=Math.round(e.interpolate(i,[13,320,18,768]))}for(let t=S;t<=b;t++)r[t%12]?g.push(t):d.push(t)
g.length
let x=0
let v=i+o
v/=N
v-=o
let M=0
if(c)M=$-p*2
else{M=Math.min($,Math.round(v/.1618))
$-M<p*2&&(M=$-p*2)}let Q=Math.round(v*.66)
let k=Math.round(M*(f?.6:.66))
let A=0
let I=Math.ceil(($-M)/2)
for(let t of g){let s=v+A
let i=e.scaleRound(s,a)
A=s-i
let n=e.scaleRound(x,a)
let r=new l(n,I,i,M)
T=e.rect.union(T,r)
y.set(t,r)
x+=i+o}let Z=Q/2*.25
for(let t of d){let s=new l(0,I,Q,k)
let i=y.get(t-1)
e.assert(i)
x=i.N$n
x-=s.width/2
let n=t%12
n==1?x=e.scaleFloor(x-Z,a):n==3?x=e.scaleCeil(x+Z,a):n==6?x=e.scaleFloor(x-Z,a):n==8?x=e.scaleRound(x,a):n==10&&(x=e.scaleCeil(x+Z,a))
s.x=x
m.set(t,s)}let D=Math.floor(v/6)
let F=Math.floor(Q/8)
this.#qt=T
this.#Ht=y
this.#Ot=m
this.#Et=e.scaleRound(v-2*D,a)
this.#Pt=e.scaleRound(Q-2*F,a)
this.#Kt=Math.round(D*1.5)
this.#Rt=Math.round(F*3)
this.#jt=p
this.#Ut=w}N$O1(e,s){let n=this.#$t
let l=this.#zt
function r(r,$){for(let[N,a]of r){let r=0
let h=l.get(N)
let u=null
if($==1){u="White Key"
if(s==1||s==2){u+=", "+["C","","D","","E","F","","G","","A","","B"][N%12]
s==2&&(u+=Math.floor(N/12)-1)}}else $==2&&(u="Black Key")
if(h!==void 0){u="Highlighted "+u
e==0&&(r=1)}n.push(new i(t.n,"N$n1",a,$,r,N,h??0,u,null,0))}}r(this.#Ht,1)
r(this.#Ot,2)}N$M1(){let s=this.#$t
let n=this.#zt
let $=this.#Et
let N=this.#Pt
let a=this.#Kt
let h=this.#Rt
function u(e,l,r){let $=n.get(r)??0
s.push(new i(t.n,"N$n1",e,l,0,r,$,null,null,0))}for(let[t,s]of n)if(r[t%12]){let s=this.#Ht.get(t)
if(!s)continue
let i=new l(0,0,$,$)
e.rect.centerHorizontal(i,s)
i.bottom=s.bottom-a
u(i,3,t)}else{let s=this.#Ot.get(t)
if(!s)continue
let i=new l(0,0,N,N)
e.rect.centerHorizontal(i,s)
i.bottom=s.bottom-h
u(i,4,t)}}N$D1(e,s,n){let l=e.text
let r=e.N$e1||l
this.#$t.push(new i(t.n,"N$n1",n,s,0,0,0,r,l,this.#Ut))}}t.$.N$wst=$
class N{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$xst",["elements",this.#$t])}#$t
get elements(){return this.#$t}N$c5(t){this.#$t=t}N$Q(e){let n=new s(t.n,"N$P",e)
let l=n.N$R()
this.N$c5(i.N$A0(l))}get N$G(){return[i.N$O0(this.#$t)]}}t.$.N$Sst=N})();(function(){"use strict"
t.$.N$an,t.$.N$on
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Nst",["N$L1",this.#Bt,"N$C1",this.#Jt,"N$N1",this.#Xt,"range",this.#Wt,"N$k1",this.#_t])}#Wt
get range(){return this.#Wt}#Jt
get N$C1(){return this.#Jt}#Xt=[]
get N$N1(){return this.#Xt}#_t=null
set N$k1(e){this.#_t=e
t.gs("N$k1",e)}get N$k1(){return this.#_t}#Bt=null
set N$L1(e){this.#Bt=e
t.gs("N$L1",e)}get N$L1(){return this.#Bt}N$q1(t,e){this.#Wt=t
this.#Jt=e}N$R1(t,e){let s=new i
s.N$0=t
s.N$T0=e
this.N$U1(s)}N$U1(t){this.#Xt.push(t)}}t.$.N$Tst=e
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$kst",["N$e1",this.#Yt,"text",this.#it])}#it=null
set text(e){this.#it=e
t.gs("text",e)}get text(){return this.#it}#Yt=null
set N$e1(e){this.#Yt=e
t.gs("N$e1",e)}get N$e1(){return this.#Yt}}t.$.N$Cst=s
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Ast",["N$0",this.#Lt,"N$T0",this.#X])}#Lt=0
set N$0(e){this.#Lt=e
t.gs("N$0",e)}get N$0(){return this.#Lt}#X=0
set N$T0(e){this.#X=e
t.gs("N$T0",e)}get N$T0(){return this.#X}}t.$.N$Lst=i})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$in
t.$.N$4t
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Mst",["N$k0",this.#J,"N$T0",this.#X,"frame",this.#W,"text",this.#it,"type",this.#M])}#M
get type(){return this.#M}#W
#X
get N$T0(){return this.#X}#it
get text(){return this.#it}#J
get N$k0(){return this.#J}N$z1(t,e,s,i,n){this.#M=e
this.#W=t.copy()
this.#X=s
this.#it=i
this.#J=n}N$Q(e){let i=new s(t.n,"N$P",e)
let n=i.N$F()
let l=i.N$j()
let r=i.N$j()
let $=i.N$I()
let N=i.N$j()
this.N$z1(n,l,r,$,N)}static N$A0(e){return new s(t.n,"N$P",e).map(e=>new i(t.n,"N$Q",e))}static N$O0(t){return e.map(t,t=>t.N$G)}get N$G(){return[this.#W.x,this.#W.y,this.#W.width,this.#W.height,this.#M,this.#X,this.#it,this.#J]}get frame(){return this.#W.copy()}}t.$.N$Ost=i})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$in,i=t.$.N$Ost,n=(t.$.N$Dst,t.$.N$Hit,t.$.N$zit),l=t.$.N$4t
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Hst",["elements",this.#$t,"N$W1",this.#te])}#$t
get elements(){return this.#$t}#te
get N$W1(){return this.#te}N$V1(t,e){this.#$t=t
this.#te=e}N$Q(e){let n=new s(t.n,"N$P",e)
let l=n.N$B()
let r=n.N$R()
let $=i.N$A0(r)
this.N$V1($,l)}get N$G(){return[this.#te,i.N$O0(this.#$t)]}}t.$.N$Pst=r
function $(t,s,i){let n=e.clamp(t-1,0,8)
return i<190?s>=3?[2,3,4,5,6,7,8,9,10][n]/3:s>=2?[1,2,3,3,4,4,4,5,5][n]/2:[1,1,1,2,2,3,3,4,4][n]:[1,2,3,3,4,4,4,5,5][n]}class N{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$jst",["N$70",this.#Nt])}#Nt
get N$70(){return this.#Nt}N$J1(s,N,a,h,u,o){let c=s.N$K1
let f=s.N$Q1
let g=(f&2)>0
let d=(f&1)>0
let p=(f&4)>0
let w=[]
let y=c.N$FQ.length
let m=null
function T(t,s,i){let n=e.interpolate(N,[t,320,s,768])
return i?e.scaleRound(n,h):n}let S=Math.max(...s.N$G1)
let b=0
if(S>15){S=17
b=T(.75,0,false)}else if(S>12){S=15
b=T(.5,0,false)}else S=12
let x=T(20,60,true)
let v=T(7,13,true)
let M=T(8,16,true)
let Q=T(2,3,true)
let k=T(24,32,true)
let A=T(96,192,true)
let I=a-A
let Z=Math.floor(a/4)
let D=T(9,12,true)
let F=Math.round(D*2)
I<Z&&(A+=I-Z)
let G=Math.ceil((a-A)/2)
G>F&&(G=F)
if(u){Q=2
M=4
v=7
k=0}g&&(x+=k)
let C=c.N$VQ
let V=Math.round((a-A)/2)
let L=new l(0,V,N,A)
let Y=[]
let R=[]
let P=[]
let O=[]
let z=[]
let q
let U=[]
let j=A
function K(e,n,l,r,$){if(!n)return
let a=n.copy()
a&&s.N$W1&&(a.x=N-(a.x+a.width))
w.push(new i(t.n,"N$z1",a,e,l,r,$))}{let _=A/y
let tt=V+Math.round(_/2)
for(let et=0;et<y;et++){U[et]=e.scaleRound(tt,h)
tt+=_}if(C){let st=U[y-1]
let it=U[y-2]
j=it-V+e.scaleRound((st-it)/2,h)}}{let nt=0
for(let $t=0;$t<S;$t++)nt+=1/Math.pow(2,$t/12)
let lt=x
let rt=N
rt-=x
rt+=Q/2
for(let Nt=0;Nt<S;Nt++){let at=1/Math.pow(2,Nt/12)/nt*rt
let ht=rt/S
let ut=e.scaleRound(ht*b+at*(1-b),h)
let ot=Q
Nt==0&&(ot=e.scaleRound(M*(1-b),h))
Y[Nt]=new l(e.scaleRound(lt-ot/2,h),V,ot,Nt<=C?j:A)
lt+=ut}q=new l(0,V,Y[0].x,Y[0].height)}{let ct=c.N$UQ
let ft=0
for(let gt of c.N$FQ){let dt=gt.N$lG
let pt=u?1:$(gt.N$aG,h,A)
let wt=U[ft]-e.scaleRound(pt/2,h)
if(ct){R.push(new l(0,wt-2,N,pt))
R.push(new l(0,wt+2,N,pt))
P.push(dt)
P.push(dt)}else{R.push(new l(0,wt,N,pt))
P.push(dt)}ft++}}for(let yt of c.N$qQ){function mt(t){let s=Y[Tt-1]
let i=Y[Tt]
let n=s?s.N$n:0
let r=i?i.x:N
let $=n+(r-n)/2
$-=v/2
t-=v/2
$=e.scaleRound($,h)
t=e.scaleRound(t,h)
O.push(new l($,t,v,v))}let Tt=yt.N$5Q
let St=yt.N$vG
if(Tt>S)continue
if(St||C){let bt=Math.floor((y-1)/2)
let xt=Math.floor(y/2)
if(y==7){bt--
xt++}let vt=e.scaleFloor((U[bt-1]+U[bt])/2,h)
let Mt=e.scaleCeil((U[xt+1]+U[xt])/2,h)
mt(vt)
St&&mt(Mt)}else mt(V+A/2)}{let Qt=0
U.length>1&&(Qt=Math.floor(.75*(U[1]-U[0])))
let kt=g?k:0
let At=Y[S-1].x-Y[S-2].N$n-2
let It=u?17:Math.min(Qt,At)
for(let Zt of s.N$N1){let Dt=Zt.position
let Ft=Dt.N$0Q
let Gt=Dt.N$5Q
let Ct=Gt?Y[Gt-1].N$n:kt
let Vt=Gt==S?N:Y[Gt].x
let Lt=new l(Ct+(Vt-Ct)/2,U[Ft],It,It)
Lt.x=e.scaleRound(Lt.x-It/2,h)
Lt.y=e.scaleRound(Lt.y-It/2,h)
z.push(Lt)}}let E=null
let H=null
let B=null
let J=null
let X=null
if(C){let Yt=e.last(R)
let Rt=Y[C]
let Pt=Y[C+1]
let Ot=u?.5:.55
let zt=e.scaleCeil(Rt.x+(Pt.x-Rt.x)*Ot,h)
E=new l(zt-1,Yt.y-1,Yt.height,Yt.height)
E.width+=2
E.height+=2
let qt=A*.5
let Ut=qt*(172/286)
H=new l(e.scaleRound(Rt.N$i-Ut/2,h),e.scaleRound(Yt.N$s-qt/2,h),e.scaleRound(Ut,h),e.scaleRound(qt,h))
let jt=e.scaleRound(28/108*Ut,h)
B=new l(e.scaleRound(Rt.x+(Rt.width-jt)/2,h),H.y,e.scaleRound(jt,h),e.scaleRound(H.height/2,h))
J=new l(Rt.x,V+j,Pt.x-Rt.x,A-j)
if(u||d){Yt.x=zt
Yt.width-=Yt.x
X=Yt.copy()
X.width=Pt.x-X.x}else{X=Yt.copy()
X.x=B.N$n
X.width=E.x-X.x
Yt.x=B.N$n
Yt.width-=Yt.x}if(u||d){B=null
H=null}}K(1,B,0,null,0)
K(2,L,0,null,0)
K(4,J,0,null,0)
K(3,q,0,null,0)
K(5,Y[0],0,null,0)
for(let Kt=1;Kt<Y.length;Kt++)K(6,Y[Kt],0,null,0)
for(let Et=0;Et<O.length;Et++)K(7,O[Et],0,null,0)
for(let Ht=0;Ht<R.length;Ht++)K(8,R[Ht],0,null,P[Ht])
g&&K(9,q,0,null,0)
let W=0
for(let Bt of s.N$N1){let Jt=z[W++]
let Xt=Bt.N$T0
K(10,Jt,Xt,null,0)
if(p){let Wt=Bt.text
Wt&&K(13,Jt,Xt,Wt,Math.round(Jt.height*.8))}}K(14,H,0,null,0)
K(16,X,0,null,0)
K(15,E,0,null,0)
if(g){let _t=D*2
let te=U.slice(0)
C&&te.pop()
let ee=new l(0,V+A-Math.round(_t/2),k,_t)
if(u){ee.x=-o
ee.width=o}let se=c.N$FQ
let ie=s.N$E5
m=[]
for(let ne=0;ne<te.length;ne++){let le=se[ne].N$pG()
let re=n.N$IY(le,ie,1,false)
let $e=n.N$RY(le,ie,1,false)
m[ne]=$e+" String"
K(11,new l(ee.x,te[ne]-Math.round(_t/2),ee.width,ee.height),0,re,D)}}if(d){let Ne=g?k:0
for(let ae=1;ae<=S;ae++){let he=ae?Y[ae-1].N$n:Ne
let ue=ae==S?N:Y[ae].x
let oe=new l(he,0,ue-he,G)
oe.y=C&&ae<=C?V+j:V+A
K(12,oe,0,String(ae),D)}}{if(!m){m=[]
for(let fe=0;fe<y;fe++)m[fe]="String "+(fe+1)}let ce=0
for(let ge of s.N$N1){let de=ge.position
let pe=de.N$0Q
let we=de.N$5Q
let ye="Open"
we&&(ye="Fret "+we)
K(17,z[ce++],0,m[pe]+", "+ye,0)}}this.#Nt=new r(t.n,"N$V1",w,s.N$W1)}}t.$.N$Bst=N})();(function(){"use strict"
t.$.N$hit,t.$.N$yit,t.$.N$Fit
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Ist",["N$G1",this.#ee,"N$K1",this.#se,"N$W1",this.#te,"N$Q1",this.#ie,"N$N1",this.#Xt,"N$E5",this.#Gt])}#se
get N$K1(){return this.#se}#ee
get N$G1(){return this.#ee}#te
get N$W1(){return this.#te}#Gt
get N$E5(){return this.#Gt}#ie
get N$Q1(){return this.#ie}#Xt=[]
get N$N1(){return this.#Xt}N$51(t,e,s,i,n){this.#se=t
this.#ee=e
this.#te=s
this.#Gt=i
this.#ie=n}N$11(e){this.N$U1(new s(t.n,"N$61",e,0))}N$U1(t){this.#Xt.push(t)}}t.$.N$Fst=e
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Rst",["N$e1",this.#Yt,"N$T0",this.#X,"position",this.#D,"text",this.#it])}#D
get position(){return this.#D}#X
get N$T0(){return this.#X}#it=null
set text(e){this.#it=e
t.gs("text",e)}get text(){return this.#it}#Yt=null
set N$e1(e){this.#Yt=e
t.gs("N$e1",e)}get N$e1(){return this.#Yt}N$61(t,e){this.#D=t
this.#X=e}}t.$.N$qst=s})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$Bst,i=(t.$.N$Pst,t.$.N$Fst,t.$.N$wst),n=(t.$.N$Sst,t.$.N$Tst,t.$.N$Ust,t.$.N$pn,t.$.N$on),l=t.$.N$7it
t.$.N$8it,t.$.N$rst
let r="reports"
let $="build"
let N="q"
let a="ips"
let h="challenge"
let u="last-score"
let o="high-score"
class c{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Wst",["N$q6",this.#ne,"N$d6",this.#le,"N$h6",this.#re,"N$l6",this.#$e,"N$a6",this.#Ne,"N$o6",this.#ae,"N$A6",this.#he,"N$k6",this.#ue,"N$e6",this.#oe,"N$S6",this.#ce,"generator",this.#fe,"N$n6",this.#ge,"N$w6",this.#de,"N$m6",this.#pe,"N$81",this.#we,"N$21",this.#ye,"N$B6",this.#me,"N$31",this.#Te,"N$T6",this.#Se,"N$P6",this.#be,"N$y6",this.#xe,"N$i6",this.#ve,"N$F6",this.#Me,"N$M6",this.#Qe])}#Te
#ye=false
#we=false
#oe=null
#ge=0
#ve=false
#ae=0
#Ne=0
#$e=0
#re
#le
#pe
#xe=null
#de=null
#ce=null
#Se
get N$T6(){return this.#Se}#fe
get generator(){return this.#fe}#ue=null
set N$k6(e){this.#ue=e
t.gs("N$k6",e)}#he=0
get N$A6(){return this.#he}#Qe=0
get N$M6(){return this.#Qe}#be=0
get N$P6(){return this.#be}#me=0
get N$B6(){return this.#me}#Me
get N$F6(){return this.#Me}#ne=null
set N$q6(e){this.#ne=e
t.gs("N$q6",e)}get N$q6(){return this.#ne}static get N$U6(){throw new Error("$D$98$")}init(){let e=this.constructor.N$U6
this.#Se=new e
this.#fe=new t.$.N$Xst
this.#fe.N$z6=this
this.#pe=new t.$.N$Vst
this.#Te=new t.$.N$Jst
this.#re=new t.$.N$Jst
this.#le=new t.$.N$Jst
this.#Me=new t.$.N$Kst(t.n,"N$W6",()=>{this.N$X6()})
t.$.N$Qst.N$Wt.N$V6(this)}N$J6(s){let i=s["state"]
let n=s["remembers"]
let l=s["path"]
let c=false
if(l){let e=t.$.N$Gst.N$K6(l,false)
let s=e?.prefix
let i=e?.options
if(s&&i){if(i.match(/[A-Zl02v]/)){let t=i.toLowerCase().replace("l","1").replace("0","o").replace("2","z").replace("v","u")
this.N$Q6("O",i+" -> "+t)}c=this.#Se.N$G6(s,i)
if(!c||this.#Se.N$Y6()){this.#ge=2
this.N$Z6(2)
return}this.#ge=1}}c||this.#Se.N$06({})
let f
let g
n===void 0&&(n=true)
if(n){f=i[r]
g=i[h]}f&&(this.#Te.N$56=f)
if(g){this.#le.N$56=g[o]
this.#re.N$56=g[u]}let d=this.#Te.N$16
if(!c&&d.length>0){let t=d[0].N$T6
e.assert(t)
this.#Se.N$06(t.N$56)}if(d.length==0)this.N$66()
else{let t=this.#Te.N$36
this.#he=t.N$A6
this.#Qe=t.N$M6
this.#be=t.N$P6
this.#Me.N$76=t.elapsedTime
this.#Te.N$26(this.#Se)
this.#Te.N$96?.N$86(this.#Me.N$46)}if(d.length||i[a]){let e=i[$]
let s=i[N]
let n=t.$.N$9it.N$Wt.N$e3
if(s&&n==e){this.#oe=s
if(g){this.#Ne=this.#Te.N$96?.N$t3??0
this.#$e=-1}}}}N$n3(){this.#Te.N$96?.N$r3(this.#Me.N$46)
let e=t.$.N$9it.N$Wt.N$e3
let s={}
s[r]=this.#Te.N$56
s[$]=e
if(this.#Se.N$i3){let t={}
t[o]=this.#le.N$56
t[u]=this.#re.N$56
s[h]=t}this.#me==0&&(s[N]=this.#oe)
return s}N$s3(e){let s=e["format"]
let i=e["identifier"]
let n=this.#Te
i=="last"?n=this.#re:i=="high"&&(n=this.#le)
return t.$.N$Yst.N$Wt.N$o3(n,s)}N$Z6(t){this.N$u3(2004,{["status"]:t})}N$a3(t){this.#ae=t
let e=this.#Se
let s=e.N$i3
t==6&&this.#Te.N$96
s&&e.N$l3
let i={}
i["status"]=t
if(s){i["question-limit"]=e.N$l3
i["time-limit"]=e.N$c3}this.N$u3(2019,i)}N$h3(t,e){this.#me=t
this.N$u3(2001,{["status"]:t,["duration"]:e})}N$p3(t,e){let s=t
if(this.#ae==7)return
if(this.#me==0){this.#Qe++
let e=this.#Me.N$46
if(t){this.#he++
this.#Te.N$96?.N$d3(e)}else this.#Te.N$96?.N$v3(e)}t||!this.#Se.N$i3||this.#Se.N$m3()||(s=true)
s&&(e==0?this.N$g3():this.N$h3(1,e))
this.N$y3()}N$b3(){let t=true
let e=this.#le.N$96?.N$T6
e&&this.#Se.N$e(e)&&(t=false)
return t}N$w3(){if(this.#fe.N$E3)if(this.N$T6.N$i3){let t=3
if(this.N$b3())t=2
else{let e=this.#re.N$96
let s=this.#le.N$96
let i=e?.N$A6??0
let n=s?.N$A6??0
let l=e?.elapsedTime??0
let r=s?.elapsedTime??0
i||n||l||r||(t=1)}this.N$Z6(0)
this.N$a3(t)
this.N$h3(3,1/0)}else{this.N$Z6(0)
this.N$a3(0)
this.N$g3()}else{this.N$Q6("Invalid Settings",null)
this.N$Z6(1)
this.N$a3(0)
this.N$h3(4,1/0)}}N$g3(){if(!this.#fe.N$E3)return
if(this.#Se.N$i3){let t=this.#Se.N$l3
if(t){let e=this.#Te.N$96
if(e&&e.N$f3>=t){this.N$S3()
return}}}this.N$h3(0,1/0)
let e=this.N$x3
let s=this.#oe
this.#oe=this.#fe.N$T3(s,e)
this.#ue=null
t.$.N$Qst.log([`$D$A8$${JSON.stringify(this.#oe)}`,`$D$B8$${this.#fe.N$N3}`,`$D$C8$${e}`].join("\n"))
this.#Te.N$96?.N$C3()
this.N$k3(this.#oe)
this.N$y3()
this.N$u3(2e3,null)}N$S3(){let t=this.#Me.N$46
let e=this.#ae==7
this.#Te.N$96?.N$L3(t,e)
this.#re.N$A3(this.#Te)
let s=this.#re.N$96
let i=this.#le.N$96
let n=s?.N$A6??0
let l=i?.N$A6??0
let r=s?.N$M6??0
let $=i?.N$M6??0
let N=s?.elapsedTime??0
let a=i?.elapsedTime??0
let h=r?Math.round(n*1e3/r):0
let u=$?Math.round(l*1e3/$):0
let o=false
let c=5
i?(n>l||n==l&&(h>u||h==u&&N<a))&&(o=true):o=true
if(o){c=4
this.#le.N$A3(this.#Te)}this.N$a3(c)
this.N$h3(3,1/0)
this.N$66()}N$66(){this.#he=0
this.#Qe=0
this.#be=0
this.#Me.reset()
this.#Te.N$O3(this.#Se)
this.N$y3()
this.N$u3(2e3,null)}N$M3(){this.#re.N$O3(this.#Se)
this.#le.N$O3(this.#Se)}N$y3(){let t={}
t["correct"]=this.#he
t["total"]=this.#Qe
t["skipped"]=this.#be
if(this.#Se.N$i3){t["question-count"]=this.#Te.N$96?.N$f3
t["question-limit"]=this.#Se.N$l3}this.N$u3(2002,t)
this.#ve&&this.N$u3(2e3,null)}N$D3(){if(this.#me==1){this.N$g3()
return}if(this.#ae!=0)return
if(this.#me!=2){this.#be++
this.#Te.N$96?.N$P3(this.#Me.N$46)}this.N$g3()}N$H3(){if(this.#ae!=0)return
if(this.#me==2)return
this.#be++
this.#Te.N$96?.N$P3(this.#Me.N$46)
this.N$h3(2,1/0)
this.N$B3()
this.N$y3()
this.N$u3(2e3,null)}N$j3(){this.#me==1?this.N$g3():this.#me==2?this.N$D3():this.#me==0&&this.N$H3()}N$F3(e){let s=this.#xe
if(!s)return null
let i=new l(t.n,"N$90",s,e["width"],e["height"],e["scale"],e["helper-width"])
return i.N$70.N$G}N$I3(e){let s=this.#de
if(!s)return null
let n=new i(t.n,"N$T1",s,e["width"],e["height"],e["scale"],e["options"])
return n.N$70.N$G}N$q3(e){let s=e["range"]
let l=s?new n(t.n,"N$Q",s):null
let r=new i(t.n,"N$P1",l,e["visible-width"],e["visible-height"],e["visible-white-key-count"],e["scale"],e["options"])
return r.N$70.N$G}N$R3(e){let i=this.#ce
if(!i)return null
let n=new s(t.n,"N$J1",i,e["width"],e["height"],e["scale"],e["simple"],e["helper-width"])
return n.N$70.N$G}N$U3(){if(this.#Se.N$z3){this.#ye=true
this.#we=true
this.#Se.N$z3=false}}N$W3(){if(!this.#ye)return
this.#ye=false
this.#Se.N$X3=[]
this.N$V3()
let e=!this.#Se.N$J3
let s=Math.min(1024,this.N$x3/2)
e&&!this.#fe.N$K3(s)&&(this.#Se.N$X3=[new t.$.N$Zst(t.n,"N$Ct",1)])}N$Q3(){if(!this.#we)return
this.#we=false
this.N$G3()
let t=this.N$x3
this.#fe.N$K3(t)}N$Y3(){let t=this.#Se
t.N$z3=false
t.N$06({})
t.N$Z3()
this.#ye=true
this.N$W3()
this.#we=true
this.N$Q3()
this.#Te.N$O3(t)
this.#le.N$O3(t)
this.N$w3()}N$03(){this.N$U3()
this.#Se.N$Z3()
this.N$W3()}N$53(){this.N$U3()
this.#Se.N$Z3()
this.N$W3()
if(this.#we){this.N$Q3()
this.#Te.N$26(this.#Se)
this.#Te.N$96?.N$86(this.#Me.N$46)
this.N$w3()
if(this.#Se.N$13){this.N$66()
this.#Se.N$13=false}}}N$63(){e.assert(this.#ne)
this.#Me.N$33()
if(!this.#Se.N$73){this.#ne.nextTick=this.#Me.nextTick
return}{let t=Math.floor((Date.now()-this.#Ne)/1e3)
if(this.#$e!=t){this.#$e=t
this.#ae==6&&this.N$23()}if(this.#ae==6){this.#ne.nextTick=this.#Ne+(this.#$e+1)*1e3
return}}this.#ne.nextTick=Date.now()+1e3}N$23(){if(!this.#Se.N$73)return
let t=false
let e=false
let s=0
let i=this.#Se.N$c3
if(i){s=i*60-this.#$e
if(s<=0){s=0
t=true}}else s=this.#$e
this.N$u3(2003,{["seconds"]:s,["countdown"]:e})
t&&this.N$a3(7)}N$X6(){this.#Se.N$73||this.N$u3(2003,{["seconds"]:this.#Me.N$46,["countdown"]:false})}N$93(t){let e=t["name"]
let s=t["identifier"]
if(s=="last"||s=="high"){let t=this.#re.N$96?.N$83
let i=this.#le.N$96?.N$83
if(t==i){this.#re.N$43(e)
this.#le.N$43(e)}else s=="last"?this.#re.N$43(e):s=="high"&&this.#le.N$43(e)}else this.#Te.N$43(e)
this.N$y3()}N$e7(t){let e=t&&t["tag"]
e==void 0?this.N$t7():this.N$n7(e)}N$r7(t){let e=t["pause"]
let s=t["name"]
e?this.#Me.N$i7(s):this.#Me.N$s7(s)}N$o7(t){if(!this.#Se.N$i3)return
this.N$66()
this.N$b3()&&this.N$M3()
this.#Ne=this.#Te.N$96?.N$t3??0
this.#$e=-1
this.N$a3(6)
this.N$63()
this.N$g3()}N$u7(t){if(!this.N$T6.N$i3)return
this.N$S3()}N$Q6(t,e){t||(t="No Title")
e||(e="")
t=t+": "+this.constructor.N$U6.N$a7
this.N$u3(2022,{["title"]:t,["message"]:e})}get N$f7(){let t=this.#Se.prefix
let e=this.#Se.N$l7
let s=`$D$D8$${t}/${e}`
return{["$D$E8$"]:this.#$e,["$D$F8$"]:this.#me,["$D$G8$"]:this.#oe,["$D$H8$"]:this.#Se.N$56,["$D$I8$"]:s}}N$u3(t,e){this.#ne?._sendCommand(t,e)}N$c7(t,e){return t==1008?this.#pe.N$h7(e):t==1e3?this.constructor.N$U6.N$a7:t==1006?this.N$p7:t==1007?this.N$d7:t==1002?this.N$s3(e):t==1003?this.N$n3():t==1009?this.N$F3(e):t==1011?this.N$I3(e):t==1012?this.N$q3(e):t==1010?this.N$R3(e):t==1013?!!this.#oe:t==1005?this.#Me.N$v7:t==1203?this.#Se.N$z3||this.#we:t==1004?this.#ge:this.#Se.N$c7(t,e)}N$m7(e,s){if(e==3e3){if(this.#ge==2)return
this.#ve=true
this.#Me.start()
this.#ye=true
this.N$W3()
this.#we=true
this.N$Q3()
this.#oe&&(this.N$g7(this.#oe)||(this.#oe=null))
if(this.#oe){t.$.N$Qst.log(`$D$J8$${JSON.stringify(this.#oe)}`)
this.N$k3(this.#oe)
if(this.#Se.N$i3){this.N$a3(6)
this.N$63()}}else this.N$w3()
this.N$y3()}else if(e==3001)this.N$J6(s)
else if(e==3002)this.N$Y3()
else if(e==3018)this.N$03()
else if(e==3003)this.N$53()
else if(e==3004){this.N$M3()
this.N$66()
if(this.#ae!=0){this.N$a3(1)
this.N$h3(3,1/0)}}else e==3005?this.N$D3():e==3006?this.N$H3():e==3008?this.N$e7(s):e==3010?this.N$r7(s):e==3007?this.N$j3():e==3009?this.N$93(s):e==3012?this.N$o7(s):e==3013?this.N$u7(s):this.#Se.N$m7(e,s)}set N$y7(t){this.#fe.N$b7=t}get N$y7(){return this.#fe.N$b7}get N$k6(){this.#ue||(this.#ue=this.N$w7(this.#oe))
return this.#ue}N$E7(t,e,s){if(this.#me!=0)return
let i=this.#Se
let n=i.N$i3&&!i.N$m3()
if(t||n){n&&!t&&e==2&&(e=0)
if(e==0){this.N$S7(1)
this.N$u3(2014,{["correct"]:t,["object"]:s,["intent"]:1})
this.N$p3(t,0)}else if(e==1){this.N$S7(2)
this.N$u3(2014,{["correct"]:t,["object"]:s,["intent"]:2})
this.N$p3(t,1/0)}else if(e==2){let e=this.N$k6
let i=e?.N$gt||0
let n=e?.N$vt||0
this.N$S7(1)
this.N$u3(2014,{["correct"]:t,["object"]:s,["sequence-id"]:n,["duration"]:i,["intent"]:1})
e&&this.N$x7(e)
this.N$p3(t,1/0)}else if(e==3){this.N$S7(1)
this.N$u3(2014,{["correct"]:t,["object"]:s,["duration"]:.5,["intent"]:1})
this.N$p3(t,.5)}}else{this.N$S7(0)
this.N$u3(2014,{["correct"]:false,["object"]:s,["intent"]:0})
this.N$p3(false,0)}this.N$y3()}N$T7(){this.N$u3(2015,null)}N$N7(t){this.N$u3(2017,{["instrument"]:t})}N$C7(t,e,s){this.N$u3(2005,{["buttons"]:t,["layouts"]:s,["options"]:e})}N$k7(t){this.N$u3(2007,{["range"]:t?t.N$G:null})}N$L7(t){this.N$u3(2016,{["object"]:t})}N$A7(t){this.N$u3(2016,{["object"]:t})}N$O7(t){this.#xe=t
this.N$u3(2010,{})}N$M7(t){this.#de=t
this.N$u3(2011,{})}N$D7(t){this.#ce=t
this.N$u3(2012,{})}N$x7(t){if(!t)return
this.N$u3(2018,{["sequence"]:t.N$G})}get N$p7(){return 0}get N$d7(){return 0}get N$x3(){return 8192}N$n7(t){}N$t7(){}N$B3(){}N$S7(t){}N$V3(){}N$G3(){}N$k3(t){}N$P7(t,e,s){return false}N$g7(t){return true}N$w7(t){return null}}t.$.N$zst=c})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$wst,i=t.$.N$on,n=(t.$.N$tn,t.$.N$4t),l=t.$.N$8t
function r(t,s,i,n,l){let r=i?e.edgeInsets.copy(i):e.edgeInsets.makeZero()
let $=false
if(n){let e=t-(r.left+r.right)-n
if(e>0){let t=Math.floor(e/2)
r.left+=t
r.right+=e-t
$=true}}if(l){let t=s-(r.top+r.bottom)-l
if(t>0){let e=Math.floor(t/2)
r.top+=e
r.bottom+=t-e
$=true}}return $?r:i}class ${constructor(...e){t.i(this,...e)}N$H7(t,s,i,n,l){let r=t.height<=420
function $(s,i,n,l,r){return Math.ceil(e.interpolate(t.height,[s,320,i,480,n,568,l,768,r,1024]))}function N(s,i,n){let l=Math.round(e.interpolate(t.height,[s,667,i,768,n,1024]))
let r=Math.round(e.interpolate(t.width,[0,667,32,768,96,1024]))
return e.edgeInsets.make(l,r,l,r)}let a=0
let h
if(s==4){a=$(216,344,424,576,820)
h=N(8,16,64)}else if(s==5){a=$(216,248,328,432,632)
h=N(8,16,16)}else if(!r||i!=2||s!=2&&s!=3)if(i<=3){a=$(146,180,224,264,288)
h=N(8,16,16)
let e=t.height>t.width&&t.height>700&&t.width<420
e&&(a=Math.round(a*1.2))}else{a=$(146,220,232,280,376)
h=N(8,16,16)}else{a=120
h=e.edgeInsets.make(8,0,8,0)}t.height<=320?h=e.edgeInsets.make(4,0,0,0):t.height<=480&&(h=e.edgeInsets.make(8,0,0,0))
n||(h=l?e.edgeInsets.make(0,22,11,22):e.edgeInsets.make(0,22,22,22))
return{w:t.width,N$vZ:a,N$E:h}}N$B7(t,s,i,n){let l=t.width
let r=0
let $=s==4||s==5
if(i){l=t.width-44
let e=l/i
e>32?l=i*32:e<16&&(l=i*16)
l<600&&(l=600)
r=Math.ceil(l/i/.1618)
!$&&r>160&&(r=160)}else{l=600
i=15
r=$?Math.ceil(l/i/.1618):n?180:200}return{w:l,N$vZ:r,N$E:e.edgeInsets.make(0,22,n?11:22,22),r:{["visible-white-key-count"]:i}}}N$j7(t,s,i,n){let l=t.width
let r=0
let $=e.edgeInsets.makeZero()
let N=s==4||s==5
let a=t.height-i
let h=N?Math.ceil(a/1.25):Math.ceil(a/2)
let u
if(t.height<=420){r=h
u=t.width<=480?11:15}else if(t.width<=420){r=Math.ceil(e.interpolate(t.height,[N?244:164,320,N?224:176,480,N?244:226,568,310,768]))
u=8}else{if(t.width<=420)u=8
else if(t.width<=480)u=11
else if(t.width<=1024||!n){u=15
N||(h=Math.ceil(a/2.4))}else{u=t.width/48
r=Math.ceil(t.width/u/.1618)
u=Math.floor((u-1)/7)*7+1}n&&u>n&&(u=n)}r||(r=Math.ceil(t.width/u/.1618))
r>h&&(r=h)
return{w:l,N$vZ:r,N$E:$,r:{["visible-white-key-count"]:u}}}N$F7(t,s){let i
let n
if(s){i=t.height<420?138:t.height<481?192:222
n=e.edgeInsets.make(8,0,0,0)}else{i=118
n=e.edgeInsets.make(0,22,22,22)}return{w:t.width,N$vZ:i,N$E:r(t.width,i,n,640,0)}}N$I7(t,s){let i=t.width
let n
let l
if(s){n=t.height<420?138:t.height<481?192:222
l=e.edgeInsets.make(8,0,0,0)}else{n=220
l=e.edgeInsets.make(0,22,22,22)}return{w:i,N$vZ:n,N$E:r(i,n,l,640,0)}}N$q7(t,s,i,n){let l=0
let r=null
if(s==2||s==3){l=n?200:240
r=n?e.edgeInsets.make(11,22,11,22):e.edgeInsets.make(22,22,22,22)}else if(i==i){l=n?200:240
if(n)r=e.edgeInsets.make(11,22,11,22)
else{let t=s==1?0:22
r=e.edgeInsets.make(t,22,22,22)}}r||(r=e.edgeInsets.makeZero())
return{w:t.width,N$vZ:l,N$E:r}}N$h7(r){let $=r["is-tenuto"]
let N=r["wants-bottom-area"]
let a=r["input-frame"]
let h=r["top-length"]
let u=r["content-module-type"]
let o=r["dashboard-module-type"]
let c=a.height<420||a.width<420
let f=c&&a.height<a.width
let g=u==1
let d=u==2
let p=u==3
let w=u==4||u==5
let y={}
let m=null
let T
let S
let b
let x=0
let v=0
let M=0
let Q=!($&&c)
let k
let A
let I
if($){k=a.N$l()
A=a.width
I=a.height}else{A=600
I=534
k=new l(o==2?Math.max(a.width,A):A,534)}let Z=55
N&&(k.height-=Z)
if($||!d&&!p)if(o==1){let t=r["dashboard-button-layouts"]||{}
let e="default"
f&&t["landscape"]&&(e="landscape")
let s=t[e]
let i=s?s.length:0
y["button-layout-name"]=e
m=this.N$H7(k,u,i,$,N)}else if(o==2){let e=r["dashboard-keyboard-range"]
let n=e?new i(t.n,"N$Q",e):null
let l=s.N$x1(n)
m=$?this.N$j7(k,u,h,l):this.N$B7(k,u,l,N)}else o==3?m=this.N$F7(k,$):o==4&&(m=this.N$I7(k,$))
else m=this.N$q7(k,u,o,N)
e.assert(m)
{let t=m.N$vZ
let s=m.w
S=new n(a.x,a.y+(k.height-t),s,t)
let i=k.height-t
i-=h
b=new n(a.x+Math.round((s-A)/2),h,A,i)
y["content-corner-radius"]=Math.round(e.interpolate(k.width,[12,320,16,768]))
m.N$E&&(S=e.edgeInsets.insetRect(S,m.N$E))
if(m.r)for(let[t,e]of Object.entries(m.r))y[t]=e
T=new l(s,I)}if(g)if($){x=f?128:Math.round(e.interpolate(k.width,[16,320,16,414,48,768,128,1024]))
v=x}else{x=22
v=22}else if(d)$||(x=22)
else if(p){if(!$){x=22
v=22}}else if(w){let t=1
if(u==5)if(f){t=3
M=2}else t=2
if($)x=Q?112:64
else{b=b.inset(22,22)
x=80}y["audio-player-plan"]=t}if(N){let t=S.copy()
t.height=55
t.top=k.height
y["bottom-area"]=t}y["output-size"]=T
y["top-bar-has-customize"]=Q
y["content-inset-width"]=x
y["content-helper-width"]=v
S&&(y["dashboard-frame"]=S)
b&&(y["content-frame"]=b)
M&&(y["content-column-count"]=M)
return y}}t.$.N$Vst=$})();(function(){"use strict"
const e=t.$.N$2t
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$0st",["N$N3",this.#ke,"N$z6",this.#Ae,"N$z7",this.#Ie,"N$R7",this.#Ze,"N$X7",this.#De,"N$Y7",this.#Fe,"N$07",this.#Ge,"N$J7",this.#Ce,"N$Q7",this.#Ve,"N$b7",this.#Le])}#Ze=null
#Ie=0
#De=null
#Ce=[]
#Ve=[]
#Fe=[]
#Ge=[]
#Le=null
get N$b7(){return this.#Le}#Ae=null
set N$z6(e){this.#Ae=e
t.gs("N$z6",e)}get N$z6(){return this.#Ae}#ke=-1
get N$N3(){return this.#ke}N$77(t,e){let s=false
let i=0
let n=this.#Ce
let l=this.#Ve
let r=this.#Fe
let $=this.#Ge
this.#ke=-1
while(i++<e&&!s){let s={}
for(let t=0,e=n.length;t<e;t++){let e=n[t]
let i=l[t]
s[e]=Math.floor(Math.random()*i)}for(let t=0,e=r.length;t<e;t++){let e=r[t]
let i=$[t]
let n=Math.floor(Math.random()*i.length)
s[e]=i[n]}let N=i/e
if(this.#Ae?.N$P7(s,t,N)&&this.#Ae?.N$g7(s)){this.#ke=i
return s}}return null}N$K3(t){if(this.#Ze)return true
if(!this.#Le)return false
let e=this.N$77(null,t)
if(!e)return false
let s=this.N$77(e,t)
if(!s)return false
this.#Ze=[e,s]
this.#De=s
return true}N$T3(t,s){let i
if(this.#De){i=this.#De
this.#De=null}i||(i=this.N$77(t,s))
if(!i){i=this.#Ze?this.#Ze[this.#Ie++]:null
e.assert(i)}return i}get N$E3(){return!!this.#Ze}set N$b7(t){if(this.#Le!=t){this.#Le=t
this.#Ie=0
this.#Ze=null
let s=[]
let i=[]
let n=[]
let l=[]
let r=Object.keys(t??{}).sort()
for(let $ of r){let r=t[$]
if(e.isArray(r)){n.push($)
l.push(r)}else if(e.isNumber(r)){s.push($)
i.push(r)}}this.#Ce=s
this.#Ve=i
this.#Fe=n
this.#Ge=l}}}t.$.N$Xst=s})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$gn,t.$.N$vn),i=(t.$.N$Ust,t.$.N$lit),n=(t.$.N$jit,t.$.N$Tit,t.$.N$Lit,t.$.N$Nit,t.$.N$an,t.$.N$Cit),l=(t.$.N$yn,t.$.N$Fit,t.$.N$bn,t.$.N$Ait,t.$.N$on),r=t.$.N$Oit
t.$.N$qit,t.$.N$Dit,t.$.N$Rit
class ${constructor(...e){t.i(this,...e)}static get N$97(){return[4,5,6,14,15,16,24,25,26,34,35,36,44,45,46,54,55,56,64,65,66]}static N$87(t,e){let s
if(t==16){s=[[26,66,null,null,null,null,null],[25,65,36,6,46,16,56],[24,64,35,5,45,15,55],[null,null,34,4,44,14,54]]
e&&(e.includes(26)&&e.includes(66)||s.shift())}else if(t==17){s=[[6,46,16,56,26,66,null],[5,45,15,55,25,65,36],[4,44,14,54,24,64,35],[null,null,null,null,null,null,34]]
e&&(e.includes(34)||s.pop())}else s=t==18?[[36,6,46,16,56,26,66],[35,5,45,15,55,25,65],[34,4,44,14,54,24,64]]:t==11?[[56,66,6,16,26,36,46],[55,65,5,15,25,35,45],[54,64,4,14,24,34,44]]:[[6,16,26,36,46,56,66],[5,15,25,35,45,55,65],[4,14,24,34,44,54,64]]
return s}static N$47(t,e,s){for(let i of t){let t=i.N$6G(e)
if(t==-100)continue
t==0&&(t=1)
if(Math.abs(t)>s)return false}return true}static N$e2(t,e,s){if(!s)return false
for(let i of t){let t=i.quality
if(t>2||t<-2)return false
let n=i.N$1G(e)
if(!s.includes(n))return false}return true}static N$t2(e,s,l,r){let $=new n(t.n,"N$ZG",e)
let N=new i(t.n,"N$AQ",s)
let a=$.N$9G(N.N$OQ,true,l)
let h=0
{let t=r.maximum
let e=r.minimum
let s=0
let i=128
for(let t of a){let e=t.N$0
e>s&&(s=e)
e<i&&(i=e)}while(s+h>t)h-=12
while(i+h<e)h+=12}return a.map(t=>t?.N$0+h)}static N$n2(e,i){let n=new s(t.n,"N$Ct",e)
let r=n.N$Bt
let $=n.N$Pt
let N=i.minimum
let a=i.maximum
$.includes(N)||(N=r.minimum)
$.includes(a)||(a=r.maximum)
return new l(t.n,"N$J",N,a)}static N$r2(t){t=Math.floor(t)
let e=Math.floor(t/3600)
let s=Math.floor(t/60)%60
let i=t%60
let n=""
e>0&&(n+=e+":")
e>0&&s<10&&(n+="0")
n+=s+":"
i<10&&(n+="0")
n+=i
return n}static N$i2(t){if(t==6)return"Up C"
if(t==16)return"Up D"
if(t==26)return"Up E"
if(t==36)return"Up F"
if(t==46)return"Up G"
if(t==56)return"Up A"
if(t==66)return"Up B"
if(t==5)return"C"
if(t==15)return"D"
if(t==25)return"E"
if(t==35)return"F"
if(t==45)return"G"
if(t==55)return"A"
if(t==65)return"B"
if(t==4)return"Down C"
if(t==14)return"Down D"
if(t==24)return"Down E"
if(t==34)return"Down F"
if(t==44)return"Down G"
if(t==54)return"Down A"
if(t==64)return"Down B"
return null}static N$s2(t){if(t==26)return"Up 2"
if(t==36)return"Up 3"
if(t==46)return"Up 4"
if(t==56)return"Up 5"
if(t==66)return"Up 6"
if(t==76)return"Up 7"
if(t==86)return"Up 8"
if(t==25)return"2"
if(t==35)return"3"
if(t==45)return"4"
if(t==55)return"5"
if(t==65)return"6"
if(t==75)return"7"
if(t==85)return"8"
if(t==24)return"Down 2"
if(t==34)return"Down 3"
if(t==64)return"Down 6"
if(t==74)return"Down 7"
if(t==23)return"Left 2"
if(t==33)return"Left 3"
if(t==44)return"Left 4"
if(t==54)return"Left 5"
if(t==63)return"Left 6"
if(t==73)return"Left 7"
if(t==84)return"Left 8"
return null}static N$o2(t){return["1","Down 2","2","Down 3","3","4","Down 5","5","Down 6","6","Down 7","7","8"][t]||null}static N$u2(t,e,s){if(s==0)return false
let i=n.N$XG(t,e)
let l=i%7
return s==1&&(l==2||l==6)||s==-1&&(l==0||l==3)}static N$a2(e,s,i){let n=e.minimum
let r=e.maximum
if(r-n<7){r%2==0&&r++
n%2==0&&n--
return new l(t.n,"N$J",n,r)}r%2==0&&r==s&&(r+=2)
n%2==0&&n==s&&(n-=2)
let $=[]
let N
if(s%2==0){s--
N=s-4}else N=s-6
while(N<=s){let e=N+6
N>=n&&N<=r&&e>=n&&e<=r&&$.push(new l(t.n,"N$J",N,e))
N+=2}return $.length>0?$[i%$.length]:null}static N$f2(e){let s=e.minimum
let i=e.maximum
function n(t,e,s){while(1){let i=t%12
if(i===0||s&&i==5)break
t+=e}return t}let r=i-s>36
s=n(s,-1,r)
i=n(i,1,r)
s>60&&(s=60)
i<60&&(i=60)
while(i-s<24)Math.abs(i-60)>Math.abs(s-60)?s=n(s-1,-1,r):i=n(i+1,1,r)
return new l(t.n,"N$J",s,i)}static N$l2(t,s,i){let l=[]
let r=!s||s==1
let $=!s||s==2
let N=null
if(i){N=[false,false,false,false,false,false,false]
for(let t of i){let e=n.N$VG(t)
N[e]=true}}for(let s of t.N$c2){let i=t.N$h2(s)
i||(i=t.N$h2(0))
e.assert(i)
for(let t=i.minimum;t<=i.maximum;t++){let e=(t<0?-t:t)%2===0
let i=r&&e||$&&!e
if(!i)continue
let a=n.N$XG(s,t)
let h=a%7
let u=!N||N[h]
if(!u)continue
l.push({N$gZ:s,position:t})}}return l}static N$p2(t,s,i,n){let l=[]
if(s==0)e.each(t,t=>{e.each(i,e=>{let s=r.N$rY(t,e)
l.push({scale:t,N$27:s})})})
else if(s==1){let s=new Set(n)
for(let i=-7;i<=7;i++)e.each(t,t=>{let e=r.N$rY(t,i)
s.has(e)&&l.push({scale:t,N$27:e})})}return l}static N$d2(e,s,i,l,r){let $=e.N$mY
let N=s.N$mY
let a=e.position
let h=s.position
let u=false
r==2?u=true:r==1&&(u=$==0)
if(u){let e=new n(t.n,"N$0G",i,l,$,a)
let s=new n(t.n,"N$0G",i,l,N,h)
return e.N$e(s)}return $==N&&a==h}static N$v2(t,e,s,i,n){let l=t.length
let r=e.length
if(l!=r)return false
for(let r=0;r<l;r++)if(!this.N$d2(t[r],e[r],s,i,n))return false
return true}}t.$.N$5st=$})();(function(){"use strict"
const e=t.$.N$2t
t.$.N$zst
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$6st",["N$83",this.#Ye,"N$g2",this.#Re,"N$t3",this.#Pe,"N$A6",this.#he,"N$46",this.#Oe,"N$b2",this.#ze,"N$S2",this.#qe,"name",this.#Ue,"N$f3",this.#je,"N$T6",this.#Se,"N$P6",this.#be,"N$M6",this.#Qe])}#Oe
#Re
#ze
get N$b2(){return this.#ze}#Se
get N$T6(){return this.#Se}#Ue
get name(){return this.#Ue}#he
get N$A6(){return this.#he}#Qe
get N$M6(){return this.#Qe}#be
get N$P6(){return this.#be}#qe
get N$S2(){return this.#qe}#je
get N$f3(){return this.#je}#Pe
get N$t3(){return this.#Pe}#Ye
get N$83(){return this.#Ye}static N$k2(e){if(!e)return null
let i=e["b"]
let n=e["c"]
let l=e["e"]
let r=e["h"]
let $=e["n"]
let N=e["o"]
let a=e["p"]
let h=e["q"]
let u=e["s"]
let o=e["t"]
let c=e["u"]
let f=t.$.N$3st.N$L2([c,i,N||"",$||"",a||"",l,u,n,o,h])
if(f.join(",")!=r.join(","))return null
let g=t.$.N$Gst.N$A2(a)
let d=g.N$U6
if(!d)return null
let p=new d
if(!p)return null
if(!p.N$G6(a,N))return null
return new s(t.n,"N$O2",p,$,n,o,u,l,h,i,c)}N$O2(s,i,n,l,r,$,N,a,h){this.#ze=s?t.$.N$Gst.N$M2(s.prefix):0
this.#Ue=i
this.#Se=s
this.#he=n
this.#Qe=l
this.#be=r
this.#je=N||0
this.#Oe=$
this.#Pe=a||Date.now()
this.#Ye=h||e.uuid()
this.#Re=0
this.#qe=0}N$D2(t,e,s,i,n,l){this.N$O2(t,e,s,i,n,l,0,0,null)}N$P2(t,e){this.N$O2(t,e,0,0,0,0,0,0,null)}N$L3(t,s){let i=this.#Se
e.assert(i)
let n=i.N$l3
let l=i.N$c3
n>0&&!i.N$m3()&&(this.#Qe=n)
if(s){this.#Oe=l*60
this.#Re=this.#qe=0}else this.N$r3(t)}N$C3(){this.#je++}N$d3(t){this.#he++
this.#Qe++
this.N$r3(t)}N$v3(t){this.#Qe++
this.N$r3(t)}N$P3(t){this.#be++
this.N$r3(t)}N$43(t){this.#Ue||(this.#Ue=t)}N$86(t){this.#Oe+=this.#qe-this.#Re
this.#qe=this.#Re=t}N$r3(t){isNaN(t)||(this.#qe=t)}N$H2(t){this.#Oe=t
this.#Re=this.#qe=0}get N$56(){e.assert(this.#Se)
let s=this.#Se.prefix
let i=this.#Se.N$l7
let n=this.elapsedTime
let l=t.$.N$3st.N$L2([this.#Ye,this.#Pe,i||"",this.#Ue||"",s||"",n,this.#be,this.#he,this.#Qe,this.#je])
return{b:this.#Pe,c:this.#he,e:n,h:l,n:this.#Ue,o:i,p:s,q:this.#je,s:this.#be,t:this.#Qe,u:this.#Ye}}get elapsedTime(){return this.#Oe+(this.#qe-this.#Re)}}t.$.N$1st=s})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Hit,t.$.N$Tit,t.$.N$an,t.$.N$on),i=t.$.N$zit
t.$.N$1st
class n{constructor(...e){t.i(this,...e)}static#Ke=null
static get N$Wt(){this.#Ke||(this.#Ke=new this)
return this.#Ke}N$B2(t){let e=t.elapsedTime
let s=Math.floor(e/3600)
let i=Math.floor(e/60)%60
let n=e%60
let l=""
s>0&&(l+=s+":")
s>0&&i<10&&(l+="0")
l+=i+":"
n<10&&(l+="0")
l+=n
return l}N$j2(t){let e=t.N$M6
let s=t.N$A6
return(e>0?Math.round(s/e*100):0)+"%"}N$F2(t){let e=t.N$M6
let s=t.N$A6
let i=t.N$P6
let n=""
n+=s+"/"+e+", "
n+=this.N$j2(t)
i>0&&(n+=", "+i+" skipped")
return n}N$I2(t){const e=t=>{let e=""
for(let[s,i]of Object.entries(t))e+=s+": "+i+";"
return e}
let s={}
s["title-td"]=e({"text-align":"center","font-weight":"bold",color:"#202020","padding-top":"1em","padding-bottom":"1em","font-size":"1.25em"})
s["code-td"]=e({"padding-top":"0.5em","text-align":"center",color:"#202020"})
s["verify-td"]=e({"padding-top":"0.5em","padding-bottom":"0.5em","text-align":"center"})
s["td-left"]=s["td-range-left"]=e({"font-weight":"bold","padding-right":"8px","white-space":"nowrap"})
s["td-right"]=e({"padding-left":"8px"})
s["header-td"]=e({"text-align":"center","font-weight":"bold",color:"#606060","padding-top":"1em","border-bottom":"1px solid #404040"})
s["vline-td"]=e({"border-left":"1px dashed #404040"})
if(!t){s["body"]=e({"font-family":"Helvetica",margin:"0.5in 0.5in 0 0.5in"})
s["verify-a"]=e({"text-decoration":"none"})}return s}N$q2(t,n){let l=[]
let r=t.N$T6
e.assert(r)
const $=(t,e,s)=>{let i=["C","D","E","F","G","A","B"]
let n=""
let l=""
if(e==34){l="B4"
n="(Treble)"}else if(e==22){l="D3"
n="(Bass)"}else if(e==28){l="C4"
n="(Alto)"}else if(e==26){l="A3"
n="(Tenor)"}else if(e==32){l="G4"
n="(Soprano)"}else if(e==30){l="E4"
n="(Mezzo-soprano)"}else if(e==24){l="F3"
n="(Baritone Range"}else if(e==-2){l="C4"
n="(Grand Staff)"}let r=parseInt(l.slice(1),10)*7+i.indexOf(l.slice(0,1))
let $=r+t.minimum
let N=r+t.maximum
let a=i[$%7]+""+Math.floor($/7)
let h=i[N%7]+""+Math.floor(N/7)
let u=a+" - "+h
s&&(u+=" "+n)
return u}
const N=(t,e)=>{let s=r.N$E5
return i.N$qY(t,s,1,e)}
const a=t=>{let e=t.N$R2
e||(e=t.text)
e||(e=t.N$U2)
e||(e="")
return e}
const h=(t,e)=>{let s={}
s["name"]=t
s["value"]=e
s["string"]=e
l.push(s)}
const u=t=>{let e=t.title
let s=t.value
let i=t.tag
let n=false
if(i==0){i=r.N$c2[0]
n=true}let N={}
N["name"]=e
N["value"]=s.N$G
N["string"]=$(s,i,n)
N["clef"]=i
l.push(N)}
const o=t=>{let i=t.title
let n=t.type
let l=t.value
let $=t.N$z2
let u=null
if($==5){let e=t.N$W2
e&&(u=e(false))}else $==3?u=l?"On":"Off":$==4&&(u=l?"Off":"On")
if(!u)if(n==0)u=a(t.N$X2(l))
else if(n==1){let s=[]
for(let i of t.N$V2)e.includes(l,i.tag)&&s.push(a(i))
u=s.join(", ")}else if(n==3)l instanceof s&&(u=N(l.minimum,true)+" - "+N(l.maximum,true))
else if(n==4)u=N(l,true)
else if(n==5){let t=r.N$K1.N$FQ
let e=[]
for(let s=t.length-1;s>=0;s--){let i=t[s]
e.push(N(i.N$pG(),false))}u=e.join(" ")}h(i,u)}
let c=[]
if(n){h("Score",this.N$F2(t))
h("Time",this.N$B2(t))}e.each(r.N$J2,t=>{e.each(t.N$K2,t=>{t.N$Q2||(t.type==2?c.push(t):o(t))})})
e.each(c,t=>{u(t)})
if(r.N$i3){h("Challenge Mode","On")
o(r.N$G2("ChallengeTimeLimit"))
o(r.N$G2("ChallengeQuestionLimit"))
o(r.N$G2("ChallengeMultipleAttempts"))}else h("Challenge Mode","Off")
return l}N$Y2(t,e){let s={}
let i=[]
let n
let l
let r
const $=()=>{let e=t.name
if(e){s["name"]=e
s["code"]=t.N$Z2
s["url"]=t.N$02}let i=t.N$52
let $=t.N$36
if(i.length>0){let t=i[i.length-1]
s["uuid"]=t.N$83}l=this.N$j2($)
n=this.N$F2($)
r=this.N$B2($)
s["correct"]=$.N$A6
s["total"]=$.N$M6
s["elapsed"]=$.elapsedTime
s["percent"]=l
s["score"]=n
s["time"]=r}
const N=(t,e)=>{let s={}
s["name"]=t
s["value"]=e
s["string"]=e
return s}
const a=(t,e)=>{let s={}
s["title"]=t
s["rows"]=e
i.push(s)}
const h=()=>{let e=t.N$52
let s=e.length>1
t.N$36
a("Exercise Information",[N("Name",t.N$a7??""),N(s?"Total Score":"Score",n),N(s?"Total Time":"Time",r)])
for(let t=0,i=e.length;t<i;t++){let i="Customized Settings"
s&&(i+=" ("+(t+1)+" of "+e.length+")")
a(i,this.N$q2(e[t],s))}}
$()
e||h()
i.length&&(s["sections"]=i)
return s}N$12(s,i){let n=this.N$I2(i)
let l=s.N$52
if(!l||!l.length)return null
s.N$36
let r=this.N$Y2(s,false)
let $=new t.$.N$7st
$.N$62(s.name,s.N$Z2,s.N$02,i?"musictheory.net":"www.musictheory.net/verify")
e.each(r["sections"],t=>{let s=t["title"]
let i=t["rows"]
$.N$32(s)
e.each(i,t=>{let e=t["name"]
let s=t["string"]
$.N$72(e,s)})
$.N$22()})
return $.N$92(n)}N$o3(t,s){if(s==0)return this.N$Y2(t,false)
if(s==9)return this.N$Y2(t,true)
if(s==1)return e.format("%1 Progress Report",t.N$a7)
if(s==2)return this.N$12(t,true)
if(s==3)return this.N$12(t,false)
if(s==4)return t.N$82
return null}}t.$.N$Yst=n})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$zst,t.$.N$1st)
t.$.N$2st
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$9st",["N$42",this.#Ee,"N$96",this.#He,"N$a7",this.#Be,"name",this.#Ue,"N$16",this.#Je])}#Ee=0
#Ue=null
get name(){return this.#Ue}#Be=null
#Je=[]
get N$16(){return this.#Je}#He=null
get N$96(){return this.#He}N$A3(t){let e=t.N$96?.N$56
if(!e)return
let i=s.N$k2(e)
if(i){this.#Ue=t?.name
this.#He=i
this.#Je=[this.#He]}}N$i9(i){let n=0
let l=true
let r
this.#Je=[]
t.$.N$3st.N$s9(l=>{if(r){r.push(l)
if(r.length==7){let i=r[0]
let n=r[1]
let l=r[2]
let $=r[3]
let N=r[4]
let a=r[6]
let h=t.$.N$Gst.N$o9(n)
e.assert(h)
let u=t.$.N$Gst.N$A2(h)
let o=u.N$U6
let c=new o
c.N$G6(h,i)
let f=new s(t.n,"N$D2",c,this.#Ue,l,$,N,a)
this.#Je.push(f)
this.N$26(c)
r=[]}}else if(n==2){r=[]
this.#Ee=l}else n==1&&this.N$43(l)
n++
return i})||(l=false)
return l}N$O3(t){this.#Ue=null
this.#Je=[]
this.#He=null
this.N$26(t)}N$26(e){let i=e.prefix
let n=e.N$l7
let l=null
for(let t of this.#Je){let e=t.N$T6
if(!e)continue
let s=e.prefix
let r=e.N$l7
if(s==i&&r==n){l=t
break}}if(l){let t=this.#Je.indexOf(l)
t>=0&&this.#Je.splice(t,1)}else{let i={}
e.N$u9(i)
let n=e.constructor
let r=new n
r.N$06(i)
l=new s(t.n,"N$P2",r,this.#Ue)}this.#Je.unshift(l)
this.#He=l}N$43(t){if(!this.#Ue){this.#Ue=t
e.each(this.#Je,e=>{e?.N$43(t)})}}get N$02(){let t=this.N$Z2
let e=t?t.replace(/\-/g,""):""
return"https://www.musictheory.net/verify/#"+e}get N$82(){let t=this.N$Z2
let e=t?t.replace(/\-/g,""):""
return"https://www.musictheory.net/report/#"+e}get N$Z2(){if(!this.#Ue)return null
let e=[this.#Ue,this.#Ee]
let s=this.N$52
for(let t=s.length-1;t>=0;t--){let i=s[t]
let n=i.N$T6?.N$l7
if(!n)continue
e.push(n,i.N$b2,i.N$A6,i.N$M6,i.N$P6,0,i.elapsedTime)}let i
let n=0
t.$.N$3st.N$a9(function(t){if(n<e.length)return e[n++]
i=t})
return i}get N$36(){let e=0
let i=0
let n=0
let l=0
for(let t of this.N$52){e+=t.N$A6
i+=t.N$M6
n+=t.N$P6
l+=t.elapsedTime}return new s(t.n,"N$D2",null,null,e,i,n,l)}get N$52(){if(this.#Je.length==1)return this.#Je
let t=[]
for(let e of this.#Je)(e.N$A6||e.N$M6||e.N$P6||e==this.#He)&&t.push(e)
return t}set N$16(t){this.#Je=t
this.#He=t.length>0?t[0]:null}get N$56(){return{r:this.#Je.map(t=>t.N$56),n:this.#Ue}}set N$56(t){let e=t["n"]
let i=t["r"]
let n=[]
for(let t=0,l=i.length;t<l;t++){let l=s.N$k2(i[t])
l&&l.name==e&&n.push(l)}this.N$16=n
this.#Ue=e}get N$a7(){if(!this.#Be){let t=this.#Je.length>0?this.#Je[0]:null
let e=t?.N$T6?.constructor
this.#Be=e?.N$a7??null}return this.#Be}}t.$.N$Jst=i})();(function(){"use strict"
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
return i}}t.$.N$3st=G})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$vn,i=(t.$.N$Ust,t.$.N$Tit,t.$.N$hit),n=(t.$.N$8st,t.$.N$Nit,t.$.N$Cit),l=(t.$.N$Fit,t.$.N$Ait,t.$.N$nst,t.$.N$on),r=t.$.N$zit
class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$eot",["N$R9",this.#Xe,"N$C9",this.#We,"N$L9",this.#_e,"N$z9",this.#ts,"N$Y9",this.#es,"N$Q9",this.#ss,"N$J9",this.#is,"N$y9",this.#ns,"N$m9",this.#ls,"N$j9",this.#rs,"N$59",this.#$s,"N$l9",this.#Ns,"N$O9",this.#as,"N$D9",this.#hs,"N$H9",this.#us,"N$z3",this.#os,"N$d9",this.#cs,"N$X3",this.#fs,"N$I9",this.#gs,"N$h9",this.#ds,"N$T9",this.#ps,"N$X9",this.#ws,"N$S9",this.#ys,"N$K2",this.#ms,"N$J2",this.#Ts,"N$w9",this.#Ss,"N$13",this.#bs])}#Ns
#ds=null
#cs=null
#ls=false
#ns=null
#Ss=[]
#ys=null
#ps=null
#We=null
#_e=[]
#as=null
#hs=[]
#us=[]
#rs=null
#gs=null
#Xe=null
#ts=null
#ws=null
#is=null
#ss=null
#es=null
#Ts=[]
get N$J2(){return this.#Ts}#$s
get N$59(){return this.#$s}#ms=[]
get N$K2(){return this.#ms}#os=false
set N$z3(e){this.#os=e
t.gs("N$z3",e)}get N$z3(){return this.#os}#bs=false
set N$13(e){this.#bs=e
t.gs("N$13",e)}get N$13(){return this.#bs}#fs=[]
set N$X3(e){this.#fs=e
t.gs("N$X3",e)}get N$X3(){return this.#fs}static get N$a7(){return""}static N$99(t){return"AudioRange-"+t}init(){this.N$89()
this.N$49()
this.N$89()
this.N$e8()
this.#Ns=this.constructor.N$t8}N$n8(t){let e=this.N$r8()
let s=e.get(t)
return s?.value}N$e(t){let e=this.prefix
let s=t.prefix
if(e!=s)return false
let i=this.N$l7
let n=t.N$l7
return i==n}static get N$t8(){throw new Error("$D$98$")}N$G6(t,e){let s=this.#Ns.N$i8(t,e)
let i=this.#Ns.N$s8
if(i!=0)return false
this.#Ns.N$K1
s&&this.N$06(s)
return true}get N$l7(){return this.#Ns.N$o8(this.prefix,this)}get N$u8(){return"https://www.musictheory.net/exercises/"+this.prefix+"/"+this.N$l7}get N$a8(){return"/exercises/"+this.prefix+"/"+this.N$l7}get N$f8(){return"x-tenuto:/"+this.N$a8}get prefix(){throw new Error("$D$98$")}N$49(){}N$l8(t){}N$c8(s){if(!this.#cs){this.#cs=new Map
for(let e of i.N$KQ){let s=new i(t.n,"N$QQ",e)
this.#cs.set(e,s)}}let n=this.#cs.get(s)
e.assert(n)
return n}N$r8(){if(!this.#ds){this.#ds=new Map
for(let t of this.#ms)this.#ds.set(t.key,t)}return this.#ds}N$h8(){if(!this.#ns)return
let t=null
let e=this.#ns.type
e==1?t=this.#ns.value:e==0&&(t=[this.#ns.value])
if(t)for(let e of this.#Ss){let s=e.tag
if(s==0){let t=this.N$c2.includes(-2)
e.N$Q2=t}else{let i=!t.includes(s)
e.N$Q2=i}}}N$p8(){if(!this.#We)return
if(!this.#_e)return
let t=this.N$d8
for(let e of this.#_e)e.N$Q2=t!=e.tag}N$v8(){if(!this.#ws)return
let t=this.#ps?this.N$E5:0
for(let e of this.#ws.N$V2){let s=e.tag
let i=r.N$TY(s,t)
let n=r.N$kY(s,t)
e.N$m8="musictype:"+i
e.N$R2=n}}N$g8(){if(!this.#as)return
let t=this.N$K1.N$BQ
for(let e of this.#hs){for(let t of e.N$V2)t.N$m8=null
e.N$Q2=t!=e.tag
this.N$y8(e)}for(let e of this.#us)e.N$Q2=t!=e.tag}N$y8(t){let s=this.N$c8(t.tag)
let i=t.value
let n=0
for(let t of s.N$FQ){let s=e.includes(i,n)
t.N$9Q=s
n++}}N$b8(t,s,i){if(t==this.#ns){let t=e.includes(i,-2)
let n=e.includes(s,-2)
if(n&&!t)return[-2]
if(t&&s.length>1)return e.without(s,-2)}return s}N$w8(t){if(t==this.#ns)this.N$h8()
else if(t==this.#ps){this.N$v8()
this.N$g8()
this.N$p8()}else t==this.#We?this.N$p8():t==this.#as?this.N$g8():this.#hs.includes(t)&&this.N$y8(t)
this.N$l8(t)
this.#os=true}N$E8(e){let s=new t.$.N$tot(t.n,"N$S8","NoteValue")
s.title="Note Values"
s.N$z2=2
s.type=1
s.defaultValue=[0]
function i(e,i){let n="notevalue:"+i
let l=new t.$.N$not(t.n,"N$x8",e,n,i)
l.height=48
s.N$T8(l)}i("Whole",0)
i("Half",1)
i("Quarter",2)
this.N$N8(s)
return s}N$C8(e){let s=new Set(e)
let i=new t.$.N$tot(t.n,"N$S8","NoteNameStyle")
i.title="Note Names"
i.N$z2=0
i.type=0
i.defaultValue=0
function n(e,n,l){if(!s.has(l))return null
let r=new t.$.N$not(t.n,"N$k8",e,l)
r.N$U2=n
i.N$T8(r)
return r}function l(t,e,s){if(!t)return
t.N$e1=e
t.N$L8=s}n("Letters","Letters",0)
n("Letters (Alphabetical)","Alphabetical",11)
n("Letters (Accidental Words)","Letters (Words)",15)
if(s.has(9)||s.has(10)){i.N$89()
n("Scale Degrees","Degrees",9)
n("Scale Degrees (Minor)","Degrees (Minor)",10)}if(s.has(5)||s.has(6)||s.has(12)){i.N$89()
let t=n("Solf&egrave;ge (Movable Do)","Movable Do",5)
l(t,"Soulfedge, Movable Doe","Movable Doe")
let e=n("Solf&egrave;ge (Movable Minor-Do)","Minor-Do",6)
l(e,"Soulfedge, Movable Minor Doe","Minor Doe")
let s=n("Solf&egrave;ge (Movable Minor-La)","Minor-La",12)
l(s,"Soulfedge, Movable Minor La","Minor La")}if(s.has(16)||s.has(17)||s.has(18)){i.N$89()
n("Letters (Fifths, C in Center)","Fifths (C)",16)
n("Letters (Fifths, A in Center)","Fifths (A)",17)
n("Letters (Fifths, Symmetric)","Fifths (Sym.)",18)}{i.N$89()
let t=n("Solf&egrave;ge (Fixed, Do-Si)","Fixed Do-Si",1)
l(t,"Soulfedge Fixed Doe See","Fixed Doe See")
let e=n("Solf&egrave;ge (Fixed, Do-Ti)","Fixed Do-Ti",2)
l(e,"Soulfedge Fixed Doe Tea","Fixed Doe Tea")
let s=n("Solf&egrave;ge (Fixed, Ut-Si)","Fixed Ut-Si",3)
l(s,"Soulfedge Fixed Oot See","Fixed Oot See")
let r=n("Solf&egrave;ge (Fixed, Ut-Ti)","Fixed Ut-Ti",4)
l(r,"Soulfedge Fixed Oot Tea","Fixed Oot Tea")
let $=n("Solf&egrave;ge (Fixed, Chromatic)","Fixed Chromatic",13)
l($,"Soulfedge Fixed Chromatic",null)
i.N$89()
n("German","German",14)}if(s.has(7)||s.has(8)){i.N$89()
n("Pitch-class Integer","Integer",7)
n("Pitch-class Integer (t, e)","Integer (t, e)",8)}this.N$N8(i)
return i}N$A8(e,s){let i=new t.$.N$tot(t.n,"N$S8",e)
i.title="Clefs"
i.type=1
i.defaultValue=[34]
i.N$z2=2
i.N$O8=4
function n(e){let s=r.N$EY(e,true)
let n=r.N$EY(e,false)
let l="clef:"+e
let $=0
$=e==-2?99:61
let N=new t.$.N$not(t.n,"N$x8",s,l,e)
N.height=$
N.N$L8=n
i.N$T8(N)}if(s){n(-2)
i.N$89()}n(34)
n(22)
n(28)
n(26)
i.N$89()
n(32)
n(30)
n(24)
this.N$N8(i)
return i}N$M8(e,s){let i=new t.$.N$tot(t.n,"N$S8",e)
i.type=2
i.tag=s
i.N$z2=2
let n=-8
let r=8
if(s==34)i.title="Treble Range"
else if(s==22)i.title="Bass Range"
else if(s==28)i.title="Alto Range"
else if(s==26)i.title="Tenor Range"
else if(s==32)i.title="Soprano Range"
else if(s==30)i.title="Mezzo-sop. Range"
else if(s==24)i.title="Baritone Range"
else{i.title="Range"
if(s==-2){n=-12
r=12}}i.defaultValue=new l(t.n,"N$J",n,r)
this.N$N8(i)
return i}N$D8(){let e=new t.$.N$tot(t.n,"N$S8","Instrument")
e.title="Instrument"
e.N$z2=0
e.type=0
e.defaultValue=2
e.N$T8(new t.$.N$not(t.n,"N$k8","Modern Piano",2))
e.N$T8(new t.$.N$not(t.n,"N$k8","Grand Piano",1))
e.N$T8(new t.$.N$not(t.n,"N$k8","Classic Piano",0))
e.N$89()
e.N$T8(new t.$.N$not(t.n,"N$k8","Acoustic Guitar",5))
e.N$T8(new t.$.N$not(t.n,"N$k8","Synth Guitar",6))
e.N$89()
e.N$T8(new t.$.N$not(t.n,"N$k8","Piccolo",15))
e.N$T8(new t.$.N$not(t.n,"N$k8","Flute",10))
e.N$T8(new t.$.N$not(t.n,"N$k8","Oboe",11))
e.N$T8(new t.$.N$not(t.n,"N$k8","Clarinet",12))
e.N$T8(new t.$.N$not(t.n,"N$k8","Bass Clarinet",14))
e.N$T8(new t.$.N$not(t.n,"N$k8","Bassoon",13))
e.N$89()
e.N$T8(new t.$.N$not(t.n,"N$k8","Soprano Sax",16))
e.N$T8(new t.$.N$not(t.n,"N$k8","Alto Sax",17))
e.N$T8(new t.$.N$not(t.n,"N$k8","Tenor Sax",18))
e.N$T8(new t.$.N$not(t.n,"N$k8","Bari. Sax",19))
e.N$89()
e.N$T8(new t.$.N$not(t.n,"N$k8","Trumpet",20))
e.N$T8(new t.$.N$not(t.n,"N$k8","Trombone",21))
e.N$T8(new t.$.N$not(t.n,"N$k8","French Horn",22))
e.N$T8(new t.$.N$not(t.n,"N$k8","Tuba",23))
e.N$89()
e.N$T8(new t.$.N$not(t.n,"N$k8","Violin",24))
e.N$T8(new t.$.N$not(t.n,"N$k8","Viola",25))
e.N$T8(new t.$.N$not(t.n,"N$k8","Cello",26))
e.N$T8(new t.$.N$not(t.n,"N$k8","Double Bass",27))
e.N$89()
e.N$T8(new t.$.N$not(t.n,"N$k8","Marimba",28))
e.N$T8(new t.$.N$not(t.n,"N$k8","Vibraphone",29))
this.N$N8(e)
return e}N$P8(e){let i=$.N$99(e)
let n=new s(t.n,"N$Ct",e)
let l=new t.$.N$tot(t.n,"N$S8",i)
l.type=3
l.tag=e
l.N$z2=2
l.title="Range"
l.defaultValue=n.N$Bt
l.N$Pt=n.N$Pt
this.N$N8(l)
return l}N$H8(){let e=new t.$.N$tot(t.n,"N$S8","FretboardInstrument")
function s(s,i){let n=new t.$.N$not(t.n,"N$k8",i,s)
e.N$T8(n)}e.title="Instrument"
e.type=0
e.N$z2=0
e.defaultValue=0
s(0,"Guitar")
s(3,"Guitar (7-string)")
e.N$89()
s(1,"Bass Guitar")
s(4,"Bass Guitar (5-string)")
s(7,"Bass Guitar (6-string)")
e.N$89()
s(2,"Mandolin")
s(9,"Banjo")
s(8,"Ukulele")
this.N$N8(e)
return e}N$B8(e){let s="FretboardTuning-"+e
let i=this.N$c8(e)
let n=new t.$.N$tot(t.n,"N$S8",s)
n.title="Tuning"
n.type=5
n.N$z2=2
n.N$j8=i
n.tag=i.N$BQ
this.N$N8(n)
return n}N$F8(e){let s="FretboardString-"+e
let i=this.N$c8(e)
let l=new t.$.N$tot(t.n,"N$S8",s)
l.title="Strings"
l.type=1
l.N$z2=1
l.tag=i.N$BQ
let $=[]
let N=0
for(let e of i.N$FQ){let s=new t.$.N$not(t.n,"N$k8","",N)
let i=N+1
s.N$I8=()=>{let s=new n(t.n,"N$ZG",e.N$pG())
let l=r.N$TY(s.tag,this.N$E5)
return"musictype:"+i+" -- "+l}
s.N$q8=()=>{let s=new n(t.n,"N$ZG",e.N$pG())
let l=r.N$NY(s.tag,this.N$E5)
return i+" - "+l}
s.N$R2=""+i
$.push(N)
l.N$T8(s)
N++}l.defaultValue=$
this.N$N8(l)
return l}N$R8(e){let s=new t.$.N$tot(t.n,"N$S8","CorrectAnswerStyle")
let i=e==14?3:2
s.title="Next Question"
s.N$z2=0
s.type=0
s.defaultValue=i
let n=[]
let l=new t.$.N$not(t.n,"N$k8","Immediately",0)
n.push("proceed to the next question immediately")
s.N$T8(l)
let r=new t.$.N$not(t.n,"N$k8","Wait",1)
n.push("wait for a tap or click")
s.N$T8(r)
if(e==13){let e=new t.$.N$not(t.n,"N$k8","After Replay",2)
n.push("or replay the question")
s.N$T8(e)}else if(e==14){let e=new t.$.N$not(t.n,"N$k8","After Animation",3)
n.push("or show a brief animation")
s.N$T8(e)}else{let e=new t.$.N$not(t.n,"N$k8","After Audio",2)
n.push("play an audio example")
s.N$T8(e)
let i=new t.$.N$not(t.n,"N$k8","After Animation",3)
n.push("or show a brief animation")
s.N$T8(i)}s.N$59.N$U8="Upon a correct answer: "+n.join(", ")+"."
this.N$N8(s)
return s}N$z8(){let e=new t.$.N$tot(t.n,"N$S8","KeySignature")
e.title="Key Signatures"
e.N$z2=2
e.type=1
function s(s){let i="keysig:"+s
let n
n=s>0?s+"#":s<0?-s+"b":"None"
let l=new t.$.N$not(t.n,"N$AQ",s)
l.N$m8=i
l.N$R2=n
l.N$e1=r.N$SY(s)
l.height=48
e.N$T8(l)
return s}e.N$89()
s(0)
e.N$89()
e.N$59.N$W8=[[s(-1),s(1)],[s(-2),s(2)],[s(-3),s(3)],[s(-4),s(4)],[s(-5),s(5)],[s(-6),s(6)],[s(-7),s(7)]]
e.defaultValue=[-2,-1,0,1,2]
this.N$N8(e)
return e}N$X8(){let e=new t.$.N$tot(t.n,"N$S8","Difficulty")
function s(e,s,i){let n=new t.$.N$not(t.n,"N$k8",s,e)
i&&(n.N$V8=i)
n.height=i?55:49
return n}e.title="Difficulty"
e.N$z2=0
e.type=0
e.defaultValue=2
e.N$T8(s(1,"Level 1","No accidentals"))
e.N$T8(s(2,"Level 2",null))
e.N$T8(s(3,"Level 3",null))
e.N$T8(s(4,"Level 4",null))
e.N$T8(s(5,"Level 5","Accidentals of doom"))
this.N$N8(e)
return e}N$J8(){let e=new t.$.N$tot(t.n,"N$S8","Speed")
e.title="Speed"
e.N$z2=0
e.type=0
e.defaultValue=1e3
e.N$T8(new t.$.N$not(t.n,"N$k8","Slower",1e3))
e.N$T8(new t.$.N$not(t.n,"N$k8","Slow",750))
e.N$T8(new t.$.N$not(t.n,"N$k8","Normal",500))
e.N$T8(new t.$.N$not(t.n,"N$k8","Fast",333))
e.N$T8(new t.$.N$not(t.n,"N$k8","Faster",250))
e.N$T8(new t.$.N$not(t.n,"N$k8","Fastest",125))
this.N$N8(e)
return e}N$K8(){let e=new t.$.N$tot(t.n,"N$S8","Note")
function s(s){let i=r.N$NY(s,0)
let n=new t.$.N$not(t.n,"N$x8","","",s)
n.N$e1=i
n.height=60
e.N$T8(n)
return s}e.title="Notes"
e.type=1
e.N$z2=1
e.defaultValue=[5,15,25,35,45,55,65]
e.N$z2=7
e.N$W2=t=>"notegrid:"+e.value.join(",")
e.N$89()
e.N$59.N$W8=[[s(4),s(5),s(6)],[s(14),s(15),s(16)],[s(24),s(25),s(26)],[s(34),s(35),s(36)],[s(44),s(45),s(46)],[s(54),s(55),s(56)],[s(64),s(65),s(66)]]
this.N$N8(e)
return e}N$Q8(){let s=new t.$.N$tot(t.n,"N$S8","ChallengeTimeLimit")
s.title="Time Limit"
s.type=0
s.N$z2=6
s.defaultValue=0
e.each([0,1,2,3,4,5,6,7,8,9,10,15,20,25,30],e=>{let i=e?e+" min":"Off"
let n=null
e>1?n=e+" minutes":e==1&&(n="1 minute")
let l=new t.$.N$not(t.n,"N$x8",i,null,e)
l.N$R2=n
l.N$e1=n
s.N$T8(l)})
this.N$N8(s)
return s}N$G8(){let s=new t.$.N$tot(t.n,"N$S8","ChallengeQuestionLimit")
s.title="Question Limit"
s.type=0
s.N$z2=6
s.defaultValue=0
e.each([0,5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100],e=>{let i=e?String(e):"Off"
let n=new t.$.N$not(t.n,"N$x8",i,null,e)
s.N$T8(n)})
this.N$N8(s)
return s}N$Y8(){let e=new t.$.N$tot(t.n,"N$S8","ChallengeMultipleAttempts")
e.title="Multiple Attempts"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new t.$.N$not(t.n,"N$AQ",0))
e.N$T8(new t.$.N$not(t.n,"N$AQ",1))
this.N$N8(e)
return e}N$Z8(t){this.N$08(t,null)}N$08(t,e){if(t==1){let e=this.N$A8("Clef",false)
e.N$58=t
this.#ns=e}else if(t==2){let e=this.N$A8("Clef",true)
e.N$58=t
this.#ns=e
this.#ls=true}else if(t==3){let e=this.N$M8("Range",0)
e.N$58=t
this.#Ss=[e]
if(this.#ls){let s=this.N$M8("GrandRange",-2)
s.N$58=t
this.#Ss=[e,s]}}else if(t==4){let e=[this.N$M8("TrebleRange",34),this.N$M8("BassRange",22),this.N$M8("AltoRange",28),this.N$M8("TenorRange",26),this.N$M8("SopranoRange",32),this.N$M8("MezzoSopranoRange",30),this.N$M8("BaritoneRange",24)]
if(this.#ls){let t=this.N$M8("GrandRange",-2)
e.push(t)}for(let s of e)s.N$58=t
this.#Ss=e}else if(t==5){e||(e=[0,1,2])
this.#ys=this.N$E8(e)
this.#ys.N$58=t}else if(t==6){e||(e=[0,11,1,2,3,4,13,14])
this.#ps=this.N$C8(e)
this.#ps.N$58=t}else if(t==7){this.#We=this.N$D8()
this.#We.N$58=t}else if(t==8){let e=[]
for(let i of s.N$zt){let s=this.N$P8(i)
s.N$58=t
e.push(s)}this.#_e=e}else if(t==9){this.#as=this.N$H8()
this.#as.N$58=t}else if(t==10){let e=[]
for(let s of i.N$KQ){let i=this.N$B8(s)
i.N$58=t
e.push(i)}this.#us=e}else if(t==11){let e=[]
for(let s of i.N$KQ){let i=this.N$F8(s)
i.N$58=t
e.push(i)
this.N$y8(i)}this.#hs=e}else if(t==12||t==13||t==14){this.#rs=this.N$R8(t)
this.#rs.N$58=t}else if(t==15){this.#gs=this.N$z8()
this.#gs.N$58=t}else if(t==16){this.#Xe=this.N$X8()
this.#Xe.N$58=t}else if(t==17){this.#ts=this.N$J8()
this.#ts.N$58=t}else if(t==18){this.#ws=this.N$K8()
this.#ws.N$58=t}}N$e8(){let t=this.N$Q8()
t.N$Q2=true
this.#is=t
let e=this.N$G8()
e.N$Q2=true
this.#ss=e
let s=this.N$Y8()
s.N$Q2=true
this.#es=s}N$18(t){for(let e of this.#ms)if(e.N$58==t)return e
throw new Error(`$D$K8$${t}`)}N$68(t){let e=[]
for(let s of this.#ms)s.N$58==t&&e.push(s)
return e}N$38(s){let i=s["key"]
let n=s["value"]
const r=()=>{if(e.isArray(n)&&n.length==2)return new l(t.n,"N$J",n[0],n[1])
if(n instanceof l)return n
return null}
let $=this.N$G2(i)
let N=$.type
let a=$.N$z2
if(a==3||a==4){a==4&&(n=!n)
let t=$.N$V2
let e=null
for(let s=0,i=t.length;s<i;s++){let i=t[s]
if(i.tag===0&&!n){e=i
break}if(i.tag!==0&&n){e=i
break}}e&&(e.N$78=true)}else if(N==0){let t=$.N$X2(n)
t.N$78=true}else if(N==1||N==7){let t=$.N$X2(n)
t.N$78=!t.N$78}else if(N==5){this.N$K1.N$3Q=n
this.N$w8($)}else if(N==3||N==2){n=r()
if(!n)return
$.value=n}else if(N==4){n=n.pop()
$.value=n}}N$28(t){let e=t["dictionary"]
let s=t["reset"]
this.N$06(e)
this.N$z3=true
this.N$13=s}N$c7(e,s){if(e==1200)return this.N$a8
if(e==1201)return this.N$u8
if(e==1210)return this.N$f8
if(e==1202)return this.N$Y6()||this.N$J3()
if(e==1204){let e=s["id"]
let i=new t.$.N$rot(t.n,"N$98",this)
return i.N$88(e)}if(e==1208)return this.N$56}N$m7(t,e){t==3201?this.N$38(e):t==3202?this.N$28(e):t==3200&&this.N$Z3()}N$06(t){t=t||{}
for(let e of this.#ms)e.N$06(t)
this.N$Z3()
this.N$h8()
this.N$v8()
this.N$p8()
this.N$g8()
this.N$z3=false}N$u9(t){for(let e of this.#ms)e.N$u9(t)}get N$56(){let t={}
this.N$u9(t)
return t}N$89(){let e=new t.$.N$iot
this.#Ts.push(e)
this.#$s=e}N$N8(t){t.N$T6=this
this.#$s.N$N8(t)
this.#ms.push(t)
this.#ds=null}N$Y6(){return this.#ms.some(t=>{if(t.type==1){let e=t.value
return!e||!e.length}return false})}N$Z3(){for(let t of this.#ms)if(t.type==1){let e=t.value
e&&e.length||t.N$48()}}N$G2(t){let e=this.N$r8()
let s=e.get(t)
if(!s)throw new Error(`$D$L8$${t}`)
return s}N$J3(){return this.#fs.length>0}get N$d8(){return this.#We?.value}get N$E5(){return this.#ps?.value}get N$e4(){e.assert(this.#ys)
return this.#ys.value??[0]}get N$t4(){e.assert(this.#We)
let t=this.#We.value
for(let e of this.#_e)if(t==e.tag)return e.value
throw new Error(`$D$M8$${t}`)}get N$c2(){e.assert(this.#ns)
return this.#ns.value}get range(){let s=this.N$c2
if(this.#ls&&e.includes(s,-2))return this.N$h2(-2)
let i=[]
for(let t of this.#Ss){let n=t.tag
n==-2||n!=0&&!e.includes(s,n)||i.push(t.value)}return new l(t.n,"N$K",i)}N$h2(t){let e=null
for(let s=0,i=this.#Ss.length;s<i;s++){let i=this.#Ss[s]
if(i.tag==t){e=i.value
break}}return e}get N$K1(){e.assert(this.#as)
e.assert(this.#cs)
let t=this.#as.value
let s=this.#cs.get(t)
e.assert(s)
return s}get N$n4(){if(!this.#as)return null
if(!this.#cs)return null
return this.#cs.get(this.#as.value)??null}get N$r4(){return this.#rs?.value}get N$i4(){return this.#gs?.value}get N$s4(){return this.#Xe?.value}get N$o4(){return this.#ts?.value/1e3}get N$u4(){return this.#ws?.value}get N$i3(){return this.N$c3>0||this.N$l3>0}get N$c3(){false
return this.#is?.value}get N$l3(){return this.#ss?.value}N$m3(){return this.#es?.value>0}get N$73(){return this.N$c3>0}}t.$.N$4st=$})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$sot",["N$e1",this.#Yt,"N$q8",this.#xs,"height",this.#at,"N$m8",this.#vs,"N$I8",this.#Ms,"N$L8",this.#Qs,"N$U2",this.#ks,"N$a4",this.#As,"N$R2",this.#Is,"N$V8",this.#Zs,"tag",this.#s,"text",this.#it])}#As=null
set N$a4(e){this.#As=e
t.gs("N$a4",e)}get N$a4(){return this.#As}#it=null
set text(e){this.#it=e
t.gs("text",e)}get text(){return this.#it}#Zs=null
set N$V8(e){this.#Zs=e
t.gs("N$V8",e)}get N$V8(){return this.#Zs}#Yt=null
set N$e1(e){this.#Yt=e
t.gs("N$e1",e)}#vs=null
set N$m8(e){this.#vs=e
t.gs("N$m8",e)}#Ms=null
set N$I8(e){this.#Ms=e
t.gs("N$I8",e)}get N$I8(){return this.#Ms}#xs=null
set N$q8(e){this.#xs=e
t.gs("N$q8",e)}get N$q8(){return this.#xs}#Is=null
set N$R2(e){this.#Is=e
t.gs("N$R2",e)}get N$R2(){return this.#Is}#ks=null
set N$U2(e){this.#ks=e
t.gs("N$U2",e)}get N$U2(){return this.#ks}#Qs=null
set N$L8(e){this.#Qs=e
t.gs("N$L8",e)}get N$L8(){return this.#Qs}#at
set height(e){this.#at=e
t.gs("height",e)}get height(){return this.#at}#s
get tag(){return this.#s}N$AQ(t){this.N$k8(null,t)}N$g4(t,e,s){this.N$k8(t,s)
this.#ks=e}N$x8(t,e,s){this.N$k8(t,s)
this.#vs=e}N$k8(t,e){this.#it=t
this.#s=e
this.#at=49}get N$m8(){!this.#vs&&this.#Ms&&(this.#vs=this.#Ms())
return this.#vs}get N$e1(){!this.#Yt&&this.#xs&&(this.#Yt=this.#xs())
return this.#Yt}get N$78(){return this.#As?.N$y4(this)??false}set N$78(t){this.#As?.N$b4(this,t)}}t.$.N$not=e})();(function(){"use strict"
const e=t.$.N$2t
t.$.N$not
class s{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$uot",["N$V2",this.#Ds,"N$U8",this.#Fs,"N$W8",this.#Gs,"N$N4",this.#Cs,"N$S4",this.#Vs,"N$w4",this.#Ls])}#Ls=new Map
#Vs=null
#Ds=[]
get N$V2(){return this.#Ds}#Cs=null
set N$N4(e){this.#Cs=e
t.gs("N$N4",e)}get N$N4(){return this.#Cs}#Fs=null
set N$U8(e){this.#Fs=e
t.gs("N$U8",e)}get N$U8(){return this.#Fs}#Gs=null
get N$W8(){return this.#Gs}N$T8(t){e.assert(t)
this.#Ds.push(t)
this.#Ls.set(t.tag,t)
this.#Vs=null}get N$S4(){this.#Vs||(this.#Gs?this.#Vs=e.map(this.#Gs,t=>e.map(t,t=>t===null?null:this.#Ls.get(t)??null)):this.#Vs=e.map(this.#Ds,t=>[t]))
return this.#Vs}set N$W8(t){if(this.#Gs!=t){this.#Gs=t
this.#Vs=null}}}t.$.N$oot=s})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Ust,t.$.N$Tit,t.$.N$hit),i=t.$.N$on
t.$.N$4st
const n=false
function l(t){return"AudioRange-"+t}function r(t,e){if(!t)return
t.includes(34)&&e("TrebleRange")
t.includes(22)&&e("BassRange")
t.includes(28)&&e("AltoRange")
t.includes(26)&&e("TenorRange")
t.includes(32)&&e("SopranoRange")
t.includes(30)&&e("MezzoSopranoRange")
t.includes(24)&&e("BaritoneRange")
t.includes(-2)&&e("GrandRange")}class ${constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$fot",["N$M4",this.#Ys,"N$K1",this.#se,"N$s8",this.#Rs,"N$j4",this.#Ps,"N$R4",this.#Os,"N$I4",this.#zs,"N$A4",this.#qs,"N$H4",this.#Us])}#qs=new Map
#Ys=[]
#Rs=0
get N$s8(){return this.#Rs}#Us=false
set N$H4(e){this.#Us=e
t.gs("N$H4",e)}get N$H4(){return this.#Us}#se=null
set N$K1(e){this.#se=e
t.gs("N$K1",e)}get N$K1(){return this.#se}#Ps=null
set N$j4(e){this.#Ps=e
t.gs("N$j4",e)}get N$j4(){return this.#Ps}#zs=null
set N$I4(e){this.#zs=e
t.gs("N$I4",e)}get N$I4(){return this.#zs}#Os=null
set N$R4(e){this.#Os=e
t.gs("N$R4",e)}get N$R4(){return this.#Os}N$i8(s,i){let n=this.#qs.get(s)
e.assert(n,`$D$N8$${s}`)
this.#Rs=0
let l={}
let r={}
try{let e=t.$.N$lot.N$z4(i)
this.#Ps?.(s,e)
let $=t.$.N$9it.N$Wt.N$W4
let N=new t.$.N$lot(t.n,"N$X4",e)
for(let t of n){if(!$&&t.N$V4)continue
t.N$J4(s,l,r,N,this)}this.#Os?.(s,l)
N.N$K4||(this.#Rs=1)}catch(t){this.#Rs=2}return l}N$o8(s,i){let n=this.#qs.get(s)
e.assert(n,`$D$N8$${s}`)
let l=new t.$.N$cot
let r=i.N$56
this.N$K1=i.N$n4
this.#zs?.(s,i,r,l)
let $=t.$.N$9it.N$Wt.N$W4
for(let t of n){if(!$&&t.N$V4)continue
t.N$Q4(s,r,l,this)}return l.N$G4}N$Y4(t){false
this.#Ys=[]
this.#qs.set(t,this.#Ys)}N$Z4(){let e=new N(t.n,"N$04","Clef",0,null)
this.#Ys.push(e)}N$54(){let e=new N(t.n,"N$04","Range",1,null)
this.#Ys.push(e)}N$14(){let e=new N(t.n,"N$04",null,2,null)
this.#Ys.push(e)}N$64(){let e=new N(t.n,"N$04","FretboardInstrument",6,null)
this.#Ys.push(e)}N$34(){let e=new N(t.n,"N$04",null,7,null)
this.#Ys.push(e)}N$74(){let e=new N(t.n,"N$04",null,8,null)
this.#Ys.push(e)}N$24(e){let s=new N(t.n,"N$04",e,3,[0,1])
this.#Ys.push(s)}N$94(e){let s=new i(t.n,"N$J",0,31).N$Y()
let n=new N(t.n,"N$04",e,3,s)
this.#Ys.push(n)}N$84(){this.N$94("Instrument")}N$44(){let e=new N(t.n,"N$04",null,5,null)
this.#Ys.push(e)}N$eet(e,s){let i=new N(t.n,"N$04",e,9,null)
i.N$tet=s
this.#Ys.push(i)}N$net(e,s){let i=new N(t.n,"N$04",e,4,s)
this.#Ys.push(i)}N$ret(e,s){let i=new N(t.n,"N$04",e,3,s)
this.#Ys.push(i)}N$iet(){let e=new N(t.n,"N$04","ChallengeTimeLimit",10,null)
this.#Ys.push(e)}N$set(){let e=new N(t.n,"N$04","ChallengeQuestionLimit",11,null)
this.#Ys.push(e)}N$oet(){this.N$24("ChallengeMultipleAttempts")}N$uet(e,s){let i=new N(t.n,"N$04",null,100,null)
i.N$aet=e
i.N$fet=s
this.#Ys.push(i)}N$let(){let t=e.last(this.#Ys)
t&&(t.N$V4=true)}}t.$.N$aot=$
class N{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$pot",["N$V2",this.#Ds,"N$fet",this.#js,"N$tet",this.#Ks,"N$aet",this.#Es,"N$V4",this.#Hs,"key",this.#Bs,"type",this.#M])}#Bs
set key(e){this.#Bs=e
t.gs("key",e)}get key(){return this.#Bs}#M
set type(e){this.#M=e
t.gs("type",e)}get type(){return this.#M}#Ds
set N$V2(e){this.#Ds=e
t.gs("N$V2",e)}get N$V2(){return this.#Ds}#Ks=null
set N$tet(e){this.#Ks=e
t.gs("N$tet",e)}get N$tet(){return this.#Ks}#Es=null
set N$aet(e){this.#Es=e
t.gs("N$aet",e)}get N$aet(){return this.#Es}#js=null
set N$fet(e){this.#js=e
t.gs("N$fet",e)}get N$fet(){return this.#js}#Hs=false
set N$V4(e){this.#Hs=e
t.gs("N$V4",e)}get N$V4(){return this.#Hs}N$04(t,e,s){this.#Bs=t
this.#M=e
this.#Ds=s}N$J4(i,$,N,a,h){n&&this.#Bs&&console.log("Reading value for ",this.#Bs)
function u(t,e){$[e+"Left"]=t.N$z
$[e+"Right"]=t.N$X}if(this.#M==0){e.assert(this.#Bs)
let t=a.N$met()
if(!t)return
$[this.#Bs]=t}else if(this.#M==1){let t=a.N$get()
if(!t)return
u(t,"GrandRange")
u(t,"Range")}else if(this.#M==5){let t=$["Instrument"]
let e=a.N$yet()
e&&u(e,l(t))}else if(this.#M==2)if(h.N$H4){let t=a.N$get()
r($["Clef"],e=>{t&&u(t,e)})}else r($["Clef"],t=>{n&&t&&console.log("Reading value for ",t)
let e=a.N$get()
e&&u(e,t)})
else if(this.#M==3){e.assert(this.#Bs)
e.assert(this.#Ds)
let t=a.N$bet(this.#Ds)
if(t===null)return
$[this.#Bs]=t}else if(this.#M==4){e.assert(this.#Bs)
e.assert(this.#Ds)
let t=a.N$wet(this.#Ds)
if(t){let s=$[this.#Bs]
s&&(t=e.uniq(s.concat(t)))
$[this.#Bs]=t}}else if(this.#M==6){e.assert(this.#Bs)
let i=a.N$j()
if(i===null)return
$[this.#Bs]=i
let n=new s(t.n,"N$QQ",i)
h&&(h.N$K1=n)}else if(this.#M==7){let t=h.N$K1
e.assert(t)
let s=[]
for(let e of t.N$FQ){let t=a.N$j()
t===null&&(t=0)
t&16&&(t=-(t&15))
s.push(t)}$["FretboardTuning-"+t.N$BQ]=s}else if(this.#M==8){let t=h.N$K1
e.assert(t)
let s=a.N$Eet(t.N$FQ.length)
let i=[]
let n=0
for(let e of t.N$FQ){s&&s[n]===false||i.push(n)
n++}$["FretboardString-"+t.N$BQ]=i}else if(this.#M==9){e.assert(this.#Bs)
let t=a.N$Set()
if(t===null)return
this.#Ks&&($[this.#Ks]=t>0)
$[this.#Bs]=t}else if(this.#M==10||this.#M==11){e.assert(this.#Bs)
let t=a.N$j()
if(t===null)return
this.#M==11&&(t*=5)
$[this.#Bs]=t}else this.#M==100&&this.#js?.(i,$,a,N)}N$Q4(s,n,$,N){function a(e){let s=n[e+"Left"]
let l=n[e+"Right"]
return new i(t.n,"N$J",s,l)}if(this.#M==0){e.assert(this.#Bs)
$.N$xet(n[this.#Bs])}else if(this.#M==1)n["Clef"].includes(-2)?$.N$Tet(a("GrandRange")):$.N$Tet(a("Range"))
else if(this.#M==5){let t=n["Instrument"]
let e=a(l(t))
$.N$Net(e)}else if(this.#M==2)r(n["Clef"],t=>{$.N$Tet(a(t))})
else if(this.#M==3){e.assert(this.#Bs)
e.assert(this.#Ds)
$.N$Cet(this.#Ds,n[this.#Bs])}else if(this.#M==4){e.assert(this.#Bs)
e.assert(this.#Ds)
$.N$ket(this.#Ds,n[this.#Bs])}else if(this.#M==6){let t=N.N$K1
e.assert(t)
$.N$Let(t.N$BQ)}else if(this.#M==7){let t=N.N$K1
e.assert(t)
let s=n["FretboardTuning-"+t.N$BQ]
s||(s=[])
for(let e=0,i=t.N$FQ.length;e<i;e++){let t=s[e]?s[e]:0
t=(t<0?16:0)|Math.abs(t)
$.N$Let(t)}}else if(this.#M==8){let t=N.N$K1
e.assert(t)
let s=n["FretboardString-"+t.N$BQ]
let i=[]
for(let e=0,n=t.N$FQ.length;e<n;e++)i[e]=!s
for(let t=0,e=s?s.length:0;t<e;t++)i[s[t]]=true
$.N$Aet(i)}else if(this.#M==9){e.assert(this.#Bs)
let t=n[this.#Bs]
this.#Ks&&!n[this.#Ks]&&(t=0)
$.N$Oet(t)}else if(this.#M==10||this.#M==11){e.assert(this.#Bs)
let t=n[this.#Bs]
this.#M==11&&(t=Math.floor(t/5))
t>30?t=30:t<0&&(t=0)
$.N$Let(t)}else this.#M==100&&this.#Es?.(s,n,$)}}t.$.N$hot=N})();(function(){"use strict"})();(function(){"use strict"
const e=t.$.N$2t
function s(t){let e=null
if(t==1||t==2){let s=null
t==2&&(s="Try adding more scales, changing the filter, adding more strings, or adding more frets.")
e=["No Questions","This customization generates no valid questions.",s]}else if(t==4||t==5||t==6||t==7||t==9||t==8||t==10||t==11||t==12){let s=null
t==4?s="Try increasing the range, adding more clefs, or adding more key signatures.":t==5?s="Try increasing the range or adding more notes.":t==6?s="Try increasing the range or adding more intervals.":t==7?s="Try increasing the range or adding more chords.":t==9?s="Try increasing the range or adding more scales.":t==8?s="Try adding more key signatures or scales.":t==10?s="Try adding more scales or changing the filter.":t==11?s="Try adding more scales, changing the filter, adding more strings, or adding more frets.":t==12&&(s="Try adding more strings or frets.")
e=["Lone Question","This customization generates only one valid question.",s]}else t==13?e=["Range Too Small","The specified range is too small when combined with the other customizations.",null]:t==14?e=["Range Too Small","The specified range is too small when combined with the other customizations. It will be automatically increased.",null]:t==15?e=["Range Too Small","The specified range is too small when combined with the other customizations.","To include all scales, increase the range to one octave or larger."]:t==16?e=["Range Too Small","The specified range is too small when combined with the other customizations.","To include all scales, increase the range to two octaves or larger."]:t==17?e=["Scales and Tonics","When combined, the customized Scales and Tonics result in no valid questions.","Try adding additional scales or tonics."]:t==18&&(e=["Range and Positions","When combined, the customized Range and Positions result in no valid questions.","Try increasing the range or enabling more positions."])
return e}class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$dot",["N$Det",this.#Js,"N$Het",this.#Xs,"title",this.#Ws])}#Ws
set title(e){this.#Ws=e
t.gs("title",e)}get title(){return this.#Ws}#Js
set N$Det(e){this.#Js=e
t.gs("N$Det",e)}get N$Det(){return this.#Js}#Xs
set N$Het(e){this.#Xs=e
t.gs("N$Het",e)}get N$Het(){return this.#Xs}static N$jet(s){return e.map(s,e=>new i(t.n,"N$Ct",e))}N$Ct(t){let e=s(t)
if(!e)throw new Error(`$D$O8$${t}`)
this.N$Fet(e[0],e[1],e[2])}N$Fet(t,e,s){this.#Ws=t
this.#Js=e
this.#Xs=s}}t.$.N$Zst=i})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$hit,i=t.$.N$on,n=(t.$.N$4st,t.$.N$not,t.$.N$oot)
t.$.N$vot
let l=0
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$mot",["N$Uet",this.#_s,"N$j8",this.#ti,"N$V2",this.#Ds,"N$59",this.#$s,"N$Bt",this.#ei,"defaultValue",this.#si,"N$Qet",this.#ii,"N$Q2",this.#ni,"key",this.#Bs,"N$58",this.#li,"N$O8",this.#ri,"N$W2",this.#$i,"N$z2",this.#Ni,"N$J2",this.#Ts,"N$Pt",this.#ai,"N$T6",this.#Se,"tag",this.#s,"N$w4",this.#Ls,"title",this.#Ws,"type",this.#M,"value",this.#hi])}#Ls=null
#M=0
set type(e){this.#M=e
t.gs("type",e)}get type(){return this.#M}#ti=null
set N$j8(e){this.#ti=e
t.gs("N$j8",e)}get N$j8(){return this.#ti}#hi=null
get value(){return this.#hi}#si=null
set defaultValue(e){this.#si=e
t.gs("defaultValue",e)}get defaultValue(){return this.#si}#Bs
get key(){return this.#Bs}#_s
get N$Uet(){return this.#_s}#s=0
set tag(e){this.#s=e
t.gs("tag",e)}get tag(){return this.#s}#ri=0
set N$O8(e){this.#ri=e
t.gs("N$O8",e)}get N$O8(){return this.#ri}#$s
get N$59(){return this.#$s}#Ts=[]
get N$J2(){return this.#Ts}#Ds=[]
get N$V2(){return this.#Ds}#Se=null
set N$T6(e){this.#Se=e
t.gs("N$T6",e)}get N$T6(){return this.#Se}#Ws=null
set title(e){this.#Ws=e
t.gs("title",e)}get title(){return this.#Ws}#Ni=0
set N$z2(e){this.#Ni=e
t.gs("N$z2",e)}#$i=null
set N$W2(e){this.#$i=e
t.gs("N$W2",e)}get N$W2(){return this.#$i}#ni=false
set N$Q2(e){this.#ni=e
t.gs("N$Q2",e)}get N$Q2(){return this.#ni}#li=0
set N$58(e){this.#li=e
t.gs("N$58",e)}get N$58(){return this.#li}#ii=null
set N$Qet(e){this.#ii=e
t.gs("N$Qet",e)}get N$Qet(){return this.#ii}#ai=null
set N$Pt(e){this.#ai=e
t.gs("N$Pt",e)}get N$Pt(){return this.#ai}#ei=null
set N$Bt(e){this.#ei=e
t.gs("N$Bt",e)}get N$Bt(){return this.#ei}N$S8(t){this.#Bs=t
this.#_s=""+l++
this.#$s=new n
this.#Ts=[this.#$s]}N$06(n){let l=this.key
this.N$48()
if(this.#M==0||this.#M==4||this.#M==7){let t=n[l];(e.isNumber(t)||e.isBoolean(t))&&(this.value=t)}else if(this.#M==1){let t=n[l]
e.isArray(t)&&(this.value=t)}else if(this.#M==2||this.#M==3){let s=n[l+"Left"]
let r=n[l+"Right"]
e.isString(s)&&(s=parseInt(s,10))
e.isString(r)&&(r=parseInt(r,10))
e.isNumber(s)&&e.isNumber(r)&&(this.value=new i(t.n,"N$J",s,r))}else if(this.#M==5){let t=n[l]
if(this.#ti instanceof s){let e=this.#ti
for(let s=0,i=e.N$FQ.length;s<i;s++)e.N$FQ[s].N$6Q=t?t[s]:0}}}N$u9(t){let e=this.key
let n=this.value
if(this.#M==0||this.#M==4||this.#M==7)t[e]=n
else if(this.#M==1)t[e]=n
else if(this.#M==2||this.#M==3){if(n instanceof i){t[e+"Left"]=n.N$z
t[e+"Right"]=n.N$X}}else this.#M==5&&this.#ti instanceof s&&(t[e]=this.#ti.N$FQ.map(t=>t.N$6Q))}N$b4(t,s){let i=t.tag
if(this.#M==0)this.value=i
else if(this.#M==7){let t=s?this.#hi|i:this.#hi&~i
this.value=t}else if(this.#M==1){let t
if(s){t=this.#hi?this.#hi.slice(0):[]
t.push(i)}else t=e.without(this.#hi||[],i)
this.value=t}}N$y4(t){let s=t.tag
let i=false
i=this.#M==0?this.#hi==s:this.#M==7?(this.#hi&s)>0:e.includes(this.#hi,s)
return i}N$48(){let t=this.defaultValue
if(this.#M==0||this.#M==4||this.#M==7)(e.isNumber(t)||e.isBoolean(t))&&(this.value=t)
else if(this.#M==1)e.isArray(t)?this.value=t.slice(0):(e.isNumber(t)||e.isBoolean(t))&&(this.value=[t])
else if(this.#M==2||this.#M==3)t instanceof i&&(this.value=t.copy())
else if(this.#M==5){let t=this.#ti
t instanceof s&&e.each(t.N$FQ,t=>{t.N$6Q=0})}}N$T8(t){this.#$s.N$T8(t)
this.#Ds.push(t)
t.N$a4=this
this.#Ls=null}N$89(){this.#$s=new n
this.#Ts.push(this.#$s)}N$X2(t){if(!this.#Ls){let t=new Map
for(let e of this.#Ds)t.set(e.tag,e)
this.#Ls=t}let s=this.#Ls.get(t)
e.assert(s,`$D$P8$${t}`)
return s}get N$z2(){let t=this.#Ni==2
let e=this.#M==1
if(e&&t&&this.#ri>0&&this.#hi.length>this.#ri)return 1
return this.#Ni}set value(t){if(this.#hi!=t){let s=this.#hi
this.#Se&&(t=this.#Se.N$b8(this,t,s))
t&&(Array.isArray(t)?t=e.nsort(t.slice(0)):t instanceof i&&(t=t.copy()))
this.#hi=t
this.#Se?.N$w8(this)}}}t.$.N$tot=r})();(function(){"use strict"
t.$.N$tot
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$got",["N$U8",this.#Fs,"N$N4",this.#Cs,"N$K2",this.#ms])}#Cs=null
set N$N4(e){this.#Cs=e
t.gs("N$N4",e)}get N$N4(){return this.#Cs}#Fs=null
set N$U8(e){this.#Fs=e
t.gs("N$U8",e)}get N$U8(){return this.#Fs}#ms=[]
get N$K2(){return this.#ms}N$N8(t){this.#ms.push(t)}}t.$.N$iot=e})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Hit,t.$.N$vn),i=(t.$.N$Tit,t.$.N$an,t.$.N$on),n=t.$.N$zit
t.$.N$4st,t.$.N$tot,t.$.N$yot,t.$.N$bot
const l=45
class r{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$wot",["N$T6",this.#Se])}#Se
N$98(t){this.#Se=t}N$Yet(t,e){let s=t.type
let i=this.#Se.N$E5
let l=" "
let r=[]
function $(t,s){let l
l=e?n.N$RY(t,i,1,s):n.N$IY(t,i,1,s)
r.push(l)}if(s==3){let e=t.value
$(e.N$z,true)
$(e.N$X,true)
l=" - "}else if(s==4)$(t.value,true)
else if(s==5){let t=this.#Se.N$K1
let e=t.N$FQ
for(let t=e.length-1;t>=0;t--){let s=e[t]
$(s.N$pG(),false)}}return r.join(l)}N$Zet(t){return this.N$Yet(t,true)}N$0et(t){return this.N$Yet(t,false)}N$5et(t,e){let s=""
let i=t.type
let l=t.value
let r=t.N$z2
if(r==5){let s=t.N$W2
if(s)return s(e)}if(i==0){let i=t.N$X2(l)
if(e){s=i.N$L8
s||(s=i.N$e1)}else{s=i.N$U2
s||(s=i.text)}}else if(i==1||i==7){let n=t.N$V2
if(i==7){l=[]
for(let t of n)t.N$78&&l.push(t.tag)}if(l.length==n.length)s="All"
else if(r==1)s=""+l.length
else if(l.length>1)s="Multiple"
else if(l.length==1){let i=l[0]
let n=t.N$X2(i)
if(e){s=n.N$L8
s||(s=n.N$e1)}else{s=n.N$U2
s||(s=n.text)}}else s=""}else if(e)if(i==2){let e=t.tag
s=n.N$PY(l,e)}else i!=3&&i!=4&&i!=5||(s=this.N$Zet(t))
return s||""}N$1et(t){let e=t.type
let s=t.value
let i=[]
if(e==0)i.push(t.N$X2(s).N$m8)
else if(e==1)for(let e of t.N$V2)e.N$78&&i.push(e.N$m8)
else e==2?i=["range:"+t.tag+","+s.N$z+","+s.N$X]:e!=3&&e!=4&&e!=5||(i=["musictype:"+this.N$0et(t)])
return i}N$6et(e){let l=e.type
let r=[]
let $=new Set
let N=true
let a=true
function h(t,e,s){t=s.clamp(t)
e=s.clamp(e)
for(let t=s.minimum,e=s.maximum;t<=e;t++)$.add(t)
r.push({["value"]:t,["default-value"]:e,["valid-range"]:s.N$G})}if(l==5){let e=this.#Se.N$K1
e.N$FQ
for(let s of e.N$FQ){let e=s.N$7Q
let n=e+s.N$6Q
let l=new i(t.n,"N$J",e-11,e+11)
h(n,e,l)}}else if(l==3){let i=e.tag
let n=new s(t.n,"N$Ct",i)
let l=e.value
let r=e.N$Pt
r||(r=n.N$Pt)
let $=e.N$Bt
$||($=n.N$Bt)
h(l.N$z,$.N$z,r)
h(l.N$X,$.N$X,r)
N=false}else if(l==4){let i=new s(t.n,"N$Ct",e.tag).N$Pt
h(e.value,0,i)
N=false
a=false}let u={}
let o={}
let c=this.#Se.N$E5
for(let t of $){u[t]=n.N$IY(t,c,1,true)
o[t]=n.N$RY(t,c,1,true)}return{["shows-reset-button"]:a,["shows-side-labels"]:N,["musictype-map"]:u,["voiceover-map"]:o,["explanatory-text"]:e.N$Qet,["rows"]:r}}N$3et(t){let e=t.tag
let s=t.value
let i=e==-2?-18:-12
let l=18
let r={}
for(let t=i;t<=l;t++)r[t]=n.N$DY(t,e)
return{["clef"]:e,["range"]:s.N$G,["valid-range"]:[i,l],["voiceover-map"]:r}}N$7et(t){let s=t.key
let i=t.N$J2
let n=t.type
let l=t.value
let r=n==1||n==7
let $=[]
let N=0
e.each(i,t=>{let i=[]
let a=false
e.each(t.N$S4,t=>{t.length>2&&(a=true)})
e.each(t.N$S4,t=>{let $=[]
e.each(t,t=>{let i=s+"."+N++
if(t){let N=t.tag
let h
n==1?h=e.includes(l,N):n==7?h=(l&N)>0:n==0&&(h=l==N)
$.push({["id"]:i,["type"]:2,["ax-label"]:t.N$e1,["minimum-height"]:t.height,["modify-target"]:s,["modify-value"]:N,["title"]:t.text,["subtitle"]:t.N$V8,["image-identifier"]:t.N$m8,["allows-multiple"]:r,["checked"]:h,["smaller"]:a})}else $.push({["id"]:i,["type"]:0})})
$.length&&i.push($)})
i.length&&$.push({["header"]:t.N$N4,["footer"]:t.N$U8,["rows"]:i})})
return $}N$2et(t){let s=t.key
t.type
let i=t.N$z2
let n={}
if(i==3||i==4){let e=!!t.value
i==4&&(e=!e)
n["type"]=3
n["id"]=s
n["modify-target"]=s
n["title"]=t.title
n["on"]=e
n["minimum-height"]=l}else if(i==6){let i=t.value
let l=t.N$X2(i)
let r=e.map(t.N$V2,t=>t.tag)
let $=l.N$e1
$&&(n["ax-value"]=$)
n["type"]=5
n["id"]=s
n["modify-target"]=s
n["title"]=l.text
n["current-value"]=i
n["all-values"]=r
n["minimum-height"]=64}else{n["type"]=1
n["id"]=s
n["target-table-id"]=s
n["title"]=t.title
n["minimum-height"]=l}if(i==7){let e=t.N$W2
if(e){n["image-identifiers"]=[e(false)]
let s=this.N$5et(t,true)
s&&(n["ax-value"]=s)}}else if(i==5){let e=t.N$W2
if(e){n["preview-text"]=e(false)
let t=e(true)
t&&(n["ax-value"]=t)}}else if(i==0||i==1){n["preview-text"]=this.N$5et(t,false)
let e=this.N$5et(t,true)
e&&(n["ax-value"]=e)}else if(i==3)n["ax-value"]=t.value?"On":"Off"
else if(i==4)n["ax-value"]=t.value?"Off":"On"
else{n["image-identifiers"]=this.N$1et(t)
let e=this.N$5et(t,true)
e&&(n["ax-value"]=e)}return n}N$9et(){let t=[]
let e=false
{let s=this.#Se.N$X3
if(s&&s.length){let i
i=s.length==1?s[0].title:""+s.length
e=true
t.push({["rows"]:[[{["id"]:"Issues",["type"]:1,["target-table-id"]:"Issues",["title"]:s.length>1?"Issues":"Issue",["uses-red-color"]:true,["preview-text"]:i,["minimum-height"]:l}]]})}}for(let e of this.#Se.N$J2){let s=[]
let i=true
for(let t of e.N$K2)if(!t.N$Q2){i=false
s.push([this.N$2et(t)])}i||t.push({["header"]:e.N$N4,["footer"]:e.N$U8,["rows"]:s})}t.push({["rows"]:[[{["type"]:1,["id"]:"ChallengeMode",["target-table-id"]:"ChallengeMode",["title"]:"Challenge Mode",["preview-text"]:this.#Se.N$i3?"On":"Off",["minimum-height"]:l}]]})
return{["has-issue"]:e,["sections"]:t}}N$8et(){let t=this.#Se.N$X3
let e=0
let s=t.map(t=>({["rows"]:[[{["id"]:"issue"+e++,["type"]:4,["title"]:t.title,["explanation"]:t.N$Det,["remedy"]:t.N$Het}]]}))
return{["title"]:t.length>1?"Issues":"Issue",["sections"]:s}}N$4et(){let t=this.#Se.N$G2("ChallengeTimeLimit")
let e=this.#Se.N$G2("ChallengeQuestionLimit")
let s=this.#Se.N$G2("ChallengeMultipleAttempts")
let i=this.N$2et(t)
let n=this.N$2et(e)
let l=this.N$2et(s)
return{["title"]:"Challenge Mode",["sections"]:[{["header"]:"Time Limit",["rows"]:[[i]]},{["header"]:"Question Limit",["rows"]:[[n]]},{["header"]:"Options",["rows"]:[[l]],["footer"]:"Allow multiple attempts to answer a question."}]}}N$ett(t){let e={}
e["title"]=t.title
let s=t.type
s==3||s==5||s==4?e["pitch-picker"]=this.N$6et(t):s==2?e["range-picker"]=this.N$3et(t):e["sections"]=this.N$7et(t)
return e}N$88(t){if(t){if(t=="Issues")return this.N$8et()
if(t=="ChallengeMode")return this.N$4et()
{let e=this.#Se.N$G2(t)
return e?this.N$ett(e):null}}return this.N$9et()}}t.$.N$rot=r})();(function(){"use strict"
class e{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Eot",["N$ctt",this.#ui,"N$utt",this.#oi,"N$stt",this.#ci,"N$ftt",this.#fi,"N$ttt",this.#gi,"N$rtt",this.#di])}#gi=0
#di=0
#ci=-1
#oi=false
#fi=new Map
#ui
get N$ctt(){return this.#ui}N$W6(t){this.#ui=t
this.#di=Date.now()}reset(){let t=this.#oi
this.stop()
this.#gi=0
t&&this.start()}N$ptt(){return this.#oi?Date.now()-this.#di+this.#gi:this.#gi}start(){if(!this.#oi){this.#di=Date.now()
this.#ci=-1
this.#oi=true
this.#ui()}}N$33(){if(this.#oi){let t=this.N$46
if(t!=this.#ci){this.#ui()
this.#ci=t}}}stop(){if(this.#oi){this.#gi=this.N$ptt()
this.#oi=false}}N$dtt(){this.#fi=new Map
this.#oi||this.start()}N$i7(t){let e=this.#fi.get(t)??0
this.#fi.set(t,e+1)
this.#oi&&this.stop()}N$s7(t){let e=this.#fi.get(t)??0
e-1<=0&&this.#fi.delete(t)
this.#fi.size==0&&this.N$dtt()}get N$46(){return Math.floor(this.N$ptt()/1e3)}get N$76(){return this.#gi/1e3}set N$76(t){this.#gi=t*1e3}get nextTick(){return this.#oi?(this.N$46+1)*1e3-this.#gi+this.#di:Date.now()+1e3}get N$v7(){return Array.from(this.#fi.keys())}}t.$.N$Kst=e})();(function(){"use strict"
const e=t.$.N$2t
function s(t,e){let i=t.tag
let n=t.attributes
e.push("<",i,n?" "+n:"",">")
if(t.innerHTML)e.push(t.innerHTML)
else if(t.innerText)e.push(t.innerText.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"))
else for(let i of t.children)s(i,e)
e.push(`</${i}>`)}function i(t,e,s){let i=[]
if(e)for(let[t,s]of Object.entries(e))s&&i.push(`${t}="${s}"`)
let n={tag:t,children:[],innerHTML:null,innerText:null,attributes:i.join("")}
Array.isArray(s)||(s=[s])
for(let t of s){if(t===null)continue
typeof t=="string"?n.innerHTML=t:n.children.push(t)}return n}class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Sot",["rows",this.#pi,"N$mtt",this.#wi,"N$J2",this.#Ts,"N$btt",this.#yi,"N$Z2",this.#mi,"N$02",this.#Ti,"N$xtt",this.#Si])}#Ts=[]
#wi=null
#pi=null
#yi=null
#mi=null
#Ti=null
#Si=null
N$92(t){function e(e){return e?t[e]:null}let n
let l
let r
let $
let N
let a
let h
let u
n=i("html",{},l=i("body",{style:e("body")},r=i("table",{style:e("main-table")},$=i("tbody",{},null))))
let o=0
for(let t=0,e=this.#Ts.length;t<e;t++){let e=this.#Ts[t].rows
let s=this.#Ts[t].N$vtt
for(let t=0,s=e.length;t<s;t++){let s=e[t]
s.length>o&&(o=s.length)}s&&o++}let c=String(o)
if(this.#yi){N=i("tr",{valign:"top"},null)
$.children.push(N=i("tr",{valign:"top"},a=i("td",{style:e("title-td"),colSpan:c},h=i("span",{style:e("title-span")},null))))
h.innerText="Progress Report for "+this.#yi}if(this.#mi){N=i("tr",{valign:"top"},null)
$.children.push(N=i("tr",{valign:"top"},a=i("td",{style:e("header-td"),colSpan:c},h=i("span",{style:e("header-span")},null))))
h.innerHTML="Verification Code"
$.children.push(N=i("tr",{valign:"top"},a=i("td",{style:e("code-td"),colSpan:c},h=i("span",{style:e("code-span")},null))))
h.innerHTML=this.#mi
$.children.push(N=i("tr",{valign:"top"},a=i("td",{style:e("verify-td"),colSpan:c},[h=i("span",{style:e("verify-span")},null),u=i("a",{style:e("verify-a"),href:this.#Ti},null)])))
h.innerText="Verify online at "
u.innerText=this.#Si?this.#Si:this.#Ti}for(let t=0,s=this.#Ts.length;t<s;t++){let s=this.#Ts[t].rows
let n=this.#Ts[t].N$vtt
if(this.#Ts[t].name){$.children.push(N=i("tr",{valign:"top",style:e("header-tr")},a=i("td",{style:e("header-td"),colSpan:c},h=i("span",{style:e("header-span")},null))))
h.innerHTML=this.#Ts[t].name}for(let t=0,l=s.length;t<l;t++){let l=s[t]
N=i("tr",{valign:"top",style:e("normal-tr")},null)
$.children.push(N)
for(let t=0,r=l.length;t<r;t++){let r=l[t]
N.children.push(a=i("td",{style:e(r.s)},r.N$vZ))
if(n){N.children.push(a=i("td",{rowSpan:""+s.length,style:e("vline-td")},null))
n=false}}}}let f=[]
s(n,f)
return f.join("")}N$62(t,e,s,i){this.#yi=t
this.#mi=e
this.#Ti=s
this.#Si=i}N$32(t){this.#pi=[]
this.#wi={rows:this.#pi,name:t,N$vtt:false}}N$72(t,s){e.assert(this.#pi)
this.#pi.push([{N$vZ:t,s:"td-left"},{N$vZ:s,s:"td-right"}])}N$22(){e.assert(this.#wi)
this.#Ts.push(this.#wi)
this.#pi=null
this.#wi=null}}t.$.N$7st=n})();(function(){"use strict"
const e=t.$.N$zst,s=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$Cot,t.$.N$kot,t.$.N$5st),i=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),n=t.$.N$lit,l=(t.$.N$jit,t.$.N$Tit,t.$.N$Nit,t.$.N$Cit),r=(t.$.N$Fit,t.$.N$on,t.$.N$Dit),$=(t.$.N$Rit,t.$.N$zit),N=t.$.N$Uit,a=t.$.N$4st,h=t.$.N$not,u=t.$.N$aot,o=t.$.N$Zst,c=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),f=(t.$.N$yot,t.$.N$bot,t.$.N$Aot,t.$.N$rst),g=t.$.N$sst,d=(t.$.N$Oot,t.$.N$ust)
t.$.N$Mot
const p="Clef"
const w="KeySignature"
const y="StaffPosition"
const m="Chord"
const T="Inversion"
const S="Accidental"
const b="Chords"
const x="Inversions"
const v="QuestionMode"
const M="Difficulty"
const Q="Leniency"
class k extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Chord Construction"}static get N$t8(){let t=new u
t.N$Y4("chord-construction")
t.N$Z4()
t.N$54()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$net(b,[0,1,3,2,4,5,6,7,8,14,15,16,17,18,19])
t.N$24(x)
t.N$ret(v,[0,1,2])
t.N$ret(M,[1,2,3,4])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$ret(Q,[0,1,2])
return t}get prefix(){return"chord-construction"}N$49(){this.N$Z8(1)
this.N$89()
this.N$Z8(3)
this.N$89()
this.N$Z8(15)
{let e=new c(t.n,"N$S8",b)
e.title="Chords"
e.type=1
e.N$z2=1
let s=function(s){let i=$.N$9Y(s)
let n=$.N$8Y(s)
let l=new h(t.n,"N$k8",i,s)
l.N$e1=n
s==19&&(l.N$R2="Dominant 7th (Sus. 4th)")
e.N$T8(l)}
s(0)
s(1)
s(3)
s(2)
e.N$89()
s(4)
s(5)
s(6)
s(14)
s(8)
s(7)
e.N$89()
s(15)
s(16)
e.N$89()
s(17)
s(18)
s(19)
e.defaultValue=[0,1,3,2,4,5,6,7,8]
this.N$89()
this.N$N8(e)}{let e=new c(t.n,"N$S8",x)
e.title="Inversions"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$N8(e)}{this.N$89()
let e=new c(t.n,"N$S8",v)
e.title="Question Mode"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$89()
e.N$T8(new h(t.n,"N$k8","Quality Only",0))
e.N$59.N$U8="Select the correct accidentals for the specified quality.  The lowest note may not be modified."
e.N$89()
e.N$T8(new h(t.n,"N$k8","Root and Quality",1))
e.N$T8(new h(t.n,"N$k8","Root and Symbol",2))
e.N$59.N$U8="Select the correct accidentals for the specified chord.  All notes may be modified."
this.N$N8(e)}{let e=new c(t.n,"N$S8",M)
e.title="Difficulty"
e.type=0
e.N$z2=0
e.defaultValue=1
e.N$T8(new h(t.n,"N$k8","Level 1",1))
e.N$T8(new h(t.n,"N$k8","Level 2",2))
e.N$T8(new h(t.n,"N$k8","Level 3",3))
e.N$T8(new h(t.n,"N$k8","Level 4",4))
this.N$89()
this.N$N8(e)}{let e=new c(t.n,"N$S8",Q)
e.title="Leniency"
e.N$z2=0
e.type=0
e.defaultValue=0
e.N$89()
e.N$T8(new h(t.n,"N$k8","Lenient",2))
e.N$59.N$U8="Allow answers with unneeded or duplicated accidentals."
e.N$89()
e.N$T8(new h(t.n,"N$k8","Naturals Only",1))
e.N$59.N$U8="Only allow unneeded naturals."
e.N$89()
e.N$T8(new h(t.n,"N$k8","Strict",0))
e.N$59.N$U8="Disallow answers with unneeded or duplicated accidentals."
this.N$N8(e)}this.N$89()
this.N$Z8(12)}}t.$.N$Dot=k
function A(e,s,i,n){return new l(t.n,"N$0G",e,s,i,n)}function I(e,s,i,l,r,$){let N=new n(t.n,"N$AQ",r)
let a=A(e,s,i,l)
return a.N$9G(N.N$OQ,true,$)}class Z extends e{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Hot",["N$Ctt",this.#bi,"N$Ott",this.#xi,"N$gZ",this.#G,"N$Rtt",this.#vi,"N$r4",this.#Mi,"N$ztt",this.#Qi,"N$Htt",this.#ki,"N$jtt",this.#Ai,"N$bZ",this.#L,"label",this.#Qt,"N$Itt",this.#Ii,"N$Ltt",this.#Zi,"range",this.#Wt,"selectedIndex",this.#Zt,"N$Dtt",this.#Di])}#Mi=0
#Wt=null
#bi=0
#Zi=0
#xi=false
#Di=false
#ki=false
#Ai=false
#G=0
#L=0
#Qt=null
#Zt=0
#Ii=[]
#vi=[]
#Qi=[]
static get N$U6(){return k}get N$p7(){return 1}get N$d7(){return 3}N$t7(){let t=r.N$yY(this.#Ii,this.#vi)
let e=r.N$yY(this.#Ii,this.#Qi)
let i=this.N$T6.N$n8(Q)
let n=s.N$v2(e,t,this.#G,this.#L,i)
this.N$E7(n,this.#Mi,null)}N$S7(t){if(t!=0){this.#Ai=true
this.N$Xtt()}}N$B3(){this.#Qi=this.#vi.slice(0)
this.N$Xtt()}N$V3(){let t=this.N$T6
let e=t.N$c2
let s=t.range
let i=t.N$i4
let l=t.N$n8(b)
let r=t.N$n8(x)
let $=t.N$n8(M)
let N=t.N$n8(v)
let a=0
let h
let u
let c=[]
let f=l.some(t=>n.N$DQ(t)==4)
h=r&&f?[0,1,2,3]:r?[0,1,2]:[0]
if($==1){u=[-100]
a=1}else if($==2){u=[-1,0,1]
a=1}else if($==3){u=[-1,0,1]
a=2}else if($==4){u=[-2,-1,0,1,2]
a=2}let g=f?6:r?5:4
s.N$Z(g,12)&&c.push(14)
let d=s.N$Y()
this.N$y7={[p]:e,[y]:d,[w]:i,[m]:l,[T]:h,[S]:u}
this.#Zi=N
this.#bi=a
this.#Wt=s
this.#Di=r
this.#xi=false
t.N$X3=o.N$jet(c)}N$G3(){let t=this.N$T6
this.#Mi=t.N$r4
this.#Mi==2&&this.N$N7(2)}N$P7(e,i,n){let l=e[p]
let r=e[w]
let $=e[S]
let a=e[y]
let h=e[m]
let u=e[T]
let c=i?i[y]:0
let f=i?i[m]:0
if(i&&a==c&&h==f){if(n>.5){let e=this.N$T6
this.#xi=true
e.N$J3||(e.N$X3=[new o(t.n,"N$Ct",7)])}if(!this.#xi)return false}if(!N.N$cZ(u,h))return false
let g=I(l,r,$,a,h,u)
let d=true
d&&!s.N$47(g,r,this.#bi)&&(d=false)
d&&!s.N$e2(g,l,this.#Wt)&&(d=false)
return d}N$Xtt(){let e=this.N$B6==0
this.#Ai&&(e=false)
let s=new f
s.N$gZ=this.#G
s.N$bZ=this.#L
s.N$r5=this.#Wt
s.N$s5=2
s.N$n5=16
e&&(s.N$EZ=3)
let i=[]
for(let e=0;e<this.#Ii.length;e++){let s=this.#Ii[e]
let n=this.#Qi[e]
i.push(new r(t.n,"N$bY",s,n))}let n=this.#Zt
let l=this.#Ii[this.#Zt]
let N=this.#Qi[this.#Zt]
let a=this.#Zt==0&&this.#Zi==0
let h=null
a&&(h=this.#ki?"This note cannot\nbe modified.":"Select a note to modify.")
let u=new g(t.n,"N$G5",i)
u.label=this.#Qt
u.selectedIndex=e?n:-1
s.N$q5(u)
let o=$.N$DY(l,this.#G)
let c
c=this.#bi==0?0:this.#bi==1?1:2
this.N$u3(2020,{["accidental-type"]:N,["accidental-layout"]:c,["position"]:l,["immutable-label"]:h,["ax-label"]:"Selected Note",["ax-value"]:o})
this.N$O7(s)}N$k3(t){let e=t[p]
let s=t[w]
let i=t[S]
let n=t[y]
let l=t[m]
let r=t[T]
let N=A(e,s,i,n)
let a=I(e,s,i,n,l,r)
let h=[]
let u=[]
let o=[]
a.forEach((t,i)=>{let n=t.N$1G(e)
let l=t.N$6G(s)
h.push(n)
u.push(l)
i==0?o.push(l):o.push(-100)})
let c=null
let f=null
if(this.#Zi==2){c=$.N$eZ(N.tag,l)
f=$.N$NY(N.tag,0)+" "+$.N$8Y(l)}else if(this.#Zi==1){c=$.N$TY(N.tag,0)+" "+$.N$9Y(l)
f=$.N$NY(N.tag,0)+" "+$.N$8Y(l)}else{c=$.N$9Y(l)
f=$.N$8Y(l)}let g=new d
g.N$T5=c
g.N$N5=f
this.#G=e
this.#L=s
this.#Ii=h
this.#vi=u
this.#Qi=o
this.#Qt=g
this.#Zt=0
this.#ki=false
this.#Ai=false
this.N$T7()
this.N$Xtt()}N$Vtt(t){let e=t["accidental-type"]
let s=t["delta"]
let i=t["position"]
if(e!==void 0){let t=this.#Zt==0&&this.#Zi==0
if(t)return
this.#Qi[this.#Zt]=e}else if(s!==void 0){this.#Zt+=s
this.#Zt<0?this.#Zt=0:this.#Zt>=this.#Ii.length&&(this.#Zt=this.#Ii.length-1)
this.#Zt!=0&&(this.#ki=true)}else if(i!==void 0){let t=this.#Ii.indexOf(i)
t>=0&&(this.#Zt=t)
t>0&&(this.#ki=true)}this.N$Xtt()}N$Jtt(t){let e=t["position"]
if(e!==void 0){let t=1/0
let s=this.#Zt
for(let i=0,n=this.#Ii.length;i<n;i++){let n=Math.abs(this.#Ii[i]-e)
if(n<t){t=n
s=i}}if(s!=this.#Zt){this.#Zt=s
this.N$Xtt()}}}N$m7(t,e){t==3015?this.N$Vtt(e):t==3016?this.N$Jtt(e):super.N$m7(t,e)}N$w7(e){let s=e[p]
let n=e[w]
let l=e[S]
let r=e[y]
let $=e[m]
let N=e[T]
let a=I(s,n,l,r,$,N)
let h=new i(t.n,"N$xt",2)
for(let t of a)h.N$Mt(t.N$0,0,1)
return h}}t.$.N$Pot=Z})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=t.$.N$pn,l=t.$.N$lit,r=(t.$.N$jit,t.$.N$on),$=t.$.N$zit,N=t.$.N$Uit,a=t.$.N$4st,h=t.$.N$not,u=t.$.N$aot,o=(t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const c="Root"
const f="Chord"
const g="PlayMode"
const d="Inversion"
const p="Chords"
const w="Inversions"
const y="PlayMode"
class m extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Chord Ear Training"}static get N$t8(){let t=new u
t.N$Y4("ear-chord")
t.N$net(p,[0,1,2,3,4,5,6,7,8,14,15,16,17,18,19])
t.N$24(w)
t.N$net(y,[0,1,2,3,4])
t.N$ret("Speed",[1e3,750,500,333,250,125])
t.N$24("AllowChange")
t.N$84()
t.N$44()
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$j4=function(t,e){e.length<=7&&e.splice(2,0,0)}
return t}get prefix(){return"ear-chord"}N$49(){{let e=new o(t.n,"N$S8",p)
e.title="Chords"
e.type=1
e.N$z2=1
let s=[]
let i=function(i,n){let l=$.N$9Y(i)
let r=$.N$8Y(i)
let N=new h(t.n,"N$k8",l,i)
N.N$e1=r
i==19&&(N.N$R2="Dominant 7th (Sus. 4th)")
n&&s.push(i)
e.N$T8(N)}
i(0,true)
i(1,true)
i(3,true)
i(2,true)
e.N$89()
i(4,true)
i(5,true)
i(6,true)
i(14,false)
i(8,true)
i(7,true)
e.N$89()
i(15,false)
i(16,false)
e.N$89()
i(17,false)
i(18,false)
i(19,false)
e.defaultValue=s
this.N$N8(e)}{let e=new o(t.n,"N$S8",w)
e.title="Inversions"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new o(t.n,"N$S8",y)
e.title="Play Mode"
e.type=1
e.defaultValue=[0]
let s=function(s,i,n){let l=new h(t.n,"N$x8",null,"chord-playmode:"+s,s)
l.N$e1=i
l.N$U2=n||i
l.height=61
e.N$T8(l)}
s(0,"Harmonic",null)
s(1,"Ascending",null)
s(2,"Descending",null)
s(3,"Ascending Harmonic","Asc. Harmonic")
s(4,"Descending Harmonic","Desc. Harmonic")
this.N$89()
this.N$N8(e)}{this.N$Z8(17)
this.N$89()
this.N$Z8(7)
this.N$Z8(8)
this.N$89()
this.N$Z8(13)
let t=this.N$18(13)
t.defaultValue=0}for(let t of this.N$68(8))t.N$Qet="Range determines the available pitches for all notes of the chord."}}t.$.N$Bot=m
class T extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Fot",["N$r4",this.#Mi,"N$Ktt",this.#Fi,"range",this.#Wt,"N$Dtt",this.#Di])}#Mi=0
#Wt=null
#Fi=0
#Di=false
static get N$U6(){return m}N$Gtt(e){if(this.#Di){let s=new l(t.n,"N$AQ",this.#Fi)
let i=new l(t.n,"N$AQ",e)
if(s.N$PQ(i))return true}return e==this.#Fi}N$w7(s){let l=s[c]
let r=s[f]
let $=s[d]
let N=s[g]
let a=this.N$T6
let h=this.#Wt
e.assert(h)
let u=i.N$t2(l,r,$,h)
u.length
let o=0
let p=new n(t.n,"N$xt",a.N$d8)
let w=a.N$o4
function y(t){u.length
let e=u.slice(0)
t==1&&e.reverse()
for(let s=0,i=e.length;s<i;s++){p.N$Mt(e[s],o,w)
t!=2&&(o+=w)}}if(N===0)y(2)
else if(N==1)y(0)
else if(N==2)y(1)
else if(N==3){y(0)
y(2)}else if(N==4){y(1)
y(2)}return p}get N$p7(){return 4}get N$d7(){return 1}N$n7(t){let e=this.N$Gtt(t)
this.N$E7(e,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let e=this.N$T6
let s=e.N$d8
let n=e.N$n8(y)
let l=e.N$n8(p)
let $=e.N$n8(w)
let N=$?[0,1,2,3]:[0]
let a=i.N$n2(s,e.N$t4)
let h=new r(t.n,"N$J",a.N$z,a.N$X-7)
let u=h.N$Y()
this.N$y7={[c]:u,[f]:l,[g]:n,[d]:N}
this.#Wt=h
this.#Di=$}N$G3(){let t=this.N$T6
let e=t.N$n8(p)
let s=t.N$d8
this.#Mi=t.N$r4
this.N$N7(s)
let i=[]
let n=e.includes(17)
let l=e.includes(18)
let r=e.includes(19)
for(let t of[0,1,3,2,4,5,6,14,8,7,15,16,17,18,19]){let s=$.N$9Y(t)
let l=$.N$2Y(t)
let N=$.N$4Y(t)
let a=$.N$8Y(t)
t!=18||n||r||(s=a="Suspended")
i.push({title:s,short:l,symbol:N,ax:a,tag:t,active:e.includes(t)})}let N=[[0,1],[3,2],[4,5],[6,14],[8,7],[15,16]]
let a=[[0,1,3,2],[4,5,6,14],[8,7,15,16],[17,18,19]]
if(n||l||r){let t=[17,18]
r&&t.push(19)
N.push(t)}this.N$C7(i,0,{["default"]:N,["landscape"]:a})}N$P7(t,e,s){let i=t[c]
let n=t[f]
let l=t[d]
if(e){let t=e[c]
let s=e[f]
if(i==t&&n==s)return false}if(!N.N$cZ(l,n))return false
return true}N$k3(t){this.#Fi=t[f]
this.N$T7()
this.N$x7(this.N$k6)}}t.$.N$jot=T})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$zst,s=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),i=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),n=t.$.N$lit,l=(t.$.N$jit,t.$.N$Tit,t.$.N$Nit,t.$.N$Cit),r=(t.$.N$on,t.$.N$zit),$=t.$.N$Uit,N=t.$.N$4st,a=t.$.N$not,h=t.$.N$aot,u=t.$.N$Zst,o=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),c=(t.$.N$yot,t.$.N$bot,t.$.N$rst),f=t.$.N$sst
const g="Clef"
const d="KeySignature"
const p="StaffPosition"
const w="Chord"
const y="Inversion"
const m="Accidental"
const T="NoteValue"
const S="Chords"
const b="Inversions"
class x extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Chord Identification"}static get N$t8(){let t=new h
t.N$Y4("chord")
t.N$Z4()
t.N$54()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$net(S,[0,1,3,2,4,5,6,7,8,14])
t.N$24(b)
t.N$ret("Difficulty",[1,2,3,4,5])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$net(S,[15,16,17,18,19])
t.N$iet()
t.N$set()
t.N$oet()
t.N$net("NoteValue",[0,1,2])
return t}get prefix(){return"chord"}N$49(){this.N$Z8(1)
this.N$89()
this.N$Z8(3)
this.N$89()
this.N$Z8(15)
this.N$89()
{let e=new o(t.n,"N$S8",S)
e.title="Chords"
e.type=1
e.N$z2=1
let s=function(s){let i=r.N$9Y(s)
let n=r.N$8Y(s)
let l=new a(t.n,"N$k8",i,s)
l.N$e1=n
s==19&&(l.N$R2="Dominant 7th (Sus. 4th)")
e.N$T8(l)}
s(0)
s(1)
s(3)
s(2)
e.N$89()
s(4)
s(5)
s(6)
s(14)
s(8)
s(7)
e.N$89()
s(15)
s(16)
e.N$89()
s(17)
s(18)
s(19)
e.defaultValue=[0,1,3,2,4,5,6,7,8]
this.N$89()
this.N$N8(e)}{let e=new o(t.n,"N$S8",b)
e.title="Inversions"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$N8(e)}this.N$89()
this.N$Z8(16)
this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)}}t.$.N$Iot=x
function v(e,s,i,r,$,N){let a=new n(t.n,"N$AQ",$)
let h=new l(t.n,"N$0G",e,s,i,r)
return h.N$9G(a.N$OQ,true,N)}class M extends e{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Rot",["N$Ctt",this.#bi,"N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"range",this.#Wt,"N$Dtt",this.#Di])}#Mi=0
#Fi=0
#Wt=null
#bi=0
#xi=false
#Di=false
static get N$U6(){return x}N$Gtt(e){if(this.#Di){let s=new n(t.n,"N$AQ",this.#Fi)
let i=new n(t.n,"N$AQ",e)
if(s.N$PQ(i))return true}return e==this.#Fi}get N$p7(){return 1}get N$d7(){return 1}N$n7(t){let e=this.N$Gtt(t)
this.N$E7(e,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let t=this.N$T6
let e=t.N$c2
let s=t.range
let i=t.N$i4
let l=t.N$n8(S)
let r=t.N$n8(b)
let $=t.N$s4
let N=t.N$e4
let a=0
let h
let o
let c=[]
let f=l.some(t=>n.N$DQ(t)==4)
h=r&&f?[0,1,2,3]:r?[0,1,2]:[0]
if($==1){o=[-100]
a=0}else if($==2){o=[-100]
a=1}else if($==3){o=[-1,0,1]
a=1}else if($==4){o=[-1,0,1]
a=2}else{o=[-2,-1,0,1,2]
a=2}let x=f?6:r?5:4
s?.N$Z(x,12)&&c.push(14)
let v=s.N$Y()
this.N$y7={[g]:e,[p]:v,[d]:i,[w]:l,[y]:h,[m]:o,[T]:N}
this.#bi=a
this.#Wt=s
this.#Di=r
this.#xi=false
t.N$X3=u.N$jet(c)}N$G3(){let t=this.N$T6
let e=t.N$n8(S)
this.#Mi=t.N$r4
this.#Mi==2&&this.N$N7(2)
let s=[]
for(let t of[0,1,3,2,4,5,6,14,8,7,15,16,17,18,19]){let i=r.N$9Y(t)
let n=r.N$2Y(t)
let l=r.N$8Y(t)
let $=r.N$4Y(t)
s.push({title:i,short:n,symbol:$,ax:l,tag:t,active:e.includes(t)})}let i=e.includes(17)||e.includes(18)||e.includes(19)||e.includes(14)||e.includes(15)||e.includes(16)
let n=i?[[0,1,3,2],[4,5,6,14],[8,7,15,16],[17,18,19]]:[[0,1],[3,2],[4,5,6],[8,7]]
let l=i?[[0,1,3,2,17,18,19],[4,5,6,14,8,7,15,16]]:[[0,1,3,2],[4,5,6,8,7]]
this.N$C7(s,1,{["default"]:n,["landscape"]:l})}N$P7(e,i,n){let l=e[g]
let r=e[d]
let N=e[m]
let a=e[p]
let h=e[w]
let o=e[y]
let c=i?i[p]:0
let f=i?i[w]:0
if(i&&a==c&&h==f){if(n>.5){let e=this.N$T6
this.#xi=true
e.N$J3||(e.N$X3=[new u(t.n,"N$Ct",7)])}if(!this.#xi)return false}if(!$.N$cZ(o,h))return false
let T=v(l,r,N,a,h,o)
let S=true
S&&!s.N$47(T,r,this.#bi)&&(S=false)
S&&!s.N$e2(T,l,this.#Wt)&&(S=false)
return S}N$k3(e){let s=e[g]
let i=e[d]
let n=e[m]
let l=e[p]
let r=e[w]
let $=e[y]
let N=e[T]
let a=new c
a.N$gZ=s
a.N$bZ=i
a.N$n5=15.5
a.N$r5=this.#Wt
let h=new f(t.n,"N$R5",v(s,i,n,l,r,$))
h.N$J5=N
a.N$q5(h)
this.#Fi=r
this.N$T7()
this.N$O7(a)}N$w7(e){let s=e[g]
let n=e[d]
let l=e[m]
let r=e[p]
let $=e[w]
let N=e[y]
let a=v(s,n,l,r,$,N)
let h=new i(t.n,"N$xt",2)
for(let t of a)h.N$Mt(t.N$0,0,1)
return h}}t.$.N$qot=M})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$Fst),n=(t.$.N$Uot,t.$.N$Ust,t.$.N$pn),l=t.$.N$lit,r=(t.$.N$jit,t.$.N$yit),$=(t.$.N$wit,t.$.N$an,t.$.N$Cit),N=(t.$.N$Fit,t.$.N$zit),a=t.$.N$4st,h=t.$.N$not,u=t.$.N$aot,o=(t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const c="Root"
const f="Chord"
const g="Positions"
const d="LeftHand"
const p="Fret"
const w="Chords"
const y="Difficulty"
const m="Labels"
class T extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Fretboard Chord Identification"}static get N$t8(){let t=new u
t.N$Y4("fretboard-chord")
t.N$64()
t.N$34()
t.N$74()
t.N$24(d)
t.N$net(p,[0,1,2,3,4,5,6,7,8,9,10,11,12])
t.N$net(w,[0,1,2,3,4,5,6,7,8,14,15,16,17,18,19])
t.N$ret(y,[1,2,3])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(m,[0,1,2,3,4,5,6,7])
t.N$net(p,[13,14,15,16,17])
t.N$iet()
t.N$set()
t.N$oet()
return t}get prefix(){return"fretboard-chord"}N$49(){this.N$Z8(9)
this.N$Z8(10)
{let e=new o(t.n,"N$S8",d)
e.title="Left Hand"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new o(t.n,"N$S8",p)
let s=function(s,i,n){let l=new h(t.n,"N$k8",i,s)
l.N$R2=n
e.N$T8(l)}
e.title="Fret Positions"
e.type=1
e.N$z2=1
s(0,"Open","Open")
s(1,"Fret 1","1")
s(2,"Fret 2","2")
s(3,"Fret 3","3")
s(4,"Fret 4","4")
s(5,"Fret 5","5")
s(6,"Fret 6","6")
s(7,"Fret 7","7")
s(8,"Fret 8","8")
s(9,"Fret 9","9")
s(10,"Fret 10","10")
s(11,"Fret 11","11")
s(12,"Fret 12","12")
s(13,"Fret 13","13")
s(14,"Fret 14","14")
s(15,"Fret 15","15")
s(16,"Fret 16","16")
s(17,"Fret 17","17")
e.defaultValue=[0,1,2,3,4,5]
this.N$89()
this.N$N8(e)}this.N$Z8(11)
{let e=new o(t.n,"N$S8",m)
e.title="Labels"
e.type=7
e.defaultValue=3
e.N$T8(new h(t.n,"N$k8","Frets",1))
e.N$T8(new h(t.n,"N$k8","Strings",2))
e.N$T8(new h(t.n,"N$k8","Markers",4))
e.N$z2=5
e.N$W2=t=>{let s=e.value
return["None","Frets","Strings","Frets & Strings","Markers","Frets & Markers","Strings & Markers","All"][s]||""}
this.N$N8(e)}{let e=new o(t.n,"N$S8",w)
e.title="Chords"
e.type=1
e.N$z2=1
let s=function(s){let i=N.N$9Y(s)
let n=N.N$8Y(s)
let l=new h(t.n,"N$k8",i,s)
l.N$e1=n
s==19&&(l.N$R2="Dominant 7th (Sus. 4th)")
e.N$T8(l)}
s(0)
s(1)
s(3)
s(2)
e.N$89()
s(4)
s(5)
s(6)
s(14)
s(8)
s(7)
e.N$89()
s(15)
s(16)
e.N$89()
s(18)
s(19)
e.defaultValue=[0,1,3,2,4,5,6,7,8]
this.N$89()
this.N$N8(e)}{let e=new o(t.n,"N$S8",y)
e.title="Difficulty"
e.type=0
e.N$z2=0
let s=new h(t.n,"N$k8","Level 1",1)
let i=new h(t.n,"N$k8","Level 2",2)
let n=new h(t.n,"N$k8","Level 3",3)
s.N$V8="All positions"
i.N$V8="Nearby positions"
n.N$V8="Random"
e.N$T8(s)
e.N$T8(i)
e.N$T8(n)
e.defaultValue=2
this.N$89()
this.N$N8(e)}this.N$89()
this.N$Z8(12)}}t.$.N$zot=T
class S extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Xot",["N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$Ytt",this.#Gi,"N$wG",this.#y])}#Mi=0
#y=null
#Gi=0
#Fi=0
static get N$U6(){return T}N$Gtt(e){let s=new l(t.n,"N$AQ",this.#Fi)
let i=new l(t.n,"N$AQ",e)
return s.N$PQ(i)}N$0tt(t){let s
{let i=e.sample(t)
s=e.sample(i)
t=e.without(t,i)}let i=null
{let e=s.N$0Q
let n=s.N$5Q
let l=1/0
let r=1
for(let e=0,s=t.length;e<s;e++)r*=t[e].length
for(let s=0;s<r;s++){let r=[]
let $=s
let N=0
let a=[]
a[e]=true
for(let s=0,i=t.length;s<i;s++){let i=t[s]
let l=i.length
let h=$%l
let u=i[h]
let o=u.N$0Q
if(a[o]){N=1/0
break}a[o]=true
let c=e-o
let f=n-u.N$5Q
N+=Math.sqrt(c*c+f*f)
r.push(u)
$=($-h)/l}if(N<l){l=N
i=r}}}i&&i.push(s)
return i}N$5tt(t){return e.map(t,t=>t[e.random(t.length-1)])}N$1tt(){let e=this.N$T6
let s=e.N$n8(p)
let n=e.N$n8(d)
let l=e.N$n8(m)
return new i(t.n,"N$51",e.N$K1,s,n,0,l)}N$6tt(e,s){let i=e.N$K1
let n=s[c]%12
let r=s[f]
let $=new l(t.n,"N$AQ",r).N$OQ
let a={}
let h={}
a[n]="1"
h[n]="Root"
for(let t of $){let e=t.N$OG+1
let s=t.N$DG
let i=(n+s)%12
a[i]=String(e)
h[i]=N.N$5Y(e)}for(let t of e.N$N1){let e=i.N$ZQ(t.position)%12
t.text=a[e]
t.N$e1=h[e]}}N$3tt(s,i){let n=s[c]
let N=s[f]
let a=new l(t.n,"N$AQ",N)
let h=new $(t.n,"N$ZG",n).N$2G(a.N$OQ)
let u=this.#y
e.assert(u)
let o=h.map(t=>u.N$LG(t.N$0))
if(o.some(t=>!t.length))return false
let d=null
d=this.#Gi==3?this.N$5tt(o):this.#Gi==2?this.N$0tt(o):o.flat()
if(!d)return false
d.sort(function(t,e){return t?.compare(e)})
let p=r.N$bG(d)
if(i){let t=i[g]
if(JSON.stringify(p)==JSON.stringify(t))return false}s[g]=p
return true}get N$p7(){return 3}get N$d7(){return 1}N$n7(t){let e=this.N$Gtt(t)
this.N$E7(e,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let t=this.N$T6
let e=t.N$n8(w)
let s=t.N$n8(y)
let i=t.N$n8(p)
t.N$K1
this.#y=t.N$K1.N$tG(i,false)
this.N$y7={[c]:12,[f]:e}
this.#Gi=s}N$G3(){let t=this.N$T6
let e=t.N$n8(w)
let s=t.N$r4
this.#Mi=s
s==2&&this.N$N7(5)
let i=[]
for(let t of[0,1,3,2,4,5,6,14,8,7,15,16,17,18,19]){let s=N.N$9Y(t)
let n=N.N$2Y(t)
let l=N.N$8Y(t)
let r=N.N$4Y(t)
i.push({title:s,short:n,symbol:r,ax:l,tag:t,active:e.includes(t)})}let n=e.includes(17)||e.includes(18)||e.includes(19)||e.includes(14)||e.includes(15)||e.includes(16)
let l=n?[[0,1,3,2],[4,5,6,14],[8,7,15,16],[17,18,19]]:[[0,1],[3,2],[4,5,6],[8,7]]
let r=n?[[0,1,3,2,17,18,19],[4,5,6,14,8,7,15,16]]:[[0,1,3,2],[4,5,6,8,7]]
this.N$C7(i,1,{["default"]:l,["landscape"]:r})}N$P7(t,e,s){let i=t[c]
let n=t[f]
if(e){let t=e[c]
let s=e[f]
if(i==t&&n==s)return false}return this.N$3tt(t,e)}N$k3(t){let s=t[g]
let i=r.N$yG(s)
this.#Fi=t[f]
let n=this.N$1tt()
e.each(i,t=>{n.N$11(t)})
n.N$Q1&4&&this.N$6tt(n,t)
this.N$T7()
this.N$D7(n)}get N$x3(){return 512}N$w7(s){let i=this.N$T6.N$K1
let l=r.N$yG(s[g])
let $=new n(t.n,"N$xt",5)
let N=[]
e.each(l,t=>{let s=i.N$ZQ(t)
if(!e.includes(N,s)){$.N$Mt(s,0,1)
N.push(s)}})
return $}}t.$.N$Wot=S})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=t.$.N$Fst,l=(t.$.N$Uot,t.$.N$Ust,t.$.N$pn),r=(t.$.N$hit,t.$.N$yit),$=(t.$.N$Fit,t.$.N$zit),N=t.$.N$4st,a=t.$.N$not,h=t.$.N$aot,u=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const o="LeftHand"
const c="Fret"
const f="Intervals"
const g="Placement"
const d="DistanceLimit"
const p="Labels"
const w="ButtonLayout"
const y="QuestionIndex"
class m extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Fretboard Interval Identification"}static get N$t8(){let t=new h
t.N$Y4("fretboard-interval")
t.N$64()
t.N$34()
t.N$74()
t.N$24(o)
t.N$net(c,[0,1,2,3,4,5,6,7,8,9,10,11,12])
t.N$net(f,[0,1,2,3,4,5,6,7,8,9,10,11,12])
t.N$uet((t,s,i)=>{let n=0
e.each(s[g],t=>{t==0?n|=4:t==1?n|=8:t==2&&(n|=16)})
n==4?n=0:n==8?n=1:n==28&&(n=2)
i.N$Let(n)},(t,e,s,i)=>{let n=s.N$j()
n===null&&(n=0)
let l=[];(n&4||n==0||n==2)&&l.push(0);(n&8||n==1||n==2)&&l.push(1);(n&16||n==2)&&l.push(2)
e[g]=l})
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(p,[0,1,2,3])
t.N$net(c,[13,14,15,16,17])
t.N$iet()
t.N$set()
t.N$oet()
t.N$24(w)
t.N$94(d)
return t}get prefix(){return"fretboard-interval"}N$49(){this.N$Z8(9)
this.N$Z8(10)
{let e=new u(t.n,"N$S8",o)
e.title="Left Hand"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new u(t.n,"N$S8",c)
let s=function(s,i,n){let l=new a(t.n,"N$k8",i,s)
l.N$R2=n
e.N$T8(l)}
e.title="Fret Positions"
e.type=1
e.N$z2=1
s(0,"Open","Open")
s(1,"Fret 1","1")
s(2,"Fret 2","2")
s(3,"Fret 3","3")
s(4,"Fret 4","4")
s(5,"Fret 5","5")
s(6,"Fret 6","6")
s(7,"Fret 7","7")
s(8,"Fret 8","8")
s(9,"Fret 9","9")
s(10,"Fret 10","10")
s(11,"Fret 11","11")
s(12,"Fret 12","12")
s(13,"Fret 13","13")
s(14,"Fret 14","14")
s(15,"Fret 15","15")
s(16,"Fret 16","16")
s(17,"Fret 17","17")
e.defaultValue=[0,1,2,3,4,5]
this.N$89()
this.N$N8(e)}this.N$Z8(11)
{let e=new u(t.n,"N$S8",p)
e.title="Labels"
e.type=7
e.defaultValue=3
e.N$T8(new a(t.n,"N$k8","Frets",1))
e.N$T8(new a(t.n,"N$k8","Strings",2))
e.N$z2=5
e.N$W2=t=>{let s=e.value
return["None","Frets","Strings","Frets & Strings"][s]||""}
this.N$N8(e)}{let e=new u(t.n,"N$S8",f)
let s=[]
let i=function(i){let n=$.N$3Y(i)
let l=$.N$7Y(i)
let r=new a(t.n,"N$k8",n,i)
r.N$e1=l
e.N$T8(r)
s.push(i)}
e.title="Intervals"
e.type=1
e.N$z2=1
i(0)
i(1)
i(2)
i(3)
i(4)
i(5)
i(6)
i(7)
i(8)
i(9)
i(10)
i(11)
i(12)
e.defaultValue=s
this.N$89()
this.N$N8(e)}{let e=new u(t.n,"N$S8",w)
e.title="Button Layout"
e.type=0
e.defaultValue=0
e.N$z2=0
e.N$89()
e.N$T8(new a(t.n,"N$k8","Default",0))
e.N$59.N$U8="Use more rows with wider buttons."
e.N$89()
e.N$T8(new a(t.n,"N$k8","Alternate",1))
e.N$59.N$U8="Use fewer rows grouped by interval quality."
this.N$N8(e)}this.N$89()
{let e=new u(t.n,"N$S8",g)
e.title="Placement"
e.type=1
e.N$z2=0
e.defaultValue=[2]
let s=new a(t.n,"N$k8","Same String",0)
let i=new a(t.n,"N$k8","Neighboring Strings",1)
let n=new a(t.n,"N$k8","Distant Strings",2)
e.N$89()
e.N$T8(s)
e.N$T8(i)
e.N$T8(n)
e.N$59.N$U8="Allow intervals to be placed on the same string, neighboring strings, or distant (nonadjacent) strings."
this.N$N8(e)}{let e=new u(t.n,"N$S8",d)
e.title="Distance Limit"
e.type=0
e.N$z2=0
e.defaultValue=3
e.N$89()
e.N$T8(new a(t.n,"N$k8","Same Fret",0))
e.N$89()
e.N$T8(new a(t.n,"N$k8","1 Fret",1))
e.N$T8(new a(t.n,"N$k8","2 Frets",2))
e.N$T8(new a(t.n,"N$k8","3 Frets",3))
e.N$T8(new a(t.n,"N$k8","4 Frets",4))
e.N$T8(new a(t.n,"N$k8","5 Frets",5))
e.N$89()
e.N$T8(new a(t.n,"N$k8","Off",31))
this.N$N8(e)}this.N$89()
this.N$Z8(12)}}t.$.N$Vot=m
class T extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Kot",["N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$K1",this.#se,"N$7tt",this.#Ci])}#Mi=0
#Ci=new Uint8Array
#se=null
#Fi=0
#xi=false
static get N$U6(){return m}N$9tt(e){this.#Ci
let s=e[y]*4
let i=this.#Ci[s+0]
let n=this.#Ci[s+1]
let l=this.#Ci[s+2]
let $=this.#Ci[s+3]
return[new r(t.n,"N$rG",i,n),new r(t.n,"N$rG",l,$)]}N$8tt(){let s=this.N$T6
let i=s.N$n8(c)
let l=s.N$n8(o)
let r=s.N$n8(p)
e.assert(this.#se)
return new n(t.n,"N$51",this.#se,i,l,0,r)}get N$p7(){return 3}get N$d7(){return 1}N$n7(t){this.N$E7(t==this.#Fi,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let t=this.N$T6
let s=t.N$n8(g)
let i=t.N$n8(d)
let n=t.N$n8(f)
let l=e.includes(s,0)
let r=e.includes(s,1)
let $=e.includes(s,2)
let N=t.N$K1
let a=N.N$2Q
let h=N.N$FQ
let u=t.N$n8(c)
let o=a.length
let p=u.length
let w=[]
let m=o*p
let T=m*(m+1)/2-m
let S=new Uint8Array(T*4)
let b=0
let x=[]
for(let t=0;t<o;t++){let s=a[t]
let i=h[s]
x[t]=e.map(u,t=>N.N$8Q(s,t)?i.N$HQ(t):255)}for(let t=0;t<o;t++){let s=a[t]
let N=x[t]
for(let h=t;h<o;h++){let o=a[h]
let c=x[h]
let f=o-s
if(!(f==0&&l||f==1&&r||f>=2&&$))continue
for(let l=0;l<p;l++){let r=u[l]
let $=f==0?l+1:0
for(;$<p;$++){if(t==h&&l==$)continue
let a=u[$]
let f=Math.abs(r-a)
if(f>i)continue
let g=N[l]
let d=c[$]
let p=Math.abs(g-d)
if(e.includes(n,p)){S[b++]=s
S[b++]=r
S[b++]=o
S[b++]=a}}}}}let v=Math.floor(b/4)
let M=v==1
v?M&&w.push(12):w.push(1)
this.N$y7={[y]:v}
this.#Ci=S
this.#se=N
this.#xi=M}N$G3(){let t=this.N$T6
let e=t.N$n8(f)
let s=t.N$n8(w)>0
let n=t.N$r4
this.#Mi=n
n==2&&this.N$N7(5)
let l=[]
for(let t=0;t<=13;t++){let n=$.N$1Y(t)
let r=$.N$6Y(t)
let N=$.N$7Y(t)
let a=i.N$o2(t)
s||t!==0&&t!=6&&t!=12||(r=$.N$3Y(t))
l.push({title:r,ax:N,symbol:n,tag:t,active:e.includes(t),shortcut:a})}let r,N
let a=e.includes(0)
let h=e.includes(12)
if(s){let t=[2,4,5,7,9,11]
let e=[1,3,null,6,8,10]
if(a){t.unshift(0)
e.unshift(null)}if(h){t.push(12)
e.push(null)}r=N=[t,e]}else{r=[[1,2,3,4],[5,6,7],[8,9,10,11]];(h||a)&&r.push([0,12])
N=[[0,1,2,3,4,5,6],[7,8,9,10,11,12,13]]}this.N$C7(l,1,{["default"]:r,["landscape"]:N})}N$P7(t,e,s){let i=this.N$9tt(t)
let n=i[0]
let l=i[1]
if(n.N$e(l))return false
if(!this.#se)return false
if(!this.#se.N$eG(n))return false
if(!this.#se.N$eG(l))return false
if(e){let t=this.N$9tt(e)
let s=t[0]
let i=t[1]
if(n.N$e(s)&&l.N$e(i)||n.N$e(i)&&l.N$e(s))return false}return true}N$k3(t){let s=this.N$9tt(t)
let i=s[0]
let n=s[1]
e.assert(this.#se)
let l=this.#se.N$ZQ(i)
let r=this.#se.N$ZQ(n)
this.#Fi=Math.abs(l-r)
this.N$T7()
let $=this.N$8tt()
$.N$11(i)
$.N$11(n)
this.N$D7($)}N$w7(s){let i=this.N$9tt(s)
e.assert(this.#se)
let n=this.#se.N$ZQ(i[0])
let r=this.#se.N$ZQ(i[1])
let $=new l(t.n,"N$xt",5)
$.N$Mt(n,0,1)
$.N$Mt(r,0,1)
return $}}t.$.N$Jot=T})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=t.$.N$Fst,l=(t.$.N$Uot,t.$.N$Ust,t.$.N$pn),r=(t.$.N$hit,t.$.N$yit),$=(t.$.N$an,t.$.N$Cit),N=(t.$.N$Fit,t.$.N$Ait,t.$.N$zit),a=t.$.N$4st,h=t.$.N$not,u=t.$.N$aot,o=t.$.N$Zst,c=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const f="LeftHand"
const g="Labels"
const d="Fret"
const p="UsesNoteFilter"
const w="QuestionIndex"
class y extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Fretboard Note Identification"}static get N$t8(){let t=new u
let s=e.without(i.N$97,66)
t.N$Y4("fretboard")
t.N$64()
t.N$34()
t.N$74()
t.N$24(f)
t.N$net(d,[0,1,2,3,4,5,6,7,8,9,10,11,12])
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(g,[0,1,2,3])
t.N$net(d,[13,14,15,16,17])
t.N$iet()
t.N$set()
t.N$oet()
t.N$uet((t,i,n)=>{let l=i[p]
let r=i["Note"]
let $=l&&e.includes(r,66)
n.N$Let((l?16:0)|($?8:0))
l&&n.N$ket(s,r)},(t,e,i,n)=>{let l=i.N$j()
l===null&&(l=0)
let r=(l&16)>0
let $=(l&8)>0
let N=[]
if(r){N=i.N$wet(s)
$&&N.push(66)}e[p]=r?1:0
e["Note"]=N})
t.N$j4=(t,e)=>{if(e.length<=6){let t=e[0]
t==3?e.splice(1,0,0,0,0,0,0,0,0,31,3):t===0||t==7?e.splice(1,0,0,0,0,0,0,0,31,1):t==6?e.splice(0,1,0,0,0,0,0,0,18,31,1):t==4||t==9?e.splice(1,0,0,0,0,0,0,31):t!=1&&t!=2&&t!=5&&t!=8||e.splice(1,0,0,0,0,0,15)}}
return t}get prefix(){return"fretboard"}N$49(){this.N$Z8(9)
this.N$Z8(10)
{let e=new c(t.n,"N$S8",f)
e.title="Left Hand"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new c(t.n,"N$S8",d)
let s=function(s,i,n){let l=new h(t.n,"N$k8",i,s)
l.N$R2=n
e.N$T8(l)}
e.title="Fret Positions"
e.type=1
e.N$z2=1
s(0,"Open","Open")
s(1,"Fret 1","1")
s(2,"Fret 2","2")
s(3,"Fret 3","3")
s(4,"Fret 4","4")
s(5,"Fret 5","5")
s(6,"Fret 6","6")
s(7,"Fret 7","7")
s(8,"Fret 8","8")
s(9,"Fret 9","9")
s(10,"Fret 10","10")
s(11,"Fret 11","11")
s(12,"Fret 12","12")
s(13,"Fret 13","13")
s(14,"Fret 14","14")
s(15,"Fret 15","15")
s(16,"Fret 16","16")
s(17,"Fret 17","17")
e.defaultValue=[0,1,2,3,4,5]
this.N$89()
this.N$N8(e)
this.N$Z8(11)}{let e=new c(t.n,"N$S8",g)
e.title="Labels"
e.type=7
e.defaultValue=3
e.N$T8(new h(t.n,"N$k8","Frets",1))
e.N$T8(new h(t.n,"N$k8","Strings",2))
e.N$z2=5
e.N$W2=t=>{let s=e.value
return["None","Frets","Strings","Frets & Strings"][s]||""}
this.N$N8(e)}this.N$89()
this.N$Z8(6)
{let e=new c(t.n,"N$S8",p)
e.title="Note Filter"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)
this.N$Z8(18)
this.N$18(18).defaultValue=i.N$97}this.N$89()
this.N$Z8(12)}N$4tt(){let t=this.N$G2("Note")
let e=this.N$n8(p)
t.N$Q2=!e}N$l8(t){t.key==p&&this.N$4tt()}}t.$.N$Qot=y
class m extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Yot",["N$ent",this.#Vi,"N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$K1",this.#se,"N$E5",this.#Gt,"N$7tt",this.#Ci])}#Mi=0
#Gt=0
#Ci=new Uint8Array
#se=null
#Fi=0
#Vi=[]
#xi=false
static get N$U6(){return y}N$1tt(){let s=this.N$T6
let i=s.N$n8(d)
let l=s.N$n8(f)
let r=s.N$n8(g)
e.assert(this.#se)
return new n(t.n,"N$51",this.#se,i,l,this.#Gt,r)}get N$p7(){return 3}get N$d7(){return 1}N$n7(e){let s=new $(t.n,"N$GG",e,4)
let i=s.N$0%12==this.#Fi
this.N$E7(i,this.#Mi,[e])}N$B3(){let e=[]
for(let s of this.#Vi){let i=new $(t.n,"N$GG",s,4)
i.N$0%12==this.#Fi&&e.push(s)}this.N$L7(e)}N$V3(){let s=this.N$T6
let n=s.N$K1
let l=s.N$n8(d)
let r=n.N$2Q
let N=n.N$FQ
let a=s.N$n8(p)?s.N$n8("Note"):e.without(i.N$97,26,66,4,34)
let h=a.map(e=>new $(t.n,"N$GG",e,4).N$0%12)
let u=[]
for(let t=0;t<12;t++)u[t]=h.includes(t)
let c=[]
let f=new Uint8Array(r.length*l.length*2)
let g=0
e.each(r,t=>{let s=N[t].N$4Q
e.each(l,e=>{let i=n.N$1Q(t,e)
if(e>=s&&u[i%12]){f[g++]=t
f[g++]=e}})})
let y=Math.floor(g/2)
let m=y==1
y?m&&c.push(12):c.push(1)
this.N$y7={[w]:y}
this.#Ci=f
this.#se=n
this.#Vi=a
this.#xi=m
s.N$X3=o.N$jet(c)}N$G3(){let t=[]
let e=this.N$T6
let s=e.N$E5
let n=e.N$r4
this.#Mi=n
this.#Gt=s
n==2&&this.N$N7(5)
for(let e of i.N$97)t.push({title:N.N$TY(e,s),ax:N.N$NY(e,s),tag:e,active:this.#Vi.includes(e),shortcut:i.N$i2(e)})
let l=i.N$87(s,this.#Vi)
this.N$C7(t,0,{["default"]:l})}N$P7(t,e,s){let i=t[w]
if(e){let t=e[w]
if(i==t&&!this.#xi)return false}return true}N$k3(s){let i=s[w]*2
e.assert(i<this.#Ci.length)
e.assert(this.#se)
let n=this.#Ci[i+0]
let l=this.#Ci[i+1]
let $=new r(t.n,"N$rG",n,l)
let N=this.#se.N$1Q(n,l)
this.#Fi=N%12
this.N$T7()
let a=this.N$1tt()
a.N$11($)
this.N$D7(a)}N$w7(s){let i=s[w]*2
e.assert(i<this.#Ci.length)
e.assert(this.#se)
let n=this.#Ci[i+0]
let r=this.#Ci[i+1]
let $=this.#se.N$1Q(n,r)
let N=new l(t.n,"N$xt",5)
N.N$Mt($,0,1)
return N}}t.$.N$Got=m})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=t.$.N$Fst,l=(t.$.N$Uot,t.$.N$qst),r=(t.$.N$Ust,t.$.N$pn),$=t.$.N$yit,N=(t.$.N$wit,t.$.N$an,t.$.N$Cit),a=(t.$.N$Fit,t.$.N$Oit),h=(t.$.N$Zot,t.$.N$qit,t.$.N$zit),u=(t.$.N$0ot,t.$.N$4st),o=t.$.N$not,c=t.$.N$aot,f=t.$.N$Zst,g=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const d="LeftHand"
const p="Labels"
const w="Fret"
const y="Scale"
const m="Filter"
const T="PairIndex"
const S="Positions"
let b=new Map
function x(t){let e=b.get(t)
if(!e){e=a.N$cY(t,0)
b.set(t,e)}return e}class v extends u{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Fretboard Scale Identification"}static get N$t8(){let t=new c
let e=i.N$97
let s=[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7]
t.N$Y4("fretboard-scale")
t.N$64()
t.N$34()
t.N$74()
t.N$24(d)
t.N$net(w,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17])
t.N$net(y,[0,10,11,12,20,21,22,23,24,25,26])
t.N$uet(function(t,i,n){if(i[m]==1){n.N$rnt(true)
n.N$ket(e,i["Note"])}else{n.N$rnt(false)
n.N$ket(s,i["KeySignature"])}},function(t,i,n,l){if(n.N$B()){i[m]=1
i["Note"]=n.N$wet(e)}else{i[m]=0
i["KeySignature"]=n.N$wet(s)}})
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(p,[0,1,2,3,4,5,6,7])
t.N$iet()
t.N$set()
t.N$oet()
return t}get prefix(){return"fretboard-scale"}N$49(){this.N$Z8(9)
this.N$Z8(10)
{let e=new g(t.n,"N$S8",d)
e.title="Left Hand"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new o(t.n,"N$AQ",0))
e.N$T8(new o(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new g(t.n,"N$S8",w)
let s=function(s,i,n){let l=new o(t.n,"N$k8",i,s)
l.N$R2=n
e.N$T8(l)}
e.title="Fret Positions"
e.type=1
e.N$z2=1
s(0,"Open","Open")
s(1,"Fret 1","1")
s(2,"Fret 2","2")
s(3,"Fret 3","3")
s(4,"Fret 4","4")
s(5,"Fret 5","5")
s(6,"Fret 6","6")
s(7,"Fret 7","7")
s(8,"Fret 8","8")
s(9,"Fret 9","9")
s(10,"Fret 10","10")
s(11,"Fret 11","11")
s(12,"Fret 12","12")
s(13,"Fret 13","13")
s(14,"Fret 14","14")
s(15,"Fret 15","15")
s(16,"Fret 16","16")
s(17,"Fret 17","17")
e.defaultValue=[0,1,2,3,4,5]
this.N$89()
this.N$N8(e)
this.N$Z8(11)}{let e=new g(t.n,"N$S8",p)
e.title="Labels"
e.type=7
e.defaultValue=3
e.N$T8(new o(t.n,"N$k8","Frets",1))
e.N$T8(new o(t.n,"N$k8","Strings",2))
e.N$T8(new o(t.n,"N$k8","Markers",4))
e.N$z2=5
e.N$W2=t=>{let s=e.value
return["None","Frets","Strings","Frets & Strings","Markers","Frets & Markers","Strings & Markers","All"][s]||""}
this.N$N8(e)}function e(e){let s=h.N$BY(e)
return new o(t.n,"N$k8",s,e)}{let s=new g(t.n,"N$S8",y)
s.title="Scales"
s.type=1
s.N$z2=1
s.defaultValue=[0,10,11,12]
s.N$T8(e(0))
s.N$T8(e(10))
s.N$T8(e(11))
s.N$T8(e(12))
s.N$89()
s.N$T8(e(20))
s.N$T8(e(21))
s.N$T8(e(22))
s.N$T8(e(23))
s.N$T8(e(24))
s.N$T8(e(25))
s.N$T8(e(26))
this.N$89()
this.N$N8(s)}{let e=new g(t.n,"N$S8",m)
e.title="Filter"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$T8(new o(t.n,"N$k8","By Key Signature",0))
e.N$T8(new o(t.n,"N$k8","By Tonic",1))
this.N$89()
this.N$N8(e)}this.N$Z8(15)
this.N$18(15).defaultValue=[-3,-2,-1,0,1,2,3]
this.N$Z8(18)
this.N$18(18).title="Tonics"
this.N$89()
this.N$Z8(12)}N$l8(t){let e=t.key
if(e==m){let t=this.N$n8(m)==0
this.N$G2("KeySignature").N$Q2=!t
this.N$G2("Note").N$Q2=t}}}t.$.N$5ot=v
class M extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$6ot",["N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$wG",this.#y,"N$int",this.#Li])}#Mi=0
#y=null
#Li=[]
#Fi=0
static get N$U6(){return v}N$ont(){return[0,10,11,12,20,21,22,23,24,25,26]}N$1tt(){let e=this.N$T6
let s=e.N$n8(w)
let i=e.N$n8(d)
let l=e.N$n8(p)
return new n(t.n,"N$51",e.N$K1,s,i,0,l)}N$unt(t){let s=t[T]
let i=this.#Li[s]
e.assert(i)
let n=i.N$nnt
let l=i.s
return e.map(x(l),t=>n+t)}N$3tt(t,s){const i=(t,s,i)=>{let n=i[0]-s[0]
let l=i[1]-s[1]
let r=e.clamp(((t[0]-s[0])*n+(t[1]-s[1])*l)/(n*n+l*l),0,1)
return Math.hypot(t[0]-s[0]+r*n,t[1]-s[1]+r*l)}
let n=this.#y
if(!n)return false
let l=e.map(this.N$unt(t),t=>{let e=n.N$LG(t)
return $.N$bG(e)})
let r=e.sample(e.first(l))
let N=e.sample(e.last(l))
t[S]=e.map(l,t=>{let s=1/0
let n=null
e.each(t,t=>{let e=i(t,r,N)
if(e<s){s=e
n=t}})
return n})
return true}get N$p7(){return 3}get N$d7(){return 1}N$n7(t){let e=a.N$aY(t,this.#Fi)
this.N$E7(e,this.#Mi,[t])}N$B3(){let t=[]
e.each(this.N$ont(),e=>{a.N$aY(e,this.#Fi)&&t.push(e)})
this.N$L7(t)}N$V3(){let s=this.N$T6
let n=s.N$n8(w)
let l=s.N$n8(y)
let r=s.N$K1.N$tG(n,true)
let $=null
let h=[]
let u=[]
{let n=s.N$i4
let r=s.N$u4
let h=s.N$n8(m)
let u=i.N$p2(l,h,n,r)
let o=new Map
e.each(u,e=>{let s=a.N$oY(e.scale)
let i=new N(t.n,"N$GG",e.N$27,0).N$0%12
o.set(i+","+s,{s,N$nnt:i})})
$=Array.from(o.values())}{let t=r.N$TG
let s=e.last(t)
let i=t.filter(t=>t<=s-12)
i=i.filter(s=>e.includes(t,s+12))
e.each(i,s=>{e.each($,i=>{let n=i.N$nnt
let l=i.s
n==s%12&&e.every(x(l),i=>e.includes(t,s+i))&&h.push({N$nnt:s,s:l})})})}h.length==1?u.push(11):h.length==0&&u.push(2)
this.#y=r
this.#Li=h
this.N$y7={[T]:h.length}
s.N$X3=f.N$jet(u)}N$G3(){let t=this.N$T6
let e=t.N$n8(y)
let s=t.N$r4
s==2&&this.N$N7(5)
this.#Mi=s
let i=[]
let n=false
let l=false
let r=false
for(let t of e)t==0||t==10?n=true:t==11||t==12?l=true:r=true
for(let t of this.N$ont()){let s=h.N$BY(t)
i.push({title:s,tag:t,active:e.includes(t)})}let $=null
let N=null
if(!n||l||r){let t=[]
n&&t.push([0,10])
l&&t.push([11,12])
if(r){t.push([20,21,22,23])
t.push([24,25,26])}$=t}else{$=[[0],[10]]
N=[[0,10]]}this.N$C7(i,0,{["default"]:$,["landscape"]:N})}N$P7(t,e,s){if(this.#Li.length==0)return false
let i=t[T]
if(e){let t=e[T]
if(i==t)return false}return this.N$3tt(t,e)}N$k3(s){this.N$T6.N$K1
let i=s[T]
let n=this.#Li[i]
e.assert(n)
let r=n.s
let N=$.N$yG(s[S])
let a=this.N$1tt()
let h=0
e.each(N,e=>{let s=new l(t.n,"N$61",e,h)
let i=String(h+1)
s.text=i
s.N$e1="Degree "+i
a.N$U1(s)
h++})
this.#Fi=r
this.N$T7()
this.N$D7(a)}N$w7(s){let i=this.N$T6.N$K1
let n=$.N$yG(s[S])
let l=new r(t.n,"N$xt",5)
e.each(n,t=>{let e=i.N$ZQ(t)
l.N$Ot(e,.33)})
return l}}t.$.N$1ot=M})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$Cot,t.$.N$kot,t.$.N$5st),n=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),l=(t.$.N$Tit,t.$.N$fit),r=(t.$.N$Lit,t.$.N$Nit,t.$.N$Cit),$=(t.$.N$nst,t.$.N$on,t.$.N$Dit),N=(t.$.N$Rit,t.$.N$zit),a=t.$.N$4st,h=t.$.N$not,u=t.$.N$aot,o=t.$.N$Zst,c=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),f=(t.$.N$yot,t.$.N$bot,t.$.N$Aot,t.$.N$rst),g=t.$.N$sst,d=(t.$.N$Oot,t.$.N$ust)
t.$.N$Mot
const p="Clef"
const w="KeySignature"
const y="StaffPosition"
const m="AnswerTag"
const T="Accidental"
const S="DisplayMode"
const b="Direction"
const x="NoteValue"
const v="RequireQuality"
const M="Intervals"
const Q="DisplayMode"
const k="DirectionMode"
const A="CompoundMode"
const I="GenericIntervals"
const Z="ResetAnswer"
const D="Leniency"
class F extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Interval Construction"}static get N$t8(){let t=new u
let s=[26,36,46,56,66,76,86,25,35,45,55,65,75,85,24,34,64,74,23,33,44,54,63,73,84]
let i=[2,3,4,5,6,7,8,9,10,11,12,13,14,15]
let n=[1,2,3,4,5]
t.N$Y4("interval-construction")
t.N$Z4()
t.N$54()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$uet((t,e,l)=>{if(e[v]){let t=e[M]
let i=e[A]
let r=e["Difficulty"]
l.N$rnt(true)
l.N$ket(s,t)
l.N$rnt(i)
l.N$Cet(n,r)}else{let t=e[I]
l.N$rnt(false)
l.N$ket(i,t)}},(t,l,r,$)=>{if(r.N$B()){l[v]=true
l[M]=r.N$wet(s)
l[A]=r.N$B()
let t=r.N$bet(n)
e.isNumber(t)&&(l["Difficulty"]=t)}else{l[v]=false
l[I]=r.N$wet(i)}})
t.N$uet((t,e,s)=>{let i=e[Q]
let n=e[k]
s.N$Let((i<<2)+n)},(t,e,s,i)=>{let n=s.N$j()
n===null&&(n=0)
e[Q]=n>>2&3
e[k]=n&3})
t.N$24(Z)
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$ret(D,[0,1,2])
t.N$net("NoteValue",[0,1,2])
return t}get prefix(){return"interval-construction"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(3)
this.N$89()
this.N$Z8(15)
this.N$89()
{let e=new c(t.n,"N$S8",S)
e.title="Display Mode"
e.type=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$k8","Harmonic",0))
e.N$T8(new h(t.n,"N$k8","Melodic",1))
e.N$T8(new h(t.n,"N$k8","Both",2))
this.N$N8(e)}{let e=new c(t.n,"N$S8",k)
e.title="Direction"
e.type=0
e.defaultValue=0
let s=new h(t.n,"N$k8","Ascending Only",0)
s.N$U2="Ascending"
e.N$T8(s)
let i=new h(t.n,"N$k8","Descending Only",1)
i.N$U2="Descending"
e.N$T8(i)
e.N$T8(new h(t.n,"N$k8","Both",2))
e.N$59.N$U8="Direction is applicable to melodic intervals."
this.N$N8(e)}{let e=new c(t.n,"N$S8",v)
e.title="Require Quality"
e.N$z2=3
e.type=0
e.defaultValue=1
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)
this.N$59.N$U8="Require both the interval quality and type."}this.N$89()
{let e=[[2,9],[3,10],[4,11],[5,12],[6,13],[7,14],[8,15]]
let s=new c(t.n,"N$S8",I)
s.title="Intervals"
s.type=1
s.N$z2=1
for(let i of e.flat()){let e=N.N$0Y(i)
let n=N.N$5Y(i)
let l=new h(t.n,"N$k8",e,i)
l.N$e1=n
l.height=61
s.N$T8(l)}s.N$59.N$W8=e
s.defaultValue=[2,3,4,5,6,7,8]
this.N$N8(s)}{let e=[[23,24,25,26],[33,34,35,36],[44,null,45,46],[54,null,55,56],[63,64,65,66],[73,74,75,76],[84,null,85,86]]
let s=new c(t.n,"N$S8",M)
let i=[]
s.title="Intervals"
s.type=1
s.N$z2=1
for(let n of e.flat()){if(n===null)continue
let e=N.N$JY(n)
let l=N.N$QY(n)
let r=new h(t.n,"N$k8",e,n)
r.N$e1=l
r.height=61
s.N$T8(r)
i.push(n)}s.N$59.N$W8=e
s.defaultValue=i
this.N$N8(s)}{let e=new c(t.n,"N$S8",A)
e.title="Compound Mode"
e.type=0
e.N$z2=3
e.defaultValue=0
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$N8(e)}this.N$89()
this.N$Z8(16)
{let e=new c(t.n,"N$S8",D)
e.title="Leniency"
e.N$z2=0
e.type=0
e.defaultValue=0
e.N$89()
e.N$T8(new h(t.n,"N$k8","Lenient",2))
e.N$59.N$U8="Allow answers with unneeded or duplicated accidentals."
e.N$89()
e.N$T8(new h(t.n,"N$k8","Naturals Only",1))
e.N$59.N$U8="Only allow unneeded naturals."
e.N$89()
e.N$T8(new h(t.n,"N$k8","Strict",0))
e.N$59.N$U8="Disallow answers with unneeded or duplicated accidentals."
this.N$N8(e)}this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)
{let e=new c(t.n,"N$S8",Z)
e.title="Reset Answer"
e.N$z2=3
e.type=0
e.defaultValue=1
e.N$T8(new h(t.n,"N$AQ",0))
e.N$T8(new h(t.n,"N$AQ",1))
this.N$N8(e)}}N$4tt(){let t=this.N$G2(M)
let e=this.N$G2(I)
let s=this.N$G2(D)
let i=this.N$18(16)
let n=this.N$G2(A)
let l=this.N$n8(v)
t.N$Q2=!l
i.N$Q2=!l
s.N$Q2=!l
n.N$Q2=!l
e.N$Q2=l}N$ant(){let t=this.N$G2(M)
let e=this.N$n8(A)
for(let s of t.N$V2){let t=s.tag
let i=t
e&&(i=l.N$HG(t))
s.text=N.N$JY(i)
s.N$e1=N.N$QY(i)
s.N$R2=N.N$JY(i)}}N$l8(t){let e=t.key
e==v?this.N$4tt():e==A&&this.N$ant()}}t.$.N$3ot=F
class G extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$2ot",["N$Ctt",this.#bi,"N$Ott",this.#xi,"N$gnt",this.#Yi,"N$gZ",this.#G,"N$r4",this.#Mi,"N$bnt",this.#Ri,"N$Ktt",this.#Fi,"N$xnt",this.#Pi,"N$Ent",this.#Oi,"N$vnt",this.#zi,"N$jtt",this.#Ai,"N$bZ",this.#L,"label",this.#Qt,"N$pnt",this.#qi,"N$J5",this.#kt,"range",this.#Wt,"N$cnt",this.#Ui,"N$fnt",this.#ji])}#Mi=0
#Wt=null
#Fi=0
#bi=0
#ji=false
#Ui=false
#qi=false
#xi=false
#Ai=false
#zi=0
#G=0
#L=0
#Qt=null
#kt=0
#Yi=null
#Ri=null
#Oi=0
#Pi=0
static get N$U6(){return F}N$Nnt(e){let s=e[p]
let i=e[w]
let n=e[T]
let $=e[y]
let N=e[b]
let a=e[m]
let h=N==0
let u=new r(t.n,"N$0G",s,i,n,$)
let o
if(this.#Ui){let e=new l(t.n,"N$AQ",a)
o=u.N$7G(e,h)}else{let e
e=h?$+(a-1):$-(a-1)
o=new r(t.n,"N$5G",s,i,e)}return[u,o]}get N$p7(){return 1}get N$d7(){return 3}N$t7(){e.assert(this.#Ri)
let s=new $(t.n,"N$bY",this.#Oi,this.#Pi)
let n=this.N$T6.N$n8(D)
let l=i.N$d2(s,this.#Ri,this.#G,this.#L,n)
this.N$E7(l,this.#Mi,null)}N$S7(t){if(t!=0){this.#Ai=true
this.N$Xtt()}}N$B3(){e.assert(this.#Ri)
this.#Oi=this.#Ri.position
this.#Pi=this.#Ri.N$mY
this.N$Xtt()}N$V3(){let s=this.N$T6
let i=s.N$c2
let n=s.range
let r=s.N$s4
let $=s.N$i4
let N=s.N$e4
let a=s.N$n8(v)
let h=s.N$n8(A)
let u=s.N$n8(k)
let c=s.N$n8(Q)
let f=0
let g=0
let d
let Z
let D=[]
if(a){d=s.N$n8(M)
h&&(d=d.map(t=>l.N$HG(t)))
if(r==1){Z=[-100]
g=0}else if(r==2){Z=[-100]
g=1}else if(r==3){Z=[-1,0,1]
g=1}else if(r==4){Z=[-1,0,1]
g=2}else{Z=[-2,-1,0,1,2]
g=2}e.each(d,e=>{let s=new l(t.n,"N$AQ",e)
let i=s.type
i>f&&(f=i)})}else{d=s.N$n8(I)
e.each(d,t=>{t>f&&(f=t)})
Z=[-100]}n.N$Z(f-1,12)&&D.push(14)
let F=n.N$Y()
let G=u==2?[0,1]:[u||0]
let C=c==2?[0,1]:[c||0]
this.N$y7={[m]:d,[p]:i,[w]:$,[y]:F,[b]:G,[S]:C,[T]:Z,[x]:N}
this.#Pi=-100
n.includes(this.#Oi)||(this.#Oi=n.minimum)
this.#Ui=a
this.#bi=g
this.#Wt=n
this.#qi=u!=0
this.#xi=F.length==f&&d.length==1
this.#xi&&D.push(6)
s.N$X3=o.N$jet(D)}N$G3(){let t=this.N$T6.N$r4
this.#Mi=t
t==2&&this.N$N7(2)}N$Xtt(){e.assert(this.#Yi)
let s=this.N$B6==0
this.#Ai&&(s=false)
let i=new f
i.N$gZ=this.#G
i.N$bZ=this.#L
i.N$r5=this.#Wt
i.N$n5=15.5
s&&(i.N$EZ=2)
let n=false
let l=this.#Yi
let r=l.position
let a=this.#Oi
let h=this.#Pi
a!=r&&(this.#ji=true)
if(this.#zi==0){let e=[l]
if(a==r){this.#ji&&e.push(new $(t.n,"N$bY",a,-100))
n=true}else e.push(new $(t.n,"N$bY",a,h))
let N=new g(t.n,"N$G5",e)
N.label=this.#Qt
N.N$J5=this.#kt
s&&(N.selectedIndex=1)
i.N$q5(N)
i.N$s5=2}else{let e=new $(t.n,"N$bY",a,h)
let s=new g(t.n,"N$G5",[l])
let n=new g(t.n,"N$G5",[e])
s.N$J5=this.#kt
n.N$J5=this.#kt
i.N$q5(s)
i.N$q5(n)
i.N$s5=3
i.N$p5=this.#Qt}let u=N.N$DY(a,this.#G)
let o
o=this.#bi==0?0:this.#bi==1?1:2
this.N$u3(2020,{["accidental-type"]:h,["accidental-layout"]:o,["position"]:a,["immutable-label"]:n?" ":null,["ax-label"]:"Position",["ax-value"]:u})
this.N$O7(i)}N$P7(e,s,n){let l=e[p]
let r=e[w]
let $=e[y]
let N=s?s[y]:0
if(s&&$==N&&!this.#xi){if(n>.5){this.#xi=true
this.N$T6.N$J3||(this.N$T6.N$X3=[new o(t.n,"N$Ct",6)])}if(s[m]==e[m])return false}let a=this.N$Nnt(e)
let h=true
h&&this.#Ui&&!i.N$47(a,r,this.#bi)&&(h=false)
h&&!i.N$e2(a,l,this.#Wt)&&(h=false)
return h}N$k3(s){let i=s[m]
let n=s[p]
let l=s[w]
let r=s[b]
let a=s[S]
let h=s[x]
let u=null
let o=null
if(this.#Ui){u=N.N$JY(i)
o=N.N$QY(i)}else{u=N.N$0Y(i)
o=N.N$5Y(i)}let c=this.N$Nnt(s)
if(this.#qi)if(r==0){u="{{up}} "+u
o="Ascending "+o}else if(r==1){u="{{down}} "+u
o="Descending "+o}let f=c.map(e=>new $(t.n,"N$bY",e.N$1G(n),e.N$6G(l)))
let g=new d
g.N$T5=u
g.N$N5=o
this.#G=n
this.#L=l
this.#Qt=g
this.#zi=a
this.#kt=h
this.#Yi=e.first(f)
this.#Ri=e.last(f)
this.#Fi=i
this.#Ai=false
let y=this.N$T6
{let t=y.N$n8(Q)
this.#ji=t!=0}if(y.N$n8(Z)){this.#Oi=this.#Yi.position
this.#Pi=-100}this.N$T7()
this.N$Xtt()}N$Vtt(t){e.assert(this.#Wt)
let s=t["accidental-type"]
let i=t["delta"]
let n=t["position"]
if(s!==void 0)this.#Pi=s
else if(i!==void 0){let t=this.#Oi+i
this.#Oi=this.#Wt.clamp(t)}else n!==void 0&&(this.#Oi=this.#Wt.clamp(n))
this.N$Xtt()}N$Jtt(t){e.assert(this.#Wt)
let s=t["position"]
if(s!==void 0){let t=Math.round(s)
this.#Oi=this.#Wt.clamp(t)}this.N$Xtt()}N$m7(t,e){t==3015?this.N$Vtt(e):t==3016?this.N$Jtt(e):super.N$m7(t,e)}N$w7(e){let s=e[S]
let i=this.N$Nnt(e)
let l=new n(t.n,"N$xt",2)
if(s==0)for(let t of i)l.N$Mt(t.N$0,0,1)
else if(s==1)for(let t of i)l.N$Ot(t.N$0,.5)
return l}}t.$.N$7ot=G})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=t.$.N$pn,l=t.$.N$on,r=t.$.N$zit,$=t.$.N$4st,N=t.$.N$not,a=t.$.N$aot,h=t.$.N$Zst,u=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const o="Intervals"
const c="PlayMode"
const f="RangeMode"
const g="QuestionIndex"
function d(t){return t==2?"Range determines the available pitches for the starting note of the interval.":"Range determines the available pitches for both notes of the interval."}class p extends ${constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Interval Ear Training"}static get N$t8(){let e=new a
function s(e,s){return new l(t.n,"N$J",e,s).N$Y()}e.N$Y4("ear-interval")
e.N$net(o,s(0,14))
e.N$net(c,s(0,4))
e.N$ret("Speed",[1e3,750,500,333,250,125])
e.N$ret(f,[0,0,2])
e.N$84()
e.N$44()
e.N$ret("CorrectAnswerStyle",[0,1,2,3])
e.N$net(o,s(15,24))
e.N$iet()
e.N$set()
e.N$oet()
return e}get prefix(){return"ear-interval"}N$49(){{let e=new u(t.n,"N$S8",o)
e.title="Intervals"
e.type=1
e.N$z2=1
let s=[]
let i=function(i){let n=r.N$3Y(i)
let l=r.N$7Y(i)
let $=new N(t.n,"N$k8",n,i)
$.N$e1=l
i<13&&s.push(i)
e.N$T8($)}
i(0)
i(1)
i(2)
i(3)
i(4)
i(5)
i(6)
i(7)
i(8)
i(9)
i(10)
i(11)
i(12)
e.N$89()
i(13)
i(14)
i(15)
i(16)
i(17)
i(18)
i(19)
i(20)
i(21)
i(22)
i(23)
i(24)
e.defaultValue=s
this.N$N8(e)}{let e=new u(t.n,"N$S8",c)
e.title="Play Mode"
e.type=1
e.defaultValue=[0]
let s=function(s,i,n){let l=new N(t.n,"N$x8",null,"interval-playmode:"+s,s)
l.N$e1=i
l.N$U2=n||i
l.height=61
e.N$T8(l)}
s(0,"Ascending",null)
s(1,"Descending",null)
s(2,"Harmonic",null)
s(3,"Ascending Harmonic","Asc. Harmonic")
s(4,"Descending Harmonic","Desc. Harmonic")
this.N$89()
this.N$N8(e)}this.N$Z8(17)
this.N$89()
this.N$Z8(7)
this.N$Z8(8)
{let e=new u(t.n,"N$S8",f)
e.title="Range Mode"
e.type=0
e.defaultValue=0
e.N$89()
e.N$T8(new N(t.n,"N$k8","Starting Note",2))
e.N$59.N$U8=d(2)
e.N$89()
e.N$T8(new N(t.n,"N$k8","Both Notes",0))
e.N$59.N$U8=d(0)
this.N$N8(e)}this.N$89()
this.N$Z8(13)
this.N$18(13).defaultValue=0
this.N$Cnt()}N$Cnt(){let t=this.N$n8(f)
let e=d(t)
for(let t of this.N$68(8))t.N$Qet=e}N$l8(t){t.key==f&&this.N$Cnt()}}t.$.N$9ot=p
class w extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$4ot",["N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$7tt",this.#Ci])}#Mi=0
#Fi=0
#xi=false
#Ci=new Uint8Array
static get N$U6(){return p}get N$p7(){return 4}get N$d7(){return 1}N$n7(t){this.N$E7(t==this.#Fi,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let s=this.N$T6
let n=s.N$d8
let r=s.N$n8(c)
let $=s.N$n8(o)
let N=s.N$n8(f)
let a=[]
let u=e.includes(r,0)
let d=e.includes(r,1)
let p=e.includes(r,3)
let w=e.includes(r,4)
let y=e.includes(r,2)
let m=i.N$n2(n,s.N$t4)
let T=m.minimum
let S=m.maximum
let b=m.size
let x=new Uint8Array(b*$.length*r.length*3)
let v=0
function M(t,e,s){x[v++]=t
x[v++]=e
x[v++]=s}if(N==2){let e=Math.max(...$)
let s=new l(t.n,"N$J",m.minimum-e,m.maximum+e)
let r=i.N$n2(n,s)
let N=r.minimum
let a=r.maximum
for(let t of $){for(let e=T;e<=S;e++){let s=e+t
if(s>a)continue
u&&M(e,s,0)
if(e!=s){p&&M(e,s,3)
y&&M(e,s,2)}}for(let e=S;e>=T;e--){let s=e-t
if(s<N)continue
d&&M(e,s,1)
e!=s&&w&&M(e,s,4)}}}else for(let t of $)for(let e=T;e<=S-t;e++){let s=e+t
u&&M(e,s,0)
d&&M(s,e,1)
if(e!=s){p&&M(e,s,3)
w&&M(s,e,4)
y&&M(e,s,2)}}let Q=Math.floor(v/3)
let k=Q==1
Q?k&&a.push(6):a.push(1)
this.N$y7={[g]:Q}
this.#Ci=x
this.#xi=k
s.N$X3=h.N$jet(a)}N$G3(){let t=this.N$T6
let e=t.N$n8(o)
let s=t.N$d8
this.#Mi=t.N$r4
this.N$N7(s)
let i=e.some(t=>t<12)
let n=e.some(t=>t>12)
n||i||(i=true)
let l=[]
let $=["1","Down 2","2","Down 3","3","4","Down 5","5","Down 6","6","Down 7","7","8","Down 9","9","Down 0","0","1","Down 2","2","Down 3","3","Down 4","4","5"]
let N=i?0:12
let a=n?24:12
for(let t=N;t<=a;t++){let s=r.N$3Y(t)
let N=r.N$6Y(t)
let a=r.N$7Y(t)
let h=$[t]
i&&n&&(h=null)
l.push({title:s,ax:a,symbol:N,tag:t,active:e.includes(t),shortcut:h})}let h=null
let u=null
if(i&&n){h=[[null,0,null,null],[1,2,13,14],[3,4,15,16],[null,5,null,17],[6,7,18,19],[8,9,20,21],[10,11,22,23],[null,12,null,24]]
u=[[1,2,3,4,13,14,15,16],[5,6,7,17,18,19],[8,9,10,11,20,21,22,23],[0,12,24]]}else if(i){h=[[null,0],[1,2],[3,4],[null,5],[6,7],[8,9],[10,11],[null,12]]
u=[[1,2,3,4],[5,6,7],[8,9,10,11],[0,12]]}else if(n){h=[[null,12],[13,14],[15,16],[null,17],[18,19],[20,21],[22,23],[null,24]]
u=[[13,14,15,16],[17,18,19],[20,21,22,23],[12,24]]}this.N$C7(l,0,{["default"]:h,["landscape"]:u})}N$P7(t,e,s){let i=t[g]
if(e){let t=e[g]
if(!this.#xi&&i==t)return false}return true}N$w7(e){let s=e[g]*3
let i=this.#Ci[s+0]
let l=this.#Ci[s+1]
let r=this.#Ci[s+2]
let $=this.N$T6
let N=$.N$d8
let a=$.N$o4
let h=0
let u=a
let o=a*2
let c=new n(t.n,"N$xt",N)
if(r==0||r==1){c.N$Mt(i,h,a)
c.N$Mt(l,u,a)}else if(r==2){c.N$Mt(i,h,a)
c.N$Mt(l,h,a)}else if(r==3||r==4){c.N$Mt(i,h,a)
c.N$Mt(l,u,a)
c.N$Mt(i,o,a)
c.N$Mt(l,o,a)}return c}N$k3(t){let e=t[g]*3
let s=this.#Ci[e+0]
let i=this.#Ci[e+1]
this.N$T7()
this.N$x7(this.N$k6)
this.#Fi=Math.abs(s-i)}}t.$.N$8ot=w})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),l=t.$.N$fit,r=(t.$.N$Lit,t.$.N$Cit),$=(t.$.N$on,t.$.N$zit),N=t.$.N$4st,a=t.$.N$not,h=t.$.N$aot,u=t.$.N$Zst,o=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),c=(t.$.N$yot,t.$.N$bot,t.$.N$rst),f=t.$.N$sst
const g="Clef"
const d="KeySignature"
const p="StaffPosition"
const w="AnswerTag"
const y="Accidental"
const m="DisplayMode"
const T="Direction"
const S="NoteValue"
const b="RequireQuality"
const x="Intervals"
const v="CompoundMode"
const M="GenericIntervals"
class Q extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Interval Identification"}static get N$t8(){let t=new h
function e(t,e,s){let i=e[m]
let n=e[T]
s.N$Let((i<<2)+n)}function s(t,e,s,i){let n=s.N$j()
n===null&&(n=0)
e[m]=n>>2&3
e[T]=n&3}t.N$Y4("interval")
t.N$Z4()
t.N$54()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$net(x,[26,36,46,56,66,76,86,25,35,45,55,65,75,85,24,34,64,74,23,33,44,54,63,73,84])
t.N$ret("Difficulty",[1,2,3,4,5])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$24(v)
t.N$iet()
t.N$set()
t.N$oet()
t.N$uet(e,s)
t.N$net("NoteValue",[0,1,2])
t.N$Y4("generic-interval")
t.N$Z4()
t.N$54()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$net(M,[2,3,4,5,6,7,8,9,10,11])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$net(M,[12,13,14,15])
t.N$iet()
t.N$set()
t.N$oet()
t.N$uet(e,s)
t.N$net("NoteValue",[0,1,2])
t.N$j4=function(t,e){if(t=="generic-interval"&&e.length<=4){e.splice(0,0,1)
e.splice(3,0,0,4,0)}}
t.N$R4=function(t,e){let s=t!="generic-interval"
e[b]=s}
return t}get prefix(){return this.N$n8(b)?"interval":"generic-interval"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(3)
this.N$89()
this.N$Z8(15)
this.N$89()
{let e=new o(t.n,"N$S8",m)
e.title="Display Mode"
e.type=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$k8","Harmonic",0))
e.N$T8(new a(t.n,"N$k8","Melodic",1))
e.N$T8(new a(t.n,"N$k8","Both",2))
this.N$N8(e)}{let e=new o(t.n,"N$S8",T)
e.title="Direction"
e.type=0
e.defaultValue=0
let s=new a(t.n,"N$k8","Ascending Only",0)
s.N$U2="Ascending"
e.N$T8(s)
let i=new a(t.n,"N$k8","Descending Only",1)
i.N$U2="Descending"
e.N$T8(i)
e.N$T8(new a(t.n,"N$k8","Both",2))
e.N$59.N$U8="Direction is applicable to melodic intervals."
this.N$N8(e)}{let e=new o(t.n,"N$S8",b)
e.title="Require Quality"
e.N$z2=3
e.type=0
e.defaultValue=1
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)
this.N$59.N$U8="Require both the interval quality and type."}{let e=[[2,9],[3,10],[4,11],[5,12],[6,13],[7,14],[8,15]]
let s=new o(t.n,"N$S8",M)
s.title="Intervals"
s.type=1
s.N$z2=1
for(let i of e.flat()){let e=$.N$0Y(i)
let n=$.N$5Y(i)
let l=new a(t.n,"N$k8",e,i)
l.N$e1=n
l.height=61
s.N$T8(l)}s.N$59.N$W8=e
s.defaultValue=[2,3,4,5,6,7,8]
this.N$89()
this.N$N8(s)}{let e=[[23,24,25,26],[33,34,35,36],[44,null,45,46],[54,null,55,56],[63,64,65,66],[73,74,75,76],[84,null,85,86]]
let s=new o(t.n,"N$S8",x)
let i=[]
s.title="Intervals"
s.type=1
s.N$z2=1
for(let n of e.flat()){if(n===null)continue
let e=$.N$JY(n)
let l=$.N$QY(n)
let r=new a(t.n,"N$k8",e,n)
r.N$e1=l
r.height=61
s.N$T8(r)
i.push(n)}s.N$59.N$W8=e
s.defaultValue=i
this.N$89()
this.N$N8(s)}{let e=new o(t.n,"N$S8",v)
e.title="Compound Mode"
e.type=0
e.N$z2=3
e.defaultValue=0
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$N8(e)}this.N$89()
this.N$Z8(16)
this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)}N$4tt(){let t=this.N$G2(x)
let e=this.N$G2(M)
let s=this.N$18(16)
let i=this.N$G2(v)
let n=this.N$n8(b)
t.N$Q2=!n
s.N$Q2=!n
i.N$Q2=!n
e.N$Q2=n
let l=this.N$G2(T)
let r=this.N$n8(m)
l.N$Q2=r==0}N$ant(){let t=this.N$G2(x)
let e=this.N$n8(v)
for(let s of t.N$V2){let t=s.tag
let i=t
e&&(i=l.N$HG(t))
s.text=$.N$JY(i)
s.N$e1=$.N$QY(i)
s.N$R2=$.N$JY(i)}}N$l8(t){let e=t.key
e==b||e==m?this.N$4tt():e==v&&this.N$ant()}}t.$.N$eut=Q
class k extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$nut",["N$Ctt",this.#bi,"N$knt",this.#Ki,"N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$Mnt",this.#Ei,"N$Ant",this.#Hi,"range",this.#Wt,"N$cnt",this.#Ui])}#Mi=0
#Ki=[]
#Wt=null
#Fi=0
#bi=0
#Ui=false
#Hi=false
#Ei=false
#xi=false
static get N$U6(){return Q}N$Nnt(s){let i=s[g]
let n=s[d]
let $=s[y]
let N=s[p]
let a=s[w]
let h=s[T]
let u=s[m]
let o=new r(t.n,"N$0G",i,n,$,N)
let c=null
a!==void 0&&a!==null||this.N$Q6("!aT",e.inspect(s))
if(this.#Ui){let e=new l(t.n,"N$AQ",a)
c=o.N$3G(e)}else{let e=N+(a-1)
c=new r(t.n,"N$5G",i,n,e)}return u==1&&h==1?[c,o]:[o,c]}get N$p7(){return 1}get N$d7(){return 1}N$n7(t){let e=t==this.#Fi
this.N$E7(e,this.#Mi,[t])}N$m7(t,e){if(t==3008){let t=e["tag"]
let s=t==this.#Fi
this.N$E7(s,this.#Mi,[t])}else super.N$m7(t,e)}N$B3(){this.N$L7([this.#Fi])}N$V3(){let s=this.N$T6
let i=s.N$c2
let n=s.range
let r=s.N$s4
let $=s.N$i4
let N=s.N$n8(b)
let a=s.N$n8(v)
let h=s.N$n8(T)
let o=s.N$n8(m)
let c=s.N$e4
let f=0
let Q=0
let k=false
let A=false
let I
let Z
let D=[]
if(N){I=s.N$n8(x)
a&&(I=I.map(t=>l.N$HG(t)))
if(r==1){Z=[-100]
f=0}else if(r==2){Z=[-100]
f=1}else if(r==3){Z=[-1,0,1]
f=1}else if(r==4){Z=[-1,0,1]
f=2}else{Z=[-2,-1,0,1,2]
f=2}e.each(I,e=>{let s=new l(t.n,"N$AQ",e)
let i=s.type
i>Q&&(Q=i)})}else{I=s.N$n8(M)
e.each(I,t=>{t>Q&&(Q=t)
t>8?A=true:k=true})
Z=[-100]}n.N$Z(Q-1,12)&&D.push(14)
let F=n.N$Y()
let G=h==2?[0,1]:[h||0]
let C=o==2?[0,1]:[o||0]
this.N$y7={[w]:I,[g]:i,[d]:$,[p]:F,[y]:Z,[m]:C,[T]:G,[S]:c}
this.#Ki=I
this.#Ui=N
this.#bi=f
this.#Wt=n
this.#Hi=k
this.#Ei=A
this.#xi=F.length==Q&&I.length==1
this.#xi&&D.push(6)
s.N$X3=u.N$jet(D)}N$G3(){let t=this.N$T6
this.#Mi=t.N$r4
this.#Mi==2&&this.N$N7(2)
let e=[]
let s=null
let n=null
let l=new Set(this.#Ki)
const r=t=>t.some(t=>t!==null&&l.has(t))
const N=t=>{if(t===null)return null
let s=$.N$JY(t)
let n=$.N$QY(t)
let r=i.N$s2(t)
e.push({title:s,ax:n,tag:t,active:l.has(t),shortcut:r})
return t}
const a=t=>{let s=$.N$0Y(t)
$.N$5Y(t)
let i=[null,"1","2","3","4","5","6","7","8","9","0","Up 1","Up 2","Up 3","Up 4","Up 5"][t]
e.push({title:s,tag:t,active:this.#Ki.includes(t),shortcut:i})
return t}
if(this.#Ui){let e=t.N$n8(v)
let i=[e?96:26,e?106:36,e?116:46,e?126:56,e?136:66,e?146:76,e?156:86]
let l=[e?95:25,e?105:35,e?115:45,e?125:55,e?135:65,e?145:75,e?155:85]
let $=[e?94:24,e?104:34,null,null,e?134:64,e?144:74,null]
let a=[e?93:23,e?103:33,e?114:44,e?124:54,e?133:63,e?143:73,e?154:84]
let h=i.map(t=>N(t))
let u=l.map(t=>N(t))
let o=$.map(t=>N(t))
let c=a.map(t=>N(t))
s=[h,u,o,c]
n=[]
r(i)&&n.push(h)
r(l)&&n.push(u)
r($)&&n.push(o)
r(a)&&n.push(c)}else if(this.#Hi&&this.#Ei){s=[[a(2),a(3),a(4),a(5)],[a(6),a(7),null,a(8)],[a(9),a(10),a(11),a(12)],[a(13),a(14),null,a(15)]]
n=[[a(2),a(3),a(4),a(5),a(6),a(7),a(8)],[a(9),a(10),a(11),a(12),a(13),a(14),a(15)]]}else{let t=this.#Ei?7:0
s=[[a(t+2),a(t+3)],[a(t+4),a(t+5)],[a(t+6),a(t+7)],[null,a(t+8)]]
n=[[a(t+2),a(t+3),a(t+4),a(t+5)],[a(t+6),a(t+7),a(t+8)]]}this.N$C7(e,0,{["default"]:s,["landscape"]:n})}N$P7(e,s,n){let l=e[g]
let r=e[d]
let $=e[p]
let N=s?s[p]:0
if(s&&$==N&&!this.#xi){if(n>.5){this.#xi=true
this.N$T6.N$J3||(this.N$T6.N$X3=[new u(t.n,"N$Ct",6)])}if(e[w]==s[w])return false}let a=this.N$Nnt(e)
let h=true
h&&this.#Ui&&!i.N$47(a,r,this.#bi)&&(h=false)
h&&!i.N$e2(a,l,this.#Wt)&&(h=false)
return h}N$k3(s){let i=s[g]
let n=s[d]
let l=s[m]
s[T]
this.#Fi=s[w]
let r=new c
r.N$gZ=i
r.N$bZ=n
r.N$n5=15.5
r.N$r5=this.#Wt
let $=this.N$Nnt(s)
let N=s[S]
function a(e){let s=new f(t.n,"N$R5",e)
s.N$J5=N
return s}l==0?r.N$q5(a($)):e.each($,t=>{r.N$q5(a([t]))})
this.N$T7()
this.N$O7(r)}N$w7(e){let s=e[m]
let i=this.N$Nnt(e)
let l=new n(t.n,"N$xt",2)
if(s==0)for(let t of i)l.N$Mt(t.N$0,0,1)
else if(s==1)for(let t of i)l.N$Ot(t.N$0,.5)
return l}}t.$.N$tut=k})();(function(){"use strict"
const e=t.$.N$zst,s=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$kot,t.$.N$Tit,t.$.N$Nit,t.$.N$Fit,t.$.N$on),i=t.$.N$Oit,n=(t.$.N$qit,t.$.N$zit),l=t.$.N$4st,r=t.$.N$not,$=t.$.N$aot,N=t.$.N$Zst,a=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),h=(t.$.N$yot,t.$.N$bot,t.$.N$rst),u=t.$.N$sst,o=t.$.N$ust
t.$.N$pst
const c="Clef"
const f="KeySignature"
const g="Scales"
const d="ResetAnswer"
class p extends l{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Key Signature Construction"}static get N$t8(){let t=new $
t.N$Y4("keysig-construction")
t.N$Z4()
t.N$net(f,[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$net(g,[0,1,20,21,22,23,24,25,26])
t.N$24(d)
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])
return t}get prefix(){return"keysig-construction"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(15)
this.N$18(15).defaultValue=[-1,0,1,2,3,4,5]
{let e=new a(t.n,"N$S8",g)
e.title="Scales"
e.N$z2=1
e.type=1
e.defaultValue=[0]
e.N$T8(new r(t.n,"N$k8","Major",0))
e.N$T8(new r(t.n,"N$k8","Minor",1))
e.N$89()
e.N$T8(new r(t.n,"N$k8","Ionian",20))
e.N$T8(new r(t.n,"N$k8","Dorian",21))
e.N$T8(new r(t.n,"N$k8","Phrygian",22))
e.N$T8(new r(t.n,"N$k8","Lydian",23))
e.N$T8(new r(t.n,"N$k8","Mixolydian",24))
e.N$T8(new r(t.n,"N$k8","Aeolian",25))
e.N$T8(new r(t.n,"N$k8","Locrian",26))
this.N$89()
this.N$N8(e)}this.N$89()
this.N$08(6,[0,1,2,3,4,13,14])
this.N$89()
this.N$Z8(14)
{let e=new a(t.n,"N$S8",d)
e.title="Reset Answer"
e.N$z2=3
e.type=0
e.defaultValue=1
e.N$T8(new r(t.n,"N$AQ",0))
e.N$T8(new r(t.n,"N$AQ",1))
this.N$N8(e)}}}t.$.N$rut=p
class w extends e{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$sut",["N$Ott",this.#xi,"N$gZ",this.#G,"N$r4",this.#Mi,"N$Bnt",this.#Bi,"N$Pnt",this.#Ji,"label",this.#Qt,"N$E5",this.#Gt,"scale",this.#ct])}#Mi=0
#xi=false
#ct=0
#Gt=0
#G=0
#Ji=0
#Bi=0
#Qt=null
static get N$U6(){return p}N$Xtt(){this.N$B6
let e=new h
e.N$gZ=this.#G
e.N$bZ=this.#Ji
e.N$r5=new s(t.n,"N$J",-6,6)
e.N$n5=12
e.N$p5=this.#Qt
e.options=5
e.N$q5(new u(t.n,"N$R5",[]))
this.N$u3(2021,{["tag"]:this.#Ji})
this.N$O7(e)}N$Fnt(t){this.#Ji=t["tag"]
this.N$Xtt()}get N$p7(){return 1}get N$d7(){return 4}N$t7(){let t=this.#Ji==this.#Bi
this.N$E7(t,this.#Mi,null)}N$B3(){this.#Ji=this.#Bi
this.N$Xtt()}N$V3(){let e=this.N$T6
let s=e.N$i4
let i=e.N$c2
let n=e.N$n8(g)
let l=e.N$E5
this.N$y7={[c]:i,[f]:s,[g]:n}
this.#xi=s.length==1&&n.length==1
this.#xi&&(e.N$X3=[new N(t.n,"N$Ct",8)])
this.#Mi=e.N$r4
this.#Gt=l}N$P7(t,e,s){let i=t[f]
let n=t[g]
if(e){let t=e[f]
let s=e[g]
if(i==t&&n==s&&!this.#xi)return false}return true}N$k3(t){let e=t[c]
let s=t[f]
let l=t[g]
this.#G=e
this.#ct=l
this.#Bi=s
let r=i.N$iY(l,s,0)
this.N$T6.N$n8(d)&&(this.#Ji=0)
this.#Qt=new o
this.#Qt.N$T5=n.N$HY(l,r.tag,this.#Gt)
this.#Qt.N$N5=n.N$FY(l,r.tag,this.#Gt)
this.N$T7()
this.N$Xtt()}N$m7(t,e){t==3017?this.N$Fnt(e):super.N$m7(t,e)}}t.$.N$iut=w})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$Fit,t.$.N$Ait,t.$.N$on),l=t.$.N$Oit,r=(t.$.N$qit,t.$.N$zit),$=t.$.N$4st,N=t.$.N$not,a=t.$.N$aot,h=t.$.N$Zst,u=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),o=(t.$.N$yot,t.$.N$bot,t.$.N$rst),c=t.$.N$ust
t.$.N$pst
const f="Clef"
const g="KeySignature"
const d="Scales"
class p extends ${constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Key Signature Identification"}static get N$t8(){let t=new a
t.N$Y4("keysig")
t.N$Z4()
t.N$net(g,[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$net(d,[1,0])
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$net(d,[20,21,22,23,24,25,26])
t.N$I4=(t,e,s,i)=>{let n=s[d]
n?.length==1&&n[0]==0&&(s[d]=[])}
return t}get prefix(){return"keysig"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(15)
this.N$89()
this.N$08(6,[0,11,16,17,18,1,2,3,4,13,14])
this.N$18(15).defaultValue=[-1,0,1,2,3,4,5]
{let e=new u(t.n,"N$S8",d)
e.title="Scales"
e.type=1
e.N$z2=1
e.defaultValue=[0]
let s=function(s){let i=r.N$BY(s)
let n=new N(t.n,"N$k8",i,s)
e.N$T8(n)}
s(0)
s(1)
e.N$89()
s(20)
s(21)
s(22)
s(23)
s(24)
s(25)
s(26)
this.N$89()
this.N$N8(e)}this.N$89()
this.N$Z8(14)}}t.$.N$out=p
class w extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$aut",["N$knt",this.#Ki,"N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$E5",this.#Gt,"N$Int",this.#Xi])}#Mi=0
#Ki=[]
#Xi=[]
#Fi=0
#Gt=0
#xi=false
static get N$U6(){return p}get N$p7(){return 1}get N$d7(){return 1}N$n7(t){let e=t==this.#Fi
this.N$E7(e,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let s=this.N$T6
let i=s.N$i4
let n=s.N$c2
let r=s.N$n8(d)
this.N$y7={[f]:n,[g]:i,[d]:r}
let $=new Set
e.each(i,t=>{e.each(r,e=>{let s=l.N$iY(e,t,0).tag
$.add(s)})})
this.#xi=i.length==1&&r.length==1
this.#xi&&(s.N$X3=[new h(t.n,"N$Ct",8)])
this.#Mi=s.N$r4
this.#Gt=s.N$E5
this.#Xi=r
this.#Ki=Array.from($.keys())}N$G3(){let t=[]
let e=this.#Gt
let s=this.#Xi
let n=s.length==1&&s[0]==1
for(let s of i.N$97){let l=r.N$TY(s,e)
let $=r.N$NY(s,e)
n&&(l=l.toLowerCase())
t.push({title:l,ax:$,tag:s,active:this.#Ki.includes(s),shortcut:i.N$i2(s)})}let l=i.N$87(e,this.#Ki)
this.N$C7(t,0,{["default"]:l})}N$P7(t,e,s){let i=t[g]
let n=t[d]
if(e){let t=e[g]
let s=e[d]
if(i==t&&n==s&&!this.#xi)return false}return true}N$k3(e){let s=e[f]
let i=e[g]
let $=e[d]
this.#Fi=l.N$iY($,i,0).tag
let N=r.N$BY($)
$==1&&(N=N.toLowerCase())
let a=new c
a.N$T5="{{blank}} "+N
a.N$N5="Blank "+r.N$tZ($)+"?"
let h=new o
h.N$gZ=s
h.N$bZ=i
h.N$n5=13
h.N$r5=new n(t.n,"N$J",-6,6)
h.N$p5=a
h.options=5
h.N$I5([])
this.N$T7()
this.N$O7(h)}}t.$.N$uut=w})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$fut,t.$.N$Tst),l=(t.$.N$Ust,t.$.N$pn),r=t.$.N$lit,$=(t.$.N$jit,t.$.N$an,t.$.N$on),N=t.$.N$zit,a=t.$.N$Uit,h=t.$.N$4st,u=t.$.N$not,o=t.$.N$aot,c=(t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const f="MIDI"
const g="Chord"
const d="Inversion"
const p="Chords"
const w="Inversions"
const y="HighlightStyle"
const m=0
const T=24
class S extends h{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Keyboard Chord Identification"}static get N$t8(){let t=new o
t.N$Y4("keyboard-chord")
t.N$net(p,[0,1,3,2,4,5,6,7,8,14])
t.N$24(w)
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$net(p,[15,16,17,18,19])
t.N$ret(y,[0,1])
t.N$iet()
t.N$set()
t.N$oet()
return t}get prefix(){return"keyboard-chord"}N$49(){{let e=new c(t.n,"N$S8",p)
e.title="Chords"
e.type=1
e.N$z2=1
let s=function(s){let i=N.N$9Y(s)
let n=N.N$8Y(s)
let l=new u(t.n,"N$k8",i,s)
l.N$e1=n
s==19&&(l.N$R2="Dominant 7th (Sus. 4th)")
e.N$T8(l)}
s(0)
s(1)
s(3)
s(2)
e.N$89()
s(4)
s(5)
s(6)
s(14)
s(8)
s(7)
e.N$89()
s(15)
s(16)
e.N$89()
s(17)
s(18)
s(19)
e.defaultValue=[0,1,3,2,4,5,6,7,8]
this.N$89()
this.N$N8(e)}{let e=new c(t.n,"N$S8",w)
e.title="Inversions"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new u(t.n,"N$AQ",0))
e.N$T8(new u(t.n,"N$AQ",1))
this.N$N8(e)}{this.N$89()
let e=new c(t.n,"N$S8",y)
e.title="Highlight Style"
e.N$z2=0
e.type=0
e.defaultValue=1
e.N$T8(new u(t.n,"N$k8","Dot",1))
e.N$T8(new u(t.n,"N$k8","Entire Key",0))
this.N$N8(e)}this.N$89()
this.N$Z8(12)}}t.$.N$lut=S
class b extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$hut",["N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$Dtt",this.#Di])}#Mi=0
#Fi=0
#Di=false
static get N$U6(){return S}N$Gtt(e){if(this.#Di){let s=new r(t.n,"N$AQ",this.#Fi)
let i=new r(t.n,"N$AQ",e)
if(s.N$PQ(i))return true}return e==this.#Fi}N$Rnt(e){let s=e[f]
let n=e[g]
let l=e[d]
let r=new $(t.n,"N$J",0,T)
return i.N$t2(s,n,l,r)}get N$p7(){return 2}get N$d7(){return 1}N$n7(t){let e=this.N$Gtt(t)
this.N$E7(e,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let e=this.N$T6
let s=e.N$n8(p)
let i=e.N$n8(w)
let n=new $(t.n,"N$J",m,T).N$Y()
let l=i?[0,1,2,3]:[0]
this.N$y7={[d]:l,[g]:s,[f]:n}
this.#Di=i}N$G3(){let t=this.N$T6
let e=t.N$n8(p)
let s=t.N$r4
s==2&&this.N$N7(2)
this.#Mi=s
let i=[]
for(let t of[0,1,3,2,4,5,6,14,8,7,15,16,17,18,19]){let s=N.N$9Y(t)
let n=N.N$2Y(t)
let l=N.N$8Y(t)
let r=N.N$4Y(t)
i.push({title:s,short:n,symbol:r,ax:l,tag:t,active:e.includes(t)})}let n=e.includes(17)||e.includes(18)||e.includes(19)||e.includes(14)||e.includes(15)||e.includes(16)
let l=n?[[0,1,3,2],[4,5,6,14],[8,7,15,16],[17,18,19]]:[[0,1],[3,2],[4,5,6],[8,7]]
let r=n?[[0,1,3,2,17,18,19],[4,5,6,14,8,7,15,16]]:[[0,1,3,2],[4,5,6,8,7]]
this.N$C7(i,1,{["default"]:l,["landscape"]:r})}N$P7(t,e,s){let i=t[f]
let n=t[g]
let l=t[d]
if(e){let t=e[f]
let s=e[g]
let r=e[d]
if(i==t&&n==s&&l==r)return false}if(!a.N$cZ(l,n))return false
return true}N$k3(s){this.N$T7()
let i=this.N$T6.N$n8(y)
let l=new n(t.n,"N$q1",new $(t.n,"N$J",m,T),i)
e.each(this.N$Rnt(s),t=>{l.N$R1(t,0)})
this.N$M7(l)
this.#Fi=s[g]}N$w7(s){let i=new l(t.n,"N$xt",2)
e.each(this.N$Rnt(s),t=>{i.N$Mt(t+48,0,1)})
return i}}t.$.N$cut=b})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$zst,s=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),i=(t.$.N$Hit,t.$.N$vn),n=(t.$.N$Ust,t.$.N$pn),l=(t.$.N$an,t.$.N$Fit,t.$.N$on),r=t.$.N$zit,$=t.$.N$4st,N=t.$.N$not,a=t.$.N$aot,h=t.$.N$Zst,u=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const o="Pitch"
const c="ActiveTags"
const f="UseReference"
const g="ReferenceNote"
const d="AnyOctave"
class p extends ${constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Keyboard Ear Training"}get prefix(){return"ear-keyboard"}static get N$t8(){let t=new a
t.N$Y4("ear-keyboard")
t.N$net(c,[0,1,2,3,4,5,6,7,8,9,10,11])
t.N$eet(g,f)
t.N$ret("Speed",[1e3,750,500,333,250,125])
t.N$84()
t.N$44()
t.N$24(d)
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
return t}N$49(){{let e=new u(t.n,"N$S8",c)
e.title="Keys"
e.type=1
e.defaultValue=[0,2,4,5,7,9,11]
e.N$T8(new N(t.n,"N$AQ",0))
e.N$T8(new N(t.n,"N$AQ",1))
e.N$T8(new N(t.n,"N$AQ",2))
e.N$T8(new N(t.n,"N$AQ",3))
e.N$T8(new N(t.n,"N$AQ",4))
e.N$T8(new N(t.n,"N$AQ",5))
e.N$T8(new N(t.n,"N$AQ",6))
e.N$T8(new N(t.n,"N$AQ",7))
e.N$T8(new N(t.n,"N$AQ",8))
e.N$T8(new N(t.n,"N$AQ",9))
e.N$T8(new N(t.n,"N$AQ",10))
e.N$T8(new N(t.n,"N$AQ",11))
for(let t of e.N$V2){let e=t.tag
let s=r.N$RY(e,0,0,false)
let i=r.N$IY(e,0,0,false)
let n=r.N$qY(e,0,0,false)
t.N$R2=n
t.N$m8="musictype:"+i
t.N$e1=s}this.N$N8(e)
this.N$89()}{let e=new u(t.n,"N$S8",f)
e.title="Reference Note"
e.type=0
e.N$z2=3
e.defaultValue=true
e.N$T8(new N(t.n,"N$AQ",0))
e.N$T8(new N(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new u(t.n,"N$S8",g)
e.title="Pitch"
e.type=4
e.N$z2=2
e.defaultValue=60
this.N$N8(e)
this.N$89()}{this.N$Z8(17)
this.N$89()
this.N$Z8(7)
this.N$Z8(8)
let e=$.N$99(2)
this.N$G2(e).defaultValue=new l(t.n,"N$J",60,72)}{let e=new u(t.n,"N$S8",d)
e.title="Require Octave"
e.N$z2=4
e.type=0
e.defaultValue=1
e.N$T8(new N(t.n,"N$AQ",0))
e.N$T8(new N(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)}this.N$89()
this.N$Z8(13)
for(let t of this.N$68(8))t.N$Qet="Range determines the available pitches for the question note."}N$Unt(t,e){let s=t
if(!e.includes(t)){let i=t
let n=t
for(let t=0;t<10;t++){i+=12
n-=12
if(e.includes(n)){s=n
break}if(e.includes(i)){s=i
break}}}return s}N$znt(){let e=this.N$d8
let s=new i(t.n,"N$Ct",e)
let n=this.N$G2(g)
let l=n.value
let r=s.N$Pt
if(!r.includes(l)){let t=this.N$Unt(l,s.N$Pt)
n.defaultValue=t
n.N$48()}n.tag=e}N$4tt(){let t=this.N$G2(f)
let e=this.N$G2(g)
e.N$Q2=!t.value}N$l8(t){let e=t.N$58
let s=t.key
e==7?this.N$znt():s==f&&this.N$4tt()}}t.$.N$put=p
class w extends e{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$vut",["N$Ott",this.#xi,"N$6nt",this.#Wi,"N$r4",this.#Mi,"N$Gnt",this.#_i,"N$Vnt",this.#tn,"N$7nt",this.#en,"N$5nt",this.#sn,"N$Znt",this.#in,"N$Knt",this.#nn,"N$9nt",this.#ln,"N$Wnt",this.#rn])}#Mi=0
#rn=0
#tn=false
#nn=0
#_i=0
#in=null
#sn=null
#Wi=false
#xi=false
#en=[]
#ln=null
static get N$U6(){return p}N$4nt(e){let s=new n(t.n,"N$xt",this.N$T6.N$d8)
s.N$Mt(e,0,this.#rn)
return s}N$ert(t,e){let s=[]
if(e)for(let e=0;e<=128;e++)e%12==t%12&&s.push(e)
else s.push(t)
return s}N$trt(){let t=this.N$k6?.N$G??null
let e=this.#ln?.N$G??null
this.N$u3(2009,{["question-sequence"]:t,["reference-sequence"]:e,["reference-label"]:this.#in,["reference-ax-label"]:this.#sn})}get N$p7(){return 5}get N$d7(){return 2}N$n7(t){let e
e=this.#Wi?t%12==this.#_i%12:t==this.#_i
this.N$E7(e,this.#Mi,[t])}N$B3(){let t=this.N$ert(this.#_i,this.#Wi)
this.N$L7(t)}N$m7(t,e){if(t==3011){let t=e["playing"]
let s=e["sequence-id"]
if(this.#ln&&s==this.#ln.N$vt)if(t){let t=this.N$ert(this.#nn,this.#Wi)
let e=this.#ln.N$gt
this.N$u3(2014,{["reference"]:true,["duration"]:e,["object"]:t})}else if(this.#tn){this.#tn=false
this.N$x7(this.N$k6)}}else super.N$m7(t,e)}N$V3(){let t=this.N$T6
let e=t.N$d8
let i=t.N$t4
let n=t.N$n8(c)
let l=s.N$n2(e,i).N$Y()
let r=l.filter(t=>n.includes(t%12))
let $=[]
this.#xi=r.length==1
this.#en=r
this.#xi?$.push(5):r.length==0&&$.push(1)
this.N$y7={[o]:r}
t.N$X3=h.N$jet($)}N$G3(){let e=this.N$T6
let i=e.N$d8
e.N$E5
let n=e.N$n8(f)
e.N$n8(c)
let $=e.N$n8(d)
let N=e.N$o4
let a=e.N$r4
this.N$N7(i)
this.#rn=N
this.#Wi=$
this.#Mi=a
if(n){this.#nn=e.N$n8(g)
this.#tn=true
this.#ln=this.N$4nt(this.#nn)
this.#in=r.N$IY(this.#nn,0,0,!this.#Wi)
this.#sn=r.N$RY(this.#nn,0,0,!this.#Wi)}else{this.#nn=0
this.#tn=false
this.#ln=null
this.#in=null
this.#sn=null}this.N$N7(i)
if(this.#Wi)this.N$k7(null)
else{let e=this.#en.slice(0)
n&&e.push(this.#nn)
let i=Math.min(...e)
let r=Math.max(...e)
let $=new l(t.n,"N$J",i,r)
let N=s.N$f2($)
this.N$k7(N)}}N$P7(t,e,s){let i=t[o]
if(e){let t=e[o]
if(i==t)return this.#xi}return true}N$w7(t){return this.N$4nt(t[o])}N$k3(t){this.N$trt()
this.#_i=t[o]
this.N$T7()
this.#tn?this.N$x7(this.#ln):this.N$x7(this.N$k6)}}t.$.N$dut=w})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$fut,t.$.N$Tst),l=(t.$.N$Ust,t.$.N$pn),r=(t.$.N$an,t.$.N$on),$=t.$.N$zit,N=t.$.N$4st,a=t.$.N$not,h=t.$.N$aot,u=(t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const o="MIDI"
const c="Interval"
const f="Intervals"
const g="HighlightStyle"
const d="ButtonLayout"
const p=0
const w=24
class y extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Keyboard Interval Identification"}static get N$t8(){let t=new h
t.N$Y4("keyboard-interval")
t.N$net(f,[1,2,3,4,5,6,7,8,9,10,11,12])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(g,[0,1])
t.N$iet()
t.N$set()
t.N$oet()
t.N$24(d)
return t}get prefix(){return"keyboard-interval"}N$49(){{let e=new u(t.n,"N$S8",f)
let s=[]
let i=function(i){let n=$.N$3Y(i)
let l=$.N$7Y(i)
let r=new a(t.n,"N$k8",n,i)
r.N$e1=l
e.N$T8(r)
s.push(i)}
e.title="Intervals"
e.type=1
e.N$z2=1
i(1)
i(2)
i(3)
i(4)
i(5)
i(6)
i(7)
i(8)
i(9)
i(10)
i(11)
i(12)
e.defaultValue=s
this.N$89()
this.N$N8(e)}{let e=new u(t.n,"N$S8",d)
e.title="Button Layout"
e.type=0
e.defaultValue=0
e.N$z2=0
e.N$89()
e.N$T8(new a(t.n,"N$k8","Default",0))
e.N$59.N$U8="Use more rows with wider buttons."
e.N$89()
e.N$T8(new a(t.n,"N$k8","Alternate",1))
e.N$59.N$U8="Use fewer rows grouped by interval quality."
this.N$N8(e)}{this.N$89()
let e=new u(t.n,"N$S8",g)
e.title="Highlight Style"
e.N$z2=0
e.type=0
e.defaultValue=1
e.N$T8(new a(t.n,"N$k8","Dot",1))
e.N$T8(new a(t.n,"N$k8","Entire Key",0))
this.N$N8(e)}this.N$89()
this.N$Z8(12)}}t.$.N$mut=y
class m extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$yut",["N$knt",this.#Ki,"N$r4",this.#Mi,"N$Ktt",this.#Fi])}#Mi=0
#Fi=0
#Ki=[]
static get N$U6(){return y}N$Rnt(t){let e=t[o]
let s=t[c]
e+s>w&&(e-=12)
return[e,e+s]}get N$p7(){return 2}get N$d7(){return 1}N$n7(t){this.N$E7(t==this.#Fi,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let e=this.N$T6
let s=e.N$n8(f)
let i=new r(t.n,"N$J",p,w).N$Y()
this.N$y7={[o]:i,[c]:s}
this.#Ki=s}N$G3(){let t=this.N$T6
let e=t.N$n8(d)>0
let s=[]
this.#Mi=t.N$r4
this.#Mi==2&&this.N$N7(2)
for(let t=0;t<=13;t++){let n=$.N$1Y(t)
let l=$.N$6Y(t)
let r=$.N$7Y(t)
let N=i.N$o2(t)
e||t!==0&&t!=6&&t!=12||(l=$.N$3Y(t))
s.push({title:l,ax:r,symbol:n,tag:t,active:this.#Ki.includes(t),shortcut:N})}let n=null
let l=null
let r=this.#Ki.includes(12)
if(e){let t=[2,4,5,7,9,11]
let e=[1,3,null,6,8,10]
if(r){t.push(12)
e.push(null)}n=l=[t,e]}else{n=[[1,2,3,4],[5,6,7],[8,9,10,11]]
r&&n.push([null,12,null])
l=[[0,1,2,3,4,5,6],[7,8,9,10,11,12,13]]}this.N$C7(s,1,{["default"]:n,["landscape"]:l})}N$P7(t,e,s){let i=t[o]
let n=t[c]
if(e){let t=e[o]
let s=e[c]
if(i==t&&n==s)return false}return true}N$k3(s){this.N$T7()
let i=this.N$T6.N$n8(g)
let l=new n(t.n,"N$q1",new r(t.n,"N$J",p,w),i)
e.each(this.N$Rnt(s),t=>{l.N$R1(t,0)})
this.N$M7(l)
this.#Fi=s[c]}N$w7(s){let i=new l(t.n,"N$xt",2)
e.each(this.N$Rnt(s),t=>{i.N$Mt(t+48,0,1)})
return i}}t.$.N$gut=m})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$fut,t.$.N$Tst),l=(t.$.N$Ust,t.$.N$pn),r=(t.$.N$an,t.$.N$Cit),$=(t.$.N$Fit,t.$.N$on),N=t.$.N$zit,a=t.$.N$4st,h=t.$.N$not,u=t.$.N$aot,o=(t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const c="MIDI"
const f="HighlightStyle"
const g=24
class d extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Keyboard Note Identification"}static get N$t8(){let t=new u
t.N$Y4("keyboard")
t.N$net("Note",[6,16,36,46,56,5,15,25,35,45,55,65,14,24,44,54,64,26,66,4,34])
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(f,[0,1])
t.N$iet()
t.N$set()
t.N$oet()
t.N$j4=function(t,e){e.length<=7&&e.splice(4,0,0)}
return t}get prefix(){return"keyboard"}N$49(){this.N$Z8(18)
{this.N$89()
let e=new o(t.n,"N$S8",f)
e.title="Highlight Style"
e.N$z2=0
e.type=0
e.defaultValue=1
e.N$T8(new h(t.n,"N$k8","Dot",1))
e.N$T8(new h(t.n,"N$k8","Entire Key",0))
this.N$N8(e)}this.N$89()
this.N$Z8(6)
this.N$89()
this.N$Z8(12)}}t.$.N$but=d
class p extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Eut",["N$ent",this.#Vi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$E5",this.#Gt])}#Mi=0
#Gt=0
#Fi=0
#Vi=[]
static get N$U6(){return d}get N$p7(){return 2}get N$d7(){return 1}N$n7(e){let s=new r(t.n,"N$GG",e,4)
let i=s.N$0%12==this.#Fi
this.N$E7(i,this.#Mi,[e])}N$B3(){let e=[]
for(let s of this.#Vi){let i=new r(t.n,"N$GG",s,4)
i.N$0%12==this.#Fi&&e.push(s)}this.N$L7(e)}N$V3(){let s=this.N$T6
let i=s.N$u4
let n=[]
let l=[]
e.each(i,e=>{let s=new r(t.n,"N$GG",e,4)
let i=s.N$0
l[i%12]=true})
for(let t=0;t<12;t++)if(l[t])for(let e=t;e<=g;e+=12)n.push(e)
this.N$y7={[c]:n}
this.#Vi=i}N$G3(){let t=[]
let e=this.N$T6
let s=e.N$E5
let n=e.N$r4
let l=this.#Vi
this.#Mi=n
this.#Gt=s
n==2&&this.N$N7(2)
for(let e of i.N$97){let n=N.N$TY(e,s)
let r=N.N$NY(e,s)
let $=i.N$i2(e)
t.push({title:n,ax:r,tag:e,active:l.includes(e),shortcut:$})}let r=i.N$87(s,l)
this.N$C7(t,0,{["default"]:r})}N$P7(t,e,s){let i=t[c]
if(e&&i==e[c])return false
return true}N$k3(e){let s=e[c]
this.N$T7()
let i=this.N$T6.N$n8(f)
let l=new n(t.n,"N$q1",new $(t.n,"N$J",0,g),i)
l.N$R1(s,0)
this.N$M7(l)
this.#Fi=s%12}N$w7(e){let s=e[c]
let i=new l(t.n,"N$xt",2)
i.N$Mt(s+48,0,1)
return i}}t.$.N$wut=p})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$Sut,t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),l=t.$.N$Cit,r=(t.$.N$Fit,t.$.N$Ait,t.$.N$nst,t.$.N$on),$=t.$.N$4st,N=t.$.N$not,a=t.$.N$aot,h=t.$.N$Zst,u=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),o=(t.$.N$yot,t.$.N$bot,t.$.N$xut,t.$.N$rst),c=t.$.N$sst,f=t.$.N$fst
const g="Accidentals"
const d="AnyOctave"
const p="Helpers"
const w="Positions"
const y="UsesNoteFilter"
const m="PairIndex"
const T="KeySignature"
const S="AccidentalType"
const b="NoteValue"
class x extends ${constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Keyboard Reverse Identification"}static get N$t8(){let t=new a
let s=e.without(i.N$97,66)
t.N$Y4("keyboard-reverse")
t.N$Z4()
t.N$14()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$uet((t,e,i)=>{let n=e[g]
let l=e[y]
let r=e["Note"]
let $=l&&r.includes(66)
i.N$Let((n?1:0)|(l?16:0)|($?8:0))
l&&i.N$ket(s,r)},(t,e,i,n)=>{let l=i.N$j()
l===null&&(l=0)
let r=(l&1)>0
let $=(l&16)>0
let N=(l&8)>0
let a=[]
if($){a=i.N$wet(s)
N&&a.push(66)}e[g]=r?1:0
e[y]=$?1:0
e["Note"]=a})
t.N$24(d)
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$ret(w,[0,1,2])
t.N$uet(function(t,e,s){let i=e[p]
if(i>0){s.N$rnt(true)
s.N$Let(i-1)}else{s.N$rnt(false)
s.N$Let(0)}},function(t,e,s,i){let n=s.N$B()
let l=s.N$j()
n&&l!==null&&(e[p]=l+1)})
t.N$net("NoteValue",[0,1,2])
t.N$j4=function(t,e){if(e.length<=8){let t=e[0]
t===0?e.splice(0,1,1):t==1?e.splice(0,1,2):t==2?e.splice(0,1,4):t==3?e.splice(0,1,8):t==4?e.splice(0,1,16,1):t==5?e.splice(0,1,16,2):t==6&&e.splice(0,1,16,4)}}
return t}get prefix(){return"keyboard-reverse"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(4)
{let e=new u(t.n,"N$S8",w)
e.title="Positions"
e.N$z2=0
e.type=0
e.defaultValue=0
e.N$T8(new N(t.n,"N$k8","Lines and Spaces",0))
e.N$89()
e.N$T8(new N(t.n,"N$k8","Lines Only",1))
e.N$T8(new N(t.n,"N$k8","Spaces Only",2))
this.N$N8(e)}this.N$89()
this.N$Z8(15)
this.N$18(15).defaultValue=[0]
{let e=new u(t.n,"N$S8",d)
e.title="Require Octave"
e.N$z2=4
e.type=0
e.defaultValue=1
e.N$T8(new N(t.n,"N$AQ",0))
e.N$T8(new N(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)}{let e=new u(t.n,"N$S8",p)
e.title="Helpers"
e.N$z2=0
e.type=0
e.defaultValue=0
let s=new N(t.n,"N$k8","Off",0)
let i=new N(t.n,"N$k8","Letters",1)
let n=new N(t.n,"N$g4","Solf&egrave;ge (Fixed, Do-Si)","Fixed Do-Si",2)
let l=new N(t.n,"N$g4","Solf&egrave;ge (Fixed, Do-Ti)","Fixed Do-Ti",3)
let r=new N(t.n,"N$g4","Solf&egrave;ge (Fixed, Ut-Si)","Fixed Ut-Si",4)
let $=new N(t.n,"N$g4","Solf&egrave;ge (Fixed, Ut-Ti)","Fixed Ut-Ti",5)
let a=new N(t.n,"N$k8","German",15)
n.N$e1="Soulfedge Fixed Doe See"
l.N$e1="Soulfedge Fixed Doe Tea"
r.N$e1="Soulfedge Fixed Oot See"
$.N$e1="Soulfedge Fixed Oot Tea"
n.N$L8="Fixed Doe See"
l.N$L8="Fixed Doe Tea"
r.N$L8="Fixed Oot See"
$.N$L8="Fixed Oot Tea"
e.N$T8(s)
e.N$89()
e.N$T8(i)
e.N$89()
e.N$T8(n)
e.N$T8(l)
e.N$T8(r)
e.N$T8($)
e.N$89()
e.N$T8(a)
this.N$89()
this.N$N8(e)}{this.N$89()
let e=new u(t.n,"N$S8",g)
e.title="Accidentals"
e.N$z2=3
e.type=0
e.defaultValue=1
e.N$T8(new N(t.n,"N$AQ",0))
e.N$T8(new N(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new u(t.n,"N$S8",y)
e.title="Note Filter"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new N(t.n,"N$AQ",0))
e.N$T8(new N(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)
this.N$Z8(18)
this.N$18(18).defaultValue=i.N$97}this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)}N$4tt(){let t=this.N$G2("Note")
let e=this.N$n8(y)
t.N$Q2=!e}N$l8(t){t.key==y&&this.N$4tt()}}t.$.N$Tut=x
class v extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Cut",["N$ent",this.#Vi,"N$Ott",this.#xi,"N$6nt",this.#Wi,"N$nrt",this.#$n,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$40",this.#mt,"N$ort",this.#Nn,"N$irt",this.#an])}#Mi=0
#$n=null
#mt=null
#Vi=null
#Fi=0
#Wi=false
#xi=false
#an=null
#Nn=null
static get N$U6(){return x}N$art(s){let i=s[m]
let n=s[T]
let r=s[S]
let $=this.#$n?.[i]
e.assert($)
return new l(t.n,"N$0G",$.N$gZ,n,r,$.position)}get N$p7(){return 1}get N$d7(){return 2}N$n7(t){let e
e=this.#Wi?t%12==this.#Fi%12:t==this.#Fi
this.N$E7(e,this.#Mi,[t])}N$B3(){let t=[]
if(this.#Wi)for(let e=0;e<=128;e++)e%12==this.#Fi%12&&t.push(e)
else t.push(this.#Fi)
this.N$L7(t)}N$V3(){let e=this.N$T6
e.N$c2
let s=e.N$i4
let n=e.N$e4
let $=e.N$n8(g)
let N=e.N$n8(w)
let a=[]
let u=e.N$n8(y)?e.N$n8("Note"):null
let o=i.N$l2(e,N,null)
let c=$>0?[-1,0,1]:[-100]
this.generator.N$b7=o.length?{[m]:o.length,[T]:s,[S]:c,[b]:n}:null
this.#$n=o
this.#Mi=e.N$r4
this.#xi=o.length==1&&s.length==1&&c.length<2
o.length==0?a.push(18):this.#xi&&a.push(4)
this.#an=e.range
let x=e.N$n8(p)
if(x){this.#mt=new f
this.#mt.N$E5=x-1
this.#mt.N$S5=N}else this.#mt=null
this.#Wi=e.N$n8(d)
this.#Vi=u
if(this.#Wi)this.#Nn=null
else{let s=[]
for(let i of e.N$c2){let n=e.N$h2(i)
if(!n)continue
let $=new l(t.n,"N$5G",i,0,n.minimum)
let N=new l(t.n,"N$5G",i,0,n.maximum)
let a=new r(t.n,"N$J",$.N$0,N.N$0)
s.push(a)}let n=new r(t.n,"N$K",s)
this.#Nn=i.N$f2(n)}e.N$X3=h.N$jet(a)}N$G3(){this.N$T6
this.#Mi==2&&this.N$N7(2)
this.N$k7(this.#Nn)}N$P7(s,i,n){let l=s[m]
let r=s[T]
let $=s[S]
if(i){let e=i[m]
let s=i[T]
let N=i[S]
if(l==e&&r==s&&$==N){if(n>.5){this.#xi=true
this.N$T6.N$J3||(this.N$T6.N$X3=[new h(t.n,"N$Ct",4)])}if(!this.#xi)return false}}if(!this.#Wi||this.#Vi){let t=this.N$art(s)
if(!this.#Wi){let s=this.#Nn
e.assert(s)
if(!s.includes(t.N$0))return false}if(this.#Vi&&!e.includes(this.#Vi,t.tag))return false}return true}N$k3(s){let i=s[m]
let n=s[T]
let l=s[b]
let r=this.#$n?.[i]
e.assert(r)
let $=this.N$art(s)
this.#Fi=$.N$0
let N=new o
N.N$gZ=r.N$gZ
N.N$bZ=n
N.N$40=this.#mt
N.N$n5=15.5
N.N$r5=this.#an
let a=new c(t.n,"N$R5",[$])
a.N$J5=l
N.N$q5(a)
this.N$T7()
this.N$O7(N)}N$w7(e){let s=this.N$art(e)
let i=new n(t.n,"N$xt",2)
i.N$Mt(s.N$0,0,1)
return i}}t.$.N$Nut=v})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$fut,t.$.N$Tst),l=(t.$.N$Ust,t.$.N$pn),r=(t.$.N$an,t.$.N$Cit),$=t.$.N$on,N=t.$.N$Oit,a=(t.$.N$Zot,t.$.N$qit,t.$.N$zit),h=(t.$.N$0ot,t.$.N$4st),u=t.$.N$not,o=t.$.N$aot,c=t.$.N$Zst,f=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const g="Scale"
const d="Filter"
const p="HighlightStyle"
const w="PairIndexKey"
const y=0
const m=24
class T extends h{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Keyboard Scale Identification"}static get N$t8(){let t=new o
let e=i.N$97
let s=[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7]
t.N$Y4("keyboard-scale")
t.N$net(g,[0,10,11,12,20,21,22,23,24,25,26])
t.N$uet(function(t,i,n){if(i[d]==1){n.N$rnt(true)
n.N$ket(e,i["Note"])}else{n.N$rnt(false)
n.N$ket(s,i["KeySignature"])}},function(t,i,n,l){if(n.N$B()){i[d]=1
i["Note"]=n.N$wet(e)}else{i[d]=0
i["KeySignature"]=n.N$wet(s)}})
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(p,[0,1])
t.N$iet()
t.N$set()
t.N$oet()
return t}get prefix(){return"keyboard-scale"}N$49(){function e(e){let s=a.N$BY(e)
return new u(t.n,"N$k8",s,e)}{let s=new f(t.n,"N$S8",g)
s.title="Scales"
s.type=1
s.N$z2=1
s.defaultValue=[0,10,11,12]
s.N$T8(e(0))
s.N$T8(e(10))
s.N$T8(e(11))
s.N$T8(e(12))
s.N$89()
s.N$T8(e(20))
s.N$T8(e(21))
s.N$T8(e(22))
s.N$T8(e(23))
s.N$T8(e(24))
s.N$T8(e(25))
s.N$T8(e(26))
this.N$89()
this.N$N8(s)}{let e=new f(t.n,"N$S8",d)
e.title="Filter"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$T8(new u(t.n,"N$k8","By Key Signature",0))
e.N$T8(new u(t.n,"N$k8","By Tonic",1))
this.N$89()
this.N$N8(e)}this.N$Z8(15)
this.N$18(15).defaultValue=[-3,-2,-1,0,1,2,3]
this.N$Z8(18)
this.N$18(18).title="Tonics"
{this.N$89()
let e=new f(t.n,"N$S8",p)
e.title="Highlight Style"
e.N$z2=0
e.type=0
e.defaultValue=1
e.N$T8(new u(t.n,"N$k8","Dot",1))
e.N$T8(new u(t.n,"N$k8","Entire Key",0))
this.N$N8(e)}this.N$89()
this.N$Z8(12)}N$l8(t){let e=t.key
if(e==d){let t=this.N$n8(d)==0
this.N$G2("KeySignature").N$Q2=!t
this.N$G2("Note").N$Q2=t}}}t.$.N$kut=T
class S extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Aut",["N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$frt",this.#hn,"N$int",this.#Li])}#Mi=0
#hn=[]
#Li=[]
#Fi=0
static get N$U6(){return T}N$ont(){return[0,10,11,12,20,21,22,23,24,25,26]}get N$p7(){return 2}get N$d7(){return 1}N$n7(t){let e=N.N$aY(t,this.#Fi)
this.N$E7(e,this.#Mi,[t])}N$B3(){let t=[]
e.each(this.N$ont(),e=>{N.N$aY(e,this.#Fi)&&t.push(e)})
this.N$L7(t)}N$V3(){let s=this.N$T6
let n=s.N$i4
let l=s.N$u4
let $=s.N$n8(g)
let a=s.N$n8(d)
let h=[]
let u=i.N$p2($,a,n,l)
let o=new Map
e.each(u,e=>{let s=N.N$oY(e.scale)
let i=new r(t.n,"N$GG",e.N$27,0).N$0%12
o.set(i+","+s,{s,N$nnt:i})})
a==1&&u.length==0&&h.push(17)
let f=Array.from(o.values())
f.length==1?h.push(10):f.length==0&&h.push(1)
this.#Li=f
this.N$y7={[w]:f.length}
s.N$X3=c.N$jet(h)}N$G3(){let t=this.N$T6
let s=t.N$n8(g)
let i=t.N$r4
i==2&&this.N$N7(2)
this.#Mi=i
let n=[]
let l=false
let r=false
let $=false
for(let t of s)t==0||t==10?l=true:t==11||t==12?r=true:$=true
for(let t of this.N$ont()){let i=a.N$BY(t)
n.push({title:i,tag:t,active:e.includes(s,t)})}let N=null
let h=null
if(!l||r||$){let t=[]
l&&t.push([0,10])
r&&t.push([11,12])
if($){t.push([20,21,22,23])
t.push([24,25,26])}N=t}else{N=[[0],[10]]
h=[[0,10]]}this.N$C7(n,0,{["default"]:N,["landscape"]:h})}N$P7(t,e,s){let i=t[w]
if(e){let t=e[w]
if(i==t)return false}return true}N$k3(s){this.N$T7()
let i=this.N$T6.N$n8(p)
let l=s[w]
let a=this.#Li[l]
let h=a.s
let u=new r(t.n,"N$ZG",a.N$nnt)
let o=new N(t.n,"N$AQ",h)
let c=e.map(o.N$hY(u,0),t=>t.N$0)
let f=new n(t.n,"N$q1",new $(t.n,"N$J",y,m),i)
let g=0
e.each(c,t=>{f.N$R1(t,g++)})
this.N$M7(f)
this.#Fi=h
this.#hn=c}N$w7(e){let s=new l(t.n,"N$xt",2)
for(let t of this.#hn)s.N$Ot(t+48,.33)
return s}}t.$.N$Lut=S})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Sut,t.$.N$zst),i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$kot,t.$.N$5st),n=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),l=(t.$.N$Tit,t.$.N$fit,t.$.N$Nit,t.$.N$Cit),r=(t.$.N$Fit,t.$.N$Ait,t.$.N$nst,t.$.N$Iit,t.$.N$on),$=(t.$.N$qit,t.$.N$Dit),N=(t.$.N$Rit,t.$.N$zit),a=t.$.N$Uit,h=t.$.N$4st,u=t.$.N$not,o=t.$.N$aot,c=t.$.N$Zst,f=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),g=(t.$.N$yot,t.$.N$bot,t.$.N$Aot,t.$.N$xut,t.$.N$rst),d=t.$.N$sst,p=t.$.N$fst,w=(t.$.N$Oot,t.$.N$ust)
t.$.N$Mot
const y="PairIndex"
const m="KeySignature"
const T="AccidentalType"
const S="RangeSeed"
const b="NoteValue"
const x="QuestionMode"
const v="Positions"
const M="AccidentalMode"
const Q="UsesNoteFilter"
const k="OctaveStyle"
const A="Helpers"
const I="ResetAnswer"
const Z="Leniency"
class D extends h{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Note Construction"}static get N$t8(){let t=new o
let s=e.without(i.N$97,66)
t.N$Y4("note-construction")
t.N$Z4()
t.N$14()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])
t.N$uet((t,e,s)=>{let i=e[x]
i==2?s.N$Let(e[k]+10):s.N$Let(i)},(t,e,s,i)=>{let n=s.N$j()
n===null&&(n=0)
let l,r
if(n>=10){l=2
r=n-10}else l=n
l!=0&&l!=1&&l!=2&&(l=0)
r!=1&&r!=3&&r!=4&&r!=5&&(r=4)
e[k]=r
e[x]=l})
t.N$ret(v,[0,1,2])
t.N$24(A)
t.N$uet((t,i,n)=>{let l=i[M]
let r=i[Q]
let $=i["Note"]
l==2&&(r=false)
let N=r&&e.includes($,66)
n.N$Let(l|(r?16:0)|(N?8:0))
r&&n.N$ket(s,$)},(t,e,i,n)=>{let l=i.N$j()
l===null&&(l=0)
let r=l&3
let $=(l&16)>0
let N=(l&8)>0
let a=[]
if($){a=i.N$wet(s)
N&&a.push(66)}e[M]=r
e[Q]=$?1:0
e["Note"]=a})
t.N$24(I)
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$ret(Z,[0,1,2])
t.N$net("NoteValue",[0,1,2])
return t}get prefix(){return"note-construction"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(4)
{let e=new f(t.n,"N$S8",v)
e.title="Positions"
e.N$z2=0
e.type=0
e.defaultValue=0
e.N$T8(new u(t.n,"N$k8","Lines and Spaces",0))
e.N$89()
e.N$T8(new u(t.n,"N$k8","Lines Only",1))
e.N$T8(new u(t.n,"N$k8","Spaces Only",2))
this.N$N8(e)}this.N$89()
this.N$Z8(15)
this.N$18(15).defaultValue=[0]
this.N$89()
this.N$08(6,[0,15,1,2,3,4,13,5,12,9,10,14])
{let e=new f(t.n,"N$S8",A)
e.title="Helpers"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new u(t.n,"N$AQ",0))
e.N$T8(new u(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)}{this.N$89()
let e=new f(t.n,"N$S8",x)
e.title="Question Mode"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$89()
e.N$T8(new u(t.n,"N$k8","Any Octave",0))
e.N$59.N$U8="Select the staff position and accidentals for the specified note.  Any octave is acceptable."
e.N$89()
e.N$T8(new u(t.n,"N$k8","Highlighted Range",1))
e.N$59.N$U8="Select the staff position and accidentals for the specified note and highlighted range."
e.N$89()
e.N$T8(new u(t.n,"N$k8","Specific Octave",2))
e.N$59.N$U8="Select the staff position and accidentals for the specified note and octave."
this.N$N8(e)}{let e=new f(t.n,"N$S8",k)
e.title="Octave Labels"
e.type=0
e.N$z2=0
e.defaultValue=4
e.N$89()
e.N$59.N$N4="Scientific Pitch Notation"
let s=new u(t.n,"N$k8","Middle C is C4",4)
s.N$U2="Middle C4"
e.N$T8(s)
e.N$89()
e.N$59.N$N4="Alternate Notations"
let i=new u(t.n,"N$k8","Middle C is C3",3)
i.N$U2="Middle C3"
e.N$T8(i)
let n=new u(t.n,"N$k8","Middle C is C5",5)
n.N$U2="Middle C5"
e.N$T8(n)
let l=new u(t.n,"N$k8","C„ C‚ C c c′ c″",1)
l.N$U2="C„ c″"
e.N$T8(l)
this.N$N8(e)}{this.N$89()
let e=new f(t.n,"N$S8",M)
e.title="Difficulty"
e.N$z2=0
e.type=0
e.defaultValue=1
let s=new u(t.n,"N$k8","Level 1",0)
s.N$V8="No accidentals, diatonic notes only"
e.N$T8(s)
let i=new u(t.n,"N$k8","Level 2",1)
i.N$V8="Flats, sharps, and naturals allowed"
e.N$T8(i)
let n=new u(t.n,"N$k8","Level 3",2)
n.N$V8="All accidentals allowed"
e.N$T8(n)
this.N$N8(e)}{let e=new f(t.n,"N$S8",Z)
e.title="Leniency"
e.N$z2=0
e.type=0
e.defaultValue=0
e.N$89()
e.N$T8(new u(t.n,"N$k8","Lenient",2))
e.N$59.N$U8="Allow answers with unneeded or duplicated accidentals."
e.N$89()
e.N$T8(new u(t.n,"N$k8","Naturals Only",1))
e.N$59.N$U8="Only allow unneeded naturals."
e.N$89()
e.N$T8(new u(t.n,"N$k8","Strict",0))
e.N$59.N$U8="Disallow answers with unneeded or duplicated accidentals."
this.N$N8(e)}{let e=new f(t.n,"N$S8",Q)
e.title="Note Filter"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new u(t.n,"N$AQ",0))
e.N$T8(new u(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)
this.N$Z8(18)
this.N$18(18).defaultValue=i.N$97}this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)
{let e=new f(t.n,"N$S8",I)
e.title="Reset Answer"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new u(t.n,"N$AQ",0))
e.N$T8(new u(t.n,"N$AQ",1))
this.N$N8(e)}}N$4tt(){let t=this.N$G2(A)
let e=this.N$G2(k)
let s=this.N$G2(Q)
let i=this.N$G2("Note")
let n=this.N$E5
let l=this.N$n8(x)
let r=l==2
let $=a.N$iZ(n)
let N=a.N$sZ(n)
a.N$sZ(n)&&(r=false)
e.N$Q2=!r
t.N$Q2=$
$&&(t.value=false)
let h=this.N$n8(M)==2||$||N
s.N$Q2=h
h&&(s.value=false)
let u=this.N$n8(Q)
i.N$Q2=!u}N$l8(t){let e=t.key
e!=x&&e!=M&&e!=Q&&e!="NoteNameStyle"||this.N$4tt()}}t.$.N$Out=D
class F extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Dut",["N$Ctt",this.#bi,"N$ent",this.#Vi,"N$Ott",this.#xi,"N$gZ",this.#G,"N$nrt",this.#$n,"N$r4",this.#Mi,"N$bnt",this.#Ri,"N$xnt",this.#Pi,"N$Ent",this.#Oi,"N$40",this.#mt,"N$bZ",this.#L,"label",this.#Qt,"N$80",this.#St,"N$E5",this.#Gt,"N$J5",this.#kt,"N$crt",this.#un,"N$Ltt",this.#Zi,"range",this.#Wt])}#Mi=0
#$n=[]
#Zi=0
#Gt=0
#un=0
#mt=null
#Wt=null
#xi=false
#bi=0
#Vi=null
#G=0
#L=0
#Qt=null
#St=null
#kt=0
#Ri=null
#Oi=0
#Pi=0
static get N$U6(){return D}N$Xtt(){let e=this.N$B6==0
let s=new g
s.N$gZ=this.#G
s.N$bZ=this.#L
s.N$r5=this.#Wt
s.N$s5=2
s.N$n5=15.5
s.N$80=this.#St
s.N$40=this.#mt
e&&(s.N$EZ=1)
let i=[new $(t.n,"N$bY",this.#Oi,this.#Pi)]
let n=new d(t.n,"N$G5",i)
n.label=this.#Qt
n.N$J5=this.#kt
s.N$q5(n)
let l=N.N$DY(this.#Oi,this.#G)
let r
r=this.#bi==0?0:this.#bi==1?1:2
this.N$u3(2020,{["accidental-type"]:this.#Pi,["accidental-layout"]:r,["position"]:this.#Oi,["ax-label"]:"Position",["ax-value"]:l})
this.N$O7(s)}N$prt(t,e){return a.N$aZ(t[m],e,this.#Gt)}N$drt(t){let s=t[S]
if(s===void 0)return null
let n=t[y]
let l=this.#$n[n]
e.assert(l)
let r=l.position
let $=this.#Wt?i.N$a2(this.#Wt,r,s):null
$||this.N$Q6("!lzR",null)
return $}N$art(s){let i=s[y]
let n=s[m]
let r=s[T]
let $=this.#$n[i]
e.assert($)
return new l(t.n,"N$0G",$.N$gZ,n,r,$.position)}get N$p7(){return 1}get N$d7(){return 3}N$t7(){let s=this.#Oi
let n=this.#Ri
e.assert(n)
if(this.#Zi==0){s=e.mod(s,7)
n=new $(t.n,"N$bY",e.mod(n.position,7),n.N$mY)}let l=new $(t.n,"N$bY",s,this.#Pi)
let r=this.N$T6.N$n8(Z)
let N=i.N$d2(l,n,this.#G,this.#L,r)
this.N$E7(N,this.#Mi,null)}N$B3(){e.assert(this.#Ri)
this.#Oi=this.#Ri.position
this.#Pi=this.#Ri.N$mY
this.N$Xtt()}N$V3(){let t=this.N$T6
t.N$c2
let e=t.N$i4
let s=t.range
let n=t.N$E5
let l=t.N$e4
let r=t.N$n8(M)
let $=t.N$n8(x)
let N=t.N$n8(v)
let a=t.N$n8(k)
let h=[]
let u=t.N$n8(Q)?t.N$n8("Note"):null
let o
if(r>0){o=[-1,0,1]
if(r>1){o.push(-2)
o.push(2)
u=null}}else{o=[-100]
this.#Pi=-100}let f=i.N$l2(t,N,u)
$!=2&&(a=0)
let g={[y]:f.length,[m]:e,[T]:o,[b]:l}
$==1&&(g[S]=12)
this.N$y7=f.length?g:null
this.#$n=f
this.#bi=r
this.#Zi=$
this.#Gt=n
this.#un=a
this.#Mi=t.N$r4
this.#Vi=u
this.#Wt=s
this.#xi=f.length==1&&e.length==1&&o.length<2
f.length==0?h.push(18):this.#xi&&h.push(4)
let d=t.N$n8(A)
if(d){this.#mt=new p
this.#mt.N$E5=n
this.#mt.N$S5=N}else this.#mt=null
t.N$X3=c.N$jet(h)}N$G3(){this.#Mi==2&&this.N$N7(2)}N$P7(s,i,n){let l=s[y]
let r=s[m]
let $=s[T]
if(i){let e=i[y]
let s=i[m]
let N=i[T]
if(l==e&&r==s&&$==N){if(n>.5){this.#xi=true
this.N$T6.N$J3||(this.N$T6.N$X3=[new c(t.n,"N$Ct",4)])}if(!this.#xi)return false}}let N=this.N$art(s)
if(this.#Vi&&!e.includes(this.#Vi,N.tag))return false
if(a.N$sZ(this.#Gt)){let t=this.N$prt(s,N)
return a.N$lZ(t.tag,this.#Gt,true)}return true}N$k3(s){let i=s[y]
let n=s[m]
let h=s[b]
let u=this.N$art(s)
let o=this.#$n[i]
e.assert(o)
let c=o.N$gZ
let f
let g=this.#Gt
let d=null
let p=null
if(a.N$sZ(this.#Gt)){let e=this.N$prt(s,u).tag
if(g==9){d=N.N$YY(e,0)
p=N.N$ZY(e,0)}else if(g==10){d=N.N$YY(e,1)
p=N.N$ZY(e,1)}else if(g==12){d=N.N$XY(e,true)
p=N.N$VY(e,true)}else{d=N.N$XY(e,false)
p=N.N$VY(e,false)}if(this.#un!=0){let e=u.N$zG
let s=new l(t.n,"N$GG",5,e)
let i=new l(t.n,"N$GG",65,e)
let n=s.N$1G(c)
let $=i.N$1G(c)
if(this.#Wt){n=this.#Wt.clamp(n)
$=this.#Wt.clamp($)}f=new r(t.n,"N$J",n,$)}else f=this.N$drt(s)}else{d=N.N$LY(u.tag,u.N$zG,this.#Gt,this.#un)
p=N.N$AY(u.tag,u.N$zG,this.#Gt,this.#un)
f=this.N$drt(s)}if(this.N$T6.N$n8(I)){this.#Pi=-100
this.#Oi=0}this.#Ri=new $(t.n,"N$bY",u.N$1G(c),u.N$6G(n))
let T=new w
T.N$T5=d
T.N$N5=p
this.#G=c
this.#L=n
this.#Qt=T
this.#kt=h
this.#St=f
this.N$T7()
this.N$Xtt()}N$Vtt(t){let e=t["accidental-type"]
let s=t["delta"]
let i=t["position"]
e!==void 0?this.#Pi=e:s!==void 0&&this.#Wt?this.#Oi=this.#Wt.clamp(this.#Oi+s):i!==void 0&&this.#Wt&&(this.#Oi=this.#Wt.clamp(i))
this.N$Xtt()}N$Jtt(t){let e=t["position"]
if(e!==void 0){let t=Math.round(e)
this.#Oi=this.#Wt?.clamp(t)??t}this.N$Xtt()}N$m7(t,e){t==3015?this.N$Vtt(e):t==3016?this.N$Jtt(e):super.N$m7(t,e)}N$w7(e){let s=this.N$art(e)
let i=new n(t.n,"N$xt",2)
i.N$Mt(s.N$0,0,1)
return i}}t.$.N$Mut=F})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$Hit,t.$.N$vn),l=t.$.N$pn,r=(t.$.N$Lit,t.$.N$an,t.$.N$Fit,t.$.N$on,t.$.N$zit),$=t.$.N$Uit,N=t.$.N$4st,a=t.$.N$not,h=t.$.N$aot,u=t.$.N$Zst,o=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const c="Pitch"
const f="AccidentalNameStyle"
const g="ActiveTags"
const d="UseReference"
const p="ReferenceNote"
class w extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Note Ear Training"}get prefix(){return"ear-note"}static get N$t8(){let t=new h
t.N$Y4("ear-note")
t.N$net(g,[0,1,2,3,4,5,6,7,8,9,10,11])
t.N$eet(p,d)
t.N$ret("Speed",[1e3,750,500,333,250,125])
t.N$84()
t.N$44()
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])
t.N$ret(f,[0,1,2])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
return t}N$49(){{let e=new o(t.n,"N$S8",g)
e.title="Notes"
e.type=1
e.defaultValue=[0,2,4,5,7,9,11]
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
e.N$T8(new a(t.n,"N$AQ",2))
e.N$T8(new a(t.n,"N$AQ",3))
e.N$T8(new a(t.n,"N$AQ",4))
e.N$T8(new a(t.n,"N$AQ",5))
e.N$T8(new a(t.n,"N$AQ",6))
e.N$T8(new a(t.n,"N$AQ",7))
e.N$T8(new a(t.n,"N$AQ",8))
e.N$T8(new a(t.n,"N$AQ",9))
e.N$T8(new a(t.n,"N$AQ",10))
e.N$T8(new a(t.n,"N$AQ",11))
this.N$N8(e)
this.N$89()
this.N$vrt()}{let e=new o(t.n,"N$S8",d)
e.title="Reference Note"
e.type=0
e.N$z2=3
e.defaultValue=true
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new o(t.n,"N$S8",p)
e.title="Pitch"
e.type=4
e.N$z2=2
e.defaultValue=60
this.N$N8(e)
this.N$89()}this.N$Z8(17)
this.N$89()
this.N$Z8(7)
this.N$Z8(8)
this.N$89()
this.N$08(6,[0,11,1,2,3,4,13,5,6,12,7,8,9,10,14])
{let e=new o(t.n,"N$S8",f)
e.title="Accidental Names"
e.defaultValue=0
e.N$T8(new a(t.n,"N$k8","Both",0))
e.N$89()
e.N$T8(new a(t.n,"N$k8","Sharps Only",1))
e.N$T8(new a(t.n,"N$k8","Flats Only",2))
this.N$N8(e)}this.N$89()
this.N$Z8(13)
this.N$18(13).defaultValue=0
for(let t of this.N$68(8))t.N$Qet="Range determines the available pitches for the question note."}N$Unt(t,e){let s=t
if(!e.includes(t)){let i=t
let n=t
for(let t=0;t<10;t++){i+=12
n-=12
if(e.includes(n)){s=n
break}if(e.includes(i)){s=i
break}}}return s}N$vrt(){let t=this.N$G2(g)
for(let e of t.N$V2){let t=e.tag
let s=this.N$mrt(t,true)
e.text=null
e.N$e1=s
e.N$I8=()=>{let e
e=this.N$grt?this.N$yrt(t,false):this.N$mrt(t,false)
return"musictype:"+e}}}N$znt(){let e=this.N$d8
let s=new n(t.n,"N$Ct",e)
let i=this.N$G2(p)
let l=i.value
let r=s.N$Pt
if(!r.includes(l)){let t=this.N$Unt(l,s.N$Pt)
i.defaultValue=t
i.N$48()}i.tag=e}N$4tt(){let t=this.N$E5
let e=this.N$G2(g)
let s=this.N$G2(d)
let i=this.N$G2(p)
let n=$.N$sZ(t)
let l=s.value
let r=t==9||t==10
for(let t of e.N$V2){let e
let s
if(n){e=this.N$yrt(t.tag,true)
s=this.N$brt(t.tag)}else{e=this.N$mrt(t.tag,true)
s=this.N$wrt(t.tag)}t.N$m8=null
t.N$e1=e
t.N$R2=s}e.title=r?"Scale Degrees":"Notes"
if(n){i.title="Reference Note"
s.value=true}else i.title="Pitch"
s.N$Q2=n
i.N$Q2=!n&&!l}N$l8(t){let e=t.N$58
let s=t.key
e==7?this.N$znt():e==6?this.N$4tt():s!=d&&s!=f||this.N$4tt()}N$Ert(t){let e=[15,16,25,26,35,45,46,55,56,65,66,75]
let s=this.N$E5
let i=e[t%12]
s!=10&&s!=12||(t==3?i=34:t==8?i=64:t==10&&(i=74))
return i}N$Srt(t){let e=[15,24,25,34,35,45,54,55,64,65,74,75]
let s=e[t%12]
this.N$E5==10&&(t==3?s=34:t==8?s=64:t==10&&(s=74))
return s}N$xrt(t,e,s,i){let n=this.N$n8(f)
if(n==0)return i?t:t+"/"+e
if(n==1)return t
if(n==2)return e
return""}get N$grt(){return $.N$sZ(this.N$E5)}N$wrt(t){let e=this.N$E5
let s=this.N$n8(f)
return r.N$qY(t,e,s,false)}N$brt(t){let e=this.N$E5
let s=this.N$Ert(t)
let i=this.N$Srt(t)
let n=e==12
let l
let N
if(e==9||e==10){let t=$.N$uZ(e)
l=r.N$GY(s,t)
N=r.N$GY(i,t)}else{l=r.N$XY(s,n)
N=r.N$XY(i,n)}return this.N$xrt(l,N,"/",i==s)}N$mrt(t,e){let s=this.N$E5
let i=this.N$n8(f)
return e?r.N$RY(t,s,i,false):r.N$IY(t,s,i,false)}N$yrt(t,e){let s=this.N$E5
this.N$n8(f)
let i=this.N$Ert(t)
let n=this.N$Srt(t)
let l=s==12
let N
let a
if(s==9||s==10){let t=$.N$uZ(s)
if(e){N=r.N$ZY(i,t)
a=r.N$ZY(n,t)}else{N=r.N$YY(i,t)
a=r.N$YY(n,t)}}else{N=r.N$XY(i,l)
a=r.N$XY(n,l)}return this.N$xrt(N,a,e?" or ":" -- ",n==i)}}t.$.N$Put=w
class y extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$But",["N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$Vnt",this.#tn,"N$5nt",this.#sn,"N$Znt",this.#in,"N$Knt",this.#nn,"N$9nt",this.#ln,"N$Wnt",this.#rn])}#Mi=0
#Fi=0
#rn=0
#tn=false
#xi=false
#nn=0
#in=null
#sn=null
#ln=null
static get N$U6(){return w}N$4nt(e){let s=new l(t.n,"N$xt",this.N$T6.N$d8)
s.N$Mt(e,0,this.#rn)
return s}N$Trt(t){function e(t,e){if(e===0)return 0
while(t<0)t+=e
return t%e}let s=this.N$T6
if(s.N$grt){let i=s.N$n8(p)
return e(t-i,12)}return e(t,12)}N$trt(){let t=this.N$k6?.N$G??null
let e=this.#ln?.N$G??null
this.N$u3(2009,{["question-sequence"]:t,["reference-sequence"]:e,["reference-label"]:this.#in,["reference-ax-label"]:this.#sn})}get N$p7(){return 5}get N$d7(){return 1}N$n7(t){this.N$E7(t==this.#Fi,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$m7(t,s){if(t==3011){let t=s["playing"]
let i=s["sequence-id"]
if(this.#ln&&i==this.#ln.N$vt)if(t){let t=this.N$T6.N$n8(g)
let s=this.N$Trt(this.#nn)
let i=this.#ln.N$gt
e.includes(t,s)&&this.N$u3(2014,{["reference"]:true,["duration"]:i,["object"]:[s]})}else if(this.#tn){this.#tn=false
this.N$x7(this.N$k6)}}else super.N$m7(t,s)}N$V3(){let t=this.N$T6
let s=t.N$d8
let n=t.N$t4
let l=t.N$n8(g)
let r=i.N$n2(s,n).N$Y()
let $=r.filter(t=>{let s=this.N$Trt(t)
return e.includes(l,s)})
let N=[]
this.#xi=$.length==1
this.#xi?N.push(5):$.length==0&&N.push(1)
this.N$y7={[c]:$}
t.N$X3=u.N$jet(N)}N$G3(){let t=this.N$T6
let e=t.N$d8
let s=t.N$E5
t.N$n8(f)
let n=t.N$n8(d)
let l=t.N$n8(g)
let N=t.N$o4
let a=t.N$r4
this.N$N7(e)
let h=[]
$.N$sZ(s)&&(n=true)
this.#rn=N
this.#Mi=a
if(n){this.#nn=t.N$n8(p)
this.#tn=true
this.#ln=this.N$4nt(this.#nn)
this.#in=t.N$mrt(this.#nn,false)
this.#sn=t.N$mrt(this.#nn,true)}else{this.#nn=0
this.#tn=false
this.#ln=null
this.#in=null
this.#sn=null}for(let e=0;e<12;e++){let n
let N
let a
if($.N$sZ(s)){n=t.N$yrt(e,false)
N=t.N$yrt(e,true)}else if(s==7||s==8){n=r.N$xY(e,s)
N=n}else{n=t.N$mrt(e,false)
N=t.N$mrt(e,true)
a=i.N$i2(e)}h.push({title:n,ax:N,tag:e,active:l.includes(e),shortcut:a})}let u
u=s==11?[[9,10,11],[0,1,2],[3,4,5],[6,7,8]]:[[0,1,2],[3,4,5],[6,7,8],[9,10,11]]
this.N$C7(h,0,{["default"]:u})}N$P7(t,e,s){let i=t[c]
if(e){let t=e[c]
if(i==t)return this.#xi}return true}N$w7(t){let e=t[c]
return this.N$4nt(e)}N$k3(t){this.N$trt()
let e=t[c]
this.#Fi=this.N$Trt(e)
this.N$T7()
this.#tn?this.N$x7(this.#ln):this.N$x7(this.N$k6)}}t.$.N$Hut=y})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$Sut,t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),l=(t.$.N$fit,t.$.N$Lit,t.$.N$Cit),r=(t.$.N$Fit,t.$.N$Ait,t.$.N$nst,t.$.N$on,t.$.N$qit,t.$.N$zit),$=t.$.N$Uit,N=t.$.N$4st,a=t.$.N$not,h=t.$.N$aot,u=t.$.N$Zst,o=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),c=(t.$.N$yot,t.$.N$bot,t.$.N$rst),f=t.$.N$sst,g=t.$.N$fst
const d="Helpers"
const p="Positions"
const w="Accidentals"
const y="UsesNoteFilter"
const m="PairIndex"
const T="KeySignature"
const S="AccidentalType"
const b="NoteValue"
function x(t){t||(t=i.N$97)
return e.without(t,4,34,26,66)}class v extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Note Identification"}static get N$t8(){let t=new h
let s=e.without(i.N$97,66)
t.N$Y4("note")
t.N$Z4()
t.N$14()
t.N$net("KeySignature",[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7])
t.N$uet((t,i,n)=>{let l=i[w]
let r=i[y]
let $=i["Note"]
let N=r&&e.includes($,66)
n.N$Let((l?1:0)|(r?16:0)|(N?8:0))
r&&n.N$ket(s,$)},(t,e,i,n)=>{let l=i.N$j()
let r=false
let $=false
let N=[]
if(l==2){r=true
$=true
N=x(null)}else{l===null&&(l=0)
r=(l&1)>0
$=(l&16)>0
if($){N=i.N$wet(s);(l&8)>0&&N.push(66)}}e[w]=r?1:0
e[y]=$?1:0
e["Note"]=N})
t.N$ret("NoteNameStyle",[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$ret(p,[0,1,2])
t.N$24(d)
t.N$iet()
t.N$set()
t.N$oet()
t.N$net("NoteValue",[0,1,2])
t.N$j4=function(e,s){t.N$H4=s.length<=6}
return t}get prefix(){return"note"}N$49(){this.N$Z8(2)
this.N$89()
this.N$Z8(4)
{let e=new o(t.n,"N$S8",p)
e.title="Positions"
e.N$z2=0
e.type=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$k8","Lines and Spaces",0))
e.N$89()
e.N$T8(new a(t.n,"N$k8","Lines Only",1))
e.N$T8(new a(t.n,"N$k8","Spaces Only",2))
this.N$N8(e)}this.N$89()
this.N$Z8(15)
this.N$18(15).defaultValue=[0]
this.N$89()
this.N$Z8(5)
this.N$89()
this.N$08(6,[0,11,1,2,3,4,13,5,6,12,7,8,9,10,14])
{let e=new o(t.n,"N$S8",d)
e.title="Helpers"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)}{this.N$89()
let e=new o(t.n,"N$S8",w)
e.title="Accidentals"
e.N$z2=3
e.type=0
e.defaultValue=1
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$N8(e)}{let e=new o(t.n,"N$S8",y)
e.title="Note Filter"
e.N$z2=3
e.type=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$AQ",0))
e.N$T8(new a(t.n,"N$AQ",1))
this.N$89()
this.N$N8(e)
this.N$Z8(18)
this.N$18(18).defaultValue=i.N$97}this.N$89()
this.N$Z8(12)}N$4tt(){let t=this.N$E5
let e=$.N$iZ(t)
let s=$.N$sZ(t)
let i=this.N$G2(d)
let n=this.N$G2(y)
let l=this.N$G2("Note")
n.N$Q2=e||s;(e||s)&&(n.value=false)
i.N$Q2=e
e&&(i.value=false)
let r=this.N$n8(y)
l.N$Q2=!r}N$l8(t){(t.N$58==6||t.key==y)&&this.N$4tt()}}t.$.N$jut=v
class M extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Iut",["N$ent",this.#Vi,"N$Ott",this.#xi,"N$nrt",this.#$n,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$40",this.#mt,"N$E5",this.#Gt,"range",this.#Wt,"N$Nrt",this.#on])}#Mi=0
#$n=null
#Gt=0
#mt=null
#Wt=null
#Fi=0
#Vi=null
#xi=false
#on=false
static get N$U6(){return v}N$art(s){let i=s[m]
let n=s[T]
let r=s[S]
let $=this.#$n?.[i]
e.assert($)
return new l(t.n,"N$0G",$.N$gZ,n,r,$.position)}N$prt(t,e){return $.N$aZ(t[T],e,this.#Gt)}get N$p7(){return 1}get N$d7(){return 1}N$n7(t){let e=t==this.#Fi
this.N$E7(e,this.#Mi,[t])}N$B3(){this.N$L7([this.#Fi])}N$V3(){let t=this.N$T6
t.N$c2
let e=t.N$i4
let s=t.N$E5
let n=t.N$e4
let l=t.N$n8(p)
let r=t.N$n8(w)>0
let $=[]
let N=t.N$n8(y)?t.N$n8("Note"):null
s==13&&(N=x(N))
let a
if(r){a=[-1,0,1]
if(s==7||s==8){a.push(-2)
a.push(2)}}else a=[-100]
let h=i.N$l2(t,l,N)
this.generator.N$b7=h.length?{[m]:h.length,[T]:e,[S]:a,[b]:n}:null
this.#$n=h
this.#Mi=t.N$r4
this.#xi=h.length==1&&e.length==1&&a.length<2
h.length==0?$.push(18):this.#xi&&$.push(4)
this.#Wt=t.range
let o=t.N$n8(d)
if(o){this.#mt=new g
this.#mt.N$E5=s
this.#mt.N$S5=l}else this.#mt=null
this.#Gt=s
this.#on=r
this.#Vi=N
t.N$X3=u.N$jet($)}N$G3(){let t=[]
let s
const n=(e,s)=>{let i=r.N$xY(e,this.#Gt)
t.push({title:i,tag:e,active:true,shortcut:s})}
if($.N$iZ(this.#Gt)){n(0,"0")
n(1,"1")
n(2,"2")
n(3,"3")
n(4,"4")
n(5,"5")
n(6,"6")
n(7,"7")
n(8,"8")
n(9,"9")
n(10,"T")
n(11,"E")
s=[[0,1,2,3],[4,5,6,7],[8,9,10,11]]}else if($.N$sZ(this.#Gt)){let e=$.N$uZ(this.#Gt)
let i=$.N$oZ(this.#Gt)
let n=e==0
let l=this.#Gt==12
let N=this.#on
let a=$.N$fZ(this.#Gt,N)
for(let s of a){let n
let $
if(i){n=r.N$YY(s,e)
$=r.N$ZY(s,e)}else{n=r.N$XY(s,l)
$=r.N$VY(s,l)}t.push({title:n,ax:$,tag:s,active:true})}if(n)s=[[16,26,null,46,56,66,null],[15,25,35,45,55,65,75],[null,24,34,null,54,64,74]]
else{t.push({title:"Minor",short:"m",tag:1e3,textOnly:true})
s=[[16,26,35,46,56,65,75],[15,25,34,45,55,64,74],[null,24,null,null,54,null,1e3]]}if(!N){s[0]=[null,null,null,null,null,null,null]
s[2]=[null,null,null,null,null,null,1e3]}}else{let n=this.#Gt
let l=this.#Vi
for(let s of i.N$97)t.push({title:r.N$TY(s,n),ax:r.N$NY(s,n),tag:s,active:!l||e.includes(l,s),shortcut:i.N$i2(s)})
s=i.N$87(this.#Gt,l)}this.N$C7(t,0,{["default"]:s})
this.#Mi==2&&this.N$N7(2)}N$P7(s,i,n){let l=s[m]
let r=s[T]
let N=s[S]
if(i){let e=i[m]
let s=i[T]
let $=i[S]
if(l==e&&r==s&&N==$){if(n>.5){this.#xi=true
this.N$T6.N$J3||(this.N$T6.N$X3=[new u(t.n,"N$Ct",4)])}if(!this.#xi)return false}}let a=this.N$art(s)
if(this.#Vi&&!e.includes(this.#Vi,a.tag))return false
if($.N$sZ(this.#Gt)){let t=this.N$prt(s,a)
return $.N$lZ(t.tag,this.#Gt,this.#on)}return true}N$k3(s){let i=s[m]
let n=s[T]
let l=s[b]
let r=this.#$n?.[i]
e.assert(r)
let N=this.N$art(s)
let a=new c
a.N$gZ=r.N$gZ
a.N$bZ=n
a.N$40=this.#mt
a.N$n5=15.5
a.N$r5=this.#Wt
let h=[N]
let u=new f(t.n,"N$R5",h)
u.N$J5=l
a.N$q5(u)
this.#Gt==7||this.#Gt==8?this.#Fi=N.N$0%12:$.N$sZ(this.#Gt)?this.#Fi=this.N$prt(s,N).tag:this.#Fi=N.tag
this.N$T7()
this.N$O7(a)}N$w7(e){let s=this.N$art(e)
let i=new n(t.n,"N$xt",2)
i.N$Mt(s.N$0,0,1)
return i}}t.$.N$Fut=M})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$Cot,t.$.N$kot,t.$.N$5st),n=(t.$.N$gn,t.$.N$Ust,t.$.N$pn),l=(t.$.N$Tit,t.$.N$Nit,t.$.N$Cit),r=(t.$.N$yn,t.$.N$Fit,t.$.N$Ait,t.$.N$nst,t.$.N$on,t.$.N$Oit),$=(t.$.N$Zot,t.$.N$qit,t.$.N$Dit),N=(t.$.N$Rit,t.$.N$zit),a=t.$.N$4st,h=(t.$.N$0ot,t.$.N$qut,t.$.N$not),u=t.$.N$aot,o=t.$.N$Zst,c=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),f=(t.$.N$yot,t.$.N$bot,t.$.N$Aot,t.$.N$rst),g=t.$.N$sst,d=(t.$.N$Oot,t.$.N$ust)
t.$.N$Mot,t.$.N$pst
const p="Clef"
const w="TagIndexKey"
const y="Scale"
const m="Octave"
const T="Filter"
const S="QuestionMode"
const b="Landing"
const x="NoteValue"
const v="ComputedNoteTag"
const M="ComputedScaleTag"
const Q="ComputedOctave"
class k extends a{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Scale Construction"}static get N$t8(){let t=new u
let e=i.N$97
let s=[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7]
t.N$Y4("scale-construction")
t.N$Z4()
t.N$54()
t.N$net(y,[0,10,11,12,20,21,22,23,24,25,26])
t.N$uet(function(t,i,n){if(i[T]==1){n.N$rnt(true)
n.N$ket(e,i["Note"])}else{n.N$rnt(false)
n.N$ket(s,i["KeySignature"])}},function(t,i,n,l){if(n.N$B()){i[T]=1
i["Note"]=n.N$wet(e)}else{i[T]=0
i["KeySignature"]=n.N$wet(s)}})
t.N$ret(S,[0,2,1])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$net("NoteValue",[0,1,2])
return t}get prefix(){return"scale-construction"}N$49(){function e(e){let s=N.N$BY(e)
return new h(t.n,"N$k8",s,e)}this.N$Z8(2)
this.N$89()
this.N$Z8(3)
{let s=new c(t.n,"N$S8",y)
s.title="Scales"
s.type=1
s.N$z2=1
s.defaultValue=[0,10,11,12]
s.N$T8(e(0))
s.N$T8(e(10))
s.N$T8(e(11))
s.N$T8(e(12))
s.N$89()
s.N$T8(e(20))
s.N$T8(e(21))
s.N$T8(e(22))
s.N$T8(e(23))
s.N$T8(e(24))
s.N$T8(e(25))
s.N$T8(e(26))
this.N$89()
this.N$N8(s)}{let e=new c(t.n,"N$S8",T)
e.title="Filter"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$T8(new h(t.n,"N$k8","By Key Signature",0))
e.N$T8(new h(t.n,"N$k8","By Tonic",1))
this.N$89()
this.N$N8(e)}this.N$Z8(15)
this.N$18(15).defaultValue=[-3,-2,-1,0,1,2,3]
this.N$Z8(18)
this.N$18(18).title="Tonics"
{this.N$89()
let e=new c(t.n,"N$S8",S)
e.title="Question Mode"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$89()
e.N$T8(new h(t.n,"N$g4","Accidentals","Accidentals",0))
e.N$59.N$U8="Select the correct accidentals for the specified scale."
e.N$89()
e.N$T8(new h(t.n,"N$g4","Tonic (Any Octave)","Any Octave",2))
e.N$59.N$U8="Select the staff position for the tonic of the specified scale. Any octave is acceptable."
e.N$89()
e.N$T8(new h(t.n,"N$g4","Tonic (Highlighted Range)","Highlighted Range",1))
e.N$59.N$U8="Select the staff position for the tonic of the specified scale and highlighted range."
this.N$N8(e)}this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)}N$l8(t){let e=t.key
if(e==T){let t=this.N$n8(T)==0
this.N$G2("KeySignature").N$Q2=!t
this.N$G2("Note").N$Q2=t}}}t.$.N$Rut=k
class A extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$zut",["N$Mrt",this.#cn,"N$gZ",this.#G,"N$Rtt",this.#vi,"N$r4",this.#Mi,"N$Brt",this.#fn,"N$ztt",this.#Qi,"N$Prt",this.#gn,"N$Ent",this.#Oi,"N$Htt",this.#ki,"N$jtt",this.#Ai,"N$bZ",this.#L,"label",this.#Qt,"N$80",this.#St,"N$J5",this.#kt,"N$krt",this.#dn,"N$Itt",this.#Ii,"N$Ltt",this.#Zi,"range",this.#Wt,"N$Art",this.#pn,"selectedIndex",this.#Zt])}#Mi=0
#dn={}
#pn=[]
#cn=0
#Wt=null
#Zi=0
#ki=false
#Ai=false
#gn=[]
#G=0
#L=0
#Qt=null
#kt=0
#Zt=0
#Ii=[]
#vi=[]
#Qi=[]
#St=null
#Oi=0
#fn=0
static get N$U6(){return k}N$Xtt(){let s=this.N$B6==0
this.#Ai&&(s=false)
let i=new f
let n=null
let l=null
let r=null
let a,h
i.N$gZ=this.#G
i.N$r5=this.#Wt
i.N$s5=2
i.N$80=this.#St
if(this.#Zi==0){i.N$p5=this.#Qt
i.options=1
i.N$n5=20
i.N$bZ=0
i.N$s5=1
let u=[]
for(let e=0;e<this.#Ii.length;e++){let s=this.#Ii[e]
let i=this.#Qi[e]
u.push(new $(t.n,"N$bY",s,i))}a=this.#Ii[this.#Zt]
h=this.#Qi[this.#Zt]
this.N$Frt()&&(n=this.#ki?"This note cannot\nbe modified.":"Select a note to modify.")
e.each(u,(e,n)=>{let l=new g(t.n,"N$G5",[e])
l.N$J5=this.#kt
s&&n==this.#Zt&&(l.selectedIndex=0)
i.N$q5(l)})
r="Selected Note"
l=N.N$DY(a,this.#G)}else{i.N$n5=15.5
i.N$bZ=this.#L
let e=new $(t.n,"N$bY",this.#Oi,-100)
let s=new g(t.n,"N$G5",[e])
s.label=this.#Qt
i.N$q5(s)
a=this.#Oi
h=-100
r="Position"
l=N.N$DY(this.#Oi,this.#G)}s&&(i.N$EZ=4)
this.N$u3(2020,{["accidental-type"]:h,["accidental-layout"]:this.#cn,["position"]:a,["immutable-label"]:n,["ax-label"]:r,["ax-value"]:l})
this.N$O7(i)}N$Frt(){return this.#Zi==0&&(this.#Zt==0||this.#Zt==this.#Ii.length-1)}get N$p7(){return 1}get N$d7(){return 3}N$t7(){let t=false
if(this.#Zi==0){let e=$.N$yY(this.#Ii,this.#vi)
let s=$.N$yY(this.#Ii,this.#Qi)
t=i.N$v2(s,e,this.#G,this.#L,2)}else this.#Zi==1?t=this.#Oi==this.#fn:this.#Zi==2&&(t=e.mod(this.#Oi,7)==e.mod(this.#fn,7))
this.N$E7(t,this.#Mi,null)}N$S7(t){if(t!=0){this.#Ai=true
this.N$Xtt()}}N$B3(){this.#Zi==0?this.#Qi=this.#vi.slice(0):this.#Oi=this.#fn
this.N$Xtt()}N$V3(){let t=this.N$T6
let s=t.N$c2
let n=t.range
let r=t.N$i4
let $=t.N$u4
let N=t.N$e4
let a=t.N$n8(S)
let h=t.N$n8(y)
let u=t.N$n8(T)
let c=n.minimum
let f=n.maximum
let g=[]
a==0&&(f-=7)
function d(t,e){let s=e%7
let i=Math.floor(e/7)
return t<s?i+1:i}let v={}
let M=false
e.each(s,t=>{let e=l.N$XG(t,c)
let s=l.N$XG(t,f)
for(let i=0;i<7;i++){let n=d(i,e)
let l=d(i,s+1)-n
v[t+","+i]={N$Irt:n,count:l}
l&&(M=true)}})
let Q=false
let k=i.N$p2(h,u,r,$)
let A=k.filter(t=>{let e=t.N$27
let i=t.scale
let n=l.N$VG(e)
i!=11&&i!=12||e!=46&&e!=16&&e!=56||(Q=true)
return s.some(t=>{let e=v[t+","+n]
return e&&e.count>0})})
let I=0
a==0&&(I=Q?4:3)
u==1&&k.length==0?g.push(17):A.length<k.length&&(a==0?g.push(16):g.push(15))
this.#Wt=t.range
this.#dn=v
this.#pn=A
this.#Zi=a
this.#cn=I
this.N$y7=A.length?{[p]:s,[w]:A.length,[m]:120,[b]:12,[x]:N}:null
t.N$X3=o.N$jet(g)}N$G3(){let t=this.N$T6
this.#Mi=t.N$r4
this.#Mi==2&&this.N$N7(2)}N$P7(t,e,s){let i=t[w]
if(e){let t=e[w]
if(i==t&&this.#pn.length>1)return false}return true}N$g7(e){let s=e[p]
let i=e[w]
let n=e[m]
let r=this.#pn[i]
if(!r)return false
let $=r.N$27
let N=l.N$VG($)
let a=this.#dn[s+","+N]
if(!a||!a.count)return false
let h=a.N$Irt+n%a.count
new l(t.n,"N$GG",$,h)
e[v]=$
e[M]=r.scale
e[Q]=h
return true}N$k3(s){e.assert(this.#Wt)
let n=s[p]
let $=s[b]
let a=s[x]
let h=s[v]
let u=s[M]
let o=s[Q]
let c=new l(t.n,"N$GG",h,o)
let f=new r(t.n,"N$AQ",u)
let g=null
let w=[]
let y=[]
let m=[]
let T=0
let S
let k=new d
let A=null
if(this.#Zi==0){S=0
A=f.N$hY(c,0)
let t=A.length-1
e.each(A,(e,s)=>{let i=e.N$1G(n)
let l=e.N$6G(0)
w.push(i)
y.push(l)
s==0||s==t?m.push(l):m.push(-100)})
k.N$T5=N.N$HY(u,h,0)
k.N$N5=N.N$FY(u,h,0)}else{T=c.N$1G(n)
S=f.N$dY(c)
A=[c]
this.#Zi==1&&(g=i.N$a2(this.#Wt,T,$))
k.N$T5=N.N$BY(u)
k.N$N5=N.N$tZ(u)+"?"}t.$.N$Qst.log(`$D$Q8$${this.#Zi}$D$R8$${h}$D$S8$${o}$D$T8$${w}`)
this.#G=n
this.#L=S
this.#Ii=w
this.#kt=a
this.#vi=y
this.#Qi=m
this.#fn=T
this.#St=g
this.#gn=A
this.#Qt=k
this.#Zt=0
this.#ki=false
this.#Ai=false
this.N$T7()
this.N$Xtt()}N$w7(e){let s=new n(t.n,"N$xt",2)
let i=this.#Zi==0?.33:1
for(let t of this.#gn)s.N$Ot(t.N$0,i)
return s}N$Vtt(t){e.assert(this.#Wt)
let s=t["accidental-type"]
let i=t["delta"]
let n=t["position"]
if(this.#Zi==0){if(s!==void 0){if(this.N$Frt())return
this.#Qi[this.#Zt]=s}else if(i!==void 0){this.#Zt+=i
this.#Zt<0?this.#Zt=0:this.#Zt>=this.#Ii.length&&(this.#Zt=this.#Ii.length-1)
this.#Zt!=0&&(this.#ki=true)}else if(n!==void 0){let t=this.#Ii.indexOf(n)
t>=0&&(this.#Zt=t)
t>0&&(this.#ki=true)}}else i!==void 0?this.#Oi=this.#Wt.clamp(this.#Oi+i):n!==void 0&&(this.#Oi=this.#Wt.clamp(n))
this.N$Xtt()}N$Jtt(t){let e=t["position"]
if(e!==void 0){let t=1/0
let s=this.#Zt
for(let i=0,n=this.#Ii.length;i<n;i++){let n=Math.abs(this.#Ii[i]-e)
if(n<t){t=n
s=i}}if(s!=this.#Zt){this.#Zt=s
this.N$Xtt()}}}N$m7(t,e){t==3015?this.N$Vtt(e):t==3016?this.N$Jtt(e):super.N$m7(t,e)}}t.$.N$Uut=A})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=t.$.N$vn,l=t.$.N$pn,r=t.$.N$Cit,$=t.$.N$on,N=t.$.N$Oit,a=(t.$.N$Zot,t.$.N$qit,t.$.N$zit),h=t.$.N$4st,u=t.$.N$not,o=t.$.N$aot,c=t.$.N$Zst,f=(t.$.N$Lot,t.$.N$vot,t.$.N$tot)
t.$.N$yot,t.$.N$bot
const g="StartingPitch"
const d="Scale"
const p="PlayMode"
const w="Scales"
const y="PlayMode"
class m extends h{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Scale Ear Training"}static get N$t8(){let t=new o
t.N$Y4("ear-scale")
t.N$net(w,[0,10,11,12,20,21,22,23,24,25,26,30,31,32,33])
t.N$net(y,[0,1,2])
t.N$ret("Speed",[1e3,750,500,333,250,125])
t.N$24("AllowChange")
t.N$84()
t.N$44()
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
return t}get prefix(){return"ear-scale"}N$49(){{let e=new f(t.n,"N$S8",w)
e.title="Scales"
e.type=1
e.N$z2=1
let s=[]
let i=function(i,n){let l=a.N$BY(i)
let r=new u(t.n,"N$k8",l,i)
r.N$e1=l
n&&s.push(i)
e.N$T8(r)}
i(0,true)
i(10,true)
i(11,true)
i(12,true)
e.N$89()
i(20,true)
i(21,true)
i(22,true)
i(23,true)
i(24,true)
i(25,true)
i(26,true)
e.N$89()
i(30,false)
i(31,false)
i(32,false)
i(33,false)
e.defaultValue=s
this.N$N8(e)}{let e=new f(t.n,"N$S8",y)
e.title="Play Mode"
e.type=1
e.defaultValue=[0]
let s=function(s,i,n){let l=new u(t.n,"N$x8",null,"scale-playmode:"+s,s)
l.N$e1=i
l.N$U2=n||i
l.height=61
e.N$T8(l)}
s(0,"Ascending",null)
s(1,"Descending",null)
s(2,"Asc./Desc.",null)
this.N$89()
this.N$N8(e)}this.N$Z8(17)
this.N$89()
this.N$Z8(7)
this.N$Z8(8)
this.N$89()
this.N$Z8(13)
this.N$18(13).defaultValue=0
for(let e of this.N$68(8)){let s=new n(t.n,"N$Ct",e.tag)
let i=s.N$Pt.copy()
i.N$X-=12
e.N$Pt=i
e.N$Qet="Range determines the available pitches for the lowest note of the scale."
let l=e.N$Bt
l?.N$z==48&&l?.N$X==72&&(e.N$Bt=new $(t.n,"N$J",48,60))}}}t.$.N$Wut=m
class T extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Vut",["N$Ott",this.#xi,"N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$qrt",this.#wn])}#Mi=0
#Fi=0
#wn=0
#xi=false
static get N$U6(){return m}N$Gtt(t){function e(t){let e=t==10||t==12||t==25
return e}if(this.#wn==1&&e(this.#Fi)&&e(t))return true
if(this.#Fi==20&&t==0||this.#Fi==0&&t==20||this.#Fi==25&&t==10||this.#Fi==10&&t==25)return true
return t==this.#Fi}N$ont(){return[0,10,11,12,20,21,22,23,24,25,26,30,31,32,33]}get N$p7(){return 4}get N$d7(){return 1}N$n7(t){let e=this.N$Gtt(t)
this.N$E7(e,this.#Mi,[t])}N$B3(){let t=[]
e.each(this.N$ont(),e=>{this.N$Gtt(e)&&t.push(e)})
this.N$L7(t)}N$V3(){let t=this.N$T6
let e=t.N$n8(y)
let s=t.N$n8(w)
let n=t.N$d8
let l=t.N$t4
let r=[]
let $=i.N$n2(n,l)
let N=$.N$Y()
this.N$y7={[g]:N,[d]:s,[p]:e}
this.#xi=s.length==1&&N.length==1
this.#xi&&r.push(9)
t.N$X3=c.N$jet(r)}N$G3(){let t=this.N$T6
let e=t.N$n8(w)
let s=t.N$d8
this.N$N7(s)
this.#Mi=t.N$r4
let i=[]
for(let t of this.N$ont()){let s=a.N$BY(t)
i.push({title:s,tag:t,active:e.includes(t)})}let n=false
let l=false
let r=false
let $=false
let N=false
for(let t of e)t==30?n=true:t==31?l=true:t==32?r=true:t==33?$=true:t>=20&&t<=26&&(N=true)
let h=[[0,10],[11,12],[20,21],[22,23],[null,24],[25,26]]
let u=[[0,10],[11,12]];(n||l)&&h.push([30,31]);(r||$)&&h.push([32,33])
N&&u.push([20,21,22,23],[24,25,26])
if(n||l||r||$){let t=[];(n||l)&&t.push(30,31);(r||$)&&t.push(32,33)
u.push(t)}this.N$C7(i,0,{["default"]:h,["landscape"]:u})}N$P7(t,e,s){let i=t[g]
let n=t[d]
if(e){let t=e[g]
let s=e[d]
if(i==t&&n==s&&!this.#xi)return false}return true}N$w7(e){let s=this.N$T6
let i=new r(t.n,"N$ZG",e[g])
let n=new N(t.n,"N$AQ",e[d])
let $=e[p]
let a=s.N$o4
let h=new l(t.n,"N$xt",s.N$d8)
for(let t of n.N$hY(i,$))h.N$Ot(t.N$0,a)
return h}N$k3(t){this.#Fi=t[d]
this.#wn=t[p]
this.N$T7()
this.N$x7(this.N$k6)}}t.$.N$Xut=T})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$zst,i=(t.$.N$xot,t.$.N$Tot,t.$.N$Not,t.$.N$5st),n=(t.$.N$Ust,t.$.N$pn),l=t.$.N$Cit,r=(t.$.N$yn,t.$.N$on,t.$.N$Oit),$=(t.$.N$Zot,t.$.N$qit,t.$.N$zit),N=(t.$.N$0ot,t.$.N$qut,t.$.N$4st),a=t.$.N$not,h=t.$.N$aot,u=t.$.N$Zst,o=(t.$.N$Lot,t.$.N$vot,t.$.N$tot),c=(t.$.N$yot,t.$.N$bot,t.$.N$rst),f=t.$.N$sst
t.$.N$Mot
const g="Clef"
const d="TagIndexKey"
const p="Scale"
const w="Octave"
const y="Filter"
const m="QuestionMode"
const T="NoteValue"
const S="ComputedNoteTag"
const b="ComputedScaleTag"
const x="ComputedOctave"
class v extends N{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}static get N$a7(){return"Scale Identification"}static get N$t8(){let t=new h
let e=i.N$97
let s=[7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7]
t.N$Y4("scale")
t.N$Z4()
t.N$54()
t.N$net(p,[0,10,11,12,20,21,22,23,24,25,26])
t.N$uet(function(t,i,n){if(i[y]==1){n.N$rnt(true)
n.N$ket(e,i["Note"])}else{n.N$rnt(false)
n.N$ket(s,i["KeySignature"])}},function(t,i,n,l){if(n.N$B()){i[y]=1
i["Note"]=n.N$wet(e)}else{i[y]=0
i["KeySignature"]=n.N$wet(s)}})
t.N$ret(m,[0,1,2])
t.N$ret("CorrectAnswerStyle",[0,1,2,3])
t.N$iet()
t.N$set()
t.N$oet()
t.N$net("NoteValue",[0,1,2])
return t}get prefix(){return"scale"}N$49(){function e(e){let s=$.N$BY(e)
return new a(t.n,"N$k8",s,e)}this.N$Z8(2)
this.N$89()
this.N$Z8(3)
{let s=new o(t.n,"N$S8",p)
s.title="Scales"
s.type=1
s.N$z2=1
s.defaultValue=[0,10,11,12]
s.N$T8(e(0))
s.N$T8(e(10))
s.N$T8(e(11))
s.N$T8(e(12))
s.N$89()
s.N$T8(e(20))
s.N$T8(e(21))
s.N$T8(e(22))
s.N$T8(e(23))
s.N$T8(e(24))
s.N$T8(e(25))
s.N$T8(e(26))
this.N$89()
this.N$N8(s)}{let e=new o(t.n,"N$S8",y)
e.title="Filter"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$T8(new a(t.n,"N$k8","By Key Signature",0))
e.N$T8(new a(t.n,"N$k8","By Tonic",1))
this.N$89()
this.N$N8(e)}this.N$Z8(15)
this.N$18(15).defaultValue=[-3,-2,-1,0,1,2,3]
this.N$Z8(18)
this.N$18(18).title="Tonics"
{this.N$89()
let e=new o(t.n,"N$S8",m)
e.title="Question Mode"
e.type=0
e.N$z2=0
e.defaultValue=0
e.N$89()
e.N$T8(new a(t.n,"N$g4","Use Accidentals","Use Accidentals",0))
e.N$59.N$U8="Use accidentals instead of a key signature."
e.N$89()
e.N$T8(new a(t.n,"N$g4","Key Signature and Notes","Key Sig. and Notes",1))
e.N$59.N$U8="Use a key signature and show the full scale."
e.N$89()
e.N$T8(new a(t.n,"N$g4","Key Signature and Tonic","Key Sig. and Tonic",2))
e.N$59.N$U8="Use a key signature and show only the tonic."
this.N$N8(e)}this.N$89()
this.N$Z8(5)
this.N$89()
this.N$Z8(12)}N$l8(t){let e=t.key
if(e==y){let t=this.N$n8(y)==0
let e=this.N$G2("KeySignature")
let s=this.N$G2("Note")
e.N$Q2=!t
s.N$Q2=t}}}t.$.N$Jut=v
class M extends s{constructor(e,s,...i){let n=t.x
e==n||e==t.n?super(n,s,...i):super(n,"",e,s,...i)
t.i(this,e,s,...i)}[t.g](){super[t.g]?.()
t.gi("N$Qut",["N$r4",this.#Mi,"N$Ktt",this.#Fi,"N$Prt",this.#gn,"N$krt",this.#dn,"range",this.#Wt,"N$Art",this.#pn])}#Mi=0
#dn=null
#pn=null
#Wt=null
#Fi=0
#gn=null
static get N$U6(){return v}get N$T6(){return super.N$T6}N$ont(){return[0,10,11,12,20,21,22,23,24,25,26]}N$Urt(t){let e=this.N$T6.N$n8(m)
let s=e==2
return r.N$fY(t,this.#Fi,0,s)}get N$p7(){return 1}get N$d7(){return 1}N$n7(t){let e=this.N$Urt(t)
this.N$E7(e,this.#Mi,[t])}N$B3(){let t=[]
e.each(this.N$ont(),e=>{this.N$Urt(e)&&t.push(e)})
this.N$L7(t)}N$V3(){let t=this.N$T6
let s=t.N$c2
let n=t.range
let r=t.N$i4
let $=t.N$u4
let N=t.N$e4
let a=t.N$n8(m)
let h=t.N$n8(p)
let o=t.N$n8(y)
let c=n.minimum
let f=n.maximum
let S=[]
a!=2&&(f-=7)
function b(t,e){let s=e%7
let i=Math.floor(e/7)
return t<s?i+1:i}let x={}
let v=false
e.each(s,t=>{let e=l.N$XG(t,c)
let s=l.N$XG(t,f)
for(let i=0;i<7;i++){let n=b(i,e)
let l=b(i,s+1)-n
x[t+","+i]={N$Irt:n,count:l}
l&&(v=true)}})
let M=i.N$p2(h,o,r,$)
let Q=M.filter(t=>{let e=t.N$27
let i=l.N$VG(e)
return s.some(t=>{let e=x[t+","+i]
return e&&e.count>0})})
o==1&&M.length==0?S.push(17):Q.length<M.length&&(a==2?S.push(15):S.push(16))
this.#Wt=t.range
this.#dn=x
this.#pn=Q
this.N$y7=Q.length?{[g]:s,[d]:Q.length,[w]:120,[T]:N}:null
t.N$X3=u.N$jet(S)}N$G3(){let t=this.N$T6
let e=t.N$n8(p)
let s=t.N$r4
s==2&&this.N$N7(2)
this.#Mi=s
let i=[]
let n=false
let l=false
let r=false
for(let t of e)t==0||t==10?n=true:t==11||t==12?l=true:r=true
for(let t of this.N$ont()){let s=$.N$BY(t)
i.push({title:s,tag:t,active:e.includes(t)})}let N=null
let a=null
if(!n||l||r){let t=[]
n&&t.push([0,10])
l&&t.push([11,12])
if(r){t.push([20,21,22,23])
t.push([24,25,26])}N=t}else{N=[[0],[10]]
a=[[0,10]]}this.N$C7(i,0,{["default"]:N,["landscape"]:a})}N$P7(t,e,s){let i=t[d]
if(e){let t=e[d]
if(i==t&&this.#pn&&this.#pn.length>1)return false}return true}N$g7(e){let s=e[g]
let i=e[d]
let n=e[w]
let r=this.#pn?.[i]
if(!r)return false
let $=r.N$27
let N=l.N$VG($)
let a=this.#dn?.[s+","+N]
if(!a||!a.count)return false
let h=a.N$Irt+n%a.count
new l(t.n,"N$GG",$,h)
e[S]=$
e[b]=r.scale
e[x]=h
return true}N$k3(s){let i=s[g]
s[d]
let n=s[S]
let $=s[x]
let N=s[b]
let a=s[T]
this.N$T7()
let h=new l(t.n,"N$GG",n,$)
let u=new r(t.n,"N$AQ",N)
this.#Fi=N
this.#gn=u.N$hY(h,0)
let o=new c
let p=this.N$T6.N$n8(m)
let w=0
if(p==1||p==0){o.N$s5=1
o.N$n5=20}else o.N$n5=15.5
p!=2&&p!=1||(w=u.N$dY(h))
o.N$gZ=i
o.N$bZ=w
o.N$r5=this.#Wt
if(p==2){let s=new f(t.n,"N$R5",[e.first(this.#gn)])
s.N$J5=a
o.N$q5(s)}else for(let e of this.#gn){let s=new f(t.n,"N$R5",[e])
s.N$J5=a
o.N$q5(s)}this.N$O7(o)}N$w7(s){let i=new n(t.n,"N$xt",2)
e.each(this.#gn,t=>{i.N$Ot(t.N$0,.33)})
return i}}t.$.N$Kut=M})();(function(){"use strict"
const e=t.$.N$2t,s=t.$.N$nn
t.$.N$Gut
let i=null
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$Yut",["N$Wrt",this.#yn])}#yn=[]
static#Ke=null
static get N$Wt(){this.#Ke||(this.#Ke=new this)
return this.#Ke}static log(t){i||(i=new s)
i.log(t)}N$V6(t){e.includes(this.#yn,t)||this.#yn.push(t)}get N$Vrt(){let t=[]
let e={}
for(let t of this.#yn)Object.assign(e,t.N$f7)
function s(t){try{return JSON.stringify(t)}catch(t){return"???"}}for(let i of Object.keys(e).sort()){let n=e[i]
t.push(i+":")
t.push(s(n))
t.push("")}return{N$vZ:t.join("\n"),N$zrt:i?.N$O??[]}}}t.$.N$Qst=n})();(function(){"use strict"
const e=t.$.N$Qst
t.$.N$Zut,t.$.N$Pst,t.$.N$Sst,t.$.N$8it
function s(t,e){return JSON.stringify(t,(t,e)=>t=="n"&&e?"<redacted>":e)}function i(t,i,n){let l=t+" "+i
if(n){let t=""
try{t=i==3001||i==1003?s(n,"n"):i==3009||i==1002?"<redacted>":JSON.stringify(n)}catch(e){t="???"}e.log(l+t)}else e.log(l)}class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$0ut",["N$W4",this.#mn,"N$x5",this.#Tn,"N$Jrt",this.#Sn])}#Sn=null
#Tn=false
set N$x5(e){this.#Tn=e
t.gs("N$x5",e)}get N$x5(){return this.#Tn}#mn=false
set N$W4(e){this.#mn=e
t.gs("N$W4",e)}get N$W4(){return this.#mn}static#Ke=null
static get N$Wt(){this.#Ke||(this.#Ke=new this)
return this.#Ke}N$Yrt(e){let s=null
s||(s=t.$.N$Gst.N$K6(e,true))
s||(s=t.$.N$Gst.N$K6(unescape(e),true))
return s}N$Zrt(t){return new l(t)}N$0rt(e){let s=t.$.N$Gst.N$5rt(e)
if(s){let t=new s
return this.N$Zrt(t)}return null}get N$e3(){return"d64ffebf2a0544ea8b91739d3e283694"}get N$f7(){return e.N$Wt.N$Vrt}N$1rt(t){let e={}
let s=e[t]
s||(s=t)
return s}N$6rt(t){this.#Sn=t}}t.$.N$9it=n
class l{_wrapped
nextTick
constructor(t){t.N$q6=this
this._wrapped=t
this.nextTick=0}_sendCommand(t,e){t!=2003&&i("<-C",t,e)
this.handleCommand(t,e)}sendRequest(t,e){let s=this._wrapped
i("R->",t,e)
let n=s?.N$c7(t,e)
i("<-R",t,n)
return n}sendAction(t,e){i("A->",t,e)
let s=this._wrapped
s?.N$m7?.(t,e)}sendTick(){let t=this._wrapped
return t?.N$63?.()}handleCommand(t,e){}}t.$.N$5ut=l
let r=n.N$Wt
r?.N$6rt(globalThis)
globalThis.TenutoBridge={getRegistryInfo:function(t){return r.N$Yrt(t)},makeBridgedObject:function(t){return r.N$0rt(t)},getMappedVersion:function(t){return r.N$1rt(t)},setPrefersTouchEvents:function(t){r.N$x5=t},getPrefersTouchEvents:function(){return r.N$x5},getBuildUUIDString:function(){return r.N$e3},getDebugReportObject:function(){return r.N$f7},setBetaEnabled:function(t){r.N$W4=t},getBetaEnabled:function(){return r.N$W4}}})();(function(){"use strict"
t.$.N$2t
let e=new Map
let s=new Map
let i=new Map
let n=new Map
let l=new Map
let r=false
let $=null
let N=null
function a(){if(r||!$)return
e
s=new Map
i=new Map
n=new Map
l=new Map
l.set("exercise:generic-interval","exercise:interval")
for(let t of $){let r=t.N$F0
let $=t.N$mZ
let N=t.c
let a="exercise:"+r
e.set(a,N)
i.set($,r)
n.set(r,$)
s.set(r,N)
l.get(a)||l.set(a,a)}}class h{constructor(...e){t.i(this,...e)}static N$3rt(t,e){$=t
N=e}static N$K6(t,s){let i="exercise"
let n={exercises:i}
let $=t
if(!$)return null
let h=$.indexOf("#")
h>=0&&($=$.substring(0,h))
let u=$.indexOf("?")
u>=0&&($=$.substring(0,u))
let o=null
let c=null
let f=null
let g=null
for(let t of $.split("/")){if(!t&&!o)continue
let e=t.toLowerCase()
if(o)if(c)f||(f=t)
else{c=e
g+="/"+e}else{o=n[e]
o&&(g="/"+e)}}if(f){f=f.replace(/[^A-Za-z0-9].*?$/,"")
g+="/"+f}r||a()
let d=l.get(o+":"+c)??null
let p=d?e.get(d):null
let w=!!p
w&&o&&c&&f&&s&&N&&(w=N(o,c,f,p))
return{identifier:d,type:o,prefix:c,options:f,path:g,valid:w}}static N$5rt(t){r||a()
return e.get(t)??null}static N$A2(t){r||a()
return s.get(t)??null}static N$o9(t){r||a()
return i.get(t)??null}static N$M2(t){r||a()
return n.get(t)??0}}t.$.N$Gst=h})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Tit,t.$.N$on)
const i=false
class n{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$1ut",["N$7rt",this.#bn])}#bn
static N$z4(t){t||(t="")
t=t.toLowerCase()
t=t.replace("l","1")
t=t.replace("0","o")
t=t.replace("2","z")
t=t.replace("v","u")
let e=[]
for(let s=0,i=t.length;s<i;s++){let i=t.charAt(s)
let n="ybndrfg8ejkmcpqxot1uwisza345h769".indexOf(i)
n>=0&&e.push(n)}return e}static N$9rt(){return[0,-1,-2,34,22,28,26,32,30,24,20,36]}N$X4(t){this.#bn=t}N$8rt(t){let e=n.N$z4(t)
this.N$X4(e)}N$4rt(){return this.#bn.length>0?this.#bn.shift()??null:null}N$eit(){let t=this.N$4rt()
let e=null
t!==null&&(e=t<<27>>27)
return e}N$tit(){let t=this.N$4rt()
let e=this.N$4rt()
let s=null
t!==null&&e!==null&&(s=(t<<5|e)<<22>>22)
return s}N$j(){let t=this.N$4rt()
i&&e.log("readNumber: ",t)
return t}N$B(){let t=this.N$nit()>0
i&&e.log("readBoolean: ",t)
return t}N$nit(){let t=this.N$eit()
i&&e.log("readSInt5: ",t)
return t}N$Set(){let t=this.N$tit()
i&&e.log("readSInt10: ",t)
return t}N$rit(){let t=this.N$4rt()
let s=n.N$9rt()
let l=null
t!==null&&(l=s[t])
i&&e.log("readClef: ",l,", number: ",t)
return l}N$met(){let t=this.N$4rt()
let s=[t]
let n=[]
if(t!==null){t&1&&n.push(34)
t&2&&n.push(22)
t&4&&n.push(28)
t&8&&n.push(26)
if(t&16){let t=this.N$4rt()
s.push(t)
if(t===0&&n.length===0)n.push(-2)
else if(t!==null){t&1&&n.push(32)
t&2&&n.push(30)
t&4&&n.push(24)
t&8&&n.push(20)}}}n.length===0&&n.push(34)
i&&e.log("readClefArray: ",n,", numbers: ",s)
return n}N$Eet(t){let s=true
let n=[]
for(let e=0;e<t;e+=5){let i=this.N$4rt()
if(i===null)return null
for(let l=0;l<5;l++){if(!(e+l<t))break
{let t=(i&1<<l)>0
n.push(t)
t&&(s=false)}}}s&&(n=null)
i&&e.log("readBooleanArray("+t+"): ",n)
return n}N$bet(t){let e=this.N$j()
return e!==null?t[e]:null}N$wet(t){let e=this.N$Eet(t.length)
let s=[]
if(e)for(let i=0,n=t.length;i<n;i++)e[i]&&s.push(t[i])
return s}N$get(){let n=this.N$4rt()
let l=null
let r=null
if(n==31){l=this.N$tit()
r=this.N$tit()
if(l===null||r===null)return new s(t.n,"N$J",-8,8)}else{l=n
r=this.N$4rt()
if(l===null||r===null)return new s(t.n,"N$J",-8,8)
l-=12
r-=12
l>18&&(l=18)
l<-12&&(l=-12)
r>18&&(r=18)
r<-12&&(r=-12)}i&&e.log("readStaffRange: ",l,r)
return r<l?new s(t.n,"N$J",r,l):new s(t.n,"N$J",l,r)}N$yet(){let n=this.N$4rt()
let l=this.N$4rt()
let r=this.N$4rt()
if(n===null||l===null||r===null)return null
let $=n<<3|l>>2
let N=(l&3)<<5|r
i&&e.log("readAudioRange: ",$,N)
return N<$?new s(t.n,"N$J",N,$):new s(t.n,"N$J",$,N)}get N$K4(){return this.#bn.length===0}}t.$.N$lot=n})();(function(){"use strict"
const e=t.$.N$2t,s=(t.$.N$Tit,t.$.N$on,t.$.N$lot)
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$6ut",["N$7rt",this.#bn])}#bn=[]
N$Let(t){this.#bn.push(t>=0?t:0)}N$rnt(t){this.N$iit(t?1:0)}N$iit(t){this.N$Let(t&31)}N$Oet(t){this.N$Let(t>>5&31)
this.N$Let(t&31)}N$sit(t,e){if(t>=-12&&t<=18&&e>=-12&&e<=18){this.N$Let(t+12)
this.N$Let(e+12)}else{this.N$Let(31)
this.N$Oet(t)
this.N$Oet(e)}}N$Tet(t){let e=-10
let s=10
if(t){e=t.minimum
s=t.maximum}this.N$sit(e,s)}N$Net(t){let e=0
let s=0
if(t){e=t.minimum
s=t.maximum}this.N$Let(e>>>3)
this.N$Let((e&7)<<2|s>>>5)
this.N$Let(s&31)}N$oit(t){let e=s.N$9rt()
let i=e.indexOf(t)
i<0&&(i=0)
this.N$Let(i)}N$xet(t){let e=new Set(t)
let s=(e.has(34)?1:0)+(e.has(22)?2:0)+(e.has(28)?4:0)+(e.has(26)?8:0)
let i=(e.has(32)?1:0)+(e.has(30)?2:0)+(e.has(24)?4:0)+(e.has(20)?8:0)
if(e.has(-2)){this.#bn.push(16)
this.#bn.push(0)}else if(i>0){this.#bn.push(s+16)
this.#bn.push(i)}else this.#bn.push(s)}N$Aet(t){let e=[]
for(let s=0,i=t.length;s<i;s++){let i=Math.floor(s/5)
e[i]||(e[i]=0)
e[i]+=t[s]?1<<s%5:0}this.#bn=this.#bn.concat(e)}N$Cet(t,e){e===true?e=1:e||(e=0)
this.N$Let(t.indexOf(e))}N$ket(t,s){let i=[]
for(let n=0,l=t.length;n<l;n++)i[n]=e.includes(s,t[n])
this.N$Aet(i)}get N$G4(){let t=[]
for(let e=0,s=this.#bn.length;e<s;e++){let s=this.#bn[e]
t[e]="ybndrfg8ejkmcpqxot1uwisza345h769".charCodeAt(s)}return String.fromCharCode.apply(t,t)}}t.$.N$cot=i})();(function(){"use strict"
const e=t.$.N$Gst,s=(t.$.N$zst,t.$.N$Pot),i=t.$.N$jot,n=t.$.N$qot,l=t.$.N$Wot,r=t.$.N$Jot,$=t.$.N$Got,N=t.$.N$1ot,a=t.$.N$7ot,h=t.$.N$8ot,u=t.$.N$tut,o=t.$.N$iut,c=t.$.N$uut,f=t.$.N$cut,g=t.$.N$dut,d=t.$.N$gut,p=t.$.N$wut,w=t.$.N$Nut,y=t.$.N$Lut,m=t.$.N$Mut,T=t.$.N$Hut,S=t.$.N$Fut,b=t.$.N$Uut,x=t.$.N$Xut,v=t.$.N$Kut
e.N$3rt([{N$mZ:1,N$F0:"note",c:S},{N$mZ:2,N$F0:"keysig",c},{N$mZ:3,N$F0:"interval",c:u},{N$mZ:4,N$F0:"generic-interval",c:u},{N$mZ:23,N$F0:"scale",c:v},{N$mZ:5,N$F0:"chord",c:n},{N$mZ:17,N$F0:"note-construction",c:m},{N$mZ:21,N$F0:"keysig-construction",c:o},{N$mZ:18,N$F0:"interval-construction",c:a},{N$mZ:22,N$F0:"scale-construction",c:b},{N$mZ:19,N$F0:"chord-construction",c:s},{N$mZ:6,N$F0:"keyboard",c:p},{N$mZ:7,N$F0:"keyboard-reverse",c:w},{N$mZ:8,N$F0:"keyboard-interval",c:d},{N$mZ:24,N$F0:"keyboard-scale",c:y},{N$mZ:9,N$F0:"keyboard-chord",c:f},{N$mZ:10,N$F0:"fretboard",c:$},{N$mZ:14,N$F0:"fretboard-interval",c:r},{N$mZ:25,N$F0:"fretboard-scale",c:N},{N$mZ:16,N$F0:"fretboard-chord",c:l},{N$mZ:20,N$F0:"ear-keyboard",c:g},{N$mZ:15,N$F0:"ear-note",c:T},{N$mZ:11,N$F0:"ear-interval",c:h},{N$mZ:12,N$F0:"ear-scale",c:x},{N$mZ:13,N$F0:"ear-chord",c:i}],(t,e,s,i)=>{if(t=="exercise"){let t=i.N$U6
let n=new t
let l=n.N$G6(e,s)
return l&&!n.N$Y6()}return true})})()})()
