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
const e=t.$.N$2t,i=t.$.N$ejl,l=t.$.N$ijl,s=(t.$.N$Ost,t.$.N$Dst,t.$.N$Pst,t.$.N$Fjl),n=(t.$.N$8jl,t.$.N$eFl),r=t.$.N$rFl,a=t.$.N$sFl,h=(t.$.N$4t,t.$.N$9t),$=t.$.N$8t,o=t.$.N$ljl
let N=1
let c=1
let f=2
function u(t,e){let i=t.N$8Al
i&&(i.style.zIndex=""+e)}class g extends o{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$4Rv",["N$ZMl",this.#t,"N$8Fv",this.#e,"N$JFv",this.#i,"N$eIv",this.#l,"N$nIv",this.#s,"N$kkl",this.#n,"N$yIv",this.#r,"N$iIv",this.#a,"N$70",this.#h,"N$T0",this.#$,"N$lIv",this.#o,"N$TIv",this.#N,"N$SIv",this.#c,"N$2Fv",this.#f,"N$YFv",this.#u,"N$LIv",this.#g,"N$QFv",this.#v,"N$oIv",this.#d,"N$3Fv",this.#m,"N$hIv",this.#y,"N$0Fv",this.#w,"N$dIv",this.#p,"N$mIv",this.#b,"N$wIv",this.#k,"N$CIv",this.#I,"N$aIv",this.#M,"N$1Fv",this.#C])}#i
#n
#v
#u=null
#w=null
#C=null
#m=new Map
#f=null
#h=null
#e=null
#l=null
#s=null
#a=[]
#d=[]
#M=[]
#o=[]
#y=[]
#p=0
#b=0
#t=0
#$=-1
#r=0
get N$yIv(){return this.#r}#k
#c
#N
#I
#g=false
get N$LIv(){return this.#g}static get N$eMl(){return"_h8d"}N$sMl(){super.N$sMl()
let e=new o(t.n,"N$rCl","_p8d")
let l=new o(t.n,"N$rCl","_d8d")
let s=new a(t.n,"N$W6",t=>{this.N$OIv(t)})
let r=i.create("img",{src:"/vc/26/0/e0eebe724c1e49f14f0572d95cf8fb9a6285509d/texture_fretboard.png"})
r.addEventListener("load",()=>{this.#f=r
s.N$EOl()})
this.N$GNl(e)
this.N$GNl(l)
l.N$7Ol=false
l.N$wMl(s)
this.#i=e
this.#n=l
this.#v=s
this.#k=new n(t.n,"N$rOl",[i.color(0,0),i.color(0,.66),i.color(0,0)])
this.#c=new n(t.n,"N$rOl",[i.color(13684944,1),i.color(10526880,1)])
this.#N=new n(t.n,"N$iOl",[i.color(0,.2),i.color(16777215,.6),i.color(0,.2)],[0,.45,1])
this.#I=new n(t.n,"N$iOl",[i.color(10066329,1),i.color(16777215,1),i.color(6710886,1)],[0,.4,1])}N$EMl(){super.N$EMl()
let t=this.N$COl
e.assert(t)
this.#i.frame=t
this.#n.frame=t
if(!this.#e)return
let i=this.#e.frame
i.y=Math.round((t.height-i.height)/2)
let l=Math.ceil(i.height/8)
this.#v.edgeInsets=e.edgeInsets.make(-l,0,-l,0)
this.#v.frame=i}N$MIv(e){e.save()
let l=this.#e?.frame
if(!l)return
let s=this.#s?.frame
let r=this.#l?.frame
let a=l.height/8
let $=new h(0,Math.round(a/8))
e.N$7Al("rgba(0, 0, 0, 0.5)",$,a)
e.beginPath()
if(s){let l=new n(t.n,"N$rOl",[i.color(0,1),i.color(2105376,1),i.color(0,1)])
e.beginPath()
e.N$qAl(s)
e.N$3Al(l,s,0)}e.beginPath()
if(r){let t=this.#h?.N$W1
let i=l.x
let s=l.N$n
let n=l.y
let a=l.N$r
let $=r.x
let o=r.N$i
let N=r.N$n
let c=r.y
let f=t?c:a
let u=t?a:c
e.N$BAl(new h(i,n))
e.N$jAl(new h(s,n))
e.N$jAl(new h(s,f))
e.N$jAl(new h(N,f))
e.N$FAl(new h($,u),new h(o,f),new h(o,u))
e.N$jAl(new h(i,u))
e.closePath()}else e.N$qAl(l)
this.#f?e.N$eOl(t=>{let e=t.createPattern(this.#f,"repeat")
if(e){t.setTransform(1,0,0,1,0,0)
t.fillStyle=e
t.fill()}}):e.N$ZAl("#2c1612")
e.N$2Al()
e.restore()}N$DIv(t,e){t.beginPath()
t.N$qAl(e)
t.N$ZAl("rgba(0, 0, 0, 0.85)")}N$PIv(e,l){let s=new n(t.n,"N$rOl",[i.color(0,0),i.color(0,.75)])
e.beginPath()
e.N$qAl(l)
e.N$3Al(s,l,this.#h?.N$W1?180:0)}N$HIv(e,l){let s=l.copy()
s.x-=s.width
s.width*=3
e.beginPath()
e.N$qAl(s)
e.N$3Al(this.#k,s,0)
let r=new n(t.n,"N$rOl",[i.color(15786192,1),i.color(14733504,1)])
e.beginPath()
e.N$qAl(l)
e.N$5Al(r,l)}N$BIv(t,e){let i=e.copy()
i.x-=i.width
i.width*=3
t.beginPath()
t.N$qAl(i)
t.N$3Al(this.#k,i,0)
t.beginPath()
t.N$qAl(e)
t.N$3Al(this.#c,e,-90)
t.N$3Al(this.#N,e,0)}N$jIv(t,e,l){let s=e.copy()
s.y-=1
s.height+=2
t.beginPath()
t.N$qAl(s)
t.N$3Al(this.#k,s,-90)
t.beginPath()
t.N$qAl(e)
t.N$3Al(this.#I,e,-90)
if(l>0){let s=e.copy()
s.width=.5
t.beginPath()
for(let i=e.x;i<e.width;i+=2){s.x=i
t.N$qAl(s)}t.N$ZAl(i.color(0,l*.4))
t.beginPath()
for(let i=e.x+.5;i<e.width;i+=2){s.x=i
t.N$qAl(s)}t.N$ZAl(i.color(0,l*.35))}}N$FIv(e,l){let s=1/i.scaleFactor
let r=new n(t.n,"N$rOl",[i.color(8421504,1),i.color(13684944,1)])
e.beginPath()
e.N$RAl(l)
e.N$5Al(r,l)
e.beginPath()
e.N$RAl(l.inset(s,s))
e.N$ZAl(i.color(11842740,1))}N$IIv(t,e,i){t.beginPath()
t.N$RAl(e)
t.N$ZAl(i)}N$qIv(t,e,i){t.beginPath()
t.N$qAl(e)
t.N$ZAl(i)}N$RIv(e,l){let s=new n(t.n,"N$rOl",[i.color(16183014,1),i.color(14733504,1)])
e.beginPath()
e.N$RAl(l)
e.N$3Al(s,l,-90)}N$UIv(e,l){let s=new n(t.n,"N$rOl",[i.color(0,0),i.color(0,.33)])
e.beginPath()
e.N$qAl(l)
e.N$3Al(s,l,0)}N$OIv(t){if(!this.#e)return
let i=l.N$JNl
let s=this.N$COl
e.assert(s)
let n=this.#e.frame
n.y=Math.round((s.height-n.height)/2)
t.N$PAl(0,-n.y)
i&&this.N$MIv(t)
for(let e of this.#a){let l=e.type
let s=e.frame
if(l==3)i&&this.N$DIv(t,s)
else if(l==5)i?this.N$HIv(t,s):this.N$qIv(t,s,"black")
else if(l==6)i?this.N$BIv(t,s):this.N$qIv(t,s,"black")
else if(l==8)if(i){let i=e.N$k0
this.N$jIv(t,s,i)}else this.N$qIv(t,s,"black")
else l==9?i&&this.N$PIv(t,s):l==7?i?this.N$FIv(t,s):this.N$IIv(t,s,"#d8d8d8"):l==15?i?this.N$RIv(t,s):this.N$IIv(t,s,"#d8d8d8"):l==16&&(i?this.N$UIv(t,s):this.N$qIv(t,s,"#d8d8d8"))}if(!this.#u||this.#$>=0){let e=this.#$
for(let i of this.#d){let l=i.N$T0
let s=this.#p
e>=0&&e<l&&(s=this.#b)
if(this.#$<i.N$T0){let e=i.frame.inset(-N,-N)
let l=this.N$zIv(e,s)
if(l){t.beginPath()
t.N$qAl(e)
t.N$4Al(l,e)}}}}}N$zIv(e,s){if(!s)return null
let a=this.#m.get(s)
if(a&&$.N$e(a.size,e))return a
let h=[0,16737894,15084845,57344,57344][s]
let o=[0,16711680,13369344,40960,40960][s]
let c=e.N$t()
let f=c.inset(N,N)
let u=new r(t.n,"N$fOl",e,i.scaleFactor,e=>{e.N$7Al(i.color(0,.5),null,N)
e.beginPath()
e.N$RAl(f)
e.N$ZAl(i.color(h,1))
e.N$2Al()
let s=new n(t.n,"N$rOl",[i.color(h,1),i.color(o,1)])
e.N$5Al(s,f)
if(l.N$JNl){let l=new n(t.n,"N$rOl",[i.color(16777215,.25),i.color(16777215,.35)])
let s=f.inset(1,1)
e.beginPath()
e.N$RAl(f)
e.N$RAl(s)
e.N$6Al(l,f,-90,"evenodd")}})
this.#m.set(s,u)
return u}N$WIv(){i.stop(this.#t)
this.#t=0
this.#v.N$EOl()
if(this.#w){for(let t of this.#w)t.N$xOl()
this.#w=null}this.#u?.N$xOl()
this.#u=null
this.#p=this.#y.length>0?2:1
this.#$=-1}N$XIv(t,e){this.N$VIv(t,e,-1)}N$VIv(l,s,n){this.N$WIv()
let r=new o
r.N$7Ol=false
let h=[]
let $=[]
let g=this.#y.length>0
if(l==1){this.#p=0
this.#b=g?2:1}else{if(l!=2)return
this.#p=4
this.#b=4}const v=(e,i)=>{let l=e.frame.inset(-N,-N)
let s=l.N$t()
let n=new a(t.n,"N$W6",t=>{let e=this.N$zIv(l,i)
if(e){t.beginPath()
t.N$qAl(s)
t.N$4Al(e,s)}})
n.frame=l
return n}
let d=0
for(let e of this.#d){let i=this.#y[d++]?.N$Bkl??null
if(n<0||e.N$T0==n){let s=v(e,3)
let n=v(e,4)
let a=l==1
let o=new t.$.N$eUv(t.n,"N$JIv",s,n,i,a)
if(s){u(s,f)
$.push(s)
r.N$wMl(s)}if(n){u(n,c)
$.push(n)
r.N$wMl(n)}h||(h=[])
h.push(o)}}this.#t=i.animate(s*1e3,t=>{e.each(h,e=>e.N$KIv(t))},()=>{this.N$WIv()})
this.#u=r
this.#w=$
this.#$=n
this.N$GNl(this.#u)
this.#v.N$EOl()}N$QIv(e){if(this.#h==e)return
this.N$WIv()
this.#h=e
function i(t){for(let e of t)e.N$4Ol()}i(this.#M)
i(this.#o)
i(this.#y)
let l=[]
let n=[]
let r=[]
let a=[]
let h=[]
let $=[]
let N=null
let c=null
let f=null
let u=null
for(let i of e.elements){let e=i.type
if(e==11){let e=new o(t.n,"N$rCl","_v8d")
let l=e.style
let n=i.N$k0
l.fontSize=n+"px"
l.borderRadius=Math.round(n)+"px"
e.N$ZOl.appendChild(s(i.text??""))
e.frame=i.frame
r.push(e)
this.#n.N$GNl(e)}else if(e==12){let e=new o(t.n,"N$rCl","_m8d")
e.style.fontSize=i.N$k0+"px"
e.textContent=i.text
e.frame=i.frame
a.push(e)
this.#n.N$GNl(e)}else if(e==13){let e=new o(t.n,"N$rCl","_g8d")
e.textContent=i.text
e.style.fontSize=i.N$k0+"px"
e.frame=i.frame
h.push(e)
this.#n.N$GNl(e)}else e==2?N=i:e==4?c=i:e==1?u=i:e==14?f=i:e==10?n.push(i):e==17?$.push(i):l.push(i)}if(f&&!this.#C){this.#C=new o(t.n,"N$tMl","div","_y8d")
this.#n.N$GNl(this.#C)}else if(!f&&this.#C){this.#C.N$4Ol()
this.#C=null}this.#C&&f&&(this.#C.frame=f.frame)
this.#M=r
this.#o=a
this.#y=h
this.#a=l
this.#d=n
this.#e=N
this.#s=u
this.#l=c
this.#p=h.length>0?2:1
this.N$rMl()
this.#v.N$EOl()}set N$LIv(t){if(this.#g!=t){this.#g=t
this.#v.N$EOl()
this.N$rMl()}}set N$yIv(t){if(this.#r!=t){this.#r=t
this.#i.style.borderRadius=t+"px"}}}t.$.N$8Rv=g})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ijl,l=(t.$.N$tUv,t.$.N$9Fl),s=t.$.N$GFl,n=t.$.N$kjl,r=(t.$.N$Nit,t.$.N$8jl,t.$.N$sFl),a=t.$.N$9t,h=t.$.N$8t,$=t.$.N$Pjl,o=(t.$.N$HFl,t.$.N$ljl),N=t.$.N$4t
class c extends s{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$rUv",["N$JDl",this.#q,"N$ZIv",this.#R,"N$skl",this.#x,"N$GIv",this.#E,"N$7Iv",this.#L,"N$pHl",this.#O,"N$vHl",this.#A,"N$4Iv",this.#S,"N$sOl",this.#T,"N$9Iv",this.#V,"N$6Iv",this.#K,"N$FPl",this.#z,"N$5Iv",this.#P])}#O=false
#E=null
#x=0
#R=0
#P
#z
#T
#K
#L
#V
#q
#A
#S
static get N$eMl(){return"_b8d"}N$sMl(){super.N$sMl()
let e=new o(t.n,"N$rCl","_w8d")
let s=new o(t.n,"N$rCl","_x8d")
let n=i.N$JNl
function a(e){let i=new l(t.n,"N$DBl",e)
let s=new o(t.n,"N$rCl","_k8d")
n&&(i.N$LBl=true)
s.N$GNl(i)
return s}let N=new r(t.n,"N$W6",t=>{this.N$nPl(t)})
let c=a(4)
let f=a(2)
let u=a(3)
let g=[]
for(let i=0;i<7;i++){let l=new o(t.n,"N$rCl","_j8d")
l.textContent=String(i+1)
g.push(l)
e.N$GNl(l)}this.N$GNl(c)
this.N$GNl(f)
this.N$GNl(u)
e.N$wMl(N)
e.N$GNl(s)
this.N$GNl(e)
this.#z=new $(t.n,"N$jkl",e.N$Bkl,2,this)
this.#T=N
this.#S=g
this.#K=c
this.#L=f
this.#V=u
this.#q=e
this.#A=s
this.#A.setAttribute("role","slider")
this.#P=new h(0,0)
this.N$tqv()}N$EMl(){super.N$EMl()
let t=this.N$COl
e.assert(t)
let i=Math.floor((t.width-16)/16)
let l=Math.floor(t.height/4)
this.#P=new h(i,l)
let s=new N(0,0,i*16,l*4)
e.rect.center(s,t)
this.#q.frame=s
for(let t=0;t<7;t++){let e=this.N$nqv(t+1,.5)
this.#S[t].frame=new N(e.x-l,e.y-l,l*2,l*2)}let n=new N(0,s.y+(l-8),8,16)
n.right=t.right
this.#K.frame=n
let r=new N(0,s.y+(l*3-8),8,16)
r.right=t.right
this.#L.frame=r
let a=new N(0,s.y+(l*2-8),8,16)
this.#V.frame=a
let $=this.#R
let o=this.#x
this.#R==0&&(o=.5)
let c=this.N$nqv($,o)
this.#A.frame=new N(c.x-16,c.y-16,32,32)}N$nqv(t,e){return new a(this.#P.width+t*this.#P.width*2,this.#P.height+e*this.#P.height*2)}N$tqv(){let t=.5
let e=.5
for(let i=0;i<7;i++){let l=i+1==this.#R?e:t
this.#S[i].style.opacity=String(l)}this.#V.style.opacity=String(this.#x==0&&this.#R==0?e:t)
this.#L.style.opacity=String(this.#x==1&&this.#R>=1?e:t)
this.#K.style.opacity=String(this.#x==0&&this.#R>=1?e:t)}N$hHl(){super.N$hHl()
this.#T.N$EOl()}N$nPl(t){this.N$COl
let e=this.#P
let l=i.N$JNl
let s=l?"#a0a0a0":"#808080"
let n=l?"#606060":"#cccccc"
let r=l?"#000000":"rgba(204, 204, 204, 0.15)"
const a=t=>{let e=0,i=.5
if(t>=1){i=0
e=t}else if(t<=-1){i=1
e=-t}return this.N$nqv(e,i)}
const h=(e,i,l,s)=>{let n=this.N$nqv(e,l)
let r=this.N$nqv(i,l)
t.beginPath()
t.N$qAl(new N(n.x,n.y-1,r.x-n.x,2))
t.N$ZAl(s)}
const $=(i,l)=>{let s=Math.PI
let a=this.N$nqv(0,0)
let h=this.N$nqv(1,1)
let $=this.N$nqv(.5,.5)
let o=this.N$nqv(.25,.25)
let N=this.N$nqv(.75,.75)
t.N$eOl(t=>{t.beginPath()
t.moveTo(a.x,$.y)
t.lineTo($.x,$.y)
let c=Math.min(e.width,e.height)/2
if(i){t.arc($.x+c,a.y+c,c,s,1.5*s,false)
t.lineTo(N.x,a.y)
t.lineTo(h.x,a.y)}else{t.arc($.x+c,h.y-c,c,s,s*.5,true)
t.lineTo(N.x,h.y)
t.lineTo(h.x,h.y)}if(l)t.strokeStyle=n
else{let e=t.createLinearGradient(a.x,$.y,a.x,i?o.y:N.y)
e.addColorStop(0,r)
e.addColorStop(.5,n)
t.strokeStyle=e}t.lineWidth=2
t.stroke()})}
h(1,7,1,n)
h(1,7,0,n)
if(this.#x==0){$(false,false)
$(true,true)}else{$(true,false)
$(false,true)}for(let e=-7;e<=7;e++){let i=a(e)
t.beginPath()
t.N$RAl(new N(i.x-2,i.y-2,4,4))
t.N$ZAl(s)}}N$rqv(){let t=!this.N$9Q
this.N$Ikl("active",!t&&this.#O)
document.body.classList.toggle("_q8d",!t&&this.#O)}N$Rkl(t){if(!this.N$9Q)return false
let e=t.N$OOl
e.x,window.pageXOffset
e.y,window.pageYOffset
let i=this.#q.N$Bkl.getBoundingClientRect()
this.#E=new a(i.left,i.top)
this.#O||(this.#O=true)
this.N$rqv()
return true}N$iqv(t,e,i){e<0&&(e=0)
e>7&&(e=7)
t<0&&(t=0)
t>1&&(t=1)
this.#x!=t&&this.#T.N$EOl()
if(this.#R!=e||this.#x!=t){this.#R=e
this.#x=t
this.N$tqv()
this.N$rMl()
i&&this.sendAction()}}N$Ukl(t){if(!this.#E)return
let e=t.N$OOl
let i=e.x-window.pageXOffset
let l=e.y-window.pageYOffset
let s=Math.floor((i-this.#E.x)/(this.#P.width*2))
let n=Math.floor((l-this.#E.y)/(this.#P.height*2))
s==0&&(n=this.#x)
this.N$iqv(n,s,true)}N$zkl(t){if(this.#O){this.#O=false
this.#E=null
this.N$rqv()}}N$sqv(t){let e=t.keyCode
let i=this.#x
let l=this.#R
if(n.N$dkl(t.keyCode)){let e=n.N$pkl(t.keyCode)
if(e=="Left")if(t.shiftKey)l=0
else{l--
l<0&&(l=0)}else if(e=="Right")if(t.shiftKey)l=7
else{l++
l>7&&(l=7)}else e=="Up"?i=0:e=="Down"&&(i=1)}else n.N$vkl(e)&&(l=n.N$mkl(e))
this.N$iqv(i,l,true)
return true}set N$bZ(t){let e,i
if(t<0){e=1
i=Math.abs(t)}else if(t>0){e=0
i=t}else{e=this.#x
i=0}this.N$iqv(e,i,false)}get N$bZ(){return this.#x==0?this.#R:this.#R>0?-this.#R:0}}t.$.N$nUv=c})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,l=t.$.N$wFl,s=(t.$.N$mst,t.$.N$bst,t.$.N$Sst,t.$.N$an,t.$.N$9it),n=(t.$.N$8jl,t.$.N$rFl,t.$.N$sFl),r=t.$.N$9t,a=t.$.N$4t,h=t.$.N$8t,$=t.$.N$ljl
let o="1"
let N="2"
let c="3"
let f="4"
class u extends ${constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$sUv",["N$ZMl",this.#t,"N$gqv",this.#F,"N$pqv",this.#j,"N$xqv",this.#D,"control",this.#Z,"N$frt",this.#G,"N$Mqv",this.#B,"N$70",this.#h,"N$oqv",this.#U,"N$f1",this.#W,"N$Nqv",this.#_,"N$p1",this.#H,"N$kqv",this.#Q,"N$QFv",this.#v,"N$Aqv",this.#J,"N$fqv",this.#X,"N$Eqv",this.#Y,"N$bqv",this.#tt,"N$yDl",this.#et,"N$vqv",this.#it,"N$cqv",this.#lt])}#v
#U=null
#Z
#X=new Map
#h=null
#W=null
#lt=null
#j=null
#H=0
#it=[]
#F=[]
#tt=0
#Y=false
#D=new Map
#_
#Q=new Map
#t=0
#J=null
set N$Aqv(e){this.#J=e
t.gs("N$Aqv",e)}get N$Aqv(){return this.#J}#et
get N$yDl(){return this.#et}#B=false
get N$Mqv(){return this.#B}#G=[]
get N$frt(){return this.#G}static get N$eMl(){return"_z8d"}N$Pqv(t){super.init()
this.N$7Ol=false
this.#et=t}N$sMl(){super.N$sMl()
let e=new n(t.n,"N$W6",t=>{this.N$Hqv(t,this.#X)})
e.N$8Al.style.zIndex=o
this.N$wMl(e)
this.#v=e
let i=new g(t.n,"N$Bqv",this)
i.style.zIndex=f
i.action=()=>{this.#Y&&this.#J?.(this.#tt)}
this.N$GNl(i)
this.#_=new $(t.n,"N$rCl","_e9d")
this.#_.style.zIndex=c
this.#Z=i}N$EMl(){super.N$EMl()
let t=this.N$COl
if(!t)return
this.N$jqv()
let e=this.#W
if(!e)return
this.#v.frame=e
this.#_.frame=e
this.#Z.frame=e
this.#U&&(this.#U.frame=e)}N$Fqv(){this.#_?.N$hMl()
this.#_?.N$4Ol()
let e=new Map
if(this.#B&&this.#H){for(let i of this.#it){let l=i.N$0
if(l%12!=0)continue
let s=this.#Q.get(l)
if(!s){s=new $(t.n,"N$rCl","_t9d")
let e=Math.floor(l/12)-1
s.textContent="C"+e}s.style.fontSize=this.#H+"px"
this.#_.N$GNl(s)
let n=i.frame
let r=n.copy()
r.height=this.#H*2
r.bottom=n.bottom
s.frame=r
e.set(l,s)}this.N$GNl(this.#_)}this.#Q=e}N$WIv(){this.#v.N$EOl()
this.#U?.N$xOl()
this.#U=null
i.stop(this.#t)
this.#t=0}N$jqv(){let t=this.#h
if(!t)return
let i=[]
let l=[]
let s=[]
let n=null
for(let r of t.elements){let t=r.type
let a=r.frame
r.options
let $=r.N$0
if(t==1){i.push(r)
n=e.rect.union(n,a)
this.#lt=a.N$l()}else if(t==2){l.push(r)
let t=a.N$l()
if(!h.N$e(this.#j,t)){this.#D=new Map
this.#j=t}}s.push($)}this.#H=this.#lt?Math.round(e.interpolate(this.#lt.width,[9,16,13,20,18,70])):0
this.#W=n
this.#it=i
this.#F=l
this.#G=s
this.N$Fqv()
this.#v.N$EOl()
this.N$rMl()}N$Hqv(l,s){this.N$COl
let n=this.#et
const a=t=>{let e=t.N$0
let i=s.get(e)??0
this.#tt==e&&this.#Y&&i==0&&(i=1)
return i}
l.save()
for(let e of this.#it){let i=a(e)
i==0&&t.$.N$oUv.N$Iqv(l,e.frame,i,n)}for(let s of this.#it){let r=a(s)
let h=s.frame
r!=0&&t.$.N$oUv.N$Iqv(l,h,r,n)
i.scaleFactor
if(s.N$0==60&&this.#B){let t=Math.floor(e.interpolate(h.width,[2,20,5,70]))
let s=Math.round((this.#H*.65-t)/2)
let n=h.copy()
n.width=n.height=t
e.rect.centerHorizontal(n,h)
n.bottom=h.bottom-s
l.beginPath()
l.N$RAl(n)
l.N$ZAl(i.color(0,.5))}}l.restore()
for(let e of this.#F){let i=e.frame
let s=a(e)
let h=this.#D.get(s)
if(!h){h=t.$.N$oUv.N$qqv(i,s,n)
this.#D.set(s,h)}l.N$9Al(h,new r(i.x,i.y))}}N$Rqv(t){if(!this.#lt||!this.#j)return null
let e=this.#lt.width
let i=0
this.#j;(s.N$Wt.N$x5||e<40)&&(i=Math.ceil(e/2))
let l=null
l||(l=this.#F.find(e=>{let l=e.frame.inset(-i,0)
return l.N$d(t)}))
l||(l=this.#it.find(e=>e.frame.N$d(t)))
return l??null}N$Uqv(t){let e=this.N$Rqv(t)
if(!e)return
let i=e.N$0
this.#tt=i
this.#Y=true
this.#v.N$EOl()}N$AOl(){this.#tt=0
this.#Y=false
this.#v.N$EOl()}N$QIv(t){if(this.#h!=t){this.#h=t
this.N$WIv()
this.N$jqv()}}N$zqv(t,e){let i=this.getState(t)
if(i!==e){this.#X.set(t,e)
this.#v.N$EOl()}}getState(t){return this.#X.get(t)??0}set N$Wqv(t){e.each(t,t=>{this.N$zqv(t,2)})}get N$Wqv(){let t=[]
for(let[e,i]of this.#X)i!=2&&i!=4||t.push(e)
return t}N$Xqv(t){return new a}reset(){this.#X=new Map
this.#v.N$EOl()}N$Vqv(e){this.N$WIv()
let l=new Map(this.#X)
let s=new n(t.n,"N$W6",t=>{this.N$Hqv(t,l)})
let r=s.N$8Al
this.N$wMl(s)
r.style.zIndex=N
this.#U=s
this.#t=i.animate(e*1e3,t=>{let e=i.lerp(1,0,i.easeOut(t))
i.transform(r,0,0,1,1,e)},()=>{this.N$WIv()})
this.N$rMl()}get N$Jqv(){return this.#W?.N$l()??new h}set N$Mqv(t){if(this.#B!=t){this.#B=t
this.N$Fqv()}}}t.$.N$iUv=u
class g extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$aUv",["N$yOl",this.#st])}#st
get N$yOl(){return this.#st}N$Bqv(t){this.#st=t
super.init()}static get N$eMl(){return"_n9d"}N$tBl(t){this.#st.N$Uqv(t)}N$nBl(){this.#st.N$AOl()}}t.$.N$uUv=g})();(function(){"use strict"
t.$.N$2t
const e=t.$.N$ejl,i=t.$.N$ijl,l=(t.$.N$8jl,t.$.N$eFl),s=t.$.N$rFl,n=(t.$.N$4t,t.$.N$9jl,t.$.N$8t),r=t.$.N$9t
const a=[[1184275,2368550,3224119,2368550,3816253,4934994],[1579033,3158066,4276809,3158066,5066321,6579821],[2359296,4718592,6422528,4718592,7602176,9830400],[143874,287492,428550,287492,500231,644106],[4718592,9437184,12845056,9437184,15204352,16711680],[18432,36864,51200,36864,60416,65280],[76,152,220,152,244,255]]
const h=[[10066330,15790320,16053492,14869220],[8553091,13487566,14277081,12632258],[10046797,15825273,16744576,14840178],[2067743,3202608,3402547,48897],[10027008,15794176,16711680,14811136],[39168,61696,65280,58880],[154,242,255,228],[10036775,15809597,16728128,14825785]]
class ${constructor(...e){t.i(this,...e)}static N$Iqv(s,r,a,$){let o=h[a]
if(!o)return
o[0]
let N=o[1]
let c=o[2]
let f=o[3]
let u=12
let g=Math.round(r.width/6)
s.beginPath()
s.N$JAl(r,u,new n(g,g))
if($==0){if(a==0&&!i.N$JNl){N=15856114
c=16777215}s.N$ZAl(e.color(o[0],1))
let h=g-1
h<0&&(h=0)
let $=r.inset(1,1)
let f=new l(t.n,"N$rOl",[e.color(N,1),e.color(c,1)])
s.beginPath()
s.N$JAl($,u,new n(h,h))
s.N$5Al(f,$)}else s.N$ZAl(e.color(f,1))}static N$Kqv(i,s,r,h){let $=12
let o=a[r]
if(!o)return
let N=o[0]
let c=o[1]
let f=o[2]
let u=o[3]
let g=o[4]
let v=o[5]
function d(s,n,r,a,h){i.beginPath()
i.N$JAl(s,n,r)
let $=new l(t.n,"N$rOl",[e.color(a,1),e.color(h,1)])
i.N$5Al($,s)}let m=Math.round(s.width/8)
let y=Math.round(s.height/8)
let w=s.width/4
let p=new n(w,w)
s.width
let b=w-m
b<0&&(b=0)
d(s,$,p,g,N)
let k=s.inset(m,0)
k.height-=m
p.width-=m
p.height-=m
d(k,$,p,c,c)
let I=k.copy()
I.y=k.N$r-y
I.height=y
d(I,15,p,f,u)
let M=k.copy()
M.height=I.y-M.y
let C=M.width/2
let q=new n(C,C)
d(M,$,q,g,v)}static N$qqv(e,i,l){return new s(t.n,"N$fOl",e,0,t=>{this.N$Kqv(t,e.N$t(),i,l)})}static N$Qqv(i,s,n,a,h,$){let o=null
let N=null
if(n==2||n==4){o=e.color(16737894,1)
N=e.color(16711680,1)}else if(n==6){o=e.color(3373055,1)
N=e.color(22015,1)}else if(n==5){o=e.color(57344,1)
N=e.color(40960,1)}else if(n==3){o=e.color(49152,1)
N=e.color(36864,1)}if(!o||!N)return
{i.save()
$&&i.N$7Al("black",new r(0,0),1)
let e=new l(t.n,"N$rOl",[o,N])
i.beginPath()
i.N$RAl(s)
i.N$5Al(e,s)
i.restore()}{let e=s.inset(1,1)
i.beginPath()
i.N$RAl(s)
i.N$RAl(e)
let n=new l(t.n,"N$rOl",[a,h])
i.N$1Al(n,s,"evenodd")}}static N$Gqv(t,i,l){this.N$Qqv(t,i,l,e.color(0,.2),e.color(0,.1),false)}static N$Yqv(t,i,l){this.N$Qqv(t,i,l,e.color(16777215,.35),e.color(16777215,.5),true)}static N$Zqv(t){let i=h[t]
return i?e.color(i[3],1):null}static N$0qv(t){let i=a[t]
return i?e.color(i[4],1):null}}t.$.N$oUv=$})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,l=(t.$.N$mst,t.$.N$yst,t.$.N$bst,t.$.N$Sst,t.$.N$oUv),s=(t.$.N$fUv,t.$.N$lUv,t.$.N$wn),n=t.$.N$Ijl,r=(t.$.N$8jl,t.$.N$eFl),a=(t.$.N$rFl,t.$.N$sFl),h=t.$.N$4t,$=t.$.N$9t,o=t.$.N$8t,N=t.$.N$ljl
let c=1
let f=2
let u=3
let g=4
let v=5
let d=6
let m=7
let y=8
function w(t,e){let i=t.N$8Al
i&&(i.style.zIndex=""+e)}class p extends N{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$hUv",["N$ZMl",this.#t,"N$7qv",this.#nt,"N$gqv",this.#F,"N$xqv",this.#D,"N$lRv",this.#rt,"N$tRv",this.#at,"N$70",this.#h,"N$dRv",this.#ht,"N$hRv",this.#$t,"N$T0",this.#$,"N$rRv",this.#ot,"N$aRv",this.#Nt,"N$sRv",this.#ct,"N$9qv",this.#ft,"N$LIv",this.#g,"N$f1",this.#W,"labels",this.#ut,"N$QFv",this.#v,"N$dIv",this.#p,"N$mIv",this.#b,"N$5qv",this.#gt,"N$4qv",this.#vt,"N$yDl",this.#et,"N$6qv",this.#dt,"N$vqv",this.#it])}#h=null
#W=null
#gt=0
#it=[]
#F=[]
#dt=[]
#nt=[]
#ft=false
#v
#vt=null
#at=[]
#ot=null
#ct=null
#ut=[]
#p=0
#Nt=0
#b=0
#$=-1
#rt=null
#D=new Map
#$t=null
#ht=0
#t=0
#et
get N$yDl(){return this.#et}#g=false
set N$LIv(e){this.#g=e
t.gs("N$LIv",e)}get N$LIv(){return this.#g}static get N$eMl(){return"_r9d"}N$Pqv(e){super.init()
this.N$7Ol=false
let i=new a(t.n,"N$W6",t=>{this.N$mRv(t,false)})
this.#et=e
w(i,u)
this.#v=i
if(e==1){let e=new a(t.n,"N$W6",t=>{this.N$gRv(t,false)})
w(e,c)
this.#vt=e}this.N$WIv()}N$sMl(){super.N$sMl()
this.N$wMl(this.#v)
if(this.#vt){this.N$wMl(this.#vt)
this.#$t=new N(t.n,"N$rCl","_i9d")
this.N$GNl(this.#$t)
this.#$t.style.zIndex=""+v}}N$EMl(){super.N$EMl()
let t=this.N$COl
if(!t)return
this.N$jqv()
let i=this.#W
if(!i)return
this.#v&&(this.#v.frame=i)
this.#ot&&(this.#ot.frame=i)
function l(t,e){let i=t.N$8Al
let l=i.style
l.webkitFilter="blur("+e+"px)"
l.filter="blur("+e+"px)"}if(this.#et==1&&i){let s=Math.round(e.interpolate(t.width,[2,420,4,768,6,1536]))
let n=i.copy()
n.height=this.#gt
n.y=i.y-this.#gt
this.#ht=s
if(this.#$t){let t=i.copy()
t.height=s
t.y=i.y-t.height
this.#$t.frame=t}let r=Math.round(t.width/100)
if(this.#vt){l(this.#vt,r)
this.#vt.frame=n}if(this.#ct){l(this.#ct,r)
this.#ct.frame=n}}}N$WIv(){this.#v.N$EOl()
this.#vt?.N$EOl()
this.#ot?.N$xOl()
this.#ot=null
this.#ct?.N$xOl()
this.#ct=null
for(let t of this.#at)t.N$xOl()
this.#at=[]
i.stop(this.#t)
this.#t=0
this.#Nt=4
this.#$=-1}N$jqv(){let i=this.#h
if(!i)return
let l=i.elements
let r=[]
let a=[]
let h=[]
let $=[]
let c=null
let f=0
let u=false
const g=e=>{let i=new N(t.n,"N$rCl","_s9d")
let l=new n
l.N$Vt=e.text
s.N$Wt.N$Xt(l)
let r=i.N$ZOl
r.appendChild(l.N$Xkl)
r.style.zIndex=""+y
i.frame=e.frame
this.N$GNl(i)
this.#ut.push(i)}
for(let t of this.#ut)t.N$4Ol()
for(let t of l){let i=t.type
let l=t.frame
let s=t.options
s&1&&(u=true)
if(i==1){r.push(t)
c=e.rect.union(c,t?.frame)}else if(i==2){a.push(t)
let e=l.N$l()
if(!o.N$e(this.#rt,e)){this.#D=new Map
this.#rt=e}f=l.height}else i==3?h.push(t):i==4?$.push(t):i==5?t.text&&g(t):i==6&&t.text&&g(t)}this.#W=c
this.#gt=f
this.#ft=u
this.#it=r
this.#F=a
this.#dt=h
this.#nt=$
this.N$rMl()
this.#v.N$EOl()
this.#vt?.N$EOl()}N$yRv(t,e){let i=this.#$
let l=i<0||i==t
if(l)return e?this.#Nt:this.#p
if(t<i)return this.#p
if(i<t)return this.#b
return 0}N$bRv(t,e){return this.N$yRv(t.N$T0,e)}N$wRv(t,e){let i=(t.options&1)>0
if(!i)return 0
return this.N$yRv(t.N$T0,e)}N$mRv(t,e){let i=this.#et
let s=this.#W
if(!s)return
t.N$PAl(-s.x,-s.y)
const n=t=>(t.options&1)>0
const r=s=>{let n=s.frame
let r=this.N$wRv(s,e)
l.N$Iqv(t,n,r,i)}
for(let t of this.#it)n(t)||r(t)
for(let t of this.#it)n(t)&&r(t)
for(let s of this.#F){let n=s.frame
let r=this.N$wRv(s,e)
let a=this.#D.get(r)
if(!a){a=l.N$qqv(n,r,i)
this.#D.set(r,a)}t.N$9Al(a,new $(n.x,n.y))}for(let i of this.#dt){if(this.#t&&i.N$T0==this.#$)continue
let s=this.N$bRv(i,e)
l.N$Gqv(t,i.frame,s)}for(let i of this.#nt){if(this.#t&&i.N$T0==this.#$)continue
let s=this.N$bRv(i,e)
l.N$Yqv(t,i.frame,s)}}N$gRv(e,s){let n=this.#W
if(!n)return
let a=this.#gt
e.N$PAl(-n.x,0)
let $=new h(0,0,n.width,a)
const o=t=>{let i=t.frame
let n=this.N$wRv(t,s)
i.y=0
i.height=a
let r=t.type==1?l.N$Zqv(n):l.N$0qv(n)
if(r){e.beginPath()
e.N$qAl(i)
e.N$ZAl(r)}}
this.#it.forEach(t=>o(t))
this.#F.forEach(t=>o(t))
let N=this.#ht*2
let c=n.copy()
c.height=N
c.y=a-N
e.beginPath()
e.N$qAl(c)
e.N$ZAl(i.color(16711680,1))
let f=new r(t.n,"N$rOl",[i.color(0,1),i.color(2105376,.85)])
e.beginPath()
e.N$qAl($)
e.N$5Al(f,$)}N$XIv(t,e){this.N$VIv(t,e,-1)}N$VIv(s,n,r){this.N$WIv()
function h(i,s){let n=i.frame
let r=n.N$t()
let h=new a(t.n,"N$W6",t=>{i.type==3?l.N$Gqv(t,r,s):l.N$Yqv(t,r,s)})
h.edgeInsets=e.edgeInsets.make(-2,-2,-2,-2)
h.frame=n
return h}if(s==1){this.#Nt=5
this.#p=0
this.#b=4}else if(s==3){this.#Nt=6
this.#p=4
this.#b=4}else{if(s!=2)return
this.#Nt=5
this.#p=3
this.#b=3}this.#$=r
let $=null
let o=null
if(this.#ft){if(this.#v){let e=new a(t.n,"N$W6",t=>{this.N$mRv(t,true)})
w(e,g)
$=e.N$8Al
this.#ot=e
this.N$wMl(e)}if(this.#vt){let e=new a(t.n,"N$W6",t=>{this.N$gRv(t,true)})
w(e,f)
o=e.N$8Al
this.#ct=e
this.N$wMl(e)}}let N=this.#dt.concat(this.#nt)
let c=[]
for(let e of N){let i=this.#Nt
let l=this.#p
let n=false
if(s==1){l=3
n=true}if(r<0||e.N$T0==r){let s=h(e,i)
let r=h(e,l)
let a=new t.$.N$eUv(t.n,"N$JIv",s,r,null,n)
if(s){w(s,m)
this.#at.push(s)
this.N$wMl(s)}if(r){w(r,d)
this.#at.push(r)
this.N$wMl(r)}c.push(a)}}this.#t=i.animate(n*1e3,t=>{let e=i.lerp(1,0,i.easeOut(t))
i.transform($,0,0,1,1,e)
i.transform(o,0,0,1,1,e)
for(let e of c)e.N$KIv(t)},()=>{this.N$WIv()})
this.N$rMl()
this.#v.N$EOl()
this.#vt?.N$EOl()}N$QIv(t){if(this.#h!=t){this.N$WIv()
this.#p=4
this.#h=t
this.N$jqv()}}}t.$.N$cUv=p})();(function(){"use strict"
const e=t.$.N$ejl
t.$.N$sFl
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$pUv",["N$xRv",this.#mt,"N$kRv",this.#yt,"N$NRv",this.#wt,"N$ERv",this.#pt])}#pt
get N$ERv(){return this.#pt}#mt
get N$xRv(){return this.#mt}#wt
get N$NRv(){return this.#wt}#yt
get N$kRv(){return this.#yt}N$JIv(t,e,i,l){this.#pt=t
this.#mt=e
this.#wt=i
this.#yt=l}N$KIv(t){let i=t*3
let l=t*2
let s=1
let n=1
let r=1
let a=1
if(l>1){a=this.#yt?e.lerp(1.1,.1,e.easeIn(l-1)):e.lerp(1.1,1,e.easeInOut(l-1))
this.#mt&&(n*=e.lerp(1,0,l-1))}else a=e.lerp(1,1.1,e.easeInOut(l))
if(this.#yt&&i>2){let t=this.#yt?e.lerp(1,0,i-2):1
n*=t
r*=t
s*=t}e.transform(this.#pt.N$8Al,0,0,a,a,n)
e.transform(this.#mt.N$8Al,0,0,a,a,r)
this.#wt&&e.transform(this.#wt,0,0,a,a,s)}}t.$.N$eUv=i})();(function(){"use strict"
const e=t.$.N$2t,i=(t.$.N$Jit,t.$.N$9t),l=t.$.N$Pjl,s=(t.$.N$HFl,t.$.N$ljl)
class n extends s{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$vUv",["N$PRv",this.#bt,"parent",this.#kt,"N$FPl",this.#z,"N$BRv",this.#It,"N$MRv",this.#Mt,"N$ARv",this.#Ct])}#z
#kt
#Ct=null
#Mt=null
get N$MRv(){return this.#Mt}#bt=null
set N$PRv(e){this.#bt=e
t.gs("N$PRv",e)}get N$PRv(){return this.#bt}#It=false
set N$BRv(e){this.#It=e
t.gs("N$BRv",e)}get N$BRv(){return this.#It}static get N$eMl(){return"_o9d"}N$FRv(t){super.init()
this.#kt=t}N$iMl(){let e=super.N$iMl()
this.#z=new l(t.n,"N$jkl",e,2,this)
return e}N$IRv(){if(this.#Ct)return this.#Ct
let t=1/0
let i=1/0
let l=-1/0
let s=-1/0
e.each(this.#Mt,e=>{let n=e.frame
let r=n.y
let a=n.N$r
let h=e.N$k0
if(r<t){t=r
i=h}if(a>l){l=a
s=h}})
let n=[i,t,s,l]
this.#Ct=n
return n}N$qRv(t){let l=t.x-window.pageXOffset
let s=t.y-window.pageYOffset
let n=this.N$Bkl.getBoundingClientRect()
let r=l-n.left
let a=s-n.top
let h=this.frame
e.assert(h)
r+=h.x
a+=h.y
if(this.#It){let t=1/0
let e=0
this.#bt?.forEach(i=>{let l=i.frame
let s=l.N$i
let n=l.N$s
let h=Math.hypot(s-r,n-a)
if(h<t){t=h
e=i.N$k0}})
return e}{let t=new i(r,a)
let l=this.#bt?.find(e=>e.frame.N$d(t))
return l?l.N$k0:e.interpolate(a,this.N$IRv())}}N$Rkl(t){let e=this.N$qRv(t.N$OOl)
this.#kt.N$RRv(true,e)
return true}N$Ukl(t){let e=this.N$qRv(t.N$OOl)
this.#kt.N$RRv(t.isActive,e)}set N$MRv(t){if(this.#Mt!=t){this.#Mt=t
this.#Ct=null}}}t.$.N$dUv=n})();(function(){"use strict"
const e=t.$.N$ejl,i=t.$.N$Fjl,l=t.$.N$ljl
class s extends l{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$gUv",["color",this.#qt,"N$NRv",this.#wt,"N$URv",this.#Rt,"text",this.#xt])}#wt=null
#xt=null
get text(){return this.#xt}#Rt=0
get N$URv(){return this.#Rt}#qt=null
get color(){return this.#qt}N$WRv(){if(this.#wt){this.#wt.style.fontSize=this.#Rt+"px"
this.#wt.style.color=this.#qt??"#000"}}set text(t){let l=this.N$Bkl
if(this.#xt!=t){this.#wt&&l.removeChild(this.#wt)
if(t){let s=i(t)
s.classList.add("_u9d")
s.style.position="absolute"
this.N$Bkl.appendChild(s)
e.transform(s,"-50%","-50%")
l.appendChild(s)
this.#wt=s}else this.#wt=null
this.#xt=t
this.N$WRv()}}set N$URv(t){if(this.#Rt!=t){this.#Rt=t
this.N$WRv()}}set color(t){if(this.#qt!=t){this.#qt=t
this.N$WRv()}}}t.$.N$mUv=s})();(function(){"use strict"
const e=t.$.N$2t,i=(t.$.N$an,t.$.N$Wit,t.$.N$Kit),l=t.$.N$4t
const s=.1
const n=.14
const r=.2
const a=.77
const h=.5
const $=.47178
const o=.53
const N=.05555
const c=.13889
const f=.2
const u=1.05
const g=.33519
const v=.1
function d(t){if(t==12)return"M76.774,16.782c0,11.343-16.565,18.273-25.756,21.097l4.41,8.792c27.07-1.983,44.57,5.767,44.57,15.329c0,9.062-19.75,12.5-29.874,13.52l6.084,13.026c0.235,0.53,0.364,1.056,0.353,1.569C76.459,94.666,65.375,100,48.428,100c-15.386,0-24.917-5.541-24.917-9.029c0-4.012,9.197-6.429,17.22-6.42c10.561,0,15.728,3.408,15.747,5.676c-0.019,4.815-10.686,6.607-17.846,6.152c4.567,1.669,9.329,2.415,14.271,2.237c3.033-0.106,6.697-0.746,10.992-1.919c6.394-1.741,9.584-3.95,9.584-6.633c0-0.551-0.141-1.11-0.42-1.68l-5.877-12.387c-2.983,0.25-7.959,0.409-14.91,0.48C23.374,76.479,0,67.562,0,56.34c0-10.152,42.691-25.786,43.667-25.892C41.708,28.655,37.51,21.312,37.51,18c0-6.75,8.989-18,22.329-18C66.874,0,76.774,9,76.774,16.782z M48.289,38.918c-1.589,0.446-35.133,11.52-35.133,21.525c0,8.619,22.03,14.438,41.43,14.438c3.548-0.053,7.327-0.346,11.337-0.879l-11.337-21.42C40,53.25,32.938,58.625,32.749,62.414c-0.041,5.753,20.043,9.087,23.936,9.27v0.56c-4.338-0.159-29.893-3.326-30.094-12.785c-0.174-8.206,16.597-11.708,25.682-12.546L48.289,38.918z M61.308,6.873c-8.809,0-23.308,11.002-14.699,22.694c0,0,24.074-7.254,24.074-15.503C70.683,13.461,70.437,6.812,61.308,6.873z M69.076,73.361c6.388-0.586,21.423-3.611,21.36-10.111C90.387,58.025,78.528,51.229,58,52.375L69.076,73.361z"
if(t==13)return"M36.247,22.615c6.936,0,10.026,3.624,10.026,10.551c0,4.822-6.294,9.822-20.052,9.822c-8.138,0-20.564-2.998-20.564-12.916C5.656,10.084,26.227,0,48.757,0C87.775,0,100,21.432,100,34.499c0,25.519-54.299,49.677-71.894,56.873c-15.539,6.306-24.65,9.155-27.335,8.548L0,97.556c9.654-2.385,73.349-19.515,73.349-66.937c0-12.257-9.738-25.828-29.904-25.828c-14.814,0-22.536,6.629-22.536,10.732C20.909,22.234,31.033,22.615,36.247,22.615z"
if(t==14)return"M0,100c7.625-4.375,11.587-7.851,16.261-13.257c6.301-7.364,10.244-15.561,11.814-24.587c1.246,6.933,3.22,11.851,5.917,14.732c3.674,4.055,9.683,5.954,18.029,5.714c8.606-0.248,14.872-4.789,18.819-13.632c3.148-7.062,4.557-15.865,4.232-26.433C74.223,16.944,66.34,4.141,51.432,4.141c-7.098,0-19.606,4.275-19.606,8.749c0,0.982,1.008,1.198,3.049,1.198C47.084,14.087,50,20.833,50,26.583c0,6.583-7.917,10.983-15.126,10.983c-6.457,0-15.96-4.066-15.96-13.256C18.915,16.498,29.334,0,55.272,0C77.584,0,100,15.333,100,44.661c0,35.755-43.583,53.088-67.194,42.082C29.833,94.833,20.39,100,20.39,100"
if(t==30)return"M0.003,49.989c0.15-16.652,5.436-29.486,15.856-38.502C24.726,3.85,35.758,0,48.957,0c13.108,0,24.452,4.011,34.021,12.032c11.032,9.273,16.699,21.915,17.01,37.957c0.311,17.166-5.175,30.224-16.438,39.24c-9.488,7.54-21.021,11.102-34.592,10.749c-12.888-0.385-23.92-4.46-33.098-12.225C5.128,78.48-0.147,65.903,0.003,49.989z M45.597,6.128c-1.775,0-3.55,0.353-5.326,1.091c-7.793,3.112-11.685,13.412-11.685,30.93c0,7.026,0.652,14.31,1.966,21.85c1.695,9.626,4.594,17.583,8.676,23.872c4.403,6.898,9.297,10.363,14.703,10.363c1.926,0,3.852-0.514,5.787-1.476c8.636-4.203,12.958-15.434,12.958-33.689c0-12.963-2.427-24.738-7.291-35.358C59.979,11.968,53.39,6.128,45.597,6.128z"
if(t==31)return"M20.002,20.001c-22.091,22.09-26.567,53.431-10,69.997C26.569,106.565,57.909,102.088,80,79.997c22.09-22.09,26.564-53.427,9.998-69.994C73.431-6.564,42.092-2.089,20.002,20.001z M65.715,65.714c-19.726,19.724-42.75,28.677-51.427,19.998c-8.679-8.678,0.274-31.701,19.999-51.426C54.01,14.563,77.032,5.609,85.712,14.289C94.39,22.966,85.437,45.99,65.715,65.714z"
if(t==32)return"M20.002,20.001c-22.091,22.09-26.567,53.431-10,69.997C26.569,106.565,57.909,102.088,80,79.997c22.09-22.09,26.564-53.427,9.998-69.994C73.431-6.564,42.092-2.089,20.002,20.001z"
if(t==23)return"M0,100c0.865-0.389,7.141-4.329,18.83-11.824C29.797,81.168,100,56.25,100,25.548C100,9,84.334,0,64.719,0C41.751,0,19.044,9.024,0,17v11C12.839,20.8,29,9.489,46.104,9.489c13.312,0,22.079,8.677,22.079,16.351C68.184,50.75,4.875,90.046,0,90.046"
if(t==35)return"M97.02,53.67C80.82,29.47.72,19.03.12,0H0v30.15h.12c19.38.8,41.89,5.64,58.66,11.82C104.05,58.39,97.83,82.9,62.2,99.3l1.93.69c26.92-12.62,42.82-31.82,32.9-46.33z"
return""}let m=new Map
function y(t,l,n){let r=n/i.N$QZ(t).N$qZ*s
r<1&&(r=1)
return e.scaleRound(r,l)}function w(t){let e=t.split(/(?=[a-z])/i)
let i=0
let l=0
let s=[]
for(let t=0,n=e.length;t<n;t++){let n=e[t]
let r=n.match(/[a-z]/i)
if(!r)return[]
let a=n.match(/[+\-]?\d+(\.\d+(e\d+(\.\d+)?)?)?/gi)
let h=[]
if(a)for(let t=0,e=a.length;t<e;t++)h[t]=parseFloat(a[t])/100
switch(r[0]){case"M":i=h[0]
l=h[1]
s.push(1,i,l)
break
case"m":i+=h[0]
l+=h[1]
s.push(1,i,l)
break
case"L":i=h[0]
l=h[1]
s.push(2,i,l)
break
case"l":i+=h[0]
l+=h[1]
s.push(2,i,l)
break
case"H":i=h[0]
s.push(2,i,l)
break
case"h":i+=h[0]
s.push(2,i,l)
break
case"V":l=h[0]
s.push(2,i,l)
break
case"v":l+=h[0]
s.push(2,i,l)
break
case"C":i=h[4]
l=h[5]
s.push(3,h[0],h[1],h[2],h[3],i,l)
break
case"c":s.push(3,h[0]+i,h[1]+l,h[2]+i,h[3]+l,h[4]+i,h[5]+l)
i+=h[4]
l+=h[5]
break
case"Q":i=h[2]
l=h[3]
s.push(4,h[0],h[1],h[2],h[3])
break
case"q":s.push(4,h[0]+i,h[1]+l,h[2]+i,h[3]+l)
i+=h[2]
l+=h[3]
break
case"Z":case"z":s.push(5)
break}}return s}function p(t,e,i,l){t.save()
t.translate(i.x,i.y)
t.scale(i.width,i.height)
let s
let n
let r
let a
let h
let $
let o
let N=m.get(l)
if(!N){N=w(d(l))
m.set(l,N)}for(let e=0,i=N.length;e<i;){s=N[e++]
if(s==1){n=N[e++]
r=N[e++]
t.moveTo(n,r)}else if(s==2){n=N[e++]
r=N[e++]
t.lineTo(n,r)}else if(s==3){n=N[e++]
r=N[e++]
a=N[e++]
h=N[e++]
$=N[e++]
o=N[e++]
t.bezierCurveTo(n,r,a,h,$,o)}else if(s==4){n=N[e++]
r=N[e++]
a=N[e++]
h=N[e++]
t.quadraticCurveTo(n,r,a,h)}else s==5&&t.closePath()}t.restore()}function b(t,e,i){t.rect(i.x,i.y,i.width,i.height)}function k(t,e,i){let l=(Math.sqrt(2)-1)/3*4
let s=i.width/2
let n=i.height/2
let r=l*s
let a=l*n
let h=i.x+s
let $=i.y+n
t.moveTo(h,$-n)
t.bezierCurveTo(h+r,$-n,h+s,$-a,h+s,$)
t.bezierCurveTo(h+s,$+a,h+r,$+n,h,$+n)
t.bezierCurveTo(h-r,$+n,h-s,$+a,h-s,$)
t.bezierCurveTo(h-s,$-a,h-r,$-n,h,$-n)}function I(t,e,i,l){let s=i.x
let n=i.y
let r=i.width
let a=i.height
t.beginPath()
t.moveTo(s+l,n)
t.lineTo(s+r-l,n)
t.quadraticCurveTo(s+r,n,s+r,n+l)
t.lineTo(s+r,n+a-l)
t.quadraticCurveTo(s+r,n+a,s+r-l,n+a)
t.lineTo(s+l,n+a)
t.quadraticCurveTo(s,n+a,s,n+a-l)
t.lineTo(s,n+l)
t.quadraticCurveTo(s,n,s+l,n)
t.closePath()}function M(t,e,i){let l=i.x
let s=i.y
let n=i.width
let r=i.height-1
let a=s+Math.round(r/4)
let h=s+Math.round(r/2)
let $=s+Math.round(r/(4/3))
let o=s+Math.round(r)
t.rect(l,s,n,1)
t.rect(l,a,n,1)
t.rect(l,h,n,1)
t.rect(l,$,n,1)
t.rect(l,o,n,1)}function C(t,e,s){let n=i.N$QZ(13)
let r=s.height/n.N$qZ
let $=Math.ceil(s.width*a)
let o=Math.floor(r*h)
p(t,e,new l(s.x,s.y,$,s.height),13)
o%2===0&&o--
r=Math.round(r)
s.x+=s.width-o
s.y+=(r-1-o)/2+1
k(t,e,new l(s.x,s.y,o,o))
k(t,e,new l(s.x,s.y+r,o,o))}function q(t,e,i){let l=Math.round(i.width*n)
let s=Math.round(i.width*r)
l<2&&(l=2)
s<l+1&&(s=l+1)
let a=s+s-l
let h=i.copy()
h.width=l
b(t,e,h)
let $=i.copy()
$.x+=s
$.width=a-s
b(t,e,$)
a-=1
i.width-=a
i.x+=a
let o=i.copy()
o.height*=.5
p(t,e,o,14)
let N=i.copy()
N.y+=N.height
N.height*=-.5
p(t,e,N,14)}function R(t,e,i){let l=y(23,e,i.height)
let s=i.height*(1-$)
let n=i.copy()
n.y+=s
n.height-=s
p(t,e,n,23)
let r=i.y+i.height
t.moveTo(i.x,i.y)
t.lineTo(i.x,r-s*.05)
t.lineTo(i.x+l,r-s*.1)
t.lineTo(i.x+l,i.y)}function x(t,e,i){let l=Math.floor(i.width*o)
l*2<i.width&&(l+=1)
let s=i.copy()
s.width=l
R(t,e,s)
let n=i.copy()
n.x+=i.width-l
n.width=l
R(t,e,n)}function E(t,e,i){let l=i.height
let s=y(24,e,l)
let n=l*.73
let r=l*.665
let a=l*.555
let h=l*.61
let $=function(){t.moveTo(0,0)
t.lineTo(0,n)
t.lineTo(i.width,r)
t.lineTo(i.width,a)
t.lineTo(s,h)
t.lineTo(s,0)}
t.save()
t.translate(i.x,i.y)
$()
t.translate(i.width,i.height)
t.scale(-1,-1)
$()
t.restore()}function L(t,i,l){let s=y(25,i,l.height)
let n=Math.round(l.height*N)
let r=l.height*c
let a=e.scaleRound(l.width*f,i)
let h=(l.height-r*2)/3
let $=a+s
let o=h+n
let u=h-n
let g=function(){t.moveTo(a,n)
t.lineTo(a,l.height)
t.lineTo($,l.height)
t.lineTo($,n)
t.moveTo(0,o)
t.lineTo(0,o+r)
t.lineTo(l.width,u+r)
t.lineTo(l.width,u)}
t.save()
t.translate(l.x,l.y)
g()
t.translate(l.width,l.height)
t.scale(-1,-1)
g()
t.restore()}function O(t,e,i){let l=Math.round(i.width*g)
let s=Math.round(i.height*g)
let n=i.width/2
let r=i.height/2
let a=Math.round(i.width*v)
let h=Math.round(i.height*v)
let $=function(){t.moveTo(0,0)
t.lineTo(l,0)
t.quadraticCurveTo(l,s,n,r-h)
t.lineTo(n,r)
t.lineTo(n-a,r)
t.quadraticCurveTo(l,s,0,s)}
t.save()
t.translate(i.x,i.y)
$()
t.translate(0,i.height)
t.scale(1,-1)
$()
t.translate(i.width,0)
t.scale(-1,1)
$()
t.translate(0,i.height)
t.scale(1,-1)
$()
t.restore()}function A(t,e,l){let s=i.N$QZ(25)
let n=i.N$QZ(26)
let r=i.N$QZ(27)
let a=l.copy()
let h=l.copy()
a.width=Math.round(l.width/r.N$IZ*s.N$IZ*.95)-1
a.height=Math.round(l.height/r.N$qZ*s.N$qZ*.9)
a.y=l.y+Math.round((l.height-a.height)/2)
h.width=Math.round(l.width/r.N$IZ)*n.N$IZ
h.height=Math.round(l.height/r.N$qZ)*n.N$qZ
h.x=l.x+l.width-h.width
h.y=l.y+Math.round((l.height-h.height)/2)
O(t,e,h)
L(t,e,a)}function S(t,e,l){let s=i.N$QZ(26)
let n=i.N$QZ(28)
let r=l.copy()
let a=l.copy()
let h=Math.round(l.width/n.N$IZ*s.N$IZ*.95)-1
r.width=h
a.width=h
a.x=l.N$n-a.width
O(t,e,r)
O(t,e,a)}function T(t,e,i,l){let s=i.width/l
let n=s*u
s=Math.floor(s-(n-s)/(l-1))
for(let r=0;r<l;r++){let l=i.copy()
l.x+=r*s
l.width=n
R(t,e,l)}}function V(t,e,i){I(t,e,i,8)
t.fillStyle="rgba(0, 120, 255, 0.15)"
t.fill()
I(t,e,i.inset(.5,.5),8)
t.strokeStyle="rgba(0, 120, 255, 0.33)"
t.lineWidth=1
t.stroke()}function K(t,e,i){M(t,e,i)
t.strokeStyle="rgba(255, 255, 255, 0.01)"
t.stroke()}function z(t,e,i){let l=i.x
let s=i.y
let n=i.width
t.save()
t.moveTo(l,s+.5)
t.lineTo(l+n,s+.5)
t.lineWidth=1
t.strokeStyle="rgb(1, 1, 1)"
t.stroke()
t.fillStyle="rgb(2,2,2)"
t.fillRect(l,s,n,1)
t.restore()
t.beginPath()
t.rect(l,s,n,1)
t.fill()}class P{constructor(...e){t.i(this,...e)}static N$XRv(t,e,i,l){t.save()
t.beginPath()
l=l.copy()
i==1?b(t,e,l):i==2?k(t,e,l):i==3?M(t,e,l):i==4?b(t,e,l):i==12?p(t,e,l,i):i==13?C(t,e,l):i==14?q(t,e,l):i==20?T(t,e,l,4):i==21?T(t,e,l,3):i==22?x(t,e,l):i==23?R(t,e,l):i==24?E(t,e,l):i==25?L(t,e,l):i==26?O(t,e,l):i==27?A(t,e,l):i==28?S(t,e,l):i==30||i==31||i==32?p(t,e,l,i):i==92&&b(t,e,l)
i==80?V(t,e,l):i==100?K(t,e,l):i==101?z(t,e,l):t.fill()
t.restore()}}t.$.N$yUv=P})();(function(){"use strict"
const e=t.$.N$2t,i=t.$.N$ejl,l=(t.$.N$Wit,t.$.N$Jit,t.$.N$6it,t.$.N$3it,t.$.N$8it,t.$.N$dUv),s=t.$.N$mUv,n=t.$.N$yUv,r=(t.$.N$8jl,t.$.N$sFl),a=t.$.N$ljl
class h extends a{constructor(e,i,...l){let s=t.x
e==s||e==t.n?super(s,i,...l):super(s,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$wUv",["N$ZRv",this.#Et,"N$ZMl",this.#t,"elements",this.#Lt,"N$70",this.#h,"N$VRv",this.#Ot,"N$GRv",this.#At,"N$LIv",this.#g,"N$KRv",this.#St,"N$sOl",this.#T,"N$5Rv",this.#Tt])}#T
#Lt=[]
#Ot=new Map
#St=new Map
#At=null
#h=null
#t=0
#Et=null
#g=false
get N$LIv(){return this.#g}#Tt=null
set N$5Rv(e){this.#Tt=e
t.gs("N$5Rv",e)}get N$5Rv(){return this.#Tt}static get N$eMl(){return"_a9d"}N$sMl(){super.N$sMl()
this.N$7Ol=false
let e=new r(t.n,"N$W6",t=>{this.N$OIv(t)})
this.N$wMl(e)
this.#T=e}N$EMl(){super.N$EMl()
this.#T.frame=this.N$COl
this.N$jqv()}N$OIv(t){let i=this.#Ot
for(let l of this.#Lt){let s=true
this.#Et&&e.includes(this.#Et,l)&&(s=false)
if(s){let e=i.get(l.identifier)
e&&this.N$6Rv(l,e,t)}}}N$6Rv(t,e,l){let s=t.N$PZ
let r=t.frame
let a=null
let h=null
let $=8
if(e==1)h=i.color(0,1)
else if(e==2)h=i.color(16711680,1)
else if(e==3)h=i.color(0,.25)
else if(e==5){a=i.color(8388608,1)
h=i.color(16711680,1)
$=2}else if(e==6){a=i.color(65280,.5)
h=i.color(32768,1)}else if(e==7){a=i.color(22015,.66)
h=i.color(16576,1)}else if(e==4){a=i.color(22015,.25)
h=i.color(22015,1)
$=4}l.N$eOl(t=>{if(a){t.shadowColor=a
t.shadowBlur=$}if(h){t.fillStyle=h
n.N$XRv(t,i.scaleFactor,s,r)
s==4&&e!=3&&n.N$XRv(t,i.scaleFactor,101,r)}})}N$3Rv(){}N$jqv(){let e=this.#h
if(!e)return
let i=e.elements??[]
let s=[]
let n=[]
let r=null
for(let t of i){let e=t.N$PZ
e==82?s.push(t):e==81?r=t:e==30&&n.push(t)}this.#Lt=i
let a=!!r
if(a&&!this.#At){this.#At=new l(t.n,"N$FRv",this)
this.N$GNl(this.#At)}else if(!a&&this.#At){this.#At.N$4Ol()
this.#At=null}if(a&&this.#At&&r){let t=this.#At
t.N$MRv=s
t.N$PRv=n
t.N$BRv=r.N$k0>0
t.frame=r.frame}this.N$7Rv()
this.N$tqv()
this.#T.N$EOl()}N$7Rv(){let t=new Map
for(let e of this.#Lt){let i=e.style
let l=1
i==1?l=2:i==3?l=4:i==2&&(l=3)
l&&t.set(e.identifier,l)}this.#Ot=t}N$tqv(){let t=this.#St
let e=new Map
for(let i of this.#Lt){let l=i.N$PZ
let n=l==91
if(l!=90&&!n)continue
let r=i.identifier
let a=t.get(r)
if(a)t.delete(r)
else{a=new s
this.N$GNl(a)}a.text=i.text
a.N$URv=i.N$k0
a.color=n?"#0070FF":"#000"
a.frame=i.frame
e.set(r,a)}for(let e of t.values())e.N$4Ol()
this.#St=e}N$RRv(t,e){this.#Tt?.(t,e)}N$2Rv(l,s,n){this.#t&&i.stop(this.#t)
this.#t=0
let a=0
l==1?a=5:l==2?a=6:l==3&&(a=7)
let h=[]
let $=[]
let o=[]
let N=this.#Ot
let c=[]
for(let t of this.#Lt)(t.options&2)>0&&(n<0||t.N$T0==n)&&c.push(t)
for(let i of c){let l=i.frame
let s=i.identifier
let n=N.get(s)
if(!n)continue
let c=new r(t.n,"N$W6",t=>{t.N$PAl(-l.x,-l.y)
this.N$6Rv(i,n,t)})
let f=new r(t.n,"N$W6",t=>{t.N$PAl(-l.x,-l.y)
this.N$6Rv(i,a,t)})
f.edgeInsets=e.edgeInsets.make(-8,-8,-8,-8)
c.frame=l
f.frame=l
this.N$wMl(c)
this.N$wMl(f)
h.push(c,f)
$.push(c.N$8Al)
o.push(f.N$8Al)}this.#t=i.animate(s*1e3,t=>{t=i.easeInOut(t)
let l=1-t
e.each($,t=>{i.transform(t,0,0,1,1,1)})
e.each(o,t=>{i.transform(t,0,0,1,1,l)})},()=>{this.#Et=null
this.#T.N$EOl()
e.each(h,t=>{t.N$xOl()})})
this.#Et=c
this.#T.N$EOl()}N$VIv(t,e,i){this.N$2Rv(t,e,i)}N$XIv(t,e){this.N$2Rv(t,e,-1)}N$QIv(t){if(this.#h!=t){i.stop(this.#t)
this.#t=0
this.#h=t
this.N$jqv()}}set N$LIv(t){if(this.#g!=t){this.#g=t
i.stop(this.#t)
this.#t=0
this.#T.N$EOl()}}get N$9Rv(){return!!this.#At}}t.$.N$bUv=h})()})()
