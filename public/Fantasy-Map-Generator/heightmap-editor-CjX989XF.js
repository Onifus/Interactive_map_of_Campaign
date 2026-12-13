import{i as e,t}from"./rolldown-runtime-COiEfhsA.js";import{b as n,v as r}from"./pack-generator-_h43_zbv.js";import{B as i,O as a,a as o,i as s,o as c,r as l,t as u}from"./node-utils-DZOQ1SIg.js";import{t as d}from"./controllers-giRj72ER.js";import{T as f,g as p,k as m}from"./units-ZBYdi_vD.js";import{d as h,o as g}from"./draw-heightmap-BbVK6Zle.js";import{M as _,Mt as v,t as y}from"./layers-BieeO5oI.js";import{c as b}from"./linear-asdZ4baB.js";import{t as x}from"./dialog-wfmHf93L.js";import{C as S,D as C,n as w,r as T,w as E}from"./index-COZyPlgz.js";import{g as D,m as ee,y as O}from"./color-utils-BSTuseue.js";import{Qt as k,fr as te,lr as A,mr as j,n as ne,ri as re,un as ie}from"./options-model-7_SKwtv2.js";import{t as ae}from"./drag-DBsoJCzI.js";import{C as oe,F as se,L as ce,c as le,f as ue,w as de}from"./app-hGBC1d86.js";import{t as fe}from"./map-restoration-Bm0j564Q.js";import{t as M}from"./heightmap-generator-Brj6C9kr.js";import{n as pe,t as me}from"./brush-circle-jTkHtmou.js";import{t as he}from"./temperature-generator-BY6MPmmm.js";import{i as ge}from"./viewport-CfsP9UXS.js";import{t as _e}from"./services-DkUlPbJf.js";import{n as ve}from"./file-name-B95gRTjS.js";import{t as N}from"./state-B2hBYDzv.js";import{c as ye,s as be}from"./zoom-DssEiR_K.js";import{t as xe}from"./sortable-list-DYJVCg0u.js";import{t as Se}from"./status-line-BXymBlDz.js";import{t as P}from"./toasts-DsaQWZkL.js";import{i as Ce}from"./array-utils-CTckpNfk.js";import{t as we}from"./brush-utils-B5xtY9tr.js";import{l as Te,p as Ee,u as De}from"./common-utils-WLCLjkSy.js";import{n as Oe,r as ke,u as Ae}from"./local-db-TeeI9UQv.js";import{n as je}from"./logger-mqc6L8RD.js";var Me=t(((e,t,n)=>{(function(){function e(e){if(e||={},this.method=e.method||2,this.colors=e.colors||256,this.initColors=e.initColors||4096,this.initDist=e.initDist||.01,this.distIncr=e.distIncr||.005,this.hueGroups=e.hueGroups||10,this.satGroups=e.satGroups||10,this.lumGroups=e.lumGroups||10,this.minHueCols=e.minHueCols||0,this.hueStats=this.minHueCols?new n(this.hueGroups,this.minHueCols):null,this.boxSize=e.boxSize||[64,64],this.boxPxls=e.boxPxls||2,this.palLocked=!1,this.dithKern=e.dithKern||null,this.dithSerp=e.dithSerp||!1,this.dithDelta=e.dithDelta||0,this.histogram={},this.idxrgb=e.palette?e.palette.slice(0):[],this.idxi32=[],this.i32idx={},this.i32rgb={},this.useCache=e.useCache!==!1,this.cacheFreq=e.cacheFreq||10,this.reIndex=e.reIndex||this.idxrgb.length==0,this.colorDist=e.colorDist==`manhattan`?p:d,this.idxrgb.length>0){var t=this;this.idxrgb.forEach(function(e,n){var r=(255<<24|e[2]<<16|e[1]<<8|e[0])>>>0;t.idxi32[n]=r,t.i32idx[r]=n,t.i32rgb[r]=e})}}e.prototype.sample=function(e,t){if(this.palLocked)throw`Cannot sample additional images, palette already assembled.`;var n=S(e,t);switch(this.method){case 1:this.colorStats1D(n.buf32);break;case 2:this.colorStats2D(n.buf32,n.width)}},e.prototype.reduce=function(e,t,n,r){if(this.palLocked||this.buildPal(),n||=this.dithKern,r=r===void 0?this.dithSerp:r,t||=1,n)var i=this.dither(e,n,r);else for(var a=S(e).buf32,o=a.length,i=new Uint32Array(o),s=0;s<o;s++){var c=a[s];i[s]=this.nearestColor(c)}if(t==1)return new Uint8Array(i.buffer);if(t==2){for(var l=[],o=i.length,s=0;s<o;s++){var c=i[s];l[s]=this.i32idx[c]}return l}},e.prototype.dither=function(e,t,n){var r={FloydSteinberg:[[7/16,1,0],[3/16,-1,1],[5/16,0,1],[1/16,1,1]],FalseFloydSteinberg:[[3/8,1,0],[3/8,0,1],[2/8,1,1]],Stucki:[[8/42,1,0],[4/42,2,0],[2/42,-2,1],[4/42,-1,1],[8/42,0,1],[4/42,1,1],[2/42,2,1],[1/42,-2,2],[2/42,-1,2],[4/42,0,2],[2/42,1,2],[1/42,2,2]],Atkinson:[[1/8,1,0],[1/8,2,0],[1/8,-1,1],[1/8,0,1],[1/8,1,1],[1/8,0,2]],Jarvis:[[7/48,1,0],[5/48,2,0],[3/48,-2,1],[5/48,-1,1],[7/48,0,1],[5/48,1,1],[3/48,2,1],[1/48,-2,2],[3/48,-1,2],[5/48,0,2],[3/48,1,2],[1/48,2,2]],Burkes:[[8/32,1,0],[4/32,2,0],[2/32,-2,1],[4/32,-1,1],[8/32,0,1],[4/32,1,1],[2/32,2,1]],Sierra:[[5/32,1,0],[3/32,2,0],[2/32,-2,1],[4/32,-1,1],[5/32,0,1],[4/32,1,1],[2/32,2,1],[2/32,-1,2],[3/32,0,2],[2/32,1,2]],TwoSierra:[[4/16,1,0],[3/16,2,0],[1/16,-2,1],[2/16,-1,1],[3/16,0,1],[2/16,1,1],[1/16,2,1]],SierraLite:[[2/4,1,0],[1/4,-1,1],[1/4,0,1]]};if(!t||!r[t])throw`Unknown dithering kernel: `+t;var i=r[t],a=S(e),o=a.buf32,s=a.width,c=a.height;o.length;for(var l=n?-1:1,u=0;u<c;u++){n&&(l*=-1);for(var d=u*s,f=l==1?0:s-1,p=l==1?s:0;f!==p;f+=l){var m=d+f,h=o[m],g=h&255,_=(h&65280)>>8,v=(h&16711680)>>16,y=this.nearestColor(h),b=y&255,x=(y&65280)>>8,C=(y&16711680)>>16;if(o[m]=255<<24|C<<16|x<<8|b,!(this.dithDelta&&this.colorDist([g,_,v],[b,x,C])<this.dithDelta))for(var w=g-b,T=_-x,E=v-C,D=l==1?0:i.length-1,ee=l==1?i.length:0;D!==ee;D+=l){var O=i[D][1]*l,k=i[D][2],te=k*s;if(O+f>=0&&O+f<s&&k+u>=0&&k+u<c){var A=i[D][0],j=m+(te+O),ne=o[j]&255,re=(o[j]&65280)>>8,ie=(o[j]&16711680)>>16,ae=Math.max(0,Math.min(255,ne+w*A)),oe=Math.max(0,Math.min(255,re+T*A));o[j]=255<<24|Math.max(0,Math.min(255,ie+E*A))<<16|oe<<8|ae}}}}return o},e.prototype.buildPal=function(e){if(!(this.palLocked||this.idxrgb.length>0&&this.idxrgb.length<=this.colors)){var t=this.histogram,n=T(t,!0);if(n.length==0)throw`Nothing has been sampled, palette cannot be built.`;switch(this.method){case 1:for(var r=this.initColors,i=t[n[r-1]],a=n.slice(0,r),o=r,s=n.length;o<s&&t[n[o]]==i;)a.push(n[o++]);this.hueStats&&this.hueStats.inject(a);break;case 2:var a=n}a=a.map(function(e){return+e}),this.reducePal(a),!e&&this.reIndex&&this.sortPal(),this.useCache&&this.cacheHistogram(a),this.palLocked=!0}},e.prototype.palette=function(e,t){return this.buildPal(t),e?this.idxrgb:new Uint8Array(new Uint32Array(this.idxi32).buffer)},e.prototype.prunePal=function(e){for(var t,n=0;n<this.idxrgb.length;n++)e[n]||(t=this.idxi32[n],this.idxrgb[n]=null,this.idxi32[n]=null,delete this.i32idx[t]);if(this.reIndex){for(var r=[],i=[],a={},n=0,o=0;n<this.idxrgb.length;n++)this.idxrgb[n]&&(t=this.idxi32[n],r[o]=this.idxrgb[n],a[t]=o,i[o]=t,o++);this.idxrgb=r,this.idxi32=i,this.i32idx=a}},e.prototype.reducePal=function(e){if(this.idxrgb.length>this.colors){for(var t=e.length,n={},r=0,i,a=!1,o=0;o<t;o++)r==this.colors&&!a&&(this.prunePal(n),a=!0),i=this.nearestIndex(e[o]),r<this.colors&&!n[i]&&(n[i]=!0,r++);a||=(this.prunePal(n),!0)}else{var s=e.map(function(e){return[e&255,(e&65280)>>8,(e&16711680)>>16]}),t=s.length,c=t,l=this.initDist;if(c>this.colors){for(;c>this.colors;){for(var u=[],o=0;o<t;o++){var d=s[o];if(e[o],d)for(var f=o+1;f<t;f++){var p=s[f],m=e[f];if(p){var h=this.colorDist(d,p);h<l&&(u.push([f,p,m,h]),delete s[f],c--)}}}l+=c>this.colors*3?this.initDist:this.distIncr}if(c<this.colors){y.call(u,function(e,t){return t[3]-e[3]});for(var g=0;c<this.colors;)s[u[g][0]]=u[g][1],c++,g++}}for(var t=s.length,o=0;o<t;o++)s[o]&&(this.idxrgb.push(s[o]),this.idxi32.push(e[o]),this.i32idx[e[o]]=this.idxi32.length-1,this.i32rgb[e[o]]=s[o])}},e.prototype.colorStats1D=function(e){for(var t=this.histogram,n,r=e.length,i=0;i<r;i++)n=e[i],(n&4278190080)>>24&&(this.hueStats&&this.hueStats.check(n),n in t?t[n]++:t[n]=1)},e.prototype.colorStats2D=function(e,t){var n=this.boxSize[0],r=this.boxSize[1],i=n*r,a=C(t,e.length/t,n,r),o=this.histogram,s=this;a.forEach(function(n){var r=Math.max(Math.round(n.w*n.h/i)*s.boxPxls,2),a={},c;w(n,t,function(t){c=e[t],(c&4278190080)>>24&&(s.hueStats&&s.hueStats.check(c),c in o?o[c]++:c in a?++a[c]>=r&&(o[c]=a[c]):a[c]=1)})}),this.hueStats&&this.hueStats.inject(o)},e.prototype.sortPal=function(){var e=this;this.idxi32.sort(function(t,n){var r=e.i32idx[t],i=e.i32idx[n],a=e.idxrgb[r],o=e.idxrgb[i],s=m(a[0],a[1],a[2]),c=m(o[0],o[1],o[2]),l=a[0]==a[1]&&a[1]==a[2]?-1:h(s.h,e.hueGroups),u=(o[0]==o[1]&&o[1]==o[2]?-1:h(c.h,e.hueGroups))-l;if(u)return-u;var d=_(+c.l.toFixed(2))-_(+s.l.toFixed(2));if(d)return-d;var f=g(+c.s.toFixed(2))-g(+s.s.toFixed(2));if(f)return-f}),this.idxi32.forEach(function(t,n){e.idxrgb[n]=e.i32rgb[t],e.i32idx[t]=n})},e.prototype.nearestColor=function(e){var t=this.nearestIndex(e);return t===null?0:this.idxi32[t]},e.prototype.nearestIndex=function(e){if(!((e&4278190080)>>24))return null;if(this.useCache&&``+e in this.i32idx)return this.i32idx[e];for(var t=1e3,n,r=[e&255,(e&65280)>>8,(e&16711680)>>16],i=this.idxrgb.length,a=0;a<i;a++)if(this.idxrgb[a]){var o=this.colorDist(r,this.idxrgb[a]);o<t&&(t=o,n=a)}return n},e.prototype.cacheHistogram=function(e){for(var t=0,n=e[t];t<e.length&&this.histogram[n]>=this.cacheFreq;n=e[t++])this.i32idx[n]=this.nearestIndex(n)};function n(e,t){this.numGroups=e,this.minCols=t,this.stats={};for(var n=-1;n<e;n++)this.stats[n]={num:0,cols:[]};this.groupsFull=0}n.prototype.check=function(e){this.groupsFull==this.numGroups+1&&(this.check=function(){});var t=e&255,n=(e&65280)>>8,r=(e&16711680)>>16,i=t==n&&n==r?-1:h(m(t,n,r).h,this.numGroups),a=this.stats[i],o=this.minCols;a.num++,a.num>o||(a.num==o&&this.groupsFull++,a.num<=o&&this.stats[i].cols.push(e))},n.prototype.inject=function(e){for(var t=-1;t<this.numGroups;t++)if(this.stats[t].num<=this.minCols)switch(v(e)){case`Array`:this.stats[t].cols.forEach(function(t){e.indexOf(t)==-1&&e.push(t)});break;case`Object`:this.stats[t].cols.forEach(function(t){e[t]?e[t]++:e[t]=1})}};var r=.2126,i=.7152,a=.0722;function o(e,t,n){return Math.sqrt(r*e*e+i*t*t+a*n*n)}var s=255,c=255,l=255,u=Math.sqrt(r*s*s+i*c*c+a*l*l);function d(e,t){var n=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2];return Math.sqrt(r*n*n+i*o*o+a*s*s)/u}var f=r*s+i*c+a*l;function p(e,t){var n=Math.abs(t[0]-e[0]),o=Math.abs(t[1]-e[1]),s=Math.abs(t[2]-e[2]);return(r*n+i*o+a*s)/f}function m(e,t,n){var r,i,a,s,c,l;if(e/=255,t/=255,n/=255,r=Math.max(e,t,n),i=Math.min(e,t,n),c=(r+i)/2,r==i)a=s=0;else{switch(l=r-i,s=c>.5?l/(2-r-i):l/(r+i),r){case e:a=(t-n)/l+(t<n?6:0);break;case t:a=(n-e)/l+2;break;case n:a=(e-t)/l+4}a/=6}return{h:a,s,l:o(e,t,n)}}function h(e,t){var n=1/t,r=n/2;if(e>=1-r||e<=r)return 0;for(var i=1;i<t;i++){var a=i*n;if(e>=a-r&&e<=a+r)return i}}function g(e){return e}function _(e){return e}function v(e){return Object.prototype.toString.call(e).slice(8,-1)}var y=x()?Array.prototype.sort:b;function b(e){var t=v(this[0]);if(t==`Number`||t==`String`){for(var n={},r=this.length,i,a=0;a<r;a++)i=this[a],n[i]||n[i]===0||(n[i]=a);return this.sort(function(t,r){return e(t,r)||n[t]-n[r]})}var n=this.map(function(e){return e});return this.sort(function(t,r){return e(t,r)||n.indexOf(t)-n.indexOf(r)})}function x(){var e=`abcdefghijklmnopqrstuvwxyz`;return e.split(``).sort(function(t,n){return~~(e.indexOf(n)/2.3)-~~(e.indexOf(t)/2.3)}).join(``)==`xyzvwtursopqmnklhijfgdeabc`}function S(e,t){var n,r,i,a,o,s;switch(v(e)){case`HTMLImageElement`:n=document.createElement(`canvas`),n.width=e.naturalWidth,n.height=e.naturalHeight,r=n.getContext(`2d`),r.drawImage(e,0,0);case`Canvas`:case`HTMLCanvasElement`:n||=e,r||=n.getContext(`2d`);case`CanvasRenderingContext2D`:r||=e,n||=r.canvas,i=r.getImageData(0,0,n.width,n.height);case`ImageData`:i||=e,t=i.width,a=v(i.data)==`CanvasPixelArray`?new Uint8Array(i.data):i.data;case`Array`:case`CanvasPixelArray`:a||=new Uint8Array(e);case`Uint8Array`:case`Uint8ClampedArray`:a||=e,o=new Uint32Array(a.buffer);case`Uint32Array`:o||=e,a||=new Uint8Array(o.buffer),t||=o.length,s=o.length/t}return{can:n,ctx:r,imgd:i,buf8:a,buf32:o,width:t,height:s}}function C(e,t,n,r){~~(e/n);var i=e%n;~~(t/r);for(var a=t%r,o=e-i,s=t-a,c=[],l=0;l<t;l+=r)for(var u=0;u<e;u+=n)c.push({x:u,y:l,w:u==o?i:n,h:l==s?a:r});return c}function w(e,t,n){var r=e,i=r.y*t+r.x,a=(r.y+r.h-1)*t+(r.x+r.w-1),o=0,s=t-r.w+1,c=i;do n.call(this,c),c+=++o%r.w==0?s:1;while(c<=a)}function T(e,t){var n=[];for(var r in e)n.push(r);return y.call(n,function(n,r){return t?e[r]-e[n]:e[n]-e[r]})}this.RgbQuant=e,t!==void 0&&t.exports&&(t.exports=e)}).call(n)})),Ne=e(r()),Pe=e(Me()),Fe=`http://www.w3.org/2000/svg`,F=`cellSelection`,Ie=`
  #cellSelection { pointer-events: none; }
  #cellSelection .ants, #cellSelection .halo { fill: none; stroke-width: 1.5px; vector-effect: non-scaling-stroke; }
  #cellSelection .halo { stroke: #fff; }
  #cellSelection .ants { stroke: #000; stroke-dasharray: 4 4; animation: cell-selection-ants 0.5s linear infinite; }
  #cellSelection .hole { fill: #000; fill-opacity: 0.3; }
  @keyframes cell-selection-ants { to { stroke-dashoffset: -8; } }
`;function Le(){let e=document.getElementById(F);if(e)return e;u(F,Ie);let t=document.createElementNS(Fe,`g`);return t.id=F,y.get(`debug`).find()?.appendChild(t),t}function I(e,t){let n=document.createElementNS(Fe,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}function Re(e){let t=document.createDocumentFragment();return t.append(I(`path`,{class:`halo`,d:e}),I(`path`,{class:`ants`,d:e})),t}function ze(e){let t=new Set(e),{v:n}=grid.cells,{p:r,c:i}=grid.vertices,a=[];for(let o of e){let e=n[o];for(let n=0;n<e.length;n++){let s=e[n],c=e[(n+1)%e.length],l=i[s].find(e=>e!==o&&i[c].includes(e));l!==void 0&&t.has(l)||a.push(`M${r[s]}L${r[c]}`)}}return a.join(``)}function L(e){let t=Le();t&&(t.replaceChildren(),e.length&&t.append(Re(ze(e))))}function Be(e){let t=Le();t&&t.replaceChildren(Re(`M${e.join(`L`)}Z`))}function Ve(e,t,n){let r=Le();if(!r)return;if(r.replaceChildren(),n){let t=I(`g`,{class:`hole`});for(let n of e)t.append(I(`polygon`,{points:String(m.getPolygon(n))}));r.append(t)}let i=I(`g`,{id:`cellSelectionFloat`});for(let n of e)i.append(I(`polygon`,{points:String(m.getPolygon(n)),fill:t(n)}));i.append(Re(ze(e))),r.append(i)}function He(e,t){document.getElementById(`cellSelectionFloat`)?.setAttribute(`transform`,`translate(${e} ${t})`)}function Ue(){document.getElementById(F)?.remove()}var We=4;function Ge(e,t,n,r,{feather:i,copy:a}){let o=Float32Array.from(e);a||Ke(o,e,t,n);let s=new Uint8Array(e.length),c=[],l=new Uint8Array(e.length);for(let t=0;t<n.length;t++){let i=r[t];i<0||(s[i]=1,c.push(i),l[i]=e[n[t]])}let u=qe(s,c,t,i),d=new Uint8Array(e.length);for(let t=0;t<e.length;t++)s[t]?u[t]?d[t]=Math.round(o[t]+(l[t]-o[t])*u[t]/(i+1)):d[t]=l[t]:d[t]=Math.round(o[t]);return d}function Ke(e,t,n,r){let i=new Uint8Array(e.length);for(let e=0;e<r.length;e++)i[r[e]]=1;let a=e=>i[e]===0||i[e]===3,o=[];for(let e=0;e<r.length;e++)n[r[e]].some(a)&&(i[r[e]]=2,o.push(r[e]));let s=[],c=(t,r)=>{let i=0,a=0;for(let o of n[t])r(o)&&(i+=e[o],a++);return a?i/a:e[t]};for(;o.length;){let t=o.map(e=>c(e,a)),r=[];o.forEach((n,r)=>{e[n]=t[r],i[n]=3,s.push(n)});for(let e of o)for(let t of n[e])i[t]===1&&(i[t]=2,r.push(t));o=r}if(s.length<r.length){let n=100;for(let e=0;e<r.length;e++)n=Math.min(n,t[r[e]]);for(let t=0;t<r.length;t++)i[r[t]]===1&&(e[r[t]]=n)}let l=()=>!0;for(let t=0;t<We;t++)for(let t of s)e[t]=c(t,l)}function qe(e,t,n,r){let i=new Uint8Array(e.length);if(!r)return i;let a=t.filter(t=>n[t].some(t=>!e[t]));for(let t=1;t<=r&&a.length;t++){for(let e of a)i[e]=t;let r=[];for(let o of a)for(let a of n[o])e[a]&&!i[a]&&(i[a]=t+1,r.push(a));a=r}for(let e of a)i[e]=0;return i}var Je={rows:0,x:0,y:0},R=null,z=new Set,Ye=null,B=!1,V=!1,H=!1,U=null;function Xe(e){Ze(),Ye=e,H=!1,U=new AbortController;let{signal:t}=U,n=o(`viewbox`);n&&(n.style.cursor=`crosshair`,i(`#viewbox`).call(ae().on(`start`,$e)),n.addEventListener(`mousemove`,Qe,{signal:t}),document.addEventListener(`keydown`,ot,{signal:t,capture:!0}),document.addEventListener(`keyup`,st,{signal:t,capture:!0}))}function Ze(){U?.abort(),U=null,Ye=null,W()}function W(){R=null,z=new Set,B=!1,Ue()}function Qe(e){if(B||!z.size)return;let t=e.currentTarget,[n,r]=c(e,t);t.style.cursor=z.has(m.findCell(n,r))?`move`:`crosshair`}function $e(e){let[t,n]=c(e,this),{shiftKey:r,altKey:i}=e.sourceEvent;B=!0,V=!1,z.has(m.findCell(t,n))?nt(this,e,[t,n],i):et(this,e,[t,n],r)}function et(e,t,n,r){let i=[n],a=(grid.spacing/2)**2,o=([e,t],[n,r])=>[[e,t],[n,t],[n,r],[e,r]];t.on(`drag`,t=>{if(V)return;let s=c(t,e);if(!r)i[1]=s;else{let[e,t]=i[i.length-1];if((s[0]-e)**2+(s[1]-t)**2<a)return;i.push(s)}Be(r?i:o(n,s))}),t.on(`end`,()=>{if(B=!1,V)return;let e=r?i:i.length>1?o(n,i[1]):[],t=e.length>2?tt(e,!r):[];if(!t.length){W();return}let a=grid.cells.h.slice();R={base:a,sources:t,shift:Je,copy:!1,written:a},z=new Set(t),L(t)})}function tt(e,t){let[n,r,i,a]=[1/0,-1/0,1/0,-1/0];for(let[t,o]of e)n=Math.min(n,t),r=Math.max(r,t),i=Math.min(i,o),a=Math.max(a,o);let o=[];return grid.points.forEach((s,c)=>{let[l,u]=s;l<n||l>r||u<i||u>a||(t||A(e,s))&&o.push(c)}),o}function nt(e,t,[r,i],a){if(!R)return;(a||!at(grid.cells.h,R.written))&&rt(a);let o=R,s=o.shift,l=s;Ve([...z],e=>g.getColor(grid.cells.h[e]),!a),t.on(`drag`,t=>{if(V)return;let[a,o]=c(t,e);l=n.snapShift(s.x+a-r,s.y+o-i,grid),He(l.x-s.x,l.y-s.y)}),t.on(`end`,()=>{B=!1,V||R!==o||l.rows===s.rows&&l.x===s.x?L([...z]):it(o,l)})}function rt(e){let t=grid.cells.h.slice();R={base:t,sources:[...z],shift:Je,copy:e,written:t}}function it(e,t){let r=e.sources.map(e=>n.shiftSlot(e,t,grid)),i=o(`heightmapMoveFeather`)?.valueAsNumber??0,a=t.rows===0&&t.x===0?e.base.slice():Ge(e.base,grid.cells.c,e.sources,r,{feather:i,copy:e.copy});e.shift=t,Ye?.(a),e.written=grid.cells.h.slice();let s=r.filter(e=>e>=0);s.length?(z=new Set(s),L(s)):W()}function at(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function ot(e){e.key===`Escape`&&(B||R)&&(B?(V=!0,B=!1,L([...z])):W(),H=!0,e.preventDefault(),e.stopImmediatePropagation())}function st(e){e.key===`Escape`&&H&&(H=!1,e.stopImmediatePropagation())}var ct={start:Xe,stop:Ze,clear:W},G=`imagePlacement`,[lt,ut]=[10,400],dt=320,ft=`
  #${G} > div { width: auto; }
  #${G} canvas { display: block; width: 100%; cursor: grab; touch-action: none; }
  #${G} canvas:active { cursor: grabbing; }
  #${G} .controls { display: flex; align-items: center; gap: .4em; margin-top: .5em; }
  #${G} .controls slider-input { flex: 1; min-width: 0; }
  #${G} .controls input[type=range] { flex: 1; min-width: 0; }
  #${G} .controls input[type=number] { width: 4em; }
`;function pt(e){let{width:t,height:n}=options.map.graph,r={fit:`contain`,zoom:100,x:0,y:0};s(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${G}" class="dialog">
      <style>${ft}</style>
      <canvas data-tip="${T(`Drag to pan, scroll to zoom. Black area becomes ocean`)}"></canvas>
      <div class="controls" data-tip="${T(`Set how the image fits the map`)}">
        <span>${T(`Fit`)}</span>
        <select class="fit">
          <option value="contain">${T(`Whole image`)}</option>
          <option value="cover">${T(`Fill map`)}</option>
          <option value="stretch">${T(`Stretch`)}</option>
        </select>
        <button type="button" class="center" data-tip="${T(`Center the image`)}">${T(`Center`)}</button>
      </div>
      <div class="controls" data-tip="${T(`Scale the image, in percent`)}">
        <span>${T(`Zoom`)}</span>
        <slider-input min="${lt}" max="${ut}" value="100"></slider-input>
      </div>
    </div>`);let i=s(G),a=i.querySelector(`canvas`);a.width=dt,a.height=Math.round(dt*n/t);let o=i.querySelector(`.fit`),c=i.querySelector(`slider-input`),l=()=>{c.value=String(Math.round(r.zoom)),mt(a,e,r)};l();let u=e=>{r.zoom=Math.min(ut,Math.max(lt,e)),l()};return o.addEventListener(`change`,()=>{r.fit=o.value,l()}),i.querySelector(`.center`).addEventListener(`click`,()=>{r.x=r.y=0,l()}),c.addEventListener(`input`,e=>{e.target===c&&c.valueAsNumber&&u(c.valueAsNumber)}),a.addEventListener(`wheel`,e=>{e.preventDefault(),u(r.zoom*1.1**-Math.sign(e.deltaY))}),a.addEventListener(`pointerdown`,e=>{a.setPointerCapture(e.pointerId);let t={x:e.clientX,y:e.clientY},n=e=>{let{width:n,height:i}=a.getBoundingClientRect();r.x+=(e.clientX-t.x)/n,r.y+=(e.clientY-t.y)/i,t={x:e.clientX,y:e.clientY},l()},i=()=>{a.removeEventListener(`pointermove`,n),a.removeEventListener(`pointerup`,i),a.removeEventListener(`pointercancel`,i)};a.addEventListener(`pointermove`,n),a.addEventListener(`pointerup`,i),a.addEventListener(`pointercancel`,i)}),new Promise(i=>{let a=null;x.open(G,{title:T(`Place image`),width:`22em`,modal:!0,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{x.destroy(G),i(a)},buttons:[{label:T(`Apply`),onClick:()=>{a=document.createElement(`canvas`),a.width=t,a.height=n,mt(a,e,r),x.close(G)}},{label:T(`Cancel`),onClick:()=>x.close(G)}]})})}function mt(e,t,{fit:n,zoom:r,x:i,y:a}){let{width:o,height:s}=e,c=(n===`contain`?Math.min:Math.max)(o/t.width,s/t.height),l=(n===`stretch`?o:t.width*c)*(r/100),u=(n===`stretch`?s:t.height*c)*(r/100),d=e.getContext(`2d`);d.fillStyle=`#000`,d.fillRect(0,0,o,s),d.drawImage(t,(o-l)/2+i*o,(s-u)/2+a*s,l,u)}var ht=[{stroke:`#888`,width:.4,opacity:.8},{stroke:`#444`,width:.5,opacity:.8},{stroke:`#3d9df0`,width:.8,opacity:1},{stroke:`#1a6fd6`,width:1,opacity:1},{stroke:`#0a49ad`,width:1.2,opacity:1}],gt=2,_t=14,vt=.5;function yt(e){let{cells:t,points:n,spacing:r}=grid,i=e?m.findDeepDepressionLakes(t,options.generation.lakeElevationLimit):[],a=Uint8Array.from(t.h);for(let e of i)for(let t of e)a[t]=19;let{target:s,flux:c,depth:u,river:d}=Ct({...t,h:a},bt(a)),f=r/_t,p=r*.25,h=C(r*.35,2),g=ht.map(()=>[]),_=[],v=e=>{let t=Math.floor(Math.log2(c[e]/30)/2)+gt;return E(t,0,d[e]?ht.length-1:1)},b=e=>C(Math.min(.5+e/30,1),2);for(let e of t.i){if(u[e]>=vt&&_.push(`<polygon points="${m.getPolygon(e)}" fill-opacity="${b(u[e])}"/>`),s[e]===-1)continue;let[t,r]=n[e],[i,a]=n[s[e]],o=i-t,c=a-r,l=Math.hypot(o,c)||1,d=o/l,f=c/l,[h,y]=[t+d*l*.15,r+f*l*.15],[x,S]=[t+d*l*.7,r+f*l*.7],[w,T]=[x-p*(d*.87-f*.5),S-p*(f*.87+d*.5)],[E,D]=[x-p*(d*.87+f*.5),S-p*(f*.87-d*.5)];g[v(e)].push(`M${C(h,1)},${C(y,1)}L${C(x,1)},${C(S,1)}M${C(w,1)},${C(T,1)}L${C(x,1)},${C(S,1)}L${C(E,1)},${C(D,1)}`)}let x=g.map((e,t)=>{if(!e.length)return``;let{stroke:n,width:r,opacity:i}=ht[t],a=`stroke="${n}" stroke-width="${C(r*f,2)}" opacity="${i}"`;return`<path d="${e.join(``)}" ${a}/>`}),S=i.flat().map(e=>`<polygon points="${m.getPolygon(e)}"/>`),w=()=>{let e=o(`drainage`);if(e)return e;let t=l(`g`,`drainage`,{"pointer-events":`none`});return y.get(`debug`).find()?.append(t),t};w().innerHTML=`
    <pattern id="drainageHatch" width="${h}" height="${h}" patternUnits="userSpaceOnUse">
      <path d="M0,${h}L${h},0" stroke="#333" stroke-width="${C(.5*f,2)}"/>
    </pattern>
    <pattern id="drainageLakeHatch" width="${h}" height="${h}" patternUnits="userSpaceOnUse">
      <path d="M0,0L${h},${h}" stroke="#1a5fc8" stroke-width="${C(.8*f,2)}"/>
    </pattern>
    <g fill="url(#drainageHatch)" stroke="#000" stroke-width="${C(.3*f,2)}">${_.join(``)}</g>
    <g fill="url(#drainageLakeHatch)" stroke="#1a5fc8" stroke-width="${C(.5*f,2)}">${S.join(``)}</g>
    <g fill="none">${x.join(``)}</g>`}var bt=e=>_.compute(e,he.compute(e));function xt(){o(`drainage`)?.remove()}var St=1e-4;function Ct(e,t){let{c:n,b:r,h:i}=e,a=e.i.length,o=new Float64Array(a),s=new Uint8Array(a),c=new ie;for(let e=0;e<a;e++)i[e]>=20&&!r[e]||(o[e]=i[e],s[e]=1,c.push(e,i[e]));for(;c.length;){let e=c.pop();for(let t of n[e])s[t]||(s[t]=1,o[t]=Math.max(i[t],o[e]+St),c.push(t,o[t]))}let l=new Int32Array(a).fill(-1),u=new Float32Array(a),d=new Float32Array(a),f=[];for(let e=0;e<a;e++)if(!(i[e]<20||r[e])){f.push(e),d[e]=o[e]-i[e];for(let t of n[e])o[t]<o[l[e]===-1?e:l[e]]&&(l[e]=t)}let p=(m.getCellsDesired()/1e4)**.25;f.sort((e,t)=>o[t]-o[e]);for(let e of f)u[e]=Math.floor(u[e]+t[e]/p),l[e]!==-1&&(u[l[e]]+=u[e]);let h=new Uint8Array(a);for(let e of f)u[e]<30||l[e]===-1||(i[l[e]]>=20&&(h[e]=1),h[l[e]]=1);return{target:l,flux:u,depth:d,river:h}}var wt=ee(h),K=`heightmapEditor`,Tt=[`renderOcean`,`showDrainage`,`allowErosion`],Et=100,q,J=Object.assign([],{n:0}),Y=null,Dt=null,Ot=null;function kt(e){q=N.get(K,`filters`,()=>({cellType:`all`})),[`all`,`land`,`water`].includes(q.cellType)||(q.cellType=`all`),N.set(K,`filters`,q);let{mode:t,tool:n}=e||{};M.clearData(),Xt(),i(`#viewbox`).selectAll(`#heights`).remove(),i(`#viewbox`).insert(`g`,()=>y.get(`heightmap`).getEl()).attr(`id`,`heights`),t?Lt(t,n):It(n)}Nt();function At(){x.destroy(`templateEditor`);let e=`<div id="templateEditor" class="dialog stable">
      <style>
        #templateEditor > div {
          margin: 1px 0;
        }
        #templateEditor #templateTools {
          display: inline-block;
          margin-bottom: -0.3em;
        }
        #templateEditor #templateTools > button {
          width: 1.8em;
          height: 1.6em;
          margin: 1px;
          padding: 0.1em 0.5em;
          float: left;
          font-size: 1.2em;
          font-family: var(--monospace);
        }
        #templateEditor #templateBody > div {
          border: 1px solid #a3a3a3;
          border-radius: 1px;
          background-image: linear-gradient(to right, #ffffff 0%, #fafafa 51%, #ebebeb 100%);
          margin: 1px 1px;
          padding: 0.1em 0.2em;
          height: 1.2em;
        }
        #templateEditor #templateBody > div:hover {
          border-color: #808080;
          background-image: linear-gradient(to right, #fcfcfc 0%, #ededed 51%, #dedede 100%);
        }
        #templateEditor #templateBody > div > div {
          display: inline-block;
        }
        #templateEditor #templateBody > div > span {
          float: right;
          margin-inline: 1px;
        }
        #templateEditor #templateBody > div > i {
          float: right;
        }
        #templateEditor #templateBody input,
        #templateEditor #templateBody select {
          width: 4.5em;
          height: 1em;
          border: 0;
          background-color: #ffffff95;
          color: #05044d;
          font-style: italic;
          font-family: var(--monospace);
        }
        #templateEditor #templateBody select {
          width: 8em;
          height: 1.4em;
          cursor: pointer;
          font-size: 0.9em;
        }
        #templateEditor #templateBody .icon-resize-vertical {
          cursor: row-resize;
          font-size: 0.9em;
          color: #555555;
          margin: 1px 1px;
          touch-action: none; /* a drag, not a scroll */
        }
        #templateEditor #templateBody .icon-check-empty,
        #templateEditor #templateBody .icon-check {
          width: 1.1em;
          cursor: pointer;
          color: #575957;
          font-size: 0.9em;
        }
      </style>
      <div id="templateTop">
        <i>${T(`Select template`)}: </i>
        <select id="templateSelect" style="width: 16em" data-prev="templateCustom" data-tip="${T(`Select base template`)}">
          <option value="custom" selected>${T(`Custom`)}</option>
          <option value="volcano">${T(`Volcano`)}</option>
          <option value="highIsland">${T(`High Island`)}</option>
          <option value="lowIsland">${T(`Low Island`)}</option>
          <option value="continents">${T(`Continents`)}</option>
          <option value="archipelago">${T(`Archipelago`)}</option>
          <option value="atoll">${T(`Atoll`)}</option>
          <option value="mediterranean">${T(`Mediterranean`)}</option>
          <option value="peninsula">${T(`Peninsula`)}</option>
          <option value="pangea">${T(`Pangea`)}</option>
          <option value="isthmus">${T(`Isthmus`)}</option>
          <option value="shattered">${T(`Shattered`)}</option>
          <option value="taklamakan">${T(`Taklamakan`)}</option>
          <option value="oldWorld">${T(`Old World`)}</option>
          <option value="fractious">${T(`Fractious`)}</option>
        </select>
      </div>
      <div id="templateTools">
        <button data-type="Hill" data-tip="${T(`Hill: small blob`)}">H</button>
        <button data-type="Pit" data-tip="${T(`Pit: round depression`)}">P</button>
        <button data-type="Range" data-tip="${T(`Range: elongated elevation`)}">R</button>
        <button data-type="Trough" data-tip="${T(`Trough: elongated depression`)}">T</button>
        <button data-type="Strait" data-tip="${T(`Strait: centered vertical or horizontal depression`)}">S</button>
        <button data-type="Mask" data-tip="${T(`Mask: lower cells near edges or in map center`)}">M</button>
        <button data-type="Invert" data-tip="${T(`Invert heightmap along the axes`)}">I</button>
        <button data-type="Add" data-tip="${T(`Add or subtract value from all heights in range`)}">+</button>
        <button data-type="Multiply" data-tip="${T(`Multiply all heights in range by factor`)}">*</button>
        <button
          data-type="Smooth"
          data-tip="${T(`Smooth the map replacing cell heights by an average values of its neighbors`)}"
        >
          ~
        </button>
      </div>
      <div id="templateBody" data-changed="0" class="table" style="padding: 2px 0">
        <div data-type="Hill">
          <div class="icon-check" data-tip="${T(`Click to skip the step`)}"></div>
          <div style="width: 4em">${T(`Hill`)}</div>
          <i class="icon-trash-empty pointer" data-tip="${T(`Remove`)}"></i>
          <i class="icon-resize-vertical" data-tip="${T(`Drag to reorder`)}"></i>
          <span
            >y:<input class="templateY" data-tip="${T(`Y axis position in percentage (minY-maxY or Y)`)}" value="47-53"
          /></span>
          <span
            >x:<input class="templateX" data-tip="${T(`X axis position in percentage (minX-maxX or X)`)}" value="65-75"
          /></span>
          <span
            >h:<input
              class="templateHeight"
              data-tip="${T(`Blob maximum height, use hyphen to get a random number in range`)}"
              value="90-100"
          /></span>
          <span
            >n:<input
              class="templateCount"
              data-tip="${T(`Blobs to add, use hyphen to get a random number in range`)}"
              value="1"
          /></span>
        </div>
      </div>
      <div id="templateBottom">
        <button id="templateRun" data-tip="${T(`Execute the template`)}" class="icon-play-circled2"></button>
        <button id="templateUndo" data-tip="${T(`Undo the latest action`)}" class="icon-ccw" disabled></button>
        <button id="templateRedo" data-tip="${T(`Redo the action`)}" class="icon-cw" disabled></button>
        <button id="templateSave" data-tip="${T(`Download the template as a text file`)}" class="icon-download"></button>
        <button id="templateLoad" data-tip="${T(`Open previously downloaded template`)}" class="icon-upload"></button>
        <button
          id="templateCA"
          data-tip="${T(`Find or share custom template on Cartography Assets portal`)}"
          class="icon-drafting-compass"
        ></button>
        <button
          id="templateTutorial"
          data-tip="${T(`Open Template Editor Tutorial`)}"
          class="icon-info"
        ></button>
        <label
          data-tip="${T(`Enter seed for template to generate the same heightmap each time`)}"
        >
          ${T(`Seed`)}: <input id="templateSeed" value="" type="number" min="1" max="999999999" step="1" style="width: 8em" />
        </label>
      </div>
    </div>`;s(`dialogs`).insertAdjacentHTML(`beforeend`,e);let t=s(`templateBody`);xe(t,{items:`div`,handle:`.icon-resize-vertical`}),t.addEventListener(`click`,e=>{let n=e.target;n.classList.contains(`icon-check`)?(n.classList.remove(`icon-check`),n.classList.add(`icon-check-empty`),n.parentElement.style.opacity=`0.5`,t.dataset.changed=`1`):n.classList.contains(`icon-check-empty`)?(n.classList.add(`icon-check`),n.classList.remove(`icon-check-empty`),n.parentElement.style.opacity=`1`):n.classList.contains(`icon-trash-empty`)&&n.parentElement.remove()}),s(`templateEditor`).addEventListener(`keypress`,e=>{e.key===`Enter`&&(e.preventDefault(),Tn())}),s(`templateTools`).addEventListener(`click`,vn),s(`templateSelect`).addEventListener(`change`,Cn),s(`templateRun`).addEventListener(`click`,Tn),s(`templateCA`).addEventListener(`click`,()=>De(`https://cartographyassets.com/asset-category/specific-assets/azgaars-generator/templates`)),s(`templateTutorial`).addEventListener(`click`,()=>Ee(`Heightmap-template-editor`)),s(`templateUndo`).addEventListener(`click`,()=>$(J.n-1)),s(`templateRedo`).addEventListener(`click`,()=>$(J.n+1)),s(`templateSave`).addEventListener(`click`,En),s(`templateLoad`).addEventListener(`click`,Dn)}function jt(){x.destroy(`imageConverter`);let e=`<div id="imageConverter" class="dialog stable">
      <style>
        #heights .selectedCell {
          stroke-width: 1;
          stroke: #da3126;
        }
        #imageConverter .color-div {
          width: 3em;
          height: 1.5em;
          border: 1px #999 solid;
          cursor: pointer;
        }
        #imageConverter .color-div:hover {
          border-color: red;
        }
        #imageConverter #colorsSelect div {
          height: 1.7em;
          display: inline-block;
          cursor: pointer;
        }
        #imageConverter .hoveredColor {
          box-shadow: 0 0 1px 1px #717171;
        }
        #imageConverter .selectedColor {
          outline: 2px solid #f87b66;
        }
        #imageConverter .colorsContainer {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.2em 0.3em;
        }
      </style>
      <div id="convertImageButtons">
        <button id="convertImageLoad" data-tip="${T(`Load image to convert`)}" class="icon-upload"></button>
        <button
          id="convertAutoLum"
          data-tip="${T(`Auto-assign colors based on liminosity (good for monochrome images)`)}"
          class="icon-adjust"
        ></button>
        <button
          id="convertAutoHue"
          data-tip="${T(`Auto-assign colors based on hue (good for colored images)`)}"
          class="icon-paint-roller"
        ></button>
        <button
          id="convertAutoFMG"
          data-tip="${T(`Auto-assign colors using generator scheme (for exported colored heightmaps)`)}"
          class="icon-layer-group"
        ></button>
        <button id="convertColorsButton" data-tip="${T(`Set maximum number of colors`)}" class="icon-signal"></button>
        <input id="convertColors" value="100" style="display: none" />
        <button
          id="convertCancel"
          data-tip="${T(`Cancel the conversion. Previous heightmap will be restored`)}"
          class="icon-cancel"
        ></button>
      </div>
      <div data-tip="${T(`Set opacity of the loaded image`)}" style="padding-top: 0.4em">
        <i>${T(`Overlay opacity`)}:</i><br />
        <input id="convertOverlay" type="range" min="0" max="1" step=".01" value="0" style="width: 12.6em" />
        <input id="convertOverlayNumber" type="number" min="0" max="1" step=".01" value="0" style="width: 4.2em" />
      </div>
      <div data-tip="${T(`Select a color to assign a height value`)}" id="colorsSelect" style="display: none">
        <i>${T(`Set height`)}: </i>
        <span id="colorsSelectValue"></span>
        <span>(<span id="colorsSelectFriendly">0</span>)</span><br />
        <div id="imageConverterPalette"></div>
      </div>
      <div data-tip="${T(`Select a color to re-assign the height value`)}" id="colorsAssigned" style="display: none">
        <i>${T(`Assigned colors`)} (<span id="colorsAssignedNumber"></span>):</i>
        <div id="colorsAssignedContainer" class="colorsContainer"></div>
      </div>
      <div data-tip="${T(`Select a color to assign a height value`)}" id="colorsUnassigned" style="display: none">
        <i>${T(`Unassigned colors`)} (<span id="colorsUnassignedNumber"></span>):</i>
        <div id="colorsUnassignedContainer" class="colorsContainer"></div>
      </div>
      <button
        id="convertComplete"
        data-tip="${w(T(`Complete the conversion`),T(`All unassigned colors will be considered as ocean`))}"
        style="margin: 0.4em 0"
        class="glow"
      >
        ${T(`Complete the conversion`)}
      </button>
    </div>`;s(`dialogs`).insertAdjacentHTML(`beforeend`,e),i(`#imageConverterPalette`).selectAll(`div`).data(O(101)).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>wt(1-(e<20?e-5:e)/100)).style(`width`,e=>e<40||e>68?`.2em`:`.1em`).on(`touchmove mousemove`,Mn).on(`click`,Ln),s(`convertImageLoad`).addEventListener(`click`,kn),s(`convertAutoLum`).addEventListener(`click`,()=>Rn(`lum`)),s(`convertAutoHue`).addEventListener(`click`,()=>Rn(`hue`)),s(`convertAutoFMG`).addEventListener(`click`,()=>Rn(`scheme`)),s(`convertColorsButton`).addEventListener(`click`,zn),s(`convertComplete`).addEventListener(`click`,Vn),s(`convertCancel`).addEventListener(`click`,Hn),s(`convertOverlay`).addEventListener(`input`,function(){Bn(+this.value)}),s(`convertOverlayNumber`).addEventListener(`input`,function(){Bn(+this.value)})}var Mt=[];function Nt(){s(`paintBrushes`).addEventListener(`click`,Zt),s(`applyTemplate`).addEventListener(`click`,gn),s(`convertImage`).addEventListener(`click`,An),s(`heightmapPreview`).addEventListener(`click`,Gn),s(`heightmap3DView`).addEventListener(`click`,le),s(`finalizeHeightmap`).addEventListener(`click`,Bt);for(let e of Tt)s(e).addEventListener(`change`,function(){ne.set(t=>t.app.heightmapEditor[e]=this.checked),e===`renderOcean`&&Z(),e!==`renderOcean`&&Pt()})}function Pt(){options.app.heightmapEditor.showDrainage?Ft():xt()}function Ft(){if(options.app.mode!==`heightmap`||!options.app.heightmapEditor.showDrainage)return;let e=s(`heightmapEditMode`).innerHTML;yt(e!==`keep`&&options.app.heightmapEditor.allowErosion)}function It(e){x.message({title:T(`Edit Heightmap`),message:`${T(`Heightmap is a core element on which all other data (rivers, burgs, states etc) is based. So the best edit approach is to erase the secondary data and let the system automatically regenerate it on edit completion.`)}
    <p>${T(`Erase mode also allows you Convert an Image into a heightmap or use Template Editor.`)}</p>
    <p>${T(`You can keep the data, but you won't be able to change the coastline.`)}</p>
    <p>${T(`Try risk mode to change the coastline and keep the data. The data will be restored as much as possible, but it can cause unpredictable errors.`)}</p>
    <p>${T(`Please {{- save}} before editing the heightmap!`,{save:`<span id="modeDialogSave" style="cursor: pointer; text-decoration: underline">${T(`save the map`)}</span>`})}</p>
    <p style="margin-bottom: 0">${T(`Check out {{- wiki}} for guidance.`,{wiki:Te(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Heightmap-customization`,T(`wiki`))})}</p>`,width:`28em`,buttons:[{label:T(`Erase`),onClick:()=>Lt(`erase`,e)},{label:T(`Keep`),onClick:()=>Lt(`keep`,e)},{label:T(`Risk`),onClick:()=>Lt(`risk`,e)},{label:T(`Cancel`)}]}),s(`modeDialogSave`).addEventListener(`click`,()=>_e.Save.toMachine())}function Lt(e,t){Mt=y.state.active,y.set([]),options.app.mode=`heightmap`,x.closeAll(),Wt(),s(`options`).querySelectorAll(`.tabcontent`).forEach(e=>{e.style.display=`none`}),s(`options`).querySelector(`.tab > .active`).classList.remove(`active`),s(`heightmapMenu`).style.display=`block`,s(`toolsTab`).classList.add(`active`),s(`heightmapEditMode`).innerHTML=e;for(let e of Tt)s(e).checked=options.app.heightmapEditor[e];if(e===`erase`)se(),q.cellType=`all`;else if(e===`keep`)y.get(`landmass`).getEl().replaceChildren(),q.cellType=`land`;else if(e===`risk`){Dt=grid.cells.h.slice(),i(`#deftemp`).selectAll(`#land, #water`).selectAll(`path`).remove(),i(`#deftemp`).select(`#featurePaths`).selectAll(`path`).remove();for(let[e,t,n]of[[`coastline`,`use`],[`lakes`,`path`],[`ocean`,`path`,`oceanLayers`]])for(let r of Array.from(y.get(e).find(document,n)?.querySelectorAll(t)??[]))r.remove();q.cellType=`all`}let n=o(`cellTypeFilter`);n&&(n.value=q.cellType),N.set(K,`filters`,q),s(`applyTemplate`).style.display=e===`erase`?`inline-block`:`none`,s(`convertImage`).style.display=e===`erase`?`inline-block`:`none`,s(`allowErosionBox`).style.display=e===`keep`?`none`:`inline-block`;let r=s(`heightmapFinalize`);if(sessionStorage.getItem(`noExitButtonAnimation`))r.style.display=`block`;else{sessionStorage.setItem(`noExitButtonAnimation`,`true`),r.style.opacity=`0`;let e=12*s(`uiSize`).value*11;r.style.right=`${(ge.width-e)/2}px`,r.style.bottom=`${ge.height/2}px`,r.style.transform=`scale(2)`,r.style.display=`block`,i(`#heightmapFinalize`).transition().duration(1e3).style(`opacity`,1).transition().duration(2e3).ease(v).style(`right`,`10px`).style(`bottom`,`10px`).style(`transform`,`scale(1)`)}let a=s(`layersPreset`);a.value=`heightmap`,a.disabled=!0,Z(),Ft(),i(`#viewbox`).on(`touchmove mousemove`,Rt),i(`#map`).on(`dblclick.zoom`,null),t===`templateEditor`?gn():t===`imageConverter`?An():Zt()}function Rt(e){let[t,n]=c(e,this),r=m.findCell(t,n);s(`heightmapInfoX`).innerHTML=String(C(t)),s(`heightmapInfoY`).innerHTML=String(C(n)),s(`heightmapInfoCell`).innerHTML=String(r),s(`heightmapInfoHeight`).innerHTML=`${grid.cells.h[r]} (${zt(grid.cells.h[r])})`;let a=o(`brushesButtons`)?.querySelector(`button.pressed`);a&&(a.id===`brushLine`?i(y.get(`debug`).find()).select(`line`).attr(`x2`,t).attr(`y2`,n):a.id===`brushFill`||a.id===`brushMove`?pe():me(t,n,s(`heightmapBrushRadius`).valueAsNumber))}function zt(e){return`${C(f(e)*p())} ${options.map.units.height.unit}`}async function Bt(){if(i(`#viewbox`).select(`#heights`).selectAll(`*`).size()<200){P(T(`Insufficient land area. There should be at least 200 land cells!`),`error`);return}J=Object.assign([],{n:0}),Jt(!0,!0),M.clearData(),options.app.mode=null,s(`heightmapMenu`).style.display=`none`,s(`options`).querySelector(`.tab > button.active`).id===`toolsTab`&&(s(`toolsContent`).style.display=`block`),s(`layersPreset`).disabled=!1,s(`heightmapFinalize`).style.display=`none`,x.closeAll(),ue(),Se.unpin(`heightmap`),ye(),o(`preview`)?.remove(),o(`canvas3d`)&&d.View3d.enterStandard();let e=s(`heightmapEditMode`).innerHTML,t=!1;try{e===`erase`?(await Vt(),t=!0):e===`keep`?Ht():e===`risk`&&Ut()}catch(t){je.error(t);let n=T(`Failed to apply the edited heightmap: {{error}}`,{error:t.message});P(e===`risk`?w(n,T(`The map is unchanged`)):n,`error`)}Dt=null,i(`#viewbox`).selectAll(`#heights`).remove(),xt(),y.draw(`ocean`,`landmass`,`lakes`,`coastline`),y.set(Mt),t&&de()}async function Vt(){pack.cultures=[],pack.burgs=[],pack.states=[],pack.provinces=[],pack.religions=[],pack.relief=[],pack.zones=[];let e=options.app.heightmapEditor.allowErosion;await ce.run({erosion:e})}function Ht(){for(let e of pack.cells.i)pack.cells.h[e]=grid.cells.h[pack.cells.g[e]]}function Ut(){let e=grid.cells.h;grid.cells.h=Dt,fe.applyHeights(e,{erosion:options.app.heightmapEditor.allowErosion}),oe(),i(y.get(`ice`).find()).selectAll(`*`).remove()}function Wt(e){let t=T(`Heightmap edit mode is active. Click on “Exit Customization” to finalize the heightmap`),n=e===void 0?[]:[T(`Cells changed: {{cells}}`,{cells:e})];Se.pin(`heightmap`,w(t,...n))}function X(){let e=Ce(J),t=grid.cells.h.reduce((t,n,r)=>n===e[r]?t:t+1,0);if(Wt(t),!t)return;let n=o(`cellTypeFilter`)?.value??q.cellType;if(n===`land`)for(let t of grid.cells.i)(e[t]<20||grid.cells.h[t]<20)&&(grid.cells.h[t]=e[t]);if(n===`water`)for(let t of grid.cells.i)(e[t]>=20||grid.cells.h[t]>=20)&&(grid.cells.h[t]=e[t]);Z(),Q()}var Gt=e=>g.getColor(e);function Z(){let e=Array.from(grid.cells.i),t=options.app.heightmapEditor.renderOcean?e:e.filter(e=>grid.cells.h[e]>=20);i(`#viewbox`).select(`#heights`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(m.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>Gt(grid.cells.h[e]))}function Kt(e){let t=options.app.heightmapEditor.renderOcean;e.forEach(e=>{let n=i(`#viewbox`).select(`#heights`).select(`#cell${e}`);!t&&grid.cells.h[e]<20?n.remove():(n.size()||(n=i(`#viewbox`).select(`#heights`).append(`polygon`).attr(`points`,String(m.getPolygon(e))).attr(`id`,`cell${e}`)),n.attr(`fill`,Gt(grid.cells.h[e])))})}function qt(){let e=grid.cells.h.reduce((e,t)=>t>=20?e+1:e,0);s(`landmassCounter`).textContent=`${e} (${C(e/grid.cells.i.length*100)}%)`,s(`landmassAverage`).textContent=String(C(te(grid.cells.h)??0))}function Jt(e,t){let n=(n,r)=>{let i=o(n);i&&(i.disabled=e);let a=o(r);a&&(a.disabled=t)};n(`undo`,`redo`),n(`templateUndo`,`templateRedo`)}function Q(e){let t=J.n;if(J=Object.assign(J.slice(0,t),{n:t+1}),J[t]=grid.cells.h.slice(),J.length>Et){let e=J.length-Et;J.splice(0,e),J.n-=e}Jt(J.n<=1,!0),e||(qt(),Yt())}function Yt(){o(`preview`)&&Kn(),o(`canvas3d`)&&d.View3d.redraw(),Ft()}function $(e){J.n=e,Jt(J.n<=1,J.n>=J.length),J[J.n-1]!==void 0&&(grid.cells.h=J[J.n-1].slice(),ct.clear(),Z(),qt(),Yt())}function Xt(){J=Object.assign([],{n:0}),Jt(!0,!0),Q()}function Zt(){o(`brushesPanel`)||(Qt(),x.open(`brushesPanel`,{title:T(`Paint Brushes`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:$t}))}function Qt(){x.destroy(`brushesPanel`);let e=`<button id="brushMove" data-tip="${T(`Move: select an area, then drag it to a new place. Shift + drag selects with a lasso, Alt + drag moves a copy`)}">
        <svg viewBox="0 0 100 100" height="1em" width="1.6em">
          <path d="M8 8 h54 v54 h-54z" fill="none" stroke="#000" stroke-width="6" stroke-dasharray="12 8" />
          <path d="M40 40 L92 92 M92 92 h-24 M92 92 v-24" fill="none" stroke="#000" stroke-width="7" />
        </svg>
      </button>`,t=`<div id="brushesPanel" class="dialog stable">
    <style>
      #brushesPanel > div {
        margin: 2px 0;
      }
      /* the line tool's line and end point on the map */
      line#brushCircle {
        stroke: #373737;
        stroke-width: 1.5px;
        stroke-dasharray: 7;
        stroke-linecap: butt;
        fill: none;
      }
      .lineCircle {
        r: calc(6 * var(--px));
        stroke-width: calc(2 * var(--px));
      }
      #brushesPanel #brushesButtons > button {
        padding: 0.3em;
      }
      #brushesPanel #brushesButtons svg {
        pointer-events: none;
      }
      #brushesPanel #rescaleLower,
      #brushesPanel #rescaleHigher,
      #brushesPanel #rescaleModifier {
        width: 3.7em;
      }
    </style>
    <div id="brushesButtons" style="display: inline-block">
      <button id="brushRaise" data-tip="${T(`Raise brush: increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,39 h60 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushElevate" data-tip="${T(`Elevate brush: drag to gradually increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 q30,-35 60,0 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLower" data-tip="${T(`Lower brush: drag to decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,78 h60" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDepress" data-tip="${T(`Depress brush: drag to gradually decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,63 q30,35 60,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushAlign" data-tip="${T(`Align brush: drag to set height of cells in radius to height of the cell at mousepoint`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 h56 m0,20 h-56" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushSmooth" data-tip="${T(`Smooth brush: drag to level height of cells in radius to height of adjacent cells`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,60 q15,-15 30,0 q15,15 35,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDisrupt" data-tip="${T(`Disrupt brush: drag to randomize height of cells in radius based on Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,63 l15,-13 15,20 15,-20 15,19 15,-14" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushFill" data-tip="${T(`Fill: click enclosed water or same-height land area to create a cone blob`)}">
        <svg viewBox="20 10 60 60" height="1em" width="1.6em">
          <path d="M30,70 h40 M30,70 q0,-20 20,-20 q20,0 20,20" fill="none" stroke="#000" stroke-width="5" />
          <path d="M50,20 v25 M50,20 l-10,8 M50,20 l10,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLine" data-tip="${T(`Line: select two points to change heights along the line`)}">
        <svg viewBox="0 -5 100 100" height="1em" width="1.6em">
          <path d="M0 90 L100 10" fill="none" stroke="#000" stroke-width="7"></path>
        </svg>
      </button>
      ${e}
    </div>
    <div id="brushesSliders" style="display: none">
      <div data-tip="${w(T(`Change brush size`),T(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapBrushRadius" data-brush-size min="1" max="100" value="25">
          <div style="width: 3.5em">${T(`Radius`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${T(`Change brush power`)}">
        <slider-input id="heightmapBrushPower" data-brush-size min="1" max="10" value="5">
          <div style="width: 3.5em">${T(`Power`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="lineSlider" style="display: none">
      <div data-tip="${w(T(`Change tool power`),T(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapLinePower" data-brush-size min="-100" max="100" value="30">
          <div style="width: 5.5em">${T(`Power`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${T(`Change line randomness. Zero makes the line as straight as possible`)}">
        <slider-input id="heightmapLineRandomness" min="0" max="100" value="30">
          <div style="width: 5.5em">${T(`Randomness`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="moveSlider" style="display: none">
      <div data-tip="${T(`Rings of cells along the moved area's edge that blend into the ground under them. Zero pastes a hard edge`)}">
        <slider-input id="heightmapMoveFeather" min="0" max="5" value="1">
          <div style="width: 3.5em">${T(`Feather`)}:</div>
        </slider-input>
      </div>
    </div>
    <div data-tip="${T(`Restrict brush to specific cell types`)}" style="margin-bottom: 0.6em">
      <label for="cellTypeFilter"><i>${T(`Cells to change`)}:</i></label>
      <select id="cellTypeFilter">
        <option value="all" ${q.cellType===`all`?`selected`:``}>${T(`all cells`)}</option>
        <option value="land" ${q.cellType===`land`?`selected`:``}>${T(`only land cells`)}</option>
        <option value="water" ${q.cellType===`water`?`selected`:``}>${T(`only water cells`)}</option>
      </select>
    </div>
    <div id="modifyButtons">
      <button id="undo" data-tip="${T(`Undo the latest action (Ctrl + Z)`)}" class="icon-ccw" disabled></button>
      <button id="redo" data-tip="${T(`Redo the action (Ctrl + Y)`)}" class="icon-cw" disabled></button>
      <button id="rescaleShow" data-tip="${T(`Show`)}" class="icon-exchange"></button>
      <button id="rescaleCondShow" data-tip="${T(`Rescaler: change height if condition is fulfilled`)}" class="icon-if"></button>
      <button id="smoothHeights" data-tip="${T(`Smooth all heights a bit`)}" class="icon-smooth"></button>
      <button id="disruptHeights" data-tip="${T(`Disrupt (randomize) heights a bit`)}" class="icon-disrupt"></button>
      <button id="brushClear" data-tip="${T(`Set height for all cells to 0 (erase the map)`)}" class="icon-eraser"></button>
    </div>
    <div id="rescaleSection" style="display: none">
      <button id="rescaleHide" data-tip="${T(`Hide`)}" class="icon-exchange"></button>
      <input id="rescaler" data-tip="${T(`Change height for all cells`)}" type="range" min="-10" max="10" step="1" value="0" />
    </div>
    <div
      id="rescaleCondSection"
      data-tip="${T(`If height is greater or equal to X and less or equal to Y, then perform an operation Z with operand V`)}"
      style="display: none"
    >
      <button id="rescaleCondHide" data-tip="${T(`Hide`)}" class="icon-if"></button>
      <label>h ≥</label>
      <input id="rescaleLower" value="20" type="number" min="0" max="100" />
      <label>≤</label>
      <input id="rescaleHigher" value="100" type="number" min="1" max="100" />
      <label>⇒</label>
      <select id="conditionSign">
        <option value="multiply" selected>×</option>
        <option value="divide">÷</option>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="exponent">^</option>
      </select>
      <input id="rescaleModifier" type="number" value="0.9" min="0" max="1.5" step="0.01" />
      <button id="rescaleExecute" data-tip="${T(`Click to perform an operation`)}" class="icon-play-circled2"></button>
    </div>
  </div>`;s(`dialogs`).insertAdjacentHTML(`beforeend`,t),en()}function $t(){tn(),x.destroy(`brushesPanel`)}function en(){s(`brushesButtons`).addEventListener(`click`,nn),s(`cellTypeFilter`).addEventListener(`change`,un),s(`undo`).addEventListener(`click`,()=>$(J.n-1)),s(`redo`).addEventListener(`click`,()=>$(J.n+1)),s(`rescaleShow`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`none`,s(`rescaleSection`).style.display=`block`}),s(`rescaleHide`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`block`,s(`rescaleSection`).style.display=`none`}),s(`rescaler`).addEventListener(`change`,e=>dn(e.target.valueAsNumber)),s(`rescaleCondShow`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`none`,s(`rescaleCondSection`).style.display=`block`}),s(`rescaleCondHide`).addEventListener(`click`,()=>{s(`modifyButtons`).style.display=`block`,s(`rescaleCondSection`).style.display=`none`}),s(`rescaleExecute`).addEventListener(`click`,fn),s(`smoothHeights`).addEventListener(`click`,pn),s(`disruptHeights`).addEventListener(`click`,mn),s(`brushClear`).addEventListener(`click`,hn)}function tn(){let e=document.querySelector(`#brushesButtons > button.pressed`);e&&e.classList.remove(`pressed`),ue(),i(`#map`).on(`dblclick.zoom`,null),i(`#viewbox`).on(`touchmove mousemove`,Rt),i(y.get(`debug`).find()).selectAll(`#brushCircle, .lineCircle`).remove(),pe(),ct.stop(),s(`brushesSliders`).style.display=`none`,s(`lineSlider`).style.display=`none`,s(`moveSlider`).style.display=`none`}function nn(e){let t=e.target.closest(`#brushesButtons > button`);if(!t)return;if(t.classList.contains(`pressed`)){tn();return}tn(),t.classList.add(`pressed`);let n=s(`heightmapBrushRadius`).parentElement;n&&(n.style.display=t.id===`brushFill`?`none`:``),t.id===`brushLine`?(s(`lineSlider`).style.display=`block`,i(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,rn)):t.id===`brushMove`?(s(`moveSlider`).style.display=`block`,ct.start(e=>{grid.cells.h=e,X()})):t.id===`brushFill`?(s(`brushesSliders`).style.display=`block`,i(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,an)):(s(`brushesSliders`).style.display=`block`,i(`#viewbox`).style(`cursor`,`crosshair`).call(ae().on(`start`,cn)))}function rn(e){let[t,n]=c(e,this),r=m.findCell(t,n),a=i(y.get(`debug`).find()).selectAll(`.lineCircle`);if(!a.size()){i(y.get(`debug`).find()).append(`line`).attr(`id`,`brushCircle`).attr(`x1`,t).attr(`y1`,n).attr(`x2`,t).attr(`y2`,n),i(y.get(`debug`).find()).append(`circle`).attr(`data-cell`,r).attr(`class`,`lineCircle`).attr(`cx`,t).attr(`cy`,n).attr(`fill`,`yellow`).attr(`stroke`,`#333`);return}let o=+a.attr(`data-cell`);i(y.get(`debug`).find()).selectAll(`*`).remove();let l=s(`heightmapLinePower`).valueAsNumber;if(l===0){P(T(`Power should not be zero`),`error`);return}let u=s(`heightmapLineRandomness`).valueAsNumber/200,d=grid.cells.h,f=l>0?M.addRange.bind(M):M.addTrough.bind(M);M.setGraph(grid),f(`1`,String(Math.abs(l)),``,``,o,r,u);let p=M.getHeights(),h=s(`cellTypeFilter`).value,g=[];for(let e=0;e<d.length;e++)p[e]!==d[e]&&(h===`land`&&d[e]<20||h===`water`&&d[e]>=20||(d[e]=p[e],g.push(e)));Kt(g),Q()}function an(e){let[t,n]=c(e,this),r=m.findCell(t,n),i=grid.cells.h[r],a=i<20,o=s(`cellTypeFilter`).value;if(o===`water`){P(T(`Fill brush is not available with 'only water cells' filter`),`error`);return}if(o===`land`&&a){P(T(`Land filter is active, water areas cannot be filled`),`error`);return}let{selection:l,reachedBorder:u}=on(r,a,i);if(l.length<3){P(T(`No enclosed area found to fill`),`error`);return}if(a&&u){P(T(`Selected water area is open to map border and is not enclosed`),`error`);return}let d=sn(l,a,i);d.length&&(Kt(d),X())}function on(e,t,n){let{h:r,c:i,i:a}=grid.cells,o=new Uint8Array(a.length),s=[e],c=[],l=!1;for(;s.length;){let e=s.pop();o[e]||(o[e]=1,(t?r[e]<20:r[e]===n)&&(c.push(e),grid.cells.b[e]&&(l=!0),i[e].forEach(e=>{o[e]||s.push(e)})))}return{selection:c,reachedBorder:l}}function sn(e,t,n){let r=s(`heightmapBrushPower`).valueAsNumber*10,{h:i,c:a,i:o}=grid.cells,c=new Uint8Array(o.length),l=new Uint16Array(o.length),u=[];e.forEach(e=>{c[e]=1});let d=[],f=0;for(e.forEach(e=>{a[e].some(e=>!c[e])&&(c[e]=2,d.push(e))});f<d.length;){let e=d[f++],t=l[e]+1;a[e].forEach(e=>{c[e]===1&&(c[e]=2,l[e]=t,d.push(e))})}let p=j(e,e=>l[e])||0,m=t?20:n;return e.forEach(e=>{let t=p?l[e]/p:1,n=Math.max(1,Math.round(r*t)),a=E(m+n,0,100);a!==i[e]&&(i[e]=a,u.push(e))}),u}function cn(e){let t=s(`heightmapBrushRadius`).valueAsNumber,[n,r]=c(e,this),i=m.findCell(n,r),a=we(t/2,(e,n)=>{let r=m.findAll(e,n,t),a=r,o=s(`cellTypeFilter`).value;o===`land`?a=r.filter(e=>grid.cells.h[e]>=20):o===`water`&&(a=r.filter(e=>grid.cells.h[e]<20)),a?.length&&ln(a,i)});a.moveTo(n,r),e.on(`drag`,e=>{let[n,r]=c(e,this);me(n,r,t),a.moveTo(n,r)}),e.on(`end`,X)}function ln(e,t){let n=s(`heightmapBrushPower`).valueAsNumber,r=b(n,1),i=s(`cellTypeFilter`).value===`land`,a=s(`cellTypeFilter`).value===`water`,o=e=>E(e,i?20:0,a?19:100),c=grid.cells.h,l=document.querySelector(`#brushesButtons > button.pressed`).id;l===`brushRaise`?e.forEach(e=>{c[e]=!a&&c[e]<20?20:o(c[e]+n)}):l===`brushElevate`?e.forEach((t,n)=>{c[t]=o(c[t]+r(n/Math.max(e.length-1,1)))}):l===`brushLower`?e.forEach(e=>{c[e]=o(c[e]-n)}):l===`brushDepress`?e.forEach((t,n)=>{c[t]=o(c[t]-r(n/Math.max(e.length-1,1)))}):l===`brushAlign`?e.forEach(e=>{c[e]=o(c[t])}):l===`brushSmooth`?e.forEach(e=>{c[e]=C(((te(grid.cells.c[e].filter(e=>i?c[e]>=20:!a||c[e]<20).map(e=>c[e]))??0)+c[e]*(10-n)+.6)/(11-n),1)}):l===`brushDisrupt`&&e.forEach(e=>{c[e]=c[e]<15?c[e]:o(c[e]+n/1.6-Math.random()*n)}),Kt(e)}function un(){let e=s(`cellTypeFilter`);e.value===`land`&&s(`heightmapEditMode`).innerHTML===`keep`&&(P(T(`You cannot change the coastline in 'Keep' edit mode`),`error`),e.value=`all`),q.cellType=e.value,N.set(K,`filters`,q)}function dn(e){let t=s(`cellTypeFilter`).value===`land`,n=s(`cellTypeFilter`).value===`water`;grid.cells.h=grid.cells.h.map(r=>{if(t&&(r<20||r+e<20)||n&&r>=20)return r;let i=S(r+e);return n?Math.min(i,19):i}),X(),s(`rescaler`).value=`0`}function fn(){let e=`${s(`rescaleLower`).value}-${s(`rescaleHigher`).value}`,t=s(`conditionSign`).value,n=s(`rescaleModifier`).valueAsNumber;Number.isNaN(n)?P(T(`Operand should be a number`),`error`):(t===`add`||t===`subtract`)&&!Number.isInteger(n)?P(T(`Operand should be an integer`),`error`):(M.setGraph(grid),t===`multiply`?M.modify(e,0,n,0):t===`divide`?M.modify(e,0,1/n,0):t===`add`?M.modify(e,n,1,0):t===`subtract`?M.modify(e,-1*n,1,0):t===`exponent`&&M.modify(e,0,1,n),grid.cells.h=M.getHeights(),X())}function pn(){M.setGraph(grid),M.smooth(4,1.5),grid.cells.h=M.getHeights(),X()}function mn(){grid.cells.h=grid.cells.h.map(e=>e<15?e:S(e+2.5-Math.random()*4)),X()}function hn(){let e=s(`cellTypeFilter`).value;e===`land`?P(T(`Not allowed when 'only land cells' filter is set`),`error`):e===`water`?P(T(`Not allowed when 'only water cells' filter is set`),`error`):grid.cells.h.some(e=>e)?(grid.cells.h=new Uint8Array(grid.cells.i.length),i(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),Q()):P(T(`Heightmap is already cleared, please do not click twice if not required`),`error`)}function gn(){o(`templateEditor`)||(At(),x.open(`templateEditor`,{title:T(`Template Editor`),width:`fit-content`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:_n}))}function _n(){x.destroy(`templateEditor`)}function vn(e){let t=e.target;if(t.tagName!==`BUTTON`)return;let n=t.dataset.type;s(`templateBody`).dataset.changed=`1`,yn(n)}function yn(e,t,n,r,i){let a=s(`templateBody`);a.insertAdjacentHTML(`beforeend`,xn(e,t,n,r,i));let o=a.querySelector(`div:last-child > span > .templateDist`);if(o&&o.addEventListener(`change`,Sn),n&&o&&o.tagName===`SELECT`){for(let e of Array.from(o.options))e.value===n&&(o.value=n);if(o.value!==n){let e=document.createElement(`option`);e.value=e.innerHTML=n,o.add(e),o.value=n}}}var bn={Hill:T(`Hill`),Pit:T(`Pit`),Range:T(`Range`),Trough:T(`Trough`),Strait:T(`Strait`),Mask:T(`Mask`),Invert:T(`Invert`),Add:T(`Add`),Multiply:T(`Multiply`),Smooth:T(`Smooth`)};function xn(e,t,n,r,i){let a=`<i class="icon-trash-empty pointer" data-tip="${T(`Remove`)}"></i>`,o=`<div class="icon-check" data-tip="${T(`Click to skip the step`)}"></div>`,s=`<i class="icon-resize-vertical" data-tip="${T(`Drag to reorder`)}"></i>`,c=`<div data-type="${e}">${o}<div style="width:4em">${bn[e]??e}</div>${a}${s}`,l=`<span>y:
      <input class="templateY" data-tip="${T(`Placement range percentage along Y axis (minY-maxY)`)}" value=${i||`20-80`} />
    </span>`,u=`<span>x:
      <input class="templateX" data-tip="${T(`Placement range percentage along X axis (minX-maxX)`)}" value=${r||`15-85`} />
    </span>`,d=`<span>h:
      <input class="templateHeight" data-tip="${T(`Blob maximum height, use hyphen to get a random number in range`)}" value=${n||`40-50`} />
    </span>`,f=`<span>n:
      <input class="templateCount" data-tip="${T(`Blobs to add, use hyphen to get a random number in range`)}" value=${t||`1-2`} />
    </span>`;return e===`Hill`||e===`Pit`||e===`Range`||e===`Trough`?`${c}${l}${u}${d}${f}</div>`:e===`Strait`?`${c}
      <span>d:
        <select class="templateDist" data-tip="${T(`Strait direction`)}">
          <option value="vertical" selected>${T(`vertical`)}</option>
          <option value="horizontal">${T(`horizontal`)}</option>
        </select>
      </span>
      <span>w:
        <input class="templateCount" data-tip="${T(`Strait width, use hyphen to get a random number in range`)}" value=${t||`2-7`} />
      </span>
    </div>`:e===`Invert`?`${c}
      <span>${T(`by`)}:
        <select class="templateDist" data-tip="${T(`Mirror heightmap along axis`)}" style="width: 7.8em">
          <option value="x" selected>x</option>
          <option value="y">y</option>
          <option value="xy">${T(`both`)}</option>
        </select>
      </span>
      <span>n:
        <input class="templateCount" data-tip="${T(`Probability of inversion, range 0-1`)}" value=${t||`0.5`} />
      </span>
    </div>`:e===`Mask`?`${c}
      <span>f:
        <input class="templateCount"
          data-tip="${T(`Set masking fraction. 1 - full insulation (prevent land on map edges), 2 - half-insulation, etc. Negative number to inverse the effect`)}"
          type="number" min=-10 max=10 value=${t||1} />
      </span>
    </div>`:e===`Add`?`${c}
      <span>${T(`to`)}:
        <select class="templateDist" data-tip="${T(`Change only land or all cells`)}">
          <option value="all" selected>${T(`all cells`)}</option>
          <option value="land">${T(`land only`)}</option>
          <option value="interval">${T(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${T(`Add value to height of all cells (negative values are allowed)`)}"
        type="number" value=${t||-10} min=-100 max=100 step=1 />
      </span>
    </div>`:e===`Multiply`?`${c}
      <span>${T(`to`)}:
        <select class="templateDist" data-tip="${T(`Change only land or all cells`)}">
          <option value="all" selected>${T(`all cells`)}</option>
          <option value="land">${T(`land only`)}</option>
          <option value="interval">${T(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${T(`Multiply all cells Height by the value`)}" type="number"
          value=${t||1.1} min=0 max=10 step=.1 />
      </span>
    </div>`:e===`Smooth`?`${c}
      <span>f:
        <input class="templateCount" data-tip="${T(`Set smooth fraction. 1 - full smooth, 2 - half-smooth, etc.`)}"
          type="number" min=1 max=10 step=1 value=${t||2} />
      </span>
    </div>`:``}function Sn(e){let t=e.target;t.value===`interval`&&x.prompt(T(`Set a height interval. Avoid space, use hyphen as a separator`),{default:`17-20`},e=>{let n=document.createElement(`option`);n.value=n.innerHTML=String(e),t.add(n),t.value=String(e)})}function Cn(e){let t=s(`templateBody`),n=t.querySelectorAll(`div`).length,r=+t.getAttribute(`data-changed`),i=e.target.value;!n||!r?wn(i):x.message({message:T(`Are you sure you want to select a different template? All changes will be lost.`),title:T(`Change Template`),buttons:[{label:T(`Change`),onClick:()=>{wn(i)}},{label:T(`Cancel`)}]})}function wn(e){let t=s(`templateBody`);t.setAttribute(`data-changed`,`0`),t.innerHTML=``;let n=re[e]?.template;if(!n)return;let r=n.split(`
`);if(!r.length)P(T(`Heightmap template: no steps defined`),`error`);else for(let e of r){let t=e.trim().split(` `);yn(t[0],t[1],t[2],t[3],t[4])}}function Tn(){let e=s(`templateBody`).querySelectorAll(`#templateBody > div`);if(!e.length)return;let t=s(`templateSeed`).value;Math.random=(0,Ne.default)(t||k()),grid.cells.h=new Uint8Array(grid.points.length),M.setGraph(grid),Xt();for(let t of e){if(t.style.opacity===`0.5`)continue;let e=t.querySelector(`.templateCount`)?.value||``,n=t.querySelector(`.templateHeight`)?.value||``,r=t.querySelector(`.templateDist`)?.value||``,i=t.querySelector(`.templateX`)?.value||``,a=t.querySelector(`.templateY`)?.value||``,o=t.dataset.type;o===`Hill`?M.addHill(e,n,i,a):o===`Pit`?M.addPit(e,n,i,a):o===`Range`?M.addRange(e,n,i,a):o===`Trough`?M.addTrough(e,n,i,a):o===`Strait`?M.addStrait(e,r):o===`Mask`?M.mask(+e):o===`Invert`?M.invert(+e,r):o===`Add`?M.modify(r,+e,1):o===`Multiply`?M.modify(r,0,+e):o===`Smooth`&&M.smooth(+e),grid.cells.h=M.getHeights(),Q(`noStat`)}grid.cells.h=M.getHeights(),qt(),Z(),Yt()}function En(){let e=s(`templateBody`);e.dataset.changed=`0`;let t=e.querySelectorAll(`#templateBody > div`);if(!t.length)return;let n=``;for(let e of Array.from(t)){if(e.style.opacity===`0.5`)continue;let t=e.getAttribute(`data-type`),r=e.querySelector(`.templateCount`)?.value||`0`,i=e.querySelector(`.templateHeight`)?.value||e.querySelector(`.templateDist`)?.value||`0`,a=e.querySelector(`.templateX`)?.value||`0`,o=e.querySelector(`.templateY`)?.value||`0`;n+=`${t} ${r} ${i} ${a} ${o}\r\n`}let r=`template_${Date.now()}.txt`;ke(n,r)}function Dn(){Y??=Oe(`.txt`),Y.onchange=()=>Ae(Y,On),Y.click()}function On(e){let t=e.split(/\r?\n/).filter(Boolean);if(!t.length)P(T(`Cannot parse the template, please check the file`),`error`);else{s(`templateBody`).innerHTML=``;for(let e of t){let t=e.split(` `);t.length===5?yn(t[0],t[1],t[2],t[3],t[4]):je.error(`Cannot parse step, wrong arguments count`,e)}}}function kn(){Ot??=Oe(`image/*`),Ot.onchange=()=>Nn.call(Ot),Ot.click()}function An(){if(o(`imageConverter`))return;kn(),x.closeAll(`#imageConverter`),jt(),x.open(`imageConverter`,{title:T(`Image Converter`),maxHeight:ge.height*.8,width:`20em`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},beforeClose:Wn});let e=document.createElement(`canvas`);e.id=`canvas`,e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,s(`optionsContainer`)),Bn(0),jn(!0),Se.unpin(`heightmap`),P(T(`Image Converter is opened. Upload image and assign height value for each color`),`warn`),grid.cells.h=new Uint8Array(grid.cells.i.length),i(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),Q()}function jn(e){for(let t of[`customizeTools`,`customizeOptions`]){let n=s(t);n.inert=e,n.style.opacity=e?`0.5`:``}s(`heightmapFinalize`).style.display=e?`none`:`block`}function Mn(){let e=+this.getAttribute(`data-color`);s(`colorsSelectValue`).innerHTML=String(e),s(`colorsSelectFriendly`).innerHTML=zt(e);let t=s(`imageConverterPalette`).querySelector(`.hoveredColor`);t&&(t.className=``),this.className=`hoveredColor`}function Nn(){let e=this.files[0];this.value=``;let t=new FileReader,n=new Image;n.onload=async()=>{let e=await pt(n);if(!o(`imageConverter`))return;let t=o(`imageToConvert`);e?(e.id=`imageToConvert`,e.style.display=`none`,t?t.replaceWith(e):document.body.appendChild(e),be(),Pn(+s(`convertColors`).value),ye()):t||Hn()},t.onloadend=()=>{n.src=t.result},t.readAsDataURL(e)}function Pn(e){let t=o(`imageToConvert`);if(!t)return;let n=document.createElement(`canvas`);n.width=grid.cellsX,n.height=grid.cellsY,n.getContext(`2d`).drawImage(t,0,0,grid.cellsX,grid.cellsY);let r=new Pe.default({colors:e});r.sample(n);let a=r.reduce(n),c=r.palette(!0);i(`#viewbox`).select(`#heights`).selectAll(`*`).remove(),i(`#imageConverter`).selectAll(`div.color-div`).remove(),s(`colorsSelect`).style.display=`block`,s(`colorsUnassigned`).style.display=`block`,s(`colorsAssigned`).style.display=`none`,n.remove(),i(`#viewbox`).select(`#heights`).selectAll(`polygon`).data(Array.from(grid.cells.i)).join(`polygon`).attr(`points`,e=>String(m.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>`rgb(${a[e*4]}, ${a[e*4+1]}, ${a[e*4+2]})`).on(`click`,Fn);let l=c.map(e=>`rgb(${e[0]}, ${e[1]}, ${e[2]})`);i(`#colorsUnassignedContainer`).selectAll(`div`).data(l).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>e).attr(`class`,`color-div`).on(`click`,In),s(`colorsUnassignedNumber`).innerHTML=String(l.length)}function Fn(){let e=this.getAttribute(`fill`);s(`imageConverter`).querySelector(`div[data-color="${e}"]`)?.click()}function In(){i(`#viewbox`).select(`#heights`).selectAll(`.selectedCell`).attr(`class`,null);let e=this.classList.contains(`selectedColor`),t=s(`imageConverter`).querySelector(`div.selectedColor`);t&&t.classList.remove(`selectedColor`);let n=s(`imageConverterPalette`).querySelector(`div.hoveredColor`);if(n&&n.classList.remove(`hoveredColor`),s(`colorsSelectValue`).innerHTML=s(`colorsSelectFriendly`).innerHTML=`0`,e)return;if(this.classList.add(`selectedColor`),this.dataset.height){let e=+this.dataset.height;s(`imageConverterPalette`).querySelector(`div[data-color="${e}"]`)?.classList.add(`hoveredColor`),s(`colorsSelectValue`).innerHTML=String(e),s(`colorsSelectFriendly`).innerHTML=zt(e)}let r=this.getAttribute(`data-color`);i(`#viewbox`).select(`#heights`).selectAll(`polygon.selectedCell`).classed(`selectedCell`,!1),i(`#viewbox`).select(`#heights`).selectAll(`polygon[fill='${r}']`).classed(`selectedCell`,!0)}function Ln(){let e=+this.dataset.color,t=wt(1-(e<20?e-5:e)/100),n=s(`imageConverter`).querySelector(`div.selectedColor`);n.style.backgroundColor=t,n.setAttribute(`data-color`,t),n.setAttribute(`data-height`,String(e)),i(`#viewbox`).select(`#heights`).selectAll(`.selectedCell`).each(function(){this.setAttribute(`fill`,t),this.setAttribute(`data-height`,String(e))}),n.parentNode.id===`colorsUnassignedContainer`&&(s(`colorsAssignedContainer`).appendChild(n),s(`colorsAssigned`).style.display=`block`,s(`colorsUnassignedNumber`).innerHTML=String(s(`colorsUnassignedContainer`).childElementCount-2),s(`colorsAssignedNumber`).innerHTML=String(s(`colorsAssignedContainer`).childElementCount-2))}function Rn(e){let t=s(`colorsUnassignedContainer`),n=t.querySelectorAll(`div`);if(!n.length&&(Pn(+s(`convertColors`).value),n=t.querySelectorAll(`div`),!n.length)){P(T(`No unassigned colors. Please load an image and click the button again`),`error`);return}let r=e=>{let t=a(e).h;return t>300&&(t-=360),t>170?Math.abs(t-250)/3|0:Math.abs(t-250+20)/3|0},o=e=>{let t=D(e).l;return t<13?t/13*20|0:t|0},c=O(101).map(e=>Gt(e)),l=c.map(e=>a(e).h|0),u=e=>{let t=c.indexOf(e);if(t!==-1)return t;let n=a(e).h,r=l.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e);return l.indexOf(r)},d=[],f=s(`colorsAssignedContainer`);n.forEach(t=>{let n=t.dataset.color,a=e===`hue`?r(n):e===`lum`?o(n):u(n),s=wt(1-(a<20?(a-5)/100:a/100));i(`#viewbox`).select(`#heights`).selectAll(`polygon[fill='${n}']`).attr(`fill`,s).attr(`data-height`,a),d[a]?t.remove():(t.style.backgroundColor=t.dataset.color=s,t.dataset.height=String(a),f.appendChild(t),d[a]=!0)}),Array.from(f.children).sort((e,t)=>+e.dataset.height-t.dataset.height).forEach(e=>{f.appendChild(e)}),s(`colorsAssigned`).style.display=`block`,s(`colorsUnassigned`).style.display=`none`,s(`colorsAssignedNumber`).innerHTML=String(f.childElementCount-2)}function zn(){x.prompt(`${T(`Set maximum number of colors`)}<br>${T(`An actual number is usually lower and depends on color scheme`)}`,{default:+s(`convertColors`).value,step:1,min:3,max:255},e=>{s(`convertColors`).value=String(e),Pn(+e)})}function Bn(e){s(`convertOverlay`).value=s(`convertOverlayNumber`).value=String(e),s(`canvas`).style.opacity=String(e),be()}function Vn(){s(`colorsAssignedContainer`).childElementCount<3?P(T(`Please assign colors to heights first`),`error`):(i(`#viewbox`).select(`#heights`).selectAll(`polygon`).each(function(){let e=+(this.dataset.height??`0`)||0,t=+this.id.slice(4);grid.cells.h[t]=e}),i(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),X(),Un())}function Hn(){Un(),i(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),$(J.n-1)}function Un(){o(`canvas`)?.remove(),o(`imageToConvert`)?.remove(),jn(!1),i(`#imageConverter`).selectAll(`div.color-div`).remove(),s(`colorsAssigned`).style.display=`none`,s(`colorsUnassigned`).style.display=`none`,s(`colorsSelectValue`).innerHTML=s(`colorsSelectFriendly`).innerHTML=`0`,i(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null),Wt(),x.destroy(`imageConverter`),Zt()}function Wn(){return x.message({message:T(`Are you sure you want to close the Image Converter? Click “Cancel” to keep editing. Click “Complete” to apply the conversion and close the tool. Click “Close” to discard the conversion and restore the previous heightmap.`),title:T(`Close Image Converter`),buttons:[{label:T(`Cancel`)},{label:T(`Complete`),onClick:()=>{Vn()}},{label:T(`Close`),onClick:()=>{Un(),i(`#viewbox`).select(`#heights`).selectAll(`polygon`).remove(),$(J.n-1)}}]}),!1}function Gn(){let e=o(`preview`);if(e){e.remove();return}s(`optionsContainer`).insertAdjacentHTML(`beforebegin`,`<canvas id="preview" style="position: absolute; bottom: 1em; left: 1em; cursor: pointer"></canvas>`);let t=s(`preview`),n=m.getRaster();t.width=n.width,t.height=n.height,t.dataset.tip=T(`Heightmap preview. Click to download a screen-sized image`),t.addEventListener(`click`,qn),Kn()}function Kn(){let e=s(`preview`).getContext(`2d`),t=m.getRaster(),n=e.createImageData(t.width,t.height);m.rasterize(grid.cells.h,t).forEach((e,t)=>{let r=(e<20?Math.max(e/1.5,0):e)/100*255,i=t*4;n.data[i]=r,n.data[i+1]=r,n.data[i+2]=r,n.data[i+3]=255}),e.putImageData(n,0,0)}function qn(){let e=s(`preview`).toDataURL(`image/png`),t=new Image;t.src=e,t.onload=()=>{let e=document.createElement(`canvas`),n=e.getContext(`2d`);e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,s(`optionsContainer`)),n.drawImage(t,0,0,options.map.graph.width,options.map.graph.height);let r=e.toDataURL(`image/png`),i=document.createElement(`a`);i.download=`${ve(`Heightmap`)}.png`,i.href=r,i.click(),e.remove()}}var Jn={open:kt,redrawDrainage:Ft};export{Jn as HeightmapEditor};
