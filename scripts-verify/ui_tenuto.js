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
let n=i[t++]
n===void 0&&l.push(`'${e}'`)}if(l.length)try{throw new Error(`'${e}' has undefined props after init: ${l}`)}catch(e){t.r?.(e)}}function l(e,i){if(i===void 0)try{throw new Error(`'${e}' is undefined`)}catch(e){t.r?.(e)}}function n(e,i){if(i===void 0)try{throw new Error(`Setting '${e}' to undefined.`)}catch(e){t.r?.(e)}}function s(t){globalThis.console?.log(t)}if(!t.g){t.g=e
t.gi=i
t.gg=l
t.gs=n
t.r=s
let r=t.i
t.i=function(i,l,...n){r(i,l,...n)
l!==t.x&&i[e]?.()}}})();(function(){"use strict"
const t=globalThis[Symbol.for("__N$$__")];(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,l=t.$.N$sFl,n=(t.$.N$hst,t.$.N$dst,t.$.N$OFl),s=(t.$.N$GFl,t.$.N$ZFl),r=t.$.N$1Fl,a=t.$.N$3Fl,h=(t.$.N$gn,t.$.N$vn),$=t.$.N$mn,o=t.$.N$cFl
let N=1
let c=1
let f=2
function u(t,e){let i=t.N$6Al
i&&(i.style.zIndex=""+e)}class g extends o{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$4Rv",["N$jDl",this.#t,"N$8Fv",this.#e,"N$JFv",this.#i,"N$eIv",this.#l,"N$nIv",this.#n,"N$gkl",this.#s,"N$yIv",this.#r,"N$iIv",this.#a,"N$70",this.#h,"N$T0",this.#$,"N$lIv",this.#o,"N$TIv",this.#N,"N$SIv",this.#c,"N$2Fv",this.#f,"N$YFv",this.#u,"N$LIv",this.#g,"N$QFv",this.#v,"N$oIv",this.#d,"N$3Fv",this.#m,"N$hIv",this.#w,"N$0Fv",this.#y,"N$dIv",this.#p,"N$mIv",this.#M,"N$wIv",this.#b,"N$CIv",this.#k,"N$aIv",this.#I,"N$1Fv",this.#C])}#i
#s
#v
#u=null
#y=null
#C=null
#m=new Map
#f=null
#h=null
#e=null
#l=null
#n=null
#a=[]
#d=[]
#I=[]
#o=[]
#w=[]
#p=0
#M=0
#t=0
#$=-1
#r=0
get N$yIv(){return this.#r}#b
#c
#N
#k
#g=false
get N$LIv(){return this.#g}static get className(){return"_h8d"}N$5Ml(){super.N$5Ml()
let e=new o(t.n,"N$nCl","_p8d")
let l=new o(t.n,"N$nCl","_d8d")
let n=new a(t.n,"N$W6",t=>{this.N$OIv(t)})
let r=i.create("img",{src:"/vc/26/0/e0eebe724c1e49f14f0572d95cf8fb9a6285509d/texture_fretboard.png"})
r.addEventListener("load",()=>{this.#f=r
n.N$hOl()})
this.N$GNl(e)
this.N$GNl(l)
l.N$YMl(n)
this.#i=e
this.#s=l
this.#v=n
this.#b=new s(t.n,"N$8Al",[i.color(0,0),i.color(0,.66),i.color(0,0)])
this.#c=new s(t.n,"N$8Al",[i.color(13684944,1),i.color(10526880,1)])
this.#N=new s(t.n,"N$4Al",[i.color(0,.2),i.color(16777215,.6),i.color(0,.2)],[0,.45,1])
this.#k=new s(t.n,"N$4Al",[i.color(10066329,1),i.color(16777215,1),i.color(6710886,1)],[0,.4,1])}N$QMl(t){super.N$QMl(t)
this.#i.frame=t
this.#s.frame=t
if(!this.#e)return
let e=this.#e.frame
e.y=Math.round((t.height-e.height)/2)
let i=Math.ceil(e.height/8)
this.#v.frame=e.inset(0,-i)}N$MIv(e){e.save()
let l=this.#e?.frame
if(!l)return
let n=this.#n?.frame
let r=this.#l?.frame
let a=l.height/8
let $=new h(0,Math.round(a/8))
e.N$0Al("rgba(0, 0, 0, 0.5)",$,a)
e.beginPath()
if(n){let l=new s(t.n,"N$8Al",[i.color(0,1),i.color(2105376,1),i.color(0,1)])
e.beginPath()
e.N$HAl(n)
e.N$ZAl(l,n,0)}e.beginPath()
if(r){let t=this.#h?.N$W1
let i=l.x
let n=l.N$i
let s=l.y
let a=l.N$s
let $=r.x
let o=r.N$u
let N=r.N$i
let c=r.y
let f=t?c:a
let u=t?a:c
e.N$OAl(new h(i,s))
e.N$MAl(new h(n,s))
e.N$MAl(new h(n,f))
e.N$MAl(new h(N,f))
e.N$DAl(new h($,u),new h(o,f),new h(o,u))
e.N$MAl(new h(i,u))
e.closePath()}else e.N$HAl(l)
this.#f?e.N$7Al(t=>{let e=t.createPattern(this.#f,"repeat")
if(e){t.setTransform(1,0,0,1,0,0)
t.fillStyle=e
t.fill()}}):e.N$JAl("#2c1612")
e.N$5Al()
e.restore()}N$DIv(t,e){t.beginPath()
t.N$HAl(e)
t.N$JAl("rgba(0, 0, 0, 0.85)")}N$PIv(e,l){let n=new s(t.n,"N$8Al",[i.color(0,0),i.color(0,.75)])
e.beginPath()
e.N$HAl(l)
e.N$ZAl(n,l,this.#h?.N$W1?180:0)}N$HIv(e,l){let n=l.N$t()
n.x-=n.width
n.width*=3
e.beginPath()
e.N$HAl(n)
e.N$ZAl(this.#b,n,0)
let r=new s(t.n,"N$8Al",[i.color(15786192,1),i.color(14733504,1)])
e.beginPath()
e.N$HAl(l)
e.N$QAl(r,l)}N$BIv(t,e){let i=e.N$t()
i.x-=i.width
i.width*=3
t.beginPath()
t.N$HAl(i)
t.N$ZAl(this.#b,i,0)
t.beginPath()
t.N$HAl(e)
t.N$ZAl(this.#c,e,-90)
t.N$ZAl(this.#N,e,0)}N$jIv(t,e,l){let n=e.N$t()
n.y-=1
n.height+=2
t.beginPath()
t.N$HAl(n)
t.N$ZAl(this.#b,n,-90)
t.beginPath()
t.N$HAl(e)
t.N$ZAl(this.#k,e,-90)
if(l>0){let n=e.N$t()
n.width=.5
t.beginPath()
for(let i=e.x;i<e.width;i+=2){n.x=i
t.N$HAl(n)}t.N$JAl(i.color(0,l*.4))
t.beginPath()
for(let i=e.x+.5;i<e.width;i+=2){n.x=i
t.N$HAl(n)}t.N$JAl(i.color(0,l*.35))}}N$FIv(e,l){let n=1/i.scaleFactor
let r=new s(t.n,"N$8Al",[i.color(8421504,1),i.color(13684944,1)])
e.beginPath()
e.N$BAl(l)
e.N$QAl(r,l)
e.beginPath()
e.N$BAl(l.inset(n,n))
e.N$JAl(i.color(11842740,1))}N$IIv(t,e,i){t.beginPath()
t.N$BAl(e)
t.N$JAl(i)}N$qIv(t,e,i){t.beginPath()
t.N$HAl(e)
t.N$JAl(i)}N$RIv(e,l){let n=new s(t.n,"N$8Al",[i.color(16183014,1),i.color(14733504,1)])
e.beginPath()
e.N$BAl(l)
e.N$ZAl(n,l,-90)}N$UIv(e,l){let n=new s(t.n,"N$8Al",[i.color(0,0),i.color(0,.33)])
e.beginPath()
e.N$HAl(l)
e.N$ZAl(n,l,0)}N$OIv(t){if(!this.#e)return
let e=l.N$JNl
let i=t.N$yAl
let n=this.#e.frame
n.y=Math.round((i.height-n.height)/2)
let s=this.#v.frame
s&&t.N$LAl(-s.x,-s.y)
e&&this.N$MIv(t)
for(let i of this.#a){let l=i.type
let n=i.frame
if(l==3)e&&this.N$DIv(t,n)
else if(l==5)e?this.N$HIv(t,n):this.N$qIv(t,n,"black")
else if(l==6)e?this.N$BIv(t,n):this.N$qIv(t,n,"black")
else if(l==8)if(e){let e=i.N$k0
this.N$jIv(t,n,e)}else this.N$qIv(t,n,"black")
else l==9?e&&this.N$PIv(t,n):l==7?e?this.N$FIv(t,n):this.N$IIv(t,n,"#d8d8d8"):l==15?e?this.N$RIv(t,n):this.N$IIv(t,n,"#d8d8d8"):l==16&&(e?this.N$UIv(t,n):this.N$qIv(t,n,"#d8d8d8"))}if(!this.#u||this.#$>=0){let e=this.#$
for(let i of this.#d){let l=i.N$T0
let n=this.#p
e>=0&&e<l&&(n=this.#M)
if(this.#$<i.N$T0){let e=i.frame.inset(-N,-N)
let l=this.N$zIv(e,n)
if(l){t.beginPath()
t.N$HAl(e)
t.N$3Al(l,e)}}}}}N$zIv(e,n){if(!n)return null
let a=this.#m.get(n)
if(a&&$.N$e(a.size,e))return a
let h=[0,16737894,15084845,57344,57344][n]
let o=[0,16711680,13369344,40960,40960][n]
let c=e.N$n()
let f=c.inset(N,N)
let u=new r(t.n,"N$nOl",e,i.scaleFactor,e=>{e.N$0Al(i.color(0,.5),null,N)
e.beginPath()
e.N$BAl(f)
e.N$JAl(i.color(h,1))
e.N$5Al()
let n=new s(t.n,"N$8Al",[i.color(h,1),i.color(o,1)])
e.N$QAl(n,f)
if(l.N$JNl){let l=new s(t.n,"N$8Al",[i.color(16777215,.25),i.color(16777215,.35)])
let n=f.inset(1,1)
e.beginPath()
e.N$BAl(f)
e.N$BAl(n)
e.N$YAl(l,f,-90,"evenodd")}})
this.#m.set(n,u)
return u}N$WIv(){i.stop(this.#t)
this.#t=0
this.#v.N$hOl()
if(this.#y){for(let t of this.#y)t.remove()
this.#y=null}this.#u?.N$4Ml()
this.#u=null
this.#p=this.#w.length>0?2:1
this.#$=-1}N$XIv(t,e){this.N$VIv(t,e,-1)}N$VIv(l,n,s){this.N$WIv()
let r=new o
let h=[]
let $=[]
let g=this.#w.length>0
if(l==1){this.#p=0
this.#M=g?2:1}else{if(l!=2)return
this.#p=4
this.#M=4}const v=(e,i)=>{let l=e.frame.inset(-N,-N)
let n=l.N$n()
let s=new a(t.n,"N$W6",t=>{let e=this.N$zIv(l,i)
if(e){t.beginPath()
t.N$HAl(n)
t.N$3Al(e,n)}})
s.frame=l
return s}
let d=0
for(let e of this.#d){let i=this.#w[d++]?.N$Nkl??null
if(s<0||e.N$T0==s){let n=v(e,3)
let s=v(e,4)
let a=l==1
let o=new t.$.N$eUv(t.n,"N$JIv",n,s,i,a)
if(n){u(n,f)
$.push(n)
r.N$YMl(n)}if(s){u(s,c)
$.push(s)
r.N$YMl(s)}h||(h=[])
h.push(o)}}this.#t=i.animate(n*1e3,t=>{e.each(h,e=>e.N$KIv(t))},()=>{this.N$WIv()})
this.#u=r
this.#y=$
this.#$=s
this.N$GNl(this.#u)
this.#v.N$hOl()}N$QIv(e){if(this.#h==e)return
this.N$WIv()
this.#h=e
function i(t){for(let e of t)e.N$4Ml()}i(this.#I)
i(this.#o)
i(this.#w)
let l=[]
let s=[]
let r=[]
let a=[]
let h=[]
let $=[]
let N=null
let c=null
let f=null
let u=null
for(let i of e.elements){let e=i.type
if(e==11){let e=new o(t.n,"N$nCl","_v8d")
let l=e.style
let s=i.N$k0
l.fontSize=s+"px"
l.borderRadius=Math.round(s)+"px"
e.N$RMl.appendChild(n(i.text??""))
e.frame=i.frame
r.push(e)
this.#s.N$GNl(e)}else if(e==12){let e=new o(t.n,"N$nCl","_m8d")
e.style.fontSize=i.N$k0+"px"
e.textContent=i.text
e.frame=i.frame
a.push(e)
this.#s.N$GNl(e)}else if(e==13){let e=new o(t.n,"N$nCl","_g8d")
e.textContent=i.text
e.style.fontSize=i.N$k0+"px"
e.frame=i.frame
h.push(e)
this.#s.N$GNl(e)}else e==2?N=i:e==4?c=i:e==1?u=i:e==14?f=i:e==10?s.push(i):e==17?$.push(i):l.push(i)}if(f&&!this.#C){this.#C=new o(t.n,"N$JMl","div","_y8d")
this.#s.N$GNl(this.#C)}else if(!f&&this.#C){this.#C.N$4Ml()
this.#C=null}this.#C&&f&&(this.#C.frame=f.frame)
this.#I=r
this.#o=a
this.#w=h
this.#a=l
this.#d=s
this.#e=N
this.#n=u
this.#l=c
this.#p=h.length>0?2:1
this.N$ZMl()
this.#v.N$hOl()}set N$LIv(t){if(this.#g!=t){this.#g=t
this.#v.N$hOl()
this.N$ZMl()}}set N$yIv(t){if(this.#r!=t){this.#r=t
this.#i.style.borderRadius=t+"px"}}}t.$.N$8Rv=g})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$sFl,i=t.$.N$ZIl,l=t.$.N$UIl,n=t.$.N$SFl,s=(t.$.N$xit,t.$.N$GFl,t.$.N$3Fl),r=t.$.N$vn,a=t.$.N$mn,h=t.$.N$kFl,$=t.$.N$cFl,o=t.$.N$gn
class N extends l{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$nUv",["N$MPl",this.#A,"N$ZIv",this.#L,"N$YHl",this.#R,"N$GIv",this.#x,"N$7Iv",this.#q,"N$dBl",this.#S,"N$mBl",this.#E,"N$4Iv",this.#T,"N$XPl",this.#V,"N$9Iv",this.#F,"N$6Iv",this.#K,"N$SHl",this.#z,"N$5Iv",this.#O])}#S=false
#x=null
#R=0
#L=0
#O
#z
#V
#K
#q
#F
#A
#E
#T
static get className(){return"_b8d"}N$5Ml(){super.N$5Ml()
let l=new $(t.n,"N$nCl","_w8d")
let n=new $(t.n,"N$nCl","_x8d")
let r=e.N$JNl
function o(e){let l=new i(t.n,"N$Pjl",e)
let n=new $(t.n,"N$nCl","_k8d")
r&&(l.N$Ajl=true)
n.N$GNl(l)
return n}let N=new s(t.n,"N$W6",t=>{this.N$tqv(t)})
let c=o(4)
let f=o(2)
let u=o(3)
let g=[]
for(let e=0;e<7;e++){let i=new $(t.n,"N$nCl","_j8d")
i.textContent=String(e+1)
g.push(i)
l.N$GNl(i)}this.N$GNl(c)
this.N$GNl(f)
this.N$GNl(u)
l.N$YMl(N)
l.N$GNl(n)
this.N$GNl(l)
this.#z=new h(t.n,"N$Ckl",l.N$Nkl,2,this)
this.#V=N
this.#T=g
this.#K=c
this.#q=f
this.#F=u
this.#A=l
this.#E=n
this.#E.setAttribute("role","slider")
this.#O=new a(0,0)
this.N$nqv()}N$QMl(t){super.N$QMl(t)
let e=Math.floor((t.width-16)/16)
let i=Math.floor(t.height/4)
this.#O=new a(e,i)
let l=t.N$m(e*16,i*4)
this.#A.frame=l
this.#V.frame=l.N$n()
for(let t=0;t<7;t++){let e=this.N$rqv(t+1,.5)
this.#T[t].frame=new o(e.x-i,e.y-i,i*2,i*2)}let n=new o(0,l.y+(i-8),8,16)
n.right=t.right
this.#K.frame=n
let s=new o(0,l.y+(i*3-8),8,16)
s.right=t.right
this.#q.frame=s
let r=new o(0,l.y+(i*2-8),8,16)
this.#F.frame=r
let h=this.#L
let $=this.#R
this.#L==0&&($=.5)
let N=this.N$rqv(h,$)
this.#E.frame=new o(N.x-16,N.y-16,32,32)}N$rqv(t,e){return new r(this.#O.width+t*this.#O.width*2,this.#O.height+e*this.#O.height*2)}N$nqv(){let t=.5
let e=.5
for(let i=0;i<7;i++){let l=i+1==this.#L?e:t
this.#T[i].style.opacity=String(l)}this.#F.style.opacity=String(this.#R==0&&this.#L==0?e:t)
this.#q.style.opacity=String(this.#R==1&&this.#L>=1?e:t)
this.#K.style.opacity=String(this.#R==0&&this.#L>=1?e:t)}N$2Ol(){super.N$2Ol()
let t=!this.N$9Q
this.N$Lkl("active",!t&&this.#S)
document.body.classList.toggle("_q8d",!t&&this.#S)
this.N$hOl()}N$tqv(t){t.N$yAl
let i=this.#O
let l=e.N$JNl
let n=l?"#a0a0a0":"#808080"
let s=l?"#606060":"#cccccc"
const r=t=>{let e=0,i=.5
if(t>=1){i=0
e=t}else if(t<=-1){i=1
e=-t}return this.N$rqv(e,i)}
const a=(e,i,l,n)=>{let s=this.N$rqv(e,l)
let r=this.N$rqv(i,l)
t.beginPath()
t.N$HAl(new o(s.x,s.y-1,r.x-s.x,2))
t.N$JAl(n)}
const h=(e,l)=>{let n=Math.PI
let r=this.N$rqv(0,0)
let a=this.N$rqv(1,1)
let h=this.N$rqv(.5,.5)
this.N$rqv(.25,.25)
let $=this.N$rqv(.75,.75)
t.N$7Al(t=>{t.beginPath()
t.moveTo(r.x,h.y)
t.lineTo(h.x,h.y)
let l=Math.min(i.width,i.height)/2
if(e){t.arc(h.x+l,r.y+l,l,n,1.5*n,false)
t.lineTo($.x,r.y)
t.lineTo(a.x,r.y)}else{t.arc(h.x+l,a.y-l,l,n,n*.5,true)
t.lineTo($.x,a.y)
t.lineTo(a.x,a.y)}t.strokeStyle=s
t.lineWidth=2
t.stroke()})}
a(1,7,1,s)
a(1,7,0,s)
if(this.#R==0){h(false,false)
h(true,true)}else{h(true,false)
h(false,true)}for(let e=-7;e<=7;e++){let i=r(e)
t.beginPath()
t.N$BAl(new o(i.x-2,i.y-2,4,4))
t.N$JAl(n)}}N$Okl(t){if(!this.N$9Q)return false
let e=t.N$cMl
e.x,window.pageXOffset
e.y,window.pageYOffset
let i=this.#A.N$Nkl.getBoundingClientRect()
this.#x=new r(i.left,i.top)
this.#S||(this.#S=true)
this.N$6Ml()
return true}N$iqv(t,e,i){e<0&&(e=0)
e>7&&(e=7)
t<0&&(t=0)
t>1&&(t=1)
this.#R!=t&&this.#V.N$hOl()
if(this.#L!=e||this.#R!=t){this.#L=e
this.#R=t
this.N$nqv()
this.N$ZMl()
i&&this.sendAction()}}N$Mkl(t){if(!this.#x)return
let e=t.N$cMl
let i=e.x-window.pageXOffset
let l=e.y-window.pageYOffset
let n=Math.floor((i-this.#x.x)/(this.#O.width*2))
let s=Math.floor((l-this.#x.y)/(this.#O.height*2))
n==0&&(s=this.#R)
this.N$iqv(s,n,true)}N$Dkl(t){if(this.#S){this.#S=false
this.#x=null
this.N$6Ml()}}N$sqv(t){let e=t.keyCode
let i=this.#R
let l=this.#L
if(n.N$ikl(t.keyCode)){let e=n.N$rkl(t.keyCode)
if(e=="Left")if(t.shiftKey)l=0
else{l--
l<0&&(l=0)}else if(e=="Right")if(t.shiftKey)l=7
else{l++
l>7&&(l=7)}else e=="Up"?i=0:e=="Down"&&(i=1)}else n.N$skl(e)&&(l=n.N$okl(e))
this.N$iqv(i,l,true)
return true}set N$bZ(t){let e,i
if(t<0){e=1
i=Math.abs(t)}else if(t>0){e=0
i=t}else{e=this.#R
i=0}this.N$iqv(e,i,false)}get N$bZ(){return this.#R==0?this.#L:this.#L>0?-this.#L:0}}t.$.N$tUv=N})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,l=t.$.N$cIl,n=(t.$.N$est,t.$.N$ist,t.$.N$Cn,t.$.N$Jit),s=(t.$.N$GFl,t.$.N$1Fl,t.$.N$3Fl),r=t.$.N$vn,a=t.$.N$gn,h=t.$.N$mn,$=t.$.N$cFl
let o="1"
let N="2"
let c="3"
let f="4"
class u extends ${constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$iUv",["N$jDl",this.#t,"N$gqv",this.#P,"N$pqv",this.#D,"N$xqv",this.#G,"control",this.#Z,"N$frt",this.#B,"N$Mqv",this.#H,"N$70",this.#h,"N$oqv",this.#U,"N$f1",this.#Q,"N$Nqv",this.#W,"N$p1",this.#_,"N$kqv",this.#j,"N$QFv",this.#v,"N$Aqv",this.#J,"N$fqv",this.#Y,"N$Eqv",this.#X,"N$bqv",this.#tt,"N$rPl",this.#et,"N$vqv",this.#it,"N$cqv",this.#lt])}#v
#U=null
#Z
#Y=new Map
#h=null
#Q=null
#lt=null
#D=null
#_=0
#it=[]
#P=[]
#tt=0
#X=false
#G=new Map
#W
#j=new Map
#t=0
#J=null
set N$Aqv(e){this.#J=e
t.gs("N$Aqv",e)}get N$Aqv(){return this.#J}#et
get N$rPl(){return this.#et}#H=false
get N$Mqv(){return this.#H}#B=[]
get N$frt(){return this.#B}static get className(){return"_z8d"}N$Pqv(t){super.init()
this.#et=t}N$5Ml(){super.N$5Ml()
let e=new s(t.n,"N$W6",t=>{this.N$Hqv(t,this.#Y)})
e.N$6Al.style.zIndex=o
this.N$YMl(e)
this.#v=e
let i=new g(t.n,"N$Bqv",this)
i.style.zIndex=f
i.action=()=>{this.#X&&this.#J?.(this.#tt)}
this.N$GNl(i)
this.#W=new $(t.n,"N$nCl","_e9d")
this.#W.style.zIndex=c
this.#Z=i}N$QMl(t){super.N$QMl(t)
this.N$jqv()
let e=this.#Q
if(!e)return
this.#v.frame=e
this.#W.frame=e
this.#Z.frame=e
this.#U&&(this.#U.frame=e)}N$Fqv(){this.#W?.N$8Ml()
this.#W?.N$4Ml()
let e=new Map
if(this.#H&&this.#_){for(let i of this.#it){let l=i.N$at
if(l%12!=0)continue
let n=this.#j.get(l)
if(!n){n=new $(t.n,"N$nCl","_t9d")
let e=Math.floor(l/12)-1
n.textContent="C"+e}n.style.fontSize=this.#_+"px"
this.#W.N$GNl(n)
let s=i.frame
let r=s.N$t()
r.height=this.#_*2
r.bottom=s.bottom
n.frame=r
e.set(l,n)}this.N$GNl(this.#W)}this.#j=e}N$WIv(){this.#v.N$hOl()
this.#U?.remove()
this.#U=null
i.stop(this.#t)
this.#t=0}N$jqv(){let t=this.#h
if(!t)return
let i=[]
let l=[]
let n=[]
let s=null
for(let e of t.elements){let t=e.type
let r=e.frame
e.options
let $=e.N$at
if(t==1){i.push(e)
s=a.N$r(s,r)
this.#lt=r.N$p()}else if(t==2){l.push(e)
let t=r.N$p()
if(!h.N$e(this.#D,t)){this.#G=new Map
this.#D=t}}n.push($)}this.#_=this.#lt?Math.round(e.interpolate(this.#lt.width,[9,16,13,20,18,70])):0
this.#Q=s
this.#it=i
this.#P=l
this.#B=n
this.N$Fqv()
this.#v.N$hOl()}N$Hqv(l,n){l.N$yAl
let s=this.#et
const a=t=>{let e=t.N$at
let i=n.get(e)??0
this.#tt==e&&this.#X&&i==0&&(i=1)
return i}
l.save()
for(let e of this.#it){let i=a(e)
i==0&&t.$.N$sUv.N$Iqv(l,e.frame,i,s)}for(let n of this.#it){let r=a(n)
let h=n.frame
r!=0&&t.$.N$sUv.N$Iqv(l,h,r,s)
i.scaleFactor
if(n.N$at==60&&this.#H){let t=Math.floor(e.interpolate(h.width,[2,20,5,70]))
let n=Math.round((this.#_*.65-t)/2)
let s=h.N$m(t,t)
s.bottom=h.bottom-n
l.beginPath()
l.N$BAl(s)
l.N$JAl(i.color(0,.5))}}l.restore()
for(let e of this.#P){let i=e.frame
let n=a(e)
let h=this.#G.get(n)
if(!h){h=t.$.N$sUv.N$qqv(i,n,s)
this.#G.set(n,h)}l.N$1Al(h,new r(i.x,i.y))}}N$Rqv(t){if(!this.#lt||!this.#D)return null
let e=this.#lt.width
let i=0
this.#D;(n.N$4t.N$x5||e<40)&&(i=Math.ceil(e/2))
let l=null
l||(l=this.#P.find(e=>{let l=e.frame.inset(-i,0)
return l.N$E(t)}))
l||(l=this.#it.find(e=>e.frame.N$E(t)))
return l??null}N$Uqv(t){let e=this.N$Rqv(t)
if(!e)return
let i=e.N$at
this.#tt=i
this.#X=true
this.#v.N$hOl()}N$lMl(){this.#tt=0
this.#X=false
this.#v.N$hOl()}N$QIv(t){if(this.#h!=t){this.#h=t
this.N$WIv()
this.N$jqv()}}N$zqv(t,e){let i=this.getState(t)
if(i!==e){this.#Y.set(t,e)
this.#v.N$hOl()}}getState(t){return this.#Y.get(t)??0}set N$Wqv(t){e.each(t,t=>{this.N$zqv(t,2)})}get N$Wqv(){let t=[]
for(let[e,i]of this.#Y)i!=2&&i!=4||t.push(e)
return t}N$Xqv(t){return new a}reset(){this.#Y=new Map
this.#v.N$hOl()}N$Vqv(e){this.N$WIv()
let l=new Map(this.#Y)
let n=new s(t.n,"N$W6",t=>{this.N$Hqv(t,l)})
let r=n.N$6Al
this.N$YMl(n)
r.style.zIndex=N
this.#U=n
this.#t=i.animate(e*1e3,t=>{let e=i.lerp(1,0,i.easeOut(t))
i.transform(r,0,0,1,1,e)},()=>{this.N$WIv()})
this.N$ZMl()}get N$Jqv(){return this.#Q?.N$p()??new h}set N$Mqv(t){if(this.#H!=t){this.#H=t
this.N$Fqv()}}}t.$.N$rUv=u
class g extends l{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$uUv",["N$fOl",this.#nt])}#nt
get N$fOl(){return this.#nt}N$Bqv(t){this.#nt=t
super.init()}static get className(){return"_n9d"}N$ijl(t){this.#nt.N$Uqv(t)}N$sjl(){this.#nt.N$lMl()}}t.$.N$oUv=g})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=t.$.N$sFl,l=(t.$.N$GFl,t.$.N$ZFl),n=t.$.N$1Fl,s=(t.$.N$gn,t.$.N$mn),r=t.$.N$vn
const a=[[1184275,2368550,3224119,2368550,3816253,4934994],[1579033,3158066,4276809,3158066,5066321,6579821],[2359296,4718592,6422528,4718592,7602176,9830400],[143874,287492,428550,287492,500231,644106],[4718592,9437184,12845056,9437184,15204352,16711680],[18432,36864,51200,36864,60416,65280],[76,152,220,152,244,255]]
const h=[[10066330,15790320,16053492,14869220],[8553091,13487566,14277081,12632258],[10046797,15825273,16744576,14840178],[2067743,3202608,3402547,48897],[10027008,15794176,16711680,14811136],[39168,61696,65280,58880],[154,242,255,228],[10036775,15809597,16728128,14825785]]
class ${constructor(...e){t.i(this,...e)}static N$Iqv(n,r,a,$){let o=h[a]
if(!o)return
o[0]
let N=o[1]
let c=o[2]
let f=o[3]
let u=12
let g=Math.round(r.width/6)
n.beginPath()
n.N$UAl(r,u,new s(g,g))
if($==0){if(a==0&&!i.N$JNl){N=15856114
c=16777215}n.N$JAl(e.color(o[0],1))
let h=g-1
h<0&&(h=0)
let $=r.inset(1,1)
let f=new l(t.n,"N$8Al",[e.color(N,1),e.color(c,1)])
n.beginPath()
n.N$UAl($,u,new s(h,h))
n.N$QAl(f,$)}else n.N$JAl(e.color(f,1))}static N$Kqv(i,n,r,h){let $=12
let o=a[r]
if(!o)return
let N=o[0]
let c=o[1]
let f=o[2]
let u=o[3]
let g=o[4]
let v=o[5]
function d(n,s,r,a,h){i.beginPath()
i.N$UAl(n,s,r)
let $=new l(t.n,"N$8Al",[e.color(a,1),e.color(h,1)])
i.N$QAl($,n)}let m=Math.round(n.width/8)
let w=Math.round(n.height/8)
let y=n.width/4
let p=new s(y,y)
n.width
let M=y-m
M<0&&(M=0)
d(n,$,p,g,N)
let b=n.inset(m,0)
b.height-=m
p.width-=m
p.height-=m
d(b,$,p,c,c)
let k=b.N$t()
k.y=b.N$s-w
k.height=w
d(k,15,p,f,u)
let I=b.N$t()
I.height=k.y-I.y
let C=I.width/2
let A=new s(C,C)
d(I,$,A,g,v)}static N$qqv(e,i,l){return new n(t.n,"N$nOl",e,0,t=>{this.N$Kqv(t,e.N$n(),i,l)})}static N$Qqv(i,n,s,a,h,$){let o=null
let N=null
if(s==2||s==4){o=e.color(16737894,1)
N=e.color(16711680,1)}else if(s==6){o=e.color(3373055,1)
N=e.color(22015,1)}else if(s==5){o=e.color(57344,1)
N=e.color(40960,1)}else if(s==3){o=e.color(49152,1)
N=e.color(36864,1)}if(!o||!N)return
{i.save()
$&&i.N$0Al("black",new r(0,0),1)
let e=new l(t.n,"N$8Al",[o,N])
i.beginPath()
i.N$BAl(n)
i.N$QAl(e,n)
i.restore()}{let e=n.inset(1,1)
i.beginPath()
i.N$BAl(n)
i.N$BAl(e)
let s=new l(t.n,"N$8Al",[a,h])
i.N$GAl(s,n,"evenodd")}}static N$Gqv(t,i,l){this.N$Qqv(t,i,l,e.color(0,.2),e.color(0,.1),false)}static N$Yqv(t,i,l){this.N$Qqv(t,i,l,e.color(16777215,.35),e.color(16777215,.5),true)}static N$Zqv(t){let i=h[t]
return i?e.color(i[3],1):null}static N$0qv(t){let i=a[t]
return i?e.color(i[4],1):null}}t.$.N$sUv=$})();(function(){"use strict"
const e=t.$.N$dn,i=t.$.N$tFl,l=(t.$.N$est,t.$.N$ist,t.$.N$sUv),n=t.$.N$Bn,s=t.$.N$MFl,r=(t.$.N$GFl,t.$.N$ZFl),a=(t.$.N$1Fl,t.$.N$3Fl),h=t.$.N$gn,$=t.$.N$vn,o=t.$.N$mn,N=t.$.N$cFl
let c=1
let f=2
let u=3
let g=4
let v=5
let d=6
let m=7
let w=8
function y(t,e){let i=t.N$6Al
i&&(i.style.zIndex=""+e)}class p extends N{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$fUv",["N$jDl",this.#t,"N$7qv",this.#st,"N$gqv",this.#P,"N$xqv",this.#G,"N$lRv",this.#rt,"N$tRv",this.#at,"N$70",this.#h,"N$dRv",this.#ht,"N$hRv",this.#$t,"N$T0",this.#$,"N$rRv",this.#ot,"N$aRv",this.#Nt,"N$sRv",this.#ct,"N$9qv",this.#ft,"N$LIv",this.#g,"N$f1",this.#Q,"labels",this.#ut,"N$QFv",this.#v,"N$dIv",this.#p,"N$mIv",this.#M,"N$5qv",this.#gt,"N$4qv",this.#vt,"N$rPl",this.#et,"N$6qv",this.#dt,"N$vqv",this.#it])}#h=null
#Q=null
#gt=0
#it=[]
#P=[]
#dt=[]
#st=[]
#ft=false
#v
#vt=null
#at=[]
#ot=null
#ct=null
#ut=[]
#p=0
#Nt=0
#M=0
#$=-1
#rt=null
#G=new Map
#$t=null
#ht=0
#t=0
#et
get N$rPl(){return this.#et}#g=false
set N$LIv(e){this.#g=e
t.gs("N$LIv",e)}get N$LIv(){return this.#g}static get className(){return"_r9d"}N$Pqv(e){super.init()
let i=new a(t.n,"N$W6",t=>{this.N$mRv(t,false)})
this.#et=e
y(i,u)
this.#v=i
if(e==1){let e=new a(t.n,"N$W6",t=>{this.N$gRv(t,false)})
y(e,c)
this.#vt=e}this.N$WIv()}N$5Ml(){super.N$5Ml()
this.N$YMl(this.#v)
if(this.#vt){this.N$YMl(this.#vt)
this.#$t=new N(t.n,"N$nCl","_i9d")
this.N$GNl(this.#$t)
this.#$t.style.zIndex=""+v}}N$QMl(t){super.N$QMl(t)
this.N$jqv()
let i=this.#Q
if(!i)return
this.#v&&(this.#v.frame=i)
this.#ot&&(this.#ot.frame=i)
function l(t,e){let i=t.N$6Al
let l=i.style
l.webkitFilter="blur("+e+"px)"
l.filter="blur("+e+"px)"}if(this.#et==1&&i){let n=Math.round(e.interpolate(t.width,[2,420,4,768,6,1536]))
let s=i.N$t()
s.height=this.#gt
s.y=i.y-this.#gt
this.#ht=n
if(this.#$t){let t=i.N$t()
t.height=n
t.y=i.y-t.height
this.#$t.frame=t}let r=Math.round(t.width/100)
if(this.#vt){l(this.#vt,r)
this.#vt.frame=s}if(this.#ct){l(this.#ct,r)
this.#ct.frame=s}}}N$WIv(){this.#v.N$hOl()
this.#vt?.N$hOl()
this.#ot?.remove()
this.#ot=null
this.#ct?.remove()
this.#ct=null
for(let t of this.#at)t.remove()
this.#at=[]
i.stop(this.#t)
this.#t=0
this.#Nt=4
this.#$=-1}N$jqv(){let e=this.#h
if(!e)return
let i=e.elements
let l=[]
let r=[]
let a=[]
let $=[]
let c=null
let f=0
let u=false
const g=e=>{let i=new N(t.n,"N$nCl","_s9d")
let l=new s
l.N$tn=e.text
n.N$4t.N$en(l)
let r=i.N$RMl
r.appendChild(l.N$Hkl)
r.style.zIndex=""+w
i.frame=e.frame
this.N$GNl(i)
this.#ut.push(i)}
for(let t of this.#ut)t.N$4Ml()
for(let t of i){let e=t.type
let i=t.frame
let n=t.options
n&1&&(u=true)
if(e==1){l.push(t)
c=h.N$r(c,t.frame)}else if(e==2){r.push(t)
let e=i.N$p()
if(!o.N$e(this.#rt,e)){this.#G=new Map
this.#rt=e}f=i.height}else e==3?a.push(t):e==4?$.push(t):e==5?t.text&&g(t):e==6&&t.text&&g(t)}this.#Q=c
this.#gt=f
this.#ft=u
this.#it=l
this.#P=r
this.#dt=a
this.#st=$
this.N$ZMl()
this.#v.N$hOl()
this.#vt?.N$hOl()}N$yRv(t,e){let i=this.#$
let l=i<0||i==t
if(l)return e?this.#Nt:this.#p
if(t<i)return this.#p
if(i<t)return this.#M
return 0}N$bRv(t,e){return this.N$yRv(t.N$T0,e)}N$wRv(t,e){let i=(t.options&1)>0
if(!i)return 0
return this.N$yRv(t.N$T0,e)}N$mRv(t,e){let i=this.#et
let n=this.#Q
if(!n)return
t.N$LAl(-n.x,-n.y)
const s=t=>(t.options&1)>0
const r=n=>{let s=n.frame
let r=this.N$wRv(n,e)
l.N$Iqv(t,s,r,i)}
for(let t of this.#it)s(t)||r(t)
for(let t of this.#it)s(t)&&r(t)
for(let n of this.#P){let s=n.frame
let r=this.N$wRv(n,e)
let a=this.#G.get(r)
if(!a){a=l.N$qqv(s,r,i)
this.#G.set(r,a)}t.N$1Al(a,new $(s.x,s.y))}for(let i of this.#dt){if(this.#t&&i.N$T0==this.#$)continue
let n=this.N$bRv(i,e)
l.N$Gqv(t,i.frame,n)}for(let i of this.#st){if(this.#t&&i.N$T0==this.#$)continue
let n=this.N$bRv(i,e)
l.N$Yqv(t,i.frame,n)}}N$gRv(e,n){let s=this.#Q
if(!s)return
let a=this.#gt
e.N$LAl(-s.x,0)
let $=new h(0,0,s.width,a)
const o=t=>{let i=t.frame
let s=this.N$wRv(t,n)
i.y=0
i.height=a
let r=t.type==1?l.N$Zqv(s):l.N$0qv(s)
if(r){e.beginPath()
e.N$HAl(i)
e.N$JAl(r)}}
this.#it.forEach(t=>o(t))
this.#P.forEach(t=>o(t))
let N=this.#ht*2
let c=s.N$t()
c.height=N
c.y=a-N
e.beginPath()
e.N$HAl(c)
e.N$JAl(i.color(16711680,1))
let f=new r(t.n,"N$8Al",[i.color(0,1),i.color(2105376,.85)])
e.beginPath()
e.N$HAl($)
e.N$QAl(f,$)}N$XIv(t,e){this.N$VIv(t,e,-1)}N$VIv(e,n,s){this.N$WIv()
function r(e,i){let n=e.frame
let s=n.N$n()
let r=new a(t.n,"N$W6",t=>{t.N$LAl(2,2)
e.type==3?l.N$Gqv(t,s,i):l.N$Yqv(t,s,i)})
r.frame=n.inset(-2,-2)
return r}if(e==1){this.#Nt=5
this.#p=0
this.#M=4}else if(e==3){this.#Nt=6
this.#p=4
this.#M=4}else{if(e!=2)return
this.#Nt=5
this.#p=3
this.#M=3}this.#$=s
let h=null
let $=null
if(this.#ft){if(this.#v){let e=new a(t.n,"N$W6",t=>{this.N$mRv(t,true)})
y(e,g)
h=e.N$6Al
this.#ot=e
this.N$YMl(e)}if(this.#vt){let e=new a(t.n,"N$W6",t=>{this.N$gRv(t,true)})
y(e,f)
$=e.N$6Al
this.#ct=e
this.N$YMl(e)}}let o=this.#dt.concat(this.#st)
let N=[]
for(let i of o){let l=this.#Nt
let n=this.#p
let a=false
if(e==1){n=3
a=true}if(s<0||i.N$T0==s){let e=r(i,l)
let s=r(i,n)
let h=new t.$.N$eUv(t.n,"N$JIv",e,s,null,a)
if(e){y(e,m)
this.#at.push(e)
this.N$YMl(e)}if(s){y(s,d)
this.#at.push(s)
this.N$YMl(s)}N.push(h)}}this.#t=i.animate(n*1e3,t=>{let e=i.lerp(1,0,i.easeOut(t))
i.transform(h,0,0,1,1,e)
i.transform($,0,0,1,1,e)
for(let e of N)e.N$KIv(t)},()=>{this.N$WIv()})
this.N$ZMl()
this.#v.N$hOl()
this.#vt?.N$hOl()}N$QIv(t){if(this.#h!=t){this.N$WIv()
this.#p=4
this.#h=t
this.N$jqv()}}}t.$.N$aUv=p})();(function(){"use strict"
const e=t.$.N$tFl
t.$.N$3Fl
class i{constructor(...e){t.i(this,...e)}[t.g](){t.gi("N$lUv",["N$xRv",this.#mt,"N$kRv",this.#wt,"N$NRv",this.#yt,"N$ERv",this.#pt])}#pt
get N$ERv(){return this.#pt}#mt
get N$xRv(){return this.#mt}#yt
get N$NRv(){return this.#yt}#wt
get N$kRv(){return this.#wt}N$JIv(t,e,i,l){this.#pt=t
this.#mt=e
this.#yt=i
this.#wt=l}N$KIv(t){let i=t*3
let l=t*2
let n=1
let s=1
let r=1
let a=1
if(l>1){a=this.#wt?e.lerp(1.1,.1,e.easeIn(l-1)):e.lerp(1.1,1,e.easeInOut(l-1))
this.#mt&&(s*=e.lerp(1,0,l-1))}else a=e.lerp(1,1.1,e.easeInOut(l))
if(this.#wt&&i>2){let t=this.#wt?e.lerp(1,0,i-2):1
s*=t
r*=t
n*=t}e.transform(this.#pt.N$6Al,0,0,a,a,s)
e.transform(this.#mt.N$6Al,0,0,a,a,r)
this.#yt&&e.transform(this.#yt,0,0,a,a,n)}}t.$.N$eUv=i})();(function(){"use strict"
const e=t.$.N$dn,i=(t.$.N$Bit,t.$.N$vn),l=t.$.N$kFl,n=t.$.N$cFl
class s extends n{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$hUv",["N$PRv",this.#Mt,"parent",this.#bt,"N$SHl",this.#z,"N$BRv",this.#kt,"N$MRv",this.#It,"N$ARv",this.#Ct])}#z
#bt
#Ct=null
#It=null
get N$MRv(){return this.#It}#Mt=null
set N$PRv(e){this.#Mt=e
t.gs("N$PRv",e)}get N$PRv(){return this.#Mt}#kt=false
set N$BRv(e){this.#kt=e
t.gs("N$BRv",e)}get N$BRv(){return this.#kt}static get className(){return"_o9d"}N$FRv(t){super.init()
this.#bt=t}N$0Ml(){let e=super.N$0Ml()
this.#z=new l(t.n,"N$Ckl",e,2,this)
return e}N$IRv(){if(this.#Ct)return this.#Ct
let t=1/0
let i=1/0
let l=-1/0
let n=-1/0
e.each(this.#It,e=>{let s=e.frame
let r=s.y
let a=s.N$s
let h=e.N$k0
if(r<t){t=r
i=h}if(a>l){l=a
n=h}})
let s=[i,t,n,l]
this.#Ct=s
return s}N$qRv(t){let l=t.x-window.pageXOffset
let n=t.y-window.pageYOffset
let s=this.N$Nkl.getBoundingClientRect()
let r=l-s.left
let a=n-s.top
let h=this.frame
e.assert(h)
r+=h.x
a+=h.y
if(this.#kt){let t=1/0
let e=0
this.#Mt?.forEach(i=>{let l=i.frame
let n=l.N$u
let s=l.N$a
let h=Math.hypot(n-r,s-a)
if(h<t){t=h
e=i.N$k0}})
return e}{let t=new i(r,a)
let l=this.#Mt?.find(e=>e.frame.N$E(t))
return l?l.N$k0:e.interpolate(a,this.N$IRv())}}N$Okl(t){let e=this.N$qRv(t.N$cMl)
this.#bt.N$RRv(true,e)
return true}N$Mkl(t){let e=this.N$qRv(t.N$cMl)
this.#bt.N$RRv(t.isActive,e)}set N$MRv(t){if(this.#It!=t){this.#It=t
this.#Ct=null}}}t.$.N$cUv=s})();(function(){"use strict"
const e=t.$.N$tFl,i=t.$.N$OFl,l=t.$.N$cFl
class n extends l{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$dUv",["color",this.#At,"N$NRv",this.#yt,"N$URv",this.#Lt,"text",this.#Rt])}#yt=null
#Rt=null
get text(){return this.#Rt}#Lt=0
get N$URv(){return this.#Lt}#At=null
get color(){return this.#At}N$WRv(){if(this.#yt){this.#yt.style.fontSize=this.#Lt+"px"
this.#yt.style.color=this.#At??"#000"}}set text(t){let l=this.N$Nkl
if(this.#Rt!=t){this.#yt&&l.removeChild(this.#yt)
if(t){let n=i(t)
n.classList.add("_u9d")
n.style.position="absolute"
this.N$Nkl.appendChild(n)
e.transform(n,"-50%","-50%")
l.appendChild(n)
this.#yt=n}else this.#yt=null
this.#Rt=t
this.N$WRv()}}set N$URv(t){if(this.#Lt!=t){this.#Lt=t
this.N$WRv()}}set color(t){if(this.#At!=t){this.#At=t
this.N$WRv()}}}t.$.N$pUv=n})();(function(){"use strict"
const e=t.$.N$dn,i=(t.$.N$Cn,t.$.N$jit),l=t.$.N$gn
const n=.1
const s=.14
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
function w(t,l,s){let r=s/i.N$QZ(t).N$qZ*n
r<1&&(r=1)
return e.scaleRound(r,l)}function y(t){let e=t.split(/(?=[a-z])/i)
let i=0
let l=0
let n=[]
for(let t=0,s=e.length;t<s;t++){let s=e[t]
let r=s.match(/[a-z]/i)
if(!r)return[]
let a=s.match(/[+\-]?\d+(\.\d+(e\d+(\.\d+)?)?)?/gi)
let h=[]
if(a)for(let t=0,e=a.length;t<e;t++)h[t]=parseFloat(a[t])/100
switch(r[0]){case"M":i=h[0]
l=h[1]
n.push(1,i,l)
break
case"m":i+=h[0]
l+=h[1]
n.push(1,i,l)
break
case"L":i=h[0]
l=h[1]
n.push(2,i,l)
break
case"l":i+=h[0]
l+=h[1]
n.push(2,i,l)
break
case"H":i=h[0]
n.push(2,i,l)
break
case"h":i+=h[0]
n.push(2,i,l)
break
case"V":l=h[0]
n.push(2,i,l)
break
case"v":l+=h[0]
n.push(2,i,l)
break
case"C":i=h[4]
l=h[5]
n.push(3,h[0],h[1],h[2],h[3],i,l)
break
case"c":n.push(3,h[0]+i,h[1]+l,h[2]+i,h[3]+l,h[4]+i,h[5]+l)
i+=h[4]
l+=h[5]
break
case"Q":i=h[2]
l=h[3]
n.push(4,h[0],h[1],h[2],h[3])
break
case"q":n.push(4,h[0]+i,h[1]+l,h[2]+i,h[3]+l)
i+=h[2]
l+=h[3]
break
case"Z":case"z":n.push(5)
break}}return n}function p(t,e,i,l){t.save()
t.translate(i.x,i.y)
t.scale(i.width,i.height)
let n
let s
let r
let a
let h
let $
let o
let N=m.get(l)
if(!N){N=y(d(l))
m.set(l,N)}for(let e=0,i=N.length;e<i;){n=N[e++]
if(n==1){s=N[e++]
r=N[e++]
t.moveTo(s,r)}else if(n==2){s=N[e++]
r=N[e++]
t.lineTo(s,r)}else if(n==3){s=N[e++]
r=N[e++]
a=N[e++]
h=N[e++]
$=N[e++]
o=N[e++]
t.bezierCurveTo(s,r,a,h,$,o)}else if(n==4){s=N[e++]
r=N[e++]
a=N[e++]
h=N[e++]
t.quadraticCurveTo(s,r,a,h)}else n==5&&t.closePath()}t.restore()}function M(t,e,i){t.rect(i.x,i.y,i.width,i.height)}function b(t,e,i){let l=(Math.sqrt(2)-1)/3*4
let n=i.width/2
let s=i.height/2
let r=l*n
let a=l*s
let h=i.x+n
let $=i.y+s
t.moveTo(h,$-s)
t.bezierCurveTo(h+r,$-s,h+n,$-a,h+n,$)
t.bezierCurveTo(h+n,$+a,h+r,$+s,h,$+s)
t.bezierCurveTo(h-r,$+s,h-n,$+a,h-n,$)
t.bezierCurveTo(h-n,$-a,h-r,$-s,h,$-s)}function k(t,e,i,l){let n=i.x
let s=i.y
let r=i.width
let a=i.height
t.beginPath()
t.moveTo(n+l,s)
t.lineTo(n+r-l,s)
t.quadraticCurveTo(n+r,s,n+r,s+l)
t.lineTo(n+r,s+a-l)
t.quadraticCurveTo(n+r,s+a,n+r-l,s+a)
t.lineTo(n+l,s+a)
t.quadraticCurveTo(n,s+a,n,s+a-l)
t.lineTo(n,s+l)
t.quadraticCurveTo(n,s,n+l,s)
t.closePath()}function I(t,e,i){let l=i.x
let n=i.y
let s=i.width
let r=i.height-1
let a=n+Math.round(r/4)
let h=n+Math.round(r/2)
let $=n+Math.round(r/(4/3))
let o=n+Math.round(r)
t.rect(l,n,s,1)
t.rect(l,a,s,1)
t.rect(l,h,s,1)
t.rect(l,$,s,1)
t.rect(l,o,s,1)}function C(t,e,n){let s=i.N$QZ(13)
let r=n.height/s.N$qZ
let $=Math.ceil(n.width*a)
let o=Math.floor(r*h)
p(t,e,new l(n.x,n.y,$,n.height),13)
o%2===0&&o--
r=Math.round(r)
n.x+=n.width-o
n.y+=(r-1-o)/2+1
b(t,e,new l(n.x,n.y,o,o))
b(t,e,new l(n.x,n.y+r,o,o))}function A(t,e,i){let l=Math.round(i.width*s)
let n=Math.round(i.width*r)
l<2&&(l=2)
n<l+1&&(n=l+1)
let a=n+n-l
let h=i.N$t()
h.width=l
M(t,e,h)
let $=i.N$t()
$.x+=n
$.width=a-n
M(t,e,$)
a-=1
i.width-=a
i.x+=a
let o=i.N$t()
o.height*=.5
p(t,e,o,14)
let N=i.N$t()
N.y+=N.height
N.height*=-.5
p(t,e,N,14)}function L(t,e,i){let l=w(23,e,i.height)
let n=i.height*(1-$)
let s=i.N$t()
s.y+=n
s.height-=n
p(t,e,s,23)
let r=i.y+i.height
t.moveTo(i.x,i.y)
t.lineTo(i.x,r-n*.05)
t.lineTo(i.x+l,r-n*.1)
t.lineTo(i.x+l,i.y)}function R(t,e,i){let l=Math.floor(i.width*o)
l*2<i.width&&(l+=1)
let n=i.N$t()
n.width=l
L(t,e,n)
let s=i.N$t()
s.x+=i.width-l
s.width=l
L(t,e,s)}function x(t,e,i){let l=i.height
let n=w(24,e,l)
let s=l*.73
let r=l*.665
let a=l*.555
let h=l*.61
let $=function(){t.moveTo(0,0)
t.lineTo(0,s)
t.lineTo(i.width,r)
t.lineTo(i.width,a)
t.lineTo(n,h)
t.lineTo(n,0)}
t.save()
t.translate(i.x,i.y)
$()
t.translate(i.width,i.height)
t.scale(-1,-1)
$()
t.restore()}function q(t,i,l){let n=w(25,i,l.height)
let s=Math.round(l.height*N)
let r=l.height*c
let a=e.scaleRound(l.width*f,i)
let h=(l.height-r*2)/3
let $=a+n
let o=h+s
let u=h-s
let g=function(){t.moveTo(a,s)
t.lineTo(a,l.height)
t.lineTo($,l.height)
t.lineTo($,s)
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
t.restore()}function S(t,e,i){let l=Math.round(i.width*g)
let n=Math.round(i.height*g)
let s=i.width/2
let r=i.height/2
let a=Math.round(i.width*v)
let h=Math.round(i.height*v)
let $=function(){t.moveTo(0,0)
t.lineTo(l,0)
t.quadraticCurveTo(l,n,s,r-h)
t.lineTo(s,r)
t.lineTo(s-a,r)
t.quadraticCurveTo(l,n,0,n)}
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
t.restore()}function E(t,e,l){let n=i.N$QZ(25)
let s=i.N$QZ(26)
let r=i.N$QZ(27)
let a=l.N$t()
let h=l.N$t()
a.width=Math.round(l.width/r.N$IZ*n.N$IZ*.95)-1
a.height=Math.round(l.height/r.N$qZ*n.N$qZ*.9)
a.y=l.y+Math.round((l.height-a.height)/2)
h.width=Math.round(l.width/r.N$IZ)*s.N$IZ
h.height=Math.round(l.height/r.N$qZ)*s.N$qZ
h.x=l.x+l.width-h.width
h.y=l.y+Math.round((l.height-h.height)/2)
S(t,e,h)
q(t,e,a)}function T(t,e,l){let n=i.N$QZ(26)
let s=i.N$QZ(28)
let r=l.N$t()
let a=l.N$t()
let h=Math.round(l.width/s.N$IZ*n.N$IZ*.95)-1
r.width=h
a.width=h
a.x=l.N$i-a.width
S(t,e,r)
S(t,e,a)}function V(t,e,i,l){let n=i.width/l
let s=n*u
n=Math.floor(n-(s-n)/(l-1))
for(let r=0;r<l;r++){let l=i.N$t()
l.x+=r*n
l.width=s
L(t,e,l)}}function F(t,e,i){k(t,e,i,8)
t.fillStyle="rgba(0, 120, 255, 0.15)"
t.fill()
k(t,e,i.inset(.5,.5),8)
t.strokeStyle="rgba(0, 120, 255, 0.33)"
t.lineWidth=1
t.stroke()}function K(t,e,i){I(t,e,i)
t.strokeStyle="rgba(255, 255, 255, 0.01)"
t.stroke()}function z(t,e,i){let l=i.x
let n=i.y
let s=i.width
t.save()
t.moveTo(l,n+.5)
t.lineTo(l+s,n+.5)
t.lineWidth=1
t.strokeStyle="rgb(1, 1, 1)"
t.stroke()
t.fillStyle="rgb(2,2,2)"
t.fillRect(l,n,s,1)
t.restore()
t.beginPath()
t.rect(l,n,s,1)
t.fill()}class O{constructor(...e){t.i(this,...e)}static N$XRv(t,e,i,l){t.save()
t.beginPath()
l=l.N$t()
i==1?M(t,e,l):i==2?b(t,e,l):i==3?I(t,e,l):i==4?M(t,e,l):i==12?p(t,e,l,i):i==13?C(t,e,l):i==14?A(t,e,l):i==20?V(t,e,l,4):i==21?V(t,e,l,3):i==22?R(t,e,l):i==23?L(t,e,l):i==24?x(t,e,l):i==25?q(t,e,l):i==26?S(t,e,l):i==27?E(t,e,l):i==28?T(t,e,l):i==30||i==31||i==32?p(t,e,l,i):i==92&&M(t,e,l)
i==80?F(t,e,l):i==100?K(t,e,l):i==101?z(t,e,l):t.fill()
t.restore()}}t.$.N$vUv=O})();(function(){"use strict"
t.$.N$dn
const e=t.$.N$tFl,i=(t.$.N$Bit,t.$.N$Kit,t.$.N$cUv),l=t.$.N$pUv,n=t.$.N$vUv,s=(t.$.N$GFl,t.$.N$3Fl),r=t.$.N$cFl
t.$.N$gn
class a extends r{constructor(e,i,...l){let n=t.x
e==n||e==t.n?super(n,i,...l):super(n,"",e,i,...l)
t.i(this,e,i,...l)}[t.g](){super[t.g]?.()
t.gi("N$gUv",["N$ZRv",this.#xt,"N$jDl",this.#t,"elements",this.#qt,"N$70",this.#h,"N$VRv",this.#St,"N$GRv",this.#Et,"N$LIv",this.#g,"N$KRv",this.#Tt,"N$XPl",this.#V,"N$5Rv",this.#Vt])}#V
#qt=[]
#St=new Map
#Tt=new Map
#Et=null
#h=null
#t=0
#xt=new Set
#g=false
get N$LIv(){return this.#g}#Vt=null
set N$5Rv(e){this.#Vt=e
t.gs("N$5Rv",e)}get N$5Rv(){return this.#Vt}static get className(){return"_a9d"}N$5Ml(){super.N$5Ml()
let e=new s(t.n,"N$W6",t=>{this.N$OIv(t)})
this.N$YMl(e)
this.#V=e}N$QMl(t){super.N$QMl(t)
this.#V.frame=t
this.N$jqv()}N$OIv(t){let e=this.#St
for(let i of this.#qt){let l=true
this.#xt.has(i)&&(l=false)
if(l){let l=e.get(i.identifier)
l&&this.N$6Rv(i,l,t)}}}N$6Rv(t,i,l){let s=t.N$PZ
let r=t.frame
let a=null
let h=null
let $=8
if(i==1)h=e.color(0,1)
else if(i==2)h=e.color(16711680,1)
else if(i==3)h=e.color(0,.25)
else if(i==5){a=e.color(8388608,1)
h=e.color(16711680,1)
$=2}else if(i==6){a=e.color(65280,.5)
h=e.color(32768,1)}else if(i==7){a=e.color(22015,.66)
h=e.color(16576,1)}else if(i==4){a=e.color(22015,.25)
h=e.color(22015,1)
$=4}l.N$7Al(t=>{if(a){t.shadowColor=a
t.shadowBlur=$}if(h){t.fillStyle=h
n.N$XRv(t,e.scaleFactor,s,r)
s==4&&i!=3&&n.N$XRv(t,e.scaleFactor,101,r)}})}N$3Rv(){}N$jqv(){let e=this.#h
if(!e)return
let l=e.elements??[]
let n=[]
let s=[]
let r=null
for(let t of l){let e=t.N$PZ
e==82?n.push(t):e==81?r=t:e==30&&s.push(t)}this.#qt=l
let a=!!r
if(a&&!this.#Et){this.#Et=new i(t.n,"N$FRv",this)
this.N$GNl(this.#Et)}else if(!a&&this.#Et){this.#Et.N$4Ml()
this.#Et=null}if(a&&this.#Et&&r){let t=this.#Et
t.N$MRv=n
t.N$PRv=s
t.N$BRv=r.N$k0>0
t.frame=r.frame}this.N$7Rv()
this.N$nqv()
this.#V.N$hOl()}N$7Rv(){let t=new Map
for(let e of this.#qt){let i=e.style
let l=1
i==1?l=2:i==3?l=4:i==2&&(l=3)
l&&t.set(e.identifier,l)}this.#St=t}N$nqv(){let t=this.#Tt
let e=new Map
for(let i of this.#qt){let n=i.N$PZ
let s=n==91
if(n!=90&&!s)continue
let r=i.identifier
let a=t.get(r)
if(a)t.delete(r)
else{a=new l
this.N$GNl(a)}a.text=i.text
a.N$URv=i.N$k0
a.color=s?"#0070FF":"#000"
a.frame=i.frame
e.set(r,a)}for(let e of t.values())e.N$4Ml()
this.#Tt=e}N$RRv(t,e){this.#Vt?.(t,e)}N$2Rv(i,l,n){this.#t&&e.stop(this.#t)
this.#t=0
let r=0
i==1?r=5:i==2?r=6:i==3&&(r=7)
let a=[]
let h=[]
let $=[]
let o=this.#St
let N=new Set
for(let t of this.#qt)(t.options&2)>0&&(n<0||t.N$T0==n)&&N.add(t)
for(let e of N){let i=e.frame
let l=e.identifier
let n=o.get(l)
if(!n)continue
let N=i.inset(-8,-8)
let c=new s(t.n,"N$W6",t=>{t.N$LAl(-i.x,-i.y)
this.N$6Rv(e,n,t)})
let f=new s(t.n,"N$W6",t=>{t.N$LAl(-N.x,-N.y)
this.N$6Rv(e,r,t)})
c.frame=i
f.frame=N
this.N$YMl(c)
this.N$YMl(f)
a.push(c,f)
h.push(c.N$6Al)
$.push(f.N$6Al)}this.#t=e.animate(l*1e3,t=>{t=e.easeInOut(t)
let i=1-t
for(let t of h)e.transform(t,0,0,1,1,1)
for(let t of $)e.transform(t,0,0,1,1,i)},()=>{this.#xt.clear()
this.#V.N$hOl()
for(let t of a)t.remove()})
this.#xt=N
this.#V.N$hOl()}N$VIv(t,e,i){this.N$2Rv(t,e,i)}N$XIv(t,e){this.N$2Rv(t,e,-1)}N$QIv(t){if(this.#h!=t){e.stop(this.#t)
this.#t=0
this.#h=t
this.N$jqv()}}set N$LIv(t){if(this.#g!=t){this.#g=t
e.stop(this.#t)
this.#t=0
this.#V.N$hOl()}}get N$9Rv(){return!!this.#Et}}t.$.N$mUv=a})()})()
