
"use strict";
const t = {
  $: {},
  i(obj) { return obj; },
  g: Symbol("g"),
  x: 1,
  n: 2,
  r: null,
};
t.$.N$2t = {
  isFunction: (v) => typeof v === "function",
  log: (...a) => console.log(...a),
};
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

module.exports = { N$3st: t.$.N$3st };
