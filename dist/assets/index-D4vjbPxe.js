(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wd="187",lg=0,Gu=1,cg=2,Jr=1,hg=2,Yr=3,gi=0,$n=1,ut=2,Wo=0,Qr=1,Oi=2,Hu=3,Vu=4,dg=5,Uo=100,ug=101,fg=102,pg=103,mg=104,gg=200,xg=201,_g=202,vg=203,Ap=204,Rp=205,Mg=206,yg=207,Sg=208,bg=209,Tg=210,wg=211,Eg=212,Ag=213,Rg=214,Ch=0,Ph=1,Ih=2,na=3,Lh=4,Nh=5,Dh=6,Oh=7,Cp=0,Cg=1,Pg=2,cs=0,Pp=1,Ip=2,Lp=3,Ed=4,Np=5,Dp=6,Op=7,Wu="attached",Ig="detached",Up=300,Jo=301,ia=302,zc=303,kc=304,un=1e3,Fi=1001,Nl=1002,In=1003,Fp=1004,qr=1005,Vn=1006,Tl=1007,Bi=1008,ri=1009,Bp=1010,zp=1011,sa=1012,Ad=1013,Hi=1014,mi=1015,Vi=1016,Rd=1017,Cd=1018,Qo=1020,kp=35902,Gp=35899,Hp=1021,Vp=1022,bi=1023,Us=1026,Ns=1027,Pd=1028,Id=1029,oo=1030,Ld=1031,Nd=1033,wl=33776,El=33777,Al=33778,Rl=33779,Uh=35840,Fh=35841,Bh=35842,zh=35843,kh=36196,Gh=37492,Hh=37496,Vh=37488,Wh=37489,Dl=37490,Xh=37491,Yh=37808,qh=37809,Zh=37810,Kh=37811,$h=37812,Jh=37813,Qh=37814,jh=37815,ed=37816,td=37817,nd=37818,id=37819,sd=37820,od=37821,rd=36492,ad=36494,ld=36495,cd=36283,hd=36284,Ol=36285,dd=36286,Lg=2200,Ng=2201,Dg=2202,oa=2300,ra=2301,Gc=2302,Xu=2303,zo=2400,ko=2401,Ul=2402,Dd=2500,Og=2501,Ug=0,Wp=1,ud=2,Fg=3200,fd=0,Bg=1,Ps="",ft="srgb",ti="srgb-linear",Fl="linear",nn="srgb",Hc=7680,zg=519,kg=512,Gg=513,Hg=514,Xp=515,Vg=516,Wg=517,Yp=518,qp=519,Zp=35044,Yu="300 es",Ti=2e3,aa=2001;function Xg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function la(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qg(){const s=la("canvas");return s.style.display="block",s}const qu={};function Bl(...s){const e="THREE."+s.shift();console.log(e,...s)}function Kp(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function it(...s){s=Kp(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function xt(...s){s=Kp(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Xo(...s){const e=s.join(" ");e in qu||(qu[e]=!0,it(...s))}function Zg(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}const Kg={[Ch]:Ch,[Ih]:Dh,[Lh]:Lh,[na]:Nh,[Ph]:Ph,[Dh]:Ih,[Oh]:Oh,[Nh]:na};class ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,e);e.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zu=1234567;const jr=Math.PI/180,jo=180/Math.PI;function Wi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[s&255]+Wn[s>>8&255]+Wn[s>>16&255]+Wn[s>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Ft(s,e,t){return Math.max(e,Math.min(t,s))}function Od(s,e){return(s%e+e)%e}function $g(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Jg(s,e,t){return s!==e?(t-s)/(e-s):0}function ea(s,e,t){return(1-t)*s+t*e}function Qg(s,e,t,n){return ea(s,e,1-Math.exp(-t*n))}function jg(s,e=1){return e-Math.abs(Od(s,e*2)-e)}function ex(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function tx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function nx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ix(s,e){return s+Math.random()*(e-s)}function sx(s){return s*(.5-Math.random())}function ox(s){s!==void 0&&(Zu=s);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rx(s){return s*jr}function ax(s){return s*jo}function lx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function cx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $p(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hx(s,e,t,n,i){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ql(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(s,e){if(e.constructor===Float32Array)return s;const t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Fd(s,e){if(e.constructor===Float32Array)return s;const t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const pt={DEG2RAD:jr,RAD2DEG:jo,generateUUID:Wi,clamp:Ft,euclideanModulo:Od,mapLinear:$g,inverseLerp:Jg,lerp:ea,damp:Qg,pingpong:jg,smoothstep:ex,smootherstep:tx,randInt:nx,randFloat:ix,randFloatSpread:sx,seededRandom:ox,degToRad:rx,radToDeg:ax,isPowerOfTwo:lx,ceilPowerOfTwo:cx,floorPowerOfTwo:$p,setQuaternionFromProperEuler:hx,normalize:Fd,denormalize:Ud},jd=class jd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*i+e.x,this.y=o*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jd.prototype.isVector2=!0;let Et=jd;class xi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=o[r+0],f=o[r+1],p=o[r+2],_=o[r+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let x=1-a;if(g<.9995){const v=Math.acos(g),T=Math.sin(v);x=Math.sin(x*v)/T,a=Math.sin(a*v)/T,l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+_*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+_*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],p=o[r+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),p=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const eu=class eu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-o*i),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eu.prototype.isVector3=!0;let w=eu;const Vc=new w,Ku=new xi,tu=class tu{constructor(e,t,n,i,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c)}set(e,t,n,i,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],x=i[6],v=i[1],T=i[4],S=i[7],I=i[2],R=i[5],m=i[8];return o[0]=r*_+a*v+l*I,o[3]=r*g+a*T+l*R,o[6]=r*x+a*S+l*m,o[1]=c*_+h*v+u*I,o[4]=c*g+h*T+u*R,o[7]=c*x+h*S+u*m,o[2]=d*_+f*v+p*I,o[5]=d*g+f*T+p*R,o[8]=d*x+f*S+p*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*o-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;let bt=tu;const Wc=new bt,$u=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dx(){const s={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===nn&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nn&&(i.r=Yo(i.r),i.g=Yo(i.g),i.b=Yo(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ps?Fl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ti]:{primaries:e,whitePoint:n,transfer:Fl,toXYZ:$u,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:nn,toXYZ:$u,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),s}const kt=dx();function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let _o;class ux{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_o===void 0&&(_o=la("canvas")),_o.width=e.width,_o.height=e.height;const i=_o.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_o}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=la("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=hs(o[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fx=0;class Bd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Xc(i[r].image)):o.push(Xc(i[r]))}else o=Xc(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function Xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ux.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let px=0;const Yc=new w;class Ln extends ks{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,n=Fi,i=Fi,o=Vn,r=Bi,a=bi,l=ri,c=Ln.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Wi(),this.name="",this.source=new Bd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Up)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Up;Ln.DEFAULT_ANISOTROPY=1;const nu=class nu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(f+1)/2,I=(x+1)/2,R=(h+d)/4,m=(u+_)/4,y=(p+g)/4;return T>S&&T>I?T<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(T),i=R/n,o=m/n):S>I?S<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(S),n=R/i,o=y/i):I<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(I),n=m/o,i=y/o),this.set(n,i,o,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nu.prototype.isVector4=!0;let sn=nu;class mx extends ks{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const i=n.count;for(let o=0;o<i;o++)this.textures[o]=new Ln({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bd(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends mx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jp extends Ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gx extends Ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yl=class Yl{constructor(e,t,n,i,o,r,a,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c,h,u,d,f,p,_,g)}set(e,t,n,i,o,r,a,l,c,h,u,d,f,p,_,g){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=o,x[5]=r,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/vo.setFromMatrixColumn(e,0).length(),o=1/vo.setFromMatrixColumn(e,1).length(),r=1/vo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const d=r*h,f=r*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-r*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*h,t[9]=_-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=r*l,f=r*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xx,e,_x)}lookAt(e,t,n){const i=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Ms.crossVectors(n,si),Ms.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ms.crossVectors(n,si)),Ms.normalize(),qa.crossVectors(si,Ms),i[0]=Ms.x,i[4]=qa.x,i[8]=si.x,i[1]=Ms.y,i[5]=qa.y,i[9]=si.y,i[2]=Ms.z,i[6]=qa.z,i[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],x=n[14],v=n[3],T=n[7],S=n[11],I=n[15],R=i[0],m=i[4],y=i[8],L=i[12],O=i[1],U=i[5],G=i[9],q=i[13],z=i[2],J=i[6],j=i[10],ne=i[14],Se=i[3],te=i[7],he=i[11],ve=i[15];return o[0]=r*R+a*O+l*z+c*Se,o[4]=r*m+a*U+l*J+c*te,o[8]=r*y+a*G+l*j+c*he,o[12]=r*L+a*q+l*ne+c*ve,o[1]=h*R+u*O+d*z+f*Se,o[5]=h*m+u*U+d*J+f*te,o[9]=h*y+u*G+d*j+f*he,o[13]=h*L+u*q+d*ne+f*ve,o[2]=p*R+_*O+g*z+x*Se,o[6]=p*m+_*U+g*J+x*te,o[10]=p*y+_*G+g*j+x*he,o[14]=p*L+_*q+g*ne+x*ve,o[3]=v*R+T*O+S*z+I*Se,o[7]=v*m+T*U+S*J+I*te,o[11]=v*y+T*G+S*j+I*he,o[15]=v*L+T*q+S*ne+I*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],x=e[15],v=l*f-c*d,T=a*f-c*u,S=a*d-l*u,I=r*f-c*h,R=r*d-l*h,m=r*u-a*h;return t*(_*v-g*T+x*S)-n*(p*v-g*I+x*R)+i*(p*T-_*I+x*m)-o*(p*S-_*R+g*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[1],r=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-a*c)-n*(o*h-a*l)+i*(o*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],x=e[15],v=t*a-n*r,T=t*l-i*r,S=t*c-o*r,I=n*l-i*a,R=n*c-o*a,m=i*c-o*l,y=h*_-u*p,L=h*g-d*p,O=h*x-f*p,U=u*g-d*_,G=u*x-f*_,q=d*x-f*g,z=v*q-T*G+S*U+I*O-R*L+m*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/z;return e[0]=(a*q-l*G+c*U)*J,e[1]=(i*G-n*q-o*U)*J,e[2]=(_*m-g*R+x*I)*J,e[3]=(d*R-u*m-f*I)*J,e[4]=(l*O-r*q-c*L)*J,e[5]=(t*q-i*O+o*L)*J,e[6]=(g*S-p*m-x*T)*J,e[7]=(h*m-d*S+f*T)*J,e[8]=(r*G-a*O+c*y)*J,e[9]=(n*O-t*G-o*y)*J,e[10]=(p*R-_*S+x*v)*J,e[11]=(u*S-h*R-f*v)*J,e[12]=(a*L-r*U-l*y)*J,e[13]=(t*U-n*L+i*y)*J,e[14]=(_*T-p*I-g*v)*J,e[15]=(h*I-u*T+d*v)*J,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,r){return this.set(1,n,o,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,p=o*u,_=r*h,g=r*u,x=a*u,v=l*c,T=l*h,S=l*u,I=n.x,R=n.y,m=n.z;return i[0]=(1-(_+x))*I,i[1]=(f+S)*I,i[2]=(p-T)*I,i[3]=0,i[4]=(f-S)*R,i[5]=(1-(d+x))*R,i[6]=(g+v)*R,i[7]=0,i[8]=(p+T)*m,i[9]=(g-v)*m,i[10]=(1-(d+_))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let r=vo.set(i[0],i[1],i[2]).length();const a=vo.set(i[4],i[5],i[6]).length(),l=vo.set(i[8],i[9],i[10]).length();o<0&&(r=-r),vi.copy(this);const c=1/r,h=1/a,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,i,o,r,a=Ti,l=!1){const c=this.elements,h=2*o/(t-e),u=2*o/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,_;if(l)p=o/(r-o),_=r*o/(r-o);else if(a===Ti)p=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===aa)p=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,o,r,a=Ti,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,_;if(l)p=1/(r-o),_=r/(r-o);else if(a===Ti)p=-2/(r-o),_=-(r+o)/(r-o);else if(a===aa)p=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yl.prototype.isMatrix4=!0;let _t=Yl;const vo=new w,vi=new _t,xx=new w(0,0,0),_x=new w(1,1,1),Ms=new w,qa=new w,si=new w,Qu=new _t,ju=new xi;class Fs{constructor(e=0,t=0,n=0,i=Fs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fs.DEFAULT_ORDER="XYZ";class Qp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vx=0;const ef=new w,Mo=new xi,$i=new _t,Za=new w,Nr=new w,Mx=new w,yx=new xi,tf=new w(1,0,0),nf=new w(0,1,0),sf=new w(0,0,1),of={type:"added"},Sx={type:"removed"},yo={type:"childadded",child:null},qc={type:"childremoved",child:null};class hn extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new w,t=new Fs,n=new xi,i=new w(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new bt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(sf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Nr,Za,this.up):$i.lookAt(Za,Nr,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Mo.setFromRotationMatrix($i),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),yo.child=e,this.dispatchEvent(yo),yo.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sx),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,Mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*i,o[13]+=n-o[1]*t-o[5]*n-o[9]*i,o[14]+=i-o[2]*t-o[6]*n-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));i.material=a}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new w(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Je extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bx={type:"move"};class Zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Kc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=kt.workingColorSpace){if(e=Od(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Kc(r,o,e+1/3),this.g=Kc(r,o,e),this.b=Kc(r,o,e-1/3)}return kt.colorSpaceToWorking(this,i),this}setStyle(e,t=ft){function n(o){o!==void 0&&parseFloat(o)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){const n=jp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return kt.workingToColorSpace(Xn.copy(this),e),Math.round(Ft(Xn.r*255,0,255))*65536+Math.round(Ft(Xn.g*255,0,255))*256+Math.round(Ft(Xn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Xn.copy(this),t);const n=Xn.r,i=Xn.g,o=Xn.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=ft){kt.workingToColorSpace(Xn.copy(this),e);const t=Xn.r,n=Xn.g,i=Xn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(Ka);const n=ea(ys.h,Ka.h,t),i=ea(ys.s,Ka.s,t),o=ea(ys.l,Ka.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new ht;ht.NAMES=jp;class zd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(e),this.density=t}clone(){return new zd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class em extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fs,this.environmentIntensity=1,this.environmentRotation=new Fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mi=new w,Ji=new w,$c=new w,Qi=new w,So=new w,bo=new w,rf=new w,Jc=new w,Qc=new w,jc=new w,eh=new sn,th=new sn,nh=new sn;class Si{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mi.subVectors(e,t),i.cross(Mi);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){Mi.subVectors(i,t),Ji.subVectors(n,t),$c.subVectors(e,t);const r=Mi.dot(Mi),a=Mi.dot(Ji),l=Mi.dot($c),c=Ji.dot(Ji),h=Ji.dot($c),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(r*h-a*l)*d;return o.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,o,r,a,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Qi.x),l.addScaledVector(r,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,o,r){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(eh,o.x),r.addScaledVector(th,o.y),r.addScaledVector(nh,o.z),r}static isFrontFacing(e,t,n,i){return Mi.subVectors(n,t),Ji.subVectors(e,t),Mi.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return Si.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let r,a;So.subVectors(i,n),bo.subVectors(o,n),Jc.subVectors(e,n);const l=So.dot(Jc),c=bo.dot(Jc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,i);const h=So.dot(Qc),u=bo.dot(Qc);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(So,r);jc.subVectors(e,o);const f=So.dot(jc),p=bo.dot(jc);if(p>=0&&f<=p)return t.copy(o);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(bo,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return rf.subVectors(o,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(rf,a);const x=1/(g+_+d);return r=_*x,a=d*x,t.copy(n).addScaledVector(So,r).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yt{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,yi):yi.fromBufferAttribute(o,r),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}const i=e.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ja.subVectors(this.max,Dr),To.subVectors(e.a,Dr),wo.subVectors(e.b,Dr),Eo.subVectors(e.c,Dr),Ss.subVectors(wo,To),bs.subVectors(Eo,wo),Js.subVectors(To,Eo);let t=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-Js.z,Js.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,Js.z,0,-Js.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-Js.y,Js.x,0];return!ih(t,To,wo,Eo,Ja)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,To,wo,Eo,Ja))?!1:(Qa.crossVectors(Ss,bs),t=[Qa.x,Qa.y,Qa.z],ih(t,To,wo,Eo,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new w,new w,new w,new w,new w,new w,new w,new w],yi=new w,$a=new Yt,To=new w,wo=new w,Eo=new w,Ss=new w,bs=new w,Js=new w,Dr=new w,Ja=new w,Qa=new w,Qs=new w;function ih(s,e,t,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Qs.fromArray(s,o);const a=i.x*Math.abs(Qs.x)+i.y*Math.abs(Qs.y)+i.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const En=new w,ja=new Et;let Tx=0;class Cn extends ks{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zp,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.array)}}class tm extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nm extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const wx=new Yt,Or=new w,sh=new w;class Xi{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wx.setFromPoints(e).getCenter(n);let i=0;for(let o=0,r=e.length;o<r;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);const t=Or.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(sh)),this.expandByPoint(Or.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ex=0;const ui=new _t,oh=new hn,Ao=new w,oi=new Yt,Ur=new Yt,Fn=new w;class Jt extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xg(e)?nm:tm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new bt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(oi.min,Ur.min),oi.expandByPoint(Fn),Fn.addVectors(oi.max,Ur.max),oi.expandByPoint(Fn)):(oi.expandByPoint(Ur.min),oi.expandByPoint(Ur.max))}oi.getCenter(n);let i=0;for(let o=0,r=e.count;o<r;o++)Fn.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(Fn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fn.fromBufferAttribute(a,c),l&&(Ao.fromBufferAttribute(e,c),Fn.add(Ao)),i=Math.max(i,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new w,l[L]=new w;const h=new w,u=new w,d=new w,f=new Et,p=new Et,_=new Et,g=new w,x=new w;function v(L,O,U){c[L]=c[O]=c[U]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,O),d.fromBufferAttribute(n,U),f.fromBufferAttribute(o,L),p.fromBufferAttribute(o,O),_.fromBufferAttribute(o,U),u.sub(h),d.sub(h),p.sub(f),_.sub(f);const G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(G),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(G),a[L].add(g),a[O].add(g),a[U].add(g),l[L].add(x),l[O].add(x),l[U].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,O=T.length;L<O;++L){const U=T[L],G=U.start,q=U.count;for(let z=G,J=G+q;z<J;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new w,I=new w,R=new w,m=new w;function y(L){R.fromBufferAttribute(i,L),m.copy(R);const O=a[L];S.copy(O),S.sub(R.multiplyScalar(R.dot(O))).normalize(),I.crossVectors(m,O);const G=I.dot(l[L])<0?-1:1;r.setXYZW(L,S.x,S.y,S.z,G)}for(let L=0,O=n.count;L<O;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new w,o=new w,r=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Cn(d,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class im{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zp,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,o=this.stride;i<o;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function af(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Wi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Yn=new w;class Zl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Bl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return new Cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.data.array)}}const rh=new w,Ax=new w,Rx=new bt;class As{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=rh.subVectors(n,t).cross(Ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(rh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rx.getNormalMatrix(e),i=this.coplanarPoint(rh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Cx=0;class ki extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Qr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ap,this.blendDst=Rp,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=i(e.textures),r=i(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new As().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const es=new w,ah=new w,el=new w,tl=new w;class Kl{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ah.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(ah);const o=e.distanceTo(t)*.5,r=-this.direction.dot(el),a=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-a,d=r*a-l,p=o*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ah).addScaledVector(el,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);const n=es.dot(this.direction),i=es.dot(es)-n*n,o=e.radius*e.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,i,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,_=t.y-r.y,g=t.z-r.z,x=n.x-r.x,v=n.y-r.y,T=n.z-r.z,S=Math.abs(l),I=Math.abs(c),R=Math.abs(h);let m,y,L,O,U,G,q,z,J,j,ne,Se;if(S>=I&&S>=R?(L=l,G=u,J=p,Se=x,l>=0?(m=c,y=h,O=d,U=f,q=_,z=g,j=v,ne=T):(m=h,y=c,O=f,U=d,q=g,z=_,j=T,ne=v)):I>=R?(L=c,G=d,J=_,Se=v,c>=0?(m=h,y=l,O=f,U=u,q=g,z=p,j=T,ne=x):(m=l,y=h,O=u,U=f,q=p,z=g,j=x,ne=T)):(L=h,G=f,J=g,Se=T,h>=0?(m=l,y=c,O=u,U=d,q=p,z=_,j=x,ne=v):(m=c,y=l,O=d,U=u,q=_,z=p,j=v,ne=x)),L===0)return null;const te=m/L,he=y/L,ve=1/L,We=O-te*G,$e=U-he*G,de=q-te*J,Ce=z-he*J,Ve=j-te*Se,Qe=ne-he*Se,Ie=Ve*Ce-Qe*de,st=We*Qe-$e*Ve,Pt=de*$e-Ce*We;if(i){if(Ie<0||st<0||Pt<0)return null}else if((Ie<0||st<0||Pt<0)&&(Ie>0||st>0||Pt>0))return null;const Oe=Ie+st+Pt;if(Oe===0)return null;const vt=ve*(Ie*G+st*J+Pt*Se);return(Oe>0?vt<0:vt>0)?null:this.at(vt/Oe,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lf=new _t,js=new Kl,nl=new Xi,cf=new w,il=new w,sl=new w,ol=new w,lh=new w,rl=new w,hf=new w,al=new w;class P extends hn{constructor(e=new Jt,t=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(o&&a){rl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(lh.fromBufferAttribute(u,e),r?rl.addScaledVector(lh,h):rl.addScaledVector(lh.sub(t),h))}t.add(rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(o),js.copy(e.ray).recast(e.near),!(nl.containsPoint(js.origin)===!1&&(js.intersectSphere(nl,cf)===null||js.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(lf.copy(o).invert(),js.copy(e.ray).applyMatrix4(lf),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){const g=d[p],x=r[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,I=T;S<I;S+=3){const R=a.getX(S),m=a.getX(S+1),y=a.getX(S+2);i=ll(this,x,e,n,c,h,u,R,m,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,x=_;g<x;g+=3){const v=a.getX(g),T=a.getX(g+1),S=a.getX(g+2);i=ll(this,r,e,n,c,h,u,v,T,S),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){const g=d[p],x=r[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,I=T;S<I;S+=3){const R=S,m=S+1,y=S+2;i=ll(this,x,e,n,c,h,u,R,m,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,x=_;g<x;g+=3){const v=g,T=g+1,S=g+2;i=ll(this,r,e,n,c,h,u,v,T,S),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Px(s,e,t,n,i,o,r,a){let l;if(e.side===$n?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,e.side===gi,a),l===null)return null;al.copy(a),al.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:s}}function ll(s,e,t,n,i,o,r,a,l,c){s.getVertexPosition(a,il),s.getVertexPosition(l,sl),s.getVertexPosition(c,ol);const h=Px(s,e,t,n,il,sl,ol,hf);if(h){const u=new w;Si.getBarycoord(hf,il,sl,ol,u),i&&(h.uv=Si.getInterpolatedAttribute(i,a,l,c,u,new Et)),o&&(h.uv1=Si.getInterpolatedAttribute(o,a,l,c,u,new Et)),r&&(h.normal=Si.getInterpolatedAttribute(r,a,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new w,materialIndex:0};Si.getNormal(il,sl,ol,d.normal),h.face=d,h.barycoord=u}return h}const Fr=new sn,df=new sn,uf=new sn,Ix=new sn,ff=new _t,cl=new w,ch=new Xi,pf=new _t,hh=new Kl;class Lx extends P{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wu,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cl),this.boundingSphere.expandByPoint(cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(i),e.ray.intersectsSphere(ch)!==!1&&(pf.copy(i).invert(),hh.copy(e.ray).applyMatrix4(pf),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new sn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;df.fromBufferAttribute(i.attributes.skinIndex,e),uf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){const r=uf.getComponent(o);if(r!==0){const a=df.getComponent(o);ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ix.copy(Fr).applyMatrix4(ff),r)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}}class sm extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kd extends Ln{constructor(e=null,t=1,n=1,i,o,r,a,l,c=In,h=In,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mf=new _t,Nx=new _t;class Gd{constructor(e=[],t=[]){this.uuid=Wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=e.length;o<r;o++){const a=e[o]?e[o].matrixWorld:Nx;mf.multiplyMatrices(a,t[o]),mf.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Gd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new kd(t,e,e,bi,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const o=e.bones[n];let r=t[o];r===void 0&&(it("Skeleton: No bone found with UUID:",o),r=new sm),this.bones.push(r),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,o=t.length;i<o;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class zl extends Cn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ro=new _t,gf=new _t,hl=[],xf=new Yt,Dx=new _t,Br=new P,zr=new Xi;class Xt extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ro),xf.copy(e.boundingBox).applyMatrix4(Ro),this.boundingBox.union(xf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ro),zr.copy(e.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Ro),gf.multiplyMatrices(n,Ro),Br.matrixWorld=gf,Br.raycast(e,hl);for(let r=0,a=hl.length;r<a;r++){const l=hl[r];l.instanceId=o,l.object=this,t.push(l)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kd(new Float32Array(i*this.count),i,this.count,Pd,mi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const eo=new Xi,Ox=new Et(.5,.5),dl=new w;class ca{constructor(e=new As,t=new As,n=new As,i=new As,o=new As,r=new As){this.planes=[e,t,n,i,o,r]}set(e,t,n,i,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){const i=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],d=o[6],f=o[7],p=o[8],_=o[9],g=o[10],x=o[11],v=o[12],T=o[13],S=o[14],I=o[15];if(i[0].setComponents(c-r,f-h,x-p,I-v).normalize(),i[1].setComponents(c+r,f+h,x+p,I+v).normalize(),i[2].setComponents(c+a,f+u,x+_,I+T).normalize(),i[3].setComponents(c-a,f-u,x-_,I-T).normalize(),n)i[4].setComponents(l,d,g,S).normalize(),i[5].setComponents(c-l,f-d,x-g,I-S).normalize();else if(i[4].setComponents(c-l,f-d,x-g,I-S).normalize(),t===Ti)i[5].setComponents(c+l,f+d,x+g,I+S).normalize();else if(t===aa)i[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(e){eo.center.set(0,0,0);const t=Ox.distanceTo(e.center);return eo.radius=.7071067811865476+t,eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(dl.x=i.normal.x>0?e.max.x:e.min.x,dl.y=i.normal.y>0?e.max.y:e.min.y,dl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _f=new _t;class Hd{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const o=t[i];_f.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[i]===void 0&&(n[i]=new ca),n[i].setFromProjectionMatrix(_f,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ca),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Hd().copy(this)}}class om extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kl=new w,Gl=new w,vf=new _t,kr=new Kl,ul=new Xi,dh=new w,Mf=new w;class Vd extends hn{constructor(e=new Jt,t=new om){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,o=t.count;i<o;i++)kl.fromBufferAttribute(t,i-1),Gl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=kl.distanceTo(Gl);e.setAttribute("lineDistance",new Nt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=o,e.ray.intersectsSphere(ul)===!1)return;vf.copy(i).invert(),kr.copy(e.ray).applyMatrix4(vf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let _=f,g=p-1;_<g;_+=c){const x=h.getX(_),v=h.getX(_+1),T=fl(this,e,kr,l,x,v,_);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(f),x=fl(this,e,kr,l,_,g,p-1);x&&t.push(x)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let _=f,g=p-1;_<g;_+=c){const x=fl(this,e,kr,l,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){const _=fl(this,e,kr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function fl(s,e,t,n,i,o,r){const a=s.geometry.attributes.position;if(kl.fromBufferAttribute(a,i),Gl.fromBufferAttribute(a,o),t.distanceSqToSegment(kl,Gl,dh,Mf)>n)return;dh.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:Mf.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const yf=new w,Sf=new w;class Ux extends Vd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,o=t.count;i<o;i+=2)yf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yf.distanceTo(Sf);e.setAttribute("lineDistance",new Nt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fx extends Vd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $l extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bf=new _t,pd=new Kl,pl=new Xi,ml=new w;class Wd extends hn{constructor(e=new Jt,t=new $l){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(i),pl.radius+=o,e.ray.intersectsSphere(pl)===!1)return;bf.copy(i).invert(),pd.copy(e.ray).applyMatrix4(bf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,_=f;p<_;p++){const g=c.getX(p);ml.fromBufferAttribute(u,g),Tf(ml,g,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,_=f;p<_;p++)ml.fromBufferAttribute(u,p),Tf(ml,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Tf(s,e,t,n,i,o,r){const a=pd.distanceSqToPoint(s);if(a<t){const l=new w;pd.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class rm extends Ln{constructor(e=[],t=Jo,n,i,o,r,a,l,c,h){super(e,t,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qt extends Ln{constructor(e,t,n,i,o,r,a,l,c){super(e,t,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class er extends Ln{constructor(e,t,n=Hi,i,o,r,a=In,l=In,c,h=Us,u=1){if(h!==Us&&h!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class am extends er{constructor(e,t=Hi,n=Jo,i,o,r=In,a=In,l,c=Us){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,o,r,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lm extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Y extends Jt{constructor(e=1,t=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,o,4),p("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function p(_,g,x,v,T,S,I,R,m,y,L){const O=S/m,U=I/y,G=S/2,q=I/2,z=R/2,J=m+1,j=y+1;let ne=0,Se=0;const te=new w;for(let he=0;he<j;he++){const ve=he*U-q;for(let We=0;We<J;We++){const $e=We*O-G;te[_]=$e*v,te[g]=ve*T,te[x]=z,c.push(te.x,te.y,te.z),te[_]=0,te[g]=0,te[x]=R>0?1:-1,h.push(te.x,te.y,te.z),u.push(We/m),u.push(1-he/y),ne+=1}}for(let he=0;he<y;he++)for(let ve=0;ve<m;ve++){const We=d+ve+J*he,$e=d+ve+J*(he+1),de=d+(ve+1)+J*(he+1),Ce=d+(ve+1)+J*he;l.push(We,$e,Ce),l.push($e,de,Ce),Se+=6}a.addGroup(f,Se,L),f+=Se,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Y(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xd extends Jt{constructor(e=1,t=1,n=4,i=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+o,_=i+1,g=new w,x=new w;for(let v=0;v<=p;v++){let T=0,S=0,I=0,R=0;if(v<=n){const L=v/n,O=L*Math.PI/2;S=-h-e*Math.cos(O),I=e*Math.sin(O),R=-e*Math.cos(O),T=L*u}else if(v<=n+o){const L=(v-n)/o;S=-h+L*t,I=e,R=0,T=u+L*d}else{const L=(v-n-o)/n,O=L*Math.PI/2;S=h+e*Math.sin(O),I=e*Math.cos(O),R=e*Math.sin(O),T=u+d+L*u}const m=Math.max(0,Math.min(1,T/f));let y=0;v===0?y=.5/i:v===p&&(y=-.5/i);for(let L=0;L<=i;L++){const O=L/i,U=O*Math.PI*2,G=Math.sin(U),q=Math.cos(U);x.x=-I*q,x.y=S,x.z=I*G,a.push(x.x,x.y,x.z),g.set(-I*q,R,I*G),g.normalize(),l.push(g.x,g.y,g.z),c.push(O+y,m)}if(v>0){const L=(v-1)*_;for(let O=0;O<i;O++){const U=L+O,G=L+O+1,q=v*_+O,z=v*_+O+1;r.push(U,G,q),r.push(G,z,q)}}}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xd(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Hl extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new w,h=new Et;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nt extends Jt{constructor(e=1,t=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let p=0;const _=[],g=n/2;let x=0;v(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function v(){const S=new w,I=new w;let R=0;const m=(t-e)/n;for(let y=0;y<=o;y++){const L=[],O=y/o,U=O*(t-e)+e;for(let G=0;G<=i;G++){const q=G/i,z=q*l+a,J=Math.sin(z),j=Math.cos(z);I.x=U*J,I.y=-O*n+g,I.z=U*j,u.push(I.x,I.y,I.z),S.set(J,m,j).normalize(),d.push(S.x,S.y,S.z),f.push(q,1-O),L.push(p++)}_.push(L)}for(let y=0;y<i;y++)for(let L=0;L<o;L++){const O=_[L][y],U=_[L+1][y],G=_[L+1][y+1],q=_[L][y+1];(e>0||L!==0)&&(h.push(O,U,q),R+=3),(t>0||L!==o-1)&&(h.push(U,G,q),R+=3)}c.addGroup(x,R,0),x+=R}function T(S){const I=p,R=new Et,m=new w;let y=0;const L=S===!0?e:t,O=S===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,g*O,0),d.push(0,O,0),f.push(.5,.5),p++;const U=p;for(let G=0;G<=i;G++){const z=G/i*l+a,J=Math.cos(z),j=Math.sin(z);m.x=L*j,m.y=g*O,m.z=L*J,u.push(m.x,m.y,m.z),d.push(0,O,0),R.x=J*.5+.5,R.y=j*.5*O+.5,f.push(R.x,R.y),p++}for(let G=0;G<i;G++){const q=I+G,z=U+G;S===!0?h.push(z,z+1,q):h.push(z+1,z,q),y+=3}c.addGroup(x,y,S===!0?1:2),x+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _n extends nt{constructor(e=1,t=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new _n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jl extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(o.slice(),3)),this.setAttribute("uv",new Nt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const T=new w,S=new w,I=new w;for(let R=0;R<t.length;R+=3)f(t[R+0],T),f(t[R+1],S),f(t[R+2],I),l(T,S,I,v)}function l(v,T,S,I){const R=I+1,m=[];for(let y=0;y<=R;y++){m[y]=[];const L=v.clone().lerp(S,y/R),O=T.clone().lerp(S,y/R),U=R-y;for(let G=0;G<=U;G++)G===0&&y===R?m[y][G]=L:m[y][G]=L.clone().lerp(O,G/U)}for(let y=0;y<R;y++)for(let L=0;L<2*(R-y)-1;L++){const O=Math.floor(L/2);L%2===0?(d(m[y][O+1]),d(m[y+1][O]),d(m[y][O])):(d(m[y][O+1]),d(m[y+1][O+1]),d(m[y+1][O]))}}function c(v){const T=new w;for(let S=0;S<o.length;S+=3)T.x=o[S+0],T.y=o[S+1],T.z=o[S+2],T.normalize().multiplyScalar(v),o[S+0]=T.x,o[S+1]=T.y,o[S+2]=T.z}function h(){const v=new w;for(let T=0;T<o.length;T+=3){v.x=o[T+0],v.y=o[T+1],v.z=o[T+2];const S=g(v)/2/Math.PI+.5,I=x(v)/Math.PI+.5;r.push(S,1-I)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){const T=r[v+0],S=r[v+2],I=r[v+4],R=Math.max(T,S,I),m=Math.min(T,S,I);R>.9&&m<.1&&(T<.2&&(r[v+0]+=1),S<.2&&(r[v+2]+=1),I<.2&&(r[v+4]+=1))}}function d(v){o.push(v.x,v.y,v.z)}function f(v,T){const S=v*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function p(){const v=new w,T=new w,S=new w,I=new w,R=new Et,m=new Et,y=new Et;for(let L=0,O=0;L<o.length;L+=9,O+=6){v.set(o[L+0],o[L+1],o[L+2]),T.set(o[L+3],o[L+4],o[L+5]),S.set(o[L+6],o[L+7],o[L+8]),R.set(r[O+0],r[O+1]),m.set(r[O+2],r[O+3]),y.set(r[O+4],r[O+5]),I.copy(v).add(T).add(S).divideScalar(3);const U=g(I);_(R,O+0,v,U),_(m,O+2,T,U),_(y,O+4,S,U)}}function _(v,T,S,I){I<0&&v.x===1&&(r[T]=v.x-1),S.x===0&&S.z===0&&(r[T]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.vertices,e.indices,e.radius,e.detail)}}class Ql extends Jl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ql(e.radius,e.detail)}}class Bx{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=t||(r.isVector2?new Et:new w);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new w,i=[],o=[],r=[],a=new w,l=new _t;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new w)}o[0]=new w,r[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ft(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(Ft(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let p=1;p<=e;p++)o[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],o[p])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function Yd(){let s=0,e=0,t=0,n=0;function i(o,r,a,l){s=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+e*o+t*r+n*a}}}const wf=new w,Ef=new w,uh=new Yd,fh=new Yd,ph=new Yd;class mh extends Bx{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){const n=t,i=this.points,o=i.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(Ef.subVectors(i[0],i[1]).add(i[0]),c=Ef);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(wf.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=wf),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),uh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),fh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),ph.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ph.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(uh.calc(l),fh.calc(l),ph.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class as extends Jl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new as(e.radius,e.detail)}}class Ut extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],g=[];for(let x=0;x<h;x++){const v=x*d-r;for(let T=0;T<c;T++){const S=T*u-o;p.push(S,-v,0),_.push(0,0,1),g.push(T/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){const T=v+c*x,S=v+c*(x+1),I=v+1+c*(x+1),R=v+1+c*x;f.push(T,S,R),f.push(S,I,R)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.widthSegments,e.heightSegments)}}class jn extends Jt{constructor(e=.5,t=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new w,p=new Et;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const x=o+g/n*r;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let x=0;x<n;x++){const v=x+g,T=v,S=v+n+1,I=v+n+2,R=v+1;a.push(T,S,R),a.push(S,I,R)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pn extends Jt{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new w,d=new w,f=[],p=[],_=[],g=[];for(let x=0;x<=n;x++){const v=[],T=x/n,S=r+T*a,I=e*Math.cos(S),R=Math.sqrt(e*e-I*I);let m=0;x===0&&r===0?m=.5/t:x===n&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){const L=y/t,O=i+L*o;u.x=-R*Math.cos(O),u.y=I,u.z=R*Math.sin(O),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(L+m,1-T),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){const T=h[x][v+1],S=h[x][v],I=h[x+1][v],R=h[x+1][v+1];(x!==0||r>0)&&f.push(T,S,R),(x!==n-1||l<Math.PI)&&f.push(S,I,R)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class An extends Jt{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new w,f=new w,p=new w;for(let _=0;_<=n;_++){const g=r+_/n*a;for(let x=0;x<=i;x++){const v=x/i*o;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const x=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,T=(i+1)*(_-1)+g,S=(i+1)*_+g;l.push(x,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function tr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Af(i))i.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Af(i[0])){const o=[];for(let r=0,a=i.length;r<a;r++)o[r]=i[r].clone();e[t][n]=o}else e[t][n]=i.slice();else e[t][n]=i}}return e}function qn(s){const e={};for(let t=0;t<s.length;t++){const n=tr(s[t]);for(const i in n)e[i]=n[i]}return e}function Af(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cm(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}const hm={clone:tr,merge:qn};var kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bs extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(i.value);break;case"v3":this.uniforms[n].value=new w().fromArray(i.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hx extends Bs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xe extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class li extends xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Vx extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wx extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Rs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Zr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Xx(s){function e(i,o){return s[i]-s[o]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rf(s,e,t){const n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){const a=t[o]*e;for(let l=0;l!==e;++l)i[r++]=s[a+l]}return i}function Yx(s,e,t,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push(...r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=s[i++];while(o!==void 0)}class ir{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],o=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=o)){const a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=t[--n-1],e>=o)break t}r=n,n=0;break n}break e}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i;for(let r=0;r!==i;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class qx extends ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(e,t,n){const i=this.parameterPositions;let o=e-2,r=e+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ko:o=e,a=2*t-n;break;case Ul:o=i.length-2,a=t+i[o]-i[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ko:r=e,l=2*n-t;break;case Ul:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,x=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let I=0;I!==a;++I)o[I]=x*r[h+I]+v*r[c+I]+T*r[l+I]+S*r[u+I];return o}}class dm extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}}class Zx extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Kx extends ir{interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(i-t),_=1-p;for(let g=0;g!==a;++g)o[g]=r[c+g]*_+r[l+g]*p;return o}const d=a*2,f=e-1;for(let p=0;p!==a;++p){const _=r[c+p],g=r[l+p],x=f*d+p*2,v=u[x],T=u[x+1],S=e*d+p*2,I=h[S],R=h[S+1],m=Jx(n,t,v,I,i);o[p]=um(m,_,T,R,g)}return o}}function um(s,e,t,n,i){const o=1-s;return o*o*o*e+3*o*o*s*t+3*o*s*s*n+s*s*s*i}function $x(s,e,t,n,i){const o=1-s;return 3*o*o*(t-e)+6*o*s*(n-t)+3*s*s*(i-n)}function Jx(s,e,t,n,i){let o=(s-e)/(i-e);for(let r=0;r<8;r++){const a=um(o,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=$x(o,e,t,n,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}class wi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Zr(e.settings)&&(n.settings={inTangents:Rs(e.settings.inTangents,Array),outTangents:Rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Kx(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case Xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Zr(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Zr(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let o=0,r=i-1;for(;o!==i&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,o=n.length;o===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){xt("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Yg(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gc,o=e.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Zr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Cf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Pf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=ra;class sr extends wi{constructor(e,t,n){super(e,t,n)}}sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=oa;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;class fm extends wi{constructor(e,t,n,i){super(e,t,n,i)}}fm.prototype.ValueTypeName="color";class ha extends wi{constructor(e,t,n,i){super(e,t,n,i)}}ha.prototype.ValueTypeName="number";class Qx extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(o,0,r,c-a,r,c,l);return o}}class da extends wi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qx(this.times,this.values,this.getValueSize(),e)}}da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends wi{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=oa;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class Vl extends wi{constructor(e,t,n,i){super(e,t,n,i)}}Vl.prototype.ValueTypeName="vector";class md{constructor(e="",t=-1,n=[],i=Dd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(e_(n[r]).scale(i));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o.userData=JSON.parse(e.userData||"{}"),o}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let o=0,r=n.length;o!==r;++o)t.push(wi.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=Xx(l);l=Rf(l,1,h),c=Rf(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new ha(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(o);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function jx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ha;case"vector":case"vector2":case"vector3":case"vector4":return Vl;case"color":return fm;case"quaternion":return da;case"bool":case"boolean":return sr;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function e_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jx(s.type);if(s.times===void 0){const n=[],i=[];Yx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Zr(s.settings)&&(t.settings={inTangents:Rs(s.settings.inTangents,Float32Array),outTangents:Rs(s.settings.outTangents,Float32Array)}),t}const ls={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(If(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!If(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function If(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class t_{constructor(e,t,n){const i=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const n_=new t_;class ao{constructor(e){this.manager=e!==void 0?e:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,o){n.load(e,i,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ao.DEFAULT_MATERIAL_NAME="__DEFAULT";const ts={};class i_ extends Error{constructor(e,t){super(e),this.response=t}}class Wl extends ao{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=ls.get(`file:${e}`);if(o!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:i});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ts[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const g=new ReadableStream({start(x){v();function v(){u.read().then(({done:T,value:S})=>{if(T)x.close();else{_+=S.byteLength;const I=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let R=0,m=h.length;R<m;R++){const y=h[R];y.onProgress&&y.onProgress(I)}x.enqueue(S),v()}},T=>{x.error(T)})}}});return new Response(g)}else throw new i_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ls.add(`file:${e}`,c);const h=ts[e];delete ts[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Co=new WeakMap;class s_ extends ao{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ls.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let u=Co.get(r);u===void 0&&(u=[],Co.set(r,u)),u.push({onLoad:t,onError:i})}return r}const a=la("img");function l(){h(),t&&t(this);const u=Co.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Co.delete(this),o.manager.itemEnd(e)}function c(u){h(),i&&i(u),ls.remove(`image:${e}`);const d=Co.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}Co.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ls.add(`image:${e}`,a),o.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class o_ extends ao{constructor(e){super(e)}load(e,t,n,i){const o=new Ln,r=new s_(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,i),o}}class jl extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class r_ extends jl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gh=new _t,Lf=new w,Nf=new w;class qd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=i?i.z/o.x:1,a=i?i.w/o.y:1,l=i?i.x/o.x:0,c=i?i.y/o.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gl=new w,xl=new xi,Ii=new w;class pm extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gl,xl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gl,xl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ts=new w,Df=new Et,Of=new Et;class ei extends pm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Of),t.subVectors(Of,Df)}setViewOffset(e,t,n,i,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class a_ extends qd{constructor(){super(new ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=jo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(n!==t.fov||i!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=i,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class l_ extends jl{constructor(e,t,n=0,i=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new a_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class c_ extends qd{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}}class h_ extends jl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new c_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zd extends pm{constructor(e=-1,t=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class d_ extends qd{constructor(){super(new Zd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gd extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new d_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Os{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const xh=new WeakMap;class u_ extends ao{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&it("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&it("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ls.get(`image-bitmap:${e}`);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{xh.has(r)===!0?(i&&i(xh.get(r)),o.manager.itemError(e),o.manager.itemEnd(e)):(t&&t(c),o.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(`image-bitmap:${e}`,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){i&&i(c),xh.set(l,c),ls.remove(`image-bitmap:${e}`),o.manager.itemError(e),o.manager.itemEnd(e)});ls.add(`image-bitmap:${e}`,l),o.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Po=-90,Io=1;class xd extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ei(Po,Io,e,t);i.layers=this.layers,this.add(i);const o=new ei(Po,Io,e,t);o.layers=this.layers,this.add(o);const r=new ei(Po,Io,e,t);r.layers=this.layers,this.add(r);const a=new ei(Po,Io,e,t);a.layers=this.layers,this.add(a);const l=new ei(Po,Io,e,t);l.layers=this.layers,this.add(l);const c=new ei(Po,Io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class f_ extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class p_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,o,r;switch(t){case"quaternion":i=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,o=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[o+a]=n[a];r=t}else{r+=t;const a=t/r;this._mixBufferRegion(n,o,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-o,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let o=n,r=i;o!==r;++o)t[o]=t[i+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,o){if(i>=.5)for(let r=0;r!==o;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){xi.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,o){const r=this._workIndex*o;xi.multiplyQuaternionsFlat(e,r,e,t,e,n),xi.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,o){const r=1-i;for(let a=0;a!==o;++a){const l=t+a;e[l]=e[l]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,o){for(let r=0;r!==o;++r){const a=t+r;e[a]=e[a]+e[n+r]*i}}}const Kd="\\[\\]\\.:\\/",m_=new RegExp("["+Kd+"]","g"),$d="[^"+Kd+"]",g_="[^"+Kd.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",$d),__=/(WCOD+)?/.source.replace("WCOD",g_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$d),M_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$d),y_=new RegExp("^"+x_+__+v_+M_+"$"),S_=["material","materials","bones","map"];class b_{constructor(e,t,n){const i=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class tn{constructor(e,t,n){this.path=t,this.parsedPath=n||tn.parseTrackName(t),this.node=tn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new tn.Composite(e,t,n):new tn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m_,"")}static parseTrackName(e){const t=y_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const o=n.nodeName.substring(i+1);S_.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let o=t.propertyIndex;if(e||(e=tn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}tn.Composite=b_;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class T_{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const o=t.tracks,r=o.length,a=new Array(r),l={endingStart:zo,endingEnd:zo};for(let c=0;c!==r;++c){const h=o[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ng,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,o=e._clip.duration,r=o/i,a=i/o;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,o=i.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=o,l[1]=o+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const o=this._startTime;if(o!==null){const l=(e-o)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Og:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case Dd:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,o=this._loopCount;const r=n===Dg;if(e===0)return o===-1?i:r&&(o&1)===1?t-i:i;if(n===Lg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(o===-1&&(e>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,o+=Math.abs(a);const l=this.repetitions-o;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=o,this.time=i;if(r&&(o&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ko,i.endingEnd=ko):(e?i.endingStart=this.zeroSlopeAtStart?ko:zo:i.endingStart=Ul,t?i.endingEnd=this.zeroSlopeAtEnd?ko:zo:i.endingEnd=Ul)}_scheduleFading(e,t,n){const i=this._mixer,o=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=o,l[0]=t,a[1]=o+e,l[1]=n,this}}const w_=new Float32Array(1);class E_ extends ks{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,o=i.length,r=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==o;++u){const d=i[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,r[u]=p;else{if(p=r[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new p_(tn.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,o=this._actionsByClip[i];this._bindAction(e,o&&o.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const o=t[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const o=t[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,o=this._actionsByClip;let r=o[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,o[t]=r;else{const a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const o=e._clip.uuid,r=this._actionsByClip,a=r[o],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[o],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const o=t[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,o=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=o.length,o.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[o],Object.keys(a).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new dm(new Float32Array(2),new Float32Array(2),1,w_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,o=t[i];e.__cacheIndex=i,t[i]=e,o.__cacheIndex=n,t[n]=o}clipAction(e,t,n){const i=t||this._root,o=i.uuid;let r=typeof e=="string"?md.findByName(i,e):e;const a=r!==null?r.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Dd),l!==void 0){const u=l.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new T_(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,o),h}existingAction(e,t){const n=t||this._root,i=n.uuid,o=typeof e=="string"?md.findByName(n,e):e,r=o?o.uuid:e,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,o=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,o,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,o=i[n];if(o!==void 0){const r=o.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,o=i[t];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Uf(s,e,t,n){const i=A_(n);switch(t){case Hp:return s*e;case Pd:return s*e/i.components*i.byteLength;case Id:return s*e/i.components*i.byteLength;case oo:return s*e*2/i.components*i.byteLength;case Ld:return s*e*2/i.components*i.byteLength;case Vp:return s*e*3/i.components*i.byteLength;case bi:return s*e*4/i.components*i.byteLength;case Nd:return s*e*4/i.components*i.byteLength;case wl:case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Al:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fh:case zh:return Math.max(s,16)*Math.max(e,8)/4;case Uh:case Bh:return Math.max(s,8)*Math.max(e,8)/2;case kh:case Gh:case Vh:case Wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hh:case Dl:case Xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $h:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case rd:case ad:case ld:return Math.ceil(s/4)*Math.ceil(e/4)*16;case cd:case hd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ol:case dd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A_(s){switch(s){case ri:case Bp:return{byteLength:1,components:1};case sa:case zp:case Vi:return{byteLength:2,components:1};case Rd:case Cd:return{byteLength:2,components:4};case Hi:case Ad:case mi:return{byteLength:4,components:1};case kp:case Gp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wd}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mm(){let s=null,e=!1,t=null,n=null;function i(o,r){n=s.requestAnimationFrame(i),t(o,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function R_(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,I_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Q_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Mv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ev=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Av=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_M=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,SM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,OM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,UM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,FM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,GM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,VM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,KM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$M=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ny=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,iy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ry=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lt={alphahash_fragment:C_,alphahash_pars_fragment:P_,alphamap_fragment:I_,alphamap_pars_fragment:L_,alphatest_fragment:N_,alphatest_pars_fragment:D_,aomap_fragment:O_,aomap_pars_fragment:U_,batching_pars_vertex:F_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:k_,bsdfs:G_,iridescence_fragment:H_,bumpmap_pars_fragment:V_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:Y_,clipping_planes_vertex:q_,color_fragment:Z_,color_pars_fragment:K_,color_pars_vertex:$_,color_vertex:J_,common:Q_,defaultnormal_vertex:j_,displacementmap_pars_vertex:ev,displacementmap_vertex:tv,emissivemap_fragment:nv,emissivemap_pars_fragment:iv,colorspace_fragment:sv,colorspace_pars_fragment:ov,envmap_fragment:rv,envmap_common_pars_fragment:av,envmap_pars_fragment:lv,envmap_pars_vertex:cv,envmap_physical_pars_fragment:Mv,envmap_vertex:hv,fog_vertex:dv,fog_pars_vertex:uv,fog_fragment:fv,fog_pars_fragment:pv,gradientmap_pars_fragment:mv,lightmap_pars_fragment:gv,lights_lambert_fragment:xv,lights_lambert_pars_fragment:_v,lights_pars_begin:vv,lights_toon_fragment:yv,lights_toon_pars_fragment:Sv,lights_phong_fragment:bv,lights_phong_pars_fragment:Tv,lights_physical_fragment:wv,lights_physical_pars_fragment:Ev,lights_fragment_begin:Av,lights_fragment_maps:Rv,lights_fragment_end:Cv,lightprobes_pars_fragment:Pv,logdepthbuf_fragment:Iv,logdepthbuf_pars_fragment:Lv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Dv,map_fragment:Ov,map_pars_fragment:Uv,map_particle_fragment:Fv,map_particle_pars_fragment:Bv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Gv,morphcolor_vertex:Hv,morphnormal_vertex:Vv,morphtarget_pars_vertex:Wv,morphtarget_vertex:Xv,normal_fragment_begin:Yv,normal_fragment_maps:qv,normal_pars_fragment:Zv,normal_pars_vertex:Kv,normal_vertex:$v,normalmap_pars_fragment:Jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:eM,iridescence_pars_fragment:tM,opaque_fragment:nM,packing:iM,premultiplied_alpha_fragment:sM,project_vertex:oM,dithering_fragment:rM,dithering_pars_fragment:aM,roughnessmap_fragment:lM,roughnessmap_pars_fragment:cM,shadowmap_pars_fragment:hM,shadowmap_pars_vertex:dM,shadowmap_vertex:uM,shadowmask_pars_fragment:fM,skinbase_vertex:pM,skinning_pars_vertex:mM,skinning_vertex:gM,skinnormal_vertex:xM,specularmap_fragment:_M,specularmap_pars_fragment:vM,tonemapping_fragment:MM,tonemapping_pars_fragment:yM,transmission_fragment:SM,transmission_pars_fragment:bM,uv_pars_fragment:TM,uv_pars_vertex:wM,uv_vertex:EM,worldpos_vertex:AM,background_vert:RM,background_frag:CM,backgroundCube_vert:PM,backgroundCube_frag:IM,cube_vert:LM,cube_frag:NM,depth_vert:DM,depth_frag:OM,distance_vert:UM,distance_frag:FM,equirect_vert:BM,equirect_frag:zM,linedashed_vert:kM,linedashed_frag:GM,meshbasic_vert:HM,meshbasic_frag:VM,meshlambert_vert:WM,meshlambert_frag:XM,meshmatcap_vert:YM,meshmatcap_frag:qM,meshnormal_vert:ZM,meshnormal_frag:KM,meshphong_vert:$M,meshphong_frag:JM,meshphysical_vert:QM,meshphysical_frag:jM,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:oy,sprite_vert:ry,sprite_frag:ay},He={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Di={basic:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:qn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:qn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ht(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:qn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:qn([He.points,He.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:qn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:qn([He.common,He.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:qn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:qn([He.sprite,He.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:qn([He.common,He.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:qn([He.lights,He.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Di.physical={uniforms:qn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const _l={r:0,b:0,g:0},ly=new _t,gm=new bt;gm.set(-1,0,0,0,1,0,0,0,1);function cy(s,e,t,n,i,o){const r=new ht(0);let a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const S=v.backgroundBlurriness>0;T=e.get(T,S)}return T}function p(v){let T=!1;const S=f(v);S===null?g(r,a):S&&S.isColor&&(g(S,1),T=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,T){const S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new P(new Y(1,1,1),new Bs({name:"BackgroundCubeMaterial",uniforms:tr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,R,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=kt.getTransfer(S.colorSpace)!==nn,(h!==S||u!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new P(new Ut(2,2),new Bs({name:"BackgroundMaterial",uniforms:tr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=kt.getTransfer(S.colorSpace)!==nn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,T){v.getRGB(_l,cm(s)),t.buffers.color.setClear(_l.r,_l.g,_l.b,T,o)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,T=1){r.set(v),a=T,g(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(r,a)},render:p,addToRenderList:_,dispose:x}}function hy(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(U,G,q,z,J){let j=!1;const ne=u(U,z,q,G);o!==ne&&(o=ne,c(o.object)),j=f(U,z,q,J),j&&p(U,z,q,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,S(U,G,q,z),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,G,q,z){const J=z.wireframe===!0;let j=n[G.id];j===void 0&&(j={},n[G.id]=j);const ne=U.isInstancedMesh===!0?U.id:0;let Se=j[ne];Se===void 0&&(Se={},j[ne]=Se);let te=Se[q.id];te===void 0&&(te={},Se[q.id]=te);let he=te[J];return he===void 0&&(he=d(l()),te[J]=he),he}function d(U){const G=[],q=[],z=[];for(let J=0;J<t;J++)G[J]=0,q[J]=0,z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:q,attributeDivisors:z,object:U,attributes:{},index:null}}function f(U,G,q,z){const J=o.attributes,j=G.attributes;let ne=0;const Se=q.getAttributes();for(const te in Se)if(Se[te].location>=0){const ve=J[te];let We=j[te];if(We===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(We=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(We=U.instanceColor)),ve===void 0||ve.attribute!==We||We&&ve.data!==We.data)return!0;ne++}return o.attributesNum!==ne||o.index!==z}function p(U,G,q,z){const J={},j=G.attributes;let ne=0;const Se=q.getAttributes();for(const te in Se)if(Se[te].location>=0){let ve=j[te];ve===void 0&&(te==="instanceMatrix"&&U.instanceMatrix&&(ve=U.instanceMatrix),te==="instanceColor"&&U.instanceColor&&(ve=U.instanceColor));const We={};We.attribute=ve,ve&&ve.data&&(We.data=ve.data),J[te]=We,ne++}o.attributes=J,o.attributesNum=ne,o.index=z}function _(){const U=o.newAttributes;for(let G=0,q=U.length;G<q;G++)U[G]=0}function g(U){x(U,0)}function x(U,G){const q=o.newAttributes,z=o.enabledAttributes,J=o.attributeDivisors;q[U]=1,z[U]===0&&(s.enableVertexAttribArray(U),z[U]=1),J[U]!==G&&(s.vertexAttribDivisor(U,G),J[U]=G)}function v(){const U=o.newAttributes,G=o.enabledAttributes;for(let q=0,z=G.length;q<z;q++)G[q]!==U[q]&&(s.disableVertexAttribArray(q),G[q]=0)}function T(U,G,q,z,J,j,ne){ne===!0?s.vertexAttribIPointer(U,G,q,J,j):s.vertexAttribPointer(U,G,q,z,J,j)}function S(U,G,q,z){_();const J=z.attributes,j=q.getAttributes(),ne=G.defaultAttributeValues;for(const Se in j){const te=j[Se];if(te.location>=0){let he=J[Se];if(he===void 0&&(Se==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),Se==="instanceColor"&&U.instanceColor&&(he=U.instanceColor)),he!==void 0){const ve=he.normalized,We=he.itemSize,$e=e.get(he);if($e===void 0)continue;const de=$e.buffer,Ce=$e.type,Ve=$e.bytesPerElement,Qe=Ce===s.INT||Ce===s.UNSIGNED_INT||he.gpuType===Ad;if(he.isInterleavedBufferAttribute){const Ie=he.data,st=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,Pt=he.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let Oe=0;Oe<te.locationSize;Oe++)x(te.location+Oe,Ie.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let Oe=0;Oe<te.locationSize;Oe++)g(te.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,de);for(let Oe=0;Oe<te.locationSize;Oe++)T(te.location+Oe,We/te.locationSize,Ce,ve,st*Ve,(Pt+We/te.locationSize*Oe)*Ve,Qe)}else{if(he.isInstancedBufferAttribute){for(let Ie=0;Ie<te.locationSize;Ie++)x(te.location+Ie,he.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ie=0;Ie<te.locationSize;Ie++)g(te.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,de);for(let Ie=0;Ie<te.locationSize;Ie++)T(te.location+Ie,We/te.locationSize,Ce,ve,We*Ve,We/te.locationSize*Ie*Ve,Qe)}}else if(ne!==void 0){const ve=ne[Se];if(ve!==void 0)switch(ve.length){case 2:s.vertexAttrib2fv(te.location,ve);break;case 3:s.vertexAttrib3fv(te.location,ve);break;case 4:s.vertexAttrib4fv(te.location,ve);break;default:s.vertexAttrib1fv(te.location,ve)}}}}v()}function I(){L();for(const U in n){const G=n[U];for(const q in G){const z=G[q];for(const J in z){const j=z[J];for(const ne in j)h(j[ne].object),delete j[ne];delete z[J]}}delete n[U]}}function R(U){if(n[U.id]===void 0)return;const G=n[U.id];for(const q in G){const z=G[q];for(const J in z){const j=z[J];for(const ne in j)h(j[ne].object),delete j[ne];delete z[J]}}delete n[U.id]}function m(U){for(const G in n){const q=n[G];for(const z in q){const J=q[z];if(J[U.id]===void 0)continue;const j=J[U.id];for(const ne in j)h(j[ne].object),delete j[ne];delete J[U.id]}}}function y(U){for(const G in n){const q=n[G],z=U.isInstancedMesh===!0?U.id:0,J=q[z];if(J!==void 0){for(const j in J){const ne=J[j];for(const Se in ne)h(ne[Se].object),delete ne[Se];delete J[j]}delete q[z],Object.keys(q).length===0&&delete n[G]}}}function L(){O(),r=!0,o!==i&&(o=i,c(o.object))}function O(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:O,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function dy(s,e,t){let n;function i(l){n=l}function o(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function uy(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(m){return!(m!==bi&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const y=m===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ri&&m!==mi&&!y&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:I,samples:R}}function fy(s){const e=this;let t=null,n=0,i=!1,o=!1;const r=new As,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||o&&!g)o?h(null):c();else{const v=o?0:n,T=v*4;let S=x.clippingState||null;l.value=S,S=h(p,d,T,f);for(let I=0;I!==T;++I)S[I]=t[I];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const x=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let T=0,S=f;T!==_;++T,S+=4)r.copy(u[T]).applyMatrix4(v,a),r.normal.toArray(g,S),g[S+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class Jd extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new rm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Y(5,5,5),o=new Bs({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Wo});o.uniforms.tEquirect.value=t;const r=new P(i,o),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Vn),new xd(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(o)}}const Ff=256,py=3,my=20,xm=256,_m=16,gy=3,xy=new w,_y=new ht;class ua{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xd(1,10,null),this._boxMesh=new P(new Y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,o={}){const{size:r=256,position:a=xy}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(_y));const g=new xd(n,i,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ff,$p(e))}_fromTexture(e,t){e.mapping===Jo||e.mapping===ia?this._setSize(e.image.length===0?Ff:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Bf(e,!1,!1),n=Math.log2(e)-py;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,o=this._cubeCamera;i.material=n,o.renderTarget=e,o.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Jo||e.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vy(),this._integrationMaterial=My());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/_m);for(let r=0;r<=n;r++){const a=ua.lodToRoughness(r,n);if(r>n-gy)o.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yy());const n=this._blurMaterial,i=n.uniforms,o=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=o.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(o,0,n)}}function Bf(s,e,t){return new Jd(s,{minFilter:Bi,generateMipmaps:e,type:Vi,colorSpace:ti,depthBuffer:t})}function fa(s,e,t){return new Bs({name:s,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:$n,blending:Wo,depthTest:!1,depthWrite:!1})}function vy(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function My(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_m}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yy(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${my}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zf(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kf(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sy(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===zc||f===kc)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new Jd(p.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===zc||f===kc,_=f===Jo||f===ia;if(p||_){let g=t.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ua(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ua(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===zc?d.mapping=Jo:f===kc&&(d.mapping=ia),d}function l(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function by(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Xo("WebGLRenderer: "+n+" extension not supported."),i}}}function Ty(s,e,t,n){const i={},o=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],r.unregister(p);const _=o.get(p);_&&(e.remove(_),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const g in _)e.update(_[g],s.ARRAY_BUFFER)}function u(p){const _=p.index,g=p.attributes.position;let x=0;if(g===void 0)return;const v=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?nm:tm,S=new T(Math.ceil(v/3)*6,1),I=S.array;if(_!==null){const m=_.array;x=_.version;for(let y=0,L=0;y<v;y+=3){const O=m[y+0],U=m[y+1],G=m[y+2];I[L++]=O,I[L++]=U,I[L++]=U,I[L++]=G,I[L++]=G,I[L++]=O}}else{x=g.version;for(let m=0,y=0;m<v;m+=3){const L=m+0,O=m+1,U=m+2;I[y++]=L,I[y++]=O,I[y++]=O,I[y++]=U,I[y++]=U,I[y++]=L}}S.version=x;const R=o.get(p);R&&e.remove(R),o.set(p,S)}function d(p){const _=o.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return o.get(p)}function f(){for(const p in i){const _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function wy(s,e,t){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,o,u*r),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,o,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ey(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=a*(o/3);break;case s.LINES:t.lines+=a*(o/2);break;case s.LINE_STRIP:t.lines+=a*(o-1);break;case s.LINE_LOOP:t.lines+=a*o;break;case s.POINTS:t.points+=a*o;break;default:xt("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ay(s,e,t){const n=new WeakMap,i=new sn;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let L=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let S=a.attributes.position.count*T,I=1;S>e.maxTextureSize&&(I=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const R=new Float32Array(S*I*4*u),m=new Jp(R,S,I,u);m.type=mi,m.needsUpdate=!0;const y=T*4;for(let O=0;O<u;O++){const U=g[O],G=x[O],q=v[O],z=S*I*4*O;for(let J=0;J<U.count;J++){const j=J*y;f===!0&&(i.fromBufferAttribute(U,J),R[z+j+0]=i.x,R[z+j+1]=i.y,R[z+j+2]=i.z,R[z+j+3]=0),p===!0&&(i.fromBufferAttribute(G,J),R[z+j+4]=i.x,R[z+j+5]=i.y,R[z+j+6]=i.z,R[z+j+7]=0),_===!0&&(i.fromBufferAttribute(q,J),R[z+j+8]=i.x,R[z+j+9]=i.y,R[z+j+10]=i.z,R[z+j+11]=q.itemSize===4?i.w:1)}}d={count:u,texture:m,size:new Et(S,I)},n.set(a,d),a.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function Ry(s,e,t,n,i){let o=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=e.get(c,u);if(o.get(d)!==h&&(e.update(d),o.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==h&&(f.update(),o.set(f,h))}return d}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}const Cy={[Pp]:"LINEAR_TONE_MAPPING",[Ip]:"REINHARD_TONE_MAPPING",[Lp]:"CINEON_TONE_MAPPING",[Ed]:"ACES_FILMIC_TONE_MAPPING",[Dp]:"AGX_TONE_MAPPING",[Op]:"NEUTRAL_TONE_MAPPING",[Np]:"CUSTOM_TONE_MAPPING"};function Py(s,e,t,n,i,o){const r=new zi(e,t,{type:s,depthBuffer:i,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Jt;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const u=new Hx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new P(h,u),f=new Zd(-1,1,1,-1,0,1);let p=null,_=null,g=!1,x,v=null,T=[],S=!1;this.setSize=function(I,R){r.setSize(I,R),a!==null&&a.setSize(I,R),l!==null&&l.setSize(I,R);for(let m=0;m<T.length;m++){const y=T[m];y.setSize&&y.setSize(I,R)}},this.setEffects=function(I){T=I,S=T.length>0&&T[0].isRenderPass===!0;const R=r.width,m=r.height;T.length>0&&a===null&&(a=new zi(R,m,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new zi(R,m,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&T.some(L=>L.needsDepthTexture===!0);y!==(r.depthTexture!==null)&&(y===!0&&c===null&&(c=new er(R,m),o===!0&&(c.format=Ns,c.type=Qo)),r.dispose(),r.depthTexture=y?c:null,r.resolveDepthBuffer=y,r.storeMultisampledDepthBuffer=y);for(let L=0;L<T.length;L++){const O=T[L];O.setSize&&O.setSize(R,m),y&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(I,R){if(g||I.toneMapping===cs&&T.length===0)return!1;if(v=R,R!==null){const m=R.width,y=R.height;(r.width!==m||r.height!==y)&&this.setSize(m,y)}return S===!1&&I.setRenderTarget(r),x=I.toneMapping,I.toneMapping=cs,!0},this.hasRenderPass=function(){return S},this.end=function(I,R){I.toneMapping=x,g=!0;let m=r,y=a;for(let L=0;L<T.length;L++){const O=T[L];O.enabled!==!1&&(O.render(I,y,m,R),O.needsSwap!==!1&&(m=y,y=y===a?l:a))}if(p!==I.outputColorSpace||_!==I.toneMapping){p=I.outputColorSpace,_=I.toneMapping,u.defines={},kt.getTransfer(p)===nn&&(u.defines.SRGB_TRANSFER="");const L=Cy[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,I.setRenderTarget(v),I.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const vm=new Ln,Mm=new er(1,1),ym=new am(1),Sm=new Jp,bm=new gx,Tm=new rm,Gf=[],Hf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function rr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let o=Gf[i];if(o===void 0&&(o=new Float32Array(i),Gf[i]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,s[r].toArray(o,a)}return o}function Nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ec(s,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Iy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ly(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2fv(this.addr,e),Dn(t,e)}}function Ny(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;s.uniform3fv(this.addr,e),Dn(t,e)}}function Dy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4fv(this.addr,e),Dn(t,e)}}function Oy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Nn(t,n))return;Xf.set(n),s.uniformMatrix2fv(this.addr,!1,Xf),Dn(t,n)}}function Uy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Nn(t,n))return;Wf.set(n),s.uniformMatrix3fv(this.addr,!1,Wf),Dn(t,n)}}function Fy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Nn(t,n))return;Vf.set(n),s.uniformMatrix4fv(this.addr,!1,Vf),Dn(t,n)}}function By(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2iv(this.addr,e),Dn(t,e)}}function ky(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;s.uniform3iv(this.addr,e),Dn(t,e)}}function Gy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4iv(this.addr,e),Dn(t,e)}}function Hy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Vy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;s.uniform2uiv(this.addr,e),Dn(t,e)}}function Wy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;s.uniform3uiv(this.addr,e),Dn(t,e)}}function Xy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;s.uniform4uiv(this.addr,e),Dn(t,e)}}function tc(s){return s.version===0&&(s.compareFunction=qp,s.needsUpdate=!0),s}function Yy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?o=tc(Mm):o=vm,t.setTexture2D(e||o,i)}function qy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bm,i)}function Zy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=tc(ym):o=Tm,t.setTextureCube(e||o,i)}function Ky(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sm,i)}function $y(s){switch(s){case 5126:return Iy;case 35664:return Ly;case 35665:return Ny;case 35666:return Dy;case 35674:return Oy;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return ky;case 35669:case 35673:return Gy;case 5125:return Hy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Ky}}function Jy(s,e){s.uniform1fv(this.addr,e)}function Qy(s,e){const t=rr(e,this.size,2);s.uniform2fv(this.addr,t)}function jy(s,e){const t=rr(e,this.size,3);s.uniform3fv(this.addr,t)}function eS(s,e){const t=rr(e,this.size,4);s.uniform4fv(this.addr,t)}function tS(s,e){const t=rr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nS(s,e){const t=rr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iS(s,e){const t=rr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sS(s,e){s.uniform1iv(this.addr,e)}function oS(s,e){s.uniform2iv(this.addr,e)}function rS(s,e){s.uniform3iv(this.addr,e)}function aS(s,e){s.uniform4iv(this.addr,e)}function lS(s,e){s.uniform1uiv(this.addr,e)}function cS(s,e){s.uniform2uiv(this.addr,e)}function hS(s,e){s.uniform3uiv(this.addr,e)}function dS(s,e){s.uniform4uiv(this.addr,e)}function uS(s,e,t){const n=this.cache,i=e.length,o=ec(t,i);Nn(n,o)||(s.uniform1iv(this.addr,o),Dn(n,o));let r;this.type===s.SAMPLER_2D_SHADOW?r=tc(Mm):r=vm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||r,o[a])}function fS(s,e,t){const n=this.cache,i=e.length,o=ec(t,i);Nn(n,o)||(s.uniform1iv(this.addr,o),Dn(n,o));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||bm,o[r])}function pS(s,e,t){const n=this.cache,i=e.length,o=ec(t,i);Nn(n,o)||(s.uniform1iv(this.addr,o),Dn(n,o));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tc(ym):r=Tm;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||r,o[a])}function mS(s,e,t){const n=this.cache,i=e.length,o=ec(t,i);Nn(n,o)||(s.uniform1iv(this.addr,o),Dn(n,o));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Sm,o[r])}function gS(s){switch(s){case 5126:return Jy;case 35664:return Qy;case 35665:return jy;case 35666:return eS;case 35674:return tS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return oS;case 35668:case 35672:return rS;case 35669:case 35673:return aS;case 5125:return lS;case 36294:return cS;case 36295:return hS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}class xS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$y(t.type)}}class _S{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gS(t.type)}}class vS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(e,t[a.id],n)}}}const _h=/(\w+)(\])?(\[|\.)?/g;function Yf(s,e){s.seq.push(e),s.map[e.id]=e}function MS(s,e,t){const n=s.name,i=n.length;for(_h.lastIndex=0;;){const o=_h.exec(n),r=_h.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Yf(t,c===void 0?new xS(a,s,e):new _S(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new vS(a),Yf(t,u)),t=u}}}class Cl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);MS(a,l,this)}const i=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):o.push(r);i.length>0&&(this.seq=i.concat(o))}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function qf(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const yS=37297;let SS=0;function bS(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Zf=new bt;function TS(s){kt._getMatrix(Zf,kt.workingColorSpace,s);const e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(s)){case Fl:return[e,"LinearTransferOETF"];case nn:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Kf(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+bS(s.getShaderSource(e),a)}else return o}function wS(s,e){const t=TS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ES={[Pp]:"Linear",[Ip]:"Reinhard",[Lp]:"Cineon",[Ed]:"ACESFilmic",[Dp]:"AgX",[Op]:"Neutral",[Np]:"Custom"};function AS(s,e){const t=ES[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vl=new w;function RS(){kt.getLuminanceCoefficients(vl);const s=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function PS(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IS(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(e,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:s.getAttribLocation(e,r),locationSize:a}}return t}function Kr(s){return s!==""}function $f(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const LS=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(s){return s.replace(LS,NS)}function NS(s,e){const t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}const DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(s){return s.replace(DS,OS)}function OS(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function jf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const US={[Jr]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function FS(s){return US[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const BS={[ia]:"ENVMAP_MODE_REFRACTION"};function zS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":BS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kS={[Cp]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Pg]:"ENVMAP_BLENDING_ADD"};function GS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kS[s.combine]||"ENVMAP_BLENDING_NONE"}function HS(s,e,t,n){const i=s.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=FS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zS(t),u=GS(t),d=CS(t),f=PS(o),p=i.createProgram();let _,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),g.length>0&&(g+=`
`)):(_=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),g=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?Lt.tonemapping_pars_fragment:"",t.toneMapping!==cs?AS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,wS("linearToOutputTexel",t.outputColorSpace),RS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),r=_d(r),r=$f(r,t),r=Jf(r,t),a=_d(a),a=$f(a,t),a=Jf(a,t),r=Qf(r),a=Qf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=x+_+r,T=x+g+a,S=qf(i,i.VERTEX_SHADER,v),I=qf(i,i.FRAGMENT_SHADER,T);i.attachShader(p,S),i.attachShader(p,I),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function R(O){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(p)||"",G=i.getShaderInfoLog(S)||"",q=i.getShaderInfoLog(I)||"",z=U.trim(),J=G.trim(),j=q.trim();let ne=!0,Se=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,I);else{const te=Kf(i,S,"vertex"),he=Kf(i,I,"fragment");xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+z+`
`+te+`
`+he)}else z!==""?it("WebGLProgram: Program Info Log:",z):(J===""||j==="")&&(Se=!1);Se&&(O.diagnostics={runnable:ne,programLog:z,vertexShader:{log:J,prefix:_},fragmentShader:{log:j,prefix:g}})}i.deleteShader(S),i.deleteShader(I),m=new Cl(i,p),y=IS(i,p)}let m;this.getUniforms=function(){return m===void 0&&R(this),m};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,yS)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=I,this}let VS=0;class WS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new XS(e),t.set(e,n)),n}}class XS{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}}function YS(s){return s===oo||s===Dl||s===Ol}function qS(s,e,t,n,i,o){const r=new Qp,a=new WS,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,y,L,O,U,G){const q=O.fog,z=U.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?O.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,ne=e.get(m.envMap||J,j),Se=d[m.type];let te=n.precision;m.precision!==null&&(te=n.getMaxPrecision(m.precision),te!==m.precision&&it("WebGLProgram.getParameters:",m.precision,"not supported, using",te,"instead."));const he=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ve=he!==void 0?he.length:0;let We=0;z.morphAttributes.position!==void 0&&(We=1),z.morphAttributes.normal!==void 0&&(We=2),z.morphAttributes.color!==void 0&&(We=3);let $e,de,Ce,Ve;if(Se){const Be=Di[Se];$e=Be.vertexShader,de=Be.fragmentShader}else{$e=m.vertexShader,de=m.fragmentShader;const Be=a.getVertexShaderStage(m),Zt=a.getFragmentShaderStage(m);a.update(m,Be,Zt),Ce=Be.id,Ve=Zt.id}const Qe=s.getRenderTarget(),Ie=s.state.buffers.depth.getReversed(),st=U.isInstancedMesh===!0,Pt=U.isBatchedMesh===!0,Oe=!!m.map,vt=!!m.matcap,Mt=!!ne,yt=Mt&&ne.isPMREMTexture===!0,qt=!!m.aoMap,jt=!!m.lightMap,gn=!!m.bumpMap&&m.wireframe===!1,Ht=!!m.normalMap,On=!!m.displacementMap,Vt=!!m.emissiveMap,bn=!!m.metalnessMap,W=!!m.roughnessMap,ie=m.anisotropy>0,B=m.clearcoat>0,ze=m.diffuseRoughness>0,Ue=m.dispersion>0,et=m.retroreflectivity>0,ge=m.iridescence>0,at=m.sheen>0,Fe=m.transmission>0,Pe=ie&&!!m.anisotropyMap,D=B&&!!m.clearcoatMap,M=B&&!!m.clearcoatNormalMap,Z=B&&!!m.clearcoatRoughnessMap,_e=ze&&!!m.diffuseRoughnessMap,le=ge&&!!m.iridescenceMap,ye=ge&&!!m.iridescenceThicknessMap,Me=at&&!!m.sheenColorMap,oe=at&&!!m.sheenRoughnessMap,se=!!m.specularMap,be=!!m.specularColorMap,k=!!m.specularIntensityMap,ue=Fe&&!!m.transmissionMap,ee=Fe&&!!m.thicknessMap,Ee=!!m.gradientMap,Te=!!m.alphaMap,Ae=m.alphaTest>0,je=!!m.alphaHash,Ct=!!m.extensions;let Re=cs;m.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(Re=s.toneMapping);const ot=yt?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,At={shaderID:Se,shaderType:m.type,shaderName:m.name,vertexShader:$e,fragmentShader:de,defines:m.defines,customVertexShaderID:Ce,customFragmentShaderID:Ve,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:te,batching:Pt,batchingColor:Pt&&U._colorsTexture!==null,instancing:st,instancingColor:st&&U.instanceColor!==null,instancingMorph:st&&U.morphTexture!==null,outputColorSpace:Qe===null?s.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:vt,envMap:Mt,envMapMode:Mt&&ne.mapping,envMapPMREM:yt,envMapMaxLod:yt?ot.length-1:null,envMapSize:yt?ot[0].width:null,aoMap:qt,lightMap:jt,bumpMap:gn,normalMap:Ht,displacementMap:On,emissiveMap:Vt,normalMapObjectSpace:Ht&&m.normalMapType===Bg,normalMapTangentSpace:Ht&&m.normalMapType===fd,packedNormalMap:Ht&&m.normalMapType===fd&&YS(m.normalMap.format),metalnessMap:bn,roughnessMap:W,anisotropy:ie,anisotropyMap:Pe,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:ze,diffuseRoughnessMap:_e,dispersion:Ue,retroreflection:et,iridescence:ge,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:at,sheenColorMap:Me,sheenRoughnessMap:oe,specularMap:se,specularColorMap:be,specularIntensityMap:k,transmission:Fe,transmissionMap:ue,thicknessMap:ee,gradientMap:Ee,opaque:m.transparent===!1&&m.blending===Qr&&m.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ae,alphaHash:je,combine:m.combine,mapUv:Oe&&f(m.map.channel),aoMapUv:qt&&f(m.aoMap.channel),lightMapUv:jt&&f(m.lightMap.channel),bumpMapUv:gn&&f(m.bumpMap.channel),normalMapUv:Ht&&f(m.normalMap.channel),displacementMapUv:On&&f(m.displacementMap.channel),emissiveMapUv:Vt&&f(m.emissiveMap.channel),metalnessMapUv:bn&&f(m.metalnessMap.channel),roughnessMapUv:W&&f(m.roughnessMap.channel),anisotropyMapUv:Pe&&f(m.anisotropyMap.channel),clearcoatMapUv:D&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(m.sheenRoughnessMap.channel),specularMapUv:se&&f(m.specularMap.channel),specularColorMapUv:be&&f(m.specularColorMap.channel),specularIntensityMapUv:k&&f(m.specularIntensityMap.channel),transmissionMapUv:ue&&f(m.transmissionMap.channel),thicknessMapUv:ee&&f(m.thicknessMap.channel),alphaMapUv:Te&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ht||ie),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Oe||Te),fog:!!q,useFog:m.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Ht===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:We,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:G.filter(Be=>Be.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&kt.getTransfer(m.map.colorSpace)===nn,decodeVideoTextureEmissive:Vt&&m.emissiveMap.isVideoTexture===!0&&kt.getTransfer(m.emissiveMap.colorSpace)===nn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ut,flipSided:m.side===$n,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ct&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&m.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function _(m){const y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(const L in m.defines)y.push(L),y.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m),y.push(s.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function v(m){const y=d[m.type];let L;if(y){const O=Di[y];L=hm.clone(O.uniforms)}else L=m.uniforms;return L}function T(m,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new HS(s,y,m,i),c.push(L),h.set(y,L)),L}function S(m){if(--m.usedTimes===0){const y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function I(m){a.remove(m)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:R}}function ZS(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function KS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ep(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function tp(){const s=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,g,x){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:x},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=r(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=x),e++,v}function l(d,f,p,_,g,x,v){v.reversedDepth===!0&&(g=-g);const T=a(d,f,p,_,g,x);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(d,f,p,_,g,x){const v=a(d,f,p,_,g,x);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||KS),n.length>1&&n.sort(f||ep),i.length>1&&i.sort(f||ep)}function u(){for(let d=e,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:l,unshift:c,finish:u,sort:h}}function $S(){let s=new WeakMap;function e(n,i){const o=s.get(n);let r;return o===void 0?(r=new tp,s.set(n,[r])):i>=o.length?(r=new tp,o.push(r)):r=o[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function JS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new ht};break;case"SpotLight":t={position:new w,direction:new w,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new w,halfWidth:new w,halfHeight:new w};break}return s[e.id]=t,t}}}function QS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let jS=0;function e1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function t1(s){const e=new JS,t=QS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const i=new w,o=new _t,r=new _t;function a(c){let h=0,u=0,d=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let f=0,p=0,_=0,g=0,x=0,v=0,T=0,S=0,I=0,R=0,m=0,y=0,L=0,O=0;c.sort(e1);for(let G=0,q=c.length;G<q;G++){const z=c[G],J=z.color,j=z.intensity,ne=z.distance;let Se=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===oo?Se=z.shadow.map.texture:Se=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=J.r*j,u+=J.g*j,d+=J.b*j;else if(z.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(z.sh.coefficients[te],j);O++}else if(z.isSunLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const he=z.shadow,ve=t.get(z);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize.copy(he.mapSize).multiply(he.getFrameExtents()),n.sunShadow[p]=ve,n.sunShadowMap[p]=Se;const We=he.getViewportCount();for(let $e=0;$e<We;$e++)n.sunShadowMatrix[_+$e]=he.getMatrix($e),n.sunShadowCascade[_+$e]=he._cascadeData[$e];_+=We,p++}n.sun[f]=te,f++}else if(z.isDirectionalLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const he=z.shadow,ve=t.get(z);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize=he.mapSize,n.directionalShadow[g]=ve,n.directionalShadowMap[g]=Se,n.directionalShadowMatrix[g]=z.shadow.matrix,I++}n.directional[g]=te,g++}else if(z.isSpotLight){const te=e.get(z);te.position.setFromMatrixPosition(z.matrixWorld),te.color.copy(J).multiplyScalar(j),te.distance=ne,te.coneCos=Math.cos(z.angle),te.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),te.decay=z.decay,n.spot[v]=te;const he=z.shadow;if(z.map&&(n.spotLightMap[y]=z.map,y++,he.updateMatrices(z),z.castShadow&&L++),n.spotLightMatrix[v]=he.matrix,z.castShadow){const ve=t.get(z);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize=he.mapSize,n.spotShadow[v]=ve,n.spotShadowMap[v]=Se,m++}v++}else if(z.isRectAreaLight){const te=e.get(z);te.color.copy(J).multiplyScalar(j),te.halfWidth.set(z.width*.5,0,0),te.halfHeight.set(0,z.height*.5,0),n.rectArea[T]=te,T++}else if(z.isPointLight){const te=e.get(z);if(te.color.copy(z.color).multiplyScalar(z.intensity),te.distance=z.distance,te.decay=z.decay,z.castShadow){const he=z.shadow,ve=t.get(z);ve.shadowIntensity=he.intensity,ve.shadowBias=he.bias,ve.shadowNormalBias=he.normalBias,ve.shadowRadius=he.radius,ve.shadowMapSize=he.mapSize,ve.shadowCameraNear=he.camera.near,ve.shadowCameraFar=he.camera.far,n.pointShadow[x]=ve,n.pointShadowMap[x]=Se,n.pointShadowMatrix[x]=z.shadow.matrix,R++}n.point[x]=te,x++}else if(z.isHemisphereLight){const te=e.get(z);te.skyColor.copy(z.color).multiplyScalar(j),te.groundColor.copy(z.groundColor).multiplyScalar(j),n.hemi[S]=te,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const U=n.hash;(U.sunLength!==f||U.directionalLength!==g||U.pointLength!==x||U.spotLength!==v||U.rectAreaLength!==T||U.hemiLength!==S||U.numSunShadows!==p||U.numDirectionalShadows!==I||U.numPointShadows!==R||U.numSpotShadows!==m||U.numSpotMaps!==y||U.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=O,U.sunLength=f,U.directionalLength=g,U.pointLength=x,U.spotLength=v,U.rectAreaLength=T,U.hemiLength=S,U.numSunShadows=p,U.numDirectionalShadows=I,U.numPointShadows=R,U.numSpotShadows=m,U.numSpotMaps=y,U.numLightProbes=O,n.version=jS++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0;const x=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const S=c[v];if(S.isSunLight){const I=n.sun[u];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(x),u++}else if(S.isDirectionalLight){const I=n.directional[d];I.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(x),d++}else if(S.isSpotLight){const I=n.spot[p];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(x),p++}else if(S.isRectAreaLight){const I=n.rectArea[_];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(x),r.identity(),o.copy(S.matrixWorld),o.premultiply(x),r.extractRotation(o),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(r),I.halfHeight.applyMatrix4(r),_++}else if(S.isPointLight){const I=n.point[f];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){const I=n.hemi[g];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function np(s){const e=new t1(s),t=[],n=[],i=[];function o(u){h.camera=u,t.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function n1(s){let e=new WeakMap;function t(i,o=0){const r=e.get(i);let a;return r===void 0?(a=new np(s),e.set(i,[a])):o>=r.length?(a=new np(s),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o1=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],r1=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],ip=new _t,Gr=new w,vh=new w;function a1(s,e,t){let n=new ca;const i=new Et,o=new Et,r=new sn,a=new Vx,l=new Wx,c={},h=t.maxTextureSize,u={[gi]:$n,[$n]:gi,[ut]:ut},d=new Bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Jt;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new P(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let x=this.type;this.render=function(R,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===hg&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);const L=s.getRenderTarget(),O=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),G=s.state;G.setBlending(Wo),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const q=x!==this.type;q&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(J=>J.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,J=R.length;z<J;z++){const j=R[z],ne=j.shadow;if(ne===void 0){it("WebGLShadowMap:",j,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;i.copy(ne.mapSize);const Se=ne.getFrameExtents();i.multiply(Se),o.copy(ne.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/Se.x),i.x=o.x*Se.x,ne.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/Se.y),i.y=o.y*Se.y,ne.mapSize.y=o.y));const te=s.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=te,ne.map===null||q===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===Yr){if(j.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new zi(i.x,i.y,{format:oo,type:Vi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),ne.map.texture.name=j.name+".shadowMap",ne.map.depthTexture=new er(i.x,i.y,mi),ne.map.depthTexture.name=j.name+".shadowMapDepth",ne.map.depthTexture.format=Us,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=In,ne.map.depthTexture.magFilter=In}else j.isPointLight?(ne.map=new Jd(i.x),ne.map.depthTexture=new am(i.x,Hi)):(ne.map=new zi(i.x,i.y),ne.map.depthTexture=new er(i.x,i.y,Hi)),ne.map.depthTexture.name=j.name+".shadowMap",ne.map.depthTexture.format=Us,this.type===Jr?(ne.map.depthTexture.compareFunction=te?Yp:Xp,ne.map.depthTexture.minFilter=Vn,ne.map.depthTexture.magFilter=Vn):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=In,ne.map.depthTexture.magFilter=In);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==i.x||ne.map.height!==i.y)&&ne.map.setSize(i.x,i.y);const he=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();j.isPointLight!==!0&&ne.updateMatrices(j,y);const ve=(ne.camera.layers.mask&4294967294)!==0?ne.camera.layers:y.layers;for(let We=0;We<he;We++){const $e=ne.getCamera(We);if(j.isPointLight){const de=ne.camera,Ce=ne.matrix,Ve=j.distance||de.far;Ve!==de.far&&(de.far=Ve,de.updateProjectionMatrix()),Gr.setFromMatrixPosition(j.matrixWorld),de.position.copy(Gr),vh.copy(de.position),vh.add(o1[We]),de.up.copy(r1[We]),de.lookAt(vh),de.updateMatrixWorld(),Ce.makeTranslation(-Gr.x,-Gr.y,-Gr.z),ip.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),ne._frustum.setFromProjectionMatrix(ip,de.coordinateSystem,de.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)s.setRenderTarget(ne.map,We),s.clear();else{We===0&&(s.setRenderTarget(ne.map),s.clear());const de=ne.getViewport(We);r.set(o.x*de.x,o.y*de.y,o.x*de.z,o.y*de.w),G.viewport(r)}n=ne.getFrustum(We),S(m,y,$e,j,ve,this.type)}ne.isPointLightShadow!==!0&&this.type===Yr&&v(ne,y),ne.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(L,O,U)};function v(R,m){const y=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new zi(i.x,i.y,{format:oo,type:Vi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(m,null,y,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(m,null,y,f,_,null)}function T(R,m,y,L){let O=null;const U=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)O=U;else if(O=y.isPointLight===!0?l:a,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const G=O.uuid,q=m.uuid;let z=c[G];z===void 0&&(z={},c[G]=z);let J=z[q];J===void 0&&(J=O.clone(),z[q]=J,m.addEventListener("dispose",I)),O=J}if(O.visible=m.visible,O.wireframe=m.wireframe,L===Yr?O.side=m.shadowSide!==null?m.shadowSide:m.side:O.side=m.shadowSide!==null?m.shadowSide:u[m.side],O.alphaMap=m.alphaMap,O.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,O.map=m.map,O.clipShadows=m.clipShadows,O.clippingPlanes=m.clippingPlanes,O.clipIntersection=m.clipIntersection,O.displacementMap=m.displacementMap,O.displacementScale=m.displacementScale,O.displacementBias=m.displacementBias,O.wireframeLinewidth=m.wireframeLinewidth,O.linewidth=m.linewidth,y.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const G=s.properties.get(O);G.light=y}return O}function S(R,m,y,L,O,U){if(R.visible===!1)return;if(R.layers.test(O)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&U===Yr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);const z=e.update(R),J=R.material;if(Array.isArray(J)){const j=z.groups;for(let ne=0,Se=j.length;ne<Se;ne++){const te=j[ne],he=J[te.materialIndex];if(he&&he.visible){const ve=T(R,he,L,U);R.onBeforeShadow(s,R,m,y,z,ve,te),s.renderBufferDirect(y,null,z,ve,R,te),R.onAfterShadow(s,R,m,y,z,ve,te)}}}else if(J.visible){const j=T(R,J,L,U);R.onBeforeShadow(s,R,m,y,z,j,null),s.renderBufferDirect(y,null,z,j,R,null),R.onAfterShadow(s,R,m,y,z,j,null)}}const q=R.children;for(let z=0,J=q.length;z<J;z++)S(q[z],m,y,L,O,U)}function I(R){R.target.removeEventListener("dispose",I);for(const y in c){const L=c[y],O=R.target.uuid;O in L&&(L[O].dispose(),delete L[O])}}}function l1(s,e){function t(){let k=!1;const ue=new sn;let ee=null;const Ee=new sn(0,0,0,0);return{setMask:function(Te){ee!==Te&&!k&&(s.colorMask(Te,Te,Te,Te),ee=Te)},setLocked:function(Te){k=Te},setClear:function(Te,Ae,je,Ct,Re){Re===!0&&(Te*=Ct,Ae*=Ct,je*=Ct),ue.set(Te,Ae,je,Ct),Ee.equals(ue)===!1&&(s.clearColor(Te,Ae,je,Ct),Ee.copy(ue))},reset:function(){k=!1,ee=null,Ee.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,ee=null,Ee=null,Te=null;return{setReversed:function(Ae){if(ue!==Ae){const je=e.get("EXT_clip_control");Ae?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ue=Ae;const Ct=Te;Te=null,this.setClear(Ct)}},getReversed:function(){return ue},setTest:function(Ae){Ae?Ie(s.DEPTH_TEST):st(s.DEPTH_TEST)},setMask:function(Ae){ee!==Ae&&!k&&(s.depthMask(Ae),ee=Ae)},setFunc:function(Ae){if(ue&&(Ae=Kg[Ae]),Ee!==Ae){switch(Ae){case Ch:s.depthFunc(s.NEVER);break;case Ph:s.depthFunc(s.ALWAYS);break;case Ih:s.depthFunc(s.LESS);break;case na:s.depthFunc(s.LEQUAL);break;case Lh:s.depthFunc(s.EQUAL);break;case Nh:s.depthFunc(s.GEQUAL);break;case Dh:s.depthFunc(s.GREATER);break;case Oh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=Ae}},setLocked:function(Ae){k=Ae},setClear:function(Ae){Te!==Ae&&(Te=Ae,ue&&(Ae=1-Ae),s.clearDepth(Ae))},reset:function(){k=!1,ee=null,Ee=null,Te=null,ue=!1}}}function i(){let k=!1,ue=null,ee=null,Ee=null,Te=null,Ae=null,je=null,Ct=null,Re=null;return{setTest:function(ot){k||(ot?Ie(s.STENCIL_TEST):st(s.STENCIL_TEST))},setMask:function(ot){ue!==ot&&!k&&(s.stencilMask(ot),ue=ot)},setFunc:function(ot,At,Be){(ee!==ot||Ee!==At||Te!==Be)&&(s.stencilFunc(ot,At,Be),ee=ot,Ee=At,Te=Be)},setOp:function(ot,At,Be){(Ae!==ot||je!==At||Ct!==Be)&&(s.stencilOp(ot,At,Be),Ae=ot,je=At,Ct=Be)},setLocked:function(ot){k=ot},setClear:function(ot){Re!==ot&&(s.clearStencil(ot),Re=ot)},reset:function(){k=!1,ue=null,ee=null,Ee=null,Te=null,Ae=null,je=null,Ct=null,Re=null}}}const o=new t,r=new n,a=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,x=null,v=null,T=null,S=null,I=null,R=null,m=null,y=new ht(0,0,0),L=0,O=!1,U=null,G=null,q=null,z=null,J=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,Se=0;const te=s.getParameter(s.VERSION);te.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(te)[1]),ne=Se>=1):te.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ne=Se>=2);let he=null,ve={};const We=s.getParameter(s.SCISSOR_BOX),$e=s.getParameter(s.VIEWPORT),de=new sn().fromArray(We),Ce=new sn().fromArray($e);function Ve(k,ue,ee,Ee){const Te=new Uint8Array(4),Ae=s.createTexture();s.bindTexture(k,Ae),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let je=0;je<ee;je++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(ue+je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Ae}const Qe={};Qe[s.TEXTURE_2D]=Ve(s.TEXTURE_2D,s.TEXTURE_2D,1),Qe[s.TEXTURE_CUBE_MAP]=Ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[s.TEXTURE_2D_ARRAY]=Ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Qe[s.TEXTURE_3D]=Ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ie(s.DEPTH_TEST),r.setFunc(na),gn(!1),Ht(Gu),Ie(s.CULL_FACE),qt(Wo);function Ie(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function st(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Pt(k,ue){return d[k]!==ue?(s.bindFramebuffer(k,ue),d[k]=ue,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ue),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function Oe(k,ue){let ee=p,Ee=!1;if(k){ee=f.get(ue),ee===void 0&&(ee=[],f.set(ue,ee));const Te=k.textures;if(ee.length!==Te.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let Ae=0,je=Te.length;Ae<je;Ae++)ee[Ae]=s.COLOR_ATTACHMENT0+Ae;ee.length=Te.length,Ee=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(ee)}function vt(k){return _!==k?(s.useProgram(k),_=k,!0):!1}const Mt={[Uo]:s.FUNC_ADD,[ug]:s.FUNC_SUBTRACT,[fg]:s.FUNC_REVERSE_SUBTRACT};Mt[pg]=s.MIN,Mt[mg]=s.MAX;const yt={[gg]:s.ZERO,[xg]:s.ONE,[_g]:s.SRC_COLOR,[Ap]:s.SRC_ALPHA,[Tg]:s.SRC_ALPHA_SATURATE,[Sg]:s.DST_COLOR,[Mg]:s.DST_ALPHA,[vg]:s.ONE_MINUS_SRC_COLOR,[Rp]:s.ONE_MINUS_SRC_ALPHA,[bg]:s.ONE_MINUS_DST_COLOR,[yg]:s.ONE_MINUS_DST_ALPHA,[wg]:s.CONSTANT_COLOR,[Eg]:s.ONE_MINUS_CONSTANT_COLOR,[Ag]:s.CONSTANT_ALPHA,[Rg]:s.ONE_MINUS_CONSTANT_ALPHA};function qt(k,ue,ee,Ee,Te,Ae,je,Ct,Re,ot){if(k===Wo){g===!0&&(st(s.BLEND),g=!1);return}if(g===!1&&(Ie(s.BLEND),g=!0),k!==dg){if(k!==x||ot!==O){if((v!==Uo||I!==Uo)&&(s.blendEquation(s.FUNC_ADD),v=Uo,I=Uo),ot)switch(k){case Qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFunc(s.ONE,s.ONE);break;case Hu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:xt("WebGLState: Invalid blending: ",k);break}else switch(k){case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hu:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",k);break}T=null,S=null,R=null,m=null,y.set(0,0,0),L=0,x=k,O=ot}return}Te=Te||ue,Ae=Ae||ee,je=je||Ee,(ue!==v||Te!==I)&&(s.blendEquationSeparate(Mt[ue],Mt[Te]),v=ue,I=Te),(ee!==T||Ee!==S||Ae!==R||je!==m)&&(s.blendFuncSeparate(yt[ee],yt[Ee],yt[Ae],yt[je]),T=ee,S=Ee,R=Ae,m=je),(Ct.equals(y)===!1||Re!==L)&&(s.blendColor(Ct.r,Ct.g,Ct.b,Re),y.copy(Ct),L=Re),x=k,O=!1}function jt(k,ue){k.side===ut?st(s.CULL_FACE):Ie(s.CULL_FACE);let ee=k.side===$n;ue&&(ee=!ee),gn(ee),k.blending===Qr&&k.transparent===!1?qt(Wo):qt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),o.setMask(k.colorWrite);const Ee=k.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Vt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ie(s.SAMPLE_ALPHA_TO_COVERAGE):st(s.SAMPLE_ALPHA_TO_COVERAGE)}function gn(k){U!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),U=k)}function Ht(k){k!==lg?(Ie(s.CULL_FACE),k!==G&&(k===Gu?s.cullFace(s.BACK):k===cg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):st(s.CULL_FACE),G=k}function On(k){k!==q&&(ne&&s.lineWidth(k),q=k)}function Vt(k,ue,ee){k?(Ie(s.POLYGON_OFFSET_FILL),(z!==ue||J!==ee)&&(z=ue,J=ee,r.getReversed()&&(ue=-ue,ee=-ee),s.polygonOffset(ue,ee))):st(s.POLYGON_OFFSET_FILL)}function bn(k){k?Ie(s.SCISSOR_TEST):st(s.SCISSOR_TEST)}function W(k){k===void 0&&(k=s.TEXTURE0+j-1),he!==k&&(s.activeTexture(k),he=k)}function ie(k,ue,ee){ee===void 0&&(he===null?ee=s.TEXTURE0+j-1:ee=he);let Ee=ve[ee];Ee===void 0&&(Ee={type:void 0,texture:void 0},ve[ee]=Ee),(Ee.type!==k||Ee.texture!==ue)&&(he!==ee&&(s.activeTexture(ee),he=ee),s.bindTexture(k,ue||Qe[k]),Ee.type=k,Ee.texture=ue)}function B(){const k=ve[he];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ze(){try{s.compressedTexImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Ue(){try{s.compressedTexImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function et(){try{s.texSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function ge(){try{s.texSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function Pe(){try{s.texStorage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function D(){try{s.texStorage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function M(){try{s.texImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Z(){try{s.texImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function _e(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function le(k,ue){u[k]!==ue&&(s.pixelStorei(k,ue),u[k]=ue)}function ye(k){de.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function Me(k){Ce.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Ce.copy(k))}function oe(k,ue){let ee=c.get(ue);ee===void 0&&(ee=new WeakMap,c.set(ue,ee));let Ee=ee.get(k);Ee===void 0&&(Ee=s.getUniformBlockIndex(ue,k.name),s.uniformBlockBinding(ue,Ee,Ee),ee.set(k,Ee))}function se(k,ue,ee){const Te=c.get(ue).get(k);l[Te]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,ee),l[Te]=ee)}function be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},he=null,ve={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,x=null,v=null,T=null,S=null,I=null,R=null,m=null,y=new ht(0,0,0),L=0,O=!1,U=null,G=null,q=null,z=null,J=null,de.set(0,0,s.canvas.width,s.canvas.height),Ce.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Ie,disable:st,bindFramebuffer:Pt,drawBuffers:Oe,useProgram:vt,setBlending:qt,setMaterial:jt,setFlipSided:gn,setCullFace:Ht,setLineWidth:On,setPolygonOffset:Vt,setScissorTest:bn,activeTexture:W,bindTexture:ie,unbindTexture:B,compressedTexImage2D:ze,compressedTexImage3D:Ue,texImage2D:M,texImage3D:Z,pixelStorei:le,getParameter:_e,updateUBOMapping:oe,uniformBlockBinding:se,texStorage2D:Pe,texStorage3D:D,texSubImage2D:et,texSubImage3D:ge,compressedTexSubImage2D:at,compressedTexSubImage3D:Fe,scissor:ye,viewport:Me,reset:be}}function c1(s,e,t,n,i,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,M){return g?new OffscreenCanvas(D,M):la("canvas")}function v(D,M,Z){let _e=1;const le=Pe(D);if((le.width>Z||le.height>Z)&&(_e=Z/Math.max(le.width,le.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ye=Math.floor(_e*le.width),Me=Math.floor(_e*le.height);d===void 0&&(d=x(ye,Me));const oe=M?x(ye,Me):d;return oe.width=ye,oe.height=Me,oe.getContext("2d").drawImage(D,0,0,ye,Me),it("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+Me+")."),oe}else return"data"in D&&it("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function T(D){return D.generateMipmaps}function S(D){s.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(D,M,Z,_e,le,ye=!1){if(D!==null){if(s[D]!==void 0)return s[D];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me;_e&&(Me=e.get("EXT_texture_norm16"),Me||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=M;if(M===s.RED&&(Z===s.FLOAT&&(oe=s.R32F),Z===s.HALF_FLOAT&&(oe=s.R16F),Z===s.UNSIGNED_BYTE&&(oe=s.R8),Z===s.UNSIGNED_SHORT&&Me&&(oe=Me.R16_EXT),Z===s.SHORT&&Me&&(oe=Me.R16_SNORM_EXT)),M===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(oe=s.R8UI),Z===s.UNSIGNED_SHORT&&(oe=s.R16UI),Z===s.UNSIGNED_INT&&(oe=s.R32UI),Z===s.BYTE&&(oe=s.R8I),Z===s.SHORT&&(oe=s.R16I),Z===s.INT&&(oe=s.R32I)),M===s.RG&&(Z===s.FLOAT&&(oe=s.RG32F),Z===s.HALF_FLOAT&&(oe=s.RG16F),Z===s.UNSIGNED_BYTE&&(oe=s.RG8),Z===s.UNSIGNED_SHORT&&Me&&(oe=Me.RG16_EXT),Z===s.SHORT&&Me&&(oe=Me.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(oe=s.RG8UI),Z===s.UNSIGNED_SHORT&&(oe=s.RG16UI),Z===s.UNSIGNED_INT&&(oe=s.RG32UI),Z===s.BYTE&&(oe=s.RG8I),Z===s.SHORT&&(oe=s.RG16I),Z===s.INT&&(oe=s.RG32I)),M===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(oe=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(oe=s.RGB16UI),Z===s.UNSIGNED_INT&&(oe=s.RGB32UI),Z===s.BYTE&&(oe=s.RGB8I),Z===s.SHORT&&(oe=s.RGB16I),Z===s.INT&&(oe=s.RGB32I)),M===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(oe=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(oe=s.RGBA16UI),Z===s.UNSIGNED_INT&&(oe=s.RGBA32UI),Z===s.BYTE&&(oe=s.RGBA8I),Z===s.SHORT&&(oe=s.RGBA16I),Z===s.INT&&(oe=s.RGBA32I)),M===s.RGB&&(Z===s.UNSIGNED_SHORT&&Me&&(oe=Me.RGB16_EXT),Z===s.SHORT&&Me&&(oe=Me.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(oe=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(oe=s.R11F_G11F_B10F)),M===s.RGBA){const se=ye?Fl:kt.getTransfer(le);Z===s.FLOAT&&(oe=s.RGBA32F),Z===s.HALF_FLOAT&&(oe=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(oe=se===nn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Me&&(oe=Me.RGBA16_EXT),Z===s.SHORT&&Me&&(oe=Me.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(oe=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(oe=s.RGB5_A1)}return(oe===s.R16F||oe===s.R32F||oe===s.RG16F||oe===s.RG32F||oe===s.RGBA16F||oe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function m(D,M){let Z;return D?M===null||M===Hi||M===Qo?Z=s.DEPTH24_STENCIL8:M===mi?Z=s.DEPTH32F_STENCIL8:M===sa&&(Z=s.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hi||M===Qo?Z=s.DEPTH_COMPONENT24:M===mi?Z=s.DEPTH_COMPONENT32F:M===sa&&(Z=s.DEPTH_COMPONENT16),Z}function y(D,M){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function L(D){const M=new WeakRef(D);n.get(D).__ref=M,p.add(M),_.register(D,M,M)}function O(D){const M=n.get(D).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function U(D){q(D.target)}function G(D){z(D.target)}function q(D){D.removeEventListener("dispose",U),O(D),j(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function z(D){D.removeEventListener("dispose",G),O(D),Se(D)}function J(){for(const D of p){const M=D.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):q(M))}p.clear(),u.clear()}function j(D){const M=n.get(D);if(M.__webglInit===void 0)return;const Z=D.source,_e=f.get(Z);if(_e){const le=_e[M.__cacheKey];le.usedTimes--,le.usedTimes===0&&ne(D),Object.keys(_e).length===0&&f.delete(Z)}n.remove(D)}function ne(D){const M=n.get(D);s.deleteTexture(M.__webglTexture);const Z=D.source,_e=f.get(Z);delete _e[M.__cacheKey],r.memory.textures--}function Se(D){const M=n.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();const Z=D.depthTexture;if(Z&&Z.renderTarget===D&&q(Z),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let ye=0;ye<M.__webglFramebuffer[le].length;ye++)s.deleteFramebuffer(M.__webglFramebuffer[le][ye]);else s.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)s.deleteFramebuffer(M.__webglFramebuffer[le]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const _e=D.textures;for(let le=0,ye=_e.length;le<ye;le++){const Me=n.get(_e[le]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),r.memory.textures--),n.remove(_e[le])}n.remove(D)}let te=0;function he(){te=0}function ve(){return te}function We(D){te=D}function $e(){const D=te;return D>=i.maxTextures&&it("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),te+=1,D}function de(D){const M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function Ce(D,M){const Z=n.get(D);if(D.isVideoTexture&&at(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){const _e=D.image;if(_e===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(Z,D,M);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+M)}function Ve(D,M){const Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){jt(Z,D,M);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+M)}function Qe(D,M){const Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){jt(Z,D,M);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+M)}function Ie(D,M){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){gn(Z,D,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+M)}const st={[un]:s.REPEAT,[Fi]:s.CLAMP_TO_EDGE,[Nl]:s.MIRRORED_REPEAT},Pt={[In]:s.NEAREST,[Fp]:s.NEAREST_MIPMAP_NEAREST,[qr]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[Tl]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},Oe={[kg]:s.NEVER,[qp]:s.ALWAYS,[Gg]:s.LESS,[Xp]:s.LEQUAL,[Hg]:s.EQUAL,[Yp]:s.GEQUAL,[Vg]:s.GREATER,[Wg]:s.NOTEQUAL};function vt(D,M){if(M.type===mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===Tl||M.magFilter===qr||M.magFilter===Bi||M.minFilter===Vn||M.minFilter===Tl||M.minFilter===qr||M.minFilter===Bi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,st[M.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,st[M.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,st[M.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Pt[M.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Pt[M.minFilter]),M.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==qr&&M.minFilter!==Bi||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(D,M){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",U),L(M));const _e=M.source;let le=f.get(_e);le===void 0&&(le={},f.set(_e,le));const ye=de(M);if(ye!==D.__cacheKey){le[ye]===void 0&&(le[ye]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),le[ye].usedTimes++;const Me=le[D.__cacheKey];Me!==void 0&&(le[D.__cacheKey].usedTimes--,Me.usedTimes===0&&ne(M)),D.__cacheKey=ye,D.__webglTexture=le[ye].texture}return Z}function yt(D,M,Z){return Math.floor(Math.floor(D/Z)/M)}function qt(D,M,Z,_e){const ye=D.updateRanges;if(ye.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,Z,_e,M.data);else{ye.sort((k,ue)=>k.start-ue.start);let Me=0;for(let k=1;k<ye.length;k++){const ue=ye[Me],ee=ye[k],Ee=ue.start+ue.count,Te=yt(ee.start,M.width,4),Ae=yt(ue.start,M.width,4);ee.start<=Ee+1&&Te===Ae&&yt(ee.start+ee.count-1,M.width,4)===Te?ue.count=Math.max(ue.count,ee.start+ee.count-ue.start):(++Me,ye[Me]=ee)}ye.length=Me+1;const oe=t.getParameter(s.UNPACK_ROW_LENGTH),se=t.getParameter(s.UNPACK_SKIP_PIXELS),be=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let k=0,ue=ye.length;k<ue;k++){const ee=ye[k],Ee=Math.floor(ee.start/4),Te=Math.ceil(ee.count/4),Ae=Ee%M.width,je=Math.floor(Ee/M.width),Ct=Te,Re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,je),t.texSubImage2D(s.TEXTURE_2D,0,Ae,je,Ct,Re,Z,_e,M.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,oe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,se),t.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function jt(D,M,Z){let _e=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(_e=s.TEXTURE_3D);const le=Mt(D,M),ye=M.source;t.bindTexture(_e,D.__webglTexture,s.TEXTURE0+Z);const Me=n.get(ye);if(ye.version!==Me.__version||le===!0){if(t.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const Re=kt.getPrimaries(kt.workingColorSpace),ot=M.colorSpace===Ps?null:kt.getPrimaries(M.colorSpace),At=M.colorSpace===Ps||Re===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let se=v(M.image,!1,i.maxTextureSize);se=Fe(M,se);const be=o.convert(M.format,M.colorSpace),k=o.convert(M.type);let ue=R(M.internalFormat,be,k,M.normalized,M.colorSpace,M.isVideoTexture);vt(_e,M);let ee;const Ee=M.mipmaps,Te=M.isVideoTexture!==!0,Ae=Me.__version===void 0||le===!0,je=ye.dataReady,Ct=y(M,se);if(M.isDepthTexture)ue=m(M.format===Ns,M.type),Ae&&(Te?t.texStorage2D(s.TEXTURE_2D,1,ue,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,ue,se.width,se.height,0,be,k,null));else if(M.isDataTexture)if(Ee.length>0){Te&&Ae&&t.texStorage2D(s.TEXTURE_2D,Ct,ue,Ee[0].width,Ee[0].height);for(let Re=0,ot=Ee.length;Re<ot;Re++)ee=Ee[Re],Te?je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,ee.width,ee.height,be,k,ee.data):t.texImage2D(s.TEXTURE_2D,Re,ue,ee.width,ee.height,0,be,k,ee.data);M.generateMipmaps=!1}else Te?(Ae&&t.texStorage2D(s.TEXTURE_2D,Ct,ue,se.width,se.height),je&&qt(M,se,be,k)):t.texImage2D(s.TEXTURE_2D,0,ue,se.width,se.height,0,be,k,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Te&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,ue,Ee[0].width,Ee[0].height,se.depth);for(let Re=0,ot=Ee.length;Re<ot;Re++)if(ee=Ee[Re],M.format!==bi)if(be!==null)if(Te){if(je)if(M.layerUpdates.size>0){const At=Uf(ee.width,ee.height,M.format,M.type);for(const Be of M.layerUpdates){const Zt=ee.data.subarray(Be*At/ee.data.BYTES_PER_ELEMENT,(Be+1)*At/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,Be,ee.width,ee.height,1,be,Zt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,ee.width,ee.height,se.depth,be,ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Re,ue,ee.width,ee.height,se.depth,0,ee.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,ee.width,ee.height,se.depth,be,k,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Re,ue,ee.width,ee.height,se.depth,0,be,k,ee.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Te&&Ae&&t.texStorage2D(s.TEXTURE_2D,Ct,ue,Ee[0].width,Ee[0].height);for(let Re=0,ot=Ee.length;Re<ot;Re++)ee=Ee[Re],M.format!==bi?be!==null?Te?je&&t.compressedTexSubImage2D(s.TEXTURE_2D,Re,0,0,ee.width,ee.height,be,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Re,ue,ee.width,ee.height,0,ee.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,ee.width,ee.height,be,k,ee.data):t.texImage2D(s.TEXTURE_2D,Re,ue,ee.width,ee.height,0,be,k,ee.data)}else if(M.isDataArrayTexture)if(Te){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,ue,se.width,se.height,se.depth),je)if(M.layerUpdates.size>0){const Re=Uf(se.width,se.height,M.format,M.type);for(const ot of M.layerUpdates){const At=se.data.subarray(ot*Re/se.data.BYTES_PER_ELEMENT,(ot+1)*Re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,se.width,se.height,1,be,k,At)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,k,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ue,se.width,se.height,se.depth,0,be,k,se.data);else if(M.isData3DTexture)Te?(Ae&&t.texStorage3D(s.TEXTURE_3D,Ct,ue,se.width,se.height,se.depth),je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,k,se.data)):t.texImage3D(s.TEXTURE_3D,0,ue,se.width,se.height,se.depth,0,be,k,se.data);else if(M.isFramebufferTexture){if(Ae)if(Te)t.texStorage2D(s.TEXTURE_2D,Ct,ue,se.width,se.height);else{let Re=se.width,ot=se.height;for(let At=0;At<Ct;At++)t.texImage2D(s.TEXTURE_2D,At,ue,Re,ot,0,be,k,null),Re>>=1,ot>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const Re=s.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),se.parentNode!==Re){Re.appendChild(se),u.add(M),Re.onpaint=ot=>{const At=ot.changedElements;for(const Be of u)At.includes(Be.image)&&(Be.needsUpdate=!0)},Re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,se);else{const At=s.RGBA,Be=s.RGBA,Zt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,At,Be,Zt,se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Te&&Ae){const Re=Pe(Ee[0]);t.texStorage2D(s.TEXTURE_2D,Ct,ue,Re.width,Re.height)}for(let Re=0,ot=Ee.length;Re<ot;Re++)ee=Ee[Re],Te?je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,be,k,ee):t.texImage2D(s.TEXTURE_2D,Re,ue,be,k,ee);M.generateMipmaps=!1}else if(Te){if(Ae){const Re=Pe(se);t.texStorage2D(s.TEXTURE_2D,Ct,ue,Re.width,Re.height)}je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,k,se)}else t.texImage2D(s.TEXTURE_2D,0,ue,be,k,se);T(M)&&M.mipmapsAutoUpdate===!0&&S(_e),Me.__version=ye.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function gn(D,M,Z){if(M.image.length!==6)return;const _e=Mt(D,M),le=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Z);const ye=n.get(le);if(le.version!==ye.__version||_e===!0){t.activeTexture(s.TEXTURE0+Z);const Me=kt.getPrimaries(kt.workingColorSpace),oe=M.colorSpace===Ps?null:kt.getPrimaries(M.colorSpace),se=M.colorSpace===Ps||Me===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const be=M.isCompressedTexture||M.image[0].isCompressedTexture,k=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let Be=0;Be<6;Be++)!be&&!k?ue[Be]=v(M.image[Be],!0,i.maxCubemapSize):ue[Be]=k?M.image[Be].image:M.image[Be],ue[Be]=Fe(M,ue[Be]);const ee=ue[0],Ee=o.convert(M.format,M.colorSpace),Te=o.convert(M.type);let Ae=R(M.internalFormat,Ee,Te,M.normalized,M.colorSpace);const je=M.isVideoTexture!==!0,Ct=ye.__version===void 0||_e===!0,Re=le.dataReady;let ot=y(M,ee);vt(s.TEXTURE_CUBE_MAP,M);let At;if(M.isDepthTexture){if(Ae=m(M.format===Ns,M.type),Ct)if(je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ae,ee.width,ee.height,0,Ee,Te,null)}else if(be){je&&Ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ae,ee.width,ee.height);for(let Be=0;Be<6;Be++){At=ue[Be].mipmaps;for(let Zt=0;Zt<At.length;Zt++){const Tn=At[Zt];M.format!==bi?Ee!==null?je?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt,0,0,Tn.width,Tn.height,Ee,Tn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt,Ae,Tn.width,Tn.height,0,Tn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt,0,0,Tn.width,Tn.height,Ee,Te,Tn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt,Ae,Tn.width,Tn.height,0,Ee,Te,Tn.data)}}}else{if(At=M.mipmaps,je&&Ct){At.length>0&&ot++;const Be=Pe(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ae,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(k){je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ue[Be].width,ue[Be].height,Ee,Te,ue[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ae,ue[Be].width,ue[Be].height,0,Ee,Te,ue[Be].data);for(let Zt=0;Zt<At.length;Zt++){const Ei=At[Zt].image[Be].image;je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt+1,0,0,Ei.width,Ei.height,Ee,Te,Ei.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt+1,Ae,Ei.width,Ei.height,0,Ee,Te,Ei.data)}}else{je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ee,Te,ue[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ae,Ee,Te,ue[Be]);for(let Zt=0;Zt<At.length;Zt++){const Tn=At[Zt];je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt+1,0,0,Ee,Te,Tn.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Zt+1,Ae,Ee,Te,Tn.image[Be])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),ye.__version=le.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ht(D,M,Z,_e,le,ye){const Me=o.convert(Z.format,Z.colorSpace),oe=o.convert(Z.type),se=R(Z.internalFormat,Me,oe,Z.normalized,Z.colorSpace),be=n.get(M),k=n.get(Z);if(k.__renderTarget=M,!be.__hasExternalTextures){const ue=Math.max(1,M.width>>ye),ee=Math.max(1,M.height>>ye);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,se,ue,ee,M.depth,0,Me,oe,null):t.texImage2D(le,ye,se,ue,ee,0,Me,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,le,k.__webglTexture,0,et(M)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,le,k.__webglTexture,ye),t.bindFramebuffer(s.FRAMEBUFFER,null)}function On(D,M,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,D),M.depthBuffer){const _e=M.depthTexture,le=_e&&_e.isDepthTexture?_e.type:null,ye=m(M.stencilBuffer,le),Me=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et(M),ye,M.width,M.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,et(M),ye,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ye,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,D)}else{const _e=M.textures;for(let le=0;le<_e.length;le++){const ye=_e[le],Me=o.convert(ye.format,ye.colorSpace),oe=o.convert(ye.type),se=R(ye.internalFormat,Me,oe,ye.normalized,ye.colorSpace);ge(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et(M),se,M.width,M.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,et(M),se,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,se,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Vt(D,M,Z){const _e=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(M.depthTexture);le.__renderTarget=M;const ye=_e?M.depthTexture.image[0]:M.depthTexture.image;(!le.__webglTexture||ye.width!==M.width||ye.height!==M.height)&&(ye.width=M.width,ye.height=M.height,M.depthTexture.needsUpdate=!0),_e?Ie(M.depthTexture,0):Ce(M.depthTexture,0);const Me=le.__webglTexture,oe=et(M),se=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,be=M.depthTexture.format===Ns?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Us)ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,se,Me,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,be,se,Me,0);else if(M.depthTexture.format===Ns)ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,se,Me,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,be,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(D){const M=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){const _e=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),_e){const le=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_e.removeEventListener("dispose",le)};_e.addEventListener("dispose",le),M.__depthDisposeCallback=le}M.__boundDepthTexture=_e}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let _e=0;_e<6;_e++)Vt(M.__webglFramebuffer[_e],D,_e);else D.texture.mipmaps.length>0?Vt(M.__webglFramebuffer[0],D,0):Vt(M.__webglFramebuffer,D,0);else if(Z){M.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[_e]),M.__webglDepthbuffer[_e]===void 0)M.__webglDepthbuffer[_e]=s.createRenderbuffer(),On(M.__webglDepthbuffer[_e],D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,ye)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),On(M.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function W(D,M,Z){const _e=n.get(D);M!==void 0&&Ht(_e.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&bn(D)}function ie(D){const M=D.texture,Z=n.get(D),_e=n.get(M);D.addEventListener("dispose",G),L(D);const le=D.textures,ye=D.isWebGLCubeRenderTarget===!0,Me=le.length>1;if(Me||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=M.version,r.memory.textures++),ye){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let se=0;se<M.mipmaps.length;se++)Z.__webglFramebuffer[oe][se]=s.createFramebuffer()}else Z.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Me)for(let oe=0,se=le.length;oe<se;oe++){const be=n.get(le[oe]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),r.memory.textures++)}if(D.samples>0&&ge(D)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<le.length;oe++){const se=le[oe];Z.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);const be=o.convert(se.format,se.colorSpace),k=o.convert(se.type),ue=R(se.internalFormat,be,k,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),ee=et(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,ue,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),On(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ye){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),vt(s.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)Ht(Z.__webglFramebuffer[oe][se],D,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,se);else Ht(Z.__webglFramebuffer[oe],D,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);T(M)?S(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let oe=0,se=le.length;oe<se;oe++){const be=le[oe],k=n.get(be);let ue=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,k.__webglTexture),vt(ue,be),Ht(Z.__webglFramebuffer,D,be,s.COLOR_ATTACHMENT0+oe,ue,0),T(be)&&S(ue)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,_e.__webglTexture),vt(oe,M),M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)Ht(Z.__webglFramebuffer[se],D,M,s.COLOR_ATTACHMENT0,oe,se);else Ht(Z.__webglFramebuffer,D,M,s.COLOR_ATTACHMENT0,oe,0);T(M)?S(oe):M.mipmaps.length>0&&s.texParameteri(oe,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&bn(D)}function B(D){const M=D.textures;for(let Z=0,_e=M.length;Z<_e;Z++){const le=M[Z];if(T(le)&&le.mipmapsAutoUpdate===!0){const ye=I(D),Me=n.get(le).__webglTexture;t.bindTexture(ye,Me),S(ye),t.unbindTexture()}}}const ze=[];function Ue(D){if(D.samples>0){if(ge(D)===!1){const M=D.textures,Z=D.width,_e=D.height;let le=s.COLOR_BUFFER_BIT;const ye=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(D),oe=M.length>1;if(oe)for(let be=0;be<M.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<M.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);const k=n.get(M[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0)}s.blitFramebuffer(0,0,Z,_e,0,0,Z,_e,le,s.NEAREST),l===!0&&(ze.length=0,ze.push(s.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ze.push(ye),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<M.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);const k=n.get(M[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,k,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const M=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function et(D){return Math.min(i.maxSamples,D.samples)}function ge(D){const M=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function at(D){const M=r.render.frame;h.get(D)!==M&&(h.set(D,M),D.update())}function Fe(D,M){const Z=D.colorSpace,_e=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==ti&&Z!==Ps&&(kt.getTransfer(Z)===nn?(_e!==bi||le!==ri)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),M}function Pe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=he,this.getTextureUnits=ve,this.setTextureUnits=We,this.setTexture2D=Ce,this.setTexture2DArray=Ve,this.setTexture3D=Qe,this.setTextureCube=Ie,this.rebindTextures=W,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ge,this.dispose=J}function h1(s,e){function t(n,i=Ps){let o;const r=kt.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===Rd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cd)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bp)return s.BYTE;if(n===zp)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===Ad)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===mi)return s.FLOAT;if(n===Vi)return s.HALF_FLOAT;if(n===Hp)return s.ALPHA;if(n===Vp)return s.RGB;if(n===bi)return s.RGBA;if(n===Us)return s.DEPTH_COMPONENT;if(n===Ns)return s.DEPTH_STENCIL;if(n===Pd)return s.RED;if(n===Id)return s.RED_INTEGER;if(n===oo)return s.RG;if(n===Ld)return s.RG_INTEGER;if(n===Nd)return s.RGBA_INTEGER;if(n===wl||n===El||n===Al||n===Rl)if(r===nn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===El)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===El)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Al)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uh||n===Fh||n===Bh||n===zh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Uh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kh||n===Gh||n===Hh||n===Vh||n===Wh||n===Dl||n===Xh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===kh||n===Gh)return r===nn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Hh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vh)return o.COMPRESSED_R11_EAC;if(n===Wh)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Dl)return o.COMPRESSED_RG11_EAC;if(n===Xh)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yh||n===qh||n===Zh||n===Kh||n===$h||n===Jh||n===Qh||n===jh||n===ed||n===td||n===nd||n===id||n===sd||n===od)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Yh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$h)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jh)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ed)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===td)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===id)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===od)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rd||n===ad||n===ld)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===rd)return r===nn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ad)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ld)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cd||n===hd||n===Ol||n===dd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===cd)return o.COMPRESSED_RED_RGTC1_EXT;if(n===hd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class f1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bs({vertexShader:d1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p1 extends ks{constructor(e,t){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",g=new f1,x={},v=t.getContextAttributes();let T=null,S=null;const I=[],R=[],m=new Et;let y=null,L=null;const O=new ei;O.viewport=new sn;const U=new ei;U.viewport=new sn;const G=[O,U],q=new f_;let z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Ce=I[de];return Ce===void 0&&(Ce=new Zc,I[de]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(de){let Ce=I[de];return Ce===void 0&&(Ce=new Zc,I[de]=Ce),Ce.getGripSpace()},this.getHand=function(de){let Ce=I[de];return Ce===void 0&&(Ce=new Zc,I[de]=Ce),Ce.getHandSpace()};function j(de){const Ce=R.indexOf(de.inputSource);if(Ce===-1)return;const Ve=I[Ce];Ve!==void 0&&(Ve.update(de.inputSource,de.frame,c||r),Ve.dispatchEvent({type:de.type,data:de.inputSource}))}function ne(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",Se);for(let de=0;de<I.length;de++){const Ce=R[de];Ce!==null&&(R[de]=null,I[de].disconnect(Ce))}z=null,J=null,g.reset();for(const de in x)delete x[de];if(e.setRenderTarget(T),f=null,d=null,u=null,i=null,S=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),L!==null){const de=L.camera;de.fov=L.fov,de.zoom=L.zoom,de.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){o=de,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(de){if(i=de,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",Se),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,Qe=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=v.stencil?Ns:Us,Qe=v.stencil?Qo:Hi);const st={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(st),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new zi(d.textureWidth,d.textureHeight,{format:bi,type:ri,depthTexture:new er(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,Ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new zi(f.framebufferWidth,f.framebufferHeight,{format:bi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),$e.setContext(i),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Se(de){for(let Ce=0;Ce<de.removed.length;Ce++){const Ve=de.removed[Ce],Qe=R.indexOf(Ve);Qe>=0&&(R[Qe]=null,I[Qe].disconnect(Ve))}for(let Ce=0;Ce<de.added.length;Ce++){const Ve=de.added[Ce];let Qe=R.indexOf(Ve);if(Qe===-1){for(let st=0;st<I.length;st++)if(st>=R.length){R.push(Ve),Qe=st;break}else if(R[st]===null){R[st]=Ve,Qe=st;break}if(Qe===-1)break}const Ie=I[Qe];Ie&&Ie.connect(Ve)}}function te(de,Ce){Ce===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Ce.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(i===null)return;let Ce=de.near,Ve=de.far;g.texture!==null&&(g.depthNear>0&&(Ce=g.depthNear),g.depthFar>0&&(Ve=g.depthFar)),q.near=U.near=O.near=Ce,q.far=U.far=O.far=Ve,(z!==q.near||J!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),z=q.near,J=q.far),q.layers.mask=de.layers.mask|6,O.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;const Qe=de.parent,Ie=q.cameras;te(q,Qe);for(let st=0;st<Ie.length;st++)te(Ie[st],Qe);q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse),L===null&&de.isPerspectiveCamera&&(L={camera:de,fov:de.fov,zoom:de.zoom}),he(de,q,Qe)};function he(de,Ce,Ve){Ve===null?de.matrix.copy(Ce.matrixWorld):(de.matrix.copy(Ve.matrixWorld),de.matrix.invert(),de.matrix.multiply(Ce.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Ce.projectionMatrix),de.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=jo*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(de){l=de,d!==null&&(d.fixedFoveation=de),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=de)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(de){return x[de]};let ve=null;function We(de,Ce){if(h=Ce.getViewerPose(c||r),p=Ce,h!==null){const Ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Qe=!1;Ve.length!==q.cameras.length&&(q.cameras.length=0,Qe=!0);for(let Oe=0;Oe<Ve.length;Oe++){const vt=Ve[Oe];let Mt=null;if(f!==null)Mt=f.getViewport(vt);else{const qt=u.getViewSubImage(d,vt);Mt=qt.viewport,Oe===0&&(e.setRenderTargetTextures(S,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(S))}let yt=G[Oe];yt===void 0&&(yt=new ei,yt.layers.enable(Oe),yt.viewport=new sn,G[Oe]=yt),yt.matrix.fromArray(vt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(vt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Oe===0&&(q.matrix.copy(yt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Qe===!0&&q.cameras.push(yt)}const Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Oe=u.getDepthInformation(Ve[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,i.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Ve.length;Oe++){const vt=Ve[Oe].camera;if(vt){let Mt=x[vt];Mt||(Mt=new lm,x[vt]=Mt);const yt=u.getCameraImage(vt);Mt.sourceTexture=yt}}}}for(let Ve=0;Ve<I.length;Ve++){const Qe=R[Ve],Ie=I[Ve];Qe!==null&&Ie!==void 0&&Ie.update(Qe,Ce,c||r)}ve&&ve(de,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),p=null}const $e=new mm;$e.setAnimationLoop(We),this.setAnimationLoop=function(de){ve=de},this.dispose=function(){}}}const m1=new _t,wm=new bt;wm.set(-1,0,0,0,1,0,0,0,1);function g1(s,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,cm(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,v,T,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?o(g,x):x.isMeshLambertMaterial?(o(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(o(g,x),u(g,x)):x.isMeshPhongMaterial?(o(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(o(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,S)):x.isMeshMatcapMaterial?(o(g,x),p(g,x)):x.isMeshDepthMaterial?o(g,x):x.isMeshDistanceMaterial?(o(g,x),_(g,x)):x.isMeshNormalMaterial?o(g,x):x.isLineBasicMaterial?(r(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,T):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function o(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===$n&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===$n&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);const v=e.get(x),T=v.envMap,S=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(wm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function r(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,T){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=T*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===$n&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){const v=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function x1(s,e,t,n){let i={},o={};function r(v,T){const S=T.program;n.uniformBlockBinding(v,S,i[v.id])}function a(v,T){let S=i[v.id];S===void 0&&(p(v),S=l(v),i[v.id]=S,v.addEventListener("dispose",g));const I=T.program;n.updateUBOMapping(v,I);const R=e.render.frame;o[v.id]!==R&&(c(v),o[v.id]=R)}function l(v){const T=s.createBuffer(),S=v.__size,I=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,I),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(v){const T=i[v.id],S=v.uniforms,I=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let R=0,m=S.length;R<m;R++){const y=S[R];if(Array.isArray(y))for(let L=0,O=y.length;L<O;L++)h(y[L],R,L,I);else h(y,R,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,S,I){if(d(v,T,S,I)===!0){const R=v.__offset,m=v.value;if(Array.isArray(m)){let y=0;for(let L=0;L<m.length;L++){const O=m[L],U=_(O,!0);u(O,v.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,v.__data)}}function u(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function d(v,T,S,I){const R=v.value,m=T+"_"+S;if(Array.isArray(R)){I[m]===void 0&&(I[m]=[]);const y=I[m];let L=!1;for(let O=0;O<R.length;O++)f(R[O],y,O)===!0&&(L=!0);return L}return f(R,I,m)}function f(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{const I=T[S];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function p(v){const T=v.uniforms;let S=0;const I=16;for(let m=0,y=T.length;m<y;m++){const L=Array.isArray(T[m])?T[m]:[T[m]];for(let O=0,U=L.length;O<U;O++){const G=L[O],q=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(T[m])||Array.isArray(G.value);let J=S;for(let ne=0,Se=q.length;ne<Se;ne++){const te=q[ne],he=_(te,z),ve=S%I,We=ve%he.boundary,$e=ve+We;S+=We,$e!==0&&I-$e<he.storage&&(S+=I-$e),ne===0&&(J=S),S+=he.storage}const j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((S-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}const R=S%I;return R>0&&(S+=I-R),v.__size=S,v.__cache={},this}function _(v,T){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const T=v.target;T.removeEventListener("dispose",g),s.deleteBuffer(i[T.id]),delete i[T.id],delete o[T.id]}function x(){for(const v in i)s.deleteBuffer(i[v]);i={},o={}}return{bind:r,update:a,dispose:x}}const _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function v1(){return Li===null&&(Li=new kd(_1,16,16,oo,Vi),Li.name="DFG_LUT",Li.minFilter=Vn,Li.magFilter=Vn,Li.wrapS=Fi,Li.wrapT=Fi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class M1{constructor(e={}){const{canvas:t=qg(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ri}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=f,g=new Set([Nd,Ld,Id]),x=new Set([ri,Hi,sa,Qo,Rd,Cd]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let I=null,R=null;const m=[],y=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let U=!1,G=null,q=null,z=null,J=null;this._outputColorSpace=ft;let j=0,ne=0,Se=null,te=-1,he=null;const ve=new sn,We=new sn;let $e=null;const de=new ht(0);let Ce=0,Ve=t.width,Qe=t.height,Ie=1,st=null,Pt=null;const Oe=new sn(0,0,Ve,Qe),vt=new sn(0,0,Ve,Qe);let Mt=!1;const yt=new ca,qt=new Hd;let jt=!1,gn=!1;const Ht=new _t,On=new w,Vt=new sn,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function ie(){return Se===null?Ie:1}let B=n;function ze(A,H){return t.getContext(A,H)}let Ue,et,ge,at,Fe,Pe,D,M,Z,_e,le,ye,Me,oe,se,be,k,ue,ee,Ee,Te,Ae,je;try{const A={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wd}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",Be,!1),B===null){const H="webgl2";if(B=ze(H,A),B===null)throw ze(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(A){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),xt("WebGLRenderer: "+A.message),A}function Ct(){Ue=new by(B),Ue.init(),Te=new h1(B,Ue),et=new uy(B,Ue,e,Te),ge=new l1(B,Ue),et.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),q=B.createFramebuffer(),z=B.createFramebuffer(),J=B.createFramebuffer(),at=new Ey(B),Fe=new ZS,Pe=new c1(B,Ue,ge,Fe,et,Te,at),D=new Sy(O),M=new R_(B),Ae=new hy(B,M),Z=new Ty(B,M,at,Ae),_e=new Ry(B,Z,M,Ae,at),ue=new Ay(B,et,Pe),se=new fy(Fe),le=new qS(O,D,Ue,et,Ae,se),ye=new g1(O,Fe),Me=new $S,oe=new n1(Ue),k=new cy(O,D,ge,_e,p,l),be=new a1(O,_e,et),je=new x1(B,at,et,ge),ee=new dy(B,Ue,at),Ee=new wy(B,Ue,at),at.programs=le.programs,O.capabilities=et,O.extensions=Ue,O.properties=Fe,O.renderLists=Me,O.shadowMap=be,O.state=ge,O.info=at}_!==ri&&(L=new Py(_,t.width,t.height,a,i,o));const Re=new p1(O,B);this.xr=Re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(A){A!==void 0&&(Ie=A,this.setSize(Ve,Qe,!1))},this.getSize=function(A){return A.set(Ve,Qe)},this.setSize=function(A,H,re=!0){if(Re.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=A,Qe=H,t.width=Math.floor(A*Ie),t.height=Math.floor(H*Ie),re===!0&&(t.style.width=A+"px",t.style.height=H+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Ve*Ie,Qe*Ie).floor()},this.setDrawingBufferSize=function(A,H,re){Ve=A,Qe=H,Ie=re,t.width=Math.floor(A*re),t.height=Math.floor(H*re),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(_===ri){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ve)},this.getViewport=function(A){return A.copy(Oe)},this.setViewport=function(A,H,re,$){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,H,re,$),ge.viewport(ve.copy(Oe).multiplyScalar(ie()).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,H,re,$){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,H,re,$),ge.scissor(We.copy(vt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(A){ge.setScissorTest(Mt=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){Pt=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,re=!0){let $=0;if(A){let Q=!1;if(Se!==null){const Ne=Se.texture.format;Q=g.has(Ne)}if(Q){const Ne=Se.texture.type,Ye=x.has(Ne),Le=k.getClearColor(),ke=k.getClearAlpha(),qe=Le.r,gt=Le.g,Dt=Le.b;Ye?(v[0]=qe,v[1]=gt,v[2]=Dt,v[3]=ke,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=qe,T[1]=gt,T[2]=Dt,T[3]=ke,B.clearBufferiv(B.COLOR,0,T))}else $|=B.COLOR_BUFFER_BIT}H&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),k.dispose(),Me.dispose(),oe.dispose(),Pe.dispose(),Fe.dispose(),D.dispose(),_e.dispose(),Z.dispose(),Ae.dispose(),je.dispose(),le.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Ws),Re.removeEventListener("sessionend",cr),ci.stop()};function ot(A){A.preventDefault(),Bl("WebGLRenderer: Context Lost."),U=!0}function At(){Bl("WebGLRenderer: Context Restored."),U=!1;const A=at.autoReset,H=be.enabled,re=be.autoUpdate,$=be.needsUpdate,Q=be.type;Ct(),at.autoReset=A,be.enabled=H,be.autoUpdate=re,be.needsUpdate=$,be.type=Q}function Be(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){const H=A.target;H.removeEventListener("dispose",Zt),Tn(H)}function Tn(A){Ei(A),Fe.remove(A)}function Ei(A){const H=Fe.get(A).programs;H!==void 0&&(H.forEach(function(re){le.releaseProgram(re)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,re,$,Q,Ne){H===null&&(H=bn);const Ye=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Le=mr(A,H,re,$,Q);ge.setMaterial($,Ye);let ke=re.index,qe=1;if($.wireframe===!0){if(ke=Z.getWireframeAttribute(re),ke===void 0)return;qe=2}const gt=re.drawRange,Dt=re.attributes.position;let Ze=gt.start*qe,It=(gt.start+gt.count)*qe;Ne!==null&&(Ze=Math.max(Ze,Ne.start*qe),It=Math.min(It,(Ne.start+Ne.count)*qe)),ke!==null?(Ze=Math.max(Ze,0),It=Math.min(It,ke.count)):Dt!=null&&(Ze=Math.max(Ze,0),It=Math.min(It,Dt.count));const xn=It-Ze;if(xn<0||xn===1/0)return;Ae.setup(Q,$,Le,re,ke);let $t,en=ee;if(ke!==null&&($t=M.get(ke),en=Ee,en.setIndex($t)),Q.isMesh)$.wireframe===!0?(ge.setLineWidth($.wireframeLinewidth*ie()),en.setMode(B.LINES)):en.setMode(B.TRIANGLES);else if(Q.isLine){let wn=$.linewidth;wn===void 0&&(wn=1),ge.setLineWidth(wn*ie()),Q.isLineSegments?en.setMode(B.LINES):Q.isLineLoop?en.setMode(B.LINE_LOOP):en.setMode(B.LINE_STRIP)}else Q.isPoints?en.setMode(B.POINTS):Q.isSprite&&en.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))en.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const wn=Q._multiDrawStarts,Xe=Q._multiDrawCounts,pn=Q._multiDrawCount,Ot=ke?M.get(ke).bytesPerElement:1,hi=Fe.get($).currentProgram.getUniforms();for(let vn=0;vn<pn;vn++)hi.setValue(B,"_gl_DrawID",vn),en.render(wn[vn]/Ot,Xe[vn])}else if(Q.isInstancedMesh)en.renderInstances(Ze,xn,Q.count);else if(re.isInstancedBufferGeometry){const wn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Xe=Math.min(re.instanceCount,wn);en.renderInstances(Ze,xn,Xe)}else en.render(Ze,xn)};function co(A,H,re,$){G!==null&&A.isNodeMaterial&&G.setObject($,A),jt===!0&&se.setState(A,re,!1),A.transparent===!0&&A.side===ut&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,ps(A,H,$),A.side=gi,A.needsUpdate=!0,ps(A,H,$),A.side=ut):ps(A,H,$)}this.compile=function(A,H,re=null){re===null&&(re=A),G!==null&&G.renderStart(A,H,re),R=oe.get(re),R.init(H),y.push(R),re.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),A!==re&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),R.setupLights(),G!==null&&G.updateLights(R.state.lightsArray),gn=this.localClippingEnabled,jt=se.init(this.clippingPlanes,gn),jt===!0&&se.setGlobalState(this.clippingPlanes,H),G!==null&&be.render(R.state.shadowsArray,re,H);const $=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ne=Q.material;if(Ne)if(Array.isArray(Ne))for(let Ye=0;Ye<Ne.length;Ye++){const Le=Ne[Ye];co(Le,re,H,Q),$.add(Le)}else co(Ne,re,H,Q),$.add(Ne)}),R=y.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(A,H,re=null){const $=this.compile(A,H,re);return new Promise(Q=>{function Ne(){if($.forEach(function(Ye){const ke=Fe.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&$.delete(Ye)}),$.size===0){Q(A);return}setTimeout(Ne,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Vs=null;function fs(A){Vs&&Vs(A)}function Ws(){ci.stop()}function cr(){ci.start()}const ci=new mm;ci.setAnimationLoop(fs),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(A){Vs=A,Re.setAnimationLoop(A),A===null?ci.stop():ci.start()},Re.addEventListener("sessionstart",Ws),Re.addEventListener("sessionend",cr),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(A,H);const re=Re.enabled===!0&&Re.isPresenting===!0,$=L!==null&&(Se===null||re)&&L.begin(O,Se);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(H),H=Re.getCamera()),A.isScene===!0&&A.onBeforeRender(O,A,H,Se),R=oe.get(A,y.length),R.init(H),R.state.textureUnits=Pe.getTextureUnits(),y.push(R),Ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?qt.setFromArrayCamera(H):yt.setFromProjectionMatrix(Ht,Ti,H.reversedDepth),gn=this.localClippingEnabled,jt=se.init(this.clippingPlanes,gn),I=Me.get(A,m.length),I.init(),m.push(I),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){const Ye=O.xr.getDepthSensingMesh();Ye!==null&&hr(Ye,H,-1/0,O.sortObjects)}hr(A,H,0,O.sortObjects),I.finish(),G!==null&&G.updateLights(R.state.lightsArray),O.sortObjects===!0&&I.sort(st,Pt),W=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,W&&k.addToRenderList(I,A),this.info.autoReset===!0&&this.info.reset(),jt===!0&&se.beginShadows();const Q=R.state.shadowsArray;if(be.render(Q,A,H),jt===!0&&se.endShadows(),($&&L.hasRenderPass())===!1){const Ye=I.opaque,Le=I.transmissive;if(R.setupLights(),H.isArrayCamera){const ke=H.cameras;if(Le.length>0)for(let qe=0,gt=ke.length;qe<gt;qe++){const Dt=ke[qe];uo(Ye,Le,A,Dt)}W&&k.render(A);for(let qe=0,gt=ke.length;qe<gt;qe++){const Dt=ke[qe];ho(I,A,Dt,Dt.viewport)}}else Le.length>0&&uo(Ye,Le,A,H),W&&k.render(A),ho(I,A,H)}Se!==null&&ne===0&&(Pe.updateMultisampleRenderTarget(Se),Pe.updateRenderTargetMipmap(Se)),$&&L.end(O),A.isScene===!0&&A.onAfterRender(O,A,H),Ae.resetDefaultState(),te=-1,he=null,y.pop(),y.length>0?(R=y[y.length-1],Pe.setTextureUnits(R.state.textureUnits),jt===!0&&se.setGlobalState(O.clippingPlanes,R.state.camera)):R=null,m.pop(),m.length>0?I=m[m.length-1]:I=null,G!==null&&G.renderEnd()};function hr(A,H,re,$){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){const Ye=H.isArrayCamera?qt:yt;if(!A.frustumCulled||A.intersectsFrustum(Ye)){$&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ht);const Le=_e.update(A),ke=A.material;ke.visible&&I.push(A,Le,ke,re,Vt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Ye=H.isArrayCamera?qt:yt;if(!A.frustumCulled||A.intersectsFrustum(Ye)){const Le=_e.update(A),ke=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Vt.copy(Le.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(Ht)),Array.isArray(ke)){const qe=Le.groups;for(let gt=0,Dt=qe.length;gt<Dt;gt++){const Ze=qe[gt],It=ke[Ze.materialIndex];It&&It.visible&&I.push(A,Le,It,re,Vt.z,Ze,H)}}else ke.visible&&I.push(A,Le,ke,re,Vt.z,null,H)}}}const Ne=A.children;for(let Ye=0,Le=Ne.length;Ye<Le;Ye++)hr(Ne[Ye],H,re,$)}function ho(A,H,re,$){const{opaque:Q,transmissive:Ne,transparent:Ye}=A;R.setupLightsView(re),jt===!0&&se.setGlobalState(O.clippingPlanes,re),$&&ge.viewport(ve.copy($)),Q.length>0&&Ai(Q,H,re),Ne.length>0&&Ai(Ne,H,re),Ye.length>0&&Ai(Ye,H,re),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function uo(A,H,re,$){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[$.id]===void 0){const Ze=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[$.id]=new zi(1,1,{generateMipmaps:!0,type:Ze?Vi:ri,minFilter:Bi,samples:Math.max(4,et.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}const Ne=R.state.transmissionRenderTarget[$.id],Ye=$.viewport||ve;Ne.setSize(Ye.z*O.transmissionResolutionScale,Ye.w*O.transmissionResolutionScale);const Le=O.getRenderTarget(),ke=O.getActiveCubeFace(),qe=O.getActiveMipmapLevel();O.setRenderTarget(Ne),O.getClearColor(de),Ce=O.getClearAlpha(),Ce<1&&O.setClearColor(16777215,.5),O.clear(),W&&k.render(re);const gt=O.toneMapping;O.toneMapping=cs;const Dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),R.setupLightsView($),jt===!0&&se.setGlobalState(O.clippingPlanes,$),Ai(A,re,$),Pe.updateMultisampleRenderTarget(Ne),Pe.updateRenderTargetMipmap(Ne),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let It=0,xn=H.length;It<xn;It++){const $t=H[It],{object:en,geometry:wn,material:Xe,group:pn}=$t;if(Xe.side===ut&&en.layers.test($.layers)){const Ot=Xe.side;Xe.side=$n,Xe.needsUpdate=!0,dr(en,re,$,wn,Xe,pn),Xe.side=Ot,Xe.needsUpdate=!0,Ze=!0}}Ze===!0&&(Pe.updateMultisampleRenderTarget(Ne),Pe.updateRenderTargetMipmap(Ne))}O.setRenderTarget(Le,ke,qe),O.setClearColor(de,Ce),Dt!==void 0&&($.viewport=Dt),O.toneMapping=gt}function Ai(A,H,re){const $=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ne=A.length;Q<Ne;Q++){const Ye=A[Q],{object:Le,geometry:ke,group:qe}=Ye;let gt=Ye.material;gt.allowOverride===!0&&$!==null&&(gt=$),Le.layers.test(re.layers)&&dr(Le,H,re,ke,gt,qe)}}function dr(A,H,re,$,Q,Ne){G!==null&&Q.isNodeMaterial&&G.setObject(A,Q),A.onBeforeRender(O,H,re,$,Q,Ne),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(O,H,re,$,A,Ne),Q.transparent===!0&&Q.side===ut&&Q.forceSinglePass===!1?(Q.side=$n,Q.needsUpdate=!0,O.renderBufferDirect(re,H,$,Q,A,Ne),Q.side=gi,Q.needsUpdate=!0,O.renderBufferDirect(re,H,$,Q,A,Ne),Q.side=ut):O.renderBufferDirect(re,H,$,Q,A,Ne),A.onAfterRender(O,H,re,$,Q,Ne)}function ur(A){let H=0;for(const re of A)re.texture!==null&&H++;return H}function ps(A,H,re){H.isScene!==!0&&(H=bn);const $=Fe.get(A),Q=R.state.lights,Ne=R.state.shadowsArray,Ye=Q.state.version,Le=le.getParameters(A,Q.state,Ne,H,re,R.state.lightProbeGridArray),ke=le.getProgramCacheKey(Le);let qe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;const gt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=D.get(A.envMap||$.environment,gt),$.envMapRotation=$.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",Zt),qe=new Map,$.programs=qe,$.programVariants=new Map);let Dt=qe.get(ke);if(Dt!==void 0){if($.currentProgram===Dt&&$.lightsStateVersion===Ye)return pr(A,Le),Dt}else Le.uniforms=le.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,re,Le),A.onBeforeCompile(Le,O),Dt=le.acquireProgram(Le,ke),qe.set(ke,Dt),$.uniforms=Le.uniforms;const Ze=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=se.uniform),pr(A,Le),$.needsLights=ba(A),$.lightsStateVersion=Ye,$.needsLights&&(Ze.ambientLightColor.value=Q.state.ambient,Ze.lightProbe.value=Q.state.probe,Ze.sunLights.value=Q.state.sun,Ze.sunLightShadows.value=Q.state.sunShadow,Ze.directionalLights.value=Q.state.directional,Ze.directionalLightShadows.value=Q.state.directionalShadow,Ze.spotLights.value=Q.state.spot,Ze.spotLightShadows.value=Q.state.spotShadow,Ze.rectAreaLights.value=Q.state.rectArea,Ze.ltc_1.value=Q.state.rectAreaLTC1,Ze.ltc_2.value=Q.state.rectAreaLTC2,Ze.pointLights.value=Q.state.point,Ze.pointLightShadows.value=Q.state.pointShadow,Ze.hemisphereLights.value=Q.state.hemi,Ze.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ze.sunShadowCascade.value=Q.state.sunShadowCascade,Ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ze.spotLightMatrix.value=Q.state.spotLightMatrix,Ze.spotLightMap.value=Q.state.spotLightMap,Ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=ur(R.state.lightProbeGridArray),$.currentProgram=Dt,$.uniformsList=null,Dt}function Sa(A,H,re,$,Q){const Ne=Fe.get(A),Ye=Ne.currentProgram.id+","+$+","+Q;let Le=Ne.programVariants.get(Ye);return Le===void 0?(Le=ps(A,H,re),Ne.programVariants.set(Ye,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=$,Ne.toneMapping=Q),Le}function fr(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Cl.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function pr(A,H){const re=Fe.get(A);re.outputColorSpace=H.outputColorSpace,re.batching=H.batching,re.batchingColor=H.batchingColor,re.instancing=H.instancing,re.instancingColor=H.instancingColor,re.instancingMorph=H.instancingMorph,re.skinning=H.skinning,re.morphTargets=H.morphTargets,re.morphNormals=H.morphNormals,re.morphColors=H.morphColors,re.morphTargetsCount=H.morphTargetsCount,re.numClippingPlanes=H.numClippingPlanes,re.numIntersection=H.numClipIntersection,re.vertexAlphas=H.vertexAlphas,re.vertexTangents=H.vertexTangents,re.toneMapping=H.toneMapping}function mr(A,H,re,$,Q){H.isScene!==!0&&(H=bn),Pe.resetTextureUnits();const Ne=H.fog,Ye=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Le=Se===null?O.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:kt.workingColorSpace,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qe=D.get($.envMap||Ye,ke),gt=$.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Dt=!!re.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ze=!!re.morphAttributes.position,It=!!re.morphAttributes.normal,xn=!!re.morphAttributes.color;let $t=cs;$.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&($t=O.toneMapping);const en=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,wn=en!==void 0?en.length:0,Xe=Fe.get($),pn=R.state.lights;if(jt===!0&&(gn===!0||A!==he)){const an=A===he&&$.id===te;se.setState($,A,an)}let Ot=!1,hi=!1;$.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==pn.state.version||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==qe||$.fog===!0&&Xe.fog!==Ne||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==se.numPlanes||Xe.numIntersection!==se.numIntersection)||Xe.vertexAlphas!==gt||Xe.vertexTangents!==Dt||Xe.morphTargets!==Ze||Xe.morphNormals!==It||Xe.morphColors!==xn||Xe.morphTargetsCount!==wn||Xe.numLightProbeGrids!==ur(R.state.lightProbeGridArray)?Ot=!0:(Xe.outputColorSpace!==Le||Xe.toneMapping!==$t)&&(hi=!0):(Ot=!0,Xe.__version=$.version);let vn=Xe.currentProgram;(Ot===!0||hi===!0)&&(vn=hi===!0?Sa($,H,Q,Le,$t):ps($,H,Q),G&&$.isNodeMaterial&&G.onUpdateProgram($,vn,Xe));let Ri=!1,_i=!1,Ci=!1;const Gt=vn.getUniforms(),Mn=Xe.uniforms;if(ge.useProgram(vn.program)&&(Ri=!0,_i=!0,Ci=!0),$.id!==te&&(te=$.id,_i=!0),Ri||he!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Gt.setValue(B,"projectionMatrix",A.projectionMatrix),Gt.setValue(B,"viewMatrix",A.matrixWorldInverse);const yn=Gt.map.cameraPosition;yn!==void 0&&yn.setValue(B,On.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&Gt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Gt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),he!==A&&(he=A,_i=!0,Ci=!0)}if(Xe.needsLights&&(pn.state.sunShadowMap.length>0&&Gt.setValue(B,"sunShadowMap",pn.state.sunShadowMap,Pe),pn.state.directionalShadowMap.length>0&&Gt.setValue(B,"directionalShadowMap",pn.state.directionalShadowMap,Pe),pn.state.spotShadowMap.length>0&&Gt.setValue(B,"spotShadowMap",pn.state.spotShadowMap,Pe),pn.state.pointShadowMap.length>0&&Gt.setValue(B,"pointShadowMap",pn.state.pointShadowMap,Pe)),Q.isSkinnedMesh){Gt.setOptional(B,Q,"bindMatrix"),Gt.setOptional(B,Q,"bindMatrixInverse");const an=Q.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Gt.setValue(B,"boneTexture",an.boneTexture,Pe))}Q.isBatchedMesh&&(Gt.setOptional(B,Q,"batchingTexture"),Gt.setValue(B,"batchingTexture",Q._matricesTexture,Pe),Gt.setOptional(B,Q,"batchingIdTexture"),Gt.setValue(B,"batchingIdTexture",Q._indirectTexture,Pe),Gt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Gt.setValue(B,"batchingColorTexture",Q._colorsTexture,Pe));const Jn=re.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ue.update(Q,re,vn),(_i||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,Gt.setValue(B,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(Mn.envMapIntensity.value=H.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=v1()),_i){if(Gt.setValue(B,"toneMappingExposure",O.toneMappingExposure),Xe.needsLights&&gr(Mn,Ci),Ne&&$.fog===!0&&ye.refreshFogUniforms(Mn,Ne),ye.refreshMaterialUniforms(Mn,$,Ie,Qe,R.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const an=S;let yn=0;for(const di of R.state.lightProbeGridArray)di.texture!==null&&(an.textures[yn]=di.texture,an.min[yn]=di.boundingBox.min,an.max[yn]=di.boundingBox.max,an.resolution[yn]=di.resolution,yn++);for(const di in an)an[di].length=yn;Mn.probesSH.value=an.textures,Mn.probesMin.value=an.min,Mn.probesMax.value=an.max,Mn.probesResolution.value=an.resolution}Cl.upload(B,fr(Xe),Mn,Pe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cl.upload(B,fr(Xe),Mn,Pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Gt.setValue(B,"center",Q.center),Gt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),Gt.setValue(B,"normalMatrix",Q.normalMatrix),Gt.setValue(B,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){const an=$.uniformsGroups;for(let yn=0,di=an.length;yn<di;yn++){const _r=an[yn];je.update(_r,vn),je.bind(_r,vn)}}return vn}function gr(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function ba(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return Se},this.setRenderTargetTextures=function(A,H,re){const $=Fe.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=H,Fe.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:re,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const re=Fe.get(A);re.__webglFramebuffer=H,re.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,re=0){Se=A,j=H,ne=re;let $=null,Q=!1,Ne=!1;if(A){const Le=Fe.get(A);if(Le.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,Le.__webglFramebuffer),ve.copy(A.viewport),We.copy(A.scissor),$e=A.scissorTest,ge.viewport(ve),ge.scissor(We),ge.setScissorTest($e),te=-1;return}else if(Le.__webglFramebuffer===void 0)Pe.setupRenderTarget(A);else if(Le.__hasExternalTextures)Pe.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const gt=A.depthTexture;if(Le.__boundDepthTexture!==gt){if(gt!==null&&Fe.has(gt)&&(A.width!==gt.image.width||A.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(A)}}const ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);const qe=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?$=qe[H][re]:$=qe[H],Q=!0):A.samples>0&&Pe.useMultisampledRTT(A)===!1?$=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[re]:$=qe,ve.copy(A.viewport),We.copy(A.scissor),$e=A.scissorTest}else ve.copy(Oe).multiplyScalar(Ie).floor(),We.copy(vt).multiplyScalar(Ie).floor(),$e=Mt;if(re!==0&&($=q),ge.bindFramebuffer(B.FRAMEBUFFER,$)&&ge.drawBuffers(A,$),ge.viewport(ve),ge.scissor(We),ge.setScissorTest($e),Q){const Le=Fe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,re)}else if(Ne){const Le=H;for(let ke=0;ke<A.textures.length;ke++){const qe=Fe.get(A.textures[ke]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ke,qe.__webglTexture,re,Le)}}else if(A!==null&&re!==0){const Le=Fe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,re)}te=-1};function xr(A){const H=Fe.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=et.textureFormatReadable(A.format),H.__typeReadable=et.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,re,$,Q,Ne,Ye,Le=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke){ge.bindFramebuffer(B.FRAMEBUFFER,ke);try{const qe=A.textures[Le],gt=qe.format,Dt=qe.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);const Ze=xr(qe);if(Ze.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-$&&re>=0&&re<=A.height-Q&&B.readPixels(H,re,$,Q,Te.convert(gt),Te.convert(Dt),Ne)}finally{const qe=Se!==null?Fe.get(Se).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,H,re,$,Q,Ne,Ye,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke)if(H>=0&&H<=A.width-$&&re>=0&&re<=A.height-Q){ge.bindFramebuffer(B.FRAMEBUFFER,ke);const qe=A.textures[Le],gt=qe.format,Dt=qe.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);const Ze=xr(qe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.bufferData(B.PIXEL_PACK_BUFFER,Ne.byteLength,B.STREAM_READ),B.readPixels(H,re,$,Q,Te.convert(gt),Te.convert(Dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const xn=Se!==null?Fe.get(Se).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,xn);const $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zg(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ne),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(It),B.deleteSync($t),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,re=0){const $=Math.pow(2,-re),Q=Math.floor(A.image.width*$),Ne=Math.floor(A.image.height*$),Ye=H!==null?H.x:0,Le=H!==null?H.y:0;Pe.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,re,0,0,Ye,Le,Q,Ne),ge.unbindTexture()},this.copyTextureToTexture=function(A,H,re=null,$=null,Q=0,Ne=0){let Ye,Le,ke,qe,gt,Dt,Ze,It,xn;const $t=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(re!==null)Ye=re.max.x-re.min.x,Le=re.max.y-re.min.y,ke=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,gt=re.min.y,Dt=re.isBox3?re.min.z:0;else{const Gt=Math.pow(2,-Q);Ye=Math.floor($t.width*Gt),Le=Math.floor($t.height*Gt),A.isDataArrayTexture?ke=$t.depth:A.isData3DTexture?ke=Math.floor($t.depth*Gt):ke=1,qe=0,gt=0,Dt=0}$!==null?(Ze=$.x,It=$.y,xn=$.z):(Ze=0,It=0,xn=0);const en=Te.convert(H.format),wn=Te.convert(H.type);let Xe;H.isData3DTexture?(Pe.setTexture3D(H,0),Xe=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Pe.setTexture2DArray(H,0),Xe=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(H,0),Xe=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);const pn=ge.getParameter(B.UNPACK_ROW_LENGTH),Ot=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),hi=ge.getParameter(B.UNPACK_SKIP_PIXELS),vn=ge.getParameter(B.UNPACK_SKIP_ROWS),Ri=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,$t.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$t.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),ge.pixelStorei(B.UNPACK_SKIP_ROWS,gt),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Dt);const _i=A.isDataArrayTexture||A.isData3DTexture,Ci=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const Gt=Fe.get(A),Mn=Fe.get(H),Jn=Fe.get(Gt.__renderTarget),an=Fe.get(Mn.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let yn=0;yn<ke;yn++)_i&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,Q,Dt+yn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(H).__webglTexture,Ne,xn+yn)),B.blitFramebuffer(qe,gt,qe+Ye,gt+Le,Ze,It,Ze+Ye,It+Le,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Fe.has(A)){const Gt=Fe.get(A),Mn=Fe.get(H);ge.bindFramebuffer(B.READ_FRAMEBUFFER,z),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,J);for(let Jn=0;Jn<ke;Jn++)_i?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.__webglTexture,Q,Dt+Jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Gt.__webglTexture,Q),Ci?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,Ne,xn+Jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,Ne),Q!==0?B.blitFramebuffer(qe,gt,qe+Ye,gt+Le,Ze,It,Ze+Ye,It+Le,B.COLOR_BUFFER_BIT,B.NEAREST):Ci?B.copyTexSubImage3D(Xe,Ne,Ze,It,xn+Jn,qe,gt,Ye,Le):B.copyTexSubImage2D(Xe,Ne,Ze,It,qe,gt,Ye,Le);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ci?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Xe,Ne,Ze,It,xn,Ye,Le,ke,en,wn,$t.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Xe,Ne,Ze,It,xn,Ye,Le,ke,en,$t.data):B.texSubImage3D(Xe,Ne,Ze,It,xn,Ye,Le,ke,en,wn,$t):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ne,Ze,It,Ye,Le,en,wn,$t.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ne,Ze,It,$t.width,$t.height,en,$t.data):B.texSubImage2D(B.TEXTURE_2D,Ne,Ze,It,Ye,Le,en,wn,$t);ge.pixelStorei(B.UNPACK_ROW_LENGTH,pn),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,hi),ge.pixelStorei(B.UNPACK_SKIP_ROWS,vn),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Ri),Ne===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Xe),ge.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&Pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Pe.setTextureCube(A,0):A.isData3DTexture?Pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Pe.setTexture2DArray(A,0):Pe.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){j=0,ne=0,Se=null,ge.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}}function y1(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=sp(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);const p=sp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function sp(s){let e,t,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}const r=new e(o),a=new Cn(r,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function op(s,e){if(e===Ug)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ud||e===Wp){let t=s.getIndex();if(t===null){const o=[],r=s.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)o.push(a);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ud)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Em(s){const e=new Map,t=new Map,n=s.clone();return Am(s,n,function(i,o){e.set(o,i),t.set(i,o)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const o=i,r=e.get(i),a=r.skeleton.bones;o.skeleton=r.skeleton.clone(),o.bindMatrix.copy(r.bindMatrix),o.skeleton.bones=a.map(function(l){return t.get(l)}),o.bind(o.skeleton,o.bindMatrix)}),n}function Am(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Am(s.children[n],e.children[n],t)}class pa extends ao{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new E1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new B1(t)}),this.register(function(t){return new z1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new rp(t,Bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rp(t,Bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new k1(t)})}load(e,t,n,i){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Os.extractUrlBase(e);r=Os.resolveURL(c,this.path)}else r=Os.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Wl(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let o;const r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rm){try{r[Bt.KHR_BINARY_GLTF]=new G1(e)}catch(u){i&&i(u);return}o=JSON.parse(r[Bt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new eb(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Bt.KHR_MATERIALS_UNLIT:r[u]=new T1;break;case Bt.KHR_DRACO_MESH_COMPRESSION:r[u]=new H1(o,this.dracoLoader);break;case Bt.KHR_TEXTURE_TRANSFORM:r[u]=new V1;break;case Bt.KHR_MESH_QUANTIZATION:r[u]=new W1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,o){n.parse(e,t,i,o)})}}function S1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function mn(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class b1{constructor(e){this.parser=e,this.name=Bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let c;const h=new ht(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ti);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new gd(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new h_(h),c.distance=u;break;case"spot":c=new l_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class T1{constructor(){this.name=Bt.KHR_MATERIALS_UNLIT}getMaterialType(){return ce}extendParams(e,t,n){const i=[];e.color=new ht(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],ti),e.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",o.baseColorTexture,ft))}return Promise.all(i)}}class w1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class E1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const o=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Et(o,o)}return Promise.all(i)}}class A1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class R1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class C1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class P1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const o=n.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ti)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class I1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class L1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const o=n.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(o[0],o[1],o[2],ti),Promise.all(i)}}class N1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_IOR}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class D1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const o=n.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(o[0],o[1],o[2],ti),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ft)),Promise.all(i)}}class O1{constructor(e){this.parser=e,this.name=Bt.EXT_MATERIALS_BUMP}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class U1{constructor(e){this.parser=e,this.name=Bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return mn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=mn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class F1{constructor(e){this.parser=e,this.name=Bt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}}class B1{constructor(e){this.parser=e,this.name=Bt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class z1{constructor(e){this.parser=e,this.name=Bt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class rp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class k1{constructor(e){this.name=Bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const _=new _t,g=new w,x=new xi,v=new w(1,1,1),T=new Xt(p.geometry,p.material,d);for(let I=0;I<d;I++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,I),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,I),l.SCALE&&v.fromBufferAttribute(l.SCALE,I),T.setMatrixAt(I,_.compose(g,x,v));let S=null;for(const I in l)if(I==="_COLOR_0"){const R=l[I];T.instanceColor=new zl(R.array,R.itemSize,R.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(S===null){const m=T.geometry;S=new Jt,S.name=m.name;for(const y in m.attributes)S.setAttribute(y,m.attributes[y]);for(const y in m.morphAttributes)S.morphAttributes[y]=m.morphAttributes[y];m.index!==null&&S.setIndex(m.index),S.morphTargetsRelative=m.morphTargetsRelative;for(const y of m.groups)S.addGroup(y.start,y.count,y.materialIndex);m.boundingBox!==null&&(S.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(S.boundingSphere=m.boundingSphere.clone()),S.drawRange.start=m.drawRange.start,S.drawRange.count=m.drawRange.count,S.userData=Object.assign({},m.userData),T.geometry=S}const R=l[I];S.setAttribute(I,new zl(R.array,R.itemSize,R.normalized))}hn.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Rm="glTF",Hr=12,ap={JSON:1313821514,BIN:5130562};class G1{constructor(e){this.name=Bt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Hr,o=new DataView(e,Hr);let r=0;for(;r<i;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===ap.JSON){const c=new Uint8Array(e,Hr+r,a);this.content=n.decode(c)}else if(l===ap.BIN){const c=Hr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class H1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=vd[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=vd[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=qo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(f)},a,c,ti,d)})})}}class V1{constructor(){this.name=Bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class W1{constructor(){this.name=Bt.KHR_MESH_QUANTIZATION}}class Cm extends ir{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,g=-2*f+3*d,x=f-d,v=1-g,T=x-d+u;for(let S=0;S!==a;S++){const I=r[_+S+a],R=r[_+S+l]*h,m=r[p+S+a],y=r[p+S]*h;o[S]=v*I+T*R+g*m+x*y}return o}}const X1=new xi;class Y1 extends Cm{interpolate_(e,t,n,i){const o=super.interpolate_(e,t,n,i);return X1.fromArray(o).normalize().toArray(o),o}}const fi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},qo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lp={9728:In,9729:Vn,9984:Fp,9985:Tl,9986:qr,9987:Bi},cp={33071:Fi,33648:Nl,10497:un},Mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q1={CUBICSPLINE:void 0,LINEAR:ra,STEP:oa},yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new xe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),s.DefaultMaterial}function to(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K1(s,e,t){let n=!1,i=!1,o=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(o){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function $1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J1(s){let e;const t=s.extensions&&s.extensions[Bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sh(t.attributes):e=s.indices+":"+Sh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Sh(s.targets[n]);return e}function Sh(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Md(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const j1=new _t;class eb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?(this.textureLoader=new o_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new u_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wl(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return to(o,a,i),Ni(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=t.length;i<o;i++){const r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,o=e.length;i<o;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const o=e(t[i]);o&&n.push(o)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Bt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,r){n.load(Os.resolveURL(t.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Mh[i.type],a=qo[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Cn(c,r,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=Mh[i.type],c=qo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(f&&f!==u){const x=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count;let T=t.cache.get(v);T||(_=new c(a,x*f,i.count*f/h),T=new im(_,f/h),t.cache.add(v,T)),g=new Zl(T,l,d%f/h,p)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),g=new Cn(_,l,p);if(i.sparse!==void 0){const x=Mh.SCALAR,v=qo[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,I=new v(r[1],T,i.sparse.count*x),R=new c(r[2],S,i.sparse.count*l);a!==null&&(g=new Cn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,y=I.length;m<y;m++){const L=I[m];if(g.setX(L,R[m*l]),l>=2&&g.setY(L,R[m*l+1]),l>=3&&g.setZ(L,R[m*l+2]),l>=4&&g.setW(L,R[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){const i=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(o.samplers||{})[r.sampler]||{};return h.magFilter=lp[d.magFilter]||Vn,h.minFilter=lp[d.minFilter]||Bi,h.wrapS=cp[d.wrapS]||un,h.wrapT=cp[d.wrapT]||un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==In&&h.minFilter!==Vn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=i.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){const x=new Ln(g);x.needsUpdate=!0,f(x)}),t.load(Os.resolveURL(d,o.path),_,void 0,p)})})}const u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Ni(d,r),d.userData.mimeType=r.mimeType||Q1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Bt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new $l,ki.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new om,ki.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xe}loadMaterial(e){const t=this,n=this.json,i=this.extensions,o=n.materials[e];let r;const a={},l=o.extensions||{},c=[];if(l[Bt.KHR_MATERIALS_UNLIT]){const u=i[Bt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{const u=o.pbrMetallicRoughness||{};if(a.color=new ht(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ti),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=ut);const h=o.alphaMode||yh.OPAQUE;if(h===yh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===yh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==ce&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Et(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==ce&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==ce){const u=o.emissiveFactor;a.emissive=new ht().setRGB(u[0],u[1],u[2],ti)}return o.emissiveTexture!==void 0&&r!==ce&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,ft)),Promise.all(c).then(function(){const u=new r(a);return o.name&&(u.name=o.name),Ni(u,o),t.associations.set(u,{materials:e}),o.extensions&&to(i,u,o),u})}createUniqueName(e){const t=tn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[Bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return hp(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=J1(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Bt.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=hp(new Jt,c,t),c.mode===fi.TRIANGLE_STRIP?d=d.then(f=>op(f,Wp)):c.mode===fi.TRIANGLE_FAN&&(d=d.then(f=>op(f,ud))),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Z1(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],g=r[f];let x;const v=c[f];if(g.mode===fi.TRIANGLES||g.mode===fi.TRIANGLE_STRIP||g.mode===fi.TRIANGLE_FAN||g.mode===void 0){const T=o.isSkinnedMesh===!0,S=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=T&&S?new Lx(_,v):new P(_,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===fi.LINES)x=new Ux(_,v);else if(g.mode===fi.LINE_STRIP)x=new Vd(_,v);else if(g.mode===fi.LINE_LOOP)x=new Fx(_,v);else if(g.mode===fi.POINTS)x=new Wd(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&$1(x,o),x.name=t.createUniqueName(o.name||"mesh_"+e),Ni(x,o),g.extensions&&to(i,x,g),t.assignFinalMaterial(x),u.push(x)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&to(i,u[0],o),u[0];const d=new Je;o.extensions&&to(i,d,o),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ei(pt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zd(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,o=t.joints.length;i<o;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const d=new _t;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gd(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],o=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],_=f.target,g=_.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(r.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],x=[];for(let T=0,S=d.length;T<S;T++){const I=d[T],R=f[T],m=p[T],y=_[T],L=g[T];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();const O=n._createAnimationTracks(I,R,m,y,L);if(O)for(let U=0;U<O.length;U++)x.push(O[U])}const v=new md(o,void 0,x);return Ni(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,j1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new w().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new sm:c.length>1?h=new Je:c.length===1?h=c[0]:h=new hn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Ni(h,o),o.extensions&&to(n,h,o),o.matrix!==void 0){const u=new _t;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,o=new Je;n.name&&(o.name=i.createUniqueName(n.name)),Ni(o,n),n.extensions&&to(t,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?o.add(Em(d)):o.add(d)}const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof ki||d instanceof Ln)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(o),o})}_createAnimationTracks(e,t,n,i,o){const r=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ws[o.path]===ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(ws[o.path]){case ws.weights:h=ha;break;case ws.rotation:h=da;break;case ws.translation:case ws.scale:h=Vl;break;default:switch(n.itemSize){case 1:h=ha;break;case 2:case 3:default:h=Vl;break}break}const u=i.interpolation!==void 0?q1[i.interpolation]:ra,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const _=new h(l[f]+"."+ws[o.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),r.push(_)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Md(t.constructor),i=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)i[o]=t[o]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof da?Y1:Cm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function tb(s,e,t){const n=e.attributes,i=new Yt;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),a.normalized){const h=Md(qo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const a=new w,l=new w;for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=Md(qo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const r=new Xi;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function hp(s,e,t){const n=e.attributes,i=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(const r in n){const a=vd[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(r)}return kt.workingColorSpace!==ti&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),Ni(s,e),tb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?K1(s,e.targets,t):s})}const bh=new WeakMap,nb=new URL("/Neon-Vice-2099/assets/draco_decoder-C32yEggz.wasm",import.meta.url).toString(),ib=new URL("/Neon-Vice-2099/assets/draco_wasm_wrapper-DxJM36Ib.js",import.meta.url).toString(),sb=new URL("/Neon-Vice-2099/assets/draco_decoder-fzg4nYZr.js",import.meta.url).toString();new URL("/Neon-Vice-2099/assets/draco_wasm_wrapper-fZCQGLGb.js",import.meta.url).toString(),new URL("/Neon-Vice-2099/assets/draco_decoder-Z1_iN-Ht.wasm",import.meta.url).toString();class ma extends ao{constructor(e){super(e),this.decoderPaths={js:ib,wasm:nb,dep_js:sb},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){const{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Os.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Os.resolveURL("draco_decoder.wasm",e),t.dep_js=Os.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const o=new Wl(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,r=>{this.parse(r,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ft,n).catch(n)}decodeDracoFile(e,t,n,i,o=ti,r=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:o};return this.decodeGeometry(e,a).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(bh.has(e)){const l=bh.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const o=this.workerNextTaskID++,r=e.byteLength,a=this._getWorker(o,r).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[o]={resolve:c,reject:h},i.postMessage({type:"decode",id:o,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&o&&this._releaseTask(i,o)}),bh.set(e,{key:n,promise:a}),a}_createGeometry(e){const t=new Jt;e.index&&t.setIndex(new Cn(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const{name:i,array:o,itemSize:r,stride:a,vertexColorSpace:l}=e.attributes[n];let c;if(r===a)c=new Cn(o,r);else{const h=new im(o,a);c=new Zl(h,r,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(o instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==ft)return;const n=new ht;for(let i=0,o=e.count;i<o;i++)n.fromBufferAttribute(e,i),kt.colorSpaceToWorking(n,ft),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Wl(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,o)=>{n.load(e,i,void 0,o)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{const o=i[0];e||(this.decoderConfig.wasmBinary=i[1]);const r=ob.toString(),a=["/* draco decoder */",o,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(o){const r=o.data;switch(r.type){case"decode":i._callbacks[r.id].resolve(r);break;case"error":i._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,o){return i._taskLoad>o._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function ob(){let s,e;onmessage=function(r){const a=r.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":const l=a.buffer,c=a.taskConfig;e.then(h=>{const u=h.draco,d=new u.Decoder;try{const f=t(u,d,new Int8Array(l),c),p=f.attributes.map(_=>_.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function t(r,a,l,c){const h=c.attributeIDs,u=c.attributeTypes;let d,f;const p=a.GetEncodedGeometryType(l);if(p===r.TRIANGULAR_MESH)d=new r.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(p===r.POINT_CLOUD)d=new r.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const g in h){const x=self[u[g]];let v,T;if(c.useUniqueIDs)T=h[g],v=a.GetAttributeByUniqueId(d,T);else{if(T=a.GetAttributeId(d,r[h[g]]),T===-1)continue;v=a.GetAttribute(d,T)}const S=i(r,a,d,g,x,v);g==="color"&&(S.vertexColorSpace=c.vertexColorSpace),_.attributes.push(S)}return p===r.TRIANGULAR_MESH&&(_.index=n(r,a,d)),r.destroy(d),_}function n(r,a,l){const h=l.num_faces()*3,u=h*4,d=r._malloc(u);a.GetTrianglesUInt32Array(l,u,d);const f=new Uint32Array(r.HEAPF32.buffer,d,h).slice();return r._free(d),{array:f,itemSize:1}}function i(r,a,l,c,h,u){const d=l.num_points(),f=u.num_components(),p=o(r,h),_=f*h.BYTES_PER_ELEMENT,g=Math.ceil(_/4)*4,x=g/h.BYTES_PER_ELEMENT,v=d*_,T=d*g,S=r._malloc(v);a.GetAttributeDataArrayForAllPoints(l,u,p,v,S);const I=new h(r.HEAPF32.buffer,S,v/h.BYTES_PER_ELEMENT);let R;if(_===g)R=I.slice();else{R=new h(T/h.BYTES_PER_ELEMENT);let m=0;for(let y=0;y<d;y++){for(let L=0;L<f;L++)R[m+L]=I[y*f+L];m+=x}}return r._free(S),{name:c,count:d,itemSize:f,array:R,stride:x}}function o(r,a){switch(a){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}class rb{constructor(){this.ctx=null,this.ready=!1,this.radioOn=!1,this.inCar=!1,this.radioVolume=.35,this.radioInterval=null,this.radioStep=0,this.footstepTimer=0,this.boostBuffers={},this.loadingUrls={},this.activeBoostSource=null,this.activeBoostGain=null,this.wasBoosting=!1,this.currentProfile=null}init(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.45,this.master.connect(this.ctx.destination),this.radioGain=this.ctx.createGain(),this.radioGain.gain.value=this.radioVolume,this.radioGain.connect(this.master),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=140,this.engineFilter.Q.value=.7,this.oscCore=this.ctx.createOscillator(),this.oscCore.type="sine",this.oscCore.frequency.value=45,this.oscHarmonic=this.ctx.createOscillator(),this.oscHarmonic.type="triangle",this.oscHarmonic.frequency.value=90,this.oscCore.connect(this.engineFilter),this.oscHarmonic.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.oscCore.start(),this.oscHarmonic.start();const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this.nitroOsc=this.ctx.createOscillator(),this.nitroOsc.type="triangle",this.nitroOsc.frequency.value=95,this.nitroSubOsc=this.ctx.createOscillator(),this.nitroSubOsc.type="sine",this.nitroSubOsc.frequency.value=190,this.nitroLfo=this.ctx.createOscillator(),this.nitroLfo.type="sine",this.nitroLfo.frequency.value=8,this.nitroLfoGain=this.ctx.createGain(),this.nitroLfoGain.gain.value=0,this.nitroLfo.connect(this.nitroLfoGain),this.nitroLfoGain.connect(this.nitroOsc.frequency),this.nitroFilter=this.ctx.createBiquadFilter(),this.nitroFilter.type="lowpass",this.nitroFilter.frequency.value=320,this.nitroFilter.Q.value=1,this.nitroGain=this.ctx.createGain(),this.nitroGain.gain.value=0,this.nitroOsc.connect(this.nitroFilter),this.nitroSubOsc.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.master),this.nitroOsc.start(),this.nitroSubOsc.start(),this.nitroLfo.start(),this.nitroNoise=this.ctx.createBufferSource(),this.nitroNoise.buffer=this.noiseBuffer,this.nitroNoise.loop=!0,this.nitroNoiseFilter=this.ctx.createBiquadFilter(),this.nitroNoiseFilter.type="bandpass",this.nitroNoiseFilter.frequency.value=500,this.nitroNoiseFilter.Q.value=1.1,this.nitroNoiseGain=this.ctx.createGain(),this.nitroNoiseGain.gain.value=0,this.nitroNoise.connect(this.nitroNoiseFilter),this.nitroNoiseFilter.connect(this.nitroNoiseGain),this.nitroNoiseGain.connect(this.master),this.nitroNoise.start(),this.screechNode=this.ctx.createBufferSource(),this.screechNode.buffer=this.noiseBuffer,this.screechNode.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=800,this.screechFilter.Q.value=4,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,this.screechNode.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.master),this.screechNode.start(),this.jetNoise=this.ctx.createBufferSource(),this.jetNoise.buffer=this.noiseBuffer,this.jetNoise.loop=!0,this.jetFilter=this.ctx.createBiquadFilter(),this.jetFilter.type="bandpass",this.jetFilter.frequency.value=450,this.jetFilter.Q.value=.7,this.jetGain=this.ctx.createGain(),this.jetGain.gain.value=0,this.jetNoise.connect(this.jetFilter),this.jetFilter.connect(this.jetGain),this.jetGain.connect(this.master),this.jetNoise.start(),this.heliNoise=this.ctx.createBufferSource(),this.heliNoise.buffer=this.noiseBuffer,this.heliNoise.loop=!0,this.heliFilter=this.ctx.createBiquadFilter(),this.heliFilter.type="lowpass",this.heliFilter.frequency.value=260,this.heliChopGain=this.ctx.createGain(),this.heliChopGain.gain.value=.5,this.heliLfo=this.ctx.createOscillator(),this.heliLfo.type="sine",this.heliLfo.frequency.value=11,this.heliLfoDepth=this.ctx.createGain(),this.heliLfoDepth.gain.value=.48,this.heliLfo.connect(this.heliLfoDepth),this.heliLfoDepth.connect(this.heliChopGain.gain),this.heliLfo.start(),this.heliMasterGain=this.ctx.createGain(),this.heliMasterGain.gain.value=0,this.heliNoise.connect(this.heliFilter),this.heliFilter.connect(this.heliChopGain),this.heliChopGain.connect(this.heliMasterGain),this.heliMasterGain.connect(this.master),this.heliNoise.start(),this.ready=!0}playCannonFire(e=!1){if(!this.ready)return;const t=this.ctx.currentTime,n=e?.65:.32,i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e?120:160,t),i.frequency.exponentialRampToValueAtTime(e?22:34,t+n),o.gain.setValueAtTime(e?.85:.5,t),o.gain.exponentialRampToValueAtTime(.001,t+n),i.connect(o),o.connect(this.master),i.start(t),i.stop(t+n+.02);const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e?900:1200,t),a.frequency.exponentialRampToValueAtTime(120,t+n);const l=this.ctx.createGain();l.gain.setValueAtTime(e?.65:.35,t),l.gain.exponentialRampToValueAtTime(.001,t+n),r.connect(a),a.connect(l),l.connect(this.master),r.start(t),r.stop(t+n+.02)}_playSynthStep(){if(!this.ready||!this.radioOn||!this.inCar)return;const e=this.ctx.currentTime,t=[55,55,55,55,43.65,43.65,43.65,43.65,65.41,65.41,65.41,65.41,49,49,49,49],n=[220,261.63,329.63,440,174.61,220,261.63,349.23,261.63,329.63,392,523.25,196,246.94,293.66,392],i=this.radioStep%16;this.radioStep++;const o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(t[i],e),r.type="lowpass",r.frequency.setValueAtTime(420,e),r.frequency.exponentialRampToValueAtTime(110,e+.14),a.gain.setValueAtTime(.28,e),a.gain.exponentialRampToValueAtTime(.001,e+.15),o.connect(r),r.connect(a),a.connect(this.radioGain),o.start(e),o.stop(e+.16);const l=this.ctx.createOscillator(),c=this.ctx.createGain();if(l.type="triangle",l.frequency.setValueAtTime(n[i],e),c.gain.setValueAtTime(.14,e),c.gain.exponentialRampToValueAtTime(.001,e+.17),l.connect(c),c.connect(this.radioGain),l.start(e),l.stop(e+.18),i%4===0){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(135,e),h.frequency.exponentialRampToValueAtTime(38,e+.11),u.gain.setValueAtTime(.35,e),u.gain.exponentialRampToValueAtTime(.001,e+.12),h.connect(u),u.connect(this.radioGain),h.start(e),h.stop(e+.13)}}setInCar(e){this.inCar=e,this._syncRadioLoop()}_syncRadioLoop(){this.radioOn&&this.inCar&&this.ready?this.radioInterval||(this._playSynthStep(),this.radioInterval=setInterval(()=>this._playSynthStep(),165)):this.radioInterval&&(clearInterval(this.radioInterval),this.radioInterval=null)}toggleRadio(){return this.ready?(this.radioOn=!this.radioOn,this._syncRadioLoop(),this.radioOn):!1}setRadioVolume(e){return this.radioVolume=Math.max(0,Math.min(1,e)),this.radioGain&&(this.radioGain.gain.value=this.radioVolume),this.radioVolume}adjustRadioVolume(e){return this.setRadioVolume(this.radioVolume+e)}async preloadBoostSample(e){if(!(!e||this.boostBuffers[e]||this.loadingUrls[e])){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t}this.loadingUrls[e]=!0;try{const t=await fetch(e);if(!t.ok)return;const n=await t.arrayBuffer();this.boostBuffers[e]=await this.ctx.decodeAudioData(n)}catch{}finally{delete this.loadingUrls[e]}}}_applyProfileCharacter(e){this.currentProfile!==e&&(this.currentProfile=e,this.engineFilter.type="lowpass",this.engineFilter.Q.value=.7,e==="tank"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="square"):e==="viper"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="triangle",this.engineFilter.Q.value=1.4):e==="volt"||e==="electric"?(this.oscCore.type="sine",this.oscHarmonic.type="sine",this.engineFilter.Q.value=2):e==="plasma"?(this.oscCore.type="triangle",this.oscHarmonic.type="sawtooth",this.engineFilter.Q.value=3.2):e==="quantum"?(this.oscCore.type="triangle",this.oscHarmonic.type="sine",this.engineFilter.Q.value=2.4):e==="hyperion"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="square",this.engineFilter.Q.value=2.8):e==="prop_plane"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="triangle",this.engineFilter.Q.value=1.6):e==="valkyrie_jet"?(this.oscCore.type="triangle",this.oscHarmonic.type="sawtooth",this.engineFilter.Q.value=2.2):e==="stealth_jet"?(this.oscCore.type="sine",this.oscHarmonic.type="triangle",this.engineFilter.Q.value=3):e==="jet"||e==="heli"?(this.oscCore.type="sine",this.oscHarmonic.type="triangle"):(this.oscCore.type="triangle",this.oscHarmonic.type="sine"))}async _startBoostRoar(e){if(!e||!this.ready)return;this.boostBuffers[e]||await this.preloadBoostSample(e);const t=this.boostBuffers[e];if(!t||this.activeBoostSource)return;const n=this.ctx.currentTime,i=this.ctx.createBufferSource(),o=this.ctx.createGain();i.buffer=t,i.loop=!0,t.duration>1.2&&(i.loopStart=t.duration*.15,i.loopEnd=t.duration*.85),o.gain.setValueAtTime(.01,n),o.gain.linearRampToValueAtTime(.6,n+.12),i.connect(o),o.connect(this.master),i.start(n),i.onended=()=>{this.activeBoostSource===i&&(this.activeBoostSource=null,this.activeBoostGain=null)},this.activeBoostSource=i,this.activeBoostGain=o}_stopBoostRoar(){if(!this.activeBoostSource||!this.activeBoostGain||!this.ready)return;const e=this.ctx.currentTime,t=this.activeBoostSource,n=this.activeBoostGain;this.activeBoostSource=null,this.activeBoostGain=null,n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(1e-4,e,.08),setTimeout(()=>{try{t.stop()}catch{}},260)}updateVehicleAudio(e,t,n,i,o="v12",r=null){if(!this.ready)return;const a=this.ctx.currentTime;if(!e){this.engineGain.gain.setTargetAtTime(0,a,.12),this.screechGain.gain.setTargetAtTime(0,a,.08),this.jetGain.gain.setTargetAtTime(0,a,.1),this.heliMasterGain.gain.setTargetAtTime(0,a,.1),this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1);return}this._applyProfileCharacter(o);const l=Math.min(1,Math.max(0,t));if(o==="prop_plane"||o==="jet"||o==="valkyrie_jet"||o==="stealth_jet"){if(this.heliMasterGain.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1),o==="prop_plane"){const _=54+l*68+(n?34:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*1.5,a,.08),this.engineFilter.frequency.setTargetAtTime(n?460:210+l*160,a,.08),this.engineGain.gain.setTargetAtTime(.09+l*.08,a,.08),this.jetFilter.frequency.setTargetAtTime(n?420:190+l*160,a,.08),this.jetGain.gain.setTargetAtTime(.1+l*.18+(n?.24:0),a,.08),n?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="triangle",this.nitroOsc.frequency.setTargetAtTime(112+l*55,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(56+l*28,a,.08),this.nitroLfo.frequency.setTargetAtTime(24,a,.08),this.nitroLfoGain.gain.setTargetAtTime(14,a,.08),this.nitroFilter.frequency.setTargetAtTime(420,a,.08),this.nitroGain.gain.setTargetAtTime(.16,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.18,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}else if(o==="valkyrie_jet"){const _=115+l*145+(n?75:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*1.498,a,.08),this.engineFilter.frequency.setTargetAtTime(n?840:390+l*220,a,.08),this.engineGain.gain.setTargetAtTime(.07+l*.07,a,.08),this.jetFilter.frequency.setTargetAtTime(n?760:280+l*320,a,.08),this.jetGain.gain.setTargetAtTime(.14+l*.26+(n?.36:0),a,.08),n?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="square",this.nitroOsc.frequency.setTargetAtTime(92+l*78,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(46+l*39,a,.08),this.nitroLfo.frequency.setTargetAtTime(16,a,.08),this.nitroLfoGain.gain.setTargetAtTime(10,a,.08),this.nitroFilter.frequency.setTargetAtTime(360,a,.08),this.nitroGain.gain.setTargetAtTime(.18,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(640,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.28,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}else if(o==="stealth_jet"){const _=190+l*210+(n?130:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*2.5,a,.08),this.engineFilter.frequency.setTargetAtTime(n?1350:620+l*340,a,.08),this.engineGain.gain.setTargetAtTime(.06+l*.06,a,.08),this.jetFilter.frequency.setTargetAtTime(n?1150:440+l*420,a,.08),this.jetGain.gain.setTargetAtTime(.12+l*.24+(n?.34:0),a,.08),n?(this.nitroOsc.type="sine",this.nitroSubOsc.type="sawtooth",this.nitroOsc.frequency.setTargetAtTime(340+l*280,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(68+l*52,a,.08),this.nitroLfo.frequency.setTargetAtTime(9,a,.08),this.nitroLfoGain.gain.setTargetAtTime(22,a,.08),this.nitroFilter.frequency.setTargetAtTime(1100,a,.08),this.nitroGain.gain.setTargetAtTime(.17,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(1250,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.24,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}else{const _=145+l*165+(n?95:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*2.02,a,.08),this.engineFilter.frequency.setTargetAtTime(n?980:480,a,.08),this.engineGain.gain.setTargetAtTime(.06+l*.06,a,.08),this.jetFilter.frequency.setTargetAtTime(n?920:330+l*360,a,.08),this.jetGain.gain.setTargetAtTime(.13+l*.25+(n?.35:0),a,.08),n?(this.nitroOsc.type="triangle",this.nitroSubOsc.type="sine",this.nitroOsc.frequency.setTargetAtTime(240+l*180,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(120+l*90,a,.08),this.nitroLfo.frequency.setTargetAtTime(12,a,.08),this.nitroLfoGain.gain.setTargetAtTime(16,a,.08),this.nitroFilter.frequency.setTargetAtTime(780,a,.08),this.nitroGain.gain.setTargetAtTime(.15,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.2,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}return}if(o==="heli"){this.jetGain.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.08),this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1),this.oscCore.frequency.setTargetAtTime(68+l*24+(n?18:0),a,.08),this.oscHarmonic.frequency.setTargetAtTime(136+l*48,a,.08),this.engineFilter.frequency.setTargetAtTime(240,a,.08),this.engineGain.gain.setTargetAtTime(.08,a,.08),this.heliLfo.frequency.setTargetAtTime(11+l*4.5+(n?3.5:0),a,.1),this.heliFilter.frequency.setTargetAtTime(n?380:240+l*80,a,.1),this.heliMasterGain.gain.setTargetAtTime(.45+l*.2+(n?.2:0),a,.08);return}if(o==="tank"){this.jetGain.gain.setTargetAtTime(0,a,.08),this.heliMasterGain.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.08),this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1);const _=26+l*32;this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*1.5,a,.08),this.engineFilter.frequency.setTargetAtTime(125+l*110,a,.08),this.engineGain.gain.setTargetAtTime(.18+l*.12,a,.08);return}this.jetGain.gain.setTargetAtTime(0,a,.08),this.heliMasterGain.gain.setTargetAtTime(0,a,.08);let c=40+l*52,h=1.5,u=140+l*140,d=.055+l*.035;o==="viper"?(c=38+l*66,h=1.25,u=155+l*230,d=.052+l*.038):o==="volt"||o==="electric"?(c=85+l*175,h=2.5,u=260+l*440,d=.036+l*.026):o==="plasma"?(c=62+l*88,h=2.01,u=210+l*320,d=.044+l*.032):o==="quantum"?(c=104+l*110,h=1.498,u=280+l*360,d=.042+l*.028):o==="hyperion"&&(c=31+l*46,h=.5,u=115+l*195,d=.062+l*.038),this.oscCore.frequency.setTargetAtTime(c,a,.09),this.oscHarmonic.frequency.setTargetAtTime(c*h,a,.09),this.engineFilter.frequency.setTargetAtTime(u,a,.09);const f=!!(r&&this.boostBuffers[r]),p=n&&f?.008:d;this.engineGain.gain.setTargetAtTime(p,a,.09),n&&!f?o==="viper"?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="square",this.nitroOsc.frequency.setTargetAtTime(84+l*96,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(42+l*48,a,.08),this.nitroLfo.frequency.setTargetAtTime(18,a,.1),this.nitroLfoGain.gain.setTargetAtTime(6,a,.1),this.nitroFilter.frequency.setTargetAtTime(340+l*320,a,.09),this.nitroFilter.Q.value=1.5,this.nitroGain.gain.setTargetAtTime(.18,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(520+l*420,a,.09),this.nitroNoiseFilter.Q.value=1.2,this.nitroNoiseGain.gain.setTargetAtTime(.24,a,.08)):o==="volt"||o==="electric"?(this.nitroOsc.type="sine",this.nitroSubOsc.type="triangle",this.nitroOsc.frequency.setTargetAtTime(280+l*360,a,.09),this.nitroSubOsc.frequency.setTargetAtTime(560+l*520,a,.09),this.nitroLfo.frequency.setTargetAtTime(4,a,.1),this.nitroLfoGain.gain.setTargetAtTime(12,a,.1),this.nitroFilter.frequency.setTargetAtTime(980+l*680,a,.09),this.nitroFilter.Q.value=2.4,this.nitroGain.gain.setTargetAtTime(.13,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(1400+l*700,a,.09),this.nitroNoiseFilter.Q.value=2.2,this.nitroNoiseGain.gain.setTargetAtTime(.16,a,.09)):o==="plasma"?(this.nitroOsc.type="triangle",this.nitroSubOsc.type="sawtooth",this.nitroOsc.frequency.setTargetAtTime(155+l*190,a,.09),this.nitroSubOsc.frequency.setTargetAtTime(310+l*380,a,.09),this.nitroLfo.frequency.setTargetAtTime(14,a,.08),this.nitroLfoGain.gain.setTargetAtTime(26,a,.08),this.nitroFilter.frequency.setTargetAtTime(640+l*480,a,.09),this.nitroFilter.Q.value=3.5,this.nitroGain.gain.setTargetAtTime(.16,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(920+l*520,a,.09),this.nitroNoiseFilter.Q.value=1.8,this.nitroNoiseGain.gain.setTargetAtTime(.18,a,.09)):o==="quantum"?(this.nitroOsc.type="sine",this.nitroSubOsc.type="sine",this.nitroOsc.frequency.setTargetAtTime(220+l*210,a,.1),this.nitroSubOsc.frequency.setTargetAtTime((220+l*210)*1.498,a,.1),this.nitroLfo.frequency.setTargetAtTime(7.5,a,.1),this.nitroLfoGain.gain.setTargetAtTime(18,a,.1),this.nitroFilter.frequency.setTargetAtTime(860+l*540,a,.1),this.nitroFilter.Q.value=2.2,this.nitroGain.gain.setTargetAtTime(.15,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(1180+l*580,a,.1),this.nitroNoiseGain.gain.setTargetAtTime(.15,a,.09)):o==="hyperion"?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="sawtooth",this.nitroOsc.frequency.setTargetAtTime(64+l*88,a,.09),this.nitroSubOsc.frequency.setTargetAtTime(32+l*44,a,.09),this.nitroLfo.frequency.setTargetAtTime(11,a,.1),this.nitroLfoGain.gain.setTargetAtTime(9,a,.1),this.nitroFilter.frequency.setTargetAtTime(280+l*260,a,.09),this.nitroFilter.Q.value=2.6,this.nitroGain.gain.setTargetAtTime(.2,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(360+l*320,a,.09),this.nitroNoiseFilter.Q.value=.85,this.nitroNoiseGain.gain.setTargetAtTime(.28,a,.08)):(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="triangle",this.nitroOsc.frequency.setTargetAtTime(72+l*68,a,.1),this.nitroSubOsc.frequency.setTargetAtTime(144+l*136,a,.1),this.nitroLfoGain.gain.setTargetAtTime(0,a,.1),this.nitroFilter.frequency.setTargetAtTime(260+l*180,a,.1),this.nitroFilter.Q.value=1,this.nitroGain.gain.setTargetAtTime(.16,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(380+l*280,a,.1),this.nitroNoiseGain.gain.setTargetAtTime(.22,a,.09)):(this.nitroGain.gain.setTargetAtTime(0,a,.09),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.09),this.nitroLfoGain.gain.setTargetAtTime(0,a,.09)),n&&f&&!this.wasBoosting?this._startBoostRoar(r):(!n||!f)&&this.wasBoosting&&this._stopBoostRoar(),this.wasBoosting=n&&f,this.screechGain.gain.setTargetAtTime(Math.min(.08,i*.1),a,.06)}updateFootsteps(e,t,n){if(!this.ready||!t){this.footstepTimer=.1;return}if(this.footstepTimer-=e,this.footstepTimer<=0){this.footstepTimer=n?.27:.44;const i=this.ctx.currentTime,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(110+Math.random()*20,i),o.frequency.exponentialRampToValueAtTime(38,i+.07),r.gain.setValueAtTime(n?.12:.07,i),r.gain.exponentialRampToValueAtTime(.001,i+.08),o.connect(r),r.connect(this.master),o.start(i),o.stop(i+.08)}}playDoorChime(){if(!this.ready)return;const e=this.ctx.currentTime;[480,720].forEach((t,n)=>{const i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(t,e+n*.07),o.gain.setValueAtTime(.12,e+n*.07),o.gain.exponentialRampToValueAtTime(.001,e+n*.07+.16),i.connect(o),o.connect(this.master),i.start(e+n*.07),i.stop(e+n*.07+.17)})}playHorn(){if(!this.ready)return;const e=this.ctx.currentTime;[311.13,392].forEach(t=>{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(t,e),i.gain.setValueAtTime(.12,e),i.gain.exponentialRampToValueAtTime(.001,e+.35),n.connect(i),i.connect(this.master),n.start(e),n.stop(e+.36)})}}class nc extends P{constructor(){const e=nc.SkyShader,t=new Bs({name:e.name,uniforms:hm.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:$n,depthWrite:!1});super(new Y(1,1,1),t),this.isSky=!0}}nc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new w},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Pm=new pa,Im=new ma;Im.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Pm.setDRACOLoader(Im);function dp(s=!1){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle=s?"#060a14":"#151922",t.fillRect(0,0,512,512);for(let i=0;i<2400;i++){const o=s?14+i%14:26+i%18;t.fillStyle=`rgb(${o},${o+3},${o+7})`,t.fillRect(i*73%512,i*137%512,2,2)}t.fillStyle=s?"#00f0ff":"#ffffff",t.fillRect(10,0,10,512),t.fillRect(492,0,10,512),t.fillStyle=s?"#e879f9":"#fbbf24",t.fillRect(245,0,8,512),t.fillRect(259,0,8,512),t.fillStyle=s?"#38bdf8":"#f8fafc";for(let i=10;i<512;i+=64)t.fillRect(128,i,8,42),t.fillRect(376,i,8,42);const n=new Qt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,36),n.colorSpace=ft,n}function up(s=!1){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle=s?"#070c18":"#1a202c",t.fillRect(0,0,256,256);for(let i=0;i<900;i++){const o=s?14+i%12:30+i%16;t.fillStyle=`rgb(${o},${o+2},${o+6})`,t.fillRect(i*53%256,i*97%256,2,2)}t.fillStyle=s?"#00f0ff":"#f1f5f9",t.fillRect(8,0,7,256),t.fillRect(241,0,7,256),t.fillStyle=s?"#e879f9":"#facc15";for(let i=8;i<256;i+=44)t.fillRect(124,i,8,28);const n=new Qt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,54),n.colorSpace=ft,n}function ab(){const s=document.createElement("canvas");s.width=512,s.height=256;const e=s.getContext("2d");e.fillStyle="#080c16",e.fillRect(0,0,512,256);for(let n=0;n<1600;n++){const i=14+n%14;e.fillStyle=`rgb(${i},${i+3},${i+8})`,e.fillRect(n*67%512,n*131%256,2,2)}for(let n=0;n<256;n+=32)e.fillStyle=n/32%2===0?"#00f0ff":"#f8fafc",e.fillRect(0,n,16,32),e.fillStyle=n/32%2===0?"#ff2a85":"#f8fafc",e.fillRect(496,n,16,32);e.fillStyle="rgba(226, 232, 240, 0.35)";for(let n=12;n<256;n+=48)e.fillRect(136,n,5,28),e.fillRect(253,n,6,28),e.fillRect(371,n,5,28);const t=new Qt(s);return t.wrapS=t.wrapT=un,t.repeat.set(1,76),t.colorSpace=ft,t}function fp(s=!1){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle=s?"#0f172a":"#2b3340",t.fillRect(0,0,128,128),t.strokeStyle=s?"rgba(56, 189, 248, 0.22)":"rgba(15, 23, 42, 0.45)",t.lineWidth=1.5;for(let i=0;i<128;i+=16){t.beginPath(),t.moveTo(0,i),t.lineTo(128,i),t.stroke();const o=i/16%2===0?0:16;for(let r=o;r<128;r+=32)t.beginPath(),t.moveTo(r,i),t.lineTo(r,i+16),t.stroke()}t.fillStyle=s?"#00f0ff":"#cbd5e1",t.fillRect(4,0,4,128),t.fillRect(120,0,4,128);const n=new Qt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,6),n.colorSpace=ft,n}function lb(){const s=document.createElement("canvas");s.width=256,s.height=64;const e=s.getContext("2d");e.clearRect(0,0,256,64),e.fillStyle="rgba(255, 255, 255, 0.92)";for(let n=16;n<240;n+=28)e.fillRect(n,6,15,52);const t=new Qt(s);return t.colorSpace=ft,t}function Vr(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#1f2937",e.fillRect(0,0,256,256);for(let n=0;n<1200;n++){const i=28+n%16;e.fillStyle=`rgb(${i},${i+5},${i+12})`,e.fillRect(n*61%256,n*113%256,2,2)}e.strokeStyle="rgba(148, 163, 184, 0.16)",e.lineWidth=2,e.strokeRect(2,2,252,252),e.beginPath(),e.moveTo(128,0),e.lineTo(128,256),e.moveTo(0,128),e.lineTo(256,128),e.stroke();const t=new Qt(s);return t.wrapS=t.wrapT=un,t.repeat.set(9,9),t.colorSpace=ft,t}function Ml(s,e){const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,128);for(let o=0;o<256;o+=16)n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(o,0,5,128),n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(o+5,0,3,128);n.fillStyle=e,n.fillRect(0,96,256,14),n.strokeStyle="#0f172a",n.lineWidth=6,n.strokeRect(3,3,250,122);const i=new Qt(t);return i.colorSpace=ft,i}function ic(s="#94a3b8",e="rgba(148, 163, 184, 0.14)"){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,128,128),n.strokeStyle=s,n.lineWidth=10,n.strokeRect(5,5,118,118);const i=new Qt(t);return i.colorSpace=ft,i}function cb(s="#00f0ff"){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,256),t.fillStyle="rgba(15, 23, 42, 0.45)";for(let i=0;i<256;i+=16)t.fillRect(0,i,256,5);t.fillStyle=s,t.fillRect(10,0,10,256),t.fillRect(236,0,10,256),t.strokeStyle="#facc15",t.lineWidth=18,t.lineCap="round",t.lineJoin="round",[92,200].forEach(i=>{t.beginPath(),t.moveTo(64,i+36),t.lineTo(128,i-26),t.lineTo(192,i+36),t.stroke()});const n=new Qt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,3),n.colorSpace=ft,n}function hb(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#0f172a",e.fillRect(0,0,128,128),e.fillStyle="#facc15";for(let n=-128;n<256;n+=32)e.beginPath(),e.moveTo(n,0),e.lineTo(n+16,0),e.lineTo(n-112,128),e.lineTo(n-128,128),e.closePath(),e.fill();const t=new Qt(s);return t.wrapS=t.wrapT=un,t.colorSpace=ft,t}function db(){const s=document.createElement("canvas");s.width=256,s.height=32;const e=s.getContext("2d");for(let n=0;n<256;n+=32)e.fillStyle=n/32%2===0?"#ef4444":"#f8fafc",e.fillRect(n,0,32,32);const t=new Qt(s);return t.colorSpace=ft,t}function Lm(s){const e=document.createElement("canvas");e.width=256,e.height=128;const t=e.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,128),t.fillStyle="#0f172a";for(let i=8;i<256;i+=24)t.fillRect(i,12,12,104);t.fillStyle=s,t.fillRect(0,0,256,12),t.fillRect(0,118,256,10);const n=new Qt(e);return n.wrapS=n.wrapT=un,n.repeat.set(7,1),n.colorSpace=ft,n}function Es(s,e,t,n=0){const i=document.createElement("canvas");i.width=256,i.height=512;const o=i.getContext("2d");if(o.fillStyle=s,o.fillRect(0,0,256,512),n===1)for(let a=14;a<500;a+=26)o.fillStyle=Math.random()>.42?e:t,o.fillRect(6,a,244,14);else if(n===2)for(let a=12;a<244;a+=38){o.fillStyle="rgba(15, 23, 42, 0.55)",o.fillRect(a,0,24,512);for(let l=12;l<500;l+=18)o.fillStyle=Math.random()>.5?t:e,o.fillRect(a+4,l,16,10)}else for(let a=12;a<500;a+=20)for(let l=8;l<248;l+=32){const c=Math.random();o.fillStyle=c>.58?t:c>.25?e:"#0f172a",o.fillRect(l,a,20,10)}const r=new Qt(i);return r.wrapS=r.wrapT=un,r.colorSpace=ft,r}function $r(s,e,t,n,i){const o=document.createElement("canvas");o.width=768,o.height=256;const r=o.getContext("2d"),a=r.createLinearGradient(0,0,768,256);a.addColorStop(0,t),a.addColorStop(1,n),r.fillStyle=a,r.fillRect(0,0,768,256),r.strokeStyle=i,r.lineWidth=10,r.strokeRect(10,10,748,236),r.textAlign="center";let l=52;for(r.font=`bold ${l}px sans-serif`;r.measureText(s).width>690&&l>24;)l-=2,r.font=`bold ${l}px sans-serif`;r.fillStyle="#ffffff",r.fillText(s,384,118);let c=28;for(r.font=`bold ${c}px monospace`;r.measureText(e).width>690&&c>16;)c-=2,r.font=`bold ${c}px monospace`;r.fillStyle=i,r.fillText(e,384,182);const h=new Qt(o);return h.colorSpace=ft,h}function Bn(s,e,t,n,i,o,r){const a=new Je,l=$r(t,n,i,o,r),c=new ce({map:l,side:gi}),h=new ce({color:988970}),u=new P(new Y(s+.3,e+.3,.24),h),d=new P(new Ut(s,e),c);d.position.z=.14;const f=new P(new Ut(s,e),c);return f.position.z=-.14,f.rotation.y=Math.PI,a.add(u,d,f),a}function ub(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#0f172a",e.beginPath(),e.arc(128,128,124,0,Math.PI*2),e.fill(),e.strokeStyle="#ffbe0b",e.lineWidth=12,e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.stroke(),e.strokeStyle="#00f0ff",e.lineWidth=5,e.beginPath(),e.arc(128,128,94,0,Math.PI*2),e.stroke(),e.fillStyle="#f8fafc",e.fillRect(82,68,22,120),e.fillRect(152,68,22,120),e.fillRect(82,117,92,22);const t=new Qt(s);return t.colorSpace=ft,t}function fb(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.clearRect(0,0,128,128);const t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,"rgba(34, 197, 94, 0.0)"),t.addColorStop(.15,"rgba(34, 197, 94, 0.22)"),t.addColorStop(.5,"rgba(34, 197, 94, 0.32)"),t.addColorStop(.85,"rgba(34, 197, 94, 0.22)"),t.addColorStop(1,"rgba(34, 197, 94, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.strokeStyle="#4ade80",e.lineWidth=14,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(28,88),e.lineTo(64,38),e.lineTo(100,88),e.stroke();const n=new Qt(s);return n.wrapS=n.wrapT=un,n.colorSpace=ft,n}function pb(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(255, 255, 255, 0.9)"),t.addColorStop(.45,"rgba(255, 255, 255, 0.3)"),t.addColorStop(1,"rgba(255, 255, 255, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Qt(s)}function mb(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),t=["#fde68a","#f59e0b","#fcd34d","#d97706","#fef3c7","#b45309","#fde047","#ea580c"];for(let i=0;i<256;i+=8)e.fillStyle=t[i/8%t.length],e.fillRect(0,i,256,8);const n=new Qt(s);return n.colorSpace=ft,n}function gb(){const s=document.createElement("canvas");s.width=256,s.height=32;const e=s.getContext("2d");for(let n=0;n<256;n++){const i=n/256,r=i>.56&&i<.63||i>.82&&i<.86?.08:.45+.45*Math.sin(i*48);e.fillStyle=`rgba(254, 240, 138, ${r.toFixed(2)})`,e.fillRect(n,0,1,32)}const t=new Qt(s);return t.colorSpace=ft,t}function xb(){const s=document.createElement("canvas");s.width=256,s.height=32;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255, 255, 255, 0.98)"),t.addColorStop(.22,"rgba(253, 224, 71, 0.92)"),t.addColorStop(.55,"rgba(249, 115, 22, 0.72)"),t.addColorStop(.85,"rgba(225, 29, 72, 0.35)"),t.addColorStop(1,"rgba(56, 189, 248, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,32);const n=new Qt(s);return n.colorSpace=ft,n}function _b(){const e=new Float32Array(2700);for(let n=0;n<900;n++){const i=1e3+Math.random()*350,o=Math.random()*Math.PI*2,r=Math.acos(Math.random());e[n*3]=i*Math.sin(r)*Math.cos(o),e[n*3+1]=i*Math.cos(r)+40,e[n*3+2]=i*Math.sin(r)*Math.sin(o)}const t=new Jt;return t.setAttribute("position",new Cn(e,3)),new Wd(t,new $l({color:14742270,size:4.5,fog:!1}))}function pp(s,e,t,n,i){const o=new Float32Array(s*3);for(let l=0;l<s;l++)o[l*3]=(Math.random()-.5)*n,o[l*3+1]=Math.random()*i,o[l*3+2]=(Math.random()-.5)*n;const r=new Jt;r.setAttribute("position",new Cn(o,3));const a=new Wd(r,new $l({color:e,size:t,transparent:!0,opacity:.85}));return a.visible=!1,{pts:a,spread:n,height:i}}function mp(s,e,t,n=.08){const i=[],o=[],r=[],a=new w(0,1,0);for(let c=0;c<=t;c++){const h=c%t/t,u=s.getPointAt(h),d=s.getTangentAt(h).normalize(),f=new w().crossVectors(d,a).normalize(),p=u.clone().addScaledVector(f,-e/2),_=u.clone().addScaledVector(f,e/2);i.push(p.x,n,p.z),i.push(_.x,n,_.z);const g=c/t*44;if(o.push(0,g,1,g),c<t){const x=c*2,v=c*2+1,T=(c+1)*2,S=(c+1)*2+1;r.push(x,v,T,v,S,T)}}const l=new Jt;return l.setAttribute("position",new Nt(i,3)),l.setAttribute("uv",new Nt(o,2)),l.setIndex(r),l.computeVertexNormals(),l}function vb(s,e,t,n,i=.14){const o=[],r=[],a=new w(0,1,0),l=.42;function c(u){const d=o.length/3;for(let f=0;f<=n;f++){const p=f/n,_=s.getPointAt(p),g=s.getTangentAt(p).normalize(),x=new w().crossVectors(g,a).normalize(),v=u*(e-l*.5),T=u*(e+l*.5),S=_.x+x.x*v,I=_.z+x.z*v,R=_.x+x.x*T,m=_.z+x.z*T;if(o.push(S,i,I,S,i+t,I,R,i+t,m,R,i,m),f<n){const y=d+f*4,L=d+(f+1)*4;r.push(y+0,y+1,L+0,y+1,L+1,L+0),r.push(y+1,y+2,L+1,y+2,L+2,L+1),r.push(y+2,y+3,L+2,y+3,L+3,L+2)}}}c(-1),c(1);const h=new Jt;return h.setAttribute("position",new Nt(o,3)),h.setIndex(r),h.computeVertexNormals(),h}function yl(s,e,t,n,i,o=.08,r=null){const a=[],l=[],c=new w(0,1,0),h=t/2;for(let d=0;d<=i;d++){const f=d%i/i,p=s.getPointAt(f),_=s.getTangentAt(f).normalize(),g=new w().crossVectors(_,c).normalize(),x=e-h,v=e+h,T=p.x+g.x*x,S=p.z+g.z*x,I=p.x+g.x*v,R=p.z+g.z*v;if(a.push(T,o,S,T,o+n,S,I,o+n,R,I,o,R),d<i){const m=p.x+g.x*e,y=p.z+g.z*e;if(r&&r(m,y,f))continue;const L=d*4,O=(d+1)*4;l.push(L+0,L+1,O+0,L+1,O+1,O+0),l.push(L+1,L+2,O+1,L+2,O+2,O+1),l.push(L+2,L+3,O+2,L+3,O+3,O+2)}}const u=new Jt;return u.setAttribute("position",new Nt(a,3)),u.setIndex(l),u.computeVertexNormals(),u}const Mb=new ce({map:ic("#22c55e","rgba(34, 197, 94, 0.42)"),transparent:!0,side:ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),yb=new ce({map:ic("#10b981","rgba(16, 185, 129, 0.16)"),transparent:!0,side:ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Sb=new ce({map:ic("#00f0ff","rgba(0, 240, 255, 0.18)"),transparent:!0,side:ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});function Fo(s,e=12.4,t=8.6,n=!0){const i=s===61695?Sb:n?Mb:yb,o=new P(new Ut(e,t),i);return o.rotation.x=-Math.PI/2,o}function bb(){const s=[],e=[],t=[],n=[],i=[],o=[];let r=null,a=null,l=null,c=null;const h=[{name:"Quantum Eclipse",carType:"car5"},{name:"Nova Hyperion",carType:"car6"},{name:"Plasma Phantom",carType:"car4"},{name:"Cyber Volt X",carType:"hyper"},{name:"Lamborghini Aventador SVJ",carType:"lambo"},{name:"Apex Viper GT",carType:"car2"}],u=new _t().makeScale(0,0,0);return{parkedCars:s,addParkedCar(d,f,p,_,g,x){const v=s.length,T=h[v%h.length];s.push({x:d,y:f,z:p,rotY:_,colorHex:g,collider:x,name:T.name,carType:T.carType,idx:v,wheelBase:v*4,isStolen:!1})},stealParkedCar(d){if(!(!d||d.isStolen)&&(d.isStolen=!0,d.collider&&(d.collider.minX=d.collider.maxX=d.collider.minZ=d.collider.maxZ=99999),r&&(r.setMatrixAt(d.idx,u),r.instanceMatrix.needsUpdate=!0),a&&(a.setMatrixAt(d.idx,u),a.instanceMatrix.needsUpdate=!0),l&&(l.setMatrixAt(d.idx,u),l.instanceMatrix.needsUpdate=!0),c)){for(let f=0;f<4;f++)c.setMatrixAt(d.wheelBase+f,u);c.instanceMatrix.needsUpdate=!0}},addSlotPad:(d,f,p,_,g)=>e.push({x:d,y:f,z:p,w:_,d:g}),addPillar:(d,f,p)=>t.push({x:d,h:f,z:p}),addHazard:(d,f)=>n.push({x:d,z:f}),addLed:(d,f,p)=>i.push({x:d,y:f,z:p}),addGlowPool:(d,f,p)=>o.push({x:d,y:f,z:p}),flush(d,f){const p=new hn,_=new ht;if(s.length>0){const x=new Y(2.8160000000000003,.6656000000000001,6.144),v=new Y(1.55*1.28,.42*1.28,2*1.28),T=new Y(2.28*1.28,.09*1.28,.44*1.28),S=new nt(.38*1.28,.38*1.28,.32*1.28,8);S.rotateZ(Math.PI/2);const I=new xe({color:16777215,roughness:.22,metalness:.72}),R=new xe({color:988970,roughness:.1,metalness:.9}),m=new xe({color:1120295,roughness:.45,metalness:.5}),y=new xe({color:724761,roughness:.8});r=new Xt(x,I,s.length),a=new Xt(v,R,s.length),l=new Xt(T,m,s.length),c=new Xt(S,y,s.length*4);const L=[[-1.08*1.28,.38*1.28,1.5*1.28],[1.08*1.28,.38*1.28,1.5*1.28],[-1.1*1.28,.38*1.28,-1.45*1.28],[1.1*1.28,.38*1.28,-1.45*1.28]];let O=0;s.forEach((U,G)=>{const q=Math.sin(U.rotY),z=Math.cos(U.rotY);p.scale.set(1,1,1),p.rotation.set(0,U.rotY,0),p.position.set(U.x,U.y+.56*1.28,U.z),p.updateMatrix(),r.setMatrixAt(G,p.matrix),r.setColorAt(G,_.setHex(U.colorHex)),p.position.set(U.x,U.y+.98*1.28,U.z),p.updateMatrix(),a.setMatrixAt(G,p.matrix);const J=-2.18*1.28;p.position.set(U.x+J*q,U.y+1.15*1.28,U.z+J*z),p.updateMatrix(),l.setMatrixAt(G,p.matrix);for(const[j,ne,Se]of L)p.position.set(U.x+j*z+Se*q,U.y+ne,U.z-j*q+Se*z),p.updateMatrix(),c.setMatrixAt(O++,p.matrix)}),r.instanceColor.needsUpdate=!0,[r,a,l,c].forEach(U=>{U.instanceMatrix.needsUpdate=!0,d.add(U)})}if(e.length>0){const g=new Ut(1,1);g.rotateX(-Math.PI/2);const x=new ce({map:ic("#94a3b8","rgba(148, 163, 184, 0.12)"),transparent:!0,side:ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v=new Xt(g,x,e.length);e.forEach((T,S)=>{p.position.set(T.x,T.y,T.z),p.rotation.set(0,0,0),p.scale.set(T.w,1,T.d),p.updateMatrix(),v.setMatrixAt(S,p.matrix)}),v.instanceMatrix.needsUpdate=!0,d.add(v)}if(t.length>0){const g=new Xt(new Y(1.7,1,1.7),f.pillarMat,t.length);t.forEach((x,v)=>{p.position.set(x.x,x.h/2,x.z),p.rotation.set(0,0,0),p.scale.set(1,x.h,1),p.updateMatrix(),g.setMatrixAt(v,p.matrix)}),g.instanceMatrix.needsUpdate=!0,d.add(g)}if(n.length>0){const g=new Xt(new Y(1.9,2.4,1.9),f.hazardMat,n.length);n.forEach((x,v)=>{p.position.set(x.x,1.2,x.z),p.rotation.set(0,0,0),p.scale.set(1,1,1),p.updateMatrix(),g.setMatrixAt(v,p.matrix)}),g.instanceMatrix.needsUpdate=!0,d.add(g)}if(i.length>0){const g=new Xt(new Y(2.4,.35,11),f.ledHousingMat,i.length),x=new Xt(new Y(1.8,.16,10.4),f.ledStripMat,i.length);i.forEach((v,T)=>{p.rotation.set(0,0,0),p.scale.set(1,1,1),p.position.set(v.x,v.y-.85,v.z),p.updateMatrix(),g.setMatrixAt(T,p.matrix),p.position.set(v.x,v.y-1.05,v.z),p.updateMatrix(),x.setMatrixAt(T,p.matrix)}),g.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,d.add(g,x)}if(o.length>0){const g=new Ut(22,22);g.rotateX(-Math.PI/2);const x=new Xt(g,f.glowPoolMat,o.length);o.forEach((v,T)=>{p.position.set(v.x,v.y,v.z),p.rotation.set(0,0,0),p.scale.set(1,1,1),p.updateMatrix(),x.setMatrixAt(T,p.matrix)}),x.instanceMatrix.needsUpdate=!0,d.add(x)}}}}function Th(s,e,t,n,i,o,r,a,l){const{cx:c,cz:h,floors:u,targetFloor:d,accentHexStr:f,trimColor:p,mapColor:_,mapLabel:g,openSide:x,bannerTitle:v,bannerSub:T}=r,S=84,I=84,R=12.5,m=1.6,y=S/2,L=I/2,O=S-m*2-.08,U=S-.48,{deckMat:G,hazardMat:q,barrierMat:z}=a,J=new xe({map:Lm(f),roughness:.4,metalness:.45}),j=new ce({color:p}),ne=cb(f),Se=new xe({map:ne,roughness:.48,metalness:.25}),te=[15680580,440020,16096779,11032055,16317180,2278750,15485081,3900150];i.push({minX:c-y-3,maxX:c+y+3,minZ:h-L-3,maxZ:h+L+3,floors:u,floorH:R});const he=new P(new Ut(S-.2,I-.2),G);he.rotation.x=-Math.PI/2,he.position.set(c,.13,h),he.receiveShadow=!0,s.add(he);const ve=u*R;e.push({shape:"box",minX:c-y,maxX:c-y+m,minZ:h-L,maxZ:h+L,minY:0,maxY:ve+4}),e.push({shape:"box",minX:c+y-m,maxX:c+y,minZ:h-L,maxZ:h+L,minY:0,maxY:ve+4}),x!=="north"&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h-L,maxZ:h-L+m,minY:0,maxY:ve+4}),x!=="south"&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h+L-m,maxZ:h+L,minY:0,maxY:ve+4});const We=x==="north"?h-L+m/2:h+L-m/2;[{minX:c-23,maxX:c+7},{minX:c+27,maxX:c+y-m-.06}].forEach(W=>{const ie=W.maxX-W.minX,B=(W.minX+W.maxX)/2,ze=new P(new Y(ie,2.6,m),J);ze.position.set(B,1.3,We);const Ue=new P(new Y(ie-.08,.38,.4),j);Ue.position.set(B,2.8,x==="north"?h-L:h+L),s.add(ze,Ue),e.push({shape:"box",minX:W.minX,maxX:W.maxX,minZ:We-m/2,maxZ:We+m/2,minY:0,maxY:4.5})});const de=c-32,Ce=c-16,Ve=13,Qe=x==="south"?h+22:h-22,Ie=x==="south"?h-22:h+22,st=Ie,Pt=Qe,Oe=44,vt=[];for(let W=-36;W<=36;W+=18)vt.push([c-y+m+1.15,h+W]),vt.push([c+y-m-1.15,h+W]);[-20,0,20].forEach(W=>{x!=="north"&&vt.push([c+W,h-L+m+1.15]),x!=="south"&&vt.push([c+W,h+L-m-1.15])}),vt.forEach(([W,ie])=>{l.addPillar(W,ve,ie),l.addHazard(W,ie)});for(let W=0;W<u;W++){const ie=W*R,B=2.6,ze=ie+B/2,Ue=new P(new Y(m,B,I),J);Ue.position.set(c-y+m/2,ze,h);const et=new P(new Y(m,B,I),J);if(et.position.set(c+y-m/2,ze,h),s.add(Ue,et),x!=="north"||W>0){const Pe=new P(new Y(O,B,m),J);Pe.position.set(c,ze,h-L+m/2),s.add(Pe),x==="north"&&W>0&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h-L,maxZ:h-L+m,minY:ie-.5,maxY:ie+4.5})}if(x!=="south"||W>0){const Pe=new P(new Y(O,B,m),J);Pe.position.set(c,ze,h+L-m/2),s.add(Pe),x==="south"&&W>0&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h+L-m,maxZ:h+L,minY:ie-.5,maxY:ie+4.5})}const ge=ie+B+.2,at=new P(new Y(.4,.38,I+.4),j);at.position.set(c-y,ge,h);const Fe=new P(new Y(.4,.38,I+.4),j);if(Fe.position.set(c+y,ge,h),s.add(at,Fe),x!=="north"||W>0){const Pe=new P(new Y(U,.38,.4),j);Pe.position.set(c,ge,h-L),s.add(Pe)}if(x!=="south"||W>0){const Pe=new P(new Y(U,.38,.4),j);Pe.position.set(c,ge,h+L),s.add(Pe)}if([-24,0,24].forEach(Pe=>l.addGlowPool(c+17,ie+.16,h+Pe)),W>0){const Pe=new P(new Y(48.2,.7,I-m*2-.12),G);Pe.position.set(c+16.2,ie-.35,h),s.add(Pe),n.push({type:"deck",minX:c-8.5,maxX:c+y,minZ:h-L,maxZ:h+L,y:ie});const D=new P(new Y(32.2,.7,18.2),G);D.position.set(c-24.1,ie-.35,h-31.1),s.add(D),n.push({type:"deck",minX:c-y,maxX:c-7.5,minZ:h-L,maxZ:h-21.5,y:ie});const M=new P(new Y(32.2,.7,18.2),G);M.position.set(c-24.1,ie-.35,h+31.1),s.add(M),n.push({type:"deck",minX:c-y,maxX:c-7.5,minZ:h+21.5,maxZ:h+L,y:ie});const Z=new P(new Y(.65,1.4,42.5),J);Z.position.set(c-8.2,ie+.7,h);const _e=new P(new Y(.72,.25,42.5),j);_e.position.set(c-8.2,ie+1.5,h),s.add(Z,_e),e.push({shape:"box",minX:c-8.7,maxX:c-7.7,minZ:h-21.2,maxZ:h+21.2,minY:ie-.5,maxY:ie+3.2}),[-26,-8,10,28].forEach(le=>{l.addLed(c+6,ie,h+le),l.addLed(c+26,ie,h+le)})}}const Mt=new ce({color:p,side:ut});if(u>=2){const W=x==="south"?h+32:h-32,ie=Math.abs(c+17-de),B=new P(new Ut(ie,1.4),Mt);B.rotation.x=-Math.PI/2,B.position.set((c+17+de)/2,.18,W),s.add(B);const ze=Bn(13,3,"UP TO LEVEL 2 ▲","WIDE DRIVE-UP RAMP","#090d16","#1e293b","#facc15");ze.position.set(de,6.2,Qe+(x==="south"?3.5:-3.5)),s.add(ze)}if(u>=3){const W=x==="south"?h-32:h+32,ie=new P(new Ut(Math.abs(Ce-de)+4,1.4),Mt);ie.rotation.x=-Math.PI/2,ie.position.set((de+Ce)/2,R+.14,W),s.add(ie);const B=Bn(13,3,"UP TO LEVEL 3 ▲","ROOFTOP VIP DECK","#090d16","#3b0764","#e879f9");B.position.set(Ce,R+6.2,st+(x==="south"?-3.5:3.5)),s.add(B)}function yt(W,ie,B,ze,Ue){const et=Ue-ze,ge=Math.hypot(Oe,et),at=B<ie?1:-1,Fe=Math.atan2(et,Oe)*at,Pe=new P(new Y(Ve,.55,ge),Se);Pe.position.set(W,(ze+Ue)/2-.25,(ie+B)/2),Pe.rotation.x=Fe,s.add(Pe);const D=Math.min(ie,B),M=Math.max(ie,B);[-Ve/2+.35,Ve/2-.35].forEach(Z=>{const _e=new P(new Y(.55,1.05,ge),j);_e.position.set(W+Z,(ze+Ue)/2+.42,(ie+B)/2),_e.rotation.x=Fe,s.add(_e),e.push({shape:"box",minX:W+Z-.4,maxX:W+Z+.4,minZ:D+.8,maxZ:M-.8,minY:ze-.5,maxY:Ue+3})}),n.push({type:"ramp_z",minX:W-Ve/2-.6,maxX:W+Ve/2+.6,zStart:ie,zEnd:B,yStart:ze,yEnd:Ue})}u>=2&&yt(de,Qe,Ie,0,R),u>=3&&yt(Ce,st,Pt,R,R*2);const qt=x==="south"?h+L-.8:h-L+.8;function jt(W,ie,B,ze){const Ue=new P(new Y(1.1,2.2,1.1),q);Ue.position.set(W,1.1,qt);const et=new ce({color:15680580}),ge=new P(new Pn(.38,10,10),et);ge.position.set(W,2.5,qt),s.add(Ue,ge);const at=new Je;at.position.set(W,1.75,qt);const Fe=new P(new Y(ie,.28,.22),z);Fe.position.x=ie/2*B,at.add(Fe),s.add(at),o.push({triggerPos:new w(ze,0,qt),armPivot:at,statusMat:et,openDir:B,angle:0})}jt(c+7.6,17.8,1,c+17),jt(c-23.6,15.8,-1,c-32);const Ht=Bn(38,6.8,v,`${d===1?"LEVEL 1":d===2?"LEVEL 2 (UP RAMP)":"LEVEL 3 ROOFTOP"} • ${T}`,"#090e1c","#1e293b","#ffbe0b");x==="south"?Ht.position.set(c+6,R+3.6,h+L+.6):Ht.position.set(c+6,R+3.6,h-L-.6),s.add(Ht);const On=[-30,-18,-6,6,18,30],Vt=[-24,-12,0,12,24];let bn=new w(c+32,(d-1)*R,h);for(let W=0;W<u;W++){const ie=W+1,B=W*R;On.forEach((Ue,et)=>{const ge=c+32,at=h+Ue;if(ie===d&&et===2){const Pe=Fo(2278750,12.6,8.8,!0);Pe.position.set(ge,B+.17,at),s.add(Pe),bn.set(ge,B,at)}else{l.addSlotPad(ge,B+.17,at,12.6,8.8);const Pe=te[(W*5+et)%te.length],D={shape:"box",minX:ge-3.2,maxX:ge+3.2,minZ:at-1.7,maxZ:at+1.7,minY:B-.5,maxY:B+4};e.push(D),l.addParkedCar(ge,B+.12,at,-Math.PI/2,Pe,D)}}),Vt.forEach((Ue,et)=>{const ge=c+2,at=h+Ue;l.addSlotPad(ge,B+.17,at,11.6,8.2);const Fe=te[(W*3+et+4)%te.length],Pe={shape:"box",minX:ge-3.2,maxX:ge+3.2,minZ:at-1.7,maxZ:at+1.7,minY:B-.5,maxY:B+4};e.push(Pe),l.addParkedCar(ge,B+.12,at,Math.PI/2,Fe,Pe)});const ze=Bn(20,4.2,`LEVEL ${ie}`,ie===d?"PARK CAR IN GREEN BAY ON EAST ROW":"FOLLOW GREEN TRAIL TO WEST RAMP ->","#090d16","#1e293b",ie===d?"#22c55e":"#38bdf8");ze.position.set(c+17,B+8.6,x==="north"?h+L-2.6:h-L+2.6),s.add(ze)}return t.push({minX:c-y,maxX:c+y,minZ:h-L,maxZ:h+L,color:_,label:g}),{slotPos:bn,aisleX:c+17,ramp1X:de,ramp1ZStart:Qe,ramp1ZEnd:Ie,ramp2X:Ce,ramp2ZStart:st,ramp2ZEnd:Pt,floorH:R}}function Tb(s,e,t={}){const n=!!t.isMobile,i=[],o=[],r=[],a=[],l=[],c=[],h=[],u=[],d=[],f=new Je,p=new Je,_=new Je;s.add(f,p,_);const g=54,x=24,v=15,T=8.5,S=8,I=S*g,R=b=>b===0||Math.abs(b)===4||Math.abs(b)===8;function m(b){return b.updateMatrix(),b.matrixAutoUpdate=!1,b}const y=new Je;s.add(y);const L=new nc;L.scale.setScalar(2200),y.add(L);const O=_b();y.add(O);const U=new ce({color:16777215,fog:!1}),G=new P(new Pn(55,16,16),U);y.add(G);const q=new Je;q.position.set(-640,560,-960),q.rotation.set(.32,.25,-.36);const z=new P(new Pn(155,22,16),new ce({map:mb(),fog:!1}));q.add(z);const J=new jn(195,345,44),j=J.attributes.position,ne=J.attributes.uv;for(let b=0;b<j.count;b++){const C=Math.hypot(j.getX(b),j.getY(b));ne.setXY(b,(C-195)/150,.5)}const Se=new P(J,new ce({map:gb(),side:ut,transparent:!0,fog:!1}));Se.rotation.x=Math.PI/2.25,q.add(Se);const te=new P(new Pn(22,12,12),new ce({color:3718648,fog:!1}));te.position.set(390,45,-80),q.add(te),q.visible=!1,y.add(q);const he=new Je;he.position.set(620,540,-940),he.rotation.set(.24,-.3,.28);const ve=new P(new Pn(120,22,16),new ce({color:0,fog:!1}));he.add(ve);const We=new P(new An(125,4.5,10,44),new ce({color:16710083,fog:!1}));he.add(We);const $e=new P(new An(152,7.5,10,44),new ce({color:16486972,transparent:!0,opacity:.75,fog:!1}));$e.rotation.x=.18,he.add($e);const de=new jn(132,340,44),Ce=de.attributes.position,Ve=de.attributes.uv;for(let b=0;b<Ce.count;b++){const C=Math.hypot(Ce.getX(b),Ce.getY(b));Ve.setXY(b,(C-132)/208,.5)}const Qe=new P(de,new ce({map:xb(),side:ut,transparent:!0,blending:Oi,depthWrite:!1,fog:!1}));Qe.rotation.x=Math.PI/2.35,he.add(Qe),he.visible=!1,y.add(he);const Ie=pp(n?350:800,16777215,.55,160,70),st=pp(n?450:900,9684477,.28,140,70);s.add(Ie.pts,st.pts);const Pt=new r_(14742270,9741240,1.35);s.add(Pt);const Oe=new gd(15792639,2.2);Oe.castShadow=!n,Oe.shadow.mapSize.set(1024,1024),Oe.shadow.camera.near=20,Oe.shadow.camera.far=900;const vt=240;Oe.shadow.camera.left=-vt,Oe.shadow.camera.right=vt,Oe.shadow.camera.top=vt,Oe.shadow.camera.bottom=-vt,Oe.shadow.bias=-5e-4,s.add(Oe);const Mt=new gd(12248829,.6);Mt.position.set(-180,140,-160),s.add(Mt);const yt=new xe({color:805486,roughness:.9,metalness:.1}),qt=new P(new Ut(3600,3600),yt);qt.rotation.x=-Math.PI/2,qt.position.y=-.5,s.add(m(qt));const jt=new xe({color:13358561,roughness:.85,metalness:.1}),gn=new P(new Y(892,.4,908),jt);gn.position.set(0,-.19,8),gn.receiveShadow=!n,s.add(m(gn));const Ht=dp(!1),On=dp(!0),Vt=up(!1),bn=up(!0),W=fp(!1),ie=fp(!0),B=e?Math.min(n?4:8,e.capabilities.getMaxAnisotropy()):4;[Ht,On,Vt,bn,W,ie].forEach(b=>{b.anisotropy=B,b.needsUpdate=!0});const ze=new xe({map:Vt,roughness:.62,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Ue=new xe({map:Ht,roughness:.62,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),et=new xe({map:W,roughness:.72,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),ge=new ce({map:lb(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),at=I*2+x,Fe=[],Pe=new Ut(x,at),D=new Ut(v,at);for(let b=-S;b<=S;b++){const C=b*g,N=R(b),E=N?x:v,F=N?Ue:ze,X=N?Pe:D,ae=new P(X,F);ae.rotation.x=-Math.PI/2,ae.position.set(C,N?.06:.03,0),ae.receiveShadow=!n,s.add(m(ae));const pe=new P(X,F);pe.rotation.x=-Math.PI/2,pe.rotation.z=Math.PI/2,pe.position.set(0,N?.08:.045,C),pe.receiveShadow=!n,s.add(m(pe)),Fe.push({axis:"z",coord:C,width:E,isBlvd:N}),Fe.push({axis:"x",coord:C,width:E,isBlvd:N})}const M=new hn,Z=new Ut(x-2,4.5);Z.rotateX(-Math.PI/2);const _e=new Xt(Z,ge,50);let le=0;[-432,-216,0,216,432].forEach(b=>{[-432,-216,0,216,432].forEach(C=>{M.rotation.set(0,0,0),M.scale.set(1,1,1),M.position.set(b,.1,C-14.5),M.updateMatrix(),_e.setMatrixAt(le++,M.matrix),M.position.set(b,.1,C+14.5),M.updateMatrix(),_e.setMatrixAt(le++,M.matrix)})}),_e.instanceMatrix.needsUpdate=!0,s.add(m(_e));const ye=[],Me=[[-2,-2,"z"],[2,2,"z"],[-3,-1,"x"],[3,-1,"x"],[-3,1,"x"],[3,1,"x"],[-1,-2,"z"],[2,1,"x"],[-2,-1,"x"]],oe=new Map,se=new Ut(T,g);se.rotateX(-Math.PI/2);const be=new Xt(se,et,Me.length);Me.forEach(([b,C,N],E)=>{const F=(b+.5)*g,X=(C+.5)*g;M.position.set(F,.09,X),M.rotation.set(0,N==="x"?Math.PI/2:0,0),M.scale.set(1,1,1),M.updateMatrix(),be.setMatrixAt(E,M.matrix),ye.push({cx:F,cz:X,axis:N,width:T}),oe.set(`${b},${C}`,N)}),be.instanceMatrix.needsUpdate=!0,s.add(m(be));const k=[Es("#1e3a5f","#38bdf8","#fde68a",0),Es("#312e81","#f472b6","#fef08a",1),Es("#134e4a","#34d399","#fde68a",2),Es("#4c1d95","#fb923c","#fef08a",1)],ue=[Es("#0f172a","#1e3a8a","#00f0ff",0),Es("#0b1120","#4c1d95","#e879f9",1),Es("#090d16","#0c4a6e","#38bdf8",2),Es("#1e1b4b","#831843","#ff2a85",1)],ee=k.map(b=>new xe({map:b,roughness:.28,metalness:.48})),Ee=[new ce({map:$r("CYBER COLA","ZERO SUGAR • MAX NITRO","#0f172a","#0284c7","#00f0ff"),side:ut}),new ce({map:$r("NEON DRIFT","PRESS [M] FOR MISSIONS","#3b0764","#be185d","#f472b6"),side:ut}),new ce({map:$r("HQ DEALERSHIP","BUY CARS INSIDE HQ [B]","#18181b","#b45309","#facc15"),side:ut}),new ce({map:$r("NORTH AUTO DEPOT","PRESS [E] TO DELIVER","#0f172a","#047857","#10b981"),side:ut})],Te=new Ut(14,7),Ae=[new ce({color:61695}),new ce({color:15235577}),new ce({color:16436245}),new ce({color:2278750})],je=ub(),Ct=new ce({map:je,side:ut}),Re=new ce({color:61695,side:ut});function ot(b,C,N,E,F,X,ae=18,pe=18){const we=Math.min(7.2,Math.min(ae,pe)*.45),fe=new P(new Hl(we,24),Ct);fe.rotation.x=-Math.PI/2,fe.position.set(C,N+.12,E),s.add(m(fe));const De=new P(new jn(2.2,2.8,24),Re);De.rotation.x=-Math.PI/2,De.position.set(F,.19,X),s.add(m(De)),r.push({type:"deck",minX:C-ae/2,maxX:C+ae/2,minZ:E-pe/2,maxZ:E+pe/2,y:N+.15}),c.push({name:b,roofPos:new w(C,N+.15,E),elevPos:new w(F,0,X)})}const At={minX:12,maxX:100,minZ:12,maxZ:100},Be=new w(56.5,.16,52),Zt=new w(31.5,.16,49.5),Tn=new w(45,.16,42),Ei=new xe({map:Vr(),color:1981023,roughness:.4,metalness:.38}),co=new P(new Y(86,.24,86),Ei);co.position.set(56,.02,56),co.receiveShadow=!n,s.add(m(co)),r.push({type:"deck",minX:13,maxX:99,minZ:13,maxZ:99,y:.08});const Vs=new P(new Ut(26,62),new xe({color:988970,roughness:.52}));Vs.rotation.x=-Math.PI/2,Vs.position.set(56.5,.155,44),s.add(m(Vs));const fs=new xe({color:1976635,roughness:.42,metalness:.58}),Ws=Ae[0],cr=Ae[1],ci=Ae[2],hr=Ae[3];[43.3,69.7].forEach(b=>{const C=new P(new Ut(.45,58),Ws);C.rotation.x=-Math.PI/2,C.position.set(b,.165,44),s.add(m(C))});const ho=new P(new jn(11.5,12.6,36),new ce({color:61695,side:ut}));ho.rotation.x=-Math.PI/2,ho.position.set(56.5,.165,42);const uo=new P(new jn(8.2,8.6,36),new ce({color:16436245,side:ut}));uo.rotation.x=-Math.PI/2,uo.position.set(56.5,.167,42),s.add(m(ho),m(uo));function Ai(b,C,N,E){const F=new P(new Y(N,3.2,E),fs);F.position.set(b,1.7,C);const X=new P(new Y(N+.1,.34,E+.1),Ws);X.position.set(b,3.45,C);const ae=new P(new Y(N+.06,.18,E+.06),cr);ae.position.set(b,1.8,C),s.add(m(F),m(X),m(ae)),i.push({shape:"box",minX:b-N/2,maxX:b+N/2,minZ:C-E/2,maxZ:C+E/2,maxY:4.5})}Ai(13.8,56,1.6,86),Ai(98.2,56,1.6,86),Ai(56,98.2,86,1.6),Ai(27.5,13.8,28.6,1.6),Ai(84.5,13.8,28.6,1.6),[[13.8,13.8],[98.2,13.8],[13.8,98.2],[98.2,98.2]].forEach(([b,C])=>{const N=new P(new Y(4.2,11.5,4.2),fs);N.position.set(b,5.8,C);const E=new P(new Y(4.6,.55,4.6),ci);E.position.set(b,11.7,C),s.add(m(N),m(E)),i.push({shape:"box",minX:b-2.1,maxX:b+2.1,minZ:C-2.1,maxZ:C+2.1,maxY:12})});const dr=new P(new Y(30.2,1.8,2.8),fs);dr.position.set(56,13.6,13.8);const ur=new P(new Y(30.6,.36,3),ci);ur.position.set(56,14.6,13.8),s.add(m(dr),m(ur)),[-14,14].forEach(b=>{const C=56+b,N=new P(new Y(2.4,13.5,2.4),fs);N.position.set(C,6.8,13.8);const E=new P(new Y(2.6,.55,2.6),Ws);E.position.set(C,13.5,13.8),s.add(m(N),m(E)),i.push({shape:"box",minX:C-1.2,maxX:C+1.2,minZ:12.6,maxZ:15,maxY:14})});const ps=Bn(26,4.8,"NEON VICE HQ ESTATE","CLOSED COMPOUND • DEALERSHIP [B] • HELIPAD","#090e1c","#0c4a6e","#00f0ff");ps.position.set(56,11.4,13.8),s.add(m(ps));const Sa=new xe({map:k[2],color:3718648,roughness:.2,metalness:.65}),fr=new P(new Y(38,36,18),Sa);fr.position.set(56,18,83);const pr=new P(new Y(26,26,14),Sa);pr.position.set(56,49,83);const mr=new P(new An(17,.48,8,28),Ws);mr.rotation.x=Math.PI/2,mr.position.set(56,36.2,83);const gr=new P(new An(14,.45,8,28),cr);gr.rotation.x=Math.PI/2,gr.position.set(56,56,83);const ba=Bn(24,5,"CITADEL HQ","ROOFTOP HELIPAD ELEVATOR [E]","#090e1c","#134e4a","#00f0ff");ba.position.set(56,11.5,73.7),s.add(m(fr),m(pr),m(mr),m(gr),m(ba)),ot("HQ CITADEL HELIPAD",56,62,83,56,70,24,14);const xr={shape:"box",minX:37,maxX:75,minZ:74,maxZ:92,maxY:61};i.push(xr),o.push({minX:13,maxX:99,minZ:13,maxZ:99,color:"rgba(0, 240, 255, 0.28)",label:""}),o.push({...xr,color:"#00f0ff",label:"HQ"});const A=new P(new Y(14,12,26),new xe({color:14251782,roughness:.28,metalness:.65}));A.position.set(22.5,6.1,70);const H=new P(new Y(14.6,.6,26.6),ci);H.position.set(22.5,12.4,70);const re=new P(new nt(6,6.8,5.6,14),new xe({color:16707722,emissive:11817737,emissiveIntensity:.35,roughness:.2}));re.position.set(22.5,15.5,70);const $=new P(new Y(9,.4,13),fs);$.position.set(31.5,6.2,49.5);const Q=new P(new Y(9.2,.2,13.2),ci);Q.position.set(31.5,6.52,49.5);const Ne=Bn(18,4.4,"HQ DEALERSHIP","STAND ON GOLD PAD & PRESS [B]","#18181b","#b45309","#facc15");Ne.position.set(30,9.2,70),Ne.rotation.y=Math.PI/2,s.add(m(A),m(re),m(H),m($),m(Q),m(Ne));const Ye={shape:"box",minX:15.5,maxX:29.5,minZ:57,maxZ:83,maxY:20};i.push(Ye),o.push({...Ye,color:"#facc15",label:"GAR"});const Le=new P(new jn(4.2,5.2,24),new ce({color:16436245,side:ut}));Le.rotation.x=-Math.PI/2,Le.position.set(Zt.x,.17,Zt.z),s.add(m(Le)),[24,36,48,60,72].forEach(b=>{const C=Fo(61695,12.2,8.6,!1);C.position.set(88,.165,b),s.add(m(C))}),[24,36].forEach(b=>{const C=Fo(61695,12.2,8.6,!1);C.position.set(24,.165,b),s.add(m(C))}),[40,48,56.5,65,73].forEach(b=>{const C=Fo(61695,7.4,11.4,!1);C.position.set(b,.165,42),s.add(m(C))});const ke=new xe({color:1332013,roughness:.9}),qe=[[19,19],[93,19],[38,66],[74,66]],gt=new Xt(new Y(3.8,.7,3.8),fs,qe.length),Dt=new Xt(new Y(3.3,.76,3.3),ke,qe.length),Ze=new Xt(new Y(3.92,.14,3.92),hr,qe.length);qe.forEach(([b,C],N)=>{M.rotation.set(0,0,0),M.scale.set(1,1,1),M.position.set(b,.45,C),M.updateMatrix(),gt.setMatrixAt(N,M.matrix),M.position.set(b,.48,C),M.updateMatrix(),Dt.setMatrixAt(N,M.matrix),M.position.set(b,.82,C),M.updateMatrix(),Ze.setMatrixAt(N,M.matrix)}),[gt,Dt,Ze].forEach(b=>{b.instanceMatrix.needsUpdate=!0,s.add(m(b))});const It=new w(0,0,-492),xn={minX:-185,maxX:185,minZ:-718,maxZ:-470},$t={gantryTrolleys:[],hoists:[],weldSparks:[],beacons:[]},en=Vr();en.repeat.set(24,16);const wn=new P(new Y(370,.4,248),new xe({map:en,color:3359061,roughness:.62,metalness:.18}));wn.position.set(0,-.17,-594),wn.receiveShadow=!n,s.add(m(wn));const Xe=new xe({map:hb(),roughness:.5}),pn=new xe({color:1976635,roughness:.38,metalness:.72}),Ot=new xe({color:4674921,roughness:.42,metalness:.68}),hi=new xe({color:6583435,roughness:.72,metalness:.15}),vn=new ce({color:1096065}),Ri=new ce({color:440020}),_i=new ce({color:959977,transparent:!0,opacity:.28,side:ut}),Ci=new xe({color:988970,roughness:.65}),Gt=new P(new Ut(116,48),Ci);Gt.rotation.x=-Math.PI/2,Gt.position.set(0,.065,-514);const Mn=new P(new Ut(340,18),Ci);Mn.rotation.x=-Math.PI/2,Mn.position.set(0,.055,-576),s.add(m(Gt),m(Mn)),[-28,-14,0,14,28].forEach(b=>{const C=Fo(1096065,8.2,11.4,!1);C.position.set(b,.085,-522),s.add(m(C))});const Jn=new P(new Y(78,.8,18),pn);Jn.position.set(0,12.2,-522);const an=new P(new Y(78.4,.45,.5),vn);an.position.set(0,11.9,-513);const yn=new P(new Y(78.4,.45,.5),Ri);yn.position.set(0,11.9,-531);const di=Bn(36,5.4,"NORTH AUTO-PARKING DEPOT","DELIVER 3 SUPERCAR ORDERS • PRESS [E]","#090e1c","#064e3b","#10b981");di.position.set(0,15.6,-512.7),s.add(m(Jn),m(an),m(yn),m(di)),[-38,-19,19,38].forEach(b=>{const C=new P(new Y(1.1,12.2,1.1),Ot);C.position.set(b,6.1,-530.5),s.add(m(C))});{const pe=new P(new Y(98,.8,58),hi);pe.position.set(0,.4,-660),s.add(m(pe));const we=new xe({map:Lm("#10b981"),roughness:.4,metalness:.45});for(let fn=1;fn<=3;fn++){const Un=new P(new Y(92,.85,52),hi);Un.position.set(0,fn*10,-660);const go=new P(new Y(92,2.2,1),we);go.position.set(0,fn*10+1.1,-660+52/2-.5);const Ya=new P(new Y(92,2.2,1),we);if(Ya.position.set(0,fn*10+1.1,-660-52/2+.5),s.add(m(Un),m(go),m(Ya)),fn===3){const xo=new P(new Ut(90,7.199999999999999),_i);xo.position.set(0,fn*10+10*.48,-660+52/2+.25),f.add(m(xo))}}const fe=new P(new Y(18,50,16),pn);fe.position.set(0,50/2,-660),s.add(m(fe));const De=[];for(let fn=-42;fn<=42;fn+=14)De.push([0+fn,-683]),De.push([0+fn,-637]);const Ke=new Xt(new Y(1.3,48,1.3),Ot,De.length);De.forEach(([fn,Un],go)=>{M.position.set(fn,48/2,Un),M.rotation.set(0,0,0),M.scale.set(1,1,1),M.updateMatrix(),Ke.setMatrixAt(go,M.matrix)}),Ke.instanceMatrix.needsUpdate=!0,s.add(m(Ke)),[-23,0,23].forEach(fn=>{const Un=new P(new Y(94,1.3,1.3),Ot);Un.position.set(0,46,-660+fn),f.add(m(Un))});const Ge=new P(new Y(1.5,46,1.5),Ot);Ge.position.set(-20,46/2,-660+52/2+2.2),f.add(m(Ge));const ct=new Je;ct.position.set(-20,8,-660+52/2+4.2);const mt=new P(new Y(7,.45,4),pn),Tt=new P(new Y(6.8,4.4,3.8),_i);Tt.position.y=2.3;const Kt=new P(new Y(7.2,.45,4.2),Ri);Kt.position.y=4.6;const wt=new P(new Pn(.45,8,8),vn);wt.position.set(0,5.2,0),ct.add(mt,Tt,Kt,wt),f.add(ct),$t.hoists.push({mesh:ct,minY:2.5,maxY:40-3.5,speed:.44,phase:0});const tt=new as(1.3,0),St=new ce({color:12248829});[[-26,40+5.5,-637],[16,40+5.5,-637],[36,30+1.5,-637]].forEach(([fn,Un,go],Ya)=>{const xo=new P(tt,St);xo.position.set(fn,Un,go),f.add(xo),$t.weldSparks.push({mesh:xo,phase:Ya*2.1})});const vs=Bn(48,7,"PARKING EXPANSION TOWER","AUTOMATED MULTI-DECK CONSTRUCTION","#090e1c","#064e3b","#38bdf8");vs.position.set(12,16,-660+52/2+.8),f.add(m(vs)),i.push({shape:"box",minX:0-92/2-2,maxX:0+92/2+2,minZ:-660-52/2-2,maxZ:-660+52/2+5,maxY:52}),o.push({minX:0-92/2,maxX:0+92/2,minZ:-660-52/2,maxZ:-660+52/2,color:"#10b981",label:"CRG"})}const _r=[{body:165063,band:3718648},{body:366185,band:3462041},{body:889992,band:3003583},{body:1920728,band:6333946}],oc=_r.map(b=>new xe({color:b.body,roughness:.28,metalness:.65})),iu=_r.map(b=>new ce({color:b.band}));[[114,-692,0],[144,-692,1],[170,-692,2],[114,-646,1],[144,-646,3],[170,-646,0]].forEach(([b,C,N],E)=>{const F=new P(new nt(9.2,9.2,24,16),oc[N]);F.position.set(b,12,C);const X=new P(new Pn(9.2,16,8,0,Math.PI*2,0,Math.PI/2),oc[N]);X.position.set(b,24,C);const ae=new P(new nt(9.4,9.4,1.4,16),iu[N]);ae.position.set(b,19.5,C);const pe=new P(new nt(9.4,9.4,.9,16),pn);pe.position.set(b,6,C);const we=new P(new Pn(.75,8,8),E%2===0?Ri:vn);we.position.set(b,33.4,C),s.add(m(F),m(X),m(ae),m(pe)),f.add(we),$t.beacons.push({mesh:we,phase:E*1.1}),i.push({shape:"circle",cx:b,cz:C,r:9.8,minX:b-9.8,maxX:b+9.8,minZ:C-9.8,maxZ:C+9.8,maxY:32})}),[-692,-646].forEach(b=>{const C=new P(new nt(.95,.95,58,10),Ot);C.rotation.z=Math.PI/2,C.position.set(142,21.5,b),f.add(m(C))}),[114,144,170].forEach(b=>{const C=new P(new Y(2.6,.5,46),pn);C.position.set(b,24.4,-669),f.add(m(C))});const su=new nt(5.2,5.2,26,14);su.rotateZ(Math.PI/2);const ou=new nt(5.38,5.38,1.8,14);ou.rotateZ(Math.PI/2),[[122,-536,0],[162,-536,1],[122,-504,2],[162,-504,3]].forEach(([b,C,N])=>{const E=new P(su,oc[N]);E.position.set(b,6.8,C);const F=new P(ou,iu[N]);F.position.set(b,6.8,C);const X=new P(new Y(2.4,4.2,8.6),hi);X.position.set(b-8.5,2.1,C);const ae=new P(new Y(2.4,4.2,8.6),hi);ae.position.set(b+8.5,2.1,C),s.add(m(E),m(F),m(X),m(ae)),i.push({shape:"box",minX:b-13.8,maxX:b+13.8,minZ:C-5.8,maxZ:C+5.8,maxY:12.5})});const rc=[new xe({map:Ml("#0369a1","#38bdf8"),roughness:.45,metalness:.3}),new xe({map:Ml("#047857","#34d399"),roughness:.45,metalness:.3}),new xe({map:Ml("#0f766e","#2dd4bf"),roughness:.45,metalness:.3}),new xe({map:Ml("#1e3a8a","#60a5fa"),roughness:.45,metalness:.3})];[{x:-166,z:-690,levels:2,mat:0},{x:-150,z:-690,levels:2,mat:1},{x:-116,z:-690,levels:2,mat:2},{x:-166,z:-640,levels:2,mat:3},{x:-150,z:-640,levels:1,mat:0},{x:-116,z:-640,levels:2,mat:1},{x:-166,z:-536,levels:2,mat:2},{x:-150,z:-536,levels:2,mat:0},{x:-116,z:-536,levels:2,mat:3},{x:-166,z:-502,levels:1,mat:1},{x:-116,z:-502,levels:2,mat:0}].forEach(b=>{for(let C=0;C<b.levels;C++){const N=new P(new Y(8.2,4.6,17.5),rc[(b.mat+C)%rc.length]);N.position.set(b.x,2.3+C*4.65,b.z),s.add(m(N))}i.push({shape:"box",minX:b.x-4.3,maxX:b.x+4.3,minZ:b.z-9,maxZ:b.z+9,maxY:b.levels*4.8})}),[-666,-520].forEach((b,C)=>{[[-72/2,-14],[72/2,-14],[-72/2,14],[72/2,14]].forEach(([Ge,ct])=>{const mt=new P(new Y(2,26,2),Ot);mt.position.set(-140+Ge,26/2,b+ct),f.add(m(mt))});const X=new P(new Y(78,2.4,2.2),pn);X.position.set(-140,27,b-14);const ae=new P(new Y(78,2.4,2.2),pn);ae.position.set(-140,27,b+14);const pe=new P(new Y(78,.5,.5),C===0?Ri:vn);pe.position.set(-140,26+2.3,b+15.2),f.add(m(X),m(ae),m(pe));const we=new Je;we.position.set(-140,26-.2,b);const fe=new P(new Y(5,1.6,30),Ot),De=new P(new Y(.4,8.5,9),Ri);De.position.y=-4.8;const Ke=new P(new Y(8.2,4.4,17),rc[C%2]);Ke.position.y=-10.8,we.add(fe,De,Ke),f.add(we),$t.gantryTrolleys.push({mesh:we,baseX:-140,range:24,speed:.55,phase:C*Math.PI})});const ru=pb(),fo={deckMat:new xe({map:Vr(),roughness:.58,metalness:.16}),pillarMat:new xe({color:3359061,roughness:.42,metalness:.45}),hazardMat:Xe,ledStripMat:new ce({color:14742270}),ledHousingMat:new xe({color:988970,roughness:.4,metalness:.7}),barrierMat:new ce({map:db()}),glowPoolMat:new ce({map:ru,color:12248829,transparent:!0,opacity:.22,blending:Oi,depthWrite:!1})},au=new P(new Y(1.1,2.2,1.1),fo.hazardMat);au.position.set(42.4,1.1,14.8);const lu=new ce({color:15680580}),cu=new P(new Pn(.38,10,10),lu);cu.position.set(42.4,2.5,14.8);const Ta=new Je;Ta.position.set(42.4,1.75,14.8);const hu=new P(new Y(26.2,.28,.22),fo.barrierMat);hu.position.x=13.1,Ta.add(hu),s.add(au,cu,Ta),l.push({triggerPos:new w(56,0,14.8),armPivot:Ta,statusMat:lu,openDir:1,angle:0});const po=bb(),ii=Th(s,i,o,r,a,l,{cx:160,cz:-108,floors:2,targetFloor:1,accentHexStr:"#10b981",trimColor:1096065,mapColor:"#10b981",mapLabel:"P1",openSide:"south",bannerTitle:"EMERALD GRAND PARKING",bannerSub:"PARK CAR IN OPEN GREEN BAY"},fo,po),Rt=Th(s,i,o,r,a,l,{cx:565,cz:95,floors:2,targetFloor:2,accentHexStr:"#14b8a6",trimColor:16436245,mapColor:"#14b8a6",mapLabel:"P2",openSide:"north",bannerTitle:"AIRPORT SKY-DECK",bannerSub:"DRIVE UP WEST RAMP"},fo,po),rt=Th(s,i,o,r,a,l,{cx:-108,cz:160,floors:3,targetFloor:3,accentHexStr:"#d946ef",trimColor:15235577,mapColor:"#e879f9",mapLabel:"P3",openSide:"north",bannerTitle:"MAGENTA VIP TOWER",bannerSub:"CLIMB BOTH RAMPS TO ROOF"},fo,po);po.flush(s,fo);const ac=[{name:"EMERALD GRAND PARKING (LEVEL 1)",pos:ii.slotPos,color:2278750,fromCargoPath:[new w(0,.28,-514),new w(0,.28,-460),new w(0,.28,-54),new w(ii.aisleX,.28,-54),new w(ii.aisleX,.28,ii.slotPos.z),ii.slotPos.clone().add(new w(0,.28,0))],fixedPath:[new w(0,.28,-514),new w(0,.28,-54),new w(ii.aisleX,.28,-54),new w(ii.aisleX,.28,ii.slotPos.z),ii.slotPos.clone().add(new w(0,.28,0))]},{name:"AIRPORT SKY-DECK (LEVEL 2)",pos:Rt.slotPos,color:2278750,fromCargoPath:[new w(0,.28,-514),new w(0,.28,-460),new w(0,.28,0),new w(432,.28,0),new w(Rt.ramp1X,.28,0),new w(Rt.ramp1X,.3,Rt.ramp1ZStart),new w(Rt.ramp1X,Rt.floorH+.3,Rt.ramp1ZEnd),new w(Rt.ramp1X,Rt.floorH+.3,Rt.ramp1ZEnd+10),new w(Rt.aisleX,Rt.floorH+.3,Rt.ramp1ZEnd+10),new w(Rt.aisleX,Rt.floorH+.3,Rt.slotPos.z),Rt.slotPos.clone().add(new w(0,.3,0))],fixedPath:[ii.slotPos.clone().add(new w(0,.28,0)),new w(ii.aisleX,.28,ii.slotPos.z),new w(ii.aisleX,.28,-54),new w(432,.28,-54),new w(432,.28,0),new w(Rt.ramp1X,.28,0),new w(Rt.ramp1X,.3,Rt.ramp1ZStart),new w(Rt.ramp1X,Rt.floorH+.3,Rt.ramp1ZEnd),new w(Rt.ramp1X,Rt.floorH+.3,Rt.ramp1ZEnd+10),new w(Rt.aisleX,Rt.floorH+.3,Rt.ramp1ZEnd+10),new w(Rt.aisleX,Rt.floorH+.3,Rt.slotPos.z),Rt.slotPos.clone().add(new w(0,.3,0))]},{name:"MAGENTA VIP TOWER (LEVEL 3)",pos:rt.slotPos,color:2278750,fromCargoPath:[new w(0,.28,-514),new w(0,.28,-460),new w(0,.28,108),new w(rt.ramp1X,.28,108),new w(rt.ramp1X,.3,rt.ramp1ZStart),new w(rt.ramp1X,rt.floorH+.3,rt.ramp1ZEnd),new w(rt.ramp1X,rt.floorH+.3,rt.ramp1ZEnd+10),new w(rt.ramp2X,rt.floorH+.3,rt.ramp2ZStart+10),new w(rt.ramp2X,rt.floorH+.3,rt.ramp2ZStart),new w(rt.ramp2X,rt.floorH*2+.3,rt.ramp2ZEnd),new w(rt.ramp2X,rt.floorH*2+.3,rt.ramp2ZEnd-10),new w(rt.aisleX,rt.floorH*2+.3,rt.ramp2ZEnd-10),new w(rt.aisleX,rt.floorH*2+.3,rt.slotPos.z),rt.slotPos.clone().add(new w(0,.3,0))],fixedPath:[Rt.slotPos.clone().add(new w(0,.3,0)),new w(Rt.aisleX,Rt.floorH+.3,Rt.ramp1ZEnd+10),new w(Rt.ramp1X,Rt.floorH+.3,Rt.ramp1ZEnd),new w(Rt.ramp1X,.3,Rt.ramp1ZStart),new w(Rt.ramp1X,.28,0),new w(0,.28,0),new w(0,.28,108),new w(rt.ramp1X,.28,108),new w(rt.ramp1X,.3,rt.ramp1ZStart),new w(rt.ramp1X,rt.floorH+.3,rt.ramp1ZEnd),new w(rt.ramp1X,rt.floorH+.3,rt.ramp1ZEnd+10),new w(rt.ramp2X,rt.floorH+.3,rt.ramp2ZStart+10),new w(rt.ramp2X,rt.floorH+.3,rt.ramp2ZStart),new w(rt.ramp2X,rt.floorH*2+.3,rt.ramp2ZEnd),new w(rt.ramp2X,rt.floorH*2+.3,rt.ramp2ZEnd-10),new w(rt.aisleX,rt.floorH*2+.3,rt.ramp2ZEnd-10),new w(rt.aisleX,rt.floorH*2+.3,rt.slotPos.z),rt.slotPos.clone().add(new w(0,.3,0))]}],Xs=new Je,wa=new P(new jn(5.6,7.6,32),new ce({color:2278750,side:ut,transparent:!0,opacity:.94,fog:!1}));wa.rotation.x=-Math.PI/2;const lc=new P(new jn(3.2,4.4,24),new ce({color:16777215,side:ut,transparent:!0,opacity:.85,fog:!1}));lc.rotation.x=-Math.PI/2,lc.position.y=.06;const cc=new P(new nt(4.4,5.8,95,16,1,!0),new ce({color:2278750,transparent:!0,opacity:.3,side:ut,depthWrite:!1,fog:!1}));cc.position.y=47.5;const vr=new P(new An(8.5,.9,8,28),new ce({color:2278750,transparent:!0,opacity:.94,fog:!1}));vr.rotation.x=Math.PI/2,vr.position.y=38,Xs.add(wa,lc,cc,vr),Xs.visible=!1,s.add(Xs);const du=fb(),$m=new ce({map:du,transparent:!0,opacity:.96,side:ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5}),Pi=new P(new Jt,$m);Pi.frustumCulled=!1,Pi.renderOrder=4,Pi.visible=!1,s.add(Pi);const Jm=new ce({color:4906624,transparent:!0,opacity:.95,side:ut,depthWrite:!1}),ms=new P(new Jt,Jm);ms.frustumCulled=!1,ms.renderOrder=5,ms.visible=!1,s.add(ms);let hc=[];function Qm(b){if(hc=b,!b||b.length<2){Pi.visible=!1,ms.visible=!1;return}const C=new mh(b,!1,"catmullrom",.25),N=Math.max(10,C.getLength()),E=Math.min(240,Math.max(48,Math.ceil(N/5.5))),F=2.7,X=[],ae=[],pe=[],we=new w(0,1,0);for(let De=0;De<=E;De++){const Ke=De/E,Ge=C.getPointAt(Ke),ct=C.getTangentAt(Ke).normalize(),mt=new w().crossVectors(ct,we).normalize();X.push(Ge.x-mt.x*F,Ge.y,Ge.z-mt.z*F),X.push(Ge.x+mt.x*F,Ge.y,Ge.z+mt.z*F);const Tt=Ke*N/6.5;if(ae.push(0,Tt,1,Tt),De<E){const Kt=De*2,wt=De*2+1,tt=(De+1)*2,St=(De+1)*2+1;pe.push(Kt,wt,tt,wt,St,tt)}}Pi.geometry.dispose();const fe=new Jt;fe.setAttribute("position",new Nt(X,3)),fe.setAttribute("uv",new Nt(ae,2)),fe.setIndex(pe),fe.computeBoundingSphere(),Pi.geometry=fe,Pi.visible=!0,ms.visible=!1}function jm(b,C=!0){if(b<0||b>=ac.length){Xs.visible=!1,Pi.visible=!1,ms.visible=!1,hc=[];return}const N=ac[b];Xs.position.set(N.pos.x,N.pos.y+.22,N.pos.z),wa.material.color.setHex(2278750),cc.material.color.setHex(2278750),vr.material.color.setHex(2278750),Xs.visible=!0,Qm(C&&N.fromCargoPath?N.fromCargoPath:N.fixedPath)}const uu=new P(new Y(820,.4,960),new xe({color:593178,roughness:.85,metalness:.15}));uu.position.set(-892,-.19,0),s.add(m(uu));const zn=new mh([new w(-595,0,160),new w(-595,0,-150),new w(-650,0,-355),new w(-820,0,-395),new w(-945,0,-270),new w(-1090,0,-375),new w(-1220,0,-230),new w(-1225,0,20),new w(-1075,0,130),new w(-1200,0,295),new w(-1020,0,395),new w(-835,0,310),new w(-675,0,390),new w(-595,0,290)],!0,"catmullrom",.48),Ea=44,mo=180,fu=ab();fu.anisotropy=B;const e0=new P(mp(zn,Ea,mo,.085),new xe({map:fu,roughness:.38,metalness:.25}));s.add(m(e0));const dc=(b,C)=>b>-582&&C>-24&&C<104,pu=new xe({color:988970,roughness:.42,metalness:.72}),t0=new ce({color:61695}),n0=new ce({color:16722565}),gs=Ea/2+.9,i0=new P(yl(zn,-gs,1,.72,mo,.08),pu),s0=new P(yl(zn,-gs,.56,.38,mo,.8),t0),o0=new P(yl(zn,gs,1,.72,mo,.08,dc),pu),r0=new P(yl(zn,gs,.56,.38,mo,.8,dc),n0);s.add(m(i0),m(s0),m(o0),m(r0));const uc=[],Mr=[],mu=new w(0,1,0),Aa=150,fc=[],pc=[];for(let b=0;b<Aa;b++){const C=b/Aa,N=zn.getPointAt(C),E=zn.getTangentAt(C).normalize(),F=new w().crossVectors(E,mu).normalize();Mr.push({x:N.x,z:N.z,rx:F.x,rz:F.z}),fc.push({x:N.x-F.x*gs,z:N.z-F.z*gs}),pc.push({x:N.x+F.x*gs,z:N.z+F.z*gs})}for(let b=0;b<Aa;b++){const C=(b+1)%Aa,N=fc[b],E=fc[C];uc.push({ax:N.x,az:N.z,bx:E.x,bz:E.z,minX:Math.min(N.x,E.x)-1,maxX:Math.max(N.x,E.x)+1,minZ:Math.min(N.z,E.z)-1,maxZ:Math.max(N.z,E.z)+1,halfThick:.75});const F=pc[b],X=pc[C],ae=(F.x+X.x)*.5,pe=(F.z+X.z)*.5;dc(ae,pe)||uc.push({ax:F.x,az:F.z,bx:X.x,bz:X.z,minX:Math.min(F.x,X.x)-1,maxX:Math.max(F.x,X.x)+1,minZ:Math.min(F.z,X.z)-1,maxZ:Math.max(F.z,X.z)+1,halfThick:.75})}i.trackWalls=uc;function a0(b,C){let N=0,E=1/0;for(let fe=0;fe<Mr.length;fe++){const De=Mr[fe],Ke=b.x-De.x,Ge=b.z-De.z,ct=Ke*Ke+Ge*Ge;ct<E&&(E=ct,N=fe)}const F=Mr[N],X=b.x-F.x,ae=b.z-F.z,pe=X*F.rx+ae*F.rz,we=Ea/2-2.3;if(Math.abs(pe)>we){const fe=pe-Math.sign(pe)*we;b.x-=F.rx*fe,b.z-=F.rz*fe,C&&Math.abs(C.speed)>12&&(C.speed*=.92)}}const l0=new P(mp(zn,Ea+3.6,mo,.055),new ce({color:61695,transparent:!0,opacity:.55}));p.add(m(l0));const Ra=zn.getPointAt(0),gu=zn.getTangentAt(0).normalize(),mc=Math.atan2(gu.x,gu.z),gc=new P(new An(24,1.05,8,32,Math.PI),new ce({color:16722565}));gc.position.copy(Ra),gc.rotation.y=mc,s.add(m(gc));const xc=Bn(34,7,"VICE GRAND PRIX STADIUM","GRAB CAR IN PADDOCK GARAGE • PRESS [E] ANYWHERE","#090e1c","#be185d","#facc15");xc.position.set(Ra.x,22,Ra.z),xc.rotation.y=mc,p.add(m(xc));const xu=new ce({color:3718648}),_u=new ce({color:16347926}),vu=new ce({color:16722565}),Mu=new ce({color:16436245}),c0=new An(24,.7,8,28,Math.PI);[{t:.14,mat:xu},{t:.25,mat:xu},{t:.37,mat:_u},{t:.49,mat:_u},{t:.62,mat:vu},{t:.73,mat:vu},{t:.85,mat:Mu},{t:.93,mat:Mu}].forEach(({t:b,mat:C})=>{const N=zn.getPointAt(b),E=zn.getTangentAt(b).normalize(),F=new P(c0,C);F.position.copy(N),F.rotation.y=Math.atan2(E.x,E.z),p.add(m(F))});const yr=new w(-516,.16,78),h0=-Math.PI/2;{const b=yr.x,C=yr.z,N=22,E=26,F=9.5,X=new xe({color:1976635,roughness:.4,metalness:.62}),ae=new xe({map:Vr(),roughness:.5,metalness:.25}),pe=new xe({color:988970,roughness:.35,metalness:.75}),we=Ae[0],fe=Ae[2],De=new P(new Y(N+10,.2,E+4),ae);De.position.set(b-4,.04,C);const Ke=Fo(61695,12.6,8.6,!1);Ke.position.set(b,.16,C),s.add(m(De),m(Ke));const Ge=new P(new Y(1.4,F,E),X);Ge.position.set(b+N/2,F/2,C);const ct=new P(new Y(N,F,1.4),X);ct.position.set(b,F/2,C-E/2);const mt=new P(new Y(N,F,1.4),X);mt.position.set(b,F/2,C+E/2);const Tt=new P(new Y(N+2.4,1.1,E+2.4),pe);Tt.position.set(b-.5,F+.55,C);const Kt=new P(new Y(.6,.55,E+1.4),we);Kt.position.set(b-N/2-.8,F+.3,C);const wt=new P(new Y(.5,.4,E+2.4),fe);wt.position.set(b-N/2-1.6,F+1.1,C);const tt=Bn(22,4.4,"PADDOCK CAR GARAGE","ENTER RACE CAR [F] • PRESS [E] TO RACE","#090e1c","#0c4a6e","#00f0ff");tt.position.set(b-N/2-1.4,F+3.4,C),tt.rotation.y=-Math.PI/2,s.add(m(Ge),m(ct),m(mt),m(Tt),m(Kt),m(wt),m(tt)),i.push({shape:"box",minX:b+N/2-.8,maxX:b+N/2+.8,minZ:C-E/2,maxZ:C+E/2,maxY:F+2}),i.push({shape:"box",minX:b-N/2,maxX:b+N/2,minZ:C-E/2-.8,maxZ:C-E/2+.8,maxY:F+2}),i.push({shape:"box",minX:b-N/2,maxX:b+N/2,minZ:C+E/2-.8,maxZ:C+E/2+.8,maxY:F+2}),o.push({minX:b-N/2,maxX:b+N/2,minZ:C-E/2,maxZ:C+E/2,color:"#00f0ff",label:"PIT"})}const _c=new xe({color:1976635,roughness:.55,metalness:.45}),d0=new xe({color:3359061,roughness:.72,metalness:.15}),yu=new xe({color:988970,roughness:.35,metalness:.75}),u0=Ae[0];function Sr({x:b,z:C,length:N,facing:E,accentHex:F,bannerTitle:X,bannerSub:ae}){const pe=new Je;pe.position.set(b,0,C),E==="east"?pe.rotation.y=Math.PI/2:E==="west"?pe.rotation.y=-Math.PI/2:E==="north"&&(pe.rotation.y=Math.PI);const we=new ce({color:F}),fe=new P(new Y(N,3.2,2),_c);fe.position.set(0,1.6,11.5);const De=new P(new Y(N,.5,.5),we);De.position.set(0,3.4,12.4),pe.add(fe,De),[{z:7.5,y:3,h:6,d:5.5,col:959977},{z:2,y:5.8,h:11.6,d:5.5,col:16722565},{z:-3.5,y:8.8,h:17.6,d:5.5,col:16436245},{z:-9,y:12,h:24,d:5.5,col:F}].forEach(wt=>{const tt=new P(new Y(N-1,wt.h,wt.d),d0);tt.position.set(0,wt.y,wt.z);const St=new P(new Y(N-1,.42,.42),new ce({color:wt.col}));St.position.set(0,wt.h+.25,wt.z+wt.d/2),pe.add(tt,St)});const Ke=new P(new Y(N+2,27,2.2),_c);Ke.position.set(0,13.5,-12.6);const Ge=new P(new Y(N+3,1.4,26),yu);Ge.position.set(0,29.5,-.5),Ge.rotation.x=.08;const ct=new P(new Y(N+3,.75,.8),we);if(ct.position.set(0,28.4,12.6),pe.add(Ke,Ge,ct),X){const wt=Bn(Math.min(54,N*.42),6.2,X,ae,"#090e1c","#1e293b",`#${F.toString(16).padStart(6,"0")}`);wt.position.set(0,33.4,11.8),pe.add(wt)}s.add(m(pe));const mt=13.5,Tt=N/2,Kt=E==="north"||E==="south"?{shape:"box",minX:b-Tt,maxX:b+Tt,minZ:C-mt,maxZ:C+mt,maxY:32}:{shape:"box",minX:b-mt,maxX:b+mt,minZ:C-Tt,maxZ:C+Tt,maxY:32};i.push(Kt),o.push({minX:Kt.minX,maxX:Kt.maxX,minZ:Kt.minZ,maxZ:Kt.maxZ,color:`#${F.toString(16).padStart(6,"0")}`,label:""})}Sr({x:-1282,z:0,length:720,facing:"east",accentHex:16722565,bannerTitle:"NEON VICE GRAND PRIX ARENA",bannerSub:"WEST APEX STAND • VOLCANO & CRYSTAL SECTORS"}),Sr({x:-892,z:-460,length:640,facing:"south",accentHex:3718648,bannerTitle:"NORTH GLACIER STAND",bannerSub:"CHICANE & VOLCANO OVERLOOK"}),Sr({x:-892,z:460,length:640,facing:"north",accentHex:16436245,bannerTitle:"SOUTH OASIS PAVILION",bannerSub:"FINAL TURN GRANDSTAND"}),Sr({x:-502,z:-235,length:340,facing:"west",accentHex:61695,bannerTitle:"EAST STRAIGHT STAND",bannerSub:"HIGH-SPEED MAIN STRAIGHT"}),Sr({x:-502,z:265,length:290,facing:"west",accentHex:15235577,bannerTitle:"PIT LANE VIP STAND",bannerSub:"START / FINISH GRANDSTAND"});const Ca=[[-1282,-320,Math.PI/2],[-1282,0,Math.PI/2],[-1282,320,Math.PI/2],[-502,-340,-Math.PI/2],[-502,-100,-Math.PI/2],[-502,210,-Math.PI/2],[-502,370,-Math.PI/2],[-1120,-460,0],[-892,-460,0],[-660,-460,0],[-1080,460,Math.PI],[-720,460,Math.PI]],Su=new Xt(new nt(.9,1.4,44,6),_c,Ca.length),bu=new Xt(new Y(16,5.5,2.2),yu,Ca.length),Tu=new Xt(new Y(14.5,4.2,.5),new ce({color:16710083}),Ca.length);Ca.forEach(([b,C,N],E)=>{M.scale.set(1,1,1),M.rotation.set(0,N,0),M.position.set(b,22,C),M.updateMatrix(),Su.setMatrixAt(E,M.matrix);const F=Math.sin(N),X=Math.cos(N);M.rotation.set(.28,N,0),M.position.set(b+F*2.5,44.5,C+X*2.5),M.updateMatrix(),bu.setMatrixAt(E,M.matrix),M.position.set(b+F*3.7,44.2,C+X*3.7),M.updateMatrix(),Tu.setMatrixAt(E,M.matrix)}),[Su,bu,Tu].forEach(b=>{b.instanceMatrix.needsUpdate=!0,p.add(m(b))});const vc=Mr,f0=new w(0,1,0);function Pa(b,C,N){const E=zn.getPointAt((b%1+1)%1),F=zn.getTangentAt((b%1+1)%1).normalize(),X=new w().crossVectors(F,f0).normalize();return{x:E.x+X.x*C*N,z:E.z+X.z*C*N,yaw:Math.atan2(F.x,F.z)}}function Ia(b,C,N){if(b<-1258+N||b>-536-N||C<-436+N||C>436-N||b>-590&&C>-40-N&&C<110+N)return!1;const E=(25.5+N)*(25.5+N);for(let F=0;F<vc.length;F++){const X=b-vc[F].x,ae=C-vc[F].z;if(X*X+ae*ae<E)return!1}return!0}const xs={embers:[],orbiters:[],auroraRings:[],windmills:[],palms:[],beams:[]},p0=new xe({color:14742270,roughness:.45,metalness:.15}),m0=new xe({color:8246268,roughness:.16,metalness:.55}),g0=new xe({color:1841431,roughness:.92,metalness:.2}),x0=new xe({color:2696484,roughness:.9,side:ut}),_0=new ce({color:16347926}),v0=new as(1.35,0),M0=new ce({color:16707722}),y0=new xe({color:1973067,roughness:.4,metalness:.65}),S0=new as(2.6,0),wu=new ce({color:61695}),b0=new ce({color:15235577}),T0=new ce({color:16722565}),w0=new xe({color:16639626,roughness:.85}),E0=new xe({color:440020,roughness:.15,metalness:.6}),A0=new nt(.32,.55,9,6),R0=new Ql(3,1),C0=new xe({color:7877903,roughness:.9}),P0=new xe({color:2278750,roughness:.72});[{t:.1,side:-1,dist:50,scale:1,aurora:!0},{t:.19,side:-1,dist:52,scale:1.05,aurora:!1},{t:.24,side:1,dist:50,scale:1.05,aurora:!0}].forEach(({t:b,side:C,dist:N,scale:E,aurora:F})=>{const X=Pa(b,C,N),ae=18*E;if(!Ia(X.x,X.z,ae))return;const pe=new P(new nt(16*E,22*E,3.6,12),p0);pe.position.set(X.x,1.8,X.z);const we=new P(new _n(6.5*E,26*E,6),m0);if(we.position.set(X.x,14.5*E,X.z),p.add(m(pe),m(we)),F){const fe=new P(new An(17*E,1,8,26),new ce({color:3718648,transparent:!0,opacity:.78}));fe.position.set(X.x,22*E,X.z),fe.rotation.x=Math.PI/2.4,p.add(fe),xs.auroraRings.push({mesh:fe,baseY:22*E})}i.push({shape:"circle",cx:X.x,cz:X.z,r:ae,minX:X.x-ae,maxX:X.x+ae,minZ:X.z-ae,maxZ:X.z+ae,maxY:28})}),[{t:.34,side:1,dist:52,scale:1},{t:.42,side:1,dist:54,scale:1.05},{t:.5,side:-1,dist:54,scale:1.05}].forEach(({t:b,side:C,dist:N,scale:E})=>{const F=Pa(b,C,N),X=22*E;if(!Ia(F.x,F.z,X))return;const ae=new P(new nt(17*E,24*E,6,12),g0);ae.position.set(F.x,3,F.z);const pe=new P(new _n(17*E,26*E,12,1,!0),x0);pe.position.set(F.x,18*E,F.z);const we=22*E,fe=new P(new nt(7*E,7*E,1,12),_0);fe.position.set(F.x,we,F.z),p.add(m(ae),m(pe),m(fe));for(let De=0;De<3;De++){const Ke=new P(v0,M0);Ke.position.set(F.x+(Math.random()-.5)*9*E,we+1+De*5,F.z+(Math.random()-.5)*9*E),p.add(Ke),xs.embers.push({mesh:Ke,baseX:F.x,baseZ:F.z,startY:we+.5,maxY:we+24*E,spread:9*E,speed:6.5+De*2.2})}i.push({shape:"circle",cx:F.x,cz:F.z,r:X,minX:F.x-X,maxX:F.x+X,minZ:F.z-X,maxZ:F.z+X,maxY:32})}),[{t:.58,side:-1,dist:50,scale:1.05},{t:.66,side:1,dist:52,scale:1.05},{t:.74,side:-1,dist:50,scale:1}].forEach(({t:b,side:C,dist:N,scale:E},F)=>{const X=Pa(b,C,N),ae=18*E;if(!Ia(X.x,X.z,ae))return;const pe=new P(new nt(16*E,22*E,3.6,10),y0);pe.position.set(X.x,1.8,X.z),p.add(m(pe));const we=new P(new as(6.2*E,0),F%2===0?T0:wu);we.position.set(X.x,15.5*E,X.z),p.add(we),xs.orbiters.push({mesh:we,cx:X.x,cz:X.z,r:0,baseY:15.5*E,speed:1.1,phase:F});for(let fe=0;fe<2;fe++){const De=fe*Math.PI+F,Ke=new P(S0,fe===0?wu:b0);Ke.position.set(X.x+Math.cos(De)*17*E,13*E,X.z+Math.sin(De)*17*E),p.add(Ke),xs.orbiters.push({mesh:Ke,cx:X.x,cz:X.z,r:17*E,baseY:13*E,speed:.85,phase:De})}i.push({shape:"circle",cx:X.x,cz:X.z,r:ae,minX:X.x-ae,maxX:X.x+ae,minZ:X.z-ae,maxZ:X.z+ae,maxY:26})}),[{t:.8,side:-1,dist:50,scale:1,windmill:!0},{t:.88,side:1,dist:50,scale:1,windmill:!1}].forEach(({t:b,side:C,dist:N,scale:E,windmill:F},X)=>{const ae=Pa(b,C,N),pe=18*E;if(!Ia(ae.x,ae.z,pe))return;const we=new P(new nt(17*E,21*E,2.4,14),w0);we.position.set(ae.x,1.2,ae.z);const fe=new P(new Hl(10*E,16),E0);fe.rotation.x=-Math.PI/2,fe.position.set(ae.x,2.46,ae.z),p.add(m(we),m(fe));for(let De=0;De<3;De++){const Ke=De/3*Math.PI*2+X,Ge=new Je;Ge.position.set(ae.x+Math.cos(Ke)*13*E,2.3,ae.z+Math.sin(Ke)*13*E);const ct=new P(A0,C0);ct.position.y=4.5;const mt=new P(R0,P0);mt.position.y=9.2,Ge.add(ct,mt),p.add(Ge),xs.palms.push({grp:Ge,phase:Ke})}if(F){const De=new P(new nt(1.5,2.6,17,8),new xe({color:16708551,roughness:.55}));De.position.set(ae.x,10.5,ae.z);const Ke=new Je;Ke.position.set(ae.x,17.5,ae.z+1.8);const Ge=new xe({color:16096779,roughness:.45});Ke.add(new P(new Y(15,1.2,.22),Ge),new P(new Y(1.2,15,.22),Ge)),p.add(m(De),Ke),xs.windmills.push(Ke)}i.push({shape:"circle",cx:ae.x,cz:ae.z,r:pe,minX:ae.x-pe,maxX:ae.x+pe,minZ:ae.z-pe,maxZ:ae.z+pe,maxY:26})});{const N=new P(new nt(9,13,6,12),new xe({color:1976635,roughness:.4,metalness:.6}));N.position.set(-845,3,0);const E=new P(new nt(3.2,5.2,34,12),new xe({color:16317180,roughness:.35}));E.position.set(-845,23,0);const F=new P(new nt(4.1,4.6,7,12),u0);F.position.set(-845,23,0);const X=new Je;X.position.set(-845,41,0);const ae=new ce({color:6809849,transparent:!0,opacity:.25,side:ut,depthWrite:!1}),pe=new P(new _n(7,52,10,1,!0),ae);pe.rotation.z=-Math.PI/2,pe.position.x=26;const we=new P(new _n(7,52,10,1,!0),ae);we.rotation.z=Math.PI/2,we.position.x=-26,X.add(pe,we),p.add(m(N),m(E),m(F),X),xs.beams.push(X),i.push({shape:"circle",cx:-845,cz:0,r:13,minX:-858,maxX:-832,minZ:-13,maxZ:13,maxY:42})}const Eu=[],Mc=14;for(let b=1;b<=Mc;b++){const C=b%Mc/Mc,N=zn.getPointAt(C),E=zn.getTangentAt(C).normalize();Eu.push({pos:N,yaw:Math.atan2(E.x,E.z)})}const La=new Je;La.add(new P(new An(22,.9,8,28,Math.PI),new ce({color:16760331}))),La.visible=!1,s.add(La);const Na={radar:null,windsock:null,beacons:[]};function I0(){const N=document.createElement("canvas");N.width=2048,N.height=2048;const E=N.getContext("2d"),F=fe=>(fe-482)/540*2048,X=fe=>(fe+380)/760*2048,ae=fe=>fe/540*2048,pe=fe=>fe/760*2048;E.fillStyle="#475569",E.fillRect(0,0,2048,2048),E.strokeStyle="rgba(15, 23, 42, 0.25)",E.lineWidth=2;for(let fe=0;fe<2048;fe+=64)E.beginPath(),E.moveTo(fe,0),E.lineTo(fe,2048),E.stroke();for(let fe=0;fe<2048;fe+=64)E.beginPath(),E.moveTo(0,fe),E.lineTo(2048,fe),E.stroke();E.lineCap="round",E.lineJoin="round",E.strokeStyle="#0b101b",E.lineWidth=pe(26),E.beginPath(),E.moveTo(F(482),X(0)),E.lineTo(F(706),X(0)),E.stroke(),E.lineWidth=ae(24),E.beginPath(),E.moveTo(F(565),X(0)),E.lineTo(F(565),X(58)),E.stroke(),E.lineWidth=ae(58),E.beginPath(),E.moveTo(F(548),X(-315)),E.quadraticCurveTo(F(706),X(-315),F(706),X(-230)),E.lineTo(F(706),X(250)),E.quadraticCurveTo(F(706),X(314),F(790),X(314)),E.lineTo(F(910),X(314)),E.stroke(),[-240,-165,-90].forEach(fe=>{E.lineWidth=ae(48),E.beginPath(),E.moveTo(F(548),X(fe)),E.quadraticCurveTo(F(706),X(fe),F(706),X(fe+70)),E.stroke()}),E.lineWidth=ae(48),E.beginPath(),E.moveTo(F(910),X(-314)),E.lineTo(F(790),X(-314)),E.quadraticCurveTo(F(706),X(-314),F(706),X(-240)),E.stroke(),E.fillStyle="#090d16",E.fillRect(F(883),X(-335),ae(54),pe(670)),E.fillStyle="#1e293b",E.fillRect(F(883),X(-368),ae(54),pe(33)),E.fillRect(F(883),X(335),ae(54),pe(33)),E.strokeStyle="#facc15",E.lineWidth=7,E.beginPath(),E.moveTo(F(548),X(-315)),E.quadraticCurveTo(F(706),X(-315),F(706),X(-230)),E.lineTo(F(706),X(250)),E.quadraticCurveTo(F(706),X(314),F(790),X(314)),E.lineTo(F(902),X(314)),E.stroke(),[-240,-165,-90].forEach(fe=>{E.beginPath(),E.moveTo(F(548),X(fe)),E.quadraticCurveTo(F(706),X(fe),F(706),X(fe+70)),E.stroke()}),E.lineWidth=4,E.beginPath(),E.moveTo(F(482),X(-1)),E.lineTo(F(674),X(-1)),E.stroke(),E.beginPath(),E.moveTo(F(482),X(1)),E.lineTo(F(674),X(1)),E.stroke(),E.strokeStyle="#00f0ff",E.lineWidth=5,E.strokeRect(F(882),X(-336),ae(56),pe(672)),E.strokeStyle="#f8fafc",E.lineWidth=5,E.beginPath(),E.moveTo(F(885),X(-332)),E.lineTo(F(885),X(332)),E.moveTo(F(935),X(-332)),E.lineTo(F(935),X(332)),E.stroke(),E.fillStyle="#f8fafc",[-324,306].forEach(fe=>{for(let De=-18;De<=18;De+=6)E.fillRect(F(910+De-1.2),X(fe),ae(2.4),pe(18))});for(let fe=-245;fe<=245;fe+=24)E.fillRect(F(909.2),X(fe-7),ae(1.6),pe(14));E.fillStyle="rgba(248, 250, 252, 0.92)",E.font="900 72px monospace",E.textAlign="center",E.textBaseline="middle",E.fillText("01",F(910),X(278)),E.save(),E.translate(F(910),X(-278)),E.rotate(Math.PI),E.fillText("19",0,0),E.restore(),E.fillStyle="#0b101b",E.beginPath(),E.arc(F(565),X(245),ae(28),0,Math.PI*2),E.fill(),E.strokeStyle="#ff2a85",E.lineWidth=10,E.beginPath(),E.arc(F(565),X(245),ae(16),0,Math.PI*2),E.stroke(),E.strokeStyle="#00f0ff",E.lineWidth=6,E.beginPath(),E.arc(F(565),X(245),ae(12),0,Math.PI*2),E.stroke(),E.fillStyle="#f8fafc",E.font="900 64px sans-serif",E.fillText("H",F(565),X(246));const we=new Qt(N);return we.anisotropy=B,we.colorSpace=ft,we}const yc=new P(new Y(540,.4,760),new xe({map:I0(),roughness:.62,metalness:.16}));yc.position.set(752,-.19,0),yc.receiveShadow=!n,s.add(m(yc));const Sc={x:565,z:245},Da=910;function L0(b,C){return b>=Da-36&&b<=Da+36&&C>=-350&&C<=350}o.push({minX:Da-27,maxX:Da+27,minZ:-335,maxZ:335,color:"#22c55e",label:"RWY"});const bc=new ce({color:61695}),N0=new ce({color:16436245}),D0=new ce({color:15680580}),Au=Bn(24,4.4,"AIRPORT HELIPAD","NEON VICE CHOPPER • PRESS [F]","#090e1c","#831843","#00f0ff");Au.position.set(Sc.x,6.2,Sc.z+32),_.add(m(Au));function O0(){const b=document.createElement("canvas");b.width=256,b.height=256;const C=b.getContext("2d");C.fillStyle="rgba(14, 165, 233, 0.22)",C.fillRect(0,0,256,256),C.fillStyle="#00f0ff",C.fillRect(4,0,12,256),C.fillRect(240,0,12,256),C.fillStyle="#facc15",C.fillRect(20,0,6,256),C.fillRect(230,0,6,256),C.strokeStyle="#fef08a",C.lineWidth=22,C.lineCap="round",C.lineJoin="round",[96,224].forEach(E=>{C.beginPath(),C.moveTo(50,E+44),C.lineTo(128,E-32),C.lineTo(206,E+44),C.stroke()});const N=new Qt(b);return N.wrapS=N.wrapT=un,N.anisotropy=B,N.colorSpace=ft,N}function U0(b){const C=document.createElement("canvas");C.width=256,C.height=256;const N=C.getContext("2d");N.fillStyle="#334155",N.fillRect(0,0,256,256);for(let F=0;F<256;F+=16)N.fillStyle="rgba(15, 23, 42, 0.35)",N.fillRect(F,0,5,256),N.fillStyle="rgba(226, 232, 240, 0.12)",N.fillRect(F+5,0,3,256);N.fillStyle="#0ea5e9",N.fillRect(0,36,256,30),N.fillStyle="#1e293b";for(let F=0;F<256;F+=32)N.fillRect(F,36,4,30);N.fillStyle=b,N.fillRect(0,74,256,12),N.fillStyle="#1e293b",N.fillRect(0,224,256,32);const E=new Qt(C);return E.wrapS=E.wrapT=un,E.repeat.set(3,1),E.colorSpace=ft,E}function F0(){const b=document.createElement("canvas");b.width=512,b.height=256;const C=b.getContext("2d"),N=C.createLinearGradient(0,0,0,256);N.addColorStop(0,"#0284c7"),N.addColorStop(.55,"#0c4a6e"),N.addColorStop(1,"#1e293b"),C.fillStyle=N,C.fillRect(0,0,512,256);for(let F=10;F<512;F+=32)C.fillStyle=F/32%3===0?"rgba(254, 240, 138, 0.32)":"rgba(186, 230, 253, 0.22)",C.fillRect(F,22,22,92),C.fillRect(F,134,22,96);C.fillStyle="#0f172a";for(let F=0;F<512;F+=32)C.fillRect(F,0,6,256);C.fillRect(0,0,512,16),C.fillRect(0,118,512,14),C.fillRect(0,238,512,18);const E=new Qt(b);return E.wrapS=E.wrapT=un,E.repeat.set(4,1),E.colorSpace=ft,E}function B0(){const b=document.createElement("canvas");b.width=128,b.height=128;const C=b.getContext("2d");C.clearRect(0,0,128,128),C.strokeStyle="rgba(203, 213, 225, 0.65)",C.lineWidth=3;for(let E=-128;E<256;E+=22)C.beginPath(),C.moveTo(E,0),C.lineTo(E+128,128),C.stroke(),C.beginPath(),C.moveTo(E+128,0),C.lineTo(E,128),C.stroke();C.fillStyle="#94a3b8",C.fillRect(0,0,128,8),C.fillRect(0,120,128,8);const N=new Qt(b);return N.wrapS=N.wrapT=un,N.repeat.set(20,1),N.colorSpace=ft,N}const Oa=[{x:548,z:-315,yaw:Math.PI/2,label:"BAY 1: STARTER PROP"},{x:548,z:-240,yaw:Math.PI/2,label:"BAY 2: RAPTOR FIGHTER"},{x:548,z:-165,yaw:Math.PI/2,label:"BAY 3: VALKYRIE MK-II"},{x:548,z:-90,yaw:Math.PI/2,label:"BAY 4: APEX STEALTH"}],Ru=[],Tc=new xe({color:1976635,roughness:.35,metalness:.65}),_s=new xe({color:6583435,roughness:.35,metalness:.72}),z0=new xe({map:Vr(),color:4674921,roughness:.55}),k0=new ce({color:14742270}),G0=[3718648,2278750,16436245,16722565],Cu=["#38bdf8","#22c55e","#facc15","#ff2a85"],Ua=[];Oa.forEach((b,C)=>{const X=new ce({color:G0[C]}),ae=new xe({map:U0(Cu[C]),roughness:.42,metalness:.52});Ru.push({minX:b.x-64/2,maxX:b.x+64/2+4,minZ:b.z-64/2,maxZ:b.z+64/2,height:26});const pe=new P(new Ut(68,62),z0);pe.rotation.x=-Math.PI/2,pe.position.set(b.x+1,.08,b.z);const we=new P(new Ut(58,1),N0);we.rotation.x=-Math.PI/2,we.position.set(b.x+2,.11,b.z),s.add(m(pe),m(we));const fe=new P(new Y(1.8,26,64),ae);fe.position.set(b.x-64/2,26/2,b.z);const De=new P(new Y(64,26,1.8),ae);De.position.set(b.x,26/2,b.z-64/2);const Ke=new P(new Y(64,26,1.8),ae);Ke.position.set(b.x,26/2,b.z+64/2);const Ge=new P(new Y(67,2,67),Tc);Ge.position.set(b.x,27,b.z);const ct=new P(new Y(56,2.4,48),_s);ct.position.set(b.x,26+2.8,b.z);const mt=new P(new Y(1.2,1.2,67),X);mt.position.set(b.x+64/2+.8,26+.8,b.z);const Tt=new P(new Y(2.4,26,2.4),Xe);Tt.position.set(b.x+64/2,26/2,b.z-64/2+.6);const Kt=new P(new Y(2.4,26,2.4),Xe);Kt.position.set(b.x+64/2,26/2,b.z+64/2-.6);const wt=Bn(38,5.6,b.label,"BOARD [F] • TAXI TO RUNWAY 01","#090e1c","#1e293b",Cu[C]);wt.position.set(b.x+64/2+1.4,26+5.2,b.z),wt.rotation.y=Math.PI/2,s.add(m(fe),m(De),m(Ke),m(Ge),m(ct),m(mt),m(Tt),m(Kt)),_.add(m(wt)),[-16,16].forEach(tt=>{Ua.push([b.x-12,26-.5,b.z+tt]),Ua.push([b.x+12,26-.5,b.z+tt])}),i.push({shape:"box",minX:b.x-64/2-1,maxX:b.x-64/2+1,minZ:b.z-64/2,maxZ:b.z+64/2,maxY:29}),i.push({shape:"box",minX:b.x-64/2,maxX:b.x+64/2,minZ:b.z-64/2-1,maxZ:b.z-64/2+1,maxY:29}),i.push({shape:"box",minX:b.x-64/2,maxX:b.x+64/2,minZ:b.z+64/2-1,maxZ:b.z+64/2+1,maxY:29})});const wc=new Xt(new Y(16,.35,2),k0,Ua.length);Ua.forEach(([b,C,N],E)=>{M.position.set(b,C,N),M.rotation.set(0,0,0),M.scale.set(1,1,1),M.updateMatrix(),wc.setMatrixAt(E,M.matrix)}),wc.instanceMatrix.needsUpdate=!0,_.add(m(wc));const Pu=Bn(34,5.6,"RUNWAY 01 TAKEOFF (670m)","TURN NORTH • [W]+[SHIFT] THEN [SPACE]","#090e1c","#064e3b","#22c55e");Pu.position.set(812,7.8,352),_.add(m(Pu));const Iu=O0(),H0=new ce({map:Iu,transparent:!0,opacity:.94,side:ut,depthWrite:!1}),Yi=new P(new Jt,H0);Yi.frustumCulled=!1,Yi.renderOrder=6,Yi.visible=!1,s.add(Yi);const V0=new ce({color:61695,transparent:!0,opacity:.85,side:ut,depthWrite:!1}),qi=new P(new Jt,V0);qi.frustumCulled=!1,qi.renderOrder=7,qi.visible=!1,s.add(qi);let Ec=[];function W0(b,C=3){if(!b){Yi.visible=!1,qi.visible=!1,Ec=[];return}const N=Oa[C]||Oa[3],E=C===3?[new w(556,.24,-90),new w(648,.24,-82),new w(706,.24,-35),new w(706,.24,120),new w(706,.24,255),new w(740,.24,305),new w(820,.24,316),new w(900,.24,310),new w(910,.24,275),new w(910,.24,160)]:[new w(556,.24,N.z),new w(644,.24,N.z+12),new w(706,.24,N.z+68),new w(706,.24,120),new w(706,.24,255),new w(740,.24,305),new w(820,.24,316),new w(900,.24,310),new w(910,.24,275),new w(910,.24,160)],F=new mh(E,!1,"catmullrom",.42),X=Math.max(10,F.getLength()),ae=Math.min(200,Math.max(40,Math.floor(X/4.5))),pe=5.5,we=[],fe=[],De=[],Ke=[];for(let ct=0;ct<=ae;ct++){const mt=ct/ae,Tt=F.getPointAt(mt),Kt=F.getTangentAt(mt).normalize(),wt=new w().crossVectors(Kt,mu).normalize();we.push(Tt.x-wt.x*pe,.24,Tt.z-wt.z*pe),we.push(Tt.x+wt.x*pe,.24,Tt.z+wt.z*pe);const tt=mt*X/8.5;if(fe.push(0,tt,1,tt),(ct%6===0||ct===ae)&&Ke.push(Tt.clone()),ct<ae){const St=ct*2,vs=ct*2+1,fn=(ct+1)*2,Un=(ct+1)*2+1;De.push(St,vs,fn,vs,Un,fn)}}Yi.geometry.dispose();const Ge=new Jt;Ge.setAttribute("position",new Nt(we,3)),Ge.setAttribute("uv",new Nt(fe,2)),Ge.setIndex(De),Ge.computeBoundingSphere(),Yi.geometry=Ge,Yi.visible=!0,qi.geometry.dispose(),qi.geometry=vb(F,pe+.2,.48,ae,.22),qi.visible=!0,Ec=Ke}const Ys=new xe({color:14870768,roughness:.45,metalness:.25}),X0=new xe({color:1013358,roughness:.35,metalness:.6}),Fa=new xe({map:F0(),roughness:.15,metalness:.72});{const N=new P(new Y(24,9,24),Ys);N.position.set(808,4.5,-155);const E=new P(new nt(5.5,7.5,42,8),X0);E.position.set(808,27,-155);const F=new P(new nt(12.5,9.5,3,10),Ys);F.position.set(808,48.5,-155);const X=new P(new nt(12.2,9.8,8.5,10),Fa);X.position.set(808,54,-155);const ae=new P(new nt(14,13,1.8,10),Tc);ae.position.set(808,59,-155);const pe=new P(new An(13.6,.35,8,24),bc);pe.rotation.x=Math.PI/2,pe.position.set(808,58.2,-155),s.add(m(N),m(E),m(F),m(X),m(ae),m(pe));const we=new Je;we.position.set(808,63,-155);const fe=new P(new nt(1,1.4,5,8),_s),De=new P(new Y(11,2.2,.8),Ys);De.position.y=3.2;const Ke=new P(new Pn(.6,8,8),D0);Ke.position.y=5,we.add(fe,De,Ke),_.add(we),Na.radar=we,Na.beacons.push({mesh:Ke,phase:0}),i.push({shape:"box",minX:795,maxX:821,minZ:-168,maxZ:-142,maxY:64})}{const N=new P(new Y(42,16,140),Fa);N.position.set(812,8,80);const E=new P(new Y(34,9,112),Fa);E.position.set(812,20.5,80);const F=new P(new Y(56,2.2,152),Ys);F.position.set(812,26.2,80);const X=new P(new Y(56.6,.8,152.6),bc);X.position.set(812,27.6,80);const ae=new P(new Y(18,2,124),new ce({color:12248829}));ae.position.set(812,27.8,80);const pe=Bn(46,6.4,"NEON VICE INTERNATIONAL TERMINAL","GATES A1-A3 • DEPARTURES & RUNWAY 01","#090e1c","#0c4a6e","#00f0ff");pe.position.set(788,31.5,80),pe.rotation.y=-Math.PI/2,s.add(m(N),m(E),m(F),m(X),m(ae)),_.add(m(pe)),[32,80,128].forEach((we,fe)=>{const De=new P(new Y(28,4.2,5.2),Ys);De.position.set(778,9.5,we);const Ke=new P(new Y(26,1.8,5.4),bc);Ke.position.set(778,9.8,we);const Ge=new P(new nt(3.4,3.4,11.5,10),_s);Ge.position.set(764,5.75,we);const ct=Bn(10,2.8,`GATE A${fe+1}`,"BOARDING","#090e1c","#064e3b","#22c55e");ct.position.set(764,13.5,we),ct.rotation.y=-Math.PI/2,_.add(m(De),m(Ke),m(Ge),m(ct))}),i.push({shape:"box",minX:789,maxX:835,minZ:8,maxZ:152,maxY:28})}{const N=new P(new nt(.25,.35,13,8),Ys);N.position.set(858,6.5,248);const E=new Je;E.position.set(858,12.6,248);const F=new ce({color:16347926,side:ut}),X=new ce({color:16317180,side:ut});for(let ae=0;ae<4;ae++){const pe=new P(new nt(.75-ae*.12,.87-ae*.12,1.4,8,1,!0),ae%2===0?F:X);pe.rotation.z=Math.PI/2,pe.position.x=.9+ae*1.35,E.add(pe)}_.add(m(N),E),Na.windsock=E}{const b=new xe({color:14870768,roughness:.25,metalness:.65}),C=new nt(4.5,4.5,22,12);C.rotateZ(Math.PI/2),[540,582].forEach(E=>{const F=new P(C,b);F.position.set(E,5.8,344);const X=new P(new nt(4.62,4.62,2.2,12),Xe);X.rotation.z=Math.PI/2,X.position.set(E,5.8,344);const ae=new P(new Y(2,3.2,7.4),_s);ae.position.set(E-7,1.6,344);const pe=new P(new Y(2,3.2,7.4),_s);pe.position.set(E+7,1.6,344),s.add(m(F),m(X),m(ae),m(pe)),i.push({shape:"box",minX:E-12,maxX:E+12,minZ:338,maxZ:350,maxY:11})});const N=Bn(20,4,"JET-A1 FUEL DEPOT","NO SMOKING • AVIATION GRADE","#090e1c","#9a3412","#facc15");N.position.set(561,8.5,330),_.add(m(N))}const Y0=new ce({map:B0(),transparent:!0,side:ut,depthWrite:!1}),q0=[{x:486,z:-198,len:360,rotY:Math.PI/2},{x:486,z:198,len:360,rotY:Math.PI/2},{x:1018,z:0,len:752,rotY:Math.PI/2},{x:752,z:-376,len:532,rotY:0},{x:752,z:376,len:532,rotY:0}],Ac=[];q0.forEach(b=>{const C=new P(new Ut(b.len,5.2),Y0);C.position.set(b.x,4.6,b.z),C.rotation.y=b.rotY;const N=new P(new Y(b.len,.25,.25),_s);N.position.set(b.x,7.25,b.z),N.rotation.y=b.rotY,_.add(m(C),m(N));const E=Math.floor(b.len/36);for(let F=0;F<=E;F++){const X=-b.len/2+F/E*b.len,ae=b.rotY===0?b.x+X:b.x,pe=b.rotY===0?b.z:b.z+X;Ac.push([ae,pe])}});const Rc=new Xt(new nt(.22,.28,7.6,5),_s,Ac.length);Ac.forEach(([b,C],N)=>{M.position.set(b,3.8,C),M.rotation.set(0,0,0),M.scale.set(1,1,1),M.updateMatrix(),Rc.setMatrixAt(N,M.matrix)}),Rc.instanceMatrix.needsUpdate=!0,_.add(m(Rc)),[-17,17].forEach(b=>{const C=new P(new Y(7.5,4.8,5),Ys);C.position.set(498,2.4,b);const N=new P(new Y(7.7,1.8,5.2),Fa);N.position.set(498,3.2,b);const E=new P(new Y(9,.6,6.4),Tc);E.position.set(498,5.1,b),_.add(m(C),m(N),m(E)),i.push({shape:"box",minX:494,maxX:502,minZ:b-2.8,maxZ:b+2.8,maxY:6})});const Cc=[[594,-348],[594,-202],[594,-52],[762,-210],[762,-10],[762,180],[630,290]],Pc=new Xt(new nt(.45,.75,28,6),_s,Cc.length),Ic=new Xt(new Y(5.5,2.2,1.4),new ce({color:16710083}),Cc.length);Cc.forEach(([b,C],N)=>{M.scale.set(1,1,1),M.rotation.set(0,0,0),M.position.set(b,14,C),M.updateMatrix(),Pc.setMatrixAt(N,M.matrix),M.position.set(b,28.4,C),M.updateMatrix(),Ic.setMatrixAt(N,M.matrix)}),Pc.instanceMatrix.needsUpdate=!0,Ic.instanceMatrix.needsUpdate=!0,_.add(m(Pc),m(Ic));const Lu=new P(new Y(888,.4,24),new xe({color:1976635,roughness:.68}));Lu.position.set(0,-.15,452),s.add(m(Lu));const Nu=new P(new Y(28,.6,100),new xe({color:3359061,roughness:.5}));Nu.position.set(0,-.25,510),s.add(m(Nu)),o.push({minX:-14,maxX:14,minZ:460,maxZ:560,color:"#38bdf8",label:"PIER"});const Lc=[new w(910,54,-470),new w(760,88,-820),new w(220,116,-920),new w(-460,128,-740),new w(-1020,124,-220),new w(-960,114,380),new w(-340,102,760),new w(340,92,760),new w(910,72,520),new w(910,46,20)],Z0=new An(32,1.8,8,28),Nc=Lc.map((b,C)=>{const N=new ce({color:16760331,transparent:!0,opacity:.94}),E=new P(Z0,N);return E.position.copy(b),E.lookAt(Lc[(C+1)%Lc.length]),E.visible=!1,s.add(E),{pos:b,mesh:E,mat:N,passed:!1}});function K0(b){Nc.forEach(C=>{C.mesh.visible=b})}function $0(){Nc.forEach(b=>{b.passed=!1,b.mat.color.setHex(16760331),b.mat.opacity=.94,b.mesh.visible=!0})}const br=new xe({color:14870768,roughness:.85}),Du=[],J0=new xe({color:6044193,roughness:.88}),Q0=new xe({color:1096065,roughness:.55,metalness:.15,side:ut}),j0=new xe({color:440020,emissive:561586,emissiveIntensity:.35,roughness:.4,side:ut});function eg(b,C,N){const E=new Je;E.position.set(b,.72,C);let F=0,X=0;for(let we=0;we<5;we++){const fe=new P(new nt(.28-we*.03,.34-we*.03,1.35,7),J0);fe.position.set(X,F+.65,0),fe.rotation.z=-.05*we,E.add(fe),F+=1.25,X+=.08*we}const ae=new Je;ae.position.set(X,F,0);const pe=N%2===0?Q0:j0;for(let we=0;we<7;we++){const fe=we/7*Math.PI*2,De=new Je;De.rotation.y=fe;const Ke=new P(new Y(.55,.08,3.2),pe);Ke.position.set(0,.15,1.6),Ke.rotation.x=.35;const Ge=new P(new Y(.32,.06,1.6),pe);Ge.position.set(0,-.45,3.6),Ge.rotation.x=.78,De.add(Ke,Ge),ae.add(De)}E.add(ae),E.rotation.y=N*53%628/100,s.add(E),Du.push({grp:E,crown:ae,phase:N*1.3})}const Ba=S*2*(S*2)*2,Ou=new xe({color:1976635,metalness:.75,roughness:.3}),Tr=new ce({color:16707722}),qs=new ce({map:ru,color:16638023,transparent:!0,opacity:.65,blending:Oi,depthWrite:!1}),za=new Xt(new nt(.11,.16,7.6,5),Ou,Ba),ka=new Xt(new Y(1.8,.16,.22),Ou,Ba),Ga=new Xt(new Y(.9,.2,.38),Tr,Ba),Uu=new Ut(14,14);Uu.rotateX(-Math.PI/2);const Ha=new Xt(Uu,qs,Ba);s.add(za,ka,Ga,Ha);const wr=[],Er=[[],[],[],[]],Ar=[[],[],[],[]],Rr=[[],[],[],[]],Zs=[[],[],[],[]],Cr=[[],[],[],[]],Ks=[[],[],[],[]],Va=new Y(1,1,1),tg=new nt(.86,1,1,16);let Qn=0,Zi=0;function Fu(b,C,N){M.rotation.set(0,0,0),M.scale.set(1,1,1),M.position.set(b,3.8,C),M.updateMatrix(),za.setMatrixAt(Zi,M.matrix),M.position.set(b+N*.8,7.5,C),M.updateMatrix(),ka.setMatrixAt(Zi,M.matrix),M.position.set(b+N*1.45,7.36,C),M.updateMatrix(),Ga.setMatrixAt(Zi,M.matrix),M.position.set(b+N*2.4,.1,C),M.updateMatrix(),Ha.setMatrixAt(Zi,M.matrix),Zi++}function Pr(b,C,N,E,F,X,ae,pe=!0,we=null,fe=0,De=0){const Ke=X%ee.length,Ge=X%Ae.length,ct=ee[Ke],mt=we?4:X%5,Tt=[];let Kt,wt;if(mt===2&&ae&&N>=18&&E>=18){const tt=Math.min(N,E)*.48;Kt=new P(tg,ct),Kt.scale.set(tt,F,tt),Kt.position.set(b,F/2,C),Tt.push({pool:"halo",c:Ge,i:Cr[Ge].length}),Cr[Ge].push({x:b,y:F*.78,z:C,r:tt+.5}),Tt.push({pool:"spire",c:Ge,i:Zs[Ge].length}),Zs[Ge].push({x:b,y:F+7,z:C,sx:1,sy:14,sz:1}),wt={shape:"circle",cx:b,cz:C,r:tt,minX:b-tt,maxX:b+tt,minZ:C-tt,maxZ:C+tt,maxY:F}}else{if(Kt=new P(Va,ct),Kt.scale.set(N,F,E),Kt.position.set(b,F/2,C),mt===0&&ae&&N>=16&&E>=16){const tt=(X+1)%ee.length;Tt.push({pool:"boxDeco",c:tt,i:Ar[tt].length}),Ar[tt].push({x:b,y:F+6,z:C,sx:N*.72,sy:12,sz:E*.72}),Tt.push({pool:"spire",c:Ge,i:Zs[Ge].length}),Zs[Ge].push({x:b,y:F+18,z:C,sx:.6,sy:12,sz:.6})}else if(mt===1&&N>=14&&E>=14){const tt=(X+2)%ee.length,St=Math.min(N,E)*.68;Tt.push({pool:"coneDeco",c:tt,i:Rr[tt].length}),Rr[tt].push({x:b,y:F+5.5,z:C,r:St,sy:11})}Tt.push({pool:"trim",c:Ge,i:Er[Ge].length}),Er[Ge].push({x:b,y:F+.25,z:C,sx:N+.35,sy:.55,sz:E+.35}),wt={shape:"box",minX:b-N/2,maxX:b+N/2,minZ:C-E/2,maxZ:C+E/2,maxY:we?F-.5:F}}if(we&&ot(we,b,F+.52,C,fe,De,N,E),!n&&Math.hypot(b,C)<120&&(Kt.castShadow=!0),Kt.receiveShadow=!n,s.add(m(Kt)),pe&&ae&&mt!==2&&N>=18&&E>=18){const tt=X%Ee.length;X%3===0?(Tt.push({pool:"billboard",c:tt,i:Ks[tt].length}),Ks[tt].push({x:b,y:Math.min(F-6,18),z:C-E/2-.25,rotY:Math.PI})):X%3===1&&(Tt.push({pool:"billboard",c:tt,i:Ks[tt].length}),Ks[tt].push({x:b+N/2+.25,y:Math.min(F-6,18),z:C,rotY:Math.PI/2}))}i.push(wt),h.push({mesh:Kt,collider:wt,hp:2,destroyed:!1,collapsing:!1,decoRefs:Tt,decoCleared:!1})}const ng=new Set(["0,0","1,0","0,1","1,1","2,-3","3,-3","2,-2","3,-2","-3,2","-2,2","-3,3","-2,3"]),ig=new Map([["1,-1","COBALT SKYLINE HELIPAD"],["-3,-3","NORTH-WEST PLAZA HELIPAD"],["3,2","SOUTH-EAST TOWER HELIPAD"]]);for(let b=-S;b<S;b++)for(let C=-S;C<S;C++){if(ng.has(`${b},${C}`))continue;const N=(b+.5)*g,E=(C+.5)*g,F=(R(b)?x:v)/2,X=(R(b+1)?x:v)/2,ae=(R(C)?x:v)/2,pe=(R(C+1)?x:v)/2,we=b*g+F+.6,fe=(b+1)*g-X-.6,De=C*g+ae+.6,Ke=(C+1)*g-pe-.6,Ge=fe-we,ct=Ke-De,mt=(we+fe)/2,Tt=(De+Ke)/2;Fu(we+1,De+1.5,-1),Fu(fe-1,Ke-1.5,1);const Kt=oe.get(`${b},${C}`),wt=Math.hypot(N,E)<185,tt=ig.get(`${b},${C}`)||null;if(Kt==="z"&&!tt){const St=(Ge-T)/2;wr.push({x:we+St/2,z:Tt,w:St,d:ct},{x:fe-St/2,z:Tt,w:St,d:ct}),Pr(we+St/2,Tt,Math.max(9,St-3.2),Math.max(14,ct-4.5),22+Qn*13%36,Qn,wt,!1),Pr(fe-St/2,Tt,Math.max(9,St-3.2),Math.max(14,ct-4.5),26+Qn*17%42,Qn+1,wt,!1)}else if(Kt==="x"&&!tt){const St=(ct-T)/2;wr.push({x:mt,z:De+St/2,w:Ge,d:St},{x:mt,z:Ke-St/2,w:Ge,d:St}),Pr(mt,De+St/2,Math.max(14,Ge-4.5),Math.max(9,St-3.2),20+Qn*11%34,Qn,wt,!1),Pr(mt,Ke-St/2,Math.max(14,Ge-4.5),Math.max(9,St-3.2),28+Qn*19%40,Qn+1,wt,!1)}else{wr.push({x:mt,z:Tt,w:Ge,d:ct});const St=Math.min(Ge-4.5,20+Qn*7%8),vs=Math.min(ct-4.5,20+Qn*11%8),fn=tt?56:wt?46+Qn*19%78:18+Qn*13%42;Pr(mt,Tt,St,vs,fn,Qn,wt,!tt,tt,mt,Ke-1.5)}Qn++}qe.forEach(([b,C],N)=>eg(b,C,N+1));const Dc=new Xt(new Y(1,.16,1),br,wr.length);wr.forEach((b,C)=>{M.position.set(b.x,.1,b.z),M.rotation.set(0,0,0),M.scale.set(b.w,1,b.d),M.updateMatrix(),Dc.setMatrixAt(C,M.matrix)}),Dc.instanceMatrix.needsUpdate=!0,s.add(m(Dc));const $s={trim:[],boxDeco:[],coneDeco:[],spire:[],halo:[],billboard:[]},sg=new _n(1,1,4),Bu=new An(1,.032,6,20);Bu.rotateX(Math.PI/2);for(let b=0;b<4;b++){if(Er[b].length>0){const C=new Xt(Va,Ae[b],Er[b].length);Er[b].forEach((N,E)=>{M.position.set(N.x,N.y,N.z),M.rotation.set(0,0,0),M.scale.set(N.sx,N.sy,N.sz),M.updateMatrix(),C.setMatrixAt(E,M.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(m(C)),$s.trim[b]=C}if(Ar[b].length>0){const C=new Xt(Va,ee[b],Ar[b].length);Ar[b].forEach((N,E)=>{M.position.set(N.x,N.y,N.z),M.rotation.set(0,0,0),M.scale.set(N.sx,N.sy,N.sz),M.updateMatrix(),C.setMatrixAt(E,M.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(m(C)),$s.boxDeco[b]=C}if(Rr[b].length>0){const C=new Xt(sg,ee[b],Rr[b].length);Rr[b].forEach((N,E)=>{M.position.set(N.x,N.y,N.z),M.rotation.set(0,Math.PI/4,0),M.scale.set(N.r,N.sy,N.r),M.updateMatrix(),C.setMatrixAt(E,M.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(m(C)),$s.coneDeco[b]=C}if(Zs[b].length>0){const C=new Xt(Va,Ae[b],Zs[b].length);Zs[b].forEach((N,E)=>{M.position.set(N.x,N.y,N.z),M.rotation.set(0,0,0),M.scale.set(N.sx,N.sy,N.sz),M.updateMatrix(),C.setMatrixAt(E,M.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(m(C)),$s.spire[b]=C}if(Cr[b].length>0){const C=new Xt(Bu,Ae[b],Cr[b].length);Cr[b].forEach((N,E)=>{M.position.set(N.x,N.y,N.z),M.rotation.set(0,0,0),M.scale.set(N.r,N.r,N.r),M.updateMatrix(),C.setMatrixAt(E,M.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(m(C)),$s.halo[b]=C}if(Ks[b].length>0){const C=new Xt(Te,Ee[b],Ks[b].length);Ks[b].forEach((N,E)=>{M.position.set(N.x,N.y,N.z),M.rotation.set(0,N.rotY,0),M.scale.set(1,1,1),M.updateMatrix(),C.setMatrixAt(E,M.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(m(C)),$s.billboard[b]=C}}za.count=Zi,ka.count=Zi,Ga.count=Zi,Ha.count=Zi,[za,ka,Ga,Ha].forEach(b=>{b.instanceMatrix.needsUpdate=!0,m(b)});const zu=[1096065,16347926,3900150,15485081,15381256,9133302,1357990,15680580,2282478,8702998],Wa=[{name:"Apex Viper GT",carType:"car2",url:"./models/car2.glb",rotY:0,size:6.4},{name:"Cyber Volt X",carType:"hyper",url:"./models/car3.glb",rotY:0,size:6.7},{name:"Plasma Phantom",carType:"car4",url:"./models/car4.glb",rotY:Math.PI,size:6.5},{name:"Quantum Eclipse",carType:"car5",url:"./models/car5.glb",rotY:0,size:6.5},{name:"Nova Hyperion",carType:"car6",url:"./models/car6.glb",rotY:Math.PI,size:6.8},{name:"Lamborghini Aventador SVJ",carType:"lambo",url:"./models/lambo.glb",rotY:0,size:6.4}],Oc=[-378,-324,-270,-216,-54,0,108,216,270,324,378],Uc={};Wa.forEach(b=>{Uc[b.url]=[]});const og=n?10:16;for(let b=0;b<og;b++){const C=b%2===0?"x":"z",N=b%4<2?1:-1,E=Oc[b%Oc.length],F=N*3.8,X=-I+45+b*67%(I*2-90),ae=C==="x"?N>0?Math.PI/2:-Math.PI/2:N>0?0:Math.PI,pe=Wa[b%Wa.length],we=zu[(b*3+1)%zu.length],fe=new Je;C==="x"?fe.position.set(X,.11,E+F):fe.position.set(E-F,.11,X),fe.rotation.y=ae,s.add(fe),Uc[pe.url].push({holder:fe,rotY:pe.rotY,paintHex:we});const De=15+b%6*3.2;u.push({mesh:fe,name:pe.name,carType:pe.carType,paintHex:we,axis:C,dir:N,roadCoord:E,laneOffset:F,homeRotY:ae,maxSpeed:De,currentSpeed:De,limit:I-12,isStolen:!1,isDestroyed:!1,returningToPath:!1})}function rg(b,C,N){let E="x",F=0,X=1/0;for(const pe of Oc){const we=Math.abs(C.z-pe);we<X&&(X=we,E="x",F=pe);const fe=Math.abs(C.x-pe);fe<X&&(X=fe,E="z",F=pe)}const ae=E==="x"?Math.sin(N)>=0?1:-1:Math.cos(N)>=0?1:-1;b.axis=E,b.dir=ae,b.roadCoord=F,b.laneOffset=ae*3.8,b.homeRotY=E==="x"?ae>0?Math.PI/2:-Math.PI/2:ae>0?0:Math.PI,b.mesh.position.set(C.x,.11,C.z),b.mesh.rotation.y=N,b.currentSpeed=4,b.returningToPath=!0,b.isStolen=!1}Wa.forEach(({url:b,size:C})=>{Pm.load(b,N=>{const E=N.scene;E.updateMatrixWorld(!0);const F=[];E.traverse(fe=>{if(!fe.isMesh)return;const De=fe.name.toLowerCase(),Ge=new Yt().setFromObject(fe).getSize(new w);if(Ge.y<Math.max(Ge.x,Ge.z)*.035&&(Ge.x>1.2||Ge.z>1.2)||De.includes("floor")||De.includes("ground")||De.includes("shadow")||De.includes("plane")||De.includes("base")){fe.visible=!1;return}fe.castShadow=!1,fe.receiveShadow=!n,F.push(fe)});const X=new Yt;F.forEach(fe=>X.expandByObject(fe));const ae=X.getSize(new w);E.scale.setScalar(C/(Math.max(ae.x,ae.y,ae.z)||1)),E.updateMatrixWorld(!0);const pe=new Yt;F.forEach(fe=>pe.expandByObject(fe));const we=pe.getCenter(new w);E.position.set(-we.x,-pe.min.y,-we.z),Uc[b].forEach(({holder:fe,rotY:De,paintHex:Ke})=>{const Ge=E.clone(!0);Ge.traverse(mt=>{if(!mt.isMesh||!mt.material)return;const Tt=(mt.name||"").toLowerCase(),wt=(Array.isArray(mt.material)?mt.material:[mt.material]).map(tt=>{const St=(tt.name||"").toLowerCase();if(tt.transparent||St.includes("glass")||St.includes("window")||St.includes("windshield")||St.includes("tire")||St.includes("tyre")||St.includes("rubber")||St.includes("wheel")||St.includes("rim")||St.includes("brake")||St.includes("light")||St.includes("lamp")||St.includes("exhaust")||St.includes("interior")||St.includes("seat")||Tt.includes("wheel")||Tt.includes("tire")||Tt.includes("glass")||Tt.includes("light")||!tt.color)return tt;if(tt.color.r*.299+tt.color.g*.587+tt.color.b*.114>.14||tt.map){const Un=tt.clone();return Un.color.setHex(Ke),Un.metalness!==void 0&&(Un.metalness=.72),Un.roughness!==void 0&&(Un.roughness=.22),Un}return tt});mt.material=Array.isArray(mt.material)?wt:wt[0]});const ct=new Je;ct.rotation.y=De,ct.add(Ge),fe.add(ct)})})});const Fc={};if(e)try{const b=new ua(e),C=[["FROST DAYLIGHT",3718648,16777215,12248829],["NIGHT NEON",461594,61695,15235577],["SATURN HORIZON",959977,16707722,16096779],["GARGANTUA ECLIPSE",3359061,16710083,16347926]];for(const[N,E,F,X]of C){const ae=new em;ae.background=new ht(E);const pe=new P(new Ut(60,18),new ce({color:F,side:ut}));pe.position.set(0,18,-35),ae.add(pe);const we=new P(new Ut(60,18),new ce({color:X,side:ut}));we.position.set(0,18,35),ae.add(we),Fc[N]=b.fromScene(ae,.04).texture}b.dispose()}catch{}const Ir=["FROST DAYLIGHT","NIGHT NEON","SATURN HORIZON","GARGANTUA ECLIPSE"],Ki=new zd(13362687,38e-5);s.fog=Ki;let Xa=0;function Bc(b){Xa=(b%Ir.length+Ir.length)%Ir.length;const C=Ir[Xa];if(q.visible=!1,he.visible=!1,C==="FROST DAYLIGHT"){L.visible=!0,O.visible=!1;const N=new w().setFromSphericalCoords(1,pt.degToRad(62),pt.degToRad(135));L.material.uniforms.turbidity.value=2,L.material.uniforms.rayleigh.value=1.6,L.material.uniforms.mieCoefficient.value=.002,L.material.uniforms.mieDirectionalG.value=.75,L.material.uniforms.sunPosition.value.copy(N),U.color.setHex(16777215),G.visible=!0,G.position.copy(N).multiplyScalar(1400),s.background=new ht(8176890),Ki.color.setHex(13362687),Ki.density=38e-5,Pt.color.setHex(14742270),Pt.groundColor.setHex(9741240),Pt.intensity=1.35,Oe.color.setHex(15792639),Oe.intensity=2.2,Oe.position.copy(N).multiplyScalar(260),Mt.color.setHex(12248829),Mt.intensity=.55,Ue.map=Ht,ze.map=Vt,et.map=W,ee.forEach((E,F)=>{E.map=k[F],E.needsUpdate=!0}),jt.color.setHex(13358561),br.color.setHex(14870768),Tr.color.setHex(14742270),qs.opacity=.15}else if(C==="NIGHT NEON")L.visible=!1,O.visible=!0,U.color.setHex(15235577),G.visible=!0,G.position.set(700,620,-900),s.background=new ht(329750),Ki.color.setHex(593444),Ki.density=56e-5,Pt.color.setHex(3718648),Pt.groundColor.setHex(3868516),Pt.intensity=1.85,Oe.color.setHex(12248829),Oe.intensity=2.3,Oe.position.set(160,220,140),Mt.color.setHex(15235577),Mt.intensity=1.5,Ue.map=On,ze.map=bn,et.map=ie,ee.forEach((N,E)=>{N.map=ue[E],N.needsUpdate=!0}),jt.color.setHex(593178),br.color.setHex(1976635),Tr.color.setHex(61695),qs.color.setHex(3718648),qs.opacity=.8;else if(C==="SATURN HORIZON"){L.visible=!0,O.visible=!0,q.visible=!0,G.visible=!1;const N=new w().setFromSphericalCoords(1,pt.degToRad(58),pt.degToRad(45));L.material.uniforms.turbidity.value=5.5,L.material.uniforms.rayleigh.value=2.3,L.material.uniforms.mieCoefficient.value=.004,L.material.uniforms.mieDirectionalG.value=.8,L.material.uniforms.sunPosition.value.copy(N),s.background=new ht(3718648),Ki.color.setHex(16708551),Ki.density=36e-5,Pt.color.setHex(16710083),Pt.groundColor.setHex(14251782),Pt.intensity=1.45,Oe.color.setHex(16707722),Oe.intensity=2.35,Oe.position.copy(N).multiplyScalar(260),Mt.color.setHex(3718648),Mt.intensity=.75,Ue.map=Ht,ze.map=Vt,et.map=W,ee.forEach((E,F)=>{E.map=k[F],E.needsUpdate=!0}),jt.color.setHex(16639626),br.color.setHex(16708551),Tr.color.setHex(16707722),qs.opacity=.15}else L.visible=!1,O.visible=!0,he.visible=!0,G.visible=!1,s.background=new ht(1976635),Ki.color.setHex(3359061),Ki.density=4e-4,Pt.color.setHex(16708551),Pt.groundColor.setHex(6583435),Pt.intensity=1.75,Oe.color.setHex(16639626),Oe.intensity=2.45,Oe.position.set(220,210,-240),Mt.color.setHex(16486972),Mt.intensity=1.1,Ue.map=Ht,ze.map=Vt,et.map=W,ee.forEach((N,E)=>{N.map=k[E],N.needsUpdate=!0}),jt.color.setHex(9741240),br.color.setHex(13358561),Tr.color.setHex(16707722),qs.color.setHex(16486972),qs.opacity=.35;return Fc[C]&&(s.environment=Fc[C]),Ue.needsUpdate=!0,ze.needsUpdate=!0,et.needsUpdate=!0,e&&e.shadowMap.enabled&&(e.shadowMap.needsUpdate=!0),C}Bc(1),f.visible=!1,p.visible=!1,_.visible=!1;function ag(b,{nearOrInCargo:C=!1,nearOrInTrack:N=!1,nearOrInAirport:E=!1}={}){f.visible=!!C,p.visible=!!N,_.visible=!!E}function ku(b,C,N=0){if(Lr.getIslandSurfaceHeight){const F=Lr.getIslandSurfaceHeight(b,C);if(F!==null)return{y:F,slopeZ:0}}if(Lr.isWaterAt&&Lr.isWaterAt(b,C))return{y:-2,slopeZ:0};for(const F of r)if(F.type==="ramp_z"&&b>=F.minX&&b<=F.maxX){const X=Math.min(F.zStart,F.zEnd),ae=Math.max(F.zStart,F.zEnd);if(C>=X&&C<=ae){const pe=pt.clamp((C-F.zStart)/(F.zEnd-F.zStart),0,1),we=pt.lerp(F.yStart,F.yEnd,pe);if(Math.abs(N-we)<4.8)return{y:we+.16,slopeZ:(F.yEnd-F.yStart)/(F.zEnd-F.zStart)}}}let E=.09;for(const F of r)F.type==="deck"&&b>=F.minX&&b<=F.maxX&&C>=F.minZ&&C<=F.maxZ&&N>=F.y-3.4&&F.y+.09>E&&(E=F.y+.09);return{y:E,slopeZ:0}}const Lr={isMobile:n,decoPools:$s,hqTrees:Du,updateZoneLOD:ag,hqZone:At,hqStartPos:Be,garagePos:Zt,garageSpawnPos:Tn,northCargoZone:xn,parkingZones:a,parkedCars:po.parkedCars,stealParkedCar:po.stealParkedCar,colliders:i,mapStructures:o,rooftopHelipads:c,garageGates:l,roadNetwork:Fe,smallStreets:ye,buildings:h,trafficCars:u,boostPads:d,trackProps:xs,cargoProps:$t,airportProps:Na,skyRig:y,snowWeather:Ie,rainWeather:st,saturnGroup:q,blackHoleGroup:he,trailTex:du,trailMesh:Pi,deliveryTrailWallsMesh:ms,airportTrailTex:Iu,airportTrailMesh:Yi,airportTrailWallsMesh:qi,deliveryTargetGroup:Xs,deliveryRing:wa,deliverySkyHalo:vr,planeRings:Nc,setPlaneRingsVisible:K0,resetPlaneRings:$0,airportHangarBays:Oa,airportHelipadPos:Sc,isOnRunway:L0,setAirportTaxiTrail:W0,getAirportTaxiWaypoints:()=>Ec,getHangarZoneAt:(b,C)=>{for(const N of Ru)if(b>=N.minX&&b<=N.maxX&&C>=N.minZ&&C<=N.maxZ)return N;return null},raceTrackCurve:zn,raceStartPos:Ra,raceStartYaw:mc,raceGaragePos:yr,raceGarageYaw:h0,raceCheckpoints:Eu,raceGate:La,constrainToRaceTrack:a0,returnTrafficCarToRoad:rg,northStartPos:It,deliveryStages:ac,setDeliveryStageMarker:jm,getSurfaceInfo:ku,getSurfaceHeight:(b,C,N=0)=>ku(b,C,N).y,getParkingZoneAt:(b,C)=>{for(const N of a)if(b>=N.minX&&b<=N.maxX&&C>=N.minZ&&C<=N.maxZ)return N;return null},getDeliveryWaypoints:()=>hc,cityHalf:1550,blockStep:g,landmarks:[{label:"HQ",x:56,z:52,color:"#00f0ff"},{label:"AIR",x:750,z:0,color:"#22c55e"},{label:"TRK",x:yr.x,z:yr.z,color:"#ff2a85"},{label:"CRG",x:It.x,z:It.z,color:"#10b981"},{label:"BAY",x:0,z:510,color:"#38bdf8"}],cycleTheme:()=>Bc(Xa+1),setThemeByIndex:b=>Bc(b),toggleSnow:()=>(Ie.pts.visible=!Ie.pts.visible,Ie.pts.visible),toggleRain:()=>(st.pts.visible=!st.pts.visible,st.pts.visible),getThemeName:()=>Ir[Xa]};return Lr}const wb=new _t().makeScale(0,0,0);let Lo=0,No=0,Sl=0,no=0;function Eb(s,e,t){const i=t.hqZone;if(i&&s>=i.minX-2.6&&s<=i.maxX+2.6&&e>=i.minZ-2.6&&e<=i.maxZ+2.6)return!0;const o=t.parkingZones||[];for(let r=0;r<o.length;r++){const a=o[r];if(s>=a.minX-2.6&&s<=a.maxX+2.6&&e>=a.minZ-2.6&&e<=a.maxZ+2.6)return!0}return!1}function Ab(s,e,t=null,n=0){var r;if(!e)return;if(no+=s,t&&e.skyRig&&e.skyRig.position.set(t.x,0,t.z),e.saturnGroup&&e.saturnGroup.visible&&(e.saturnGroup.children[0].rotation.y+=s*.04),e.blackHoleGroup&&e.blackHoleGroup.visible&&(e.blackHoleGroup.children[3].rotation.z+=s*.18),e.trailTex&&(e.trailTex.offset.y-=s*2.4),e.airportTrailTex&&(e.airportTrailTex.offset.y-=s*2.6),e.hqTrees)for(let a=0;a<e.hqTrees.length;a++){const l=e.hqTrees[a];l.crown.rotation.z=Math.sin(no*1.9+l.phase)*.07,l.crown.rotation.x=Math.cos(no*1.4+l.phase)*.05}if(e.deliveryTrailWallsMesh&&e.deliveryTrailWallsMesh.visible&&(e.deliveryTrailWallsMesh.scale.y=1,e.deliveryTrailWallsMesh.material.opacity=.72+Math.sin(no*3.5)*.18),e.airportTrailWallsMesh&&e.airportTrailWallsMesh.visible&&(e.airportTrailWallsMesh.scale.y=1,e.airportTrailWallsMesh.material.opacity=.72+Math.sin(no*3.5)*.18),e.deliveryTargetGroup&&e.deliveryTargetGroup.visible){const a=1+Math.sin(no*4)*.12;e.deliveryRing&&e.deliveryRing.scale.set(a,a,1),e.deliverySkyHalo&&(e.deliverySkyHalo.rotation.z+=s*2,e.deliverySkyHalo.position.y=38+Math.sin(no*2.5)*3.5)}if(t&&t.x>462&&e.airportProps){Sl+=s;const a=e.airportProps;a.radar&&(a.radar.rotation.y+=s*1.1),a.windsock&&(a.windsock.rotation.y=Math.sin(Sl*1.6)*.25,a.windsock.rotation.z=-.18+Math.sin(Sl*4.2)*.08);for(const l of a.beacons)l.mesh.scale.setScalar(.75+Math.sin(Sl*5+l.phase)*.35)}if(t&&t.z<-450&&e.cargoProps){No+=s;const a=e.cargoProps;for(const l of a.gantryTrolleys)l.mesh.position.x=l.baseX+Math.sin(No*l.speed+l.phase)*l.range;for(const l of a.hoists)l.mesh.position.y=pt.lerp(l.minY,l.maxY,.5+.5*Math.sin(No*l.speed+l.phase));for(const l of a.weldSparks){const c=Math.sin(No*26+l.phase)*Math.sin(No*7.3+l.phase);l.mesh.visible=c>.28,l.mesh.visible&&(l.mesh.scale.setScalar(.65+c*1.35),l.mesh.rotation.y+=s*12)}for(const l of a.beacons)l.mesh.scale.setScalar(.75+Math.sin(No*5+l.phase)*.35)}if(t&&t.x<-462&&e.trackProps){Lo+=s;const a=e.trackProps;for(const l of a.embers)l.mesh.position.y+=l.speed*s,l.mesh.position.y>l.maxY&&l.mesh.position.set(l.baseX+(Math.random()-.5)*l.spread,l.startY,l.baseZ+(Math.random()-.5)*l.spread),l.mesh.rotation.y+=s*3;for(const l of a.orbiters){const c=Lo*l.speed+l.phase;l.r>0?l.mesh.position.set(l.cx+Math.cos(c)*l.r,l.baseY+Math.sin(Lo*2.3+l.phase)*2,l.cz+Math.sin(c)*l.r):l.mesh.position.y=l.baseY+Math.sin(Lo*2)*1.4,l.mesh.rotation.y+=s*1.8}for(const l of a.auroraRings)l.mesh.rotation.z+=s*.85,l.mesh.position.y=l.baseY+Math.sin(Lo*1.4)*1.6;for(const l of a.windmills)l.rotation.z-=s*1.7;for(const l of a.palms)l.grp.rotation.z=Math.sin(Lo*1.8+l.phase)*.06;for(const l of a.beams)l.rotation.y+=s*.95}if(e.decoPools&&n%8===0){const a=e.buildings;for(let l=0;l<a.length;l++){const c=a[l];if(c.destroyed&&!c.decoCleared&&(c.decoCleared=!0,c.decoRefs))for(const h of c.decoRefs){const u=(r=e.decoPools[h.pool])==null?void 0:r[h.c];u&&(u.setMatrixAt(h.i,wb),u.instanceMatrix.needsUpdate=!0)}}}if(t&&e.garageGates)for(const a of e.garageGates){const l=t.distanceTo(a.triggerPos)<26&&t.y<5;a.angle=pt.lerp(a.angle,l?Math.PI*.46*(a.openDir||1):0,Math.min(1,s*6)),a.armPivot.rotation.z=a.angle,a.statusMat.color.setHex(l?2278750:15680580)}if(t&&e.snowWeather&&e.snowWeather.pts.visible){const a=e.snowWeather;a.pts.position.set(t.x,0,t.z);const l=a.pts.geometry.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c)-8.5*s;h<0&&(h=a.height),l.setY(c,h)}l.needsUpdate=!0}if(t&&e.rainWeather&&e.rainWeather.pts.visible){const a=e.rainWeather;a.pts.position.set(t.x,0,t.z);const l=a.pts.geometry.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c)-48*s;h<0&&(h=a.height),l.setY(c,h)}l.needsUpdate=!0}const i=e.trafficCars||[],o=e.isMobile?21025:44100;for(let a=0;a<i.length;a++){const l=i[a];if(l.isStolen||l.isDestroyed)continue;if(t){const d=t.x-l.mesh.position.x,f=t.z-l.mesh.position.z;l.mesh.visible=d*d+f*f<o}if(l.returningToPath){const d=l.axis==="x"?l.roadCoord+l.laneOffset:l.roadCoord-l.laneOffset,f=l.axis==="x"?d-l.mesh.position.z:d-l.mesh.position.x,p=14*s;if(Math.abs(f)>.6){const _=l.axis==="x"?l.dir*p*.5:Math.sign(f)*Math.min(Math.abs(f),p),g=l.axis==="x"?Math.sign(f)*Math.min(Math.abs(f),p):l.dir*p*.5;l.mesh.position.x+=_,l.mesh.position.z+=g;const v=(Math.atan2(_,g)-l.mesh.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;l.mesh.rotation.y+=v*Math.min(1,s*6);continue}else{l.axis==="x"?l.mesh.position.z=d:l.mesh.position.x=d;const _=(l.homeRotY-l.mesh.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;l.mesh.rotation.y+=_*Math.min(1,s*8),Math.abs(_)<.08&&(l.mesh.rotation.y=l.homeRotY,l.returningToPath=!1);continue}}let c=!1;if(l.mesh.visible){const d=l.axis==="x"?l.dir:0,f=l.axis==="z"?l.dir:0;for(let p=0;p<i.length;p++){if(a===p||i[p].isStolen||i[p].isDestroyed||!i[p].mesh.visible)continue;const _=i[p],g=_.mesh.position.x-l.mesh.position.x,x=_.mesh.position.z-l.mesh.position.z,v=g*d+x*f,T=Math.abs(g*-f+x*d),S=_.axis===l.axis;if(S&&v>.5&&v<14&&T<4.2){c=!0;break}if(!S&&v>1.5&&v<13.5&&T<7.5&&a>p){c=!0;break}}if(!c&&t){const p=t.x-l.mesh.position.x,_=t.z-l.mesh.position.z,g=p*d+_*f,x=Math.abs(p*-f+_*d);g>.5&&g<13&&x<4.2&&(c=!0)}}l.currentSpeed=pt.lerp(l.currentSpeed,c?0:l.maxSpeed,Math.min(1,s*(c?10:4.5)));let h=l.mesh.position.x,u=l.mesh.position.z;l.axis==="x"?(h+=l.dir*l.currentSpeed*s,h>l.limit&&(h=-l.limit),h<-l.limit&&(h=l.limit)):(u+=l.dir*l.currentSpeed*s,u>l.limit&&(u=-l.limit),u<-l.limit&&(u=l.limit)),Eb(h,u,e)?l.axis==="x"?l.mesh.position.x=-l.dir*l.limit:l.mesh.position.z=-l.dir*l.limit:(l.mesh.position.x=h,l.mesh.position.z=u)}}function ro(s,e,t){let n=!1;const i=s.y||0,o=e*e;if(t.trackWalls&&s.x<-470&&i<3){const r=t.trackWalls;for(let a=0;a<r.length;a++){const l=r[a];if(s.x+e<l.minX||s.x-e>l.maxX||s.z+e<l.minZ||s.z-e>l.maxZ)continue;const c=l.bx-l.ax,h=l.bz-l.az,u=c*c+h*h||1;let d=((s.x-l.ax)*c+(s.z-l.az)*h)/u;d<0?d=0:d>1&&(d=1);const f=l.ax+c*d,p=l.az+h*d,_=s.x-f,g=s.z-p,x=e+l.halfThick,v=_*_+g*g;if(v<x*x){const T=Math.sqrt(v)||.001;s.x+=_/T*(x-T),s.z+=g/T*(x-T),n=!0}}}for(let r=0;r<t.length;r++){const a=t[r];if(!(s.x+e<a.minX||s.x-e>a.maxX||s.z+e<a.minZ||s.z-e>a.maxZ)&&!(a.minY!==void 0&&i+1.5<a.minY)&&!(a.maxY!==void 0&&i>a.maxY))if(a.shape==="circle"){const l=s.x-a.cx,c=s.z-a.cz,h=a.r+e,u=l*l+c*c;if(u<h*h){const d=Math.sqrt(u)||.001;s.x+=l/d*(h-d),s.z+=c/d*(h-d),n=!0}}else{const l=Math.max(a.minX,Math.min(s.x,a.maxX)),c=Math.max(a.minZ,Math.min(s.z,a.maxZ)),h=s.x-l,u=s.z-c,d=h*h+u*u;if(d===0){const f=s.x-a.minX,p=a.maxX-s.x,_=s.z-a.minZ,g=a.maxZ-s.z,x=Math.min(f,p,_,g);x===f?s.x=a.minX-e:x===p?s.x=a.maxX+e:x===_?s.z=a.minZ-e:s.z=a.maxZ+e,n=!0}else if(d<o){const f=Math.sqrt(d);s.x+=h/f*(e-f),s.z+=u/f*(e-f),n=!0}}}return n}const yd=new pa,Nm=new ma;Nm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");yd.setDRACOLoader(Nm);const Rb="https://threejs.org/examples/models/gltf/Soldier.glb",Cb="./models/jetpack.glb";class Pb{constructor(e){this.root=new Je,e.add(this.root),this.visualGroup=new Je,this.root.add(this.visualGroup),this.yaw=0,this.isMoving=!1,this.isSprinting=!1,this.isJetpackAirborne=!1,this.vx=0,this.vy=0,this.vz=0,this.gravity=22,this.hoverTime=0,this.hasJetpack=!1,this.jetpackGroup=null,this.jetFlames=[],this.mixer=null,this.actions={},this.currentAction=null,this._buildJetpack(),this._loadSoldier()}_buildJetpack(){this.jetpackGroup=new Je,this.jetpackGroup.visible=!1;const e=new ce({color:16347926,transparent:!0,opacity:.92}),t=new ce({color:3718648}),n=new _n(.13,.78,8);n.rotateX(Math.PI);const i=new _n(.065,.44,6);i.rotateX(Math.PI),[-.22,.22].forEach(o=>{const r=new Je;r.position.set(o,.78,-.32);const a=new P(n,e);a.position.y=-.36;const l=new P(i,t);l.position.y=-.2,r.add(a,l),r.visible=!1,this.jetpackGroup.add(r),this.jetFlames.push(r)}),yd.load(Cb,o=>{const r=o.scene;r.updateMatrixWorld(!0);const l=new Yt().setFromObject(r).getSize(new w),c=Math.max(l.x,l.y,l.z)||1;r.scale.setScalar(1.18/c),r.updateMatrixWorld(!0);const u=new Yt().setFromObject(r).getCenter(new w);r.position.set(-u.x,1.24-u.y,-.32-u.z),r.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.receiveShadow=!0)}),this.jetpackGroup.add(r)},void 0,()=>{const o=new xe({color:9741240,metalness:.85,roughness:.2});[-.2,.2].forEach(r=>{const a=new P(new nt(.11,.11,.72,8),o);a.position.set(r,1.24,-.32),this.jetpackGroup.add(a)})}),this.visualGroup.add(this.jetpackGroup)}_loadSoldier(){yd.load(Rb,e=>{const t=e.scene;t.rotation.y=Math.PI,t.traverse(n=>{n.isMesh&&(n.castShadow=!1,n.receiveShadow=!0)}),this.visualGroup.add(t),this.mixer=new E_(t),e.animations.forEach(n=>{this.actions[n.name]=this.mixer.clipAction(n)}),this._fadeToAction("Idle",.01)},void 0,e=>{console.warn("Failed to load Soldier.glb:",e)})}_fadeToAction(e,t=.2){const n=this.actions[e];!n||this.currentAction===n||(n.reset().fadeIn(t).play(),this.currentAction&&this.currentAction.fadeOut(t),this.currentAction=n)}toggleJetpack(){return this.hasJetpack=!this.hasJetpack,this.jetpackGroup.visible=this.hasJetpack,this.hasJetpack||(this.jetFlames.forEach(e=>{e.visible=!1}),this.isJetpackAirborne=!1,this.vx=0,this.vz=0),this.hasJetpack}setVisible(e){this.root.visible=e}update(e,t,n,i,o=0){let r=0,a=0;(t.KeyW||t.ArrowUp)&&(r+=1),(t.KeyS||t.ArrowDown)&&(r-=1),(t.KeyA||t.ArrowLeft)&&(a-=1),(t.KeyD||t.ArrowRight)&&(a+=1),this.isMoving=r!==0||a!==0,this.isSprinting=this.isMoving&&!!(t.ShiftLeft||t.ShiftRight);const l=this.hasJetpack&&!!t.Space,c=this.root.position.y-o;l?this.vy=pt.lerp(this.vy,17.5,Math.min(1,e*6.5)):this.hasJetpack&&c>.04?this.vy=Math.max(-20,this.vy-this.gravity*.95*e):(t.Space&&c<=.08&&(this.vy=10.2),(c>.01||this.vy>0)&&(this.vy-=this.gravity*e)),this.root.position.y+=this.vy*e,this.root.position.y<=o?(this.root.position.y=o,this.vy=0):this.root.position.y>180&&(this.root.position.y=180,this.vy>0&&(this.vy=0));const h=this.root.position.y-o;this.isJetpackAirborne=this.hasJetpack&&(l||h>.4),this.jetFlames.forEach(p=>{if(p.visible=l,l){const _=1+Math.random()*.5;p.scale.set(1.1,_,1.1)}});let u=0,d=0;if(this.isJetpackAirborne){const p=(n-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=p*Math.min(1,e*10);const _=Math.sin(n),g=Math.cos(n),x=-Math.cos(n),v=Math.sin(n);let T=r,S=a;const I=Math.hypot(T,S);I>1&&(T/=I,S/=I);const R=this.isSprinting?34:24,m=T*R,y=S*(R*.9),L=_*m+x*y,O=g*m+v*y,U=this.isMoving?8:5.2;this.vx=pt.lerp(this.vx,L,Math.min(1,e*U)),this.vz=pt.lerp(this.vz,O,Math.min(1,e*U)),this.root.position.x+=this.vx*e,this.root.position.z+=this.vz*e,u=T*(this.isSprinting?.22:.15),d=-S*.16}else if(this.vx=0,this.vz=0,this.isMoving){const p=Math.atan2(-a,r),_=n+p,g=(_-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=g*Math.min(1,e*12);const x=this.isSprinting?11.5:5.8;this.root.position.x+=Math.sin(_)*x*e,this.root.position.z+=Math.cos(_)*x*e}this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),this.root.position.y<40&&ro(this.root.position,.65,i.colliders),this.root.rotation.y=this.yaw,this.hoverTime+=e,this.visualGroup.rotation.x=pt.lerp(this.visualGroup.rotation.x,u,Math.min(1,e*7.5)),this.visualGroup.rotation.z=pt.lerp(this.visualGroup.rotation.z,d,Math.min(1,e*7.5));const f=l?Math.sin(this.hoverTime*4.5)*.05:0;this.visualGroup.position.y=pt.lerp(this.visualGroup.position.y,f,Math.min(1,e*8)),this.mixer&&(this.isJetpackAirborne?(this._fadeToAction("Idle",.14),this.mixer.timeScale=.25):(this.mixer.timeScale=1,this.isSprinting?this._fadeToAction("Run",.15):this.isMoving?this._fadeToAction("Walk",.15):this._fadeToAction("Idle",.2)),this.mixer.update(e))}}const Dm=new pa,Om=new ma;Om.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Dm.setDRACOLoader(Om);const wh=new Map;function Xl(s,e,t){wh.has(s)||wh.set(s,new Promise((n,i)=>{Dm.load(s,o=>{o.scene.updateMatrixWorld(!0),n(o.scene)},void 0,i)})),wh.get(s).then(n=>{const i=Em(n);i.updateMatrixWorld(!0),e(i)}).catch(n=>{t&&t(n)})}function Ib(s){try{s.updateMatrixWorld(!0);const e=new _t().copy(s.matrixWorld).invert(),t=new Map;let n=0;if(s.traverse(o=>{if(!o.isMesh||!o.visible||o.isSkinnedMesh||!o.geometry||!o.material||o.morphTargetInfluences&&o.morphTargetInfluences.length>0)return;const r=o.geometry;if(!r.attributes.position)return;n++;const a=new _t().multiplyMatrices(e,o.matrixWorld),l=!!r.attributes.uv;if(Array.isArray(o.material)){if(r.groups&&r.groups.length>0){const c=r.index?r.toNonIndexed():r.clone();c.applyMatrix4(a),c.attributes.normal||c.computeVertexNormals();for(const f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&!(l&&f==="uv")&&c.deleteAttribute(f);const h=c.attributes.position.array,u=c.attributes.normal.array,d=l?c.attributes.uv.array:null;for(const f of r.groups){const p=o.material[f.materialIndex];if(!p)continue;const _=`${p.uuid}_${l?"uv":"nouv"}`;t.has(_)||t.set(_,{mat:p,geos:[]});const g=f.start,x=Math.min(f.count,h.length/3-g);if(x<=0)continue;const v=new Jt;v.setAttribute("position",new Cn(h.slice(g*3,(g+x)*3),3)),v.setAttribute("normal",new Cn(u.slice(g*3,(g+x)*3),3)),d&&v.setAttribute("uv",new Cn(d.slice(g*2,(g+x)*2),2)),t.get(_).geos.push(v)}c.dispose()}}else{const c=o.material,h=`${c.uuid}_${l?"uv":"nouv"}`;t.has(h)||t.set(h,{mat:c,geos:[]});const u=r.index?r.toNonIndexed():r.clone();u.applyMatrix4(a),u.attributes.normal||u.computeVertexNormals();for(const d of Object.keys(u.attributes))d!=="position"&&d!=="normal"&&!(l&&d==="uv")&&u.deleteAttribute(d);t.get(h).geos.push(u)}}),n<=8){for(const o of t.values())o.geos.forEach(r=>r.dispose());return null}const i=new Je;for(const{mat:o,geos:r}of t.values()){if(r.length===0)continue;const a=y1(r,!1);if(r.forEach(c=>c.dispose()),!a)continue;a.computeBoundingSphere();const l=new P(a,o);l.castShadow=!1,l.receiveShadow=!0,l.frustumCulled=!0,i.add(l)}return i.children.length>0?i:null}catch{return null}}class Do{constructor(e,{x:t,z:n,yaw:i=0,bodyColor:o=16764928,accentColor:r=58879,name:a="Lamborghini",modelUrl:l=null,modelRotationY:c=0,modelYOffset:h=0,modelSize:u=6.4,wheelSpinAxis:d="x",wheelSpinSign:f=1,wheelSteerAxis:p="y",wheelSteerSign:_=1,maxSpeed:g=73,boostSpeed:x=92,accelPower:v=42,boostPower:T=70,soundProfile:S="v12",boostAudioUrl:I=null,sourceTraffic:R=null,isRaceStarter:m=!1,isDeliveryStarter:y=!1,animateWheels:L=!0,exhaustOffsets:O=[-.48,.48],exhaustYRatio:U=.24,exhaustZOffset:G=.05,boostScale:q=1,useCustomBrakeBoxes:z=!1}){this.name=a,this.soundProfile=S,this.boostAudioUrl=I,this.maxSpeed=g,this.boostSpeed=x,this.accelPower=v,this.boostPower=T,this.modelSize=u,this.wheelSpinAxis=d,this.wheelSpinSign=f,this.wheelSteerAxis=p,this.wheelSteerSign=_,this.sourceTraffic=R,this.isRaceStarter=m,this.isDeliveryStarter=y,this.animateWheels=L,this.exhaustOffsets=O,this.exhaustYRatio=U,this.exhaustZOffset=G,this.boostScale=q,this.useCustomBrakeBoxes=z,this.abandonedTimer=0,this.needsGroundSnap=!0,this.root=new Je,this.root.position.set(t,.09,n),this.root.rotation.y=i,e.add(this.root),this.yaw=i,this.speed=0,this.steerAngle=0,this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.wheels=[],this.frontWheelPivots=[],this.glbSpinWheels=[],this.glbSteerWheels=[],this.boostFlames=[],this.brakeLights=[],this.glbBrakeMats=[],this.brakeMat=null,this.boostTime=0,this._addBoostFlames(),l?this._loadGLBModel(l,c,Number(h)||0,o,r):this._buildFallbackSupercar(o,r)}_wrapInRootPivot(e){this.root.updateMatrixWorld(!0);const t=new Yt().setFromObject(e);if(t.isEmpty())return null;const n=t.getCenter(new w),i=this.root.worldToLocal(n.clone()),o=new Je;return o.position.copy(i),this.root.add(o),o.updateMatrixWorld(!0),o.attach(e),o.updateMatrixWorld(!0),o}_loadGLBModel(e,t,n,i,o){const r=["bumper","body","chassis","frame","hood","bonnet","trunk","spoiler","wing","diffuser","splitter","skirt","fender","door","roof","glass","window","light","lamp","grill","grille","exhaust","seat","interior","mirror","plate","badge","logo","caliper","rear","tail","vent","canard","lip","headlight","taillight","intak"],a=c=>{let h=c;for(;h;){const u=(h.name||"").toLowerCase();if(u&&r.some(d=>u.includes(d)))return!0;h=h.parent}return!1},l=c=>{const h=(c||"").toLowerCase();return h.includes("wheel")||h.includes("tire")||h.includes("tyre")||h.includes("rim")||h.includes("roda")||h.includes("pneu")||h.includes("llanta")};Xl(e,c=>{c.updateMatrixWorld(!0);let h=null,u=0;const d=[],f=[];if(c.traverse(U=>{if(U.name&&l(U.name)&&!a(U)&&f.push(U),!U.isMesh)return;const G=U.name.toLowerCase(),q=new Yt().setFromObject(U),z=q.getSize(new w);if(z.y<Math.max(z.x,z.z)*.035&&(z.x>1.2||z.z>1.2)||G.includes("floor")||G.includes("ground")||G.includes("shadow")||G.includes("backdrop")||G.includes("plane")||G.includes("base")||G.includes("stand")||G.includes("stage")||G.includes("podium")){U.visible=!1;return}const j=z.x*z.y*z.z;d.push({mesh:U,box:q,size:z}),j>u&&(u=j,h={mesh:U,box:q,size:z})}),h){const U=h.box.clone().expandByScalar(h.size.length()*.25);for(const G of d)U.containsPoint(G.box.getCenter(new w))||(G.mesh.visible=!1)}const p=new Yt;d.forEach(({mesh:U})=>{U.visible&&p.expandByObject(U)});const _=p.getSize(new w);c.scale.setScalar(this.modelSize/(Math.max(_.x,_.y,_.z)||1)),c.updateMatrixWorld(!0);const g=new Yt;d.forEach(({mesh:U})=>{U.visible&&g.expandByObject(U)});const x=g.getCenter(new w);c.position.x-=x.x,c.position.z-=x.z,c.position.y-=g.min.y,c.position.y+=n+.04;const v=new Je;v.rotation.y=t,v.add(c),c.traverse(U=>{U.isMesh&&U.visible&&(U.castShadow=!1,U.receiveShadow=!0)}),v.updateMatrixWorld(!0);const T=new Yt().setFromObject(v),S=T.getCenter(new w),I=T.getSize(new w),R=U=>{if(a(U))return!1;const G=new Yt().setFromObject(U);if(G.isEmpty())return!1;const q=G.getSize(new w),z=G.getCenter(new w),J=z.y<T.min.y+I.y*.44,j=Math.max(q.y,q.z),ne=j>.26&&j<1.65&&Math.abs(q.y-q.z)<j*.25,Se=q.z>.22,te=Math.abs(z.x-S.x)>I.x*.34&&q.x<.95,he=q.x>I.x*.55&&Math.abs(z.z-S.z)>I.z*.16;return J&&ne&&Se&&(te||he)};let m=[];if(this.animateWheels){m=f.filter(G=>{if(!G.visible)return!1;let q=G.parent;for(;q;){if(f.includes(q))return!1;q=q.parent}return R(G)});const U=[];c.traverse(G=>{if(!(!G.isMesh||!G.visible)&&R(G)){let q=!1,z=G;for(;z;){if(m.includes(z)){q=!0;break}z=z.parent}q||U.push(G)}}),U.length>0&&m.length+U.length<=16&&(m=m.concat(U))}this.root.add(v),this.root.updateMatrixWorld(!0);const y=T.min.z+this.exhaustZOffset,L=T.min.y+I.y*this.exhaustYRatio,O=T.min.y+I.y*.52;this._addBoostFlames(y,L),this.useCustomBrakeBoxes?this._addBrakeLights(y,I.x*.45,O):(this.glbBrakeMats=[],v.traverse(U=>{if(!U.isMesh||!U.visible||!U.material||!(new Yt().setFromObject(U).getCenter(new w).z<T.min.z+I.z*.24))return;const J=(U.name||"").toLowerCase(),j=Array.isArray(U.material)?U.material:[U.material];let ne=!1;const Se=j.map(te=>{const he=(te.name||"").toLowerCase(),ve=he.includes("tail")||he.includes("brake")||he.includes("rear")||he.includes("light")||he.includes("lamp")||he.includes("led")||J.includes("tail")||J.includes("brake")||J.includes("light"),We=te.color&&te.color.r>.45&&te.color.g<.25&&te.color.b<.25;if(ve||We){const $e=te.clone();return $e.userData.baseEmissive=$e.emissive?$e.emissive.getHex():0,$e.userData.baseIntensity=$e.emissiveIntensity!==void 0?$e.emissiveIntensity:0,this.glbBrakeMats.push($e),ne=!0,$e}return te});ne&&(U.material=Array.isArray(U.material)?Se:Se[0])}),this.glbBrakeMats.length===0&&this._addBrakeLights(T.min.z+.02,I.x*.44,O)),!(!this.animateWheels||m.length===0)&&m.forEach(U=>{const q=new Yt().setFromObject(U).getCenter(new w),z=this.root.worldToLocal(q.clone()),J=this._wrapInRootPivot(U);if(!J)return;this.glbSpinWheels.push(J);const j=(U.name||"").toLowerCase();if(l(U.name)&&(j.includes("front")||j.includes("fl")||j.includes("fr"))||z.z>S.z+.65&&Math.abs(z.x-S.x)>I.x*.34){const te=this._wrapInRootPivot(J);te&&this.glbSteerWheels.push(te)}})},()=>this._buildFallbackSupercar(i,o))}_addBoostFlames(e=-(this.modelSize*.5),t=.46){this.boostFlames.forEach(u=>this.root.remove(u)),this.boostFlames=[];const n=this.boostScale||1,i=new _n(.24*n,2.3*n,10);i.rotateX(-Math.PI/2),i.translate(0,0,-1.15*n);const o=new _n(.11*n,1.35*n,8);o.rotateX(-Math.PI/2),o.translate(0,0,-.68*n);const r=new An(.2*n,.035*n,6,14),a=new ce({color:61695,transparent:!0,opacity:.85,blending:Oi,depthWrite:!1}),l=new ce({color:16707722,transparent:!0,opacity:.96,blending:Oi,depthWrite:!1}),c=new ce({color:15235577,transparent:!0,opacity:.8,blending:Oi,depthWrite:!1});(Array.isArray(this.exhaustOffsets)&&this.exhaustOffsets.length>0?this.exhaustOffsets:[-.48,.48]).forEach(u=>{const d=new Je;d.position.set(u,t,e);const f=new P(i,a),p=new P(o,l),_=new P(r,c);_.position.z=-.55*n,d.add(f,p,_),d.userData.ring=_,d.userData.ringSpan=1.6*n,d.visible=!1,this.root.add(d),this.boostFlames.push(d)})}_addBrakeLights(e,t,n){this.brakeLights.forEach(l=>this.root.remove(l)),this.brakeLights=[],this.brakeMat=new ce({color:16716083,transparent:!0,opacity:.96,blending:Oi,depthWrite:!1});const i=Math.max(.38,t*.42),o=new Y(i,.09,.06),r=new Ut(i*1.45,.28),a=new ce({color:16711714,transparent:!0,opacity:.45,blending:Oi,depthWrite:!1,side:ut});[-t*.64,t*.64].forEach(l=>{const c=new Je;c.position.set(l,n,e-.02),c.add(new P(o,this.brakeMat),new P(r,a)),c.visible=!1,this.root.add(c),this.brakeLights.push(c)})}_buildFallbackSupercar(e,t){const n=new li({color:e,metalness:.65,roughness:.16,clearcoat:1}),i=new xe({color:1120295,metalness:.5,roughness:.35}),o=new li({color:988970,metalness:.9,roughness:.06,clearcoat:1}),r=new ce({color:t}),a=new P(new Y(2.6,.65,5.8),n);a.position.y=.72,this.root.add(a);const l=new P(new Y(1.9,.5,2.4),o);l.position.set(0,1.25,0),this.root.add(l);const c=new P(new Y(2.7,.1,.48),i);c.position.set(0,1.45,-2.65),this.root.add(c),this._addBrakeLights(-2.9,1.15,.82);const h=new nt(.5,.5,.42,14);h.rotateZ(Math.PI/2);const u=new xe({color:1118481,roughness:.75}),d=new An(.32,.035,8,14);d.rotateY(Math.PI/2),[[-1.32,.5,1.85,!0],[1.32,.5,1.85,!0],[-1.34,.5,-1.8,!1],[1.34,.5,-1.8,!1]].forEach(([f,p,_,g])=>{const x=new Je;x.position.set(f,p,_);const v=new P(h,u),T=new P(d,r);T.position.x=f>0?.22:-.22,v.add(T),x.add(v),this.root.add(x),this.wheels.push(v),g&&this.frontWheelPivots.push(x)})}update(e,t,n,i,o=[]){this.needsGroundSnap=!1;let r=0,a=0,l=!1;n?((t.KeyW||t.ArrowUp)&&(r+=1),(t.KeyS||t.ArrowDown)&&(r-=1),(t.KeyA||t.ArrowLeft)&&(a+=1),(t.KeyD||t.ArrowRight)&&(a-=1),l=!!t.Space,this.isBoosting=!l&&!!(t.ShiftLeft||t.ShiftRight)&&r>0,this.nitro=100):(this.isBoosting=!1,this.nitro=100);const c=this.isBoosting?this.boostSpeed:this.maxSpeed,h=this.isBoosting?this.boostPower:this.accelPower;if(l){const _=145*e;Math.abs(this.speed)<=_?this.speed=0:this.speed-=Math.sign(this.speed)*_,this.speed*=Math.pow(.04,e)}else r>0?this.speed=this.speed<c?Math.min(c,this.speed+r*h*e):pt.lerp(this.speed,c,e*3):r<0?this.speed=Math.max(-22,this.speed+r*55*e):this.speed*=Math.pow(.35,e);const u=a*.5;this.steerAngle+=(u-this.steerAngle)*Math.min(1,e*10);const d=Math.min(1,Math.abs(this.speed)/10),f=this.speed>=0?1:-1;this.yaw+=this.steerAngle*2*d*f*e,this.driftIntensity=0,this.root.position.x+=Math.sin(this.yaw)*this.speed*e,this.root.position.z+=Math.cos(this.yaw)*this.speed*e,this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),ro(this.root.position,1.85,i.colliders)&&(this.speed*=-.45);for(const _ of o){if(_===this||_.isAircraft||_.isWatercraft||Math.abs(this.root.position.y-_.root.position.y)>3.5)continue;const g=this.root.position.x-_.root.position.x,x=this.root.position.z-_.root.position.z,v=g*g+x*x,T=4.2;if(v<T*T){const S=Math.sqrt(v)||.001,I=T-S,R=g/S,m=x/S;this.root.position.x+=R*I*.6,this.root.position.z+=m*I*.6,_.root.position.x-=R*I*.4,_.root.position.z-=m*I*.4,this.speed*=-.35}}if(i.trafficCars)for(const _ of i.trafficCars){if(_.isStolen||_.isDestroyed||Math.abs(this.root.position.y-_.mesh.position.y)>3.5)continue;const g=this.root.position.x-_.mesh.position.x,x=this.root.position.z-_.mesh.position.z,v=g*g+x*x,T=4.1;if(v<T*T){const S=Math.sqrt(v)||.001,I=T-S,R=g/S,m=x/S;this.root.position.x+=R*I*.75,this.root.position.z+=m*I*.75,_.mesh.position.x-=R*I*.25,_.mesh.position.z-=m*I*.25,_.currentSpeed=0,this.speed*=-.4}}if(this.root.rotation.y=this.yaw,this.root.rotation.z=pt.lerp(this.root.rotation.z,-this.steerAngle*d*.05,e*8),this.wheels.forEach(_=>{_.rotation.x+=this.speed*e*1.4}),this.frontWheelPivots.forEach(_=>{_.rotation.y=this.steerAngle}),this.animateWheels){const _=this.speed*e*1.4*this.wheelSpinSign;this.glbSpinWheels.forEach(x=>{x.rotation[this.wheelSpinAxis]+=_});const g=this.steerAngle*this.wheelSteerSign;this.glbSteerWheels.forEach(x=>{x.rotation[this.wheelSteerAxis]=g})}this.boostTime+=e*28,this.boostFlames.forEach((_,g)=>{if(_.visible=this.isBoosting,this.isBoosting){const x=.85+Math.sin(this.boostTime+g*1.7)*.25+Math.random()*.3,v=.92+Math.sin(this.boostTime*1.4)*.14;if(_.scale.set(v,v,x*1.15),_.userData.ring){const T=(this.boostTime*.18+g*.5)%1;_.userData.ring.position.z=-.25-T*(_.userData.ringSpan||1.6),_.userData.ring.scale.setScalar(1-T*.55)}}});const p=n&&(r<0||l);this.brakeLights.forEach(_=>{_.visible=p}),this.brakeMat&&this.brakeMat.color.setHex(p?16719426:8330525);for(let _=0;_<this.glbBrakeMats.length;_++){const g=this.glbBrakeMats[_];g.emissive&&(g.emissive.setHex(p?16711714:g.userData.baseEmissive),g.emissiveIntensity=p?4:g.userData.baseIntensity)}}getSpeedKMH(){return Math.min(800,Math.round(Math.abs(this.speed)*4.8))}}class Is{constructor(e,{x:t,z:n,yaw:i=0,type:o="plane",name:r=null,modelUrl:a=null,modelSize:l=28,modelRotationY:c=0,exhaustSpread:h=null,exhaustHeightRatio:u=.34,soundProfile:d=null,boostProfile:f=null,useBasicModel:p=!1,bodyColor:_=14753096,accentColor:g=16436245,maxSpeed:x=null,boostSpeed:v=null}){this.type=o,this.isAircraft=!0,this.name=r||(o==="heli"?"Neon Vice Chopper":"Neon Vice Jet"),this.soundProfile=d||(o==="heli"?"heli":"jet"),this.boostProfile=f||(o==="heli"?"heli_boost":"jet_boost"),this.boostAudioUrl=null,this.modelSize=l,this.exhaustSpread=h,this.exhaustHeightRatio=u,this.root=new Je,this.root.position.set(t,.09,n),this.root.rotation.y=i,e.add(this.root),this.bodyGroup=new Je,this.root.add(this.bodyGroup),this.yaw=i,this.pitch=0,this.roll=0,this.speed=0,this.vy=0,this.maxSpeed=x||(o==="heli"?68:315),this.boostSpeed=v||(o==="heli"?92:380),this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.rotor=null,this.tailRotor=null,this.rotorSpeed=0,this.afterburners=[],p?this._buildMesh(_,g):o==="heli"?this._loadHeliGLB():a?this._loadPlaneGLB(a,l,c):this._buildMesh(_,g)}_addPlaneAfterburners(e,t,n){const i=new _n(.85,20,10);i.rotateX(-Math.PI/2),i.translate(0,0,-10);const o=new _n(.42,11.5,8);o.rotateX(-Math.PI/2),o.translate(0,0,-5.75);const r=new ce({color:3718648,transparent:!0,opacity:.85,depthWrite:!1}),a=new ce({color:16707722,transparent:!0,opacity:.96,depthWrite:!1});(n>.05?[-n,n]:[0]).forEach(c=>{const h=new Je;h.position.set(c,t,e),h.add(new P(i,r),new P(o,a)),h.visible=!1,this.bodyGroup.add(h),this.afterburners.push(h)})}_loadPlaneGLB(e,t,n){Xl(e,i=>{i.updateMatrixWorld(!0);const o=[];if(i.traverse(T=>{if(!T.isMesh)return;const S=T.name.toLowerCase(),R=new Yt().setFromObject(T).getSize(new w);if(R.y<Math.max(R.x,R.z)*.02&&(R.x>3||R.z>3)||S.includes("floor")||S.includes("ground")||S.includes("shadow")||S.includes("base")||S.includes("backdrop")){T.visible=!1;return}T.castShadow=!1,T.receiveShadow=!0,T.frustumCulled=!0,o.push(T)}),o.length===0){this._buildMesh();return}const a=Ib(i)||i,l=new Je;l.add(a),l.rotation.y=n,l.updateMatrixWorld(!0);const h=new Yt().setFromObject(l).getSize(new w),u=Math.max(h.x,h.y,h.z);if(!Number.isFinite(u)||u<=1e-4){this._buildMesh();return}const d=t/u;a.scale.setScalar(d),l.updateMatrixWorld(!0);const f=new Yt().setFromObject(l),p=f.getCenter(new w),_=f.getSize(new w);l.position.set(-p.x,-f.min.y+.05,-p.z),this.bodyGroup.add(l);const g=-(_.z*.47),x=Math.max(1.2,_.y*this.exhaustHeightRatio),v=this.exhaustSpread!==null?this.exhaustSpread:Math.max(.7,Math.min(1.5,_.x*.055));this._addPlaneAfterburners(g,x,v)},()=>this._buildMesh())}_loadHeliGLB(){Xl("./models/helicopter.glb",e=>{e.updateMatrixWorld(!0);const n=new Yt().setFromObject(e).getSize(new w),i=Math.max(n.x,n.y,n.z);if(!Number.isFinite(i)||i<=1e-4){this._buildMesh();return}e.scale.setScalar(11.5/i),e.updateMatrixWorld(!0);const o=new Yt().setFromObject(e),r=o.getCenter(new w);e.position.x-=r.x,e.position.z-=r.z,e.position.y-=o.min.y,e.traverse(x=>{x.isMesh&&(x.castShadow=!1,x.receiveShadow=!0,x.frustumCulled=!0)}),this.bodyGroup.add(e);const a=o.max.y-o.min.y;this.rotor=new Je,this.rotor.position.set(0,a+.35,0);const l=new xe({color:988970,metalness:.85,roughness:.2}),c=new xe({color:1976635,metalness:.7,roughness:.25}),h=new ce({color:61695}),u=new P(new nt(.18,.24,.75,10),l);u.position.y=-.25;const d=new P(new nt(.45,.45,.28,12),l),f=new P(new Y(13,.08,.48),c),p=new P(new Y(.48,.08,13),c),_=new P(new Y(13.2,.09,.16),h),g=new P(new Y(.16,.09,13.2),h);this.rotor.add(u,d,f,p,_,g),this.bodyGroup.add(this.rotor)},()=>this._buildMesh())}_buildMesh(e=14753096,t=16436245){const n=new xe({color:e,metalness:.72,roughness:.22}),i=new xe({color:988970,metalness:.82,roughness:.25}),o=new xe({color:3718648,metalness:.95,roughness:.08}),r=new ce({color:t});if(this.type==="heli"){const a=new P(new Y(2.3,1.55,5.2),n);a.position.y=1.65,this.bodyGroup.add(a);const l=new P(new Y(2.38,.24,5.25),r);l.position.y=1.42,this.bodyGroup.add(l);const c=new P(new Y(2.05,1.1,2),o);c.position.set(0,1.75,2.15),c.rotation.x=.18,this.bodyGroup.add(c),[-1.05,1.05].forEach(f=>{const p=new P(new nt(.09,.09,5.6,8),i);p.rotation.x=Math.PI/2,p.position.set(f,.14,.2);const _=new P(new Y(.12,.85,.14),i);_.position.set(f,.55,1.3);const g=new P(new Y(.12,.85,.14),i);g.position.set(f,.55,-1.1),this.bodyGroup.add(p,_,g)});const h=new P(new Y(.52,.52,5.2),n);h.position.set(0,1.85,-4.6);const u=new P(new Y(.18,1.6,.9),r);u.position.set(0,2.25,-7),this.bodyGroup.add(h,u),this.tailRotor=new Je,this.tailRotor.position.set(.28,2.1,-7),this.tailRotor.add(new P(new Y(.08,1.9,.18),r),new P(new Y(.08,.18,1.9),r)),this.bodyGroup.add(this.tailRotor);const d=new P(new nt(.16,.2,.65,8),i);d.position.set(0,2.6,0),this.bodyGroup.add(d),this.rotor=new Je,this.rotor.position.set(0,2.95,0),this.rotor.add(new P(new Y(10.8,.08,.36),i),new P(new Y(.36,.08,10.8),i),new P(new Y(11,.09,.14),r),new P(new Y(.14,.09,11),r)),this.bodyGroup.add(this.rotor)}else{const a=new P(new Y(2.8,1.6,16),i);a.position.y=2,this.bodyGroup.add(a);const l=new P(new _n(1.5,5.5,4),n);l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/4,l.position.set(0,2,10.6),this.bodyGroup.add(l);const c=new P(new Y(21,.25,4.6),n);c.position.set(0,1.9,-.6),this.bodyGroup.add(c);const h=new P(new Y(21.2,.28,.22),r);h.position.set(0,1.9,1.7),this.bodyGroup.add(h);const u=new P(new Y(1.8,1,4.2),o);u.position.set(0,3,2.6),this.bodyGroup.add(u),this._addPlaneAfterburners(-8,1.9,.9)}}update(e,t,n,i){let o=0,r=0,a=0;if(n?((t.KeyW||t.ArrowUp)&&(o+=1),(t.KeyS||t.ArrowDown)&&(o-=1),(t.KeyA||t.ArrowLeft)&&(r+=1),(t.KeyD||t.ArrowRight)&&(r-=1),t.Space&&(a+=1),t.KeyC&&(a-=1),this.isBoosting=!!(t.ShiftLeft||t.ShiftRight)&&o>0):this.isBoosting=!1,this.type==="heli"){const l=n?26:this.root.position.y>.3?12:2.5;this.rotorSpeed=pt.lerp(this.rotorSpeed,l,e*3),this.rotor&&(this.rotor.rotation.y+=e*this.rotorSpeed),this.tailRotor&&(this.tailRotor.rotation.x+=e*this.rotorSpeed*1.4);const c=this.isBoosting?this.boostSpeed:this.maxSpeed;o>0?this.speed=Math.min(c,this.speed+42*e):o<0?this.speed=Math.max(-25,this.speed-38*e):this.speed*=Math.pow(.25,e),this.yaw+=r*2*e,n?a>0?this.vy=Math.min(26,this.vy+38*e):a<0?this.vy=Math.max(-22,this.vy-38*e):this.vy*=Math.pow(.08,e):this.root.position.y>0&&(this.vy=Math.max(-14,this.vy-18*e)),this.pitch=pt.lerp(this.pitch,this.speed/this.maxSpeed*.26,e*5),this.roll=pt.lerp(this.roll,-r*.34,e*5)}else{const l=this.root.position.y>.45,c=l?this.isBoosting?this.boostSpeed:this.maxSpeed:this.isBoosting?187.5:145,h=l?this.isBoosting?185:122:this.isBoosting?125:78;o>0?this.speed=this.speed<c?Math.min(c,this.speed+h*e):pt.lerp(this.speed,c,e*3):o<0?this.speed=l?Math.max(45,this.speed-110*e):Math.max(-22,this.speed-75*e):this.speed*=Math.pow(l?.72:.32,e);const u=36;if(Math.abs(this.speed)>.6){const p=this.speed>=0?1:-1;this.yaw+=r*(l?1.45:1.35)*p*e}const d=l||this.speed>=u;if(n&&o>0&&d)a>0?this.vy=Math.min(46,this.vy+58*e):a<0&&l?this.vy=Math.max(-44,this.vy-58*e):this.vy=pt.lerp(this.vy,0,e*4);else if(l){const p=this.speed<u?36:18;this.vy=Math.max(-46,this.vy-p*e)}else this.vy=0;const f=l?pt.clamp(-this.vy*.018,-.5,.55):o>0&&d&&a>0?-.2:0;this.pitch=pt.lerp(this.pitch,f,e*6),this.roll=pt.lerp(this.roll,l?-r*.62:-r*.05,e*6),this.afterburners.forEach(p=>{if(p.visible=n&&this.isBoosting,p.visible){const _=1.35+Math.random()*.65,g=.95+Math.random()*.2;p.scale.set(g,g,_)}})}this.root.position.x+=Math.sin(this.yaw)*this.speed*e,this.root.position.z+=Math.cos(this.yaw)*this.speed*e,this.root.position.y=Math.max(.09,Math.min(320,this.root.position.y+this.vy*e)),this.root.position.y<=.09&&this.vy<0&&(this.vy=0),this.root.position.y<14&&this.type==="plane"&&(i!=null&&i.colliders)&&ro(this.root.position,3.2,i.colliders)&&(this.speed*=-.25),this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),this.root.rotation.y=this.yaw,this.bodyGroup.rotation.x=this.pitch,this.bodyGroup.rotation.z=this.roll}getSpeedKMH(){return Math.round(Math.abs(this.speed)*4.8)}}class Lb{constructor(e,{x:t,z:n,yaw:i=0}){this.isTank=!0,this.name="Beast Tank",this.soundProfile="tank",this.boostAudioUrl=null,this.scene=e,this.needsGroundSnap=!0,this.root=new Je,this.root.position.set(t,.09,n),this.root.rotation.y=i,e.add(this.root),this.hullGroup=new Je,this.root.add(this.hullGroup),this.barrelGroup=new Je,this.barrelGroup.position.set(0,2.05,.8),this.hullGroup.add(this.barrelGroup),this.muzzleFlash=new P(new Pn(1.1,10,10),new ce({color:16707722,transparent:!0,opacity:.95})),this.muzzleFlash.position.set(0,0,4.4),this.muzzleFlash.visible=!1,this.barrelGroup.add(this.muzzleFlash),this.yaw=i,this.turretYaw=0,this.speed=0,this.maxSpeed=28,this.boostSpeed=28,this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.fireCooldown=0,this.recoilAmount=0,this.hullKick=0,this.muzzleFlashTimer=0,this.projectiles=[],this.explosions=[],this.fires=[],this._loadTankGLB()}_loadTankGLB(){Xl("./models/tank.glb",e=>{e.updateMatrixWorld(!0);const n=new Yt().setFromObject(e).getSize(new w),i=Math.max(n.x,n.y,n.z);if(!Number.isFinite(i)||i<=1e-4){this._buildFallbackTank();return}e.scale.setScalar(8.5/i),e.updateMatrixWorld(!0);const o=new Yt().setFromObject(e),r=o.getCenter(new w);e.position.x-=r.x,e.position.z-=r.z,e.position.y-=o.min.y,e.traverse(a=>{a.isMesh&&(a.castShadow=!1,a.receiveShadow=!0,a.frustumCulled=!0)}),this.hullGroup.add(e)},()=>this._buildFallbackTank())}_buildFallbackTank(){const e=new xe({color:1976635,metalness:.75,roughness:.35}),t=new xe({color:988970,roughness:.9}),n=new ce({color:16722565}),i=new ce({color:61695}),o=new P(new Y(3.4,1.15,5.8),e);o.position.y=1.05,this.hullGroup.add(o),[-1.75,1.75].forEach(c=>{const h=new P(new Y(.75,.95,6.2),t);h.position.set(c,.52,0),this.hullGroup.add(h);const u=new P(new Y(.1,.14,5.6),n);u.position.set(c+(c>0?.38:-.38),.75,0),this.hullGroup.add(u)});const r=new P(new Y(2.3,.85,2.8),e);r.position.set(0,2,-.2),this.hullGroup.add(r);const a=new P(new nt(.18,.24,4.4,10),e);a.rotation.x=Math.PI/2,a.position.set(0,0,2),this.barrelGroup.add(a);const l=new P(new nt(.28,.28,.4,10),i);l.rotation.x=Math.PI/2,l.position.set(0,0,4.2),this.barrelGroup.add(l)}_spawnExplosion(e,t){const n=t?1.8:1,i=new P(new Pn(2.2*n,12,12),new ce({color:16347926,transparent:!0,opacity:.95}));i.position.copy(e),this.scene.add(i);const o=new P(new jn(1,2.4*n,20),new ce({color:16707722,side:ut,transparent:!0,opacity:.9}));o.rotation.x=-Math.PI/2,o.position.set(e.x,Math.max(.25,e.y),e.z),this.scene.add(o);const r=[],a=t?14:8,l=new ce({color:16096779});for(let c=0;c<a;c++){const h=new P(new Y(.55*n,.55*n,.55*n),l);h.position.copy(e),this.scene.add(h),r.push({mesh:h,vx:(Math.random()-.5)*32*n,vy:(8+Math.random()*20)*n,vz:(Math.random()-.5)*32*n})}this.explosions.push({fireball:i,ring:o,debris:r,age:0,maxAge:t?1.1:.75,scale:n})}_spawnFire(e,t=9,n=1,i=null){const o=new Je;o.position.copy(e);const r=new ce({color:16347926,transparent:!0,opacity:.9}),a=new ce({color:16707722,transparent:!0,opacity:.85}),l=[];for(let c=0;c<4;c++){const h=new P(new _n(1.1*n,3.2*n,7),c%2===0?r:a);h.position.set((Math.random()-.5)*2.2*n,1.4*n,(Math.random()-.5)*2.2*n),o.add(h),l.push(h)}this.scene.add(o),this.fires.push({group:o,cones:l,life:t,linkedMesh:i})}fire(e,t){if(this.fireCooldown>0)return;this.fireCooldown=e?1.4:.55,this.recoilAmount=e?1.35:.75,this.hullKick=e?-.14:-.07,this.speed-=e?7.5:3,this.muzzleFlashTimer=e?.14:.08,this.muzzleFlash.visible=!0,this.muzzleFlash.scale.setScalar(e?1.7:1);const n=new Je,i=new P(new Xd(e?.55:.22,e?1.8:.9,6,10),new ce({color:e?16722565:16707722}));i.rotation.x=Math.PI/2,n.add(i);const o=new P(new _n(e?.5:.2,e?3.5:1.8,8),new ce({color:16347926,transparent:!0,opacity:.85}));o.rotation.x=-Math.PI/2,o.position.z=e?-2.2:-1.2,n.add(o);const r=Math.sin(this.yaw),a=Math.cos(this.yaw);n.position.set(this.root.position.x+r*5.8,this.root.position.y+2.3,this.root.position.z+a*5.8),n.rotation.y=this.yaw,this.scene.add(n);const l=e?115:150;this.projectiles.push({mesh:n,vx:r*l,vy:1.5,vz:a*l,isBig:e,life:2.8}),t&&t.playCannonFire(e)}update(e,t,n,i,o=[],r=null){this.needsGroundSnap=!1,this.fireCooldown>0&&(this.fireCooldown-=e),this.recoilAmount=pt.lerp(this.recoilAmount,0,Math.min(1,e*8)),this.hullKick=pt.lerp(this.hullKick,0,Math.min(1,e*7)),this.barrelGroup.position.z=.8-this.recoilAmount,this.hullGroup.rotation.x=this.hullKick,this.muzzleFlashTimer>0&&(this.muzzleFlashTimer-=e,this.muzzleFlashTimer<=0&&(this.muzzleFlash.visible=!1));let a=0,l=0;n&&((t.KeyW||t.ArrowUp)&&(a+=1),(t.KeyS||t.ArrowDown)&&(a-=1),(t.KeyA||t.ArrowLeft)&&(l+=1),(t.KeyD||t.ArrowRight)&&(l-=1),t.Space&&this.fire(!!(t.ShiftLeft||t.ShiftRight),r)),a>0?this.speed=Math.min(this.maxSpeed,this.speed+24*e):a<0?this.speed=Math.max(-14,this.speed-24*e):this.speed*=Math.pow(.15,e),this.yaw+=l*1.4*e,this.turretYaw=0,this.root.position.x+=Math.sin(this.yaw)*this.speed*e,this.root.position.z+=Math.cos(this.yaw)*this.speed*e,this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),ro(this.root.position,3.2,i.colliders)&&(this.speed*=-.4),this.root.rotation.y=this.yaw;for(let c=this.projectiles.length-1;c>=0;c--){const h=this.projectiles[c];h.life-=e,h.vy-=9.8*e,h.mesh.position.x+=h.vx*e,h.mesh.position.y+=h.vy*e,h.mesh.position.z+=h.vz*e;let u=h.life<=0||h.mesh.position.y<=.3;if(!u&&i.buildings)for(const d of i.buildings){if(d.destroyed)continue;const f=d.collider;if(h.mesh.position.x>=f.minX-1&&h.mesh.position.x<=f.maxX+1&&h.mesh.position.z>=f.minZ-1&&h.mesh.position.z<=f.maxZ+1){u=!0,d.hp-=h.isBig?2:1,this._spawnFire(new w(h.mesh.position.x,1.5,h.mesh.position.z),12,h.isBig?2.4:1.5),d.hp<=0&&(d.destroyed=!0,d.collapsing=!0,f.minX=f.maxX=f.minZ=f.maxZ=99999,this._spawnFire(new w(d.mesh.position.x,.5,d.mesh.position.z),16,3.2));break}}if(!u&&i.trafficCars){const d=h.isBig?12:6;for(const f of i.trafficCars)f.isStolen||f.isDestroyed||f.mesh.position.distanceTo(h.mesh.position)<d&&(u=!0,f.isDestroyed=!0,f.currentSpeed=0,f.mesh.position.x+=(h.vx>0?1:-1)*(h.isBig?10:4),f.mesh.rotation.z=(Math.random()-.5)*1.4,f.mesh.traverse(p=>{p.isMesh&&p.material&&(p.material=Array.isArray(p.material)?p.material.map(_=>{const g=_.clone();return g.color&&g.color.setHex(1118481),g}):(()=>{const _=p.material.clone();return _.color&&_.color.setHex(1118481),_})())}),this._spawnFire(f.mesh.position.clone(),10,1.35,f.mesh))}u&&(this._spawnExplosion(h.mesh.position.clone(),h.isBig),this.scene.remove(h.mesh),this.projectiles.splice(c,1))}if(i.buildings)for(const c of i.buildings)c.collapsing&&(c.mesh.matrixAutoUpdate=!0,c.mesh.position.y-=28*e,c.mesh.rotation.z+=.35*e,c.mesh.updateMatrix(),c.mesh.position.y<-60&&(c.mesh.visible=!1,c.collapsing=!1));for(let c=this.explosions.length-1;c>=0;c--){const h=this.explosions[c];h.age+=e;const u=h.age/h.maxAge;if(u>=1){this.scene.remove(h.fireball,h.ring),h.debris.forEach(d=>this.scene.remove(d.mesh)),this.explosions.splice(c,1);continue}h.fireball.scale.setScalar(1+u*4.5),h.fireball.material.opacity=1-u,h.ring.scale.setScalar(1+u*8),h.ring.material.opacity=1-u;for(const d of h.debris)d.vy-=30*e,d.mesh.position.x+=d.vx*e,d.mesh.position.y=Math.max(.2,d.mesh.position.y+d.vy*e),d.mesh.position.z+=d.vz*e,d.mesh.rotation.x+=5*e,d.mesh.rotation.y+=4*e}for(let c=this.fires.length-1;c>=0;c--){const h=this.fires[c];if(h.life-=e,h.life<=0){this.scene.remove(h.group),h.linkedMesh&&this.scene.remove(h.linkedMesh),this.fires.splice(c,1);continue}h.cones.forEach(u=>{u.scale.y=.7+Math.random()*.75,u.rotation.y+=e*4})}}getSpeedKMH(){return Math.round(Math.abs(this.speed)*4.8)}}const Um=new pa,Fm=new ma;Fm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Um.setDRACOLoader(Fm);function Nb(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#024d78"),t.addColorStop(.5,"#0369a1"),t.addColorStop(1,"#02598a"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let i=0;i<220;i++){const o=i*53%256,r=i*97%256,a=16+i%30;e.fillStyle=i%2===0?"rgba(14, 165, 233, 0.25)":"rgba(7, 89, 133, 0.35)",e.fillRect(o,r,a,4)}const n=new Qt(s);return n.wrapS=n.wrapT=un,n.repeat.set(38,38),n.colorSpace=ft,n}function Db(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);for(let n=0;n<140;n++){const i=n*71%256,o=n*113%256,r=14+n%24;e.fillStyle=n%3===0?"rgba(224, 242, 254, 0.22)":"rgba(56, 189, 248, 0.16)",e.fillRect(i,o,r,2)}const t=new Qt(s);return t.wrapS=t.wrapT=un,t.repeat.set(46,46),t.colorSpace=ft,t}function Bm(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#78350f",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=32){e.fillStyle=n/32%2===0?"#92400e":"#854d0e",e.fillRect(0,n+2,256,28),e.fillStyle="#451a03",e.fillRect(0,n,256,3);for(let i=24;i<256;i+=64)e.fillStyle="#29150a",e.fillRect(i,n+10,4,4),e.fillRect(i,n+20,4,4)}const t=new Qt(s);return t.wrapS=t.wrapT=un,t.repeat.set(3,2),t.colorSpace=ft,t}function Ob(s="#00f0ff",e=6){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.fillStyle="#141923",n.fillRect(0,0,512,512);for(let o=0;o<1800;o++){const r=24+o%16;n.fillStyle=`rgb(${r},${r+3},${r+7})`,n.fillRect(o*73%512,o*137%512,2,2)}n.fillStyle=s,n.fillRect(4,0,6,512),n.fillRect(502,0,6,512),n.fillStyle="#f8fafc",n.fillRect(14,0,9,512),n.fillRect(489,0,9,512),n.fillStyle="#fbbf24",n.fillRect(245,0,8,512),n.fillRect(259,0,8,512),n.fillStyle="rgba(248, 250, 252, 0.85)";for(let o=16;o<512;o+=64)n.fillRect(130,o,7,36),n.fillRect(375,o,7,36);const i=new Qt(t);return i.wrapS=i.wrapT=un,i.repeat.set(1,e),i.anisotropy=8,i.colorSpace=ft,i}function Ub(s,e,t){const n=document.createElement("canvas");n.width=768,n.height=192;const i=n.getContext("2d");i.fillStyle="#090e1c",i.fillRect(0,0,768,192),i.strokeStyle=t,i.lineWidth=10,i.strokeRect(8,8,752,176),i.textAlign="center",i.fillStyle="#ffffff",i.font="bold 44px sans-serif",i.fillText(s,384,86),i.fillStyle=t,i.font="bold 26px monospace",i.fillText(e,384,144);const o=new Qt(n);return o.colorSpace=ft,o}function Oo(s,e,t){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,128,128);for(let r=0;r<600;r++)i.fillStyle=r%2===0?e:t,i.fillRect(r*41%128,r*79%128,3,3);const o=new Qt(n);return o.wrapS=o.wrapT=un,o.repeat.set(4,4),o.colorSpace=ft,o}function Fb(s,e,t){const n=document.createElement("canvas");n.width=512,n.height=192;const i=n.getContext("2d");i.fillStyle="#090e1c",i.fillRect(0,0,512,192),i.strokeStyle=t,i.lineWidth=10,i.strokeRect(8,8,496,176),i.fillStyle="#ffffff",i.font="bold 36px sans-serif",i.textAlign="center",i.fillText(s,256,84),i.fillStyle=t,i.font="bold 23px monospace",i.fillText(e,256,140);const o=new Qt(n);return o.colorSpace=ft,o}class zm{constructor(e,{x:t,z:n,yaw:i=0,type:o="steamer"}){this.type=o,this.isWatercraft=!0,this.isAircraft=!1,this.isTank=!1,this.name=o==="ship"?"Neon Vice Mega Ship":"Neon Vice Steamer",this.soundProfile=o==="ship"?"tank":"quantum",this.boostAudioUrl=null,this.scene=e,this.root=new Je,this.root.position.set(t,.15,n),this.root.rotation.y=i,e.add(this.root),this.bodyGroup=new Je,this.root.add(this.bodyGroup),this.yaw=i,this.speed=0,this.maxSpeed=o==="ship"?210:68,this.boostSpeed=o==="ship"?278:98,this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.bobPhase=Math.random()*Math.PI*2,this.wakeMesh=null,this.splashTimer=0,this.splashCursor=0;const r=new Pn(o==="ship"?.9:.42,6,6),a=new ce({color:14742270,transparent:!0,opacity:.84});this.splashPool=[];for(let l=0;l<24;l++){const c=new P(r,a);c.visible=!1,e.add(c),this.splashPool.push({mesh:c,vx:0,vy:0,vz:0,age:1,maxAge:.4,active:!1})}o==="steamer"?this._loadSteamerGLB():this._buildMesh()}_addSteamerMarineDetails(){const e=new P(new Pn(.16,8,8),new ce({color:15680580}));e.position.set(-1.75,1.55,1.8);const t=new P(new Pn(.16,8,8),new ce({color:2278750}));t.position.set(1.75,1.55,1.8);const n=new P(new Pn(.18,8,8),new ce({color:16710083}));n.position.set(0,3.65,-.4),this.wakeMesh=null,this.bodyGroup.add(e,t,n)}_loadSteamerGLB(){Um.load("./models/streamer.glb",e=>{const t=e.scene;t.updateMatrixWorld(!0);const n=[];t.traverse(l=>{if(!l.isMesh)return;const c=(l.name||"").toLowerCase(),u=new Yt().setFromObject(l).getSize(new w);if(u.y<Math.max(u.x,u.z)*.04&&(u.x>.8||u.z>.8)||c.includes("floor")||c.includes("ground")||c.includes("shadow")||c.includes("plane")||c.includes("base")||c.includes("water")||c.includes("line")){l.visible=!1;return}l.castShadow=!1,l.receiveShadow=!0,n.push(l)});const i=new Yt;n.forEach(l=>i.expandByObject(l));const o=i.getSize(new w);t.scale.setScalar(11.2/(Math.max(o.x,o.y,o.z)||1)),t.updateMatrixWorld(!0);const r=new Yt;n.forEach(l=>r.expandByObject(l));const a=r.getCenter(new w);t.position.x-=a.x,t.position.z-=a.z,t.position.y-=r.min.y,this.bodyGroup.add(t),this._addSteamerMarineDetails()},void 0,()=>this._buildMesh())}_buildMesh(){const e=new xe({color:16317180,roughness:.22,metalness:.35}),t=new xe({color:988970,roughness:.35,metalness:.65}),n=new xe({map:Bm(),roughness:.72}),i=new xe({color:14870768,roughness:.15,metalness:.92}),o=new xe({color:959977,roughness:.08,metalness:.92}),r=new ce({color:61695}),a=new ce({color:16722565}),l=new xe({color:16096779,roughness:.4,metalness:.3});if(this.type==="ship"){const c=new P(new Y(14,5.5,48),t);c.position.y=2.2,this.bodyGroup.add(c);const h=new P(new _n(9.8,14,4),t);h.rotation.x=Math.PI/2,h.rotation.y=Math.PI/4,h.position.set(0,2.2,31),this.bodyGroup.add(h);const u=new P(new Y(12.6,3.8,36),e);u.position.set(0,6.8,-2);const d=new P(new Y(10.4,3.4,24),e);d.position.set(0,10.4,-4);const f=new P(new Y(11.6,2.8,6.5),o);f.position.set(0,13.4,5),this.bodyGroup.add(u,d,f),[-6,-14].forEach(p=>{const _=new P(new nt(1.4,1.8,7.5,12),t);_.position.set(0,15.2,p);const g=new P(new nt(1.55,1.55,.9,12),a);g.position.set(0,17.5,p),this.bodyGroup.add(_,g)}),[-7.1,7.1].forEach(p=>{const _=new P(new Y(.18,.55,46),r);_.position.set(p,4.4,0),this.bodyGroup.add(_)})}else{const c=new P(new Y(3.4,.85,8.2),t);c.position.set(0,.48,-.4);const h=new P(new Y(3.55,.52,8.4),e);h.position.set(0,1.05,-.35);const u=new P(new _n(2.45,3.6,4),e);u.rotation.x=Math.PI/2,u.rotation.y=Math.PI/4,u.scale.set(1,1,.46),u.position.set(0,.88,5.45);const d=new P(new Y(3,.14,7.6),n);d.position.set(0,1.35,-.3);const f=new P(new Y(2.45,1.05,3.1),e);f.position.set(0,1.85,.6);const p=new P(new Y(2.3,.82,1.25),o);p.position.set(0,1.92,2.25),p.rotation.x=-.38;const _=new P(new Y(2.52,.52,2.4),o);_.position.set(0,1.96,.55);const g=new P(new An(1.32,.11,8,18,Math.PI),i);g.position.set(0,2.38,-.6);const x=new P(new nt(.42,.45,.22,12),e);x.position.set(0,3.72,-.6),[-.72,.72].forEach(T=>{const S=new P(new Y(.45,1.15,.65),t);S.position.set(T,.92,-4.65);const I=new P(new Y(.08,.42,6.4),i);I.position.set(T>0?1.56:-1.56,1.55,.2);const R=new P(new Y(.08,.12,8.2),r);R.position.set(T>0?1.79:-1.79,.92,-.35),this.bodyGroup.add(S,I,R)});const v=new P(new Y(1.45,.82,1.45),l);v.position.set(0,1.78,-2.55),this.bodyGroup.add(c,h,u,d,f,p,_,g,x,v),this._addSteamerMarineDetails()}}_spawnSplash(e){const t=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.type==="ship"?24:5.2,o=this.type==="ship"?5.5:1.7,r=e?3:1;for(let a=0;a<r;a++){const l=this.splashPool[this.splashCursor];this.splashCursor=(this.splashCursor+1)%this.splashPool.length;const c=(Math.random()-.5)*2*o;l.mesh.position.set(this.root.position.x-t*i+n*c,.25,this.root.position.z-n*i-t*c),l.mesh.scale.setScalar(1),l.mesh.visible=!0,l.vx=-t*(e?10:2)+n*c*(e?2.4:.6),l.vy=e?3.5+Math.random()*4.5:.4,l.vz=-n*(e?10:2)-t*c*(e?2.4:.6),l.age=0,l.maxAge=e?.52:.32,l.active=!0}}update(e,t,n,i){let o=0,r=0;n?((t.KeyW||t.ArrowUp)&&(o+=1),(t.KeyS||t.ArrowDown)&&(o-=1),(t.KeyA||t.ArrowLeft)&&(r+=1),(t.KeyD||t.ArrowRight)&&(r-=1),this.isBoosting=!!(t.ShiftLeft||t.ShiftRight)&&o>0):this.isBoosting=!1;const a=this.isBoosting?this.boostSpeed:this.maxSpeed,l=this.type==="ship"?this.isBoosting?120:65:this.isBoosting?58:38;o>0?this.speed=Math.min(a,this.speed+l*e):o<0?this.speed=Math.max(-18,this.speed-28*e):this.speed*=Math.pow(.32,e);const c=this.type==="ship"?.65:1.75;Math.abs(this.speed)>1.2&&(this.yaw+=r*c*(this.speed>=0?1:-1)*e);const h=this.root.position.x+Math.sin(this.yaw)*this.speed*e,u=this.root.position.z+Math.cos(this.yaw)*this.speed*e,d=!(i!=null&&i.isWaterAt)||i.isWaterAt(this.root.position.x,this.root.position.z);!(i!=null&&i.isWaterAt)||i.isWaterAt(h,u)||!d?(this.root.position.x=pt.clamp(h,-1500,1500),this.root.position.z=pt.clamp(u,-900,900)):this.speed*=-.3,this.bobPhase+=e*(this.type==="ship"?1.4:2.6),this.root.position.y=.15+Math.sin(this.bobPhase)*(this.type==="ship"?.18:.12),this.root.rotation.y=this.yaw,this.bodyGroup.rotation.z=pt.lerp(this.bodyGroup.rotation.z,-r*(this.type==="ship"?.04:.18),e*5),this.bodyGroup.rotation.x=pt.lerp(this.bodyGroup.rotation.x,-(this.speed/this.maxSpeed)*.08,e*5),Math.abs(this.speed)>8&&(this.splashTimer-=e,this.splashTimer<=0&&(this._spawnSplash(this.isBoosting),this.splashTimer=this.isBoosting?.04:.16));for(let p=0;p<this.splashPool.length;p++){const _=this.splashPool[p];if(!_.active)continue;_.age+=e;const g=_.age/_.maxAge;if(g>=1){_.active=!1,_.mesh.visible=!1;continue}_.vy-=14*e,_.mesh.position.x+=_.vx*e,_.mesh.position.y=Math.max(.05,_.mesh.position.y+_.vy*e),_.mesh.position.z+=_.vz*e,_.mesh.scale.setScalar(1-g*.65)}}getSpeedKMH(){const e=Math.round(Math.abs(this.speed)*3.6);return this.type==="ship"?Math.min(1e3,e):e}}function Bb(s,e){const t=Nb(),n=Db(),i=Bm(),o=new P(new Ut(4200,3e3),new xe({map:t,color:959977,roughness:.12,metalness:.72}));o.rotation.x=-Math.PI/2,o.position.set(0,-.18,0),s.add(o);const r=new P(new Ut(4200,3e3),new ce({map:n,transparent:!0,opacity:.5,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(0,-.14,0),s.add(r);const a=new xe({color:3359061,roughness:.58,metalness:.38}),l=new xe({color:1976635,roughness:.75,metalness:.2}),c=new xe({color:4674921,roughness:.5,metalness:.35}),h=new xe({color:988970,roughness:.35,metalness:.7}),u=new ce({color:16722565}),d=new ce({color:61695}),f=new ce({color:2278750}),p=new ce({color:16347926}),_=new ce({color:16436245});function g(W,ie,B,ze,Ue,et=2){const ge=new P(new Y(B,et,ze),a);ge.position.set(W,et/2-.1,ie);const at=new P(new Y(B+.14,.28,ze+.14),Ue);at.position.set(W,et-.05,ie),s.add(ge,at),e.colliders&&e.colliders.push({shape:"box",minX:W-B/2,maxX:W+B/2,minZ:ie-ze/2,maxZ:ie+ze/2,maxY:et+.9})}g(-230,-446,432,2.4,d),g(230,-446,432,2.4,d),g(-230,462,432,2.4,d),g(230,462,432,2.4,d),g(446,-230,2.4,432,d),g(446,238,2.4,448,d),g(-446,-230,2.4,432,d),g(-446,238,2.4,448,d),g(-482,-247,2.4,466,u),g(-482,247,2.4,466,u),g(-892,-480,822,2.6,u),g(-892,480,822,2.6,u),g(-1302,0,2.6,962,d),g(482,-197.5,2.6,365,f),g(482,197.5,2.6,365,f),g(752,-380,542,2.6,f),g(752,380,542,2.6,f),g(1022,0,2.6,762,d),g(-100,-470,170,2.6,_),g(100,-470,170,2.6,_),g(-185,-594,2.6,250,p),g(185,-594,2.6,250,p),g(0,-718,372,2.6,_);function x({axis:W,start:ie,end:B,gantryPos:ze,title:Ue,sub:et,accentHex:ge,trimMat:at,guardEnd:Fe}){const Pe=Math.abs(B-ie),D=(ie+B)/2,M=Ob(ge,Math.max(2,Math.round(Pe/22))),Z=new xe({map:M,roughness:.58,metalness:.14,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_e=Ub(Ue,et,ge),le=new ce({map:_e,side:gi});if(W==="x"){const ye=new P(new Y(Pe,.45,29.5),l);ye.position.set(D,-.185,0),s.add(ye);const Me=new P(new Ut(24,Pe),Z);Me.rotation.x=-Math.PI/2,Me.rotation.z=Math.PI/2,Me.position.set(D,.08,0),Me.receiveShadow=!0,s.add(Me);const oe=Math.abs(Fe-ie),se=(ie+Fe)/2;[-14,14].forEach(Ee=>{g(se,Ee,oe,1.8,at,1.5);const Te=new P(new Y(Pe,.28,1.4),c);Te.position.set(D,.14,Ee>0?12.6:-12.6),s.add(Te)}),[-13.5,13.5].forEach(Ee=>{const Te=new P(new Y(1.8,13.5,1.8),h);Te.position.set(ze,6.75,Ee),s.add(Te)});const be=new P(new Y(1.6,1.2,29),h);be.position.set(ze,13.2,0);const k=new P(new Y(.5,5.4,24.4),h);k.position.set(ze,11.4,0);const ue=new P(new Ut(24,5.2),le);ue.position.set(ze+.3,11.4,0),ue.rotation.y=Math.PI/2;const ee=new P(new Ut(24,5.2),le);ee.position.set(ze-.3,11.4,0),ee.rotation.y=-Math.PI/2,s.add(be,k,ue,ee)}else{const ye=new P(new Y(29.5,.45,Pe),l);ye.position.set(0,-.185,D),s.add(ye);const Me=new P(new Ut(24,Pe),Z);Me.rotation.x=-Math.PI/2,Me.position.set(0,.08,D),Me.receiveShadow=!0,s.add(Me);const oe=Math.abs(Fe-ie),se=(ie+Fe)/2;[-14,14].forEach(Ee=>{g(Ee,se,1.8,oe,at,1.5);const Te=new P(new Y(1.4,.28,Pe),c);Te.position.set(Ee>0?12.6:-12.6,.14,D),s.add(Te)}),[-13.5,13.5].forEach(Ee=>{const Te=new P(new Y(1.8,13.5,1.8),h);Te.position.set(Ee,6.75,ze),s.add(Te)});const be=new P(new Y(29,1.2,1.6),h);be.position.set(0,13.2,ze);const k=new P(new Y(24.4,5.4,.5),h);k.position.set(0,11.4,ze);const ue=new P(new Ut(24,5.2),le);ue.position.set(0,11.4,ze+.3);const ee=new P(new Ut(24,5.2),le);ee.position.set(0,11.4,ze-.3),ee.rotation.y=Math.PI,s.add(be,k,ue,ee)}}x({axis:"x",start:-444,end:-564,guardEnd:-492,gantryPos:-464,title:"VICE GRAND PRIX",sub:"WEST RACETRACK ARRIVAL LANE",accentHex:"#ff2a85",trimMat:u}),x({axis:"x",start:444,end:492,guardEnd:484,gantryPos:464,title:"NEON VICE AIRPORT",sub:"HANGARS • RUNWAY • SKY-DECK PARKING",accentHex:"#22c55e",trimMat:f}),x({axis:"z",start:-444,end:-512,guardEnd:-470,gantryPos:-454,title:"NORTH AUTO DEPOT",sub:"3-CAR CARGO DELIVERY [E]",accentHex:"#10b981",trimMat:f}),x({axis:"z",start:444,end:560,guardEnd:464,gantryPos:464,title:"NEON BAY HARBOR",sub:"STEAMER DOCK & 5 ISLANDS",accentHex:"#00f0ff",trimMat:d}),g(-14,512,1.4,96,d,1.1),g(14,492,1.4,58,d,1.1),g(14,550,1.4,22,d,1.1),g(0,562,29.4,1.4,d,1.1);const v=new xe({map:i,roughness:.78}),T=new xe({color:4528643,roughness:.9}),S=new P(new Y(22,.55,16),v);S.position.set(24,-.08,530),s.add(S);const I=new nt(.32,.38,2.8,8),R=new Pn(.24,8,8),m=new ce({color:16707722});[[15,523],[24,523],[34,523],[15,537],[24,537],[34,537]].forEach(([W,ie],B)=>{const ze=new P(I,T);if(ze.position.set(W,.25,ie),s.add(ze),B===2||B===5){const Ue=new P(R,m);Ue.position.set(W,1.78,ie),s.add(Ue)}});const y=new P(new An(.42,.14,8,16),new ce({color:16347926}));y.rotation.x=Math.PI/2,y.position.set(17,.34,535),s.add(y);const L=Oo("#f6d58e","rgba(217,119,6,0.18)","rgba(255,251,235,0.35)"),O=Oo("#fef3c7","rgba(253,230,138,0.4)","rgba(255,255,255,0.5)"),U=Oo("#15803d","#16a34a","#14532d"),G=Oo("#1e293b","#0f172a","#334155"),q=Oo("#1e1b4b","#312e81","#0f172a"),z=Oo("#e0f2fe","#ffffff","#bae6fd"),J=new xe({color:7877903,roughness:.9}),j=new xe({color:2278750,roughness:.72}),ne=new ce({color:14742270,transparent:!0,opacity:.55,side:ut,depthWrite:!1}),Se=new nt(.32,.55,8.5,6),te=new Ql(3,1),he=new Y(14,1,22),ve=new Ut(16,6),We=[{name:"AIRPORT ATOLL",theme:"lighthouse",x:1190,z:-120,r:52,accent:"#00f0ff",hex:61695,beachMat:new xe({map:L,roughness:.9}),hillMat:new xe({map:U,roughness:.85})},{name:"VOLCANO REEF",theme:"volcano",x:380,z:650,r:54,accent:"#f97316",hex:16347926,beachMat:new xe({map:G,roughness:.85,metalness:.25}),hillMat:new xe({color:2696484,roughness:.9})},{name:"PALM COVE BAY",theme:"tropical",x:-360,z:650,r:54,accent:"#facc15",hex:16436245,beachMat:new xe({map:O,roughness:.88}),hillMat:new xe({map:U,roughness:.82})},{name:"CYBER CRYSTAL ATOLL",theme:"crystal",x:-980,z:580,r:54,accent:"#ff2a85",hex:16722565,beachMat:new xe({map:q,roughness:.45,metalness:.55}),hillMat:new xe({color:3868516,roughness:.35,metalness:.65})},{name:"FROST GLACIER LAGOON",theme:"frost",x:540,z:-560,r:52,accent:"#38bdf8",hex:3718648,beachMat:new xe({map:z,roughness:.55,metalness:.15}),hillMat:new xe({color:12248829,roughness:.25,metalness:.4})}],$e=[],de=[],Ce=[],Ve=[],Qe=[],Ie=[],st=[],Pt=[];We.forEach(W=>{const ie=new P(new nt(W.r*.86,W.r,3.2,20),W.beachMat);ie.position.set(W.x,1.3,W.z);const B=new P(new nt(W.r*.42,W.r*.7,4.4,16),W.hillMat);B.position.set(W.x,4,W.z),s.add(ie,B);const ze=new P(new jn(W.r*.96,W.r*1.12,24),ne);if(ze.rotation.x=-Math.PI/2,ze.position.set(W.x,.04,W.z),s.add(ze),Ce.push({mesh:ze,phase:Math.random()*Math.PI*2}),W.theme==="lighthouse"){const le=new P(new nt(2,3.2,18,10),new xe({color:16317180,roughness:.35}));le.position.set(W.x,13,W.z);const ye=new P(new nt(2.55,2.75,4.5,10),new ce({color:61695}));ye.position.set(W.x,13,W.z);const Me=new Je;Me.position.set(W.x,22.5,W.z);const oe=new ce({color:6809849,transparent:!0,opacity:.35,side:ut,depthWrite:!1}),se=new P(new _n(4.5,28,10,1,!0),oe);se.rotation.z=-Math.PI/2,se.position.x=14;const be=new P(new _n(4.5,28,10,1,!0),oe);be.rotation.z=Math.PI/2,be.position.x=-14,Me.add(se,be),s.add(le,ye,Me),Ve.push(Me);for(let k=0;k<5;k++){const ue=k/5*Math.PI*2,ee=new Je;ee.position.set(W.x+Math.cos(ue)*(W.r*.6),2.8,W.z+Math.sin(ue)*(W.r*.6));const Ee=new P(Se,J);Ee.position.y=4.25;const Te=new P(te,j);Te.position.y=8.8,ee.add(Ee,Te),s.add(ee),de.push({grp:ee,phase:ue})}}else if(W.theme==="volcano"){const le=new P(new _n(W.r*.44,16,12,1,!0),new xe({color:1841431,roughness:.92,side:ut}));le.position.set(W.x,13,W.z);const ye=new P(new nt(8.5,8.5,.8,14),new ce({color:16347926}));ye.position.set(W.x,15.2,W.z),s.add(le,ye);const Me=new as(.95,0),oe=new ce({color:16707722});for(let se=0;se<8;se++){const be=new P(Me,oe);be.position.set(W.x+(Math.random()-.5)*9,16+se*2.2,W.z+(Math.random()-.5)*9),s.add(be),Qe.push({mesh:be,baseX:W.x,baseZ:W.z,speed:5+se%4*2.2,phase:se*1.1})}}else if(W.theme==="tropical"){const le=new P(new nt(1.4,2.5,16,8),new xe({color:16708551,roughness:.6}));le.position.set(W.x,13,W.z);const ye=new Je;ye.position.set(W.x,19.5,W.z+1.8);const Me=new xe({color:16096779,roughness:.5});ye.add(new P(new Y(14,1.1,.2),Me),new P(new Y(1.1,14,.2),Me)),s.add(le,ye),Ie.push(ye);for(let oe=0;oe<6;oe++){const se=oe/6*Math.PI*2,be=new Je;be.position.set(W.x+Math.cos(se)*(W.r*.62),2.8,W.z+Math.sin(se)*(W.r*.62));const k=new P(Se,J);k.position.y=4.25;const ue=new P(te,j);ue.position.y=8.8,be.add(k,ue),s.add(be),de.push({grp:be,phase:se})}}else if(W.theme==="crystal"){const le=new P(new as(5.5,0),new ce({color:16722565}));le.position.set(W.x,14,W.z),s.add(le),st.push({mesh:le,cx:W.x,cz:W.z,r:0,baseY:14,speed:1.2,phase:0});const ye=new as(2.4,0),Me=new ce({color:61695});for(let oe=0;oe<6;oe++){const se=oe/6*Math.PI*2,be=new P(ye,oe%2===0?Me:u);be.position.set(W.x+Math.cos(se)*22,12,W.z+Math.sin(se)*22),s.add(be),st.push({mesh:be,cx:W.x,cz:W.z,r:22,baseY:12,speed:.75,phase:se})}}else if(W.theme==="frost"){const le=new xe({color:8246268,roughness:.15,metalness:.5});for(let Me=0;Me<5;Me++){const oe=Me/5*Math.PI*2,se=new P(new _n(2.6,12+Me%2*5,5),le);se.position.set(W.x+Math.cos(oe)*18,9,W.z+Math.sin(oe)*18),s.add(se)}const ye=new P(new An(20,1.1,8,28),new ce({color:3718648,transparent:!0,opacity:.72}));ye.position.set(W.x,18,W.z),ye.rotation.x=Math.PI/2.4,s.add(ye),Pt.push(ye)}const Ue=Math.atan2(-W.x,-W.z),et=W.r+8,ge=W.x+Math.sin(Ue)*et,at=W.z+Math.cos(Ue)*et,Fe=new P(he,v);Fe.position.set(ge,.6,at),Fe.rotation.y=Ue,s.add(Fe);const Pe=Fb(W.name,"STOP HERE TO DROP PACKAGE (5s)",W.accent),D=new P(ve,new ce({map:Pe,side:gi})),M=W.x+Math.sin(Ue)*(W.r-4),Z=W.z+Math.cos(Ue)*(W.r-4);D.position.set(M,8.8,Z),D.rotation.y=Ue;const _e=new P(ve,new ce({map:Pe,side:gi}));_e.position.set(M,8.8,Z),_e.rotation.y=Ue+Math.PI,s.add(D,_e),$e.push({name:W.name,center:new w(W.x,0,W.z),radius:W.r,dockCenter:new w(ge,1.15,at),dockAngle:Ue,dockPos:new w(ge+Math.sin(Ue)*10,.2,at+Math.cos(Ue)*10),color:W.hex})});const Oe=new Je,vt=new P(new jn(18,23,36),new ce({color:61695,side:ut,transparent:!0,opacity:.9,fog:!1}));vt.rotation.x=-Math.PI/2;const Mt=new P(new jn(9,13,32),new ce({color:16777215,side:ut,transparent:!0,opacity:.75,fog:!1}));Mt.rotation.x=-Math.PI/2,Mt.position.y=.08;const yt=new P(new nt(8.5,11.5,160,18,1,!0),new ce({color:61695,transparent:!0,opacity:.3,side:ut,depthWrite:!1,fog:!1}));yt.position.y=80;const qt=new P(new An(17,1.6,8,32),new ce({color:61695,transparent:!0,opacity:.92,fog:!1}));qt.rotation.x=Math.PI/2,qt.position.y=54,Oe.add(vt,Mt,yt,qt),Oe.visible=!1,s.add(Oe);function jt(W){if(W<0||W>=$e.length){Oe.visible=!1;return}const ie=$e[W];Oe.position.set(ie.dockPos.x,.25,ie.dockPos.z),vt.material.color.setHex(ie.color),yt.material.color.setHex(ie.color),qt.material.color.setHex(ie.color),Oe.visible=!0}function gn(W,ie,B){const ze=W-B.dockCenter.x,Ue=ie-B.dockCenter.z,et=Math.cos(-B.dockAngle),ge=Math.sin(-B.dockAngle),at=ze*et-Ue*ge,Fe=ze*ge+Ue*et;return Math.abs(at)<=7.5&&Math.abs(Fe)<=12}function Ht(W,ie){if(W>=13&&W<=35&&ie>=522&&ie<=538)return .22;for(const B of $e){const ze=Math.hypot(W-B.center.x,ie-B.center.z),Ue=B.radius;if(ze<=Ue*1.04)return ze<=Ue*.42?6.22:ze<=Ue*.7?pt.lerp(6.22,2.92,(ze-Ue*.42)/(Ue*.28)):ze<=Ue*.88?2.92:pt.lerp(2.92,1.15,(ze-Ue*.88)/(Ue*.16));if(gn(W,ie,B))return 1.15}return null}e.getIslandSurfaceHeight=Ht;function On(W,ie){if(W>=-446&&W<=446&&ie>=-446&&ie<=462||W>=-15&&W<=15&&ie>=460&&ie<=562||W>=13&&W<=35&&ie>=522&&ie<=538||W>=444&&W<=500&&ie>=-15&&ie<=15||W>=482&&W<=1022&&ie>=-380&&ie<=380||W>=-564&&W<=-444&&ie>=-15&&ie<=15||W>=-1302&&W<=-482&&ie>=-480&&ie<=480||W>=-15&&W<=15&&ie>=-512&&ie<=-444||W>=-185&&W<=185&&ie>=-718&&ie<=-470)return!1;for(const B of $e)if(Math.hypot(W-B.center.x,ie-B.center.z)<=B.radius*1.04||gn(W,ie,B))return!1;return!0}e.isWaterAt=On;let Vt=0;function bn(W){if(Vt+=W,t.offset.x+=W*.03,t.offset.y+=W*.02,n.offset.x-=W*.05,n.offset.y+=W*.04,Oe.visible){const ie=1+Math.sin(Vt*3.5)*.14;vt.scale.set(ie,ie,1),qt.rotation.z+=W*1.8,qt.position.y=54+Math.sin(Vt*2.4)*5}for(const ie of de)ie.grp.rotation.z=Math.sin(Vt*1.8+ie.phase)*.06;for(const ie of Ce){const B=1+Math.sin(Vt*2.2+ie.phase)*.035;ie.mesh.scale.set(B,B,1)}for(const ie of Ve)ie.rotation.y+=W*1.1;for(const ie of Qe)ie.mesh.position.y+=ie.speed*W,ie.mesh.position.y>32&&ie.mesh.position.set(ie.baseX+(Math.random()-.5)*9,15.5,ie.baseZ+(Math.random()-.5)*9),ie.mesh.rotation.y+=W*3;for(const ie of Ie)ie.rotation.z-=W*1.6;for(const ie of st){const B=Vt*ie.speed+ie.phase;ie.r>0?ie.mesh.position.set(ie.cx+Math.cos(B)*ie.r,ie.baseY+Math.sin(Vt*2.5+ie.phase)*2.2,ie.cz+Math.sin(B)*ie.r):ie.mesh.position.y=ie.baseY+Math.sin(Vt*2)*1.4,ie.mesh.rotation.y+=W*1.8}for(const ie of Pt)ie.rotation.z+=W*.9,ie.position.y=18+Math.sin(Vt*1.5)*1.5}return{islands:$e,setIslandTarget:jt,isWaterAt:On,getIslandSurfaceHeight:Ht,updateSouth:bn}}const Gs=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||"ontouchstart"in window&&window.innerWidth<1024,km=new pa,Gm=new ma;Gm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");km.setDRACOLoader(Gm);const Zo=document.getElementById("game-canvas"),ni=new M1({canvas:Zo,antialias:!Gs,logarithmicDepthBuffer:!1,powerPreference:"high-performance"});ni.setPixelRatio(Gs?Math.min(window.devicePixelRatio,1.15):Math.min(window.devicePixelRatio,1.5));ni.setSize(window.innerWidth,window.innerHeight);ni.shadowMap.enabled=!Gs;ni.shadowMap.type=Jr;ni.shadowMap.autoUpdate=!1;ni.shadowMap.needsUpdate=!0;ni.toneMapping=Ed;ni.toneMappingExposure=.94;const rn=new em,is=new ei(60,window.innerWidth/window.innerHeight,1.6,Gs?1150:1750);window.addEventListener("resize",()=>{is.aspect=window.innerWidth/window.innerHeight,is.updateProjectionMatrix(),ni.setSize(window.innerWidth,window.innerHeight)});const cn=new rb,me=Tb(rn,ni,{isMobile:Gs}),Rn=Bb(rn,me),dt=new Pb(rn);dt.root.position.set(me.hqStartPos.x,.16,me.hqStartPos.z);dt.yaw=Math.PI;let gp=!1;const ln=[],Pl={minX:-1302,maxX:-482,minZ:-480,maxZ:480},zb={minX:482,maxX:1022,minZ:-380,maxZ:380};function Qd(s,e){e!=null&&s.traverse(t=>{if(!t.isMesh||!t.material||t.userData._customPaintHex===e)return;const n=(t.name||"").toLowerCase(),o=(Array.isArray(t.material)?t.material:[t.material]).map(r=>{const a=(r.name||"").toLowerCase();if(r.transparent||a.includes("glass")||a.includes("window")||a.includes("windshield")||a.includes("tire")||a.includes("tyre")||a.includes("rubber")||a.includes("wheel")||a.includes("rim")||a.includes("brake")||a.includes("light")||a.includes("lamp")||a.includes("flame")||a.includes("exhaust")||a.includes("interior")||a.includes("seat")||n.includes("wheel")||n.includes("tire")||n.includes("glass")||n.includes("light")||n.includes("flame")||!r.color)return r;if(r.color.r*.299+r.color.g*.587+r.color.b*.114>.14||r.map){const h=r.clone();return h.color.setHex(e),h.metalness!==void 0&&(h.metalness=.72),h.roughness!==void 0&&(h.roughness=.22),h.needsUpdate=!0,h}return r});t.material=Array.isArray(t.material)?o:o[0],t.userData._customPaintHex=e})}function Gn(s,e,t,n=Math.PI,i={}){const{customPaintHex:o,...r}=i;let a;return s==="lambo"?a=new Do(rn,{x:e,z:t,yaw:n,bodyColor:o||16764928,accentColor:58879,name:"Lamborghini Aventador SVJ",modelUrl:"./models/lambo.glb",modelRotationY:0,modelYOffset:0,modelSize:6.4,maxSpeed:73,boostSpeed:92,soundProfile:"v12",boostAudioUrl:"./audio/terzo.mp3",exhaustOffsets:[-.42,.42],exhaustYRatio:.24,exhaustZOffset:.05,boostScale:1,...r}):s==="hyper"?a=new Do(rn,{x:e,z:t,yaw:n,bodyColor:o||959977,accentColor:3718648,name:"Cyber Volt X",modelUrl:"./models/car3.glb",modelRotationY:0,modelYOffset:-.06,modelSize:6.7,wheelSpinAxis:"x",wheelSpinSign:-1,wheelSteerAxis:"y",wheelSteerSign:1,maxSpeed:125,boostSpeed:125,accelPower:68,boostPower:110,soundProfile:"volt",boostAudioUrl:null,exhaustOffsets:[-.52,.52],exhaustYRatio:.24,exhaustZOffset:.05,boostScale:1,...r}):s==="car4"?a=new Do(rn,{x:e,z:t,yaw:n,bodyColor:o||440020,accentColor:61695,name:"Plasma Phantom",modelUrl:"./models/car4.glb",modelRotationY:Math.PI,modelYOffset:0,modelSize:6.5,maxSpeed:120,boostSpeed:155,accelPower:68,boostPower:118,soundProfile:"plasma",boostAudioUrl:null,animateWheels:!1,exhaustOffsets:[-.46,.46],exhaustYRatio:.34,exhaustZOffset:.08,boostScale:1.35,...r}):s==="car5"?a=new Do(rn,{x:e,z:t,yaw:n,bodyColor:o||11032055,accentColor:15235577,name:"Quantum Eclipse",modelUrl:"./models/car5.glb",modelRotationY:0,modelYOffset:0,modelSize:6.5,maxSpeed:118,boostSpeed:148,accelPower:66,boostPower:112,soundProfile:"quantum",boostAudioUrl:null,exhaustOffsets:[-.46,.46],exhaustYRatio:.24,exhaustZOffset:.05,boostScale:1,useCustomBrakeBoxes:!0,...r}):s==="car6"?a=new Do(rn,{x:e,z:t,yaw:n,bodyColor:o||16007006,accentColor:16436245,name:"Nova Hyperion",modelUrl:"./models/car6.glb",modelRotationY:Math.PI,modelYOffset:0,modelSize:6.8,maxSpeed:135,boostSpeed:165,accelPower:74,boostPower:125,soundProfile:"hyperion",boostAudioUrl:null,animateWheels:!1,exhaustOffsets:[0],exhaustYRatio:.3,exhaustZOffset:.08,boostScale:1.75,...r}):s==="tank"?a=new Lb(rn,{x:e,z:t,yaw:n}):a=new Do(rn,{x:e,z:t,yaw:n,bodyColor:o||14753096,accentColor:16760331,name:"Apex Viper GT",modelUrl:"./models/car2.glb",modelRotationY:0,modelYOffset:0,modelSize:6.4,maxSpeed:82,boostSpeed:102,soundProfile:"viper",boostAudioUrl:null,exhaustOffsets:[-.44,.44],exhaustYRatio:.24,exhaustZOffset:.05,boostScale:1,...r}),a.root.rotation.order="YXZ",o!=null&&(a.customPaintHex=o,Qd(a.root,o)),ro(a.root.position,a.isTank?3.5:2.1,me.colliders),ln.push(a),a}Gn("car6",56.5,42,Math.PI,{name:"Nova Hyperion"});const xp=me.raceGaragePos||new w(-516,.16,78),kb=me.raceGarageYaw!==void 0?me.raceGarageYaw:-Math.PI/2;Gn("car2",xp.x,xp.z,kb,{name:"Apex Viper GT (Grand Prix)",isRaceStarter:!0});Gn("car2",-28,-522,0,{name:"Apex Viper GT",isDeliveryStarter:!0});Gn("hyper",-14,-522,0,{name:"Cyber Volt X",isDeliveryStarter:!0});Gn("lambo",0,-522,0,{name:"Lamborghini Aventador SVJ",isDeliveryStarter:!0});Gn("car5",14,-522,0,{name:"Quantum Eclipse",isDeliveryStarter:!0});Gn("car6",28,-522,0,{name:"Nova Hyperion",isDeliveryStarter:!0});const _p=me.airportHangarBays||[{x:548,z:-315,yaw:Math.PI/2},{x:548,z:-240,yaw:Math.PI/2},{x:548,z:-165,yaw:Math.PI/2},{x:548,z:-90,yaw:Math.PI/2}],Gb=[{name:"Starter Prop Plane",modelUrl:"./models/starterplane.glb",modelSize:23,modelRotationY:Math.PI,exhaustSpread:.9,exhaustHeightRatio:.34,soundProfile:"prop_plane",maxSpeed:315,boostSpeed:380},{name:"Raptor Fighter Jet",modelUrl:"./models/fighterjet.glb",modelSize:28,modelRotationY:0,exhaustSpread:1.05,exhaustHeightRatio:.34,soundProfile:"jet",maxSpeed:345,boostSpeed:415},{name:"Valkyrie Jet Mk-II",modelUrl:"./models/fighterjet2.glb",modelSize:30,modelRotationY:Math.PI,exhaustSpread:1,exhaustHeightRatio:.34,soundProfile:"valkyrie_jet",maxSpeed:375,boostSpeed:445},{name:"Apex Stealth Jet",modelUrl:"./models/fighterjet3.glb",modelSize:32,modelRotationY:Math.PI/2,exhaustSpread:1.15,exhaustHeightRatio:.32,soundProfile:"stealth_jet",maxSpeed:410,boostSpeed:480}];Gb.forEach((s,e)=>{const t=_p[e]||_p[0],n=new Is(rn,{x:t.x,z:t.z,yaw:t.yaw,type:"plane",name:s.name,modelUrl:s.modelUrl,modelSize:s.modelSize,modelRotationY:s.modelRotationY,exhaustSpread:s.exhaustSpread,exhaustHeightRatio:s.exhaustHeightRatio,soundProfile:s.soundProfile,maxSpeed:s.maxSpeed,boostSpeed:s.boostSpeed});n.hangarBayIndex=e,ln.push(n)});const vp=me.airportHelipadPos||{x:565,z:245};ln.push(new Is(rn,{x:vp.x,z:vp.z,yaw:Math.PI/2,type:"heli",name:"Neon Vice Chopper"}),new zm(rn,{x:24,z:540,yaw:Math.PI/2,type:"steamer"}));me.rooftopHelipads&&me.rooftopHelipads.forEach((s,e)=>{const t=new Is(rn,{x:s.roofPos.x,z:s.roofPos.z,yaw:e*Math.PI/2,type:"heli"});t.root.position.y=s.roofPos.y,t.homeRoofY=s.roofPos.y,ln.push(t)});function Hb({modelUrl:s,modelRotationY:e=0,modelSize:t=6.6,paintHex:n}){const i=new Je;return km.load(s,o=>{const r=o.scene;r.updateMatrixWorld(!0);const a=[];r.traverse(f=>{if(!f.isMesh)return;const p=f.name.toLowerCase(),g=new Yt().setFromObject(f).getSize(new w);if(g.y<Math.max(g.x,g.z)*.035&&(g.x>1.2||g.z>1.2)||p.includes("floor")||p.includes("ground")||p.includes("shadow")||p.includes("plane")||p.includes("base")){f.visible=!1;return}f.castShadow=!1,f.receiveShadow=!Gs,a.push(f)});const l=new Yt;a.forEach(f=>l.expandByObject(f));const c=l.getSize(new w);r.scale.setScalar(t/(Math.max(c.x,c.y,c.z)||1)),r.updateMatrixWorld(!0);const h=new Yt;a.forEach(f=>h.expandByObject(f));const u=h.getCenter(new w);r.position.set(-u.x,-h.min.y,-u.z),Qd(r,n);const d=new Je;d.rotation.y=e,d.add(r),i.add(d)}),i}let V=null,sc=!1,so=0,Zn=!1,ss=0,Bo=0,Ko=[];const Vb=me.raceTrackCurve.getLength(),Hm=new w(0,1,0);let us=!1,Go=0,Mp=!1,Hn=!1,kn=0,ds="drive",os=0;const $o=new Set;let Gi=!1,pi=0,Cs=0;const Ds={raceDone:!1,planeDone:!1,deliveryDone:!1,islandDone:!1},ar=document.getElementById("top-right"),ga=document.createElement("div");ga.className="hud-chip";ga.style.cssText="border-color:rgba(148,163,184,0.45);color:#cbd5e1;font-size:11px;";ga.textContent="FPS: -- | DC: --";ar.appendChild(ga);const xa=document.createElement("div");xa.className="hud-chip";xa.style.cssText="border-color:#22c55e;color:#22c55e;font-weight:bold;";xa.textContent="CASH: $0";ar.appendChild(xa);function Ho(s){so+=s,xa.textContent=`CASH: $${so.toLocaleString()}`}const _a=document.createElement("button");_a.className="hud-chip";_a.style.cssText="cursor:pointer;pointer-events:auto;border-color:#ffbe0b;color:#ffbe0b;background:rgba(15,23,42,0.85);font-weight:bold;";_a.textContent="MISSIONS [M]";ar.appendChild(_a);const lr=document.createElement("div");lr.className="hud-chip";lr.style.borderColor="rgba(56, 189, 248, 0.5)";lr.style.color="#38bdf8";lr.textContent=`WORLD: ${me.getThemeName()} [L]`;ar.appendChild(lr);const va=document.createElement("button");va.className="hud-chip";va.style.cssText="cursor:pointer;pointer-events:auto;border-color:#e879f9;color:#e879f9;background:rgba(15,23,42,0.85);font-weight:bold;";va.textContent="HELP / CHEATS [H]";ar.appendChild(va);const on=document.createElement("div");on.className="hud-chip";on.style.cssText="display:none;border-color:#22c55e;color:#22c55e;font-weight:bold;";ar.appendChild(on);const Vo=document.createElement("div");Vo.style.cssText="display:none;position:fixed;top:140px;left:50%;transform:translateX(-50%);padding:12px 26px;border-radius:12px;background:rgba(15,23,42,0.92);border:2px solid #22c55e;color:#f8fafc;font:bold 15px/1.4 monospace;text-align:center;box-shadow:0 0 24px rgba(34,197,94,0.45);pointer-events:none;z-index:1001;max-width:90vw;";document.body.appendChild(Vo);function Sn(s,e="",t="#22c55e"){Vo.style.display=s?"block":"none",s&&(Vo.style.borderColor=t,Vo.style.boxShadow=`0 0 22px ${t}66`,Vo.innerHTML=e)}const rs=document.createElement("div");rs.style.cssText="display:none;position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);font:900 76px monospace;color:#ffbe0b;text-shadow:0 0 28px #ff2a85;pointer-events:none;z-index:1002;";document.body.appendChild(rs);const Hs=document.createElement("div");Hs.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:480px;max-width:92vw;max-height:88vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #ffbe0b;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;";document.body.appendChild(Hs);function Wb(){const s=Ds.raceDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>':Zn?'<span style="color:#ff2a85;font-weight:bold;">RACING...</span>':'<span style="color:#ffbe0b;font-weight:bold;">READY</span>',e=Ds.planeDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>':us?`<span style="color:#00f0ff;font-weight:bold;">IN PROGRESS (${Go}/10)</span>`:'<span style="color:#ffbe0b;font-weight:bold;">READY</span>',t=Ds.deliveryDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$6,000)</span>':Hn?`<span style="color:#22c55e;font-weight:bold;">CAR ${kn+1}/3</span>`:'<span style="color:#ffbe0b;font-weight:bold;">READY</span>',n=Ds.islandDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$7,500)</span>':Gi?`<span style="color:#38bdf8;font-weight:bold;">ISLAND ${pi+1}/5</span>`:'<span style="color:#ffbe0b;font-weight:bold;">READY</span>';Hs.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:#ffbe0b;font-size:17px;font-weight:bold;">
      <span>CITY MISSIONS • CASH: $${so.toLocaleString()}</span>
      <button id="close-missions" style="background:none;border:1px solid #ffbe0b;color:#ffbe0b;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #ff2a85;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#ff2a85;">MISSION 1: GRAND PRIX STADIUM</b>${s}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Enter the Racetrack in any car (or grab Apex Viper GT from Paddock Garage) and press <b>[E]</b> anywhere in the track!</div>
      <button id="start-m1-btn" style="background:#ff2a85;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${Zn?"STOP RACE":"TELEPORT TO PADDOCK GARAGE"}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #00f0ff;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#00f0ff;">MISSION 2: SKY RING MASTER (AIRPORT)</b>${e}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Pick any 1500+ KM/H jet inside the 4-Bay Airport Hangars, taxi onto Runway 01, and fly through all 10 sky loops!</div>
      <button id="go-airport-btn" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">TELEPORT TO AIRPORT HANGARS</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #22c55e;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#22c55e;">MISSION 3: 3-CAR AUTO DEPOT DELIVERY</b>${t}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Deliver 3 supercars: <b>Car 1 → Emerald Parking</b>, then grab a parked car for <b>Airport Sky-Deck</b> & <b>Magenta VIP Tower</b>!</div>
      <button id="go-north-btn" style="background:#22c55e;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${Hn?"STOP DELIVERY":"TELEPORT TO NORTH AUTO DEPOT"}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #38bdf8;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#38bdf8;">MISSION 4: 5-ISLAND PARCEL DELIVERY</b>${n}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Board the Steamer at South Pier and <b>STOP</b> inside the glowing island drop zone for 5 seconds at each island!</div>
      <button id="go-south-btn" style="background:#38bdf8;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${Gi?"STOP ISLAND DELIVERY":"TELEPORT TO SOUTH PIER"}</button>
    </div>
    <div style="margin-top:12px;color:#94a3b8;text-align:center;">Press [M] or [ESC] to close</div>
  `,document.getElementById("close-missions").addEventListener("click",Kn),document.getElementById("start-m1-btn").addEventListener("click",()=>{if(Kn(),Zn)nr("RACE STOPPED");else{const i=V?V.root.position:dt.root.position,o=me.raceGaragePos||new w(-516,.16,78);i.set(o.x-16,.09,o.z),lt("AT PADDOCK GARAGE! ENTER RACE CAR [F] OR PRESS [E] TO START")}}),document.getElementById("go-airport-btn").addEventListener("click",()=>{(V?V.root.position:dt.root.position).set(604,.09,-165),Kn(),lt("AT AIRPORT HANGARS! BOARD ANY PLANE [F]")}),document.getElementById("go-north-btn").addEventListener("click",()=>{Kn(),Hn?Ma("CARGO DELIVERY CANCELLED"):((V?V.root.position:dt.root.position).set(me.northStartPos.x,.09,me.northStartPos.z-12),lt("AT NORTH AUTO DEPOT! ENTER ANY CAR [F] OR PRESS [E] TO START"))}),document.getElementById("go-south-btn").addEventListener("click",()=>{Kn(),Gi?ya("ISLAND DELIVERY CANCELLED"):((V?V.root.position:dt.root.position).set(22,.25,530),lt("AT SOUTH PIER! PRESS [F] TO BOARD STEAMER & START MISSION 4"))})}const zs=document.createElement("div");zs.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:440px;max-width:92vw;max-height:86vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #facc15;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;";document.body.appendChild(zs);function Xb(){zs.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:#facc15;font-size:17px;font-weight:bold;">
      <span>HQ DEALERSHIP • CASH: $${so.toLocaleString()}</span>
      <button id="close-garage" style="background:none;border:1px solid #facc15;color:#facc15;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Apex Viper GT</b><br><span style="color:#94a3b8;">Twin-Turbo V10 • $2,000</span></div>
      <button class="buy-btn" data-car="car2" data-cost="2000" style="background:#e11d48;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Lamborghini Aventador SVJ</b><br><span style="color:#94a3b8;">V12 Supercar • $3,000</span></div>
      <button class="buy-btn" data-car="lambo" data-cost="3000" style="background:#facc15;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Cyber Volt X</b><br><span style="color:#94a3b8;">Dual-Motor EV Hypercar • $6,000</span></div>
      <button class="buy-btn" data-car="hyper" data-cost="6000" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Plasma Phantom</b><br><span style="color:#94a3b8;">Plasma Octave Engine • $7,500</span></div>
      <button class="buy-btn" data-car="car4" data-cost="7500" style="background:#06b6d4;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Quantum Eclipse</b><br><span style="color:#94a3b8;">Sci-Fi Grav Turbine • $9,000</span></div>
      <button class="buy-btn" data-car="car5" data-cost="9000" style="background:#a855f7;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Nova Hyperion</b><br><span style="color:#94a3b8;">Dark-Matter Sub-Bass • $12,000</span></div>
      <button class="buy-btn" data-car="car6" data-cost="12000" style="background:#f43f5e;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;">
      <div><b>Beast Tank</b><br><span style="color:#94a3b8;">Destroys Buildings & Cars • $10,000</span></div>
      <button class="buy-btn" data-car="tank" data-cost="10000" style="background:#ff2a85;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
  `,document.getElementById("close-garage").addEventListener("click",Kn),zs.querySelectorAll(".buy-btn").forEach(s=>{s.addEventListener("click",()=>{const e=Number(s.dataset.cost),t=s.dataset.car;if(so<e){lt(`NEED $${e.toLocaleString()} (YOU HAVE $${so.toLocaleString()}) — COMPLETE MISSIONS!`);return}Ho(-e);const n=[{x:48,z:42,yaw:Math.PI},{x:65,z:42,yaw:Math.PI},{x:40,z:42,yaw:Math.PI},{x:73,z:42,yaw:Math.PI},{x:88,z:24,yaw:-Math.PI/2},{x:88,z:36,yaw:-Math.PI/2},{x:88,z:48,yaw:-Math.PI/2},{x:88,z:60,yaw:-Math.PI/2},{x:88,z:72,yaw:-Math.PI/2},{x:24,z:24,yaw:Math.PI/2},{x:24,z:36,yaw:Math.PI/2}],i=n.find(o=>!ln.some(r=>Math.hypot(r.root.position.x-o.x,r.root.position.z-o.z)<4.8))||n[0];Gn(t,i.x,i.z,i.yaw),cn.playDoorChime(),Kn(),lt("PURCHASED! DELIVERED TO OPEN HQ PARKING BAY")})})}const lo=document.createElement("div");lo.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:490px;max-width:92vw;max-height:84vh;padding:20px;border-radius:16px;background:linear-gradient(160deg,rgba(10,16,32,0.97),rgba(15,23,42,0.97));border:2px solid #00f0ff;box-shadow:0 0 36px rgba(0,240,255,0.28);color:#f8fafc;font:13px/1.4 monospace;z-index:1000;pointer-events:auto;";const Yb=[["SHIP","Spawn 1000 KM/H Giant Mega Ship in South Ocean"],["BEAST","Spawn Beast Tank (Space=Shell, Shift+Space=Big)"],["LAMBO","Spawn Lamborghini Aventador SVJ"],["APEXVIPERGT","Spawn Apex Viper GT"],["CYBERVOLTX","Spawn Cyber Volt X"],["PLASMAPHANTOM","Spawn Plasma Phantom"],["QUANTUMECLIPSE","Spawn Quantum Eclipse"],["NOVAHYPERION","Spawn Nova Hyperion"],["STARTERPLANE","Spawn Starter Prop Plane (1500+ KM/H)"],["FIGHTERJET1","Spawn Raptor Fighter Jet (1650+ KM/H)"],["FIGHTERJET2","Spawn Valkyrie Jet Mk-II (1800+ KM/H)"],["FIGHTERJET3","Spawn Apex Stealth Jet (1960+ KM/H)"],["HELI","Spawn Neon Vice Chopper"],["ROCKET","Toggle Player Jetpack (Hold Space on foot)"],["TURBO","800 KM/H Overdrive on current car"],["MONEY","Add +$10,000 Cash"],["GARAGE","Open HQ Car Dealership Shop"],["HQ","Teleport to Grand HQ Courtyard"],["TRACK","Teleport to Grand Prix Racetrack"],["AIRPORT","Teleport to International Airport Hangars"],["CARGO","Teleport to North Auto Depot"],["BAY","Teleport to South Marina Pier"],["MOON","Toggle Low Gravity"],["GIANT","Giant Car Mode"],["TINY","Tiny Car Mode"],["SNOW","Toggle Snowfall Weather"],["RAIN","Toggle Rainstorm Weather"],["FLIP","Flip Current Vehicle Upright"],["CLEAR","Clear Nearby Traffic"]],qb=Yb.map(([s,e])=>`
  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 10px;border-radius:8px;background:rgba(30,41,59,0.72);border:1px solid rgba(56,189,248,0.18);">
    <span style="padding:2px 8px;border-radius:6px;background:rgba(0,240,255,0.14);border:1px solid rgba(0,240,255,0.45);color:#00f0ff;font-weight:bold;white-space:nowrap;">${s}</span>
    <span style="color:#cbd5e1;text-align:right;font-size:12px;">${e}</span>
  </div>
`).join("");lo.innerHTML=`
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid rgba(0,240,255,0.28);">
    <div>
      <div style="color:#00f0ff;font-size:16px;font-weight:bold;letter-spacing:0.5px;">CHEAT CODES</div>
      <div style="color:#94a3b8;font-size:11px;">Type any code directly on your keyboard while open</div>
    </div>
    <button id="close-cheats" style="background:rgba(239,68,68,0.15);border:1px solid #ef4444;color:#fca5a5;cursor:pointer;padding:4px 10px;border-radius:8px;font-weight:bold;">X</button>
  </div>
  <div style="display:flex;flex-direction:column;gap:6px;max-height:48vh;overflow-y:auto;padding-right:6px;">
    ${qb}
  </div>
  <div id="cheat-typing" style="margin-top:12px;padding:8px 12px;border-radius:8px;background:rgba(0,240,255,0.14);border:1px solid rgba(0,240,255,0.4);color:#00f0ff;font-weight:bold;letter-spacing:1px;">TYPING: _</div>
  <div style="margin-top:8px;color:#94a3b8;font-size:11px;text-align:center;">[ESC] Close • [SPACE] Force Brake • [M] Missions • [B] HQ Garage • [L] World</div>
`;document.body.appendChild(lo);const Il=document.getElementById("cheat-typing"),ai={};let zt="";function Vm(){return lo.style.display==="block"}function Wm(){return lo.style.display==="block"||Hs.style.display==="block"||zs.style.display==="block"}function Kn(){lo.style.display="none",Hs.style.display="none",zs.style.display="none",zt="",Il.textContent="TYPING: _"}function Xm(){Kn(),lo.style.display="block";for(const s in ai)ai[s]=!1;document.pointerLockElement&&document.exitPointerLock()}function Ym(){Kn(),Wb(),Hs.style.display="block";for(const s in ai)ai[s]=!1;document.pointerLockElement&&document.exitPointerLock()}function yp(){Kn(),Xb(),zs.style.display="block";for(const s in ai)ai[s]=!1;document.pointerLockElement&&document.exitPointerLock()}va.addEventListener("click",()=>Vm()?Kn():Xm());document.getElementById("close-cheats").addEventListener("click",Kn);_a.addEventListener("click",()=>Hs.style.display==="block"?Kn():Ym());const ta=document.createElement("div");ta.style.cssText="position:fixed;top:90px;left:50%;transform:translateX(-50%);padding:10px 22px;border-radius:999px;background:rgba(15,23,42,0.92);border:1px solid #00f0ff;color:#00f0ff;font:bold 14px monospace;opacity:0;transition:opacity 0.25s;pointer-events:none;z-index:1001;";document.body.appendChild(ta);let Sp=null;function lt(s){ta.textContent=s,ta.style.opacity="1",clearTimeout(Sp),Sp=setTimeout(()=>{ta.style.opacity="0"},3e3)}function Ui(s,e){return!!(e&&s.x>=e.minX&&s.x<=e.maxX&&s.z>=e.minZ&&s.z<=e.maxZ)}function Eh(s,e,t=20){return!e||!s?!1:s.x>=e.minX-t&&s.x<=e.maxX+t&&s.z>=e.minZ-t&&s.z<=e.maxZ+t}function Zb(){if(!V||V.isAircraft||V.isTank||V.isWatercraft){lt("PICK A CAR FROM THE PADDOCK GARAGE [F] FIRST!");return}Ma(),ya(),Zn=!0,ss=3.2,Bo=0,me.raceGate.visible=!0,me.raceGate.position.copy(me.raceCheckpoints[0].pos),me.raceGate.rotation.y=me.raceCheckpoints[0].yaw;const s=me.raceTrackCurve.getTangentAt(0).normalize(),e=new w().crossVectors(s,Hm).normalize();V.root.position.copy(me.raceStartPos).addScaledVector(e,12),V.yaw=me.raceStartYaw,V.speed=0,dn=me.raceStartYaw,Ko.forEach(n=>rn.remove(n.mesh)),Ko=[],[{name:"Cyber Volt X",modelUrl:"./models/car3.glb",modelRotationY:0,modelSize:6.7,paintHex:61695,lane:-12,speed:78},{name:"Quantum Eclipse",modelUrl:"./models/car5.glb",modelRotationY:0,modelSize:6.5,paintHex:11032055,lane:-4,speed:85},{name:"Nova Hyperion",modelUrl:"./models/car6.glb",modelRotationY:Math.PI,modelSize:6.8,paintHex:16722565,lane:4,speed:82}].forEach(n=>{const i=Hb(n),o=me.raceTrackCurve.getPointAt(0);i.position.copy(o).addScaledVector(e,n.lane),i.position.y=.09,i.rotation.y=me.raceStartYaw,rn.add(i),Ko.push({mesh:i,t:0,lane:n.lane,speed:n.speed})}),on.style.display="block",on.textContent=`RACE CP: 0 / ${me.raceCheckpoints.length}`,cn.playDoorChime()}function nr(s){Zn=!1,ss=0,rs.style.display="none",me.raceGate.visible=!1,Ko.forEach(e=>rn.remove(e.mesh)),Ko=[],!us&&!Hn&&!Gi&&(on.style.display="none"),s&&lt(s)}function Kb(s=null){nr(),Ma(),ya(),us=!0,Go=0,me.resetPlaneRings(),me.setAirportTaxiTrail&&me.setAirportTaxiTrail(!0,s??3),on.style.display="block",on.textContent="SKY RINGS: 0 / 10"}function qm(){if(!V||V.isAircraft||V.isTank||V.isWatercraft){const s=ln.find(e=>e.isDeliveryStarter&&!$o.has(e)&&e.name.includes("Lamborghini"))||ln.find(e=>e.isDeliveryStarter&&!$o.has(e));if(s&&Ui(dt.root.position,me.northCargoZone))Ll(s,!1);else{lt("ENTER A CAR AT NORTH AUTO DEPOT TO START DELIVERY!");return}}nr(),ya(),$o.clear(),Hn=!0,kn=0,ds="drive",os=0,V.root.position.set(0,.09,-504),V.yaw=0,V.speed=0,dn=0,me.setDeliveryStageMarker(0,!0),on.style.display="block",on.textContent="CAR 1/3: PARK AT EMERALD LEVEL 1",cn.playDoorChime(),lt("FOLLOW THE TRAIL & PARK THE CAR IN EMERALD GRAND PARKING (LEVEL 1)!")}function Ma(s){Hn=!1,kn=0,ds="drive",os=0,$o.clear(),me.setDeliveryStageMarker(-1),Sn(!1),!Zn&&!us&&!Gi&&(on.style.display="none"),s&&lt(s)}function $b(){nr(),Ma(),Gi=!0,pi=0,Cs=0,Rn.setIslandTarget(0),on.style.display="block",on.textContent=`ISLAND 1/5: ${Rn.islands[0].name}`,cn.playDoorChime(),lt("MISSION 4 STARTED! FOLLOW THE MAP & STOP AT EACH ISLAND TO DROP PACKAGE!")}function ya(s){Gi=!1,pi=0,Cs=0,Rn.setIslandTarget(-1),Sn(!1),!Zn&&!us&&!Hn&&(on.style.display="none"),s&&lt(s)}let dn=Math.PI,Ls=.2,Wr=10,Sd=0;const bl=new w,ns=new w;let bp=!1;const io=new w,Tp=new w;window.addEventListener("keydown",s=>{if(sc){if(Hs.style.display==="block"||zs.style.display==="block"){(s.code==="Escape"||s.code==="KeyM"||s.code==="KeyB")&&Kn();return}if(Vm()){if(s.code==="Escape"){Kn();return}if(s.code==="Space"){s.preventDefault();return}if(s.code==="Backspace"){zt=zt.slice(0,-1),Il.textContent=`TYPING: ${zt||"_"}`;return}if(s.key&&/^[a-zA-Z0-9]$/.test(s.key)&&!s.repeat){zt=(zt+s.key.toUpperCase()).slice(-24),Il.textContent=`TYPING: ${zt}`;const e=V?V.root.position:dt.root.position,t=e.x+Math.sin(dn)*14,n=e.z+Math.cos(dn)*14;let i=!0;if(zt.endsWith("SHIP")){const o=e.z>480?e.x+18:0,r=e.z>480?e.z:620;ln.push(new zm(rn,{x:o,z:r,yaw:0,type:"ship"})),lt("CHEAT: GIANT MEGA SHIP SPAWNED IN SOUTH OCEAN!")}else if(zt.endsWith("BEAST"))Gn("tank",t,n,dn),lt("CHEAT: BEAST TANK SPAWNED IN FRONT OF YOU!");else if(zt.endsWith("LAMBO"))Gn("lambo",t,n,dn),lt("CHEAT: LAMBORGHINI AVENTADOR SVJ SPAWNED!");else if(zt.endsWith("APEXVIPERGT"))Gn("car2",t,n,dn),lt("CHEAT: APEX VIPER GT SPAWNED!");else if(zt.endsWith("CYBERVOLTX"))Gn("hyper",t,n,dn),lt("CHEAT: CYBER VOLT X SPAWNED!");else if(zt.endsWith("PLASMAPHANTOM"))Gn("car4",t,n,dn),lt("CHEAT: PLASMA PHANTOM SPAWNED!");else if(zt.endsWith("QUANTUMECLIPSE"))Gn("car5",t,n,dn),lt("CHEAT: QUANTUM ECLIPSE SPAWNED!");else if(zt.endsWith("NOVAHYPERION"))Gn("car6",t,n,dn),lt("CHEAT: NOVA HYPERION SPAWNED!");else if(zt.endsWith("STARTERPLANE"))ln.push(new Is(rn,{x:t,z:n,yaw:dn,type:"plane",name:"Starter Prop Plane",modelUrl:"./models/starterplane.glb",modelSize:23,modelRotationY:0,exhaustSpread:.9,exhaustHeightRatio:.34,soundProfile:"prop_plane",maxSpeed:315,boostSpeed:380})),lt("CHEAT: STARTER PROP PLANE SPAWNED (1500+ KM/H)!");else if(zt.endsWith("FIGHTERJET3"))ln.push(new Is(rn,{x:t,z:n,yaw:dn,type:"plane",name:"Apex Stealth Jet",modelUrl:"./models/fighterjet3.glb",modelSize:32,modelRotationY:Math.PI/2,exhaustSpread:1.15,exhaustHeightRatio:.32,soundProfile:"stealth_jet",maxSpeed:410,boostSpeed:480})),lt("CHEAT: APEX STEALTH JET SPAWNED (1960+ KM/H)!");else if(zt.endsWith("FIGHTERJET2"))ln.push(new Is(rn,{x:t,z:n,yaw:dn,type:"plane",name:"Valkyrie Jet Mk-II",modelUrl:"./models/fighterjet2.glb",modelSize:30,modelRotationY:Math.PI,exhaustSpread:1,exhaustHeightRatio:.34,soundProfile:"valkyrie_jet",maxSpeed:375,boostSpeed:445})),lt("CHEAT: VALKYRIE JET MK-II SPAWNED (1800+ KM/H)!");else if(zt.endsWith("FIGHTERJET1")||zt.endsWith("PLANE"))ln.push(new Is(rn,{x:t,z:n,yaw:dn,type:"plane",name:"Raptor Fighter Jet",modelUrl:"./models/fighterjet.glb",modelSize:28,modelRotationY:0,exhaustSpread:1.05,exhaustHeightRatio:.34,soundProfile:"jet",maxSpeed:345,boostSpeed:415})),lt("CHEAT: RAPTOR FIGHTER JET SPAWNED (1650+ KM/H)!");else if(zt.endsWith("TRACK")){const o=me.raceGaragePos||new w(-516,.16,78);e.set(o.x-16,.09,o.z),lt("AT GRAND PRIX PADDOCK GARAGE! ENTER RACE CAR [F]")}else if(zt.endsWith("CARGO"))e.set(me.northStartPos.x,.09,me.northStartPos.z-12),lt("AT NORTH AUTO DEPOT! ENTER A CAR [F] OR PRESS [E] TO START");else if(zt.endsWith("BAY"))e.set(22,.25,530),lt("AT SOUTH PIER! BOARD STEAMER [F] OR TYPE SHIP");else if(zt.endsWith("GARAGE"))yp();else if(zt.endsWith("AIRPORT"))e.set(604,.09,-165),lt("AT AIRPORT HANGARS! BOARD ANY PLANE [F]");else if(zt.endsWith("HELI"))ln.push(new Is(rn,{x:t,z:n,yaw:dn,type:"heli"})),lt("CHEAT: NEON VICE CHOPPER SPAWNED! PRESS [F] TO FLY");else if(zt.endsWith("ROCKET"))gp=!!dt.toggleJetpack(),dt.root.traverse(o=>{o.isLight&&(o.visible=!1),o.isMesh&&(o.castShadow=!1)}),lt(gp?"CHEAT: ROCKET JETPACK ON (HOLD SPACE)":"CHEAT: ROCKET JETPACK OFF");else if(zt.endsWith("TURBO")&&V)V.isAircraft||V.isTank||V.isWatercraft?lt("TURBO CHEAT ONLY APPLIES TO CARS!"):(V.maxSpeed=165,V.boostSpeed=165,lt("CHEAT: 800 KM/H TURBO OVERDRIVE!"));else if(zt.endsWith("MONEY"))Ho(1e4),lt(`CHEAT: +$10,000 (TOTAL: $${so.toLocaleString()})`);else if(zt.endsWith("MOON"))dt.gravity=dt.gravity<15?22:9,lt(dt.gravity<15?"CHEAT: MOON GRAVITY ON":"CHEAT: NORMAL GRAVITY");else if(zt.endsWith("GIANT")&&V)V.root.scale.setScalar(1.8),lt("CHEAT: GIANT CAR MODE!");else if(zt.endsWith("TINY")&&V)V.root.scale.setScalar(.55),lt("CHEAT: TINY CAR MODE!");else if(zt.endsWith("SNOW")){const o=me.toggleSnow();lt(o?"CHEAT: SNOWFALL ON":"CHEAT: SNOWFALL OFF")}else if(zt.endsWith("RAIN")){const o=me.toggleRain();lt(o?"CHEAT: RAINSTORM ON":"CHEAT: RAINSTORM OFF")}else zt.endsWith("FLIP")&&V?(V.root.rotation.set(0,V.yaw,0),V.root.position.y=Math.max(.2,me.getSurfaceHeight(V.root.position.x,V.root.position.z,V.root.position.y)),lt("CHEAT: VEHICLE FLIPPED UPRIGHT")):zt.endsWith("HQ")?(e.set(me.hqStartPos.x,.16,me.hqStartPos.z),lt("CHEAT: TELEPORTED TO GRAND HQ COURTYARD")):zt.endsWith("CLEAR")?(me.trafficCars.forEach(o=>{o.mesh.position.distanceTo(e)<80&&(o.axis==="x"?o.mesh.position.x=-o.limit:o.mesh.position.z=-o.limit)}),lt("CHEAT: NEARBY TRAFFIC CLEARED")):i=!1;i&&(cn.playDoorChime(),zt="",Il.textContent="TYPING: _")}return}if(ai[s.code]=!0,s.code==="KeyM"&&!s.repeat){Ym();return}if(s.code==="KeyH"&&!s.repeat){Xm();return}if(s.code==="KeyB"&&!s.repeat){!V&&dt.root.position.distanceTo(me.garagePos)<11?yp():lt("WALK ONTO THE GOLD HQ DEALERSHIP PAD [HQ] TO BUY CARS");return}if(s.code==="KeyE"&&!s.repeat){const e=V?V.root.position:dt.root.position;if(!V&&me.rooftopHelipads){for(const t of me.rooftopHelipads)if(dt.root.position.distanceTo(t.elevPos)<5.5){dt.root.position.set(t.roofPos.x+4,t.roofPos.y,t.roofPos.z+3),dt.vy=0,cn.playDoorChime(),lt(`ROOFTOP HELIPAD: ${t.name} — PRESS [F] TO STEAL CHOPPER`);return}}if(!Hn&&Ui(e,me.northCargoZone)){qm();return}if(!Zn&&Ui(e,Pl)){V&&!V.isAircraft&&!V.isTank&&!V.isWatercraft?Zb():lt("PICK A CAR FROM THE PADDOCK GARAGE [F] TO START THE RACE!");return}}if((s.code==="KeyL"||s.key.toLowerCase()==="l")&&!s.repeat){dt.root.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),lr.textContent=`WORLD: ${me.cycleTheme()} [L]`,ni.shadowMap.enabled&&(ni.shadowMap.needsUpdate=!0);return}if(s.code==="KeyF"&&!s.repeat&&bd(),s.code==="KeyG"&&V&&cn.playHorn(),s.code==="KeyR"&&!s.repeat){const e=cn.toggleRadio();document.getElementById("radio-badge").textContent=e?"RADIO: NEON FM [R]":"RADIO: OFF [R]"}s.code==="BracketLeft"&&cn.adjustRadioVolume(-.1),s.code==="BracketRight"&&cn.adjustRadioVolume(.1)}});window.addEventListener("keyup",s=>{ai[s.code]=!1});window.addEventListener("blur",()=>{for(const s in ai)ai[s]=!1});window.addEventListener("mousemove",s=>{document.pointerLockElement===Zo&&(dn-=s.movementX*.0026,Ls=pt.clamp(Ls+s.movementY*.002,.06,.48),Sd=0)});Zo.addEventListener("click",()=>{sc&&!Gs&&!Wm()&&document.pointerLockElement!==Zo&&Zo.requestPointerLock()});const Wt={startScreen:document.getElementById("start-screen"),hud:document.getElementById("hud"),modeBadge:document.getElementById("mode-badge"),prompt:document.getElementById("interact-prompt"),speedo:document.getElementById("speedo"),speedNum:document.getElementById("speed-num"),nitroFill:document.getElementById("nitro-fill"),minimap:document.getElementById("minimap")},K=Wt.minimap.getContext("2d");document.getElementById("btn-start").addEventListener("click",()=>{cn.init(),ln.forEach(s=>cn.preloadBoostSample(s.boostAudioUrl)),sc=!0,Wt.startScreen.classList.add("hidden"),Wt.hud.classList.remove("hidden"),Gs||Zo.requestPointerLock()});function Zm(){let s=null,e=1/0;for(const t of ln){const n=t.isWatercraft&&t.type==="ship"?28:t.isWatercraft?18:t.isAircraft&&t.type==="plane"?22:8.5,i=dt.root.position.distanceTo(t.root.position);i<n&&i<e&&(e=i,s={type:"fleet",target:t,name:t.name})}if(me.trafficCars)for(const t of me.trafficCars){if(t.isStolen||t.isDestroyed)continue;const n=dt.root.position.distanceTo(t.mesh.position);n<8.5&&n<e&&(e=n,s={type:"traffic",target:t,name:t.name})}if(me.parkedCars)for(const t of me.parkedCars){if(t.isStolen||Math.abs(dt.root.position.y-t.y)>3.5)continue;const n=Math.hypot(dt.root.position.x-t.x,dt.root.position.z-t.z);n<7.5&&n<e&&(e=n,s={type:"parked",target:t,name:t.name})}return s}function Ll(s,e=!0){V=s,V.abandonedTimer=0,dt.setVisible(!1),cn.setInCar(!0),cn.playDoorChime(),dn=V.yaw,Ls=.2;const t=V.isAircraft?"FLYING":V.isWatercraft?"SAILING":"DRIVING";if(Wt.modeBadge.textContent=`${t}: ${V.name.toUpperCase()}`,Wt.speedo.classList.remove("hidden"),Wt.prompt.classList.add("hidden"),Hn&&ds==="pickup"&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&!$o.has(V)){ds="drive",os=0;const n=Ui(V.root.position,me.northCargoZone);me.setDeliveryStageMarker(kn,n);const i=me.deliveryStages[kn].name;lt(`CAR ${kn+1}/3 READY! FOLLOW TRAIL & PARK AT ${i}!`);return}e&&(V.isAircraft&&V.type==="plane"?Kb(V.hangarBayIndex):V.isRaceStarter&&!Zn?lt("PRESS [E] ANYWHERE IN THE RACETRACK TO START THE RACE!"):V.isDeliveryStarter&&!Hn?qm():V.isWatercraft&&!Gi&&$b())}function bd(){if(V){const s=V.isWatercraft&&V.type==="ship"?12:V.isAircraft&&V.type==="plane"?12.5:3.6,e=Math.max(.09,V.root.position.y),t=new w(V.root.position.x+Math.cos(V.yaw)*s,e,V.root.position.z-Math.sin(V.yaw)*s);if(V.isWatercraft){let n=!1;if(Math.hypot(V.root.position.x-24,V.root.position.z-530)<22)t.set(24,.24,533),n=!0;else if(Rn.islands)for(const i of Rn.islands){if(V.root.position.distanceTo(i.dockCenter)<24||V.root.position.distanceTo(i.dockPos)<22){t.set(i.dockCenter.x,1.18,i.dockCenter.z),n=!0;break}if(Math.hypot(V.root.position.x-i.center.x,V.root.position.z-i.center.z)<i.radius+14){const o=Math.atan2(V.root.position.x-i.center.x,V.root.position.z-i.center.z),r=i.center.x+Math.sin(o)*(i.radius*.85),a=i.center.z+Math.cos(o)*(i.radius*.85);t.set(r,Rn.getIslandSurfaceHeight(r,a)||2.95,a),n=!0;break}}if(!n&&Rn.getIslandSurfaceHeight){const i=Rn.getIslandSurfaceHeight(t.x,t.z);i!==null&&(t.y=i)}}else(ro(t.clone(),.9,me.colliders)||Rn.isWaterAt(t.x,t.z))&&(t.set(V.root.position.x-Math.cos(V.yaw)*s,e,V.root.position.z+Math.sin(V.yaw)*s),ro(t,.9,me.colliders));V.sourceTraffic&&Ui(V.root.position,me.hqZone)&&(V.savedInHQ||(V.savedInHQ=!0,lt(`${V.name.toUpperCase()} SAVED IN HQ GARAGE!`))),dt.root.position.copy(t),dt.vy=0,dt.setVisible(!0),V.abandonedTimer=0,V.isAircraft&&V.type==="plane"&&(us=!1,me.setPlaneRingsVisible(!1),me.setAirportTaxiTrail&&me.setAirportTaxiTrail(!1),on.style.display="none",Sn(!1)),V=null,cn.setInCar(!1),cn.playDoorChime(),Wt.modeBadge.textContent="ON FOOT",Wt.speedo.classList.add("hidden")}else{const s=Zm();if(!s)return;if(s.type==="traffic"){const e=s.target;e.isStolen=!0,e.returningToPath=!1,rn.remove(e.mesh);const t=Gn(e.carType||"car4",e.mesh.position.x,e.mesh.position.z,e.mesh.rotation.y,{name:e.name,sourceTraffic:e,customPaintHex:e.paintHex});Ll(t,!1)}else if(s.type==="parked"){const e=s.target;me.stealParkedCar(e);const t=Gn(e.carType||"car5",e.x,e.z,e.rotY,{name:e.name,customPaintHex:e.colorHex});t.root.position.set(e.x,e.y+.12,e.z),t.yaw=e.rotY,t.root.rotation.set(0,e.rotY,0),Ll(t,!1),lt(`STOLE PARKED ${e.name.toUpperCase()}!`)}else Ll(s.target,!0)}}function Jb(s,e,t){var I,R;const n=Wt.minimap.width,i=Wt.minimap.height,o=Math.min(n,i)/2-4,r=.21,a=e-Math.PI,l=Math.cos(a),c=Math.sin(a);K.clearRect(0,0,n,i),K.save(),K.beginPath(),K.arc(n/2,i/2,o,0,Math.PI*2),K.clip();const h=K.createRadialGradient(n/2,i/2,10,n/2,i/2,o);h.addColorStop(0,"#0a2540"),h.addColorStop(1,"#051526"),K.fillStyle=h,K.fillRect(0,0,n,i),K.translate(n/2,i/2),K.save(),K.rotate(a);const u=[[-446,-446,892,908,"#162033"],[-1302,-480,820,960,"#141c2e"],[482,-380,540,760,"#142230"],[-185,-718,370,248,"#182438"],[-14,460,28,100,"#1b283c"],[-484,-14,42,28,"#1b283c"],[444,-14,50,28,"#1b283c"],[-14,-470,28,28,"#1b283c"]];for(const[m,y,L,O,U]of u)K.fillStyle=U,K.fillRect((m-s.x)*r,(y-s.z)*r,L*r,O*r),K.strokeStyle="rgba(56, 189, 248, 0.25)",K.lineWidth=1,K.strokeRect((m-s.x)*r,(y-s.z)*r,L*r,O*r);if(Rn.islands)for(const m of Rn.islands){const y=(m.center.x-s.x)*r,L=(m.center.z-s.z)*r;Math.hypot(y,L)>o+24||(K.fillStyle="#334155",K.beginPath(),K.arc(y,L,m.radius*r,0,Math.PI*2),K.fill(),K.strokeStyle="rgba(148, 163, 184, 0.45)",K.lineWidth=1,K.stroke())}const d=8*me.blockStep;if(me.roadNetwork)for(const m of me.roadNetwork){if(K.strokeStyle=m.isBlvd?"rgba(226, 232, 240, 0.50)":"rgba(148, 163, 184, 0.18)",K.lineWidth=m.isBlvd?Math.max(2.6,m.width*r):Math.max(1.2,m.width*r*.75),K.beginPath(),m.axis==="z"){const y=(m.coord-s.x)*r;if(Math.abs(y)>o+40)continue;K.moveTo(y,(-d-s.z)*r),K.lineTo(y,(d-s.z)*r)}else{const y=(m.coord-s.z)*r;if(Math.abs(y)>o+40)continue;K.moveTo((-d-s.x)*r,y),K.lineTo((d-s.x)*r,y)}K.stroke()}if(K.strokeStyle="rgba(226, 232, 240, 0.55)",K.lineWidth=22*r,K.beginPath(),K.moveTo((444-s.x)*r,(0-s.z)*r),K.lineTo((675-s.x)*r,(0-s.z)*r),K.moveTo((-444-s.x)*r,(0-s.z)*r),K.lineTo((-564-s.x)*r,(0-s.z)*r),K.moveTo((0-s.x)*r,(-444-s.z)*r),K.lineTo((0-s.x)*r,(-524-s.z)*r),K.moveTo((0-s.x)*r,(444-s.z)*r),K.lineTo((0-s.x)*r,(560-s.z)*r),K.stroke(),K.fillStyle="rgba(250, 204, 21, 0.35)",K.fillRect((675-s.x)*r,(-335-s.z)*r,64*r,670*r),K.fillStyle="rgba(34, 197, 94, 0.42)",K.fillRect((883-s.x)*r,(-335-s.z)*r,54*r,670*r),V&&V.isAircraft&&V.type==="plane"&&V.root.position.y<2.5&&me.getAirportTaxiWaypoints){const m=me.getAirportTaxiWaypoints();m&&m.length>=2&&(K.strokeStyle="#facc15",K.lineWidth=3.2,K.beginPath(),m.forEach((y,L)=>{const O=(y.x-s.x)*r,U=(y.z-s.z)*r;L===0?K.moveTo(O,U):K.lineTo(O,U)}),K.stroke())}if(me.raceTrackCurve){K.strokeStyle="rgba(255, 42, 133, 0.72)",K.lineWidth=3.2,K.beginPath();for(let m=0;m<=48;m++){const y=me.raceTrackCurve.getPointAt(m%48/48),L=(y.x-s.x)*r,O=(y.z-s.z)*r;m===0?K.moveTo(L,O):K.lineTo(L,O)}K.closePath(),K.stroke()}const f=(13-s.x)*r,p=(13-s.z)*r,_=86*r;if(K.fillStyle="rgba(0, 240, 255, 0.24)",K.fillRect(f,p,_,_),K.strokeStyle="#00f0ff",K.lineWidth=1.6,K.strokeRect(f,p,_,_),Hn&&ds==="drive"){const m=me.getDeliveryWaypoints();m&&m.length>=2&&(K.strokeStyle="#22c55e",K.lineWidth=2.8,K.beginPath(),m.forEach((y,L)=>{const O=(y.x-s.x)*r,U=(y.z-s.z)*r;L===0?K.moveTo(O,U):K.lineTo(O,U)}),K.stroke())}K.restore();function g(m,y,L=o-14){const O=(m-s.x)*r,U=(y-s.z)*r;let G=O*l-U*c,q=O*c+U*l;const z=Math.hypot(G,q);return z>L&&(G=G/z*L,q=q/z*L),[G,q]}K.strokeStyle="rgba(148, 163, 184, 0.14)",K.lineWidth=1,K.beginPath(),K.arc(0,0,o*.56,0,Math.PI*2),K.stroke();{const[m,y]=g(56,56,o-15);K.fillStyle="#0f172a",K.beginPath(),K.arc(m,y,8.5,0,Math.PI*2),K.fill(),K.strokeStyle="#00f0ff",K.lineWidth=1.8,K.stroke(),K.fillStyle="#00f0ff",K.font="bold 8px monospace",K.textAlign="center",K.fillText("HQ",m,y+3)}const x=[{label:"CRG",x:0,z:-560,color:"#f97316"},{label:"AIR",x:750,z:0,color:"#22c55e"},{label:"TRK",x:-595,z:160,color:"#ff2a85"},{label:"BAY",x:0,z:510,color:"#38bdf8"}];K.font="bold 7.5px monospace",K.textAlign="center";for(const m of x){const[y,L]=g(m.x,m.z,o-15);K.fillStyle=m.color,K.beginPath(),K.arc(y,L,3,0,Math.PI*2),K.fill(),K.fillText(m.label,y,L-5)}const v=7+Math.sin(t*6)*3;if(Hn&&ds==="drive"){const m=(I=me.deliveryStages[kn])==null?void 0:I.pos;if(m){const[y,L]=g(m.x,m.z,o-14),O="#22c55e";K.save(),K.setLineDash([4,4]),K.strokeStyle=O,K.lineWidth=1.6,K.beginPath(),K.moveTo(0,0),K.lineTo(y,L),K.stroke(),K.restore(),K.strokeStyle=O,K.lineWidth=2,K.beginPath(),K.arc(y,L,v,0,Math.PI*2),K.stroke(),K.fillStyle=O,K.beginPath(),K.arc(y,L,4.8,0,Math.PI*2),K.fill(),K.strokeStyle="#ffffff",K.lineWidth=1.3,K.stroke(),K.fillStyle="#ffffff",K.font="bold 8px monospace",K.textAlign="center",K.fillText("PARK",y,L-8)}}if(Gi){const m=(R=Rn.islands[pi])==null?void 0:R.dockPos;if(m){const[y,L]=g(m.x,m.z,o-14);K.save(),K.setLineDash([4,4]),K.strokeStyle="rgba(250, 204, 21, 0.85)",K.lineWidth=1.8,K.beginPath(),K.moveTo(0,0),K.lineTo(y,L),K.stroke(),K.restore(),K.strokeStyle="#facc15",K.lineWidth=2.2,K.beginPath(),K.arc(y,L,v,0,Math.PI*2),K.stroke(),K.fillStyle="#facc15",K.beginPath(),K.arc(y,L,5,0,Math.PI*2),K.fill(),K.strokeStyle="#ffffff",K.lineWidth=1.4,K.stroke(),K.fillStyle="#fef08a",K.font="bold 8px monospace",K.textAlign="center",K.fillText("DROP",y,L-8)}}if(us&&V&&V.type==="plane")for(const m of me.planeRings){if(m.passed)continue;const[y,L]=g(m.pos.x,m.pos.z,o-12);K.fillStyle="#ffbe0b",K.beginPath(),K.arc(y,L,3.8,0,Math.PI*2),K.fill()}const T=c*(o-9),S=-l*(o-9);K.fillStyle="#ef4444",K.beginPath(),K.arc(T,S,6.5,0,Math.PI*2),K.fill(),K.fillStyle="#ffffff",K.font="bold 8.5px monospace",K.textAlign="center",K.fillText("N",T,S+3),K.fillStyle="#ffffff",K.strokeStyle="#00f0ff",K.lineWidth=1.6,K.beginPath(),K.moveTo(0,-7.5),K.lineTo(5.5,6),K.lineTo(0,3),K.lineTo(-5.5,6),K.closePath(),K.fill(),K.stroke(),K.restore(),K.strokeStyle="rgba(56, 189, 248, 0.75)",K.lineWidth=2.2,K.beginPath(),K.arc(n/2,i/2,o,0,Math.PI*2),K.stroke()}function wp(s){return!!(s===V||s.isAircraft||s.isWatercraft||s.needsGroundSnap||Math.abs(s.speed)>.05||s.isTank&&(s.projectiles.length||s.explosions.length||s.fires.length))}function Ep(s,e,t){const n=me.getSurfaceInfo?me.getSurfaceInfo(s.root.position.x,s.root.position.z,e):{y:me.getSurfaceHeight(s.root.position.x,s.root.position.z,e),slopeZ:0},i=n.y;if(s.isAircraft)s.root.position.y<i&&(s.root.position.y=i,s.vy<0&&(s.vy=0));else{s.root.position.y=i,s.root.rotation.order="YXZ";const o=Math.cos(s.yaw)*n.slopeZ,r=-Math.sin(s.yaw)*n.slopeZ,a=-Math.atan(o),l=Math.atan(r);s.root.rotation.x=pt.lerp(s.root.rotation.x,a,Math.min(1,t*11)),s.root.rotation.z=pt.lerp(s.root.rotation.z,l,Math.min(1,t*11))}}let Xr=0,Td=performance.now(),Ah=0,Rh=performance.now();document.addEventListener("visibilitychange",()=>{document.hidden||(Td=performance.now())});function Km(s){if(requestAnimationFrame(Km),document.hidden)return;const e=Math.min(.05,(s-Td)/1e3);if(Td=s,sc){Sd+=e;const t=V?V.root.position:dt.root.position;if(me.updateZoneLOD&&Xr%5===0&&me.updateZoneLOD(t,{nearOrInCargo:Eh(t,me.northCargoZone,20),nearOrInTrack:Eh(t,Pl,20),nearOrInAirport:Eh(t,zb,20)}),Ab(e,me,t,Xr),Rn.updateSouth(e),Xr%6===0)for(let p=0;p<ln.length;p++){const _=ln[p];_.isAircraft&&_.type==="plane"&&_!==V?_.root.visible=t.distanceToSquared(_.root.position)<260*260:_.isAircraft&&_===V&&(_.root.visible=!0)}if(Xr%12===0)for(let p=0;p<ln.length;p++){const _=ln[p];_.customPaintHex!==void 0&&Qd(_.root,_.customPaintHex)}for(let p=ln.length-1;p>=0;p--){const _=ln[p];if(_.sourceTraffic&&_!==V){if(_.savedInHQ||Ui(_.root.position,me.hqZone)){_.savedInHQ||(_.savedInHQ=!0,lt(`${_.name.toUpperCase()} SAVED IN HQ GARAGE!`)),_.abandonedTimer=0;continue}if(_.abandonedTimer+=e,_.abandonedTimer>=10){const g=_.sourceTraffic;me.returnTrafficCarToRoad?me.returnTrafficCarToRoad(g,_.root.position,_.yaw):(g.mesh.position.set(_.root.position.x,.11,_.root.position.z),g.mesh.rotation.y=_.yaw,g.isStolen=!1),rn.add(g.mesh),rn.remove(_.root),ln.splice(p,1)}}}if(Zn)if(ss>0)ss-=e,rs.style.display="block",ss>2?rs.textContent="3":ss>1?rs.textContent="2":ss>0?rs.textContent="1":(rs.textContent="GO!",cn.playHorn(),setTimeout(()=>{rs.style.display="none"},900));else for(const p of Ko){if(p.t+=p.speed/Vb*e,p.t>=1){nr("AI RIVAL FINISHED 1ST! TRY AGAIN");break}const _=me.raceTrackCurve.getPointAt(p.t),g=me.raceTrackCurve.getTangentAt(p.t).normalize(),x=new w().crossVectors(g,Hm).normalize();p.mesh.position.copy(_).addScaledVector(x,p.lane),p.mesh.position.y=.09,p.mesh.rotation.y=Math.atan2(g.x,g.z)}if(V){const p=Zn&&ss>0?{}:ai;for(const _ of ln){if(!wp(_))continue;const g=_.root.position.y;_.update(e,p,_===V,me,ln,cn),_.isWatercraft||Ep(_,g,e)}if(Zn&&!V.isAircraft&&!V.isWatercraft&&me.constrainToRaceTrack&&me.constrainToRaceTrack(V.root.position,V),dt.root.position.copy(V.root.position),!V.isAircraft&&!V.isWatercraft&&Rn.isWaterAt(V.root.position.x,V.root.position.z)&&(V.speed*=.85,V.root.position.y-=4.5*e,V.root.position.y<-1.6)){lt("VEHICLE SANK IN WATER! RETURNING TO HQ");const _=V;bd(),dt.root.position.y=-.88,_.root.position.set(56.5,.16,42)}if(V){const _=Math.min(1,Math.abs(V.speed)/V.maxSpeed);if(cn.updateVehicleAudio(!0,_,V.isBoosting,V.driftIntensity,V.soundProfile,V.boostAudioUrl),Wt.speedNum.textContent=V.getSpeedKMH(),Wt.nitroFill.style.width=`${V.nitro}%`,V.isAircraft&&V.type==="plane"&&(V.root.position.y>6?(Mp=!0,me.setAirportTaxiTrail&&me.setAirportTaxiTrail(!1),Sn(!1)):V.root.position.y<2.2?Mp?Sn(!1):me.isOnRunway&&me.isOnRunway(V.root.position.x,V.root.position.z)?Sn(!0,'ON RUNWAY 01! HOLD <span style="color:#22c55e;">[W]</span> (+ <span style="color:#00f0ff;">[SHIFT]</span> BOOST) & <span style="color:#00f0ff;">[SPACE]</span> TO LIFT OFF!',"#22c55e"):Sn(!0,'FOLLOW THE <span style="color:#facc15;">GLOWING RUNWAY TRAIL</span> TO TAKE OFF • OR HOLD <span style="color:#00f0ff;">[W + SPACE]</span> ANYWHERE',"#facc15"):(me.setAirportTaxiTrail&&me.setAirportTaxiTrail(!1),Sn(!1))),!Zn&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&Ui(V.root.position,Pl)?(Wt.prompt.innerHTML="VICE GRAND PRIX — Press <b>[E]</b> to Start Race",Wt.prompt.classList.remove("hidden")):!Hn&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&Ui(V.root.position,me.northCargoZone)?(Wt.prompt.innerHTML="NORTH AUTO DEPOT — Press <b>[E]</b> to Start 3-Car Parking Delivery",Wt.prompt.classList.remove("hidden")):Wt.prompt.classList.add("hidden"),Zn&&ss<=0){const g=me.raceCheckpoints[Bo];if(V.root.position.distanceTo(g.pos)<30)if(cn.playDoorChime(),Bo++,Bo>=me.raceCheckpoints.length)Ds.raceDone=!0,Ho(5e3),nr("MISSION 1 COMPLETE! 1ST PLACE! +$5,000");else{const x=me.raceCheckpoints[Bo];me.raceGate.position.copy(x.pos),me.raceGate.rotation.y=x.yaw,on.textContent=`RACE CP: ${Bo} / ${me.raceCheckpoints.length}`}}if(us&&V.isAircraft&&V.type==="plane")for(const g of me.planeRings)g.passed||V.root.position.distanceTo(g.pos)<45&&(g.passed=!0,g.mat.color.setHex(2278750),g.mat.opacity=.25,Go++,cn.playDoorChime(),on.textContent=`SKY RINGS: ${Go} / 10`,Go>=me.planeRings.length?(us=!1,Ds.planeDone=!0,Ho(5e3),lt("MISSION 2 COMPLETE! +$5,000 REWARD!"),setTimeout(()=>{me.setPlaneRingsVisible(!1),on.style.display="none"},2e3)):lt(`SKY RING ${Go} / 10 CLEARED!`));if(Hn&&!V.isAircraft&&!V.isTank&&!V.isWatercraft)if(ds==="pickup"){const g=kn===1?"AIRPORT SKY-DECK (LEVEL 2)":"MAGENTA VIP TOWER (LEVEL 3)";on.textContent=`TAKE A CAR FROM PARKING -> ${g}`,Sn(!0,`<span style="color:#22c55e;">TAKE ANY PARKED CAR [F] FROM THIS PARKING GARAGE</span><br><span style="font-size:12px;color:#cbd5e1;">Drive it to <b>${g}</b></span>`,"#22c55e")}else{const g=me.deliveryStages[kn],x=V.root.position.distanceTo(g.pos),v=Math.abs(V.root.position.y-g.pos.y)<2.8;if(x<9&&v)if(Math.abs(V.speed)<3.5){os+=e;const T=Math.min(100,Math.round(os*100));on.textContent=`PARKING CAR ${kn+1}/3: ${T}%`,Sn(!0,`HOLD STILL — PARKING THE CAR... <span style="color:#22c55e;">${T}%</span>`,"#22c55e"),os>=1&&(os=0,$o.add(V),kn++,cn.playDoorChime(),bd(),kn>=me.deliveryStages.length?(Ds.deliveryDone=!0,Ho(6e3),Ma("MISSION COMPLETED! ALL 3 CARS PARKED! +$6,000"),Sn(!0,'<span style="color:#22c55e;font-size:18px;">MISSION COMPLETED!</span><br>ALL 3 CARS DELIVERED • +$6,000',"#22c55e"),setTimeout(()=>Sn(!1),4e3)):(ds="pickup",me.setDeliveryStageMarker(-1),lt(`CAR ${kn} PARKED! TAKE A CAR [F] FROM THIS PARKING & GO TO ${kn===1?"AIRPORT SKY-DECK (LEVEL 2)":"MAGENTA VIP TOWER (LEVEL 3)"}!`)))}else os=0,on.textContent=`STOP TO PARK CAR ${kn+1}/3!`,Sn(!0,'<span style="color:#22c55e;">STOP INSIDE THE GREEN BAY TO PARK THE CAR!</span>',"#22c55e");else{os=0;const T=v?"":" (CLIMB WEST RAMP!)";on.textContent=`CAR ${kn+1}/3 • ${g.name}`,x<64?Sn(!0,`DRIVE INTO GREEN HIGHLIGHTED BAY & <span style="color:#22c55e;">PARK THE CAR</span>${T}`,"#22c55e"):Sn(!1)}}}}else{const p=Rn.isWaterAt(dt.root.position.x,dt.root.position.z),_=p?-.88:me.getSurfaceHeight(dt.root.position.x,dt.root.position.z,dt.root.position.y+1.2);dt.update(e,ai,dn,me,_),dt.isJetpackAirborne?Wt.modeBadge.textContent="JETPACK":p&&dt.root.position.y<=.15?(dt.root.position.y=-.88,dt.vy=0,Wt.modeBadge.textContent="IN WATER"):(Wt.modeBadge.textContent==="IN WATER"||Wt.modeBadge.textContent==="JETPACK")&&(Wt.modeBadge.textContent="ON FOOT");for(const S of ln){if(!wp(S))continue;const I=S.root.position.y;S.update(e,ai,!1,me,ln,cn),S.isWatercraft||Ep(S,I,e)}if(cn.updateVehicleAudio(!1,0,!1,0),cn.updateFootsteps(e,!p&&!dt.isJetpackAirborne&&dt.isMoving&&dt.root.position.y<=6.5,dt.isSprinting),Hn&&ds==="pickup"){const S=kn===1?"AIRPORT SKY-DECK (LEVEL 2)":"MAGENTA VIP TOWER (LEVEL 3)";on.textContent=`TAKE A CAR FROM PARKING -> ${S}`,Sn(!0,`<span style="color:#22c55e;">TAKE ANY PARKED CAR [F] FROM THIS PARKING GARAGE</span><br><span style="font-size:12px;color:#cbd5e1;">Drive it to <b>${S}</b></span>`,"#22c55e")}const g=dt.root.position.distanceTo(me.garagePos)<11,x=!Hn&&Ui(dt.root.position,me.northCargoZone),v=Zm();let T=null;if(me.rooftopHelipads){for(const S of me.rooftopHelipads)if(dt.root.position.distanceTo(S.elevPos)<5.5){T=S;break}}if(g)Wt.prompt.innerHTML="Press <b>[B]</b> to Open HQ Car Dealership",Wt.prompt.classList.remove("hidden");else if(T)Wt.prompt.innerHTML=`Press <b>[E]</b> for ${T.name} Elevator`,Wt.prompt.classList.remove("hidden");else if(x&&v)Wt.prompt.innerHTML=`Press <b>[F]</b> to Enter ${v.name} • Press <b>[E]</b> to Start 3-Car Parking Delivery`,Wt.prompt.classList.remove("hidden");else if(x)Wt.prompt.innerHTML="NORTH AUTO DEPOT — Press <b>[E]</b> to Start 3-Car Delivery Mission",Wt.prompt.classList.remove("hidden");else if(!Zn&&Ui(dt.root.position,Pl)&&!v)Wt.prompt.innerHTML="VICE GRAND PRIX — Pick a car from the <b>Paddock Garage [F]</b> to Race!",Wt.prompt.classList.remove("hidden");else if(v){const S=v.type==="traffic"||v.type==="parked"?"Steal":v.target.isWatercraft?"Board":"Enter";Wt.prompt.innerHTML=`Press <b>[F]</b> to ${S} ${v.name}`,Wt.prompt.classList.remove("hidden")}else Wt.prompt.classList.add("hidden")}if(Gi){const p=Rn.islands[pi],_=V?V.root.position:dt.root.position,g=_.distanceTo(p.dockPos),x=Math.hypot(_.x-p.center.x,_.z-p.center.z),v=V&&V.type==="ship"?44:32,T=!V||Math.abs(V.speed)<6;if(g<v||x<p.radius+16)if(T){Cs+=e;const S=Math.max(0,5-Cs);on.textContent=`DROPPING AT ${p.name}: ${S.toFixed(1)}s`,Sn(!0,`STOPPED AT <b>${p.name}</b> — DROPPING PACKAGE IN <span style="color:#22c55e;">${S.toFixed(1)}s</span>`,"#22c55e"),Cs>=5&&(Cs=0,pi++,cn.playDoorChime(),pi>=Rn.islands.length?(Ds.islandDone=!0,Ho(7500),ya("MISSION 4 COMPLETE! ALL 5 ISLAND PACKAGES DELIVERED! +$7,500")):(Rn.setIslandTarget(pi),on.textContent=`ISLAND ${pi+1}/5: ${Rn.islands[pi].name}`,lt(`PACKAGE DELIVERED! NEXT: ${Rn.islands[pi].name}`)))}else Cs=0,on.textContent=`STOP AT ${p.name} TO DROP PACKAGE!`,Sn(!0,'<span style="color:#facc15;">STOP IN THIS LOCATION TO DROP THE PACKAGE!</span><br><span style="font-size:12px;color:#cbd5e1;">Hold still inside the glowing zone for 5 seconds</span>',"#facc15");else Cs=0,on.textContent=`ISLAND ${pi+1}/5: ${p.name}`,g<180?Sn(!0,`APPROACHING <b>${p.name}</b> — <span style="color:#38bdf8;">STOP IN GLOWING ZONE TO DROP PACKAGE</span>`,"#38bdf8"):Sn(!1)}else!Hn&&!(V&&V.isAircraft&&V.type==="plane")&&Sn(!1);const n=V?V.yaw:dt.yaw;if(++Xr%6===0&&!Wm()&&Jb(t,n,s*.001),V&&Sd>1.2&&(Ls=pt.lerp(Ls,.2,Math.min(1,e*3)),Math.abs(V.speed)>1.5)){const p=(V.yaw-dn+Math.PI*3)%(Math.PI*2)-Math.PI;dn+=p*Math.min(1,e*3.5)}const i=V&&!V.isAircraft&&!V.isWatercraft?me.getParkingZoneAt(t.x,t.z):null,o=i&&t.y<(i.floors-1)*i.floorH-.5,r=V&&V.isAircraft&&V.type==="plane"&&me.getHangarZoneAt?me.getHangarZoneAt(t.x,t.z):null,a=!V&&dt.isJetpackAirborne,l=V?V.isWatercraft?V.type==="ship"?44:15:V.isAircraft&&V.type==="plane"?r?21:V.isBoosting?38:32:V.isAircraft?16:V.isTank?12.5:o?8.2:V.isBoosting?11.4:10:a?7.4:5.4;Wr=pt.lerp(Wr,l,Math.min(1,e*5));const c=V?V.isWatercraft&&V.type==="ship"?10:V.isAircraft&&V.type==="plane"?5.6:V.isAircraft?2.4:V.isTank?2.6:1.9:a?1.8:1.6;bl.set(t.x,t.y+c,t.z),bp?a?ns.lerp(bl,Math.min(1,e*11)):ns.lerp(bl,Math.min(1,e*16)):(ns.copy(bl),bp=!0);const h=V&&!V.isAircraft&&!V.isWatercraft?t.y:0,u=o?h+i.floorH-2.2:r?r.height-2.6:1/0,d=ns.y+Math.sin(Ls)*Wr;io.set(ns.x-Math.sin(dn)*Math.cos(Ls)*Wr,pt.clamp(d,h+1.2,u),ns.z-Math.cos(dn)*Math.cos(Ls)*Wr),r&&(io.x=Math.max(r.minX+3,io.x),io.z=pt.clamp(io.z,r.minZ+3,r.maxZ-3)),a?is.position.copy(io):is.position.lerp(io,Math.min(1,e*12)),Tp.set(ns.x+Math.sin(dn)*(V?6:2.5),ns.y+(a?.15:.3),ns.z+Math.cos(dn)*(V?6:2.5)),is.lookAt(Tp);const f=V&&V.isBoosting?76:V?62:a?61:58;is.fov=pt.lerp(is.fov,f,e*5),is.updateProjectionMatrix()}if(ni.render(rn,is),Ah++,s-Rh>=500){const t=Math.round(Ah*1e3/(s-Rh));ga.textContent=`FPS: ${t} | DC: ${ni.info.render.calls}`,Ah=0,Rh=s}}requestAnimationFrame(Km);
