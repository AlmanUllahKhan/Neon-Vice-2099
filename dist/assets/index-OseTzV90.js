(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ed="187",ag=0,ku=1,lg=2,Rl=1,Ap=2,kr=3,gi=0,$n=1,gt=2,Ho=0,Xr=1,Yr=2,Gu=3,Hu=4,cg=5,Do=100,hg=101,dg=102,ug=103,fg=104,pg=200,mg=201,gg=202,xg=203,Rp=204,Cp=205,_g=206,vg=207,Mg=208,yg=209,Sg=210,bg=211,Tg=212,wg=213,Eg=214,Ph=0,Ih=1,Lh=2,$r=3,Nh=4,Dh=5,Oh=6,Uh=7,Pp=0,Ag=1,Rg=2,hs=0,Ip=1,Lp=2,Np=3,Ad=4,Dp=5,Op=6,Up=7,Vu="attached",Cg="detached",Fp=300,Ko=301,Jr=302,Gc=303,Hc=304,un=1e3,Di=1001,Fl=1002,Ln=1003,Bp=1004,Gr=1005,Vn=1006,Cl=1007,Oi=1008,ri=1009,zp=1010,kp=1011,Qr=1012,Rd=1013,ki=1014,mi=1015,Gi=1016,Cd=1017,Pd=1018,$o=1020,Gp=35902,Hp=35899,Vp=1021,Wp=1022,Si=1023,Os=1026,Ls=1027,Id=1028,Ld=1029,oo=1030,Nd=1031,Dd=1033,Pl=33776,Il=33777,Ll=33778,Nl=33779,Fh=35840,Bh=35841,zh=35842,kh=35843,Gh=36196,Hh=37492,Vh=37496,Wh=37488,Xh=37489,Bl=37490,Yh=37491,qh=37808,Zh=37809,Kh=37810,$h=37811,Jh=37812,Qh=37813,jh=37814,ed=37815,td=37816,nd=37817,id=37818,sd=37819,od=37820,rd=37821,ad=36492,ld=36494,cd=36495,hd=36283,dd=36284,zl=36285,ud=36286,Pg=2200,Ig=2201,Lg=2202,jr=2300,ea=2301,Vc=2302,Wu=2303,Fo=2400,Bo=2401,kl=2402,Od=2500,Ng=2501,Dg=0,Xp=1,fd=2,Og=3200,pd=0,Ug=1,Cs="",ft="srgb",ti="srgb-linear",Gl="linear",tn="srgb",Wc=7680,Fg=519,Bg=512,zg=513,kg=514,Yp=515,Gg=516,Hg=517,qp=518,Zp=519,Kp=35044,Xu="300 es",bi=2e3,ta=2001;function Vg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xg(){const s=na("canvas");return s.style.display="block",s}const Yu={};function Hl(...s){const e="THREE."+s.shift();console.log(e,...s)}function $p(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function tt(...s){s=$p(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function _t(...s){s=$p(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Vo(...s){const e=s.join(" ");e in Yu||(Yu[e]=!0,tt(...s))}function Yg(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}const qg={[Ph]:Ph,[Lh]:Oh,[Nh]:Nh,[$r]:Dh,[Ih]:Ih,[Oh]:Lh,[Uh]:Uh,[Dh]:$r};class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,e);e.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qu=1234567;const qr=Math.PI/180,Jo=180/Math.PI;function Hi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[s&255]+Wn[s>>8&255]+Wn[s>>16&255]+Wn[s>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Dt(s,e,t){return Math.max(e,Math.min(t,s))}function Ud(s,e){return(s%e+e)%e}function Zg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Kg(s,e,t){return s!==e?(t-s)/(e-s):0}function Zr(s,e,t){return(1-t)*s+t*e}function $g(s,e,t,n){return Zr(s,e,1-Math.exp(-t*n))}function Jg(s,e=1){return e-Math.abs(Ud(s,e*2)-e)}function Qg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function jg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ex(s,e){return s+Math.floor(Math.random()*(e-s+1))}function tx(s,e){return s+Math.random()*(e-s)}function nx(s){return s*(.5-Math.random())}function ix(s){s!==void 0&&(qu=s);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sx(s){return s*qr}function ox(s){return s*Jo}function rx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ax(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lx(s,e,t,n,i){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fd(s,e){if(e.constructor===Float32Array)return s;const t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Bd(s,e){if(e.constructor===Float32Array)return s;const t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const pt={DEG2RAD:qr,RAD2DEG:Jo,generateUUID:Hi,clamp:Dt,euclideanModulo:Ud,mapLinear:Zg,inverseLerp:Kg,lerp:Zr,damp:$g,pingpong:Jg,smoothstep:Qg,smootherstep:jg,randInt:ex,randFloat:tx,randFloatSpread:nx,seededRandom:ix,degToRad:sx,radToDeg:ox,isPowerOfTwo:rx,ceilPowerOfTwo:ax,floorPowerOfTwo:Jp,setQuaternionFromProperEuler:lx,normalize:Bd,denormalize:Fd},eu=class eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*i+e.x,this.y=o*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;let wt=eu;class xi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=o[r+0],f=o[r+1],p=o[r+2],_=o[r+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],p=o[r+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),p=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tu=class tu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-o*i),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;let E=tu;const Xc=new E,Zu=new xi,nu=class nu{constructor(e,t,n,i,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c)}set(e,t,n,i,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],M=i[1],T=i[4],x=i[7],I=i[2],b=i[5],v=i[8];return o[0]=r*_+a*M+l*I,o[3]=r*m+a*T+l*b,o[6]=r*g+a*x+l*v,o[1]=c*_+h*M+u*I,o[4]=c*m+h*T+u*b,o[7]=c*g+h*x+u*v,o[2]=d*_+f*M+p*I,o[5]=d*m+f*T+p*b,o[8]=d*g+f*x+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*o-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return Vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return Vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return Vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;let yt=nu;const Yc=new yt,Ku=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){const s={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===tn&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tn&&(i.r=Wo(i.r),i.g=Wo(i.g),i.b=Wo(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cs?Gl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ti]:{primaries:e,whitePoint:n,transfer:Gl,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),s}const Bt=cx();function ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let go;class hx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{go===void 0&&(go=na("canvas")),go.width=e.width,go.height=e.height;const i=go.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=go}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=na("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=ds(o[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dx=0;class zd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(qc(i[r].image)):o.push(qc(i[r]))}else o=qc(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let ux=0;const Zc=new E;class Nn extends zs{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,n=Di,i=Di,o=Vn,r=Oi,a=Si,l=ri,c=Nn.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Hi(),this.name="",this.source=new zd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Fp;Nn.DEFAULT_ANISOTROPY=1;const iu=class iu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,x=(f+1)/2,I=(g+1)/2,b=(h+d)/4,v=(u+_)/4,y=(p+m)/4;return T>x&&T>I?T<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(T),i=b/n,o=v/n):x>I?x<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(x),n=b/i,o=y/i):I<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(I),n=v/o,i=y/o),this.set(n,i,o,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;let nn=iu;class fx extends zs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];const i=n.count;for(let o=0;o<i;o++)this.textures[o]=new Nn({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new zd(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends fx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qp extends Nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class px extends Nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $l=class $l{constructor(e,t,n,i,o,r,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c,h,u,d,f,p,_,m)}set(e,t,n,i,o,r,a,l,c,h,u,d,f,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/xo.setFromMatrixColumn(e,0).length(),o=1/xo.setFromMatrixColumn(e,1).length(),r=1/xo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const d=r*h,f=r*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-r*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*h,t[9]=_-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=r*l,f=r*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,gx)}lookAt(e,t,n){const i=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),vs.crossVectors(n,si),vs.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),vs.crossVectors(n,si)),vs.normalize(),$a.crossVectors(si,vs),i[0]=vs.x,i[4]=$a.x,i[8]=si.x,i[1]=vs.y,i[5]=$a.y,i[9]=si.y,i[2]=vs.z,i[6]=$a.z,i[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],T=n[7],x=n[11],I=n[15],b=i[0],v=i[4],y=i[8],L=i[12],O=i[1],B=i[5],H=i[9],J=i[13],k=i[2],ne=i[6],re=i[10],j=i[14],we=i[3],ce=i[7],fe=i[11],ye=i[15];return o[0]=r*b+a*O+l*k+c*we,o[4]=r*v+a*B+l*ne+c*ce,o[8]=r*y+a*H+l*re+c*fe,o[12]=r*L+a*J+l*j+c*ye,o[1]=h*b+u*O+d*k+f*we,o[5]=h*v+u*B+d*ne+f*ce,o[9]=h*y+u*H+d*re+f*fe,o[13]=h*L+u*J+d*j+f*ye,o[2]=p*b+_*O+m*k+g*we,o[6]=p*v+_*B+m*ne+g*ce,o[10]=p*y+_*H+m*re+g*fe,o[14]=p*L+_*J+m*j+g*ye,o[3]=M*b+T*O+x*k+I*we,o[7]=M*v+T*B+x*ne+I*ce,o[11]=M*y+T*H+x*re+I*fe,o[15]=M*L+T*J+x*j+I*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*f-c*d,T=a*f-c*u,x=a*d-l*u,I=r*f-c*h,b=r*d-l*h,v=r*u-a*h;return t*(_*M-m*T+g*x)-n*(p*M-m*I+g*b)+i*(p*T-_*I+g*v)-o*(p*x-_*b+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[1],r=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-a*c)-n*(o*h-a*l)+i*(o*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*a-n*r,T=t*l-i*r,x=t*c-o*r,I=n*l-i*a,b=n*c-o*a,v=i*c-o*l,y=h*_-u*p,L=h*m-d*p,O=h*g-f*p,B=u*m-d*_,H=u*g-f*_,J=d*g-f*m,k=M*J-T*H+x*B+I*O-b*L+v*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ne=1/k;return e[0]=(a*J-l*H+c*B)*ne,e[1]=(i*H-n*J-o*B)*ne,e[2]=(_*v-m*b+g*I)*ne,e[3]=(d*b-u*v-f*I)*ne,e[4]=(l*O-r*J-c*L)*ne,e[5]=(t*J-i*O+o*L)*ne,e[6]=(m*x-p*v-g*T)*ne,e[7]=(h*v-d*x+f*T)*ne,e[8]=(r*H-a*O+c*y)*ne,e[9]=(n*O-t*H-o*y)*ne,e[10]=(p*b-_*x+g*M)*ne,e[11]=(u*x-h*b-f*M)*ne,e[12]=(a*L-r*B-l*y)*ne,e[13]=(t*B-n*L+i*y)*ne,e[14]=(_*T-p*I-m*M)*ne,e[15]=(h*I-u*T+d*M)*ne,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,r){return this.set(1,n,o,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,p=o*u,_=r*h,m=r*u,g=a*u,M=l*c,T=l*h,x=l*u,I=n.x,b=n.y,v=n.z;return i[0]=(1-(_+g))*I,i[1]=(f+x)*I,i[2]=(p-T)*I,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+g))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(p+T)*v,i[9]=(m-M)*v,i[10]=(1-(d+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let r=xo.set(i[0],i[1],i[2]).length();const a=xo.set(i[4],i[5],i[6]).length(),l=xo.set(i[8],i[9],i[10]).length();o<0&&(r=-r),_i.copy(this);const c=1/r,h=1/a,u=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,t.setFromRotationMatrix(_i),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,i,o,r,a=bi,l=!1){const c=this.elements,h=2*o/(t-e),u=2*o/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,_;if(l)p=o/(r-o),_=r*o/(r-o);else if(a===bi)p=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===ta)p=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,o,r,a=bi,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,_;if(l)p=1/(r-o),_=r/(r-o);else if(a===bi)p=-2/(r-o),_=-(r+o)/(r-o);else if(a===ta)p=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$l.prototype.isMatrix4=!0;let vt=$l;const xo=new E,_i=new vt,mx=new E(0,0,0),gx=new E(1,1,1),vs=new E,$a=new E,si=new E,Ju=new vt,Qu=new xi;class Us{constructor(e=0,t=0,n=0,i=Us.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Us.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xx=0;const ju=new E,_o=new xi,$i=new vt,Ja=new E,Ar=new E,_x=new E,vx=new xi,ef=new E(1,0,0),tf=new E(0,1,0),nf=new E(0,0,1),sf={type:"added"},Mx={type:"removed"},vo={type:"childadded",child:null},Kc={type:"childremoved",child:null};class cn extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new E,t=new Us,n=new xi,i=new E(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vt},normalMatrix:{value:new yt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ar,Ja,this.up):$i.lookAt(Ja,Ar,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),_o.setFromRotationMatrix($i),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),vo.child=e,this.dispatchEvent(vo),vo.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mx),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,_x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*i,o[13]+=n-o[1]*t-o[5]*n-o[9]*i,o[14]+=i-o[2]*t-o[6]*n-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));i.material=a}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new E(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class at extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yx={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Jc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class dt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Bt.workingColorSpace){if(e=Ud(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Jc(r,o,e+1/3),this.g=Jc(r,o,e),this.b=Jc(r,o,e-1/3)}return Bt.colorSpaceToWorking(this,i),this}setStyle(e,t=ft){function n(o){o!==void 0&&parseFloat(o)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){const n=em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=Wo(e.r),this.g=Wo(e.g),this.b=Wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Bt.workingToColorSpace(Xn.copy(this),e),Math.round(Dt(Xn.r*255,0,255))*65536+Math.round(Dt(Xn.g*255,0,255))*256+Math.round(Dt(Xn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Xn.copy(this),t);const n=Xn.r,i=Xn.g,o=Xn.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=ft){Bt.workingToColorSpace(Xn.copy(this),e);const t=Xn.r,n=Xn.g,i=Xn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Qa);const n=Zr(Ms.h,Qa.h,t),i=Zr(Ms.s,Qa.s,t),o=Zr(Ms.l,Qa.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new dt;dt.NAMES=em;class kd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(e),this.density=t}clone(){return new kd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tm extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Us,this.environmentIntensity=1,this.environmentRotation=new Us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vi=new E,Ji=new E,Qc=new E,Qi=new E,Mo=new E,yo=new E,of=new E,jc=new E,eh=new E,th=new E,nh=new nn,ih=new nn,sh=new nn;class yi{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vi.subVectors(e,t),i.cross(vi);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){vi.subVectors(i,t),Ji.subVectors(n,t),Qc.subVectors(e,t);const r=vi.dot(vi),a=vi.dot(Ji),l=vi.dot(Qc),c=Ji.dot(Ji),h=Ji.dot(Qc),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(r*h-a*l)*d;return o.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,o,r,a,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Qi.x),l.addScaledVector(r,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,o,r){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(nh,o.x),r.addScaledVector(ih,o.y),r.addScaledVector(sh,o.z),r}static isFrontFacing(e,t,n,i){return vi.subVectors(n,t),Ji.subVectors(e,t),vi.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),vi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return yi.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let r,a;Mo.subVectors(i,n),yo.subVectors(o,n),jc.subVectors(e,n);const l=Mo.dot(jc),c=yo.dot(jc);if(l<=0&&c<=0)return t.copy(n);eh.subVectors(e,i);const h=Mo.dot(eh),u=yo.dot(eh);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(Mo,r);th.subVectors(e,o);const f=Mo.dot(th),p=yo.dot(th);if(p>=0&&f<=p)return t.copy(o);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(yo,a);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return of.subVectors(o,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(of,a);const g=1/(m+_+d);return r=_*g,a=d*g,t.copy(n).addScaledVector(Mo,r).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kt{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Mi):Mi.fromBufferAttribute(o,r),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}const i=e.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),el.subVectors(this.max,Rr),So.subVectors(e.a,Rr),bo.subVectors(e.b,Rr),To.subVectors(e.c,Rr),ys.subVectors(bo,So),Ss.subVectors(To,bo),Qs.subVectors(So,To);let t=[0,-ys.z,ys.y,0,-Ss.z,Ss.y,0,-Qs.z,Qs.y,ys.z,0,-ys.x,Ss.z,0,-Ss.x,Qs.z,0,-Qs.x,-ys.y,ys.x,0,-Ss.y,Ss.x,0,-Qs.y,Qs.x,0];return!oh(t,So,bo,To,el)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,So,bo,To,el))?!1:(tl.crossVectors(ys,Ss),t=[tl.x,tl.y,tl.z],oh(t,So,bo,To,el))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new E,new E,new E,new E,new E,new E,new E,new E],Mi=new E,ja=new Kt,So=new E,bo=new E,To=new E,ys=new E,Ss=new E,Qs=new E,Rr=new E,el=new E,tl=new E,js=new E;function oh(s,e,t,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){js.fromArray(s,o);const a=i.x*Math.abs(js.x)+i.y*Math.abs(js.y)+i.z*Math.abs(js.z),l=e.dot(js),c=t.dot(js),h=n.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Tn=new E,nl=new wt;let Sx=0;class En extends zs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kp,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}}class nm extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class im extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bx=new Kt,Cr=new E,rh=new E;class Vi{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bx.setFromPoints(e).getCenter(n);let i=0;for(let o=0,r=e.length;o<r;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);const t=Cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(rh)),this.expandByPoint(Cr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Tx=0;const ui=new vt,ah=new cn,wo=new E,oi=new Kt,Pr=new Kt,Bn=new E;class $t extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vg(e)?im:nm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new yt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(oi.min,Pr.min),oi.expandByPoint(Bn),Bn.addVectors(oi.max,Pr.max),oi.expandByPoint(Bn)):(oi.expandByPoint(Pr.min),oi.expandByPoint(Pr.max))}oi.getCenter(n);let i=0;for(let o=0,r=e.count;o<r;o++)Bn.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(Bn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bn.fromBufferAttribute(a,c),l&&(wo.fromBufferAttribute(e,c),Bn.add(wo)),i=Math.max(i,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new E,l[L]=new E;const h=new E,u=new E,d=new E,f=new wt,p=new wt,_=new wt,m=new E,g=new E;function M(L,O,B){c[L]=c[O]=c[B]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,O),d.fromBufferAttribute(n,B),f.fromBufferAttribute(o,L),p.fromBufferAttribute(o,O),_.fromBufferAttribute(o,B),u.sub(h),d.sub(h),p.sub(f),_.sub(f);const H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(H),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(H),a[L].add(m),a[O].add(m),a[B].add(m),l[L].add(g),l[O].add(g),l[B].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,O=T.length;L<O;++L){const B=T[L],H=B.start,J=B.count;for(let k=H,ne=H+J;k<ne;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const x=new E,I=new E,b=new E,v=new E;function y(L){b.fromBufferAttribute(i,L),v.copy(b);const O=a[L];x.copy(O),x.sub(b.multiplyScalar(b.dot(O))).normalize(),I.crossVectors(v,O);const H=I.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,H)}for(let L=0,O=n.count;L<O;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,o=new E,r=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new En(d,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kp,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,o=this.stride;i<o;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function rf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const qn=new E;class Ql{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return new En(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ql(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.data.array)}}const lh=new E,wx=new E,Ex=new yt;class Es{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lh.subVectors(n,t).cross(wx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(lh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ex.getNormalMatrix(e),i=this.coplanarPoint(lh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ax=0;class Fi extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Xr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rp,this.blendDst=Cp,this.blendEquation=Do,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=i(e.textures),r=i(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Es().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const es=new E,ch=new E,il=new E,sl=new E;class jl{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ch.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),sl.copy(this.origin).sub(ch);const o=e.distanceTo(t)*.5,r=-this.direction.dot(il),a=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-a,d=r*a-l,p=o*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ch).addScaledVector(il,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);const n=es.dot(this.direction),i=es.dot(es)-n*n,o=e.radius*e.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,i,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,_=t.y-r.y,m=t.z-r.z,g=n.x-r.x,M=n.y-r.y,T=n.z-r.z,x=Math.abs(l),I=Math.abs(c),b=Math.abs(h);let v,y,L,O,B,H,J,k,ne,re,j,we;if(x>=I&&x>=b?(L=l,H=u,ne=p,we=g,l>=0?(v=c,y=h,O=d,B=f,J=_,k=m,re=M,j=T):(v=h,y=c,O=f,B=d,J=m,k=_,re=T,j=M)):I>=b?(L=c,H=d,ne=_,we=M,c>=0?(v=h,y=l,O=f,B=u,J=m,k=p,re=T,j=g):(v=l,y=h,O=u,B=f,J=p,k=m,re=g,j=T)):(L=h,H=f,ne=m,we=T,h>=0?(v=l,y=c,O=u,B=d,J=p,k=_,re=g,j=M):(v=c,y=l,O=d,B=u,J=_,k=p,re=M,j=g)),L===0)return null;const ce=v/L,fe=y/L,ye=1/L,Ve=O-ce*H,lt=B-fe*H,ue=J-ce*ne,Pe=k-fe*ne,Ue=re-ce*we,Ge=j-fe*we,Ee=Ue*Pe-Ge*ue,it=Ve*Ge-lt*Ue,zt=ue*lt-Pe*Ve;if(i){if(Ee<0||it<0||zt<0)return null}else if((Ee<0||it<0||zt<0)&&(Ee>0||it>0||zt>0))return null;const Ke=Ee+it+zt;if(Ke===0)return null;const St=ye*(Ee*H+it*ne+zt*we);return(Ke>0?St<0:St>0)?null:this.at(St/Ke,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Us,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const af=new vt,eo=new jl,ol=new Vi,lf=new E,rl=new E,al=new E,ll=new E,hh=new E,cl=new E,cf=new E,hl=new E;class P extends cn{constructor(e=new $t,t=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(o&&a){cl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(hh.fromBufferAttribute(u,e),r?cl.addScaledVector(hh,h):cl.addScaledVector(hh.sub(t),h))}t.add(cl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(o),eo.copy(e.ray).recast(e.near),!(ol.containsPoint(eo.origin)===!1&&(eo.intersectSphere(ol,lf)===null||eo.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(af.copy(o).invert(),eo.copy(e.ray).applyMatrix4(af),!(n.boundingBox!==null&&eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,eo)))}_computeIntersections(e,t,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){const m=d[p],g=r[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,I=T;x<I;x+=3){const b=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);i=dl(this,g,e,n,c,h,u,b,v,y),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const M=a.getX(m),T=a.getX(m+1),x=a.getX(m+2);i=dl(this,r,e,n,c,h,u,M,T,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){const m=d[p],g=r[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,I=T;x<I;x+=3){const b=x,v=x+1,y=x+2;i=dl(this,g,e,n,c,h,u,b,v,y),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const M=m,T=m+1,x=m+2;i=dl(this,r,e,n,c,h,u,M,T,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Rx(s,e,t,n,i,o,r,a){let l;if(e.side===$n?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,e.side===gi,a),l===null)return null;hl.copy(a),hl.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(hl);return c<t.near||c>t.far?null:{distance:c,point:hl.clone(),object:s}}function dl(s,e,t,n,i,o,r,a,l,c){s.getVertexPosition(a,rl),s.getVertexPosition(l,al),s.getVertexPosition(c,ll);const h=Rx(s,e,t,n,rl,al,ll,cf);if(h){const u=new E;yi.getBarycoord(cf,rl,al,ll,u),i&&(h.uv=yi.getInterpolatedAttribute(i,a,l,c,u,new wt)),o&&(h.uv1=yi.getInterpolatedAttribute(o,a,l,c,u,new wt)),r&&(h.normal=yi.getInterpolatedAttribute(r,a,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new E,materialIndex:0};yi.getNormal(rl,al,ll,d.normal),h.face=d,h.barycoord=u}return h}const Ir=new nn,hf=new nn,df=new nn,Cx=new nn,uf=new vt,ul=new E,dh=new Vi,ff=new vt,uh=new jl;class Px extends P{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingBox.expandByPoint(ul)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ul),this.boundingSphere.expandByPoint(ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(i),e.ray.intersectsSphere(dh)!==!1&&(ff.copy(i).invert(),uh.copy(e.ray).applyMatrix4(ff),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new nn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cg?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;hf.fromBufferAttribute(i.attributes.skinIndex,e),df.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ir.copy(t),t.set(0,0,0,0)):(Ir.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ir.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){const r=df.getComponent(o);if(r!==0){const a=hf.getComponent(o);uf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cx.copy(Ir).applyMatrix4(uf),r)}}return t.isVector4&&(t.w=Ir.w),t.applyMatrix4(this.bindMatrixInverse)}}class om extends cn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gd extends Nn{constructor(e=null,t=1,n=1,i,o,r,a,l,c=Ln,h=Ln,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const pf=new vt,Ix=new vt;class Hd{constructor(e=[],t=[]){this.uuid=Hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new vt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=e.length;o<r;o++){const a=e[o]?e[o].matrixWorld:Ix;pf.multiplyMatrices(a,t[o]),pf.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Hd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Gd(t,e,e,Si,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const o=e.bones[n];let r=t[o];r===void 0&&(tt("Skeleton: No bone found with UUID:",o),r=new om),this.bones.push(r),this.boneInverses.push(new vt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,o=t.length;i<o;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Vl extends En{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Eo=new vt,mf=new vt,fl=[],gf=new Kt,Lx=new vt,Lr=new P,Nr=new Vi;class Gt extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eo),gf.copy(e.boundingBox).applyMatrix4(Eo),this.boundingBox.union(gf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eo),Nr.copy(e.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Eo),mf.multiplyMatrices(n,Eo),Lr.matrixWorld=mf,Lr.raycast(e,fl);for(let r=0,a=fl.length;r<a;r++){const l=fl[r];l.instanceId=o,l.object=this,t.push(l)}fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gd(new Float32Array(i*this.count),i,this.count,Id,mi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const to=new Vi,Nx=new wt(.5,.5),pl=new E;class ia{constructor(e=new Es,t=new Es,n=new Es,i=new Es,o=new Es,r=new Es){this.planes=[e,t,n,i,o,r]}set(e,t,n,i,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){const i=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],d=o[6],f=o[7],p=o[8],_=o[9],m=o[10],g=o[11],M=o[12],T=o[13],x=o[14],I=o[15];if(i[0].setComponents(c-r,f-h,g-p,I-M).normalize(),i[1].setComponents(c+r,f+h,g+p,I+M).normalize(),i[2].setComponents(c+a,f+u,g+_,I+T).normalize(),i[3].setComponents(c-a,f-u,g-_,I-T).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,f-d,g-m,I-x).normalize();else if(i[4].setComponents(c-l,f-d,g-m,I-x).normalize(),t===bi)i[5].setComponents(c+l,f+d,g+m,I+x).normalize();else if(t===ta)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),to.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),to.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(to)}intersectsSprite(e){to.center.set(0,0,0);const t=Nx.distanceTo(e.center);return to.radius=.7071067811865476+t,to.applyMatrix4(e.matrixWorld),this.intersectsSphere(to)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(pl.x=i.normal.x>0?e.max.x:e.min.x,pl.y=i.normal.y>0?e.max.y:e.min.y,pl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xf=new vt;class Vd{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const o=t[i];xf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[i]===void 0&&(n[i]=new ia),n[i].setFromProjectionMatrix(xf,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ia),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Vd().copy(this)}}class rm extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wl=new E,Xl=new E,_f=new vt,Dr=new jl,ml=new Vi,fh=new E,vf=new E;class Wd extends cn{constructor(e=new $t,t=new rm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,o=t.count;i<o;i++)Wl.fromBufferAttribute(t,i-1),Xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new Nt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(i),ml.radius+=o,e.ray.intersectsSphere(ml)===!1)return;_f.copy(i).invert(),Dr.copy(e.ray).applyMatrix4(_f);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let _=f,m=p-1;_<m;_+=c){const g=h.getX(_),M=h.getX(_+1),T=gl(this,e,Dr,l,g,M,_);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(f),g=gl(this,e,Dr,l,_,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let _=f,m=p-1;_<m;_+=c){const g=gl(this,e,Dr,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=gl(this,e,Dr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function gl(s,e,t,n,i,o,r){const a=s.geometry.attributes.position;if(Wl.fromBufferAttribute(a,i),Xl.fromBufferAttribute(a,o),t.distanceSqToSegment(Wl,Xl,fh,vf)>n)return;fh.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(fh);if(!(c<e.near||c>e.far))return{distance:c,point:vf.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Mf=new E,yf=new E;class Dx extends Wd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,o=t.count;i<o;i+=2)Mf.fromBufferAttribute(t,i),yf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mf.distanceTo(yf);e.setAttribute("lineDistance",new Nt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ox extends Wd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ec extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sf=new vt,md=new jl,xl=new Vi,_l=new E;class Xd extends cn{constructor(e=new $t,t=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(i),xl.radius+=o,e.ray.intersectsSphere(xl)===!1)return;Sf.copy(i).invert(),md.copy(e.ray).applyMatrix4(Sf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,_=f;p<_;p++){const m=c.getX(p);_l.fromBufferAttribute(u,m),bf(_l,m,l,i,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,_=f;p<_;p++)_l.fromBufferAttribute(u,p),bf(_l,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function bf(s,e,t,n,i,o,r){const a=md.distanceSqToPoint(s);if(a<t){const l=new E;md.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class am extends Nn{constructor(e=[],t=Ko,n,i,o,r,a,l,c,h){super(e,t,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jt extends Nn{constructor(e,t,n,i,o,r,a,l,c){super(e,t,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qo extends Nn{constructor(e,t,n=ki,i,o,r,a=Ln,l=Ln,c,h=Os,u=1){if(h!==Os&&h!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lm extends Qo{constructor(e,t=ki,n=Ko,i,o,r=Ln,a=Ln,l,c=Os){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,o,r,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cm extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Y extends $t{constructor(e=1,t=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,o,4),p("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function p(_,m,g,M,T,x,I,b,v,y,L){const O=x/v,B=I/y,H=x/2,J=I/2,k=b/2,ne=v+1,re=y+1;let j=0,we=0;const ce=new E;for(let fe=0;fe<re;fe++){const ye=fe*B-J;for(let Ve=0;Ve<ne;Ve++){const lt=Ve*O-H;ce[_]=lt*M,ce[m]=ye*T,ce[g]=k,c.push(ce.x,ce.y,ce.z),ce[_]=0,ce[m]=0,ce[g]=b>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ve/v),u.push(1-fe/y),j+=1}}for(let fe=0;fe<y;fe++)for(let ye=0;ye<v;ye++){const Ve=d+ye+ne*fe,lt=d+ye+ne*(fe+1),ue=d+(ye+1)+ne*(fe+1),Pe=d+(ye+1)+ne*fe;l.push(Ve,lt,Pe),l.push(lt,ue,Pe),we+=6}a.addGroup(f,we,L),f+=we,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Y(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yd extends $t{constructor(e=1,t=1,n=4,i=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+o,_=i+1,m=new E,g=new E;for(let M=0;M<=p;M++){let T=0,x=0,I=0,b=0;if(M<=n){const L=M/n,O=L*Math.PI/2;x=-h-e*Math.cos(O),I=e*Math.sin(O),b=-e*Math.cos(O),T=L*u}else if(M<=n+o){const L=(M-n)/o;x=-h+L*t,I=e,b=0,T=u+L*d}else{const L=(M-n-o)/n,O=L*Math.PI/2;x=h+e*Math.sin(O),I=e*Math.cos(O),b=e*Math.sin(O),T=u+d+L*u}const v=Math.max(0,Math.min(1,T/f));let y=0;M===0?y=.5/i:M===p&&(y=-.5/i);for(let L=0;L<=i;L++){const O=L/i,B=O*Math.PI*2,H=Math.sin(B),J=Math.cos(B);g.x=-I*J,g.y=x,g.z=I*H,a.push(g.x,g.y,g.z),m.set(-I*J,b,I*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(O+y,v)}if(M>0){const L=(M-1)*_;for(let O=0;O<i;O++){const B=L+O,H=L+O+1,J=M*_+O,k=M*_+O+1;r.push(B,H,J),r.push(H,k,J)}}}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yd(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Yl extends $t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new E,h=new wt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class et extends $t{constructor(e=1,t=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let p=0;const _=[],m=n/2;let g=0;M(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function M(){const x=new E,I=new E;let b=0;const v=(t-e)/n;for(let y=0;y<=o;y++){const L=[],O=y/o,B=O*(t-e)+e;for(let H=0;H<=i;H++){const J=H/i,k=J*l+a,ne=Math.sin(k),re=Math.cos(k);I.x=B*ne,I.y=-O*n+m,I.z=B*re,u.push(I.x,I.y,I.z),x.set(ne,v,re).normalize(),d.push(x.x,x.y,x.z),f.push(J,1-O),L.push(p++)}_.push(L)}for(let y=0;y<i;y++)for(let L=0;L<o;L++){const O=_[L][y],B=_[L+1][y],H=_[L+1][y+1],J=_[L][y+1];(e>0||L!==0)&&(h.push(O,B,J),b+=3),(t>0||L!==o-1)&&(h.push(B,H,J),b+=3)}c.addGroup(g,b,0),g+=b}function T(x){const I=p,b=new wt,v=new E;let y=0;const L=x===!0?e:t,O=x===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*O,0),d.push(0,O,0),f.push(.5,.5),p++;const B=p;for(let H=0;H<=i;H++){const k=H/i*l+a,ne=Math.cos(k),re=Math.sin(k);v.x=L*re,v.y=m*O,v.z=L*ne,u.push(v.x,v.y,v.z),d.push(0,O,0),b.x=ne*.5+.5,b.y=re*.5*O+.5,f.push(b.x,b.y),p++}for(let H=0;H<i;H++){const J=I+H,k=B+H;x===!0?h.push(k,k+1,J):h.push(k+1,k,J),y+=3}c.addGroup(g,y,x===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yn extends et{constructor(e=1,t=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new yn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tc extends $t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(o.slice(),3)),this.setAttribute("uv",new Nt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const T=new E,x=new E,I=new E;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],x),f(t[b+2],I),l(T,x,I,M)}function l(M,T,x,I){const b=I+1,v=[];for(let y=0;y<=b;y++){v[y]=[];const L=M.clone().lerp(x,y/b),O=T.clone().lerp(x,y/b),B=b-y;for(let H=0;H<=B;H++)H===0&&y===b?v[y][H]=L:v[y][H]=L.clone().lerp(O,H/B)}for(let y=0;y<b;y++)for(let L=0;L<2*(b-y)-1;L++){const O=Math.floor(L/2);L%2===0?(d(v[y][O+1]),d(v[y+1][O]),d(v[y][O])):(d(v[y][O+1]),d(v[y+1][O+1]),d(v[y+1][O]))}}function c(M){const T=new E;for(let x=0;x<o.length;x+=3)T.x=o[x+0],T.y=o[x+1],T.z=o[x+2],T.normalize().multiplyScalar(M),o[x+0]=T.x,o[x+1]=T.y,o[x+2]=T.z}function h(){const M=new E;for(let T=0;T<o.length;T+=3){M.x=o[T+0],M.y=o[T+1],M.z=o[T+2];const x=m(M)/2/Math.PI+.5,I=g(M)/Math.PI+.5;r.push(x,1-I)}p(),u()}function u(){for(let M=0;M<r.length;M+=6){const T=r[M+0],x=r[M+2],I=r[M+4],b=Math.max(T,x,I),v=Math.min(T,x,I);b>.9&&v<.1&&(T<.2&&(r[M+0]+=1),x<.2&&(r[M+2]+=1),I<.2&&(r[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function f(M,T){const x=M*3;T.x=e[x+0],T.y=e[x+1],T.z=e[x+2]}function p(){const M=new E,T=new E,x=new E,I=new E,b=new wt,v=new wt,y=new wt;for(let L=0,O=0;L<o.length;L+=9,O+=6){M.set(o[L+0],o[L+1],o[L+2]),T.set(o[L+3],o[L+4],o[L+5]),x.set(o[L+6],o[L+7],o[L+8]),b.set(r[O+0],r[O+1]),v.set(r[O+2],r[O+3]),y.set(r[O+4],r[O+5]),I.copy(M).add(T).add(x).divideScalar(3);const B=m(I);_(b,O+0,M,B),_(v,O+2,T,B),_(y,O+4,x,B)}}function _(M,T,x,I){I<0&&M.x===1&&(r[T]=M.x-1),x.x===0&&x.z===0&&(r[T]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tc(e.vertices,e.indices,e.radius,e.detail)}}class sa extends tc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sa(e.radius,e.detail)}}class Ux{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=t||(r.isVector2?new wt:new E);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new E,i=[],o=[],r=[],a=new E,l=new vt;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new E)}o[0]=new E,r[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Dt(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(Dt(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let p=1;p<=e;p++)o[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],o[p])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function qd(){let s=0,e=0,t=0,n=0;function i(o,r,a,l){s=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+e*o+t*r+n*a}}}const Tf=new E,wf=new E,ph=new qd,mh=new qd,gh=new qd;class xh extends Ux{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){const n=t,i=this.points,o=i.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(wf.subVectors(i[0],i[1]).add(i[0]),c=wf);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Tf.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ph.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),mh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),gh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class as extends tc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new as(e.radius,e.detail)}}class Ft extends $t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const M=g*d-r;for(let T=0;T<c;T++){const x=T*u-o;p.push(x,-M,0),_.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){const T=M+c*g,x=M+c*(g+1),I=M+1+c*(g+1),b=M+1+c*g;f.push(T,x,b),f.push(x,I,b)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qn extends $t{constructor(e=.5,t=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new E,p=new wt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const g=o+m/n*r;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let g=0;g<n;g++){const M=g+m,T=M,x=M+n+1,I=M+n+2,b=M+1;a.push(T,x,b),a.push(x,I,b)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class In extends $t{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const M=[],T=g/n,x=r+T*a,I=e*Math.cos(x),b=Math.sqrt(e*e-I*I);let v=0;g===0&&r===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){const L=y/t,O=i+L*o;u.x=-b*Math.cos(O),u.y=I,u.z=b*Math.sin(O),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(L+v,1-T),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const T=h[g][M+1],x=h[g][M],I=h[g+1][M],b=h[g+1][M+1];(g!==0||r>0)&&f.push(T,x,b),(g!==n-1||l<Math.PI)&&f.push(x,I,b)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pn extends $t{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new E,f=new E,p=new E;for(let _=0;_<=n;_++){const m=r+_/n*a;for(let g=0;g<=i;g++){const M=g/i*o;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){const g=(i+1)*_+m-1,M=(i+1)*(_-1)+m-1,T=(i+1)*(_-1)+m,x=(i+1)*_+m;l.push(g,M,x),l.push(M,T,x)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function jo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Ef(i))i.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ef(i[0])){const o=[];for(let r=0,a=i.length;r<a;r++)o[r]=i[r].clone();e[t][n]=o}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zn(s){const e={};for(let t=0;t<s.length;t++){const n=jo(s[t]);for(const i in n)e[i]=n[i]}return e}function Ef(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Fx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hm(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const dm={clone:jo,merge:Zn};var Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fs extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jo(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new E().fromArray(i.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kx extends Fs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ve extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class li extends ve{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gx extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hx extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function As(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Hr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Vx(s){function e(i,o){return s[i]-s[o]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Af(s,e,t){const n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){const a=t[o]*e;for(let l=0;l!==e;++l)i[r++]=s[a+l]}return i}function Wx(s,e,t,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push(...r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=s[i++];while(o!==void 0)}class tr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],o=t[n-1];e:{t:{let r;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=t[++n],e<i)break t}r=t.length;break n}if(!(e>=o)){const a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=t[--n-1],e>=o)break t}r=n,n=0;break n}break e}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i;for(let r=0;r!==i;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Xx extends tr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(e,t,n){const i=this.parameterPositions;let o=e-2,r=e+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Bo:o=e,a=2*t-n;break;case kl:o=i.length-2,a=t+i[o]-i[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bo:r=e,l=2*n-t;break;case kl:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*_+.5*p,x=f*m-f*_;for(let I=0;I!==a;++I)o[I]=g*r[h+I]+M*r[c+I]+T*r[l+I]+x*r[u+I];return o}}class um extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}}class Yx extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class qx extends tr{interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(i-t),_=1-p;for(let m=0;m!==a;++m)o[m]=r[c+m]*_+r[l+m]*p;return o}const d=a*2,f=e-1;for(let p=0;p!==a;++p){const _=r[c+p],m=r[l+p],g=f*d+p*2,M=u[g],T=u[g+1],x=e*d+p*2,I=h[x],b=h[x+1],v=Kx(n,t,M,I,i);o[p]=fm(v,_,T,b,m)}return o}}function fm(s,e,t,n,i){const o=1-s;return o*o*o*e+3*o*o*s*t+3*o*s*s*n+s*s*s*i}function Zx(s,e,t,n,i){const o=1-s;return 3*o*o*(t-e)+6*o*s*(n-t)+3*s*s*(i-n)}function Kx(s,e,t,n,i){let o=(s-e)/(i-e);for(let r=0;r<8;r++){const a=fm(o,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=Zx(o,e,t,n,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}class Ti{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Hr(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new qx(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break;case Wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Hr(this.settings)&&(Rf(this.settings.inTangents,e),Rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Hr(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let o=0,r=i-1;for(;o!==i&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,o=n.length;o===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){_t("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Wg(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vc,o=e.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Hr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Rf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Cf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=ea;class nr extends Ti{constructor(e,t,n){super(e,t,n)}}nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=jr;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class pm extends Ti{constructor(e,t,n,i){super(e,t,n,i)}}pm.prototype.ValueTypeName="color";class oa extends Ti{constructor(e,t,n,i){super(e,t,n,i)}}oa.prototype.ValueTypeName="number";class $x extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(o,0,r,c-a,r,c,l);return o}}class ra extends Ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new $x(this.times,this.values,this.getValueSize(),e)}}ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;class ir extends Ti{constructor(e,t,n){super(e,t,n)}}ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=jr;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;class ql extends Ti{constructor(e,t,n,i){super(e,t,n,i)}}ql.prototype.ValueTypeName="vector";class gd{constructor(e="",t=-1,n=[],i=Od){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Qx(n[r]).scale(i));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o.userData=JSON.parse(e.userData||"{}"),o}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let o=0,r=n.length;o!==r;++o)t.push(Ti.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=Vx(l);l=Af(l,1,h),c=Af(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new oa(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(o);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Jx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oa;case"vector":case"vector2":case"vector3":case"vector4":return ql;case"color":return pm;case"quaternion":return ra;case"bool":case"boolean":return nr;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Qx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Jx(s.type);if(s.times===void 0){const n=[],i=[];Wx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Hr(s.settings)&&(t.settings={inTangents:As(s.settings.inTangents,Float32Array),outTangents:As(s.settings.outTangents,Float32Array)}),t}const ls={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Pf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Pf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Pf(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jx{constructor(e,t,n){const i=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const e_=new jx;class ao{constructor(e){this.manager=e!==void 0?e:e_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,o){n.load(e,i,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ao.DEFAULT_MATERIAL_NAME="__DEFAULT";const ts={};class t_ extends Error{constructor(e,t){super(e),this.response=t}}class Zl extends ao{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=ls.get(`file:${e}`);if(o!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:i});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ts[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const m=new ReadableStream({start(g){M();function M(){u.read().then(({done:T,value:x})=>{if(T)g.close();else{_+=x.byteLength;const I=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let b=0,v=h.length;b<v;b++){const y=h[b];y.onProgress&&y.onProgress(I)}g.enqueue(x),M()}},T=>{g.error(T)})}}});return new Response(m)}else throw new t_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ls.add(`file:${e}`,c);const h=ts[e];delete ts[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ao=new WeakMap;class n_ extends ao{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ls.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let u=Ao.get(r);u===void 0&&(u=[],Ao.set(r,u)),u.push({onLoad:t,onError:i})}return r}const a=na("img");function l(){h(),t&&t(this);const u=Ao.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ao.delete(this),o.manager.itemEnd(e)}function c(u){h(),i&&i(u),ls.remove(`image:${e}`);const d=Ao.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}Ao.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ls.add(`image:${e}`,a),o.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class i_ extends ao{constructor(e){super(e)}load(e,t,n,i){const o=new Nn,r=new n_(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,i),o}}class nc extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class s_ extends nc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const _h=new vt,If=new E,Lf=new E;class Zd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=i?i.z/o.x:1,a=i?i.w/o.y:1,l=i?i.x/o.x:0,c=i?i.y/o.y:0;e.coordinateSystem===ta||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vl=new E,Ml=new xi,Pi=new E;class mm extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,Ml,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vl,Ml,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new E,Nf=new wt,Df=new wt;class jn extends mm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Df),t.subVectors(Df,Nf)}setViewOffset(e,t,n,i,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class o_ extends Zd{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Jo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(n!==t.fov||i!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=i,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class r_ extends nc{constructor(e,t,n=0,i=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new o_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class a_ extends Zd{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class l_ extends nc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new a_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Kd extends mm{constructor(e=-1,t=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class c_ extends Zd{constructor(){super(new Kd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xd extends nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new c_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ds{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const vh=new WeakMap;class h_ extends ao{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ls.get(`image-bitmap:${e}`);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{vh.has(r)===!0?(i&&i(vh.get(r)),o.manager.itemError(e),o.manager.itemEnd(e)):(t&&t(c),o.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(`image-bitmap:${e}`,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){i&&i(c),vh.set(l,c),ls.remove(`image-bitmap:${e}`),o.manager.itemError(e),o.manager.itemEnd(e)});ls.add(`image-bitmap:${e}`,l),o.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ro=-90,Co=1;class _d extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new jn(Ro,Co,e,t);i.layers=this.layers,this.add(i);const o=new jn(Ro,Co,e,t);o.layers=this.layers,this.add(o);const r=new jn(Ro,Co,e,t);r.layers=this.layers,this.add(r);const a=new jn(Ro,Co,e,t);a.layers=this.layers,this.add(a);const l=new jn(Ro,Co,e,t);l.layers=this.layers,this.add(l);const c=new jn(Ro,Co,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class d_ extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class u_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,o,r;switch(t){case"quaternion":i=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,o=e*i+i;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==i;++a)n[o+a]=n[a];r=t}else{r+=t;const a=t/r;this._mixBufferRegion(n,o,0,a,i)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-o,t)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let o=n,r=i;o!==r;++o)t[o]=t[i+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,o){if(i>=.5)for(let r=0;r!==o;++r)e[t+r]=e[n+r]}_slerp(e,t,n,i){xi.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,o){const r=this._workIndex*o;xi.multiplyQuaternionsFlat(e,r,e,t,e,n),xi.slerpFlat(e,t,e,t,e,r,i)}_lerp(e,t,n,i,o){const r=1-i;for(let a=0;a!==o;++a){const l=t+a;e[l]=e[l]*r+e[n+a]*i}}_lerpAdditive(e,t,n,i,o){for(let r=0;r!==o;++r){const a=t+r;e[a]=e[a]+e[n+r]*i}}}const $d="\\[\\]\\.:\\/",f_=new RegExp("["+$d+"]","g"),Jd="[^"+$d+"]",p_="[^"+$d.replace("\\.","")+"]",m_=/((?:WC+[\/:])*)/.source.replace("WC",Jd),g_=/(WCOD+)?/.source.replace("WCOD",p_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),__=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),v_=new RegExp("^"+m_+g_+x_+__+"$"),M_=["material","materials","bones","map"];class y_{constructor(e,t,n){const i=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class jt{constructor(e,t,n){this.path=t,this.parsedPath=n||jt.parseTrackName(t),this.node=jt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new jt.Composite(e,t,n):new jt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f_,"")}static parseTrackName(e){const t=v_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const o=n.nodeName.substring(i+1);M_.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let o=t.propertyIndex;if(e||(e=jt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}jt.Composite=y_;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class S_{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const o=t.tracks,r=o.length,a=new Array(r),l={endingStart:Fo,endingEnd:Fo};for(let c=0;c!==r;++c){const h=o[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ig,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,o=e._clip.duration,r=o/i,a=i/o;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,o=i.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=o,l[1]=o+n,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const o=this._startTime;if(o!==null){const l=(e-o)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ng:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case Od:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,o=this._loopCount;const r=n===Lg;if(e===0)return o===-1?i:r&&(o&1)===1?t-i:i;if(n===Pg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(o===-1&&(e>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,o+=Math.abs(a);const l=this.repetitions-o;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=o,this.time=i;if(r&&(o&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Bo,i.endingEnd=Bo):(e?i.endingStart=this.zeroSlopeAtStart?Bo:Fo:i.endingStart=kl,t?i.endingEnd=this.zeroSlopeAtEnd?Bo:Fo:i.endingEnd=kl)}_scheduleFading(e,t,n){const i=this._mixer,o=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=o,l[0]=t,a[1]=o+e,l[1]=n,this}}const b_=new Float32Array(1);class T_ extends zs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,o=i.length,r=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==o;++u){const d=i[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,r[u]=p;else{if(p=r[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new u_(jt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,o=this._actionsByClip[i];this._bindAction(e,o&&o.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const o=t[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const o=t[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,o=this._actionsByClip;let r=o[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,o[t]=r;else{const a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),r.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const o=e._clip.uuid,r=this._actionsByClip,a=r[o],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[o],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const o=t[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,o=this._bindings;let r=i[t];r===void 0&&(r={},i[t]=r),r[n]=e,e._cacheIndex=o.length,o.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[o],Object.keys(a).length===0&&delete r[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,o=t[i];e._cacheIndex=i,t[i]=e,o._cacheIndex=n,t[n]=o}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new um(new Float32Array(2),new Float32Array(2),1,b_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,o=t[i];e.__cacheIndex=i,t[i]=e,o.__cacheIndex=n,t[n]=o}clipAction(e,t,n){const i=t||this._root,o=i.uuid;let r=typeof e=="string"?gd.findByName(i,e):e;const a=r!==null?r.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Od),l!==void 0){const u=l.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new S_(this,r,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,o),h}existingAction(e,t){const n=t||this._root,i=n.uuid,o=typeof e=="string"?gd.findByName(n,e):e,r=o?o.uuid:e,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,o=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,o,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,o=i[n];if(o!==void 0){const r=o.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,o=i[t];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Of(s,e,t,n){const i=w_(n);switch(t){case Vp:return s*e;case Id:return s*e/i.components*i.byteLength;case Ld:return s*e/i.components*i.byteLength;case oo:return s*e*2/i.components*i.byteLength;case Nd:return s*e*2/i.components*i.byteLength;case Wp:return s*e*3/i.components*i.byteLength;case Si:return s*e*4/i.components*i.byteLength;case Dd:return s*e*4/i.components*i.byteLength;case Pl:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bh:case kh:return Math.max(s,16)*Math.max(e,8)/4;case Fh:case zh:return Math.max(s,8)*Math.max(e,8)/2;case Gh:case Hh:case Wh:case Xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vh:case Bl:case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case jh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ed:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case td:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case id:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ad:case ld:case cd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hd:case dd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zl:case ud:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(s){switch(s){case ri:case zp:return{byteLength:1,components:1};case Qr:case kp:case Gi:return{byteLength:2,components:1};case Cd:case Pd:return{byteLength:2,components:4};case ki:case Rd:case mi:return{byteLength:4,components:1};case Gp:case Hp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ed}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ed);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gm(){let s=null,e=!1,t=null,n=null;function i(o,r){n=s.requestAnimationFrame(i),t(o,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function E_(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var A_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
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
#endif`,C_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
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
#endif`,D_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,G_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_v=`#ifdef USE_ENVMAP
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
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Tv=`uniform sampler2D dfgLUT;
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
}`,wv=`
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,$v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dM=`float getShadowMask() {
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
}`,uM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,pM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mM=`#ifdef USE_SKINNING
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
#endif`,gM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AM=`uniform sampler2D t2D;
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`uniform float backgroundBlurriness;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`#include <common>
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
}`,NM=`#if DEPTH_PACKING == 3200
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
}`,DM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`uniform float scale;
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
}`,zM=`uniform vec3 diffuse;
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
}`,kM=`#include <common>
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
}`,GM=`uniform vec3 diffuse;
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
}`,HM=`#define LAMBERT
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
}`,VM=`#define LAMBERT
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
}`,WM=`#define MATCAP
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
}`,XM=`#define MATCAP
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
}`,YM=`#define NORMAL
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
}`,qM=`#define NORMAL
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
}`,ZM=`#define PHONG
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
}`,KM=`#define PHONG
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
}`,$M=`#define STANDARD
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
}`,JM=`#define STANDARD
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
}`,QM=`#define TOON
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
}`,jM=`#define TOON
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
}`,ey=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,oy=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:A_,alphahash_pars_fragment:R_,alphamap_fragment:C_,alphamap_pars_fragment:P_,alphatest_fragment:I_,alphatest_pars_fragment:L_,aomap_fragment:N_,aomap_pars_fragment:D_,batching_pars_vertex:O_,batching_vertex:U_,begin_vertex:F_,beginnormal_vertex:B_,bsdfs:z_,iridescence_fragment:k_,bumpmap_pars_fragment:G_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:W_,clipping_planes_vertex:X_,color_fragment:Y_,color_pars_fragment:q_,color_pars_vertex:Z_,color_vertex:K_,common:$_,defaultnormal_vertex:J_,displacementmap_pars_vertex:Q_,displacementmap_vertex:j_,emissivemap_fragment:ev,emissivemap_pars_fragment:tv,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:sv,envmap_common_pars_fragment:ov,envmap_pars_fragment:rv,envmap_pars_vertex:av,envmap_physical_pars_fragment:_v,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:hv,fog_fragment:dv,fog_pars_fragment:uv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:xv,lights_toon_fragment:vv,lights_toon_pars_fragment:Mv,lights_phong_fragment:yv,lights_phong_pars_fragment:Sv,lights_physical_fragment:bv,lights_physical_pars_fragment:Tv,lights_fragment_begin:wv,lights_fragment_maps:Ev,lights_fragment_end:Av,lightprobes_pars_fragment:Rv,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Pv,logdepthbuf_pars_vertex:Iv,logdepthbuf_vertex:Lv,map_fragment:Nv,map_pars_fragment:Dv,map_particle_fragment:Ov,map_particle_pars_fragment:Uv,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:Bv,morphinstance_vertex:zv,morphcolor_vertex:kv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Vv,normal_fragment_begin:Wv,normal_fragment_maps:Xv,normal_pars_fragment:Yv,normal_pars_vertex:qv,normal_vertex:Zv,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:$v,clearcoat_normal_fragment_maps:Jv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:jv,opaque_fragment:eM,packing:tM,premultiplied_alpha_fragment:nM,project_vertex:iM,dithering_fragment:sM,dithering_pars_fragment:oM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:aM,shadowmap_pars_fragment:lM,shadowmap_pars_vertex:cM,shadowmap_vertex:hM,shadowmask_pars_fragment:dM,skinbase_vertex:uM,skinning_pars_vertex:fM,skinning_vertex:pM,skinnormal_vertex:mM,specularmap_fragment:gM,specularmap_pars_fragment:xM,tonemapping_fragment:_M,tonemapping_pars_fragment:vM,transmission_fragment:MM,transmission_pars_fragment:yM,uv_pars_fragment:SM,uv_pars_vertex:bM,uv_vertex:TM,worldpos_vertex:wM,background_vert:EM,background_frag:AM,backgroundCube_vert:RM,backgroundCube_frag:CM,cube_vert:PM,cube_frag:IM,depth_vert:LM,depth_frag:NM,distance_vert:DM,distance_frag:OM,equirect_vert:UM,equirect_frag:FM,linedashed_vert:BM,linedashed_frag:zM,meshbasic_vert:kM,meshbasic_frag:GM,meshlambert_vert:HM,meshlambert_frag:VM,meshmatcap_vert:WM,meshmatcap_frag:XM,meshnormal_vert:YM,meshnormal_frag:qM,meshphong_vert:ZM,meshphong_frag:KM,meshphysical_vert:$M,meshphysical_frag:JM,meshtoon_vert:QM,meshtoon_frag:jM,points_vert:ey,points_frag:ty,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:oy},ke={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Ni={basic:{uniforms:Zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Zn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Zn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new dt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Zn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Zn([ke.points,ke.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Zn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Zn([ke.common,ke.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Zn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Zn([ke.sprite,ke.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Zn([ke.common,ke.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Zn([ke.lights,ke.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ni.physical={uniforms:Zn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const yl={r:0,b:0,g:0},ry=new vt,xm=new yt;xm.set(-1,0,0,0,1,0,0,0,1);function ay(s,e,t,n,i,o){const r=new dt(0);let a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){const x=M.backgroundBlurriness>0;T=e.get(T,x)}return T}function p(M){let T=!1;const x=f(M);x===null?m(r,a):x&&x.isColor&&(m(x,1),T=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,T){const x=f(T);x&&x.isCubeTexture?(c===void 0&&(c=new P(new Y(1,1,1),new Fs({name:"BackgroundCubeMaterial",uniforms:jo(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=Bt.getTransfer(x.colorSpace)!==tn,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new P(new Ft(2,2),new Fs({name:"BackgroundMaterial",uniforms:jo(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(x.colorSpace)!==tn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(yl,hm(s)),t.buffers.color.setClear(yl.r,yl.g,yl.b,T,o)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,T=1){r.set(M),a=T,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(r,a)},render:p,addToRenderList:_,dispose:g}}function ly(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(B,H,J,k,ne){let re=!1;const j=u(B,k,J,H);o!==j&&(o=j,c(o.object)),re=f(B,k,J,ne),re&&p(B,k,J,ne),ne!==null&&e.update(ne,s.ELEMENT_ARRAY_BUFFER),(re||r)&&(r=!1,x(B,H,J,k),ne!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function u(B,H,J,k){const ne=k.wireframe===!0;let re=n[H.id];re===void 0&&(re={},n[H.id]=re);const j=B.isInstancedMesh===!0?B.id:0;let we=re[j];we===void 0&&(we={},re[j]=we);let ce=we[J.id];ce===void 0&&(ce={},we[J.id]=ce);let fe=ce[ne];return fe===void 0&&(fe=d(l()),ce[ne]=fe),fe}function d(B){const H=[],J=[],k=[];for(let ne=0;ne<t;ne++)H[ne]=0,J[ne]=0,k[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:k,object:B,attributes:{},index:null}}function f(B,H,J,k){const ne=o.attributes,re=H.attributes;let j=0;const we=J.getAttributes();for(const ce in we)if(we[ce].location>=0){const ye=ne[ce];let Ve=re[ce];if(Ve===void 0&&(ce==="instanceMatrix"&&B.instanceMatrix&&(Ve=B.instanceMatrix),ce==="instanceColor"&&B.instanceColor&&(Ve=B.instanceColor)),ye===void 0||ye.attribute!==Ve||Ve&&ye.data!==Ve.data)return!0;j++}return o.attributesNum!==j||o.index!==k}function p(B,H,J,k){const ne={},re=H.attributes;let j=0;const we=J.getAttributes();for(const ce in we)if(we[ce].location>=0){let ye=re[ce];ye===void 0&&(ce==="instanceMatrix"&&B.instanceMatrix&&(ye=B.instanceMatrix),ce==="instanceColor"&&B.instanceColor&&(ye=B.instanceColor));const Ve={};Ve.attribute=ye,ye&&ye.data&&(Ve.data=ye.data),ne[ce]=Ve,j++}o.attributes=ne,o.attributesNum=j,o.index=k}function _(){const B=o.newAttributes;for(let H=0,J=B.length;H<J;H++)B[H]=0}function m(B){g(B,0)}function g(B,H){const J=o.newAttributes,k=o.enabledAttributes,ne=o.attributeDivisors;J[B]=1,k[B]===0&&(s.enableVertexAttribArray(B),k[B]=1),ne[B]!==H&&(s.vertexAttribDivisor(B,H),ne[B]=H)}function M(){const B=o.newAttributes,H=o.enabledAttributes;for(let J=0,k=H.length;J<k;J++)H[J]!==B[J]&&(s.disableVertexAttribArray(J),H[J]=0)}function T(B,H,J,k,ne,re,j){j===!0?s.vertexAttribIPointer(B,H,J,ne,re):s.vertexAttribPointer(B,H,J,k,ne,re)}function x(B,H,J,k){_();const ne=k.attributes,re=J.getAttributes(),j=H.defaultAttributeValues;for(const we in re){const ce=re[we];if(ce.location>=0){let fe=ne[we];if(fe===void 0&&(we==="instanceMatrix"&&B.instanceMatrix&&(fe=B.instanceMatrix),we==="instanceColor"&&B.instanceColor&&(fe=B.instanceColor)),fe!==void 0){const ye=fe.normalized,Ve=fe.itemSize,lt=e.get(fe);if(lt===void 0)continue;const ue=lt.buffer,Pe=lt.type,Ue=lt.bytesPerElement,Ge=Pe===s.INT||Pe===s.UNSIGNED_INT||fe.gpuType===Rd;if(fe.isInterleavedBufferAttribute){const Ee=fe.data,it=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,zt=fe.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Ke=0;Ke<ce.locationSize;Ke++)g(ce.location+Ke,Ee.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ke=0;Ke<ce.locationSize;Ke++)m(ce.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Ke=0;Ke<ce.locationSize;Ke++)T(ce.location+Ke,Ve/ce.locationSize,Pe,ye,it*Ue,(zt+Ve/ce.locationSize*Ke)*Ue,Ge)}else{if(fe.isInstancedBufferAttribute){for(let Ee=0;Ee<ce.locationSize;Ee++)g(ce.location+Ee,fe.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ee=0;Ee<ce.locationSize;Ee++)m(ce.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Ee=0;Ee<ce.locationSize;Ee++)T(ce.location+Ee,Ve/ce.locationSize,Pe,ye,Ve*Ue,Ve/ce.locationSize*Ee*Ue,Ge)}}else if(j!==void 0){const ye=j[we];if(ye!==void 0)switch(ye.length){case 2:s.vertexAttrib2fv(ce.location,ye);break;case 3:s.vertexAttrib3fv(ce.location,ye);break;case 4:s.vertexAttrib4fv(ce.location,ye);break;default:s.vertexAttrib1fv(ce.location,ye)}}}}M()}function I(){L();for(const B in n){const H=n[B];for(const J in H){const k=H[J];for(const ne in k){const re=k[ne];for(const j in re)h(re[j].object),delete re[j];delete k[ne]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;const H=n[B.id];for(const J in H){const k=H[J];for(const ne in k){const re=k[ne];for(const j in re)h(re[j].object),delete re[j];delete k[ne]}}delete n[B.id]}function v(B){for(const H in n){const J=n[H];for(const k in J){const ne=J[k];if(ne[B.id]===void 0)continue;const re=ne[B.id];for(const j in re)h(re[j].object),delete re[j];delete ne[B.id]}}}function y(B){for(const H in n){const J=n[H],k=B.isInstancedMesh===!0?B.id:0,ne=J[k];if(ne!==void 0){for(const re in ne){const j=ne[re];for(const we in j)h(j[we].object),delete j[we];delete ne[re]}delete J[k],Object.keys(J).length===0&&delete n[H]}}}function L(){O(),r=!0,o!==i&&(o=i,c(o.object))}function O(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:O,dispose:I,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function cy(s,e,t){let n;function i(l){n=l}function o(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function hy(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(v){return!(v!==Si&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const y=v===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ri&&v!==mi&&!y&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,maxSamples:I,samples:b}}function dy(s){const e=this;let t=null,n=0,i=!1,o=!1;const r=new Es,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||o&&!m)o?h(null):c();else{const M=o?0:n,T=M*4;let x=g.clippingState||null;l.value=x,x=h(p,d,T,f);for(let I=0;I!==T;++I)x[I]=t[I];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,x=f;T!==_;++T,x+=4)r.copy(u[T]).applyMatrix4(M,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Qd extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new am(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Y(5,5,5),o=new Fs({name:"CubemapFromEquirect",uniforms:jo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Ho});o.uniforms.tEquirect.value=t;const r=new P(i,o),a=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Vn),new _d(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(o)}}const Uf=256,uy=3,fy=20,_m=256,vm=16,py=3,my=new E,gy=new dt;class aa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _d(1,10,null),this._boxMesh=new P(new Y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,o={}){const{size:r=256,position:a=my}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(gy));const m=new _d(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uf,Jp(e))}_fromTexture(e,t){e.mapping===Ko||e.mapping===Jr?this._setSize(e.image.length===0?Uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ff(e,!1,!1),n=Math.log2(e)-uy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,o=this._cubeCamera;i.material=n,o.renderTarget=e,o.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ko||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=_y());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/vm);for(let r=0;r<=n;r++){const a=aa.lodToRoughness(r,n);if(r>n-py)o.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vy());const n=this._blurMaterial,i=n.uniforms,o=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=o.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(o,0,n)}}function Ff(s,e,t){return new Qd(s,{minFilter:Oi,generateMipmaps:e,type:Gi,colorSpace:ti,depthBuffer:t})}function la(s,e,t){return new Fs({name:s,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:$n,blending:Ho,depthTest:!1,depthWrite:!1})}function xy(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function _y(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`)}function vy(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fy}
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
	`)}function Bf(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function My(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===Gc||f===Hc)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new Qd(p.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Gc||f===Hc,_=f===Ko||f===Jr;if(p||_){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new aa(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new aa(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Gc?d.mapping=Ko:f===Hc&&(d.mapping=Jr),d}function l(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function yy(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Vo("WebGLRenderer: "+n+" extension not supported."),i}}}function Sy(s,e,t,n){const i={},o=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],r.unregister(p);const _=o.get(p);_&&(e.remove(_),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],s.ARRAY_BUFFER)}function u(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?im:nm,x=new T(Math.ceil(M/3)*6,1),I=x.array;if(_!==null){const v=_.array;g=_.version;for(let y=0,L=0;y<M;y+=3){const O=v[y+0],B=v[y+1],H=v[y+2];I[L++]=O,I[L++]=B,I[L++]=B,I[L++]=H,I[L++]=H,I[L++]=O}}else{g=m.version;for(let v=0,y=0;v<M;v+=3){const L=v+0,O=v+1,B=v+2;I[y++]=L,I[y++]=O,I[y++]=O,I[y++]=B,I[y++]=B,I[y++]=L}}x.version=g;const b=o.get(p);b&&e.remove(b),o.set(p,x)}function d(p){const _=o.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return o.get(p)}function f(){for(const p in i){const _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function by(s,e,t){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,d){s.drawElements(n,d,o,u*r),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,o,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ty(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=a*(o/3);break;case s.LINES:t.lines+=a*(o/2);break;case s.LINE_STRIP:t.lines+=a*(o-1);break;case s.LINE_LOOP:t.lines+=a*o;break;case s.POINTS:t.points+=a*o;break;default:_t("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function wy(s,e,t){const n=new WeakMap,i=new nn;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let x=a.attributes.position.count*T,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*I*4*u),v=new Qp(b,x,I,u);v.type=mi,v.needsUpdate=!0;const y=T*4;for(let O=0;O<u;O++){const B=m[O],H=g[O],J=M[O],k=x*I*4*O;for(let ne=0;ne<B.count;ne++){const re=ne*y;f===!0&&(i.fromBufferAttribute(B,ne),b[k+re+0]=i.x,b[k+re+1]=i.y,b[k+re+2]=i.z,b[k+re+3]=0),p===!0&&(i.fromBufferAttribute(H,ne),b[k+re+4]=i.x,b[k+re+5]=i.y,b[k+re+6]=i.z,b[k+re+7]=0),_===!0&&(i.fromBufferAttribute(J,ne),b[k+re+8]=i.x,b[k+re+9]=i.y,b[k+re+10]=i.z,b[k+re+11]=J.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new wt(x,I)},n.set(a,d),a.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function Ey(s,e,t,n,i){let o=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,d=e.get(c,u);if(o.get(d)!==h&&(e.update(d),o.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==h&&(f.update(),o.set(f,h))}return d}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}const Ay={[Ip]:"LINEAR_TONE_MAPPING",[Lp]:"REINHARD_TONE_MAPPING",[Np]:"CINEON_TONE_MAPPING",[Ad]:"ACES_FILMIC_TONE_MAPPING",[Op]:"AGX_TONE_MAPPING",[Up]:"NEUTRAL_TONE_MAPPING",[Dp]:"CUSTOM_TONE_MAPPING"};function Ry(s,e,t,n,i,o){const r=new Ui(e,t,{type:s,depthBuffer:i,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new $t;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const u=new kx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new P(h,u),f=new Kd(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,M=null,T=[],x=!1;this.setSize=function(I,b){r.setSize(I,b),a!==null&&a.setSize(I,b),l!==null&&l.setSize(I,b);for(let v=0;v<T.length;v++){const y=T[v];y.setSize&&y.setSize(I,b)}},this.setEffects=function(I){T=I,x=T.length>0&&T[0].isRenderPass===!0;const b=r.width,v=r.height;T.length>0&&a===null&&(a=new Ui(b,v,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(b,v,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&T.some(L=>L.needsDepthTexture===!0);y!==(r.depthTexture!==null)&&(y===!0&&c===null&&(c=new Qo(b,v),o===!0&&(c.format=Ls,c.type=$o)),r.dispose(),r.depthTexture=y?c:null,r.resolveDepthBuffer=y,r.storeMultisampledDepthBuffer=y);for(let L=0;L<T.length;L++){const O=T[L];O.setSize&&O.setSize(b,v),y&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(I,b){if(m||I.toneMapping===hs&&T.length===0)return!1;if(M=b,b!==null){const v=b.width,y=b.height;(r.width!==v||r.height!==y)&&this.setSize(v,y)}return x===!1&&I.setRenderTarget(r),g=I.toneMapping,I.toneMapping=hs,!0},this.hasRenderPass=function(){return x},this.end=function(I,b){I.toneMapping=g,m=!0;let v=r,y=a;for(let L=0;L<T.length;L++){const O=T[L];O.enabled!==!1&&(O.render(I,y,v,b),O.needsSwap!==!1&&(v=y,y=y===a?l:a))}if(p!==I.outputColorSpace||_!==I.toneMapping){p=I.outputColorSpace,_=I.toneMapping,u.defines={},Bt.getTransfer(p)===tn&&(u.defines.SRGB_TRANSFER="");const L=Ay[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,I.setRenderTarget(M),I.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Mm=new Nn,ym=new Qo(1,1),Sm=new lm(1),bm=new Qp,Tm=new px,wm=new am,kf=[],Gf=[],Hf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function sr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let o=kf[i];if(o===void 0&&(o=new Float32Array(i),kf[i]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,s[r].toArray(o,a)}return o}function Dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function On(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ic(s,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Cy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Py(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2fv(this.addr,e),On(t,e)}}function Iy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;s.uniform3fv(this.addr,e),On(t,e)}}function Ly(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4fv(this.addr,e),On(t,e)}}function Ny(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Dn(t,n))return;Wf.set(n),s.uniformMatrix2fv(this.addr,!1,Wf),On(t,n)}}function Dy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Dn(t,n))return;Vf.set(n),s.uniformMatrix3fv(this.addr,!1,Vf),On(t,n)}}function Oy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Dn(t,n))return;Hf.set(n),s.uniformMatrix4fv(this.addr,!1,Hf),On(t,n)}}function Uy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2iv(this.addr,e),On(t,e)}}function By(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3iv(this.addr,e),On(t,e)}}function zy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4iv(this.addr,e),On(t,e)}}function ky(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Gy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2uiv(this.addr,e),On(t,e)}}function Hy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3uiv(this.addr,e),On(t,e)}}function Vy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4uiv(this.addr,e),On(t,e)}}function sc(s){return s.version===0&&(s.compareFunction=Zp,s.needsUpdate=!0),s}function Wy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?o=sc(ym):o=Mm,t.setTexture2D(e||o,i)}function Xy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tm,i)}function Yy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=sc(Sm):o=wm,t.setTextureCube(e||o,i)}function qy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bm,i)}function Zy(s){switch(s){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Ny;case 35675:return Dy;case 35676:return Oy;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Gy;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return qy}}function Ky(s,e){s.uniform1fv(this.addr,e)}function $y(s,e){const t=sr(e,this.size,2);s.uniform2fv(this.addr,t)}function Jy(s,e){const t=sr(e,this.size,3);s.uniform3fv(this.addr,t)}function Qy(s,e){const t=sr(e,this.size,4);s.uniform4fv(this.addr,t)}function jy(s,e){const t=sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function eS(s,e){const t=sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tS(s,e){const t=sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nS(s,e){s.uniform1iv(this.addr,e)}function iS(s,e){s.uniform2iv(this.addr,e)}function sS(s,e){s.uniform3iv(this.addr,e)}function oS(s,e){s.uniform4iv(this.addr,e)}function rS(s,e){s.uniform1uiv(this.addr,e)}function aS(s,e){s.uniform2uiv(this.addr,e)}function lS(s,e){s.uniform3uiv(this.addr,e)}function cS(s,e){s.uniform4uiv(this.addr,e)}function hS(s,e,t){const n=this.cache,i=e.length,o=ic(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),On(n,o));let r;this.type===s.SAMPLER_2D_SHADOW?r=sc(ym):r=Mm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||r,o[a])}function dS(s,e,t){const n=this.cache,i=e.length,o=ic(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),On(n,o));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Tm,o[r])}function uS(s,e,t){const n=this.cache,i=e.length,o=ic(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),On(n,o));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sc(Sm):r=wm;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||r,o[a])}function fS(s,e,t){const n=this.cache,i=e.length,o=ic(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),On(n,o));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||bm,o[r])}function pS(s){switch(s){case 5126:return Ky;case 35664:return $y;case 35665:return Jy;case 35666:return Qy;case 35674:return jy;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return sS;case 35669:case 35673:return oS;case 5125:return rS;case 36294:return aS;case 36295:return lS;case 36296:return cS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return fS}}class mS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zy(t.type)}}class gS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}}class xS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(e,t[a.id],n)}}}const Mh=/(\w+)(\])?(\[|\.)?/g;function Xf(s,e){s.seq.push(e),s.map[e.id]=e}function _S(s,e,t){const n=s.name,i=n.length;for(Mh.lastIndex=0;;){const o=Mh.exec(n),r=Mh.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Xf(t,c===void 0?new mS(a,s,e):new gS(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new xS(a),Xf(t,u)),t=u}}}class Dl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);_S(a,l,this)}const i=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):o.push(r);i.length>0&&(this.seq=i.concat(o))}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Yf(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const vS=37297;let MS=0;function yS(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const qf=new yt;function SS(s){Bt._getMatrix(qf,Bt.workingColorSpace,s);const e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(s)){case Gl:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zf(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),o=(s.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+yS(s.getShaderSource(e),a)}else return o}function bS(s,e){const t=SS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const TS={[Ip]:"Linear",[Lp]:"Reinhard",[Np]:"Cineon",[Ad]:"ACESFilmic",[Op]:"AgX",[Up]:"Neutral",[Dp]:"Custom"};function wS(s,e){const t=TS[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sl=new E;function ES(){Bt.getLuminanceCoefficients(Sl);const s=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function RS(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function CS(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(e,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:s.getAttribLocation(e,r),locationSize:a}}return t}function Vr(s){return s!==""}function Kf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $f(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(s){return s.replace(PS,IS)}function IS(s,e){const t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}const LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(s){return s.replace(LS,NS)}function NS(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Qf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const DS={[Rl]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function OS(s){return DS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const US={[Jr]:"ENVMAP_MODE_REFRACTION"};function FS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":US[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const BS={[Pp]:"ENVMAP_BLENDING_MULTIPLY",[Ag]:"ENVMAP_BLENDING_MIX",[Rg]:"ENVMAP_BLENDING_ADD"};function zS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":BS[s.combine]||"ENVMAP_BLENDING_NONE"}function kS(s,e,t,n){const i=s.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=OS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=FS(t),u=zS(t),d=AS(t),f=RS(o),p=i.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vr).join(`
`),m.length>0&&(m+=`
`)):(_=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),m=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?Lt.tonemapping_pars_fragment:"",t.toneMapping!==hs?wS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,bS("linearToOutputTexel",t.outputColorSpace),ES(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),r=vd(r),r=Kf(r,t),r=$f(r,t),a=vd(a),a=Kf(a,t),a=$f(a,t),r=Jf(r),a=Jf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+_+r,T=g+m+a,x=Yf(i,i.VERTEX_SHADER,M),I=Yf(i,i.FRAGMENT_SHADER,T);i.attachShader(p,x),i.attachShader(p,I),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(O){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(p)||"",H=i.getShaderInfoLog(x)||"",J=i.getShaderInfoLog(I)||"",k=B.trim(),ne=H.trim(),re=J.trim();let j=!0,we=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,I);else{const ce=Zf(i,x,"vertex"),fe=Zf(i,I,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+k+`
`+ce+`
`+fe)}else k!==""?tt("WebGLProgram: Program Info Log:",k):(ne===""||re==="")&&(we=!1);we&&(O.diagnostics={runnable:j,programLog:k,vertexShader:{log:ne,prefix:_},fragmentShader:{log:re,prefix:m}})}i.deleteShader(x),i.deleteShader(I),v=new Dl(i,p),y=CS(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,vS)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=I,this}let GS=0;class HS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new VS(e),t.set(e,n)),n}}class VS{constructor(e){this.id=GS++,this.code=e,this.usedTimes=0}}function WS(s){return s===oo||s===Bl||s===zl}function XS(s,e,t,n,i,o){const r=new jp,a=new HS,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,L,O,B,H){const J=O.fog,k=B.geometry,ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,re=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=e.get(v.envMap||ne,re),we=d[v.type];let ce=n.precision;v.precision!==null&&(ce=n.getMaxPrecision(v.precision),ce!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",ce,"instead."));const fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ye=fe!==void 0?fe.length:0;let Ve=0;k.morphAttributes.position!==void 0&&(Ve=1),k.morphAttributes.normal!==void 0&&(Ve=2),k.morphAttributes.color!==void 0&&(Ve=3);let lt,ue,Pe,Ue;if(we){const Be=Ni[we];lt=Be.vertexShader,ue=Be.fragmentShader}else{lt=v.vertexShader,ue=v.fragmentShader;const Be=a.getVertexShaderStage(v),Yt=a.getFragmentShaderStage(v);a.update(v,Be,Yt),Pe=Be.id,Ue=Yt.id}const Ge=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),it=B.isInstancedMesh===!0,zt=B.isBatchedMesh===!0,Ke=!!v.map,St=!!v.matcap,It=!!j,xt=It&&j.isPMREMTexture===!0,kt=!!v.aoMap,sn=!!v.lightMap,fn=!!v.bumpMap&&v.wireframe===!1,Wt=!!v.normalMap,Mn=!!v.displacementMap,Xt=!!v.emissiveMap,_n=!!v.metalnessMap,W=!!v.roughnessMap,te=v.anisotropy>0,F=v.clearcoat>0,We=v.diffuseRoughness>0,ze=v.dispersion>0,st=v.retroreflectivity>0,_e=v.iridescence>0,ot=v.sheen>0,q=v.transmission>0,Ie=te&&!!v.anisotropyMap,D=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,Z=F&&!!v.clearcoatRoughnessMap,Se=We&&!!v.diffuseRoughnessMap,le=_e&&!!v.iridescenceMap,be=_e&&!!v.iridescenceThicknessMap,Me=ot&&!!v.sheenColorMap,ie=ot&&!!v.sheenRoughnessMap,se=!!v.specularMap,me=!!v.specularColorMap,z=!!v.specularIntensityMap,de=q&&!!v.transmissionMap,ee=q&&!!v.thicknessMap,Ae=!!v.gradientMap,Te=!!v.alphaMap,Ne=v.alphaTest>0,Je=!!v.alphaHash,Rt=!!v.extensions;let Re=hs;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Re=s.toneMapping);const Qe=xt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Et={shaderID:we,shaderType:v.type,shaderName:v.name,vertexShader:lt,fragmentShader:ue,defines:v.defines,customVertexShaderID:Pe,customFragmentShaderID:Ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ce,batching:zt,batchingColor:zt&&B._colorsTexture!==null,instancing:it,instancingColor:it&&B.instanceColor!==null,instancingMorph:it&&B.morphTexture!==null,outputColorSpace:Ge===null?s.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:St,envMap:It,envMapMode:It&&j.mapping,envMapPMREM:xt,envMapMaxLod:xt?Qe.length-1:null,envMapSize:xt?Qe[0].width:null,aoMap:kt,lightMap:sn,bumpMap:fn,normalMap:Wt,displacementMap:Mn,emissiveMap:Xt,normalMapObjectSpace:Wt&&v.normalMapType===Ug,normalMapTangentSpace:Wt&&v.normalMapType===pd,packedNormalMap:Wt&&v.normalMapType===pd&&WS(v.normalMap.format),metalnessMap:_n,roughnessMap:W,anisotropy:te,anisotropyMap:Ie,clearcoat:F,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:We,diffuseRoughnessMap:Se,dispersion:ze,retroreflection:st,iridescence:_e,iridescenceMap:le,iridescenceThicknessMap:be,sheen:ot,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:me,specularIntensityMap:z,transmission:q,transmissionMap:de,thicknessMap:ee,gradientMap:Ae,opaque:v.transparent===!1&&v.blending===Xr&&v.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ne,alphaHash:Je,combine:v.combine,mapUv:Ke&&f(v.map.channel),aoMapUv:kt&&f(v.aoMap.channel),lightMapUv:sn&&f(v.lightMap.channel),bumpMapUv:fn&&f(v.bumpMap.channel),normalMapUv:Wt&&f(v.normalMap.channel),displacementMapUv:Mn&&f(v.displacementMap.channel),emissiveMapUv:Xt&&f(v.emissiveMap.channel),metalnessMapUv:_n&&f(v.metalnessMap.channel),roughnessMapUv:W&&f(v.roughnessMap.channel),anisotropyMapUv:Ie&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(v.sheenRoughnessMap.channel),specularMapUv:se&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:z&&f(v.specularIntensityMap.channel),transmissionMapUv:de&&f(v.transmissionMap.channel),thicknessMapUv:ee&&f(v.thicknessMap.channel),alphaMapUv:Te&&f(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Wt||te),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Ke||Te),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:H.filter(Be=>Be.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&Bt.getTransfer(v.map.colorSpace)===tn,decodeVideoTextureEmissive:Xt&&v.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(v.emissiveMap.colorSpace)===tn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gt,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Rt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&v.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function _(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)y.push(L),y.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(y,v),g(y,v),y.push(s.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function M(v){const y=d[v.type];let L;if(y){const O=Ni[y];L=dm.clone(O.uniforms)}else L=v.uniforms;return L}function T(v,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new kS(s,y,v,i),c.push(L),h.set(y,L)),L}function x(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function I(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:x,releaseShaderCache:I,programs:c,dispose:b}}function YS(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function qS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function jf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ep(){const s=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let M=s[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=r(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);const T=a(d,f,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(d,f,p,_,m,g){const M=a(d,f,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||qS),n.length>1&&n.sort(f||jf),i.length>1&&i.sort(f||jf)}function u(){for(let d=e,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:l,unshift:c,finish:u,sort:h}}function ZS(){let s=new WeakMap;function e(n,i){const o=s.get(n);let r;return o===void 0?(r=new ep,s.set(n,[r])):i>=o.length?(r=new ep,o.push(r)):r=o[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function KS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new E,color:new dt};break;case"SpotLight":t={position:new E,direction:new E,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new E,halfWidth:new E,halfHeight:new E};break}return s[e.id]=t,t}}}function $S(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let JS=0;function QS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jS(s){const e=new KS,t=$S(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,o=new vt,r=new vt;function a(c){let h=0,u=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,M=0,T=0,x=0,I=0,b=0,v=0,y=0,L=0,O=0;c.sort(QS);for(let H=0,J=c.length;H<J;H++){const k=c[H],ne=k.color,re=k.intensity,j=k.distance;let we=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===oo?we=k.shadow.map.texture:we=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=ne.r*re,u+=ne.g*re,d+=ne.b*re;else if(k.isLightProbe){for(let ce=0;ce<9;ce++)n.probe[ce].addScaledVector(k.sh.coefficients[ce],re);O++}else if(k.isSunLight){const ce=e.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const fe=k.shadow,ye=t.get(k);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),n.sunShadow[p]=ye,n.sunShadowMap[p]=we;const Ve=fe.getViewportCount();for(let lt=0;lt<Ve;lt++)n.sunShadowMatrix[_+lt]=fe.getMatrix(lt),n.sunShadowCascade[_+lt]=fe._cascadeData[lt];_+=Ve,p++}n.sun[f]=ce,f++}else if(k.isDirectionalLight){const ce=e.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const fe=k.shadow,ye=t.get(k);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize=fe.mapSize,n.directionalShadow[m]=ye,n.directionalShadowMap[m]=we,n.directionalShadowMatrix[m]=k.shadow.matrix,I++}n.directional[m]=ce,m++}else if(k.isSpotLight){const ce=e.get(k);ce.position.setFromMatrixPosition(k.matrixWorld),ce.color.copy(ne).multiplyScalar(re),ce.distance=j,ce.coneCos=Math.cos(k.angle),ce.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ce.decay=k.decay,n.spot[M]=ce;const fe=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,fe.updateMatrices(k),k.castShadow&&L++),n.spotLightMatrix[M]=fe.matrix,k.castShadow){const ye=t.get(k);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize=fe.mapSize,n.spotShadow[M]=ye,n.spotShadowMap[M]=we,v++}M++}else if(k.isRectAreaLight){const ce=e.get(k);ce.color.copy(ne).multiplyScalar(re),ce.halfWidth.set(k.width*.5,0,0),ce.halfHeight.set(0,k.height*.5,0),n.rectArea[T]=ce,T++}else if(k.isPointLight){const ce=e.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity),ce.distance=k.distance,ce.decay=k.decay,k.castShadow){const fe=k.shadow,ye=t.get(k);ye.shadowIntensity=fe.intensity,ye.shadowBias=fe.bias,ye.shadowNormalBias=fe.normalBias,ye.shadowRadius=fe.radius,ye.shadowMapSize=fe.mapSize,ye.shadowCameraNear=fe.camera.near,ye.shadowCameraFar=fe.camera.far,n.pointShadow[g]=ye,n.pointShadowMap[g]=we,n.pointShadowMatrix[g]=k.shadow.matrix,b++}n.point[g]=ce,g++}else if(k.isHemisphereLight){const ce=e.get(k);ce.skyColor.copy(k.color).multiplyScalar(re),ce.groundColor.copy(k.groundColor).multiplyScalar(re),n.hemi[x]=ce,x++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const B=n.hash;(B.sunLength!==f||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==M||B.rectAreaLength!==T||B.hemiLength!==x||B.numSunShadows!==p||B.numDirectionalShadows!==I||B.numPointShadows!==b||B.numSpotShadows!==v||B.numSpotMaps!==y||B.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=O,B.sunLength=f,B.directionalLength=m,B.pointLength=g,B.spotLength=M,B.rectAreaLength=T,B.hemiLength=x,B.numSunShadows=p,B.numDirectionalShadows=I,B.numPointShadows=b,B.numSpotShadows=v,B.numSpotMaps=y,B.numLightProbes=O,n.version=JS++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){const x=c[M];if(x.isSunLight){const I=n.sun[u];I.direction.setFromMatrixPosition(x.matrixWorld),I.direction.transformDirection(g),u++}else if(x.isDirectionalLight){const I=n.directional[d];I.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(g),d++}else if(x.isSpotLight){const I=n.spot[p];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const I=n.rectArea[_];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(g),r.identity(),o.copy(x.matrixWorld),o.premultiply(g),r.extractRotation(o),I.halfWidth.set(x.width*.5,0,0),I.halfHeight.set(0,x.height*.5,0),I.halfWidth.applyMatrix4(r),I.halfHeight.applyMatrix4(r),_++}else if(x.isPointLight){const I=n.point[f];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const I=n.hemi[m];I.direction.setFromMatrixPosition(x.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function tp(s){const e=new jS(s),t=[],n=[],i=[];function o(u){h.camera=u,t.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function e1(s){let e=new WeakMap;function t(i,o=0){const r=e.get(i);let a;return r===void 0?(a=new tp(s),e.set(i,[a])):o>=r.length?(a=new tp(s),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,i1=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],s1=[new E(0,-1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1),new E(0,-1,0),new E(0,-1,0)],np=new vt,Or=new E,yh=new E;function o1(s,e,t){let n=new ia;const i=new wt,o=new wt,r=new nn,a=new Gx,l=new Hx,c={},h=t.maxTextureSize,u={[gi]:$n,[$n]:gi,[gt]:gt},d=new Fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new $t;p.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new P(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let g=this.type;this.render=function(b,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ap&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rl);const L=s.getRenderTarget(),O=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ho),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const J=g!==this.type;J&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(ne=>ne.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,ne=b.length;k<ne;k++){const re=b[k],j=re.shadow;if(j===void 0){tt("WebGLShadowMap:",re,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const we=j.getFrameExtents();i.multiply(we),o.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/we.x),i.x=o.x*we.x,j.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/we.y),i.y=o.y*we.y,j.mapSize.y=o.y));const ce=s.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ce,j.map===null||J===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===kr){if(re.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Ui(i.x,i.y,{format:oo,type:Gi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),j.map.texture.name=re.name+".shadowMap",j.map.depthTexture=new Qo(i.x,i.y,mi),j.map.depthTexture.name=re.name+".shadowMapDepth",j.map.depthTexture.format=Os,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ln,j.map.depthTexture.magFilter=Ln}else re.isPointLight?(j.map=new Qd(i.x),j.map.depthTexture=new lm(i.x,ki)):(j.map=new Ui(i.x,i.y),j.map.depthTexture=new Qo(i.x,i.y,ki)),j.map.depthTexture.name=re.name+".shadowMap",j.map.depthTexture.format=Os,this.type===Rl?(j.map.depthTexture.compareFunction=ce?qp:Yp,j.map.depthTexture.minFilter=Vn,j.map.depthTexture.magFilter=Vn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ln,j.map.depthTexture.magFilter=Ln);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==i.x||j.map.height!==i.y)&&j.map.setSize(i.x,i.y);const fe=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();re.isPointLight!==!0&&j.updateMatrices(re,y);const ye=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:y.layers;for(let Ve=0;Ve<fe;Ve++){const lt=j.getCamera(Ve);if(re.isPointLight){const ue=j.camera,Pe=j.matrix,Ue=re.distance||ue.far;Ue!==ue.far&&(ue.far=Ue,ue.updateProjectionMatrix()),Or.setFromMatrixPosition(re.matrixWorld),ue.position.copy(Or),yh.copy(ue.position),yh.add(i1[Ve]),ue.up.copy(s1[Ve]),ue.lookAt(yh),ue.updateMatrixWorld(),Pe.makeTranslation(-Or.x,-Or.y,-Or.z),np.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),j._frustum.setFromProjectionMatrix(np,ue.coordinateSystem,ue.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)s.setRenderTarget(j.map,Ve),s.clear();else{Ve===0&&(s.setRenderTarget(j.map),s.clear());const ue=j.getViewport(Ve);r.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),H.viewport(r)}n=j.getFrustum(Ve),x(v,y,lt,re,ye,this.type)}j.isPointLightShadow!==!0&&this.type===kr&&M(j,y),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,O,B)};function M(b,v){const y=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ui(i.x,i.y,{format:oo,type:Gi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,y,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,y,f,_,null)}function T(b,v,y,L){let O=null;const B=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)O=B;else if(O=y.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const H=O.uuid,J=v.uuid;let k=c[H];k===void 0&&(k={},c[H]=k);let ne=k[J];ne===void 0&&(ne=O.clone(),k[J]=ne,v.addEventListener("dispose",I)),O=ne}if(O.visible=v.visible,O.wireframe=v.wireframe,L===kr?O.side=v.shadowSide!==null?v.shadowSide:v.side:O.side=v.shadowSide!==null?v.shadowSide:u[v.side],O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,y.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const H=s.properties.get(O);H.light=y}return O}function x(b,v,y,L,O,B){if(b.visible===!1)return;if(b.layers.test(O)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===kr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const k=e.update(b),ne=b.material;if(Array.isArray(ne)){const re=k.groups;for(let j=0,we=re.length;j<we;j++){const ce=re[j],fe=ne[ce.materialIndex];if(fe&&fe.visible){const ye=T(b,fe,L,B);b.onBeforeShadow(s,b,v,y,k,ye,ce),s.renderBufferDirect(y,null,k,ye,b,ce),b.onAfterShadow(s,b,v,y,k,ye,ce)}}}else if(ne.visible){const re=T(b,ne,L,B);b.onBeforeShadow(s,b,v,y,k,re,null),s.renderBufferDirect(y,null,k,re,b,null),b.onAfterShadow(s,b,v,y,k,re,null)}}const J=b.children;for(let k=0,ne=J.length;k<ne;k++)x(J[k],v,y,L,O,B)}function I(b){b.target.removeEventListener("dispose",I);for(const y in c){const L=c[y],O=b.target.uuid;O in L&&(L[O].dispose(),delete L[O])}}}function r1(s,e){function t(){let z=!1;const de=new nn;let ee=null;const Ae=new nn(0,0,0,0);return{setMask:function(Te){ee!==Te&&!z&&(s.colorMask(Te,Te,Te,Te),ee=Te)},setLocked:function(Te){z=Te},setClear:function(Te,Ne,Je,Rt,Re){Re===!0&&(Te*=Rt,Ne*=Rt,Je*=Rt),de.set(Te,Ne,Je,Rt),Ae.equals(de)===!1&&(s.clearColor(Te,Ne,Je,Rt),Ae.copy(de))},reset:function(){z=!1,ee=null,Ae.set(-1,0,0,0)}}}function n(){let z=!1,de=!1,ee=null,Ae=null,Te=null;return{setReversed:function(Ne){if(de!==Ne){const Je=e.get("EXT_clip_control");Ne?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),de=Ne;const Rt=Te;Te=null,this.setClear(Rt)}},getReversed:function(){return de},setTest:function(Ne){Ne?Ee(s.DEPTH_TEST):it(s.DEPTH_TEST)},setMask:function(Ne){ee!==Ne&&!z&&(s.depthMask(Ne),ee=Ne)},setFunc:function(Ne){if(de&&(Ne=qg[Ne]),Ae!==Ne){switch(Ne){case Ph:s.depthFunc(s.NEVER);break;case Ih:s.depthFunc(s.ALWAYS);break;case Lh:s.depthFunc(s.LESS);break;case $r:s.depthFunc(s.LEQUAL);break;case Nh:s.depthFunc(s.EQUAL);break;case Dh:s.depthFunc(s.GEQUAL);break;case Oh:s.depthFunc(s.GREATER);break;case Uh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=Ne}},setLocked:function(Ne){z=Ne},setClear:function(Ne){Te!==Ne&&(Te=Ne,de&&(Ne=1-Ne),s.clearDepth(Ne))},reset:function(){z=!1,ee=null,Ae=null,Te=null,de=!1}}}function i(){let z=!1,de=null,ee=null,Ae=null,Te=null,Ne=null,Je=null,Rt=null,Re=null;return{setTest:function(Qe){z||(Qe?Ee(s.STENCIL_TEST):it(s.STENCIL_TEST))},setMask:function(Qe){de!==Qe&&!z&&(s.stencilMask(Qe),de=Qe)},setFunc:function(Qe,Et,Be){(ee!==Qe||Ae!==Et||Te!==Be)&&(s.stencilFunc(Qe,Et,Be),ee=Qe,Ae=Et,Te=Be)},setOp:function(Qe,Et,Be){(Ne!==Qe||Je!==Et||Rt!==Be)&&(s.stencilOp(Qe,Et,Be),Ne=Qe,Je=Et,Rt=Be)},setLocked:function(Qe){z=Qe},setClear:function(Qe){Re!==Qe&&(s.clearStencil(Qe),Re=Qe)},reset:function(){z=!1,de=null,ee=null,Ae=null,Te=null,Ne=null,Je=null,Rt=null,Re=null}}}const o=new t,r=new n,a=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,x=null,I=null,b=null,v=null,y=new dt(0,0,0),L=0,O=!1,B=null,H=null,J=null,k=null,ne=null;const re=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,we=0;const ce=s.getParameter(s.VERSION);ce.indexOf("WebGL")!==-1?(we=parseFloat(/^WebGL (\d)/.exec(ce)[1]),j=we>=1):ce.indexOf("OpenGL ES")!==-1&&(we=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),j=we>=2);let fe=null,ye={};const Ve=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),ue=new nn().fromArray(Ve),Pe=new nn().fromArray(lt);function Ue(z,de,ee,Ae){const Te=new Uint8Array(4),Ne=s.createTexture();s.bindTexture(z,Ne),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<ee;Je++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(de+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Ne}const Ge={};Ge[s.TEXTURE_2D]=Ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Ge[s.TEXTURE_CUBE_MAP]=Ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[s.TEXTURE_2D_ARRAY]=Ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ge[s.TEXTURE_3D]=Ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ee(s.DEPTH_TEST),r.setFunc($r),fn(!1),Wt(ku),Ee(s.CULL_FACE),kt(Ho);function Ee(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function it(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function zt(z,de){return d[z]!==de?(s.bindFramebuffer(z,de),d[z]=de,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=de),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Ke(z,de){let ee=p,Ae=!1;if(z){ee=f.get(de),ee===void 0&&(ee=[],f.set(de,ee));const Te=z.textures;if(ee.length!==Te.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let Ne=0,Je=Te.length;Ne<Je;Ne++)ee[Ne]=s.COLOR_ATTACHMENT0+Ne;ee.length=Te.length,Ae=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(ee)}function St(z){return _!==z?(s.useProgram(z),_=z,!0):!1}const It={[Do]:s.FUNC_ADD,[hg]:s.FUNC_SUBTRACT,[dg]:s.FUNC_REVERSE_SUBTRACT};It[ug]=s.MIN,It[fg]=s.MAX;const xt={[pg]:s.ZERO,[mg]:s.ONE,[gg]:s.SRC_COLOR,[Rp]:s.SRC_ALPHA,[Sg]:s.SRC_ALPHA_SATURATE,[Mg]:s.DST_COLOR,[_g]:s.DST_ALPHA,[xg]:s.ONE_MINUS_SRC_COLOR,[Cp]:s.ONE_MINUS_SRC_ALPHA,[yg]:s.ONE_MINUS_DST_COLOR,[vg]:s.ONE_MINUS_DST_ALPHA,[bg]:s.CONSTANT_COLOR,[Tg]:s.ONE_MINUS_CONSTANT_COLOR,[wg]:s.CONSTANT_ALPHA,[Eg]:s.ONE_MINUS_CONSTANT_ALPHA};function kt(z,de,ee,Ae,Te,Ne,Je,Rt,Re,Qe){if(z===Ho){m===!0&&(it(s.BLEND),m=!1);return}if(m===!1&&(Ee(s.BLEND),m=!0),z!==cg){if(z!==g||Qe!==O){if((M!==Do||I!==Do)&&(s.blendEquation(s.FUNC_ADD),M=Do,I=Do),Qe)switch(z){case Xr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yr:s.blendFunc(s.ONE,s.ONE);break;case Gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_t("WebGLState: Invalid blending: ",z);break}else switch(z){case Xr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gu:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",z);break}T=null,x=null,b=null,v=null,y.set(0,0,0),L=0,g=z,O=Qe}return}Te=Te||de,Ne=Ne||ee,Je=Je||Ae,(de!==M||Te!==I)&&(s.blendEquationSeparate(It[de],It[Te]),M=de,I=Te),(ee!==T||Ae!==x||Ne!==b||Je!==v)&&(s.blendFuncSeparate(xt[ee],xt[Ae],xt[Ne],xt[Je]),T=ee,x=Ae,b=Ne,v=Je),(Rt.equals(y)===!1||Re!==L)&&(s.blendColor(Rt.r,Rt.g,Rt.b,Re),y.copy(Rt),L=Re),g=z,O=!1}function sn(z,de){z.side===gt?it(s.CULL_FACE):Ee(s.CULL_FACE);let ee=z.side===$n;de&&(ee=!ee),fn(ee),z.blending===Xr&&z.transparent===!1?kt(Ho):kt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const Ae=z.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ee(s.SAMPLE_ALPHA_TO_COVERAGE):it(s.SAMPLE_ALPHA_TO_COVERAGE)}function fn(z){B!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),B=z)}function Wt(z){z!==ag?(Ee(s.CULL_FACE),z!==H&&(z===ku?s.cullFace(s.BACK):z===lg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):it(s.CULL_FACE),H=z}function Mn(z){z!==J&&(j&&s.lineWidth(z),J=z)}function Xt(z,de,ee){z?(Ee(s.POLYGON_OFFSET_FILL),(k!==de||ne!==ee)&&(k=de,ne=ee,r.getReversed()&&(de=-de,ee=-ee),s.polygonOffset(de,ee))):it(s.POLYGON_OFFSET_FILL)}function _n(z){z?Ee(s.SCISSOR_TEST):it(s.SCISSOR_TEST)}function W(z){z===void 0&&(z=s.TEXTURE0+re-1),fe!==z&&(s.activeTexture(z),fe=z)}function te(z,de,ee){ee===void 0&&(fe===null?ee=s.TEXTURE0+re-1:ee=fe);let Ae=ye[ee];Ae===void 0&&(Ae={type:void 0,texture:void 0},ye[ee]=Ae),(Ae.type!==z||Ae.texture!==de)&&(fe!==ee&&(s.activeTexture(ee),fe=ee),s.bindTexture(z,de||Ge[z]),Ae.type=z,Ae.texture=de)}function F(){const z=ye[fe];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function We(){try{s.compressedTexImage2D(...arguments)}catch(z){_t("WebGLState:",z)}}function ze(){try{s.compressedTexImage3D(...arguments)}catch(z){_t("WebGLState:",z)}}function st(){try{s.texSubImage2D(...arguments)}catch(z){_t("WebGLState:",z)}}function _e(){try{s.texSubImage3D(...arguments)}catch(z){_t("WebGLState:",z)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(z){_t("WebGLState:",z)}}function q(){try{s.compressedTexSubImage3D(...arguments)}catch(z){_t("WebGLState:",z)}}function Ie(){try{s.texStorage2D(...arguments)}catch(z){_t("WebGLState:",z)}}function D(){try{s.texStorage3D(...arguments)}catch(z){_t("WebGLState:",z)}}function w(){try{s.texImage2D(...arguments)}catch(z){_t("WebGLState:",z)}}function Z(){try{s.texImage3D(...arguments)}catch(z){_t("WebGLState:",z)}}function Se(z){return u[z]!==void 0?u[z]:s.getParameter(z)}function le(z,de){u[z]!==de&&(s.pixelStorei(z,de),u[z]=de)}function be(z){ue.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function Me(z){Pe.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Pe.copy(z))}function ie(z,de){let ee=c.get(de);ee===void 0&&(ee=new WeakMap,c.set(de,ee));let Ae=ee.get(z);Ae===void 0&&(Ae=s.getUniformBlockIndex(de,z.name),s.uniformBlockBinding(de,Ae,Ae),ee.set(z,Ae))}function se(z,de,ee){const Te=c.get(de).get(z);l[Te]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,ee),l[Te]=ee)}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},fe=null,ye={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,x=null,I=null,b=null,v=null,y=new dt(0,0,0),L=0,O=!1,B=null,H=null,J=null,k=null,ne=null,ue.set(0,0,s.canvas.width,s.canvas.height),Pe.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Ee,disable:it,bindFramebuffer:zt,drawBuffers:Ke,useProgram:St,setBlending:kt,setMaterial:sn,setFlipSided:fn,setCullFace:Wt,setLineWidth:Mn,setPolygonOffset:Xt,setScissorTest:_n,activeTexture:W,bindTexture:te,unbindTexture:F,compressedTexImage2D:We,compressedTexImage3D:ze,texImage2D:w,texImage3D:Z,pixelStorei:le,getParameter:Se,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ie,texStorage3D:D,texSubImage2D:st,texSubImage3D:_e,compressedTexSubImage2D:ot,compressedTexSubImage3D:q,scissor:be,viewport:Me,reset:me}}function a1(s,e,t,n,i,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return m?new OffscreenCanvas(D,w):na("canvas")}function M(D,w,Z){let Se=1;const le=Ie(D);if((le.width>Z||le.height>Z)&&(Se=Z/Math.max(le.width,le.height)),Se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const be=Math.floor(Se*le.width),Me=Math.floor(Se*le.height);d===void 0&&(d=g(be,Me));const ie=w?g(be,Me):d;return ie.width=be,ie.height=Me,ie.getContext("2d").drawImage(D,0,0,be,Me),tt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+be+"x"+Me+")."),ie}else return"data"in D&&tt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function T(D){return D.generateMipmaps}function x(D){s.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,w,Z,Se,le,be=!1){if(D!==null){if(s[D]!==void 0)return s[D];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me;Se&&(Me=e.get("EXT_texture_norm16"),Me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===s.RED&&(Z===s.FLOAT&&(ie=s.R32F),Z===s.HALF_FLOAT&&(ie=s.R16F),Z===s.UNSIGNED_BYTE&&(ie=s.R8),Z===s.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),Z===s.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ie=s.R8UI),Z===s.UNSIGNED_SHORT&&(ie=s.R16UI),Z===s.UNSIGNED_INT&&(ie=s.R32UI),Z===s.BYTE&&(ie=s.R8I),Z===s.SHORT&&(ie=s.R16I),Z===s.INT&&(ie=s.R32I)),w===s.RG&&(Z===s.FLOAT&&(ie=s.RG32F),Z===s.HALF_FLOAT&&(ie=s.RG16F),Z===s.UNSIGNED_BYTE&&(ie=s.RG8),Z===s.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),Z===s.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ie=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ie=s.RG16UI),Z===s.UNSIGNED_INT&&(ie=s.RG32UI),Z===s.BYTE&&(ie=s.RG8I),Z===s.SHORT&&(ie=s.RG16I),Z===s.INT&&(ie=s.RG32I)),w===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),Z===s.UNSIGNED_INT&&(ie=s.RGB32UI),Z===s.BYTE&&(ie=s.RGB8I),Z===s.SHORT&&(ie=s.RGB16I),Z===s.INT&&(ie=s.RGB32I)),w===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ie=s.RGBA32UI),Z===s.BYTE&&(ie=s.RGBA8I),Z===s.SHORT&&(ie=s.RGBA16I),Z===s.INT&&(ie=s.RGBA32I)),w===s.RGB&&(Z===s.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),Z===s.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),w===s.RGBA){const se=be?Gl:Bt.getTransfer(le);Z===s.FLOAT&&(ie=s.RGBA32F),Z===s.HALF_FLOAT&&(ie=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ie=se===tn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),Z===s.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(D,w){let Z;return D?w===null||w===ki||w===$o?Z=s.DEPTH24_STENCIL8:w===mi?Z=s.DEPTH32F_STENCIL8:w===Qr&&(Z=s.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===$o?Z=s.DEPTH_COMPONENT24:w===mi?Z=s.DEPTH_COMPONENT32F:w===Qr&&(Z=s.DEPTH_COMPONENT16),Z}function y(D,w){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ln&&D.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function L(D){const w=new WeakRef(D);n.get(D).__ref=w,p.add(w),_.register(D,w,w)}function O(D){const w=n.get(D).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function B(D){J(D.target)}function H(D){k(D.target)}function J(D){D.removeEventListener("dispose",B),O(D),re(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function k(D){D.removeEventListener("dispose",H),O(D),we(D)}function ne(){for(const D of p){const w=D.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):J(w))}p.clear(),u.clear()}function re(D){const w=n.get(D);if(w.__webglInit===void 0)return;const Z=D.source,Se=f.get(Z);if(Se){const le=Se[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&j(D),Object.keys(Se).length===0&&f.delete(Z)}n.remove(D)}function j(D){const w=n.get(D);s.deleteTexture(w.__webglTexture);const Z=D.source,Se=f.get(Z);delete Se[w.__cacheKey],r.memory.textures--}function we(D){const w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Z=D.depthTexture;if(Z&&Z.renderTarget===D&&J(Z),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let be=0;be<w.__webglFramebuffer[le].length;be++)s.deleteFramebuffer(w.__webglFramebuffer[le][be]);else s.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)s.deleteFramebuffer(w.__webglFramebuffer[le]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Se=D.textures;for(let le=0,be=Se.length;le<be;le++){const Me=n.get(Se[le]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),r.memory.textures--),n.remove(Se[le])}n.remove(D)}let ce=0;function fe(){ce=0}function ye(){return ce}function Ve(D){ce=D}function lt(){const D=ce;return D>=i.maxTextures&&tt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),ce+=1,D}function ue(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function Pe(D,w){const Z=n.get(D);if(D.isVideoTexture&&ot(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){const Se=D.image;if(Se===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{sn(Z,D,w);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+w)}function Ue(D,w){const Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){sn(Z,D,w);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+w)}function Ge(D,w){const Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){sn(Z,D,w);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+w)}function Ee(D,w){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){fn(Z,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+w)}const it={[un]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[Fl]:s.MIRRORED_REPEAT},zt={[Ln]:s.NEAREST,[Bp]:s.NEAREST_MIPMAP_NEAREST,[Gr]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[Cl]:s.LINEAR_MIPMAP_NEAREST,[Oi]:s.LINEAR_MIPMAP_LINEAR},Ke={[Bg]:s.NEVER,[Zp]:s.ALWAYS,[zg]:s.LESS,[Yp]:s.LEQUAL,[kg]:s.EQUAL,[qp]:s.GEQUAL,[Gg]:s.GREATER,[Hg]:s.NOTEQUAL};function St(D,w){if(w.type===mi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===Cl||w.magFilter===Gr||w.magFilter===Oi||w.minFilter===Vn||w.minFilter===Cl||w.minFilter===Gr||w.minFilter===Oi)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,it[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,it[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,it[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,zt[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,zt[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ln||w.minFilter!==Gr&&w.minFilter!==Oi||w.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function It(D,w){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",B),L(w));const Se=w.source;let le=f.get(Se);le===void 0&&(le={},f.set(Se,le));const be=ue(w);if(be!==D.__cacheKey){le[be]===void 0&&(le[be]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),le[be].usedTimes++;const Me=le[D.__cacheKey];Me!==void 0&&(le[D.__cacheKey].usedTimes--,Me.usedTimes===0&&j(w)),D.__cacheKey=be,D.__webglTexture=le[be].texture}return Z}function xt(D,w,Z){return Math.floor(Math.floor(D/Z)/w)}function kt(D,w,Z,Se){const be=D.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Z,Se,w.data);else{be.sort((z,de)=>z.start-de.start);let Me=0;for(let z=1;z<be.length;z++){const de=be[Me],ee=be[z],Ae=de.start+de.count,Te=xt(ee.start,w.width,4),Ne=xt(de.start,w.width,4);ee.start<=Ae+1&&Te===Ne&&xt(ee.start+ee.count-1,w.width,4)===Te?de.count=Math.max(de.count,ee.start+ee.count-de.start):(++Me,be[Me]=ee)}be.length=Me+1;const ie=t.getParameter(s.UNPACK_ROW_LENGTH),se=t.getParameter(s.UNPACK_SKIP_PIXELS),me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let z=0,de=be.length;z<de;z++){const ee=be[z],Ae=Math.floor(ee.start/4),Te=Math.ceil(ee.count/4),Ne=Ae%w.width,Je=Math.floor(Ae/w.width),Rt=Te,Re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(s.TEXTURE_2D,0,Ne,Je,Rt,Re,Z,Se,w.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,se),t.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function sn(D,w,Z){let Se=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=s.TEXTURE_3D);const le=It(D,w),be=w.source;t.bindTexture(Se,D.__webglTexture,s.TEXTURE0+Z);const Me=n.get(be);if(be.version!==Me.__version||le===!0){if(t.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Re=Bt.getPrimaries(Bt.workingColorSpace),Qe=w.colorSpace===Cs?null:Bt.getPrimaries(w.colorSpace),Et=w.colorSpace===Cs||Re===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let se=M(w.image,!1,i.maxTextureSize);se=q(w,se);const me=o.convert(w.format,w.colorSpace),z=o.convert(w.type);let de=b(w.internalFormat,me,z,w.normalized,w.colorSpace,w.isVideoTexture);St(Se,w);let ee;const Ae=w.mipmaps,Te=w.isVideoTexture!==!0,Ne=Me.__version===void 0||le===!0,Je=be.dataReady,Rt=y(w,se);if(w.isDepthTexture)de=v(w.format===Ls,w.type),Ne&&(Te?t.texStorage2D(s.TEXTURE_2D,1,de,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,de,se.width,se.height,0,me,z,null));else if(w.isDataTexture)if(Ae.length>0){Te&&Ne&&t.texStorage2D(s.TEXTURE_2D,Rt,de,Ae[0].width,Ae[0].height);for(let Re=0,Qe=Ae.length;Re<Qe;Re++)ee=Ae[Re],Te?Je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,ee.width,ee.height,me,z,ee.data):t.texImage2D(s.TEXTURE_2D,Re,de,ee.width,ee.height,0,me,z,ee.data);w.generateMipmaps=!1}else Te?(Ne&&t.texStorage2D(s.TEXTURE_2D,Rt,de,se.width,se.height),Je&&kt(w,se,me,z)):t.texImage2D(s.TEXTURE_2D,0,de,se.width,se.height,0,me,z,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,de,Ae[0].width,Ae[0].height,se.depth);for(let Re=0,Qe=Ae.length;Re<Qe;Re++)if(ee=Ae[Re],w.format!==Si)if(me!==null)if(Te){if(Je)if(w.layerUpdates.size>0){const Et=Of(ee.width,ee.height,w.format,w.type);for(const Be of w.layerUpdates){const Yt=ee.data.subarray(Be*Et/ee.data.BYTES_PER_ELEMENT,(Be+1)*Et/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,Be,ee.width,ee.height,1,me,Yt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,ee.width,ee.height,se.depth,me,ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Re,de,ee.width,ee.height,se.depth,0,ee.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,ee.width,ee.height,se.depth,me,z,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Re,de,ee.width,ee.height,se.depth,0,me,z,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Te&&Ne&&t.texStorage2D(s.TEXTURE_2D,Rt,de,Ae[0].width,Ae[0].height);for(let Re=0,Qe=Ae.length;Re<Qe;Re++)ee=Ae[Re],w.format!==Si?me!==null?Te?Je&&t.compressedTexSubImage2D(s.TEXTURE_2D,Re,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Re,de,ee.width,ee.height,0,ee.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,ee.width,ee.height,me,z,ee.data):t.texImage2D(s.TEXTURE_2D,Re,de,ee.width,ee.height,0,me,z,ee.data)}else if(w.isDataArrayTexture)if(Te){if(Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,de,se.width,se.height,se.depth),Je)if(w.layerUpdates.size>0){const Re=Of(se.width,se.height,w.format,w.type);for(const Qe of w.layerUpdates){const Et=se.data.subarray(Qe*Re/se.data.BYTES_PER_ELEMENT,(Qe+1)*Re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,se.width,se.height,1,me,z,Et)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,z,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,de,se.width,se.height,se.depth,0,me,z,se.data);else if(w.isData3DTexture)Te?(Ne&&t.texStorage3D(s.TEXTURE_3D,Rt,de,se.width,se.height,se.depth),Je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,z,se.data)):t.texImage3D(s.TEXTURE_3D,0,de,se.width,se.height,se.depth,0,me,z,se.data);else if(w.isFramebufferTexture){if(Ne)if(Te)t.texStorage2D(s.TEXTURE_2D,Rt,de,se.width,se.height);else{let Re=se.width,Qe=se.height;for(let Et=0;Et<Rt;Et++)t.texImage2D(s.TEXTURE_2D,Et,de,Re,Qe,0,me,z,null),Re>>=1,Qe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const Re=s.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),se.parentNode!==Re){Re.appendChild(se),u.add(w),Re.onpaint=Qe=>{const Et=Qe.changedElements;for(const Be of u)Et.includes(Be.image)&&(Be.needsUpdate=!0)},Re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,se);else{const Et=s.RGBA,Be=s.RGBA,Yt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Et,Be,Yt,se)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Te&&Ne){const Re=Ie(Ae[0]);t.texStorage2D(s.TEXTURE_2D,Rt,de,Re.width,Re.height)}for(let Re=0,Qe=Ae.length;Re<Qe;Re++)ee=Ae[Re],Te?Je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,me,z,ee):t.texImage2D(s.TEXTURE_2D,Re,de,me,z,ee);w.generateMipmaps=!1}else if(Te){if(Ne){const Re=Ie(se);t.texStorage2D(s.TEXTURE_2D,Rt,de,Re.width,Re.height)}Je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,z,se)}else t.texImage2D(s.TEXTURE_2D,0,de,me,z,se);T(w)&&w.mipmapsAutoUpdate===!0&&x(Se),Me.__version=be.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function fn(D,w,Z){if(w.image.length!==6)return;const Se=It(D,w),le=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Z);const be=n.get(le);if(le.version!==be.__version||Se===!0){t.activeTexture(s.TEXTURE0+Z);const Me=Bt.getPrimaries(Bt.workingColorSpace),ie=w.colorSpace===Cs?null:Bt.getPrimaries(w.colorSpace),se=w.colorSpace===Cs||Me===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,de=[];for(let Be=0;Be<6;Be++)!me&&!z?de[Be]=M(w.image[Be],!0,i.maxCubemapSize):de[Be]=z?w.image[Be].image:w.image[Be],de[Be]=q(w,de[Be]);const ee=de[0],Ae=o.convert(w.format,w.colorSpace),Te=o.convert(w.type);let Ne=b(w.internalFormat,Ae,Te,w.normalized,w.colorSpace);const Je=w.isVideoTexture!==!0,Rt=be.__version===void 0||Se===!0,Re=le.dataReady;let Qe=y(w,ee);St(s.TEXTURE_CUBE_MAP,w);let Et;if(w.isDepthTexture){if(Ne=v(w.format===Ls,w.type),Rt)if(Je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ne,ee.width,ee.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ne,ee.width,ee.height,0,Ae,Te,null)}else if(me){Je&&Rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Ne,ee.width,ee.height);for(let Be=0;Be<6;Be++){Et=de[Be].mipmaps;for(let Yt=0;Yt<Et.length;Yt++){const vn=Et[Yt];w.format!==Si?Ae!==null?Je?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,0,0,vn.width,vn.height,Ae,vn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,Ne,vn.width,vn.height,0,vn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,0,0,vn.width,vn.height,Ae,Te,vn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt,Ne,vn.width,vn.height,0,Ae,Te,vn.data)}}}else{if(Et=w.mipmaps,Je&&Rt){Et.length>0&&Qe++;const Be=Ie(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Ne,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(z){Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,de[Be].width,de[Be].height,Ae,Te,de[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ne,de[Be].width,de[Be].height,0,Ae,Te,de[Be].data);for(let Yt=0;Yt<Et.length;Yt++){const ci=Et[Yt].image[Be].image;Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,0,0,ci.width,ci.height,Ae,Te,ci.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,Ne,ci.width,ci.height,0,Ae,Te,ci.data)}}else{Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ae,Te,de[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ne,Ae,Te,de[Be]);for(let Yt=0;Yt<Et.length;Yt++){const vn=Et[Yt];Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,0,0,Ae,Te,vn.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Yt+1,Ne,Ae,Te,vn.image[Be])}}}T(w)&&w.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),be.__version=le.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Wt(D,w,Z,Se,le,be){const Me=o.convert(Z.format,Z.colorSpace),ie=o.convert(Z.type),se=b(Z.internalFormat,Me,ie,Z.normalized,Z.colorSpace),me=n.get(w),z=n.get(Z);if(z.__renderTarget=w,!me.__hasExternalTextures){const de=Math.max(1,w.width>>be),ee=Math.max(1,w.height>>be);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,be,se,de,ee,w.depth,0,Me,ie,null):t.texImage2D(le,be,se,de,ee,0,Me,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),_e(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,le,z.__webglTexture,0,st(w)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,le,z.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Mn(D,w,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const Se=w.depthTexture,le=Se&&Se.isDepthTexture?Se.type:null,be=v(w.stencilBuffer,le),Me=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st(w),be,w.width,w.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,st(w),be,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,be,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,D)}else{const Se=w.textures;for(let le=0;le<Se.length;le++){const be=Se[le],Me=o.convert(be.format,be.colorSpace),ie=o.convert(be.type),se=b(be.internalFormat,Me,ie,be.normalized,be.colorSpace);_e(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st(w),se,w.width,w.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,st(w),se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,se,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(D,w,Z){const Se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(w.depthTexture);le.__renderTarget=w;const be=Se?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),Se?Ee(w.depthTexture,0):Pe(w.depthTexture,0);const Me=le.__webglTexture,ie=st(w),se=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,me=w.depthTexture.format===Ls?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Os)_e(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,se,Me,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,me,se,Me,0);else if(w.depthTexture.format===Ls)_e(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,se,Me,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,me,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(D){const w=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const Se=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Se){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Se.removeEventListener("dispose",le)};Se.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=Se}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let Se=0;Se<6;Se++)Xt(w.__webglFramebuffer[Se],D,Se);else D.texture.mipmaps.length>0?Xt(w.__webglFramebuffer[0],D,0):Xt(w.__webglFramebuffer,D,0);else if(Z){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]===void 0)w.__webglDepthbuffer[Se]=s.createRenderbuffer(),Mn(w.__webglDepthbuffer[Se],D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Mn(w.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function W(D,w,Z){const Se=n.get(D);w!==void 0&&Wt(Se.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&_n(D)}function te(D){const w=D.texture,Z=n.get(D),Se=n.get(w);D.addEventListener("dispose",H),L(D);const le=D.textures,be=D.isWebGLCubeRenderTarget===!0,Me=le.length>1;if(Me||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=w.version,r.memory.textures++),be){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Z.__webglFramebuffer[ie]=[];for(let se=0;se<w.mipmaps.length;se++)Z.__webglFramebuffer[ie][se]=s.createFramebuffer()}else Z.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Z.__webglFramebuffer[ie]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Me)for(let ie=0,se=le.length;ie<se;ie++){const me=n.get(le[ie]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),r.memory.textures++)}if(D.samples>0&&_e(D)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const se=le[ie];Z.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ie]);const me=o.convert(se.format,se.colorSpace),z=o.convert(se.type),de=b(se.internalFormat,me,z,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),ee=st(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,de,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Mn(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),St(s.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)Wt(Z.__webglFramebuffer[ie][se],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Wt(Z.__webglFramebuffer[ie],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);T(w)?x(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,se=le.length;ie<se;ie++){const me=le[ie],z=n.get(me);let de=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,z.__webglTexture),St(de,me),Wt(Z.__webglFramebuffer,D,me,s.COLOR_ATTACHMENT0+ie,de,0),T(me)&&x(de)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,Se.__webglTexture),St(ie,w),w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)Wt(Z.__webglFramebuffer[se],D,w,s.COLOR_ATTACHMENT0,ie,se);else Wt(Z.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,ie,0);T(w)?x(ie):w.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&_n(D)}function F(D){const w=D.textures;for(let Z=0,Se=w.length;Z<Se;Z++){const le=w[Z];if(T(le)&&le.mipmapsAutoUpdate===!0){const be=I(D),Me=n.get(le).__webglTexture;t.bindTexture(be,Me),x(be),t.unbindTexture()}}}const We=[];function ze(D){if(D.samples>0){if(_e(D)===!1){const w=D.textures,Z=D.width,Se=D.height;let le=s.COLOR_BUFFER_BIT;const be=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(D),ie=w.length>1;if(ie)for(let me=0;me<w.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<w.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const z=n.get(w[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,Z,Se,0,0,Z,Se,le,s.NEAREST),l===!0&&(We.length=0,We.push(s.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&We.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let me=0;me<w.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const z=n.get(w[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function st(D){return Math.min(i.maxSamples,D.samples)}function _e(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ot(D){const w=r.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function q(D,w){const Z=D.colorSpace,Se=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==ti&&Z!==Cs&&(Bt.getTransfer(Z)===tn?(Se!==Si||le!==ri)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",Z)),w}function Ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=fe,this.getTextureUnits=ye,this.setTextureUnits=Ve,this.setTexture2D=Pe,this.setTexture2DArray=Ue,this.setTexture3D=Ge,this.setTextureCube=Ee,this.rebindTextures=W,this.setupRenderTarget=te,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=_e,this.dispose=ne}function l1(s,e){function t(n,i=Cs){let o;const r=Bt.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===Cd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pd)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zp)return s.BYTE;if(n===kp)return s.SHORT;if(n===Qr)return s.UNSIGNED_SHORT;if(n===Rd)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===mi)return s.FLOAT;if(n===Gi)return s.HALF_FLOAT;if(n===Vp)return s.ALPHA;if(n===Wp)return s.RGB;if(n===Si)return s.RGBA;if(n===Os)return s.DEPTH_COMPONENT;if(n===Ls)return s.DEPTH_STENCIL;if(n===Id)return s.RED;if(n===Ld)return s.RED_INTEGER;if(n===oo)return s.RG;if(n===Nd)return s.RG_INTEGER;if(n===Dd)return s.RGBA_INTEGER;if(n===Pl||n===Il||n===Ll||n===Nl)if(r===tn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Pl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Pl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Il)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fh||n===Bh||n===zh||n===kh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Fh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gh||n===Hh||n===Vh||n===Wh||n===Xh||n===Bl||n===Yh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Gh||n===Hh)return r===tn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Vh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wh)return o.COMPRESSED_R11_EAC;if(n===Xh)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Bl)return o.COMPRESSED_RG11_EAC;if(n===Yh)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qh||n===Zh||n===Kh||n===$h||n===Jh||n===Qh||n===jh||n===ed||n===td||n===nd||n===id||n===sd||n===od||n===rd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===qh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$h)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jh)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ed)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===td)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===id)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===od)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ad||n===ld||n===cd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===ad)return r===tn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ld)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===dd||n===zl||n===ud)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===hd)return o.COMPRESSED_RED_RGTC1_EXT;if(n===dd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ud)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$o?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`;class d1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new cm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fs({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u1 extends zs{constructor(e,t){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",m=new d1,g={},M=t.getContextAttributes();let T=null,x=null;const I=[],b=[],v=new wt;let y=null,L=null;const O=new jn;O.viewport=new nn;const B=new jn;B.viewport=new nn;const H=[O,B],J=new d_;let k=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Pe=I[ue];return Pe===void 0&&(Pe=new $c,I[ue]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(ue){let Pe=I[ue];return Pe===void 0&&(Pe=new $c,I[ue]=Pe),Pe.getGripSpace()},this.getHand=function(ue){let Pe=I[ue];return Pe===void 0&&(Pe=new $c,I[ue]=Pe),Pe.getHandSpace()};function re(ue){const Pe=b.indexOf(ue.inputSource);if(Pe===-1)return;const Ue=I[Pe];Ue!==void 0&&(Ue.update(ue.inputSource,ue.frame,c||r),Ue.dispatchEvent({type:ue.type,data:ue.inputSource}))}function j(){i.removeEventListener("select",re),i.removeEventListener("selectstart",re),i.removeEventListener("selectend",re),i.removeEventListener("squeeze",re),i.removeEventListener("squeezestart",re),i.removeEventListener("squeezeend",re),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",we);for(let ue=0;ue<I.length;ue++){const Pe=b[ue];Pe!==null&&(b[ue]=null,I[ue].disconnect(Pe))}k=null,ne=null,m.reset();for(const ue in g)delete g[ue];if(e.setRenderTarget(T),f=null,d=null,u=null,i=null,x=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),L!==null){const ue=L.camera;ue.fov=L.fov,ue.zoom=L.zoom,ue.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){o=ue,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ue){if(i=ue,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",re),i.addEventListener("selectstart",re),i.addEventListener("selectend",re),i.addEventListener("squeeze",re),i.addEventListener("squeezestart",re),i.addEventListener("squeezeend",re),i.addEventListener("end",j),i.addEventListener("inputsourceschange",we),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Ge=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=M.stencil?Ls:Os,Ge=M.stencil?$o:ki);const it={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(it),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ui(d.textureWidth,d.textureHeight,{format:Si,type:ri,depthTexture:new Qo(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,Ue),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ui(f.framebufferWidth,f.framebufferHeight,{format:Si,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function we(ue){for(let Pe=0;Pe<ue.removed.length;Pe++){const Ue=ue.removed[Pe],Ge=b.indexOf(Ue);Ge>=0&&(b[Ge]=null,I[Ge].disconnect(Ue))}for(let Pe=0;Pe<ue.added.length;Pe++){const Ue=ue.added[Pe];let Ge=b.indexOf(Ue);if(Ge===-1){for(let it=0;it<I.length;it++)if(it>=b.length){b.push(Ue),Ge=it;break}else if(b[it]===null){b[it]=Ue,Ge=it;break}if(Ge===-1)break}const Ee=I[Ge];Ee&&Ee.connect(Ue)}}function ce(ue,Pe){Pe===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Pe.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(i===null)return;let Pe=ue.near,Ue=ue.far;m.texture!==null&&(m.depthNear>0&&(Pe=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),J.near=B.near=O.near=Pe,J.far=B.far=O.far=Ue,(k!==J.near||ne!==J.far)&&(i.updateRenderState({depthNear:J.near,depthFar:J.far}),k=J.near,ne=J.far),J.layers.mask=ue.layers.mask|6,O.layers.mask=J.layers.mask&-5,B.layers.mask=J.layers.mask&-3;const Ge=ue.parent,Ee=J.cameras;ce(J,Ge);for(let it=0;it<Ee.length;it++)ce(Ee[it],Ge);J.projectionMatrix.copy(O.projectionMatrix),J.projectionMatrixInverse.copy(O.projectionMatrixInverse),L===null&&ue.isPerspectiveCamera&&(L={camera:ue,fov:ue.fov,zoom:ue.zoom}),fe(ue,J,Ge)};function fe(ue,Pe,Ue){Ue===null?ue.matrix.copy(Pe.matrixWorld):(ue.matrix.copy(Ue.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Pe.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Pe.projectionMatrix),ue.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Jo*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ue){l=ue,d!==null&&(d.fixedFoveation=ue),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ue)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(ue){return g[ue]};let ye=null;function Ve(ue,Pe){if(h=Pe.getViewerPose(c||r),p=Pe,h!==null){const Ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ge=!1;Ue.length!==J.cameras.length&&(J.cameras.length=0,Ge=!0);for(let Ke=0;Ke<Ue.length;Ke++){const St=Ue[Ke];let It=null;if(f!==null)It=f.getViewport(St);else{const kt=u.getViewSubImage(d,St);It=kt.viewport,Ke===0&&(e.setRenderTargetTextures(x,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(x))}let xt=H[Ke];xt===void 0&&(xt=new jn,xt.layers.enable(Ke),xt.viewport=new nn,H[Ke]=xt),xt.matrix.fromArray(St.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(St.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(It.x,It.y,It.width,It.height),Ke===0&&(J.matrix.copy(xt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ge===!0&&J.cameras.push(xt)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Ke=u.getDepthInformation(Ue[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,i.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ke=0;Ke<Ue.length;Ke++){const St=Ue[Ke].camera;if(St){let It=g[St];It||(It=new cm,g[St]=It);const xt=u.getCameraImage(St);It.sourceTexture=xt}}}}for(let Ue=0;Ue<I.length;Ue++){const Ge=b[Ue],Ee=I[Ue];Ge!==null&&Ee!==void 0&&Ee.update(Ge,Pe,c||r)}ye&&ye(ue,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),p=null}const lt=new gm;lt.setAnimationLoop(Ve),this.setAnimationLoop=function(ue){ye=ue},this.dispose=function(){}}}const f1=new vt,Em=new yt;Em.set(-1,0,0,0,1,0,0,0,1);function p1(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hm(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(m,g):g.isMeshLambertMaterial?(o(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(m,g),u(m,g)):g.isMeshPhongMaterial?(o(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),_(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),T=M.envMap,x=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m1(s,e,t,n){let i={},o={};function r(M,T){const x=T.program;n.uniformBlockBinding(M,x,i[M.id])}function a(M,T){let x=i[M.id];x===void 0&&(p(M),x=l(M),i[M.id]=x,M.addEventListener("dispose",m));const I=T.program;n.updateUBOMapping(M,I);const b=e.render.frame;o[M.id]!==b&&(c(M),o[M.id]=b)}function l(M){const T=s.createBuffer(),x=M.__size,I=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,x,I),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(M){const T=i[M.id],x=M.uniforms,I=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,v=x.length;b<v;b++){const y=x[b];if(Array.isArray(y))for(let L=0,O=y.length;L<O;L++)h(y[L],b,L,I);else h(y,b,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,T,x,I){if(d(M,T,x,I)===!0){const b=M.__offset,v=M.value;if(Array.isArray(v)){let y=0;for(let L=0;L<v.length;L++){const O=v[L],B=_(O,!0);u(O,M.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,M.__data)}}function u(M,T,x){typeof M=="number"||typeof M=="boolean"?T[x]=M:M.isMatrix3?(T[x]=M.elements[0],T[x+1]=M.elements[1],T[x+2]=M.elements[2],T[x+3]=0,T[x+4]=M.elements[3],T[x+5]=M.elements[4],T[x+6]=M.elements[5],T[x+7]=0,T[x+8]=M.elements[6],T[x+9]=M.elements[7],T[x+10]=M.elements[8],T[x+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-x),x):M.toArray(T,x)}function d(M,T,x,I){const b=M.value,v=T+"_"+x;if(Array.isArray(b)){I[v]===void 0&&(I[v]=[]);const y=I[v];let L=!1;for(let O=0;O<b.length;O++)f(b[O],y,O)===!0&&(L=!0);return L}return f(b,I,v)}function f(M,T,x){if(T[x]===void 0)return typeof M=="number"||typeof M=="boolean"?T[x]=M:ArrayBuffer.isView(M)?T[x]=M.slice():T[x]=M.clone(),!0;{const I=T[x];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return T[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function p(M){const T=M.uniforms;let x=0;const I=16;for(let v=0,y=T.length;v<y;v++){const L=Array.isArray(T[v])?T[v]:[T[v]];for(let O=0,B=L.length;O<B;O++){const H=L[O],J=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(T[v])||Array.isArray(H.value);let ne=x;for(let j=0,we=J.length;j<we;j++){const ce=J[j],fe=_(ce,k),ye=x%I,Ve=ye%fe.boundary,lt=ye+Ve;x+=Ve,lt!==0&&I-lt<fe.storage&&(x+=I-lt),j===0&&(ne=x),x+=fe.storage}const re=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new re((x-ne)/Float32Array.BYTES_PER_ELEMENT),H.__offset=ne}}const b=x%I;return b>0&&(x+=I-b),M.__size=x,M.__cache={},this}function _(M,T){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){const T=M.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete o[T.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);i={},o={}}return{bind:r,update:a,dispose:g}}const g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function x1(){return Ii===null&&(Ii=new Gd(g1,16,16,oo,Gi),Ii.name="DFG_LUT",Ii.minFilter=Vn,Ii.magFilter=Vn,Ii.wrapS=Di,Ii.wrapT=Di,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class _1{constructor(e={}){const{canvas:t=Xg(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ri}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=f,m=new Set([Dd,Nd,Ld]),g=new Set([ri,ki,Qr,$o,Cd,Pd]),M=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let I=null,b=null;const v=[],y=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let B=!1,H=null,J=null,k=null,ne=null;this._outputColorSpace=ft;let re=0,j=0,we=null,ce=-1,fe=null;const ye=new nn,Ve=new nn;let lt=null;const ue=new dt(0);let Pe=0,Ue=t.width,Ge=t.height,Ee=1,it=null,zt=null;const Ke=new nn(0,0,Ue,Ge),St=new nn(0,0,Ue,Ge);let It=!1;const xt=new ia,kt=new Vd;let sn=!1,fn=!1;const Wt=new vt,Mn=new E,Xt=new nn,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function te(){return we===null?Ee:1}let F=n;function We(R,G){return t.getContext(R,G)}let ze,st,_e,ot,q,Ie,D,w,Z,Se,le,be,Me,ie,se,me,z,de,ee,Ae,Te,Ne,Je;try{const R={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ed}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",Be,!1),F===null){const G="webgl2";if(F=We(G,R),F===null)throw We(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(R){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),_t("WebGLRenderer: "+R.message),R}function Rt(){ze=new yy(F),ze.init(),Te=new l1(F,ze),st=new hy(F,ze,e,Te),_e=new r1(F,ze),st.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),J=F.createFramebuffer(),k=F.createFramebuffer(),ne=F.createFramebuffer(),ot=new Ty(F),q=new YS,Ie=new a1(F,ze,_e,q,st,Te,ot),D=new My(O),w=new E_(F),Ne=new ly(F,w),Z=new Sy(F,w,ot,Ne),Se=new Ey(F,Z,w,Ne,ot),de=new wy(F,st,Ie),se=new dy(q),le=new XS(O,D,ze,st,Ne,se),be=new p1(O,q),Me=new ZS,ie=new e1(ze),z=new ay(O,D,_e,Se,p,l),me=new o1(O,Se,st),Je=new m1(F,ot,st,_e),ee=new cy(F,ze,ot),Ae=new by(F,ze,ot),ot.programs=le.programs,O.capabilities=st,O.extensions=ze,O.properties=q,O.renderLists=Me,O.shadowMap=me,O.state=_e,O.info=ot}_!==ri&&(L=new Ry(_,t.width,t.height,a,i,o));const Re=new u1(O,F);this.xr=Re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(R){R!==void 0&&(Ee=R,this.setSize(Ue,Ge,!1))},this.getSize=function(R){return R.set(Ue,Ge)},this.setSize=function(R,G,oe=!0){if(Re.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=R,Ge=G,t.width=Math.floor(R*Ee),t.height=Math.floor(G*Ee),oe===!0&&(t.style.width=R+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Ue*Ee,Ge*Ee).floor()},this.setDrawingBufferSize=function(R,G,oe){Ue=R,Ge=G,Ee=oe,t.width=Math.floor(R*oe),t.height=Math.floor(G*oe),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(_===ri){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ye)},this.getViewport=function(R){return R.copy(Ke)},this.setViewport=function(R,G,oe,$){R.isVector4?Ke.set(R.x,R.y,R.z,R.w):Ke.set(R,G,oe,$),_e.viewport(ye.copy(Ke).multiplyScalar(te()).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,G,oe,$){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,G,oe,$),_e.scissor(Ve.copy(St).multiplyScalar(te()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(R){_e.setScissorTest(It=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){zt=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,oe=!0){let $=0;if(R){let Q=!1;if(we!==null){const Le=we.texture.format;Q=m.has(Le)}if(Q){const Le=we.texture.type,qe=g.has(Le),De=z.getClearColor(),Fe=z.getClearAlpha(),Xe=De.r,ut=De.g,Pt=De.b;qe?(M[0]=Xe,M[1]=ut,M[2]=Pt,M[3]=Fe,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=Xe,T[1]=ut,T[2]=Pt,T[3]=Fe,F.clearBufferiv(F.COLOR,0,T))}else $|=F.COLOR_BUFFER_BIT}G&&($|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),H=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),z.dispose(),Me.dispose(),ie.dispose(),Ie.dispose(),q.dispose(),D.dispose(),Se.dispose(),Z.dispose(),Ne.dispose(),Je.dispose(),le.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Vs),Re.removeEventListener("sessionend",ps),wi.stop()};function Qe(R){R.preventDefault(),Hl("WebGLRenderer: Context Lost."),B=!0}function Et(){Hl("WebGLRenderer: Context Restored."),B=!1;const R=ot.autoReset,G=me.enabled,oe=me.autoUpdate,$=me.needsUpdate,Q=me.type;Rt(),ot.autoReset=R,me.enabled=G,me.autoUpdate=oe,me.needsUpdate=$,me.type=Q}function Be(R){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Yt(R){const G=R.target;G.removeEventListener("dispose",Yt),vn(G)}function vn(R){ci(R),q.remove(R)}function ci(R){const G=q.get(R).programs;G!==void 0&&(G.forEach(function(oe){le.releaseProgram(oe)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,oe,$,Q,Le){G===null&&(G=_n);const qe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,De=va(R,G,oe,$,Q);_e.setMaterial($,qe);let Fe=oe.index,Xe=1;if($.wireframe===!0){if(Fe=Z.getWireframeAttribute(oe),Fe===void 0)return;Xe=2}const ut=oe.drawRange,Pt=oe.attributes.position;let Ye=ut.start*Xe,Ct=(ut.start+ut.count)*Xe;Le!==null&&(Ye=Math.max(Ye,Le.start*Xe),Ct=Math.min(Ct,(Le.start+Le.count)*Xe)),Fe!==null?(Ye=Math.max(Ye,0),Ct=Math.min(Ct,Fe.count)):Pt!=null&&(Ye=Math.max(Ye,0),Ct=Math.min(Ct,Pt.count));const mn=Ct-Ye;if(mn<0||mn===1/0)return;Ne.setup(Q,$,De,oe,Fe);let en,Qt=ee;if(Fe!==null&&(en=w.get(Fe),Qt=Ae,Qt.setIndex(en)),Q.isMesh)$.wireframe===!0?(_e.setLineWidth($.wireframeLinewidth*te()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(Q.isLine){let Sn=$.linewidth;Sn===void 0&&(Sn=1),_e.setLineWidth(Sn*te()),Q.isLineSegments?Qt.setMode(F.LINES):Q.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else Q.isPoints?Qt.setMode(F.POINTS):Q.isSprite&&Qt.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Qt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Sn=Q._multiDrawStarts,Ze=Q._multiDrawCounts,Un=Q._multiDrawCount,Ht=Fe?w.get(Fe).bytesPerElement:1,Ei=q.get($).currentProgram.getUniforms();for(let An=0;An<Un;An++)Ei.setValue(F,"_gl_DrawID",An),Qt.render(Sn[An]/Ht,Ze[An])}else if(Q.isInstancedMesh)Qt.renderInstances(Ye,mn,Q.count);else if(oe.isInstancedBufferGeometry){const Sn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ze=Math.min(oe.instanceCount,Sn);Qt.renderInstances(Ye,mn,Ze)}else Qt.render(Ye,mn)};function fs(R,G,oe,$){H!==null&&R.isNodeMaterial&&H.setObject($,R),sn===!0&&se.setState(R,oe,!1),R.transparent===!0&&R.side===gt&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,Wi(R,G,$),R.side=gi,R.needsUpdate=!0,Wi(R,G,$),R.side=gt):Wi(R,G,$)}this.compile=function(R,G,oe=null){oe===null&&(oe=R),H!==null&&H.renderStart(R,G,oe),b=ie.get(oe),b.init(G),y.push(b),oe.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),R!==oe&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),fn=this.localClippingEnabled,sn=se.init(this.clippingPlanes,fn),sn===!0&&se.setGlobalState(this.clippingPlanes,G),H!==null&&me.render(b.state.shadowsArray,oe,G);const $=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Le=Q.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){const De=Le[qe];fs(De,oe,G,Q),$.add(De)}else fs(Le,oe,G,Q),$.add(Le)}),b=y.pop(),H!==null&&H.renderEnd(),$},this.compileAsync=function(R,G,oe=null){const $=this.compile(R,G,oe);return new Promise(Q=>{function Le(){if($.forEach(function(qe){const Fe=q.get(qe).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(qe)}),$.size===0){Q(R);return}setTimeout(Le,10)}ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Hs=null;function xa(R){Hs&&Hs(R)}function Vs(){wi.stop()}function ps(){wi.start()}const wi=new gm;wi.setAnimationLoop(xa),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(R){Hs=R,Re.setAnimationLoop(R),R===null?wi.stop():wi.start()},Re.addEventListener("sessionstart",Vs),Re.addEventListener("sessionend",ps),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(R,G);const oe=Re.enabled===!0&&Re.isPresenting===!0,$=L!==null&&(we===null||oe)&&L.begin(O,we);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(G),G=Re.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,G,we),b=ie.get(R,y.length),b.init(G),b.state.textureUnits=Ie.getTextureUnits(),y.push(b),Wt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?kt.setFromArrayCamera(G):xt.setFromProjectionMatrix(Wt,bi,G.reversedDepth),fn=this.localClippingEnabled,sn=se.init(this.clippingPlanes,fn),I=Me.get(R,v.length),I.init(),v.push(I),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){const qe=O.xr.getDepthSensingMesh();qe!==null&&co(qe,G,-1/0,O.sortObjects)}co(R,G,0,O.sortObjects),I.finish(),H!==null&&H.updateLights(b.state.lightsArray),O.sortObjects===!0&&I.sort(it,zt),W=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,W&&z.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),sn===!0&&se.beginShadows();const Q=b.state.shadowsArray;if(me.render(Q,R,G),sn===!0&&se.endShadows(),($&&L.hasRenderPass())===!1){const qe=I.opaque,De=I.transmissive;if(b.setupLights(),G.isArrayCamera){const Fe=G.cameras;if(De.length>0)for(let Xe=0,ut=Fe.length;Xe<ut;Xe++){const Pt=Fe[Xe];lr(qe,De,R,Pt)}W&&z.render(R);for(let Xe=0,ut=Fe.length;Xe<ut;Xe++){const Pt=Fe[Xe];ar(I,R,Pt,Pt.viewport)}}else De.length>0&&lr(qe,De,R,G),W&&z.render(R),ar(I,R,G)}we!==null&&j===0&&(Ie.updateMultisampleRenderTarget(we),Ie.updateRenderTargetMipmap(we)),$&&L.end(O),R.isScene===!0&&R.onAfterRender(O,R,G),Ne.resetDefaultState(),ce=-1,fe=null,y.pop(),y.length>0?(b=y[y.length-1],Ie.setTextureUnits(b.state.textureUnits),sn===!0&&se.setGlobalState(O.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?I=v[v.length-1]:I=null,H!==null&&H.renderEnd()};function co(R,G,oe,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)oe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){const qe=G.isArrayCamera?kt:xt;if(!R.frustumCulled||R.intersectsFrustum(qe)){$&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Wt);const De=Se.update(R),Fe=R.material;Fe.visible&&I.push(R,De,Fe,oe,Xt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const qe=G.isArrayCamera?kt:xt;if(!R.frustumCulled||R.intersectsFrustum(qe)){const De=Se.update(R),Fe=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Xt.copy(De.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(Wt)),Array.isArray(Fe)){const Xe=De.groups;for(let ut=0,Pt=Xe.length;ut<Pt;ut++){const Ye=Xe[ut],Ct=Fe[Ye.materialIndex];Ct&&Ct.visible&&I.push(R,De,Ct,oe,Xt.z,Ye,G)}}else Fe.visible&&I.push(R,De,Fe,oe,Xt.z,null,G)}}}const Le=R.children;for(let qe=0,De=Le.length;qe<De;qe++)co(Le[qe],G,oe,$)}function ar(R,G,oe,$){const{opaque:Q,transmissive:Le,transparent:qe}=R;b.setupLightsView(oe),sn===!0&&se.setGlobalState(O.clippingPlanes,oe),$&&_e.viewport(ye.copy($)),Q.length>0&&Ws(Q,G,oe),Le.length>0&&Ws(Le,G,oe),qe.length>0&&Ws(qe,G,oe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function lr(R,G,oe,$){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){const Ye=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Ui(1,1,{generateMipmaps:!0,type:Ye?Gi:ri,minFilter:Oi,samples:Math.max(4,st.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}const Le=b.state.transmissionRenderTarget[$.id],qe=$.viewport||ye;Le.setSize(qe.z*O.transmissionResolutionScale,qe.w*O.transmissionResolutionScale);const De=O.getRenderTarget(),Fe=O.getActiveCubeFace(),Xe=O.getActiveMipmapLevel();O.setRenderTarget(Le),O.getClearColor(ue),Pe=O.getClearAlpha(),Pe<1&&O.setClearColor(16777215,.5),O.clear(),W&&z.render(oe);const ut=O.toneMapping;O.toneMapping=hs;const Pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),sn===!0&&se.setGlobalState(O.clippingPlanes,$),Ws(R,oe,$),Ie.updateMultisampleRenderTarget(Le),Ie.updateRenderTargetMipmap(Le),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ct=0,mn=G.length;Ct<mn;Ct++){const en=G[Ct],{object:Qt,geometry:Sn,material:Ze,group:Un}=en;if(Ze.side===gt&&Qt.layers.test($.layers)){const Ht=Ze.side;Ze.side=$n,Ze.needsUpdate=!0,cr(Qt,oe,$,Sn,Ze,Un),Ze.side=Ht,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ie.updateMultisampleRenderTarget(Le),Ie.updateRenderTargetMipmap(Le))}O.setRenderTarget(De,Fe,Xe),O.setClearColor(ue,Pe),Pt!==void 0&&($.viewport=Pt),O.toneMapping=ut}function Ws(R,G,oe){const $=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Le=R.length;Q<Le;Q++){const qe=R[Q],{object:De,geometry:Fe,group:Xe}=qe;let ut=qe.material;ut.allowOverride===!0&&$!==null&&(ut=$),De.layers.test(oe.layers)&&cr(De,G,oe,Fe,ut,Xe)}}function cr(R,G,oe,$,Q,Le){H!==null&&Q.isNodeMaterial&&H.setObject(R,Q),R.onBeforeRender(O,G,oe,$,Q,Le),R.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(O,G,oe,$,R,Le),Q.transparent===!0&&Q.side===gt&&Q.forceSinglePass===!1?(Q.side=$n,Q.needsUpdate=!0,O.renderBufferDirect(oe,G,$,Q,R,Le),Q.side=gi,Q.needsUpdate=!0,O.renderBufferDirect(oe,G,$,Q,R,Le),Q.side=gt):O.renderBufferDirect(oe,G,$,Q,R,Le),R.onAfterRender(O,G,oe,$,Q,Le)}function ho(R){let G=0;for(const oe of R)oe.texture!==null&&G++;return G}function Wi(R,G,oe){G.isScene!==!0&&(G=_n);const $=q.get(R),Q=b.state.lights,Le=b.state.shadowsArray,qe=Q.state.version,De=le.getParameters(R,Q.state,Le,G,oe,b.state.lightProbeGridArray),Fe=le.getProgramCacheKey(De);let Xe=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;const ut=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=D.get(R.envMap||$.environment,ut),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Yt),Xe=new Map,$.programs=Xe,$.programVariants=new Map);let Pt=Xe.get(Fe);if(Pt!==void 0){if($.currentProgram===Pt&&$.lightsStateVersion===qe)return dr(R,De),Pt}else De.uniforms=le.getUniforms(R),H!==null&&R.isNodeMaterial&&H.build(R,oe,De),R.onBeforeCompile(De,O),Pt=le.acquireProgram(De,Fe),Xe.set(Fe,Pt),$.uniforms=De.uniforms;const Ye=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=se.uniform),dr(R,De),$.needsLights=ya(R),$.lightsStateVersion=qe,$.needsLights&&(Ye.ambientLightColor.value=Q.state.ambient,Ye.lightProbe.value=Q.state.probe,Ye.sunLights.value=Q.state.sun,Ye.sunLightShadows.value=Q.state.sunShadow,Ye.directionalLights.value=Q.state.directional,Ye.directionalLightShadows.value=Q.state.directionalShadow,Ye.spotLights.value=Q.state.spot,Ye.spotLightShadows.value=Q.state.spotShadow,Ye.rectAreaLights.value=Q.state.rectArea,Ye.ltc_1.value=Q.state.rectAreaLTC1,Ye.ltc_2.value=Q.state.rectAreaLTC2,Ye.pointLights.value=Q.state.point,Ye.pointLightShadows.value=Q.state.pointShadow,Ye.hemisphereLights.value=Q.state.hemi,Ye.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ye.sunShadowCascade.value=Q.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Q.state.spotLightMatrix,Ye.spotLightMap.value=Q.state.spotLightMap,Ye.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=ho(b.state.lightProbeGridArray),$.currentProgram=Pt,$.uniformsList=null,Pt}function _a(R,G,oe,$,Q){const Le=q.get(R),qe=Le.currentProgram.id+","+$+","+Q;let De=Le.programVariants.get(qe);return De===void 0?(De=Wi(R,G,oe),Le.programVariants.set(qe,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=$,Le.toneMapping=Q),De}function hr(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Dl.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function dr(R,G){const oe=q.get(R);oe.outputColorSpace=G.outputColorSpace,oe.batching=G.batching,oe.batchingColor=G.batchingColor,oe.instancing=G.instancing,oe.instancingColor=G.instancingColor,oe.instancingMorph=G.instancingMorph,oe.skinning=G.skinning,oe.morphTargets=G.morphTargets,oe.morphNormals=G.morphNormals,oe.morphColors=G.morphColors,oe.morphTargetsCount=G.morphTargetsCount,oe.numClippingPlanes=G.numClippingPlanes,oe.numIntersection=G.numClipIntersection,oe.vertexAlphas=G.vertexAlphas,oe.vertexTangents=G.vertexTangents,oe.toneMapping=G.toneMapping}function va(R,G,oe,$,Q){G.isScene!==!0&&(G=_n),Ie.resetTextureUnits();const Le=G.fog,qe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,De=we===null?O.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Bt.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xe=D.get($.envMap||qe,Fe),ut=$.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Pt=!!oe.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ye=!!oe.morphAttributes.position,Ct=!!oe.morphAttributes.normal,mn=!!oe.morphAttributes.color;let en=hs;$.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(en=O.toneMapping);const Qt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Sn=Qt!==void 0?Qt.length:0,Ze=q.get($),Un=b.state.lights;if(sn===!0&&(fn===!0||R!==fe)){const on=R===fe&&$.id===ce;se.setState($,R,on)}let Ht=!1,Ei=!1;$.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Un.state.version||Q.isBatchedMesh&&Ze.batching===!1||!Q.isBatchedMesh&&Ze.batching===!0||Q.isBatchedMesh&&Ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ze.instancing===!1||!Q.isInstancedMesh&&Ze.instancing===!0||Q.isSkinnedMesh&&Ze.skinning===!1||!Q.isSkinnedMesh&&Ze.skinning===!0||Q.isInstancedMesh&&Ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ze.instancingMorph===!1&&Q.morphTexture!==null||Ze.envMap!==Xe||$.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==se.numPlanes||Ze.numIntersection!==se.numIntersection)||Ze.vertexAlphas!==ut||Ze.vertexTangents!==Pt||Ze.morphTargets!==Ye||Ze.morphNormals!==Ct||Ze.morphColors!==mn||Ze.morphTargetsCount!==Sn||Ze.numLightProbeGrids!==ho(b.state.lightProbeGridArray)?Ht=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==en)&&(Ei=!0):(Ht=!0,Ze.__version=$.version);let An=Ze.currentProgram;(Ht===!0||Ei===!0)&&(An=Ei===!0?_a($,G,Q,De,en):Wi($,G,Q),H&&$.isNodeMaterial&&H.onUpdateProgram($,An,Ze));let Xs=!1,hi=!1,Ai=!1;const Vt=An.getUniforms(),bn=Ze.uniforms;if(_e.useProgram(An.program)&&(Xs=!0,hi=!0,Ai=!0),$.id!==ce&&(ce=$.id,hi=!0),Xs||fe!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Vt.setValue(F,"projectionMatrix",R.projectionMatrix),Vt.setValue(F,"viewMatrix",R.matrixWorldInverse);const Rn=Vt.map.cameraPosition;Rn!==void 0&&Rn.setValue(F,Mn.setFromMatrixPosition(R.matrixWorld)),st.logarithmicDepthBuffer&&Vt.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Vt.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),fe!==R&&(fe=R,hi=!0,Ai=!0)}if(Ze.needsLights&&(Un.state.sunShadowMap.length>0&&Vt.setValue(F,"sunShadowMap",Un.state.sunShadowMap,Ie),Un.state.directionalShadowMap.length>0&&Vt.setValue(F,"directionalShadowMap",Un.state.directionalShadowMap,Ie),Un.state.spotShadowMap.length>0&&Vt.setValue(F,"spotShadowMap",Un.state.spotShadowMap,Ie),Un.state.pointShadowMap.length>0&&Vt.setValue(F,"pointShadowMap",Un.state.pointShadowMap,Ie)),Q.isSkinnedMesh){Vt.setOptional(F,Q,"bindMatrix"),Vt.setOptional(F,Q,"bindMatrixInverse");const on=Q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Vt.setValue(F,"boneTexture",on.boneTexture,Ie))}Q.isBatchedMesh&&(Vt.setOptional(F,Q,"batchingTexture"),Vt.setValue(F,"batchingTexture",Q._matricesTexture,Ie),Vt.setOptional(F,Q,"batchingIdTexture"),Vt.setValue(F,"batchingIdTexture",Q._indirectTexture,Ie),Vt.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Vt.setValue(F,"batchingColorTexture",Q._colorsTexture,Ie));const Jn=oe.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&de.update(Q,oe,An),(hi||Ze.receiveShadow!==Q.receiveShadow)&&(Ze.receiveShadow=Q.receiveShadow,Vt.setValue(F,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(bn.envMapIntensity.value=G.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=x1()),hi){if(Vt.setValue(F,"toneMappingExposure",O.toneMappingExposure),Ze.needsLights&&Ma(bn,Ai),Le&&$.fog===!0&&be.refreshFogUniforms(bn,Le),be.refreshMaterialUniforms(bn,$,Ee,Ge,b.state.transmissionRenderTarget[R.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){const on=x;let Rn=0;for(const di of b.state.lightProbeGridArray)di.texture!==null&&(on.textures[Rn]=di.texture,on.min[Rn]=di.boundingBox.min,on.max[Rn]=di.boundingBox.max,on.resolution[Rn]=di.resolution,Rn++);for(const di in on)on[di].length=Rn;bn.probesSH.value=on.textures,bn.probesMin.value=on.min,bn.probesMax.value=on.max,bn.probesResolution.value=on.resolution}Dl.upload(F,hr(Ze),bn,Ie)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Dl.upload(F,hr(Ze),bn,Ie),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Vt.setValue(F,"center",Q.center),Vt.setValue(F,"modelViewMatrix",Q.modelViewMatrix),Vt.setValue(F,"normalMatrix",Q.normalMatrix),Vt.setValue(F,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){const on=$.uniformsGroups;for(let Rn=0,di=on.length;Rn<di;Rn++){const Xi=on[Rn];Je.update(Xi,An),Je.bind(Xi,An)}}return An}function Ma(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function ya(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return we},this.setRenderTargetTextures=function(R,G,oe){const $=q.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),q.get(R.texture).__webglTexture=G,q.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:oe,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const oe=q.get(R);oe.__webglFramebuffer=G,oe.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,oe=0){we=R,re=G,j=oe;let $=null,Q=!1,Le=!1;if(R){const De=q.get(R);if(De.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,De.__webglFramebuffer),ye.copy(R.viewport),Ve.copy(R.scissor),lt=R.scissorTest,_e.viewport(ye),_e.scissor(Ve),_e.setScissorTest(lt),ce=-1;return}else if(De.__webglFramebuffer===void 0)Ie.setupRenderTarget(R);else if(De.__hasExternalTextures)Ie.rebindTextures(R,q.get(R.texture).__webglTexture,q.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ut=R.depthTexture;if(De.__boundDepthTexture!==ut){if(ut!==null&&q.has(ut)&&(R.width!==ut.image.width||R.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);const Xe=q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[G])?$=Xe[G][oe]:$=Xe[G],Q=!0):R.samples>0&&Ie.useMultisampledRTT(R)===!1?$=q.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[oe]:$=Xe,ye.copy(R.viewport),Ve.copy(R.scissor),lt=R.scissorTest}else ye.copy(Ke).multiplyScalar(Ee).floor(),Ve.copy(St).multiplyScalar(Ee).floor(),lt=It;if(oe!==0&&($=J),_e.bindFramebuffer(F.FRAMEBUFFER,$)&&_e.drawBuffers(R,$),_e.viewport(ye),_e.scissor(Ve),_e.setScissorTest(lt),Q){const De=q.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,oe)}else if(Le){const De=G;for(let Fe=0;Fe<R.textures.length;Fe++){const Xe=q.get(R.textures[Fe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Fe,Xe.__webglTexture,oe,De)}}else if(R!==null&&oe!==0){const De=q.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,oe)}ce=-1};function ur(R){const G=q.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=st.textureFormatReadable(R.format),G.__typeReadable=st.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,oe,$,Q,Le,qe,De=0){if(!(R&&R.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Fe=Fe[qe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){_e.bindFramebuffer(F.FRAMEBUFFER,Fe);try{const Xe=R.textures[De],ut=Xe.format,Pt=Xe.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+De);const Ye=ur(Xe);if(Ye.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&oe>=0&&oe<=R.height-Q&&F.readPixels(G,oe,$,Q,Te.convert(ut),Te.convert(Pt),Le)}finally{const Xe=we!==null?q.get(we).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,G,oe,$,Q,Le,qe,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Fe=Fe[qe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(G>=0&&G<=R.width-$&&oe>=0&&oe<=R.height-Q){_e.bindFramebuffer(F.FRAMEBUFFER,Fe);const Xe=R.textures[De],ut=Xe.format,Pt=Xe.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+De);const Ye=ur(Xe);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,Le.byteLength,F.STREAM_READ),F.readPixels(G,oe,$,Q,Te.convert(ut),Te.convert(Pt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const mn=we!==null?q.get(we).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,mn);const en=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Yg(F,en,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Le),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ct),F.deleteSync(en),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,oe=0){const $=Math.pow(2,-oe),Q=Math.floor(R.image.width*$),Le=Math.floor(R.image.height*$),qe=G!==null?G.x:0,De=G!==null?G.y:0;Ie.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,oe,0,0,qe,De,Q,Le),_e.unbindTexture()},this.copyTextureToTexture=function(R,G,oe=null,$=null,Q=0,Le=0){let qe,De,Fe,Xe,ut,Pt,Ye,Ct,mn;const en=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(oe!==null)qe=oe.max.x-oe.min.x,De=oe.max.y-oe.min.y,Fe=oe.isBox3?oe.max.z-oe.min.z:1,Xe=oe.min.x,ut=oe.min.y,Pt=oe.isBox3?oe.min.z:0;else{const Vt=Math.pow(2,-Q);qe=Math.floor(en.width*Vt),De=Math.floor(en.height*Vt),R.isDataArrayTexture?Fe=en.depth:R.isData3DTexture?Fe=Math.floor(en.depth*Vt):Fe=1,Xe=0,ut=0,Pt=0}$!==null?(Ye=$.x,Ct=$.y,mn=$.z):(Ye=0,Ct=0,mn=0);const Qt=Te.convert(G.format),Sn=Te.convert(G.type);let Ze;G.isData3DTexture?(Ie.setTexture3D(G,0),Ze=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ie.setTexture2DArray(G,0),Ze=F.TEXTURE_2D_ARRAY):(Ie.setTexture2D(G,0),Ze=F.TEXTURE_2D),_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const Un=_e.getParameter(F.UNPACK_ROW_LENGTH),Ht=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),Ei=_e.getParameter(F.UNPACK_SKIP_PIXELS),An=_e.getParameter(F.UNPACK_SKIP_ROWS),Xs=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,en.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,en.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),_e.pixelStorei(F.UNPACK_SKIP_ROWS,ut),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,Pt);const hi=R.isDataArrayTexture||R.isData3DTexture,Ai=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const Vt=q.get(R),bn=q.get(G),Jn=q.get(Vt.__renderTarget),on=q.get(bn.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Jn.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Rn=0;Rn<Fe;Rn++)hi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(R).__webglTexture,Q,Pt+Rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(G).__webglTexture,Le,mn+Rn)),F.blitFramebuffer(Xe,ut,Xe+qe,ut+De,Ye,Ct,Ye+qe,Ct+De,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||q.has(R)){const Vt=q.get(R),bn=q.get(G);_e.bindFramebuffer(F.READ_FRAMEBUFFER,k),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,ne);for(let Jn=0;Jn<Fe;Jn++)hi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.__webglTexture,Q,Pt+Jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Vt.__webglTexture,Q),Ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,Le,mn+Jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,Le),Q!==0?F.blitFramebuffer(Xe,ut,Xe+qe,ut+De,Ye,Ct,Ye+qe,Ct+De,F.COLOR_BUFFER_BIT,F.NEAREST):Ai?F.copyTexSubImage3D(Ze,Le,Ye,Ct,mn+Jn,Xe,ut,qe,De):F.copyTexSubImage2D(Ze,Le,Ye,Ct,Xe,ut,qe,De);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ai?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ze,Le,Ye,Ct,mn,qe,De,Fe,Qt,Sn,en.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Ze,Le,Ye,Ct,mn,qe,De,Fe,Qt,en.data):F.texSubImage3D(Ze,Le,Ye,Ct,mn,qe,De,Fe,Qt,Sn,en):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Le,Ye,Ct,qe,De,Qt,Sn,en.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Le,Ye,Ct,en.width,en.height,Qt,en.data):F.texSubImage2D(F.TEXTURE_2D,Le,Ye,Ct,qe,De,Qt,Sn,en);_e.pixelStorei(F.UNPACK_ROW_LENGTH,Un),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Ei),_e.pixelStorei(F.UNPACK_SKIP_ROWS,An),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,Xs),Le===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(Ze),_e.unbindTexture()},this.initRenderTarget=function(R){q.get(R).__webglFramebuffer===void 0&&Ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ie.setTextureCube(R,0):R.isData3DTexture?Ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ie.setTexture2DArray(R,0):Ie.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){re=0,j=0,we=null,_e.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}function v1(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=ip(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);const p=ip(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ip(s){let e,t,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}const r=new e(o),a=new En(r,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function sp(s,e){if(e===Dg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fd||e===Xp){let t=s.getIndex();if(t===null){const o=[],r=s.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)o.push(a);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===fd)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Am(s){const e=new Map,t=new Map,n=s.clone();return Rm(s,n,function(i,o){e.set(o,i),t.set(i,o)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const o=i,r=e.get(i),a=r.skeleton.bones;o.skeleton=r.skeleton.clone(),o.bindMatrix.copy(r.bindMatrix),o.skeleton.bones=a.map(function(l){return t.get(l)}),o.bind(o.skeleton,o.bindMatrix)}),n}function Rm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Rm(s.children[n],e.children[n],t)}class ca extends ao{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new T1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new op(t,Ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new op(t,Ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new B1(t)})}load(e,t,n,i){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Ds.extractUrlBase(e);r=Ds.resolveURL(c,this.path)}else r=Ds.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Zl(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let o;const r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Cm){try{r[Ot.KHR_BINARY_GLTF]=new z1(e)}catch(u){i&&i(u);return}o=JSON.parse(r[Ot.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Q1(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Ot.KHR_MATERIALS_UNLIT:r[u]=new S1;break;case Ot.KHR_DRACO_MESH_COMPRESSION:r[u]=new k1(o,this.dracoLoader);break;case Ot.KHR_TEXTURE_TRANSFORM:r[u]=new G1;break;case Ot.KHR_MESH_QUANTIZATION:r[u]=new H1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,o){n.parse(e,t,i,o)})}}function M1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function xn(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class y1{constructor(e){this.parser=e,this.name=Ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let c;const h=new dt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ti);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xd(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new l_(h),c.distance=u;break;case"spot":c=new r_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class S1{constructor(){this.name=Ot.KHR_MATERIALS_UNLIT}getMaterialType(){return he}extendParams(e,t,n){const i=[];e.color=new dt(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],ti),e.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",o.baseColorTexture,ft))}return Promise.all(i)}}class b1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class T1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const o=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new wt(o,o)}return Promise.all(i)}}class w1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class E1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class A1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class R1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new dt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const o=n.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ti)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class C1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class P1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const o=n.attenuationColor||[1,1,1];return t.attenuationColor=new dt().setRGB(o[0],o[1],o[2],ti),Promise.all(i)}}class I1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_IOR}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class L1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const o=n.specularColorFactor||[1,1,1];return t.specularColor=new dt().setRGB(o[0],o[1],o[2],ti),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ft)),Promise.all(i)}}class N1{constructor(e){this.parser=e,this.name=Ot.EXT_MATERIALS_BUMP}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class D1{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class O1{constructor(e){this.parser=e,this.name=Ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}}class U1{constructor(e){this.parser=e,this.name=Ot.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class F1{constructor(e){this.parser=e,this.name=Ot.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}}class op{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class B1{constructor(e){this.name=Ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const _=new vt,m=new E,g=new xi,M=new E(1,1,1),T=new Gt(p.geometry,p.material,d);for(let I=0;I<d;I++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,I),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,I),l.SCALE&&M.fromBufferAttribute(l.SCALE,I),T.setMatrixAt(I,_.compose(m,g,M));let x=null;for(const I in l)if(I==="_COLOR_0"){const b=l[I];T.instanceColor=new Vl(b.array,b.itemSize,b.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(x===null){const v=T.geometry;x=new $t,x.name=v.name;for(const y in v.attributes)x.setAttribute(y,v.attributes[y]);for(const y in v.morphAttributes)x.morphAttributes[y]=v.morphAttributes[y];v.index!==null&&x.setIndex(v.index),x.morphTargetsRelative=v.morphTargetsRelative;for(const y of v.groups)x.addGroup(y.start,y.count,y.materialIndex);v.boundingBox!==null&&(x.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(x.boundingSphere=v.boundingSphere.clone()),x.drawRange.start=v.drawRange.start,x.drawRange.count=v.drawRange.count,x.userData=Object.assign({},v.userData),T.geometry=x}const b=l[I];x.setAttribute(I,new Vl(b.array,b.itemSize,b.normalized))}cn.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Cm="glTF",Ur=12,rp={JSON:1313821514,BIN:5130562};class z1{constructor(e){this.name=Ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ur),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ur,o=new DataView(e,Ur);let r=0;for(;r<i;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===rp.JSON){const c=new Uint8Array(e,Ur+r,a);this.content=n.decode(c)}else if(l===rp.BIN){const c=Ur+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class k1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const u=Md[h]||h.toLowerCase();a[u]=r[h]}for(const h in e.attributes){const u=Md[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Xo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(f)},a,c,ti,d)})})}}class G1{constructor(){this.name=Ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class H1{constructor(){this.name=Ot.KHR_MESH_QUANTIZATION}}class Pm extends tr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,m=-2*f+3*d,g=f-d,M=1-m,T=g-d+u;for(let x=0;x!==a;x++){const I=r[_+x+a],b=r[_+x+l]*h,v=r[p+x+a],y=r[p+x]*h;o[x]=M*I+T*b+m*v+g*y}return o}}const V1=new xi;class W1 extends Pm{interpolate_(e,t,n,i){const o=super.interpolate_(e,t,n,i);return V1.fromArray(o).normalize().toArray(o),o}}const fi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ap={9728:Ln,9729:Vn,9984:Bp,9985:Cl,9986:Gr,9987:Oi},lp={33071:Di,33648:Fl,10497:un},Sh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X1={CUBICSPLINE:void 0,LINEAR:ea,STEP:jr},bh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Y1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),s.DefaultMaterial}function no(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Li(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q1(s,e,t){let n=!1,i=!1,o=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(o){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Z1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K1(s){let e;const t=s.extensions&&s.extensions[Ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Th(t.attributes):e=s.indices+":"+Th(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Th(s.targets[n]);return e}function Th(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function yd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const J1=new vt;class Q1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?(this.textureLoader=new i_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new h_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zl(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return no(o,a,i),Li(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=t.length;i<o;i++){const r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,o=e.length;i<o;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const o=e(t[i]);o&&n.push(o)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ot.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,r){n.load(Ds.resolveURL(t.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Sh[i.type],a=Xo[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new En(c,r,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=Sh[i.type],c=Xo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,m;if(f&&f!==u){const g=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let T=t.cache.get(M);T||(_=new c(a,g*f,i.count*f/h),T=new sm(_,f/h),t.cache.add(M,T)),m=new Ql(T,l,d%f/h,p)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new En(_,l,p);if(i.sparse!==void 0){const g=Sh.SCALAR,M=Xo[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,I=new M(r[1],T,i.sparse.count*g),b=new c(r[2],x,i.sparse.count*l);a!==null&&(m=new En(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,y=I.length;v<y;v++){const L=I[v];if(m.setX(L,b[v*l]),l>=2&&m.setY(L,b[v*l+1]),l>=3&&m.setZ(L,b[v*l+2]),l>=4&&m.setW(L,b[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){const i=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(o.samplers||{})[r.sampler]||{};return h.magFilter=ap[d.magFilter]||Vn,h.minFilter=ap[d.minFilter]||Oi,h.wrapS=lp[d.wrapS]||un,h.wrapT=lp[d.wrapT]||un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ln&&h.minFilter!==Vn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=i.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){const g=new Nn(m);g.needsUpdate=!0,f(g)}),t.load(Ds.resolveURL(d,o.path),_,void 0,p)})})}const u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Li(d,r),d.userData.mimeType=r.mimeType||$1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Ot.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ec,Fi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new rm,Fi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ve}loadMaterial(e){const t=this,n=this.json,i=this.extensions,o=n.materials[e];let r;const a={},l=o.extensions||{},c=[];if(l[Ot.KHR_MATERIALS_UNLIT]){const u=i[Ot.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{const u=o.pbrMetallicRoughness||{};if(a.color=new dt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ti),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=gt);const h=o.alphaMode||bh.OPAQUE;if(h===bh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===bh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==he&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new wt(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==he&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==he){const u=o.emissiveFactor;a.emissive=new dt().setRGB(u[0],u[1],u[2],ti)}return o.emissiveTexture!==void 0&&r!==he&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,ft)),Promise.all(c).then(function(){const u=new r(a);return o.name&&(u.name=o.name),Li(u,o),t.associations.set(u,{materials:e}),o.extensions&&no(i,u,o),u})}createUniqueName(e){const t=jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[Ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return cp(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=K1(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Ot.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=cp(new $t,c,t),c.mode===fi.TRIANGLE_STRIP?d=d.then(f=>sp(f,Xp)):c.mode===fi.TRIANGLE_FAN&&(d=d.then(f=>sp(f,fd))),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Y1(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],m=r[f];let g;const M=c[f];if(m.mode===fi.TRIANGLES||m.mode===fi.TRIANGLE_STRIP||m.mode===fi.TRIANGLE_FAN||m.mode===void 0){const T=o.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&x?new Px(_,M):new P(_,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===fi.LINES)g=new Dx(_,M);else if(m.mode===fi.LINE_STRIP)g=new Wd(_,M);else if(m.mode===fi.LINE_LOOP)g=new Ox(_,M);else if(m.mode===fi.POINTS)g=new Xd(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Z1(g,o),g.name=t.createUniqueName(o.name||"mesh_"+e),Li(g,o),m.extensions&&no(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&no(i,u[0],o),u[0];const d=new at;o.extensions&&no(i,d,o),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jn(pt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Kd(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Li(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,o=t.joints.length;i<o;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){a.push(u);const d=new vt;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hd(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],o=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let T=0,x=d.length;T<x;T++){const I=d[T],b=f[T],v=p[T],y=_[T],L=m[T];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();const O=n._createAnimationTracks(I,b,v,y,L);if(O)for(let B=0;B<O.length;B++)g.push(O[B])}const M=new gd(o,void 0,g);return Li(M,i),M})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,J1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new E().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new om:c.length>1?h=new at:c.length===1?h=c[0]:h=new cn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Li(h,o),o.extensions&&no(n,h,o),o.matrix!==void 0){const u=new vt;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(o.mesh!==void 0&&i.meshCache.refs[o.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,o=new at;n.name&&(o.name=i.createUniqueName(n.name)),Li(o,n),n.extensions&&no(t,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?o.add(Am(d)):o.add(d)}const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Fi||d instanceof Nn)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(o),o})}_createAnimationTracks(e,t,n,i,o){const r=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ts[o.path]===Ts.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ts[o.path]){case Ts.weights:h=oa;break;case Ts.rotation:h=ra;break;case Ts.translation:case Ts.scale:h=ql;break;default:switch(n.itemSize){case 1:h=oa;break;case 2:case 3:default:h=ql;break}break}const u=i.interpolation!==void 0?X1[i.interpolation]:ea,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const _=new h(l[f]+"."+Ts[o.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),r.push(_)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=yd(t.constructor),i=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)i[o]=t[o]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ra?W1:Pm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function j1(s,e,t){const n=e.attributes,i=new Kt;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){const h=yd(Xo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const a=new E,l=new E;for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=yd(Xo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const r=new Vi;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function cp(s,e,t){const n=e.attributes,i=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(const r in n){const a=Md[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(r)}return Bt.workingColorSpace!==ti&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Bt.workingColorSpace}" not supported.`),Li(s,e),j1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?q1(s,e.targets,t):s})}const wh=new WeakMap,eb=new URL("/Neon-Vice-2099/assets/draco_decoder-C32yEggz.wasm",import.meta.url).toString(),tb=new URL("/Neon-Vice-2099/assets/draco_wasm_wrapper-DxJM36Ib.js",import.meta.url).toString(),nb=new URL("/Neon-Vice-2099/assets/draco_decoder-fzg4nYZr.js",import.meta.url).toString();new URL("/Neon-Vice-2099/assets/draco_wasm_wrapper-fZCQGLGb.js",import.meta.url).toString(),new URL("/Neon-Vice-2099/assets/draco_decoder-Z1_iN-Ht.wasm",import.meta.url).toString();class ha extends ao{constructor(e){super(e),this.decoderPaths={js:tb,wasm:eb,dep_js:nb},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){const{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Ds.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Ds.resolveURL("draco_decoder.wasm",e),t.dep_js=Ds.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const o=new Zl(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,r=>{this.parse(r,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ft,n).catch(n)}decodeDracoFile(e,t,n,i,o=ti,r=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:o};return this.decodeGeometry(e,a).then(t).catch(r)}decodeGeometry(e,t){const n=JSON.stringify(t);if(wh.has(e)){const l=wh.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const o=this.workerNextTaskID++,r=e.byteLength,a=this._getWorker(o,r).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[o]={resolve:c,reject:h},i.postMessage({type:"decode",id:o,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&o&&this._releaseTask(i,o)}),wh.set(e,{key:n,promise:a}),a}_createGeometry(e){const t=new $t;e.index&&t.setIndex(new En(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const{name:i,array:o,itemSize:r,stride:a,vertexColorSpace:l}=e.attributes[n];let c;if(r===a)c=new En(o,r);else{const h=new sm(o,a);c=new Ql(h,r,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(o instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==ft)return;const n=new dt;for(let i=0,o=e.count;i<o;i++)n.fromBufferAttribute(e,i),Bt.colorSpaceToWorking(n,ft),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Zl(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,o)=>{n.load(e,i,void 0,o)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{const o=i[0];e||(this.decoderConfig.wasmBinary=i[1]);const r=ib.toString(),a=["/* draco decoder */",o,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(o){const r=o.data;switch(r.type){case"decode":i._callbacks[r.id].resolve(r);break;case"error":i._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,o){return i._taskLoad>o._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function ib(){let s,e;onmessage=function(r){const a=r.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":const l=a.buffer,c=a.taskConfig;e.then(h=>{const u=h.draco,d=new u.Decoder;try{const f=t(u,d,new Int8Array(l),c),p=f.attributes.map(_=>_.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function t(r,a,l,c){const h=c.attributeIDs,u=c.attributeTypes;let d,f;const p=a.GetEncodedGeometryType(l);if(p===r.TRIANGULAR_MESH)d=new r.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(p===r.POINT_CLOUD)d=new r.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const m in h){const g=self[u[m]];let M,T;if(c.useUniqueIDs)T=h[m],M=a.GetAttributeByUniqueId(d,T);else{if(T=a.GetAttributeId(d,r[h[m]]),T===-1)continue;M=a.GetAttribute(d,T)}const x=i(r,a,d,m,g,M);m==="color"&&(x.vertexColorSpace=c.vertexColorSpace),_.attributes.push(x)}return p===r.TRIANGULAR_MESH&&(_.index=n(r,a,d)),r.destroy(d),_}function n(r,a,l){const h=l.num_faces()*3,u=h*4,d=r._malloc(u);a.GetTrianglesUInt32Array(l,u,d);const f=new Uint32Array(r.HEAPF32.buffer,d,h).slice();return r._free(d),{array:f,itemSize:1}}function i(r,a,l,c,h,u){const d=l.num_points(),f=u.num_components(),p=o(r,h),_=f*h.BYTES_PER_ELEMENT,m=Math.ceil(_/4)*4,g=m/h.BYTES_PER_ELEMENT,M=d*_,T=d*m,x=r._malloc(M);a.GetAttributeDataArrayForAllPoints(l,u,p,M,x);const I=new h(r.HEAPF32.buffer,x,M/h.BYTES_PER_ELEMENT);let b;if(_===m)b=I.slice();else{b=new h(T/h.BYTES_PER_ELEMENT);let v=0;for(let y=0;y<d;y++){for(let L=0;L<f;L++)b[v+L]=I[y*f+L];v+=g}}return r._free(x),{name:c,count:d,itemSize:f,array:b,stride:g}}function o(r,a){switch(a){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}class sb{constructor(){this.ctx=null,this.ready=!1,this.radioOn=!1,this.inCar=!1,this.radioVolume=.35,this.radioInterval=null,this.radioStep=0,this.footstepTimer=0,this.boostBuffers={},this.loadingUrls={},this.activeBoostSource=null,this.activeBoostGain=null,this.wasBoosting=!1,this.currentProfile=null}init(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.45,this.master.connect(this.ctx.destination),this.radioGain=this.ctx.createGain(),this.radioGain.gain.value=this.radioVolume,this.radioGain.connect(this.master),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=140,this.engineFilter.Q.value=.7,this.oscCore=this.ctx.createOscillator(),this.oscCore.type="sine",this.oscCore.frequency.value=45,this.oscHarmonic=this.ctx.createOscillator(),this.oscHarmonic.type="triangle",this.oscHarmonic.frequency.value=90,this.oscCore.connect(this.engineFilter),this.oscHarmonic.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.oscCore.start(),this.oscHarmonic.start();const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this.nitroOsc=this.ctx.createOscillator(),this.nitroOsc.type="triangle",this.nitroOsc.frequency.value=95,this.nitroSubOsc=this.ctx.createOscillator(),this.nitroSubOsc.type="sine",this.nitroSubOsc.frequency.value=190,this.nitroLfo=this.ctx.createOscillator(),this.nitroLfo.type="sine",this.nitroLfo.frequency.value=8,this.nitroLfoGain=this.ctx.createGain(),this.nitroLfoGain.gain.value=0,this.nitroLfo.connect(this.nitroLfoGain),this.nitroLfoGain.connect(this.nitroOsc.frequency),this.nitroFilter=this.ctx.createBiquadFilter(),this.nitroFilter.type="lowpass",this.nitroFilter.frequency.value=320,this.nitroFilter.Q.value=1,this.nitroGain=this.ctx.createGain(),this.nitroGain.gain.value=0,this.nitroOsc.connect(this.nitroFilter),this.nitroSubOsc.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.master),this.nitroOsc.start(),this.nitroSubOsc.start(),this.nitroLfo.start(),this.nitroNoise=this.ctx.createBufferSource(),this.nitroNoise.buffer=this.noiseBuffer,this.nitroNoise.loop=!0,this.nitroNoiseFilter=this.ctx.createBiquadFilter(),this.nitroNoiseFilter.type="bandpass",this.nitroNoiseFilter.frequency.value=500,this.nitroNoiseFilter.Q.value=1.1,this.nitroNoiseGain=this.ctx.createGain(),this.nitroNoiseGain.gain.value=0,this.nitroNoise.connect(this.nitroNoiseFilter),this.nitroNoiseFilter.connect(this.nitroNoiseGain),this.nitroNoiseGain.connect(this.master),this.nitroNoise.start(),this.screechNode=this.ctx.createBufferSource(),this.screechNode.buffer=this.noiseBuffer,this.screechNode.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=800,this.screechFilter.Q.value=4,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,this.screechNode.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.master),this.screechNode.start(),this.jetNoise=this.ctx.createBufferSource(),this.jetNoise.buffer=this.noiseBuffer,this.jetNoise.loop=!0,this.jetFilter=this.ctx.createBiquadFilter(),this.jetFilter.type="bandpass",this.jetFilter.frequency.value=450,this.jetFilter.Q.value=.7,this.jetGain=this.ctx.createGain(),this.jetGain.gain.value=0,this.jetNoise.connect(this.jetFilter),this.jetFilter.connect(this.jetGain),this.jetGain.connect(this.master),this.jetNoise.start(),this.heliNoise=this.ctx.createBufferSource(),this.heliNoise.buffer=this.noiseBuffer,this.heliNoise.loop=!0,this.heliFilter=this.ctx.createBiquadFilter(),this.heliFilter.type="lowpass",this.heliFilter.frequency.value=260,this.heliChopGain=this.ctx.createGain(),this.heliChopGain.gain.value=.5,this.heliLfo=this.ctx.createOscillator(),this.heliLfo.type="sine",this.heliLfo.frequency.value=11,this.heliLfoDepth=this.ctx.createGain(),this.heliLfoDepth.gain.value=.48,this.heliLfo.connect(this.heliLfoDepth),this.heliLfoDepth.connect(this.heliChopGain.gain),this.heliLfo.start(),this.heliMasterGain=this.ctx.createGain(),this.heliMasterGain.gain.value=0,this.heliNoise.connect(this.heliFilter),this.heliFilter.connect(this.heliChopGain),this.heliChopGain.connect(this.heliMasterGain),this.heliMasterGain.connect(this.master),this.heliNoise.start(),this.ready=!0}playCannonFire(e=!1){if(!this.ready)return;const t=this.ctx.currentTime,n=e?.65:.32,i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e?120:160,t),i.frequency.exponentialRampToValueAtTime(e?22:34,t+n),o.gain.setValueAtTime(e?.85:.5,t),o.gain.exponentialRampToValueAtTime(.001,t+n),i.connect(o),o.connect(this.master),i.start(t),i.stop(t+n+.02);const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e?900:1200,t),a.frequency.exponentialRampToValueAtTime(120,t+n);const l=this.ctx.createGain();l.gain.setValueAtTime(e?.65:.35,t),l.gain.exponentialRampToValueAtTime(.001,t+n),r.connect(a),a.connect(l),l.connect(this.master),r.start(t),r.stop(t+n+.02)}_playSynthStep(){if(!this.ready||!this.radioOn||!this.inCar)return;const e=this.ctx.currentTime,t=[55,55,55,55,43.65,43.65,43.65,43.65,65.41,65.41,65.41,65.41,49,49,49,49],n=[220,261.63,329.63,440,174.61,220,261.63,349.23,261.63,329.63,392,523.25,196,246.94,293.66,392],i=this.radioStep%16;this.radioStep++;const o=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(t[i],e),r.type="lowpass",r.frequency.setValueAtTime(420,e),r.frequency.exponentialRampToValueAtTime(110,e+.14),a.gain.setValueAtTime(.28,e),a.gain.exponentialRampToValueAtTime(.001,e+.15),o.connect(r),r.connect(a),a.connect(this.radioGain),o.start(e),o.stop(e+.16);const l=this.ctx.createOscillator(),c=this.ctx.createGain();if(l.type="triangle",l.frequency.setValueAtTime(n[i],e),c.gain.setValueAtTime(.14,e),c.gain.exponentialRampToValueAtTime(.001,e+.17),l.connect(c),c.connect(this.radioGain),l.start(e),l.stop(e+.18),i%4===0){const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(135,e),h.frequency.exponentialRampToValueAtTime(38,e+.11),u.gain.setValueAtTime(.35,e),u.gain.exponentialRampToValueAtTime(.001,e+.12),h.connect(u),u.connect(this.radioGain),h.start(e),h.stop(e+.13)}}setInCar(e){this.inCar=e,this._syncRadioLoop()}_syncRadioLoop(){this.radioOn&&this.inCar&&this.ready?this.radioInterval||(this._playSynthStep(),this.radioInterval=setInterval(()=>this._playSynthStep(),165)):this.radioInterval&&(clearInterval(this.radioInterval),this.radioInterval=null)}toggleRadio(){return this.ready?(this.radioOn=!this.radioOn,this._syncRadioLoop(),this.radioOn):!1}setRadioVolume(e){return this.radioVolume=Math.max(0,Math.min(1,e)),this.radioGain&&(this.radioGain.gain.value=this.radioVolume),this.radioVolume}adjustRadioVolume(e){return this.setRadioVolume(this.radioVolume+e)}async preloadBoostSample(e){if(!(!e||this.boostBuffers[e]||this.loadingUrls[e])){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t}this.loadingUrls[e]=!0;try{const t=await fetch(e);if(!t.ok)return;const n=await t.arrayBuffer();this.boostBuffers[e]=await this.ctx.decodeAudioData(n)}catch{}finally{delete this.loadingUrls[e]}}}_applyProfileCharacter(e){this.currentProfile!==e&&(this.currentProfile=e,this.engineFilter.type="lowpass",this.engineFilter.Q.value=.7,e==="tank"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="square"):e==="viper"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="triangle",this.engineFilter.Q.value=1.4):e==="volt"||e==="electric"?(this.oscCore.type="sine",this.oscHarmonic.type="sine",this.engineFilter.Q.value=2):e==="plasma"?(this.oscCore.type="triangle",this.oscHarmonic.type="sawtooth",this.engineFilter.Q.value=3.2):e==="quantum"?(this.oscCore.type="triangle",this.oscHarmonic.type="sine",this.engineFilter.Q.value=2.4):e==="hyperion"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="square",this.engineFilter.Q.value=2.8):e==="prop_plane"?(this.oscCore.type="sawtooth",this.oscHarmonic.type="triangle",this.engineFilter.Q.value=1.6):e==="valkyrie_jet"?(this.oscCore.type="triangle",this.oscHarmonic.type="sawtooth",this.engineFilter.Q.value=2.2):e==="stealth_jet"?(this.oscCore.type="sine",this.oscHarmonic.type="triangle",this.engineFilter.Q.value=3):e==="jet"||e==="heli"?(this.oscCore.type="sine",this.oscHarmonic.type="triangle"):(this.oscCore.type="triangle",this.oscHarmonic.type="sine"))}async _startBoostRoar(e){if(!e||!this.ready)return;this.boostBuffers[e]||await this.preloadBoostSample(e);const t=this.boostBuffers[e];if(!t||this.activeBoostSource)return;const n=this.ctx.currentTime,i=this.ctx.createBufferSource(),o=this.ctx.createGain();i.buffer=t,i.loop=!0,t.duration>1.2&&(i.loopStart=t.duration*.15,i.loopEnd=t.duration*.85),o.gain.setValueAtTime(.01,n),o.gain.linearRampToValueAtTime(.6,n+.12),i.connect(o),o.connect(this.master),i.start(n),i.onended=()=>{this.activeBoostSource===i&&(this.activeBoostSource=null,this.activeBoostGain=null)},this.activeBoostSource=i,this.activeBoostGain=o}_stopBoostRoar(){if(!this.activeBoostSource||!this.activeBoostGain||!this.ready)return;const e=this.ctx.currentTime,t=this.activeBoostSource,n=this.activeBoostGain;this.activeBoostSource=null,this.activeBoostGain=null,n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(1e-4,e,.08),setTimeout(()=>{try{t.stop()}catch{}},260)}updateVehicleAudio(e,t,n,i,o="v12",r=null){if(!this.ready)return;const a=this.ctx.currentTime;if(!e){this.engineGain.gain.setTargetAtTime(0,a,.12),this.screechGain.gain.setTargetAtTime(0,a,.08),this.jetGain.gain.setTargetAtTime(0,a,.1),this.heliMasterGain.gain.setTargetAtTime(0,a,.1),this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1);return}this._applyProfileCharacter(o);const l=Math.min(1,Math.max(0,t));if(o==="prop_plane"||o==="jet"||o==="valkyrie_jet"||o==="stealth_jet"){if(this.heliMasterGain.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1),o==="prop_plane"){const _=54+l*68+(n?34:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*1.5,a,.08),this.engineFilter.frequency.setTargetAtTime(n?460:210+l*160,a,.08),this.engineGain.gain.setTargetAtTime(.09+l*.08,a,.08),this.jetFilter.frequency.setTargetAtTime(n?420:190+l*160,a,.08),this.jetGain.gain.setTargetAtTime(.1+l*.18+(n?.24:0),a,.08),n?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="triangle",this.nitroOsc.frequency.setTargetAtTime(112+l*55,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(56+l*28,a,.08),this.nitroLfo.frequency.setTargetAtTime(24,a,.08),this.nitroLfoGain.gain.setTargetAtTime(14,a,.08),this.nitroFilter.frequency.setTargetAtTime(420,a,.08),this.nitroGain.gain.setTargetAtTime(.16,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.18,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}else if(o==="valkyrie_jet"){const _=115+l*145+(n?75:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*1.498,a,.08),this.engineFilter.frequency.setTargetAtTime(n?840:390+l*220,a,.08),this.engineGain.gain.setTargetAtTime(.07+l*.07,a,.08),this.jetFilter.frequency.setTargetAtTime(n?760:280+l*320,a,.08),this.jetGain.gain.setTargetAtTime(.14+l*.26+(n?.36:0),a,.08),n?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="square",this.nitroOsc.frequency.setTargetAtTime(92+l*78,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(46+l*39,a,.08),this.nitroLfo.frequency.setTargetAtTime(16,a,.08),this.nitroLfoGain.gain.setTargetAtTime(10,a,.08),this.nitroFilter.frequency.setTargetAtTime(360,a,.08),this.nitroGain.gain.setTargetAtTime(.18,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(640,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.28,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}else if(o==="stealth_jet"){const _=190+l*210+(n?130:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*2.5,a,.08),this.engineFilter.frequency.setTargetAtTime(n?1350:620+l*340,a,.08),this.engineGain.gain.setTargetAtTime(.06+l*.06,a,.08),this.jetFilter.frequency.setTargetAtTime(n?1150:440+l*420,a,.08),this.jetGain.gain.setTargetAtTime(.12+l*.24+(n?.34:0),a,.08),n?(this.nitroOsc.type="sine",this.nitroSubOsc.type="sawtooth",this.nitroOsc.frequency.setTargetAtTime(340+l*280,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(68+l*52,a,.08),this.nitroLfo.frequency.setTargetAtTime(9,a,.08),this.nitroLfoGain.gain.setTargetAtTime(22,a,.08),this.nitroFilter.frequency.setTargetAtTime(1100,a,.08),this.nitroGain.gain.setTargetAtTime(.17,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(1250,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.24,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}else{const _=145+l*165+(n?95:0);this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*2.02,a,.08),this.engineFilter.frequency.setTargetAtTime(n?980:480,a,.08),this.engineGain.gain.setTargetAtTime(.06+l*.06,a,.08),this.jetFilter.frequency.setTargetAtTime(n?920:330+l*360,a,.08),this.jetGain.gain.setTargetAtTime(.13+l*.25+(n?.35:0),a,.08),n?(this.nitroOsc.type="triangle",this.nitroSubOsc.type="sine",this.nitroOsc.frequency.setTargetAtTime(240+l*180,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(120+l*90,a,.08),this.nitroLfo.frequency.setTargetAtTime(12,a,.08),this.nitroLfoGain.gain.setTargetAtTime(16,a,.08),this.nitroFilter.frequency.setTargetAtTime(780,a,.08),this.nitroGain.gain.setTargetAtTime(.15,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(.2,a,.08)):(this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08))}return}if(o==="heli"){this.jetGain.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.08),this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1),this.oscCore.frequency.setTargetAtTime(68+l*24+(n?18:0),a,.08),this.oscHarmonic.frequency.setTargetAtTime(136+l*48,a,.08),this.engineFilter.frequency.setTargetAtTime(240,a,.08),this.engineGain.gain.setTargetAtTime(.08,a,.08),this.heliLfo.frequency.setTargetAtTime(11+l*4.5+(n?3.5:0),a,.1),this.heliFilter.frequency.setTargetAtTime(n?380:240+l*80,a,.1),this.heliMasterGain.gain.setTargetAtTime(.45+l*.2+(n?.2:0),a,.08);return}if(o==="tank"){this.jetGain.gain.setTargetAtTime(0,a,.08),this.heliMasterGain.gain.setTargetAtTime(0,a,.08),this.screechGain.gain.setTargetAtTime(0,a,.08),this.nitroGain.gain.setTargetAtTime(0,a,.08),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.08),this.nitroLfoGain.gain.setTargetAtTime(0,a,.08),this.wasBoosting&&(this._stopBoostRoar(),this.wasBoosting=!1);const _=26+l*32;this.oscCore.frequency.setTargetAtTime(_,a,.08),this.oscHarmonic.frequency.setTargetAtTime(_*1.5,a,.08),this.engineFilter.frequency.setTargetAtTime(125+l*110,a,.08),this.engineGain.gain.setTargetAtTime(.18+l*.12,a,.08);return}this.jetGain.gain.setTargetAtTime(0,a,.08),this.heliMasterGain.gain.setTargetAtTime(0,a,.08);let c=40+l*52,h=1.5,u=140+l*140,d=.055+l*.035;o==="viper"?(c=38+l*66,h=1.25,u=155+l*230,d=.052+l*.038):o==="volt"||o==="electric"?(c=85+l*175,h=2.5,u=260+l*440,d=.036+l*.026):o==="plasma"?(c=62+l*88,h=2.01,u=210+l*320,d=.044+l*.032):o==="quantum"?(c=104+l*110,h=1.498,u=280+l*360,d=.042+l*.028):o==="hyperion"&&(c=31+l*46,h=.5,u=115+l*195,d=.062+l*.038),this.oscCore.frequency.setTargetAtTime(c,a,.09),this.oscHarmonic.frequency.setTargetAtTime(c*h,a,.09),this.engineFilter.frequency.setTargetAtTime(u,a,.09);const f=!!(r&&this.boostBuffers[r]),p=n&&f?.008:d;this.engineGain.gain.setTargetAtTime(p,a,.09),n&&!f?o==="viper"?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="square",this.nitroOsc.frequency.setTargetAtTime(84+l*96,a,.08),this.nitroSubOsc.frequency.setTargetAtTime(42+l*48,a,.08),this.nitroLfo.frequency.setTargetAtTime(18,a,.1),this.nitroLfoGain.gain.setTargetAtTime(6,a,.1),this.nitroFilter.frequency.setTargetAtTime(340+l*320,a,.09),this.nitroFilter.Q.value=1.5,this.nitroGain.gain.setTargetAtTime(.18,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(520+l*420,a,.09),this.nitroNoiseFilter.Q.value=1.2,this.nitroNoiseGain.gain.setTargetAtTime(.24,a,.08)):o==="volt"||o==="electric"?(this.nitroOsc.type="sine",this.nitroSubOsc.type="triangle",this.nitroOsc.frequency.setTargetAtTime(280+l*360,a,.09),this.nitroSubOsc.frequency.setTargetAtTime(560+l*520,a,.09),this.nitroLfo.frequency.setTargetAtTime(4,a,.1),this.nitroLfoGain.gain.setTargetAtTime(12,a,.1),this.nitroFilter.frequency.setTargetAtTime(980+l*680,a,.09),this.nitroFilter.Q.value=2.4,this.nitroGain.gain.setTargetAtTime(.13,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(1400+l*700,a,.09),this.nitroNoiseFilter.Q.value=2.2,this.nitroNoiseGain.gain.setTargetAtTime(.16,a,.09)):o==="plasma"?(this.nitroOsc.type="triangle",this.nitroSubOsc.type="sawtooth",this.nitroOsc.frequency.setTargetAtTime(155+l*190,a,.09),this.nitroSubOsc.frequency.setTargetAtTime(310+l*380,a,.09),this.nitroLfo.frequency.setTargetAtTime(14,a,.08),this.nitroLfoGain.gain.setTargetAtTime(26,a,.08),this.nitroFilter.frequency.setTargetAtTime(640+l*480,a,.09),this.nitroFilter.Q.value=3.5,this.nitroGain.gain.setTargetAtTime(.16,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(920+l*520,a,.09),this.nitroNoiseFilter.Q.value=1.8,this.nitroNoiseGain.gain.setTargetAtTime(.18,a,.09)):o==="quantum"?(this.nitroOsc.type="sine",this.nitroSubOsc.type="sine",this.nitroOsc.frequency.setTargetAtTime(220+l*210,a,.1),this.nitroSubOsc.frequency.setTargetAtTime((220+l*210)*1.498,a,.1),this.nitroLfo.frequency.setTargetAtTime(7.5,a,.1),this.nitroLfoGain.gain.setTargetAtTime(18,a,.1),this.nitroFilter.frequency.setTargetAtTime(860+l*540,a,.1),this.nitroFilter.Q.value=2.2,this.nitroGain.gain.setTargetAtTime(.15,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(1180+l*580,a,.1),this.nitroNoiseGain.gain.setTargetAtTime(.15,a,.09)):o==="hyperion"?(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="sawtooth",this.nitroOsc.frequency.setTargetAtTime(64+l*88,a,.09),this.nitroSubOsc.frequency.setTargetAtTime(32+l*44,a,.09),this.nitroLfo.frequency.setTargetAtTime(11,a,.1),this.nitroLfoGain.gain.setTargetAtTime(9,a,.1),this.nitroFilter.frequency.setTargetAtTime(280+l*260,a,.09),this.nitroFilter.Q.value=2.6,this.nitroGain.gain.setTargetAtTime(.2,a,.08),this.nitroNoiseFilter.frequency.setTargetAtTime(360+l*320,a,.09),this.nitroNoiseFilter.Q.value=.85,this.nitroNoiseGain.gain.setTargetAtTime(.28,a,.08)):(this.nitroOsc.type="sawtooth",this.nitroSubOsc.type="triangle",this.nitroOsc.frequency.setTargetAtTime(72+l*68,a,.1),this.nitroSubOsc.frequency.setTargetAtTime(144+l*136,a,.1),this.nitroLfoGain.gain.setTargetAtTime(0,a,.1),this.nitroFilter.frequency.setTargetAtTime(260+l*180,a,.1),this.nitroFilter.Q.value=1,this.nitroGain.gain.setTargetAtTime(.16,a,.09),this.nitroNoiseFilter.frequency.setTargetAtTime(380+l*280,a,.1),this.nitroNoiseGain.gain.setTargetAtTime(.22,a,.09)):(this.nitroGain.gain.setTargetAtTime(0,a,.09),this.nitroNoiseGain.gain.setTargetAtTime(0,a,.09),this.nitroLfoGain.gain.setTargetAtTime(0,a,.09)),n&&f&&!this.wasBoosting?this._startBoostRoar(r):(!n||!f)&&this.wasBoosting&&this._stopBoostRoar(),this.wasBoosting=n&&f,this.screechGain.gain.setTargetAtTime(Math.min(.08,i*.1),a,.06)}updateFootsteps(e,t,n){if(!this.ready||!t){this.footstepTimer=.1;return}if(this.footstepTimer-=e,this.footstepTimer<=0){this.footstepTimer=n?.27:.44;const i=this.ctx.currentTime,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(110+Math.random()*20,i),o.frequency.exponentialRampToValueAtTime(38,i+.07),r.gain.setValueAtTime(n?.12:.07,i),r.gain.exponentialRampToValueAtTime(.001,i+.08),o.connect(r),r.connect(this.master),o.start(i),o.stop(i+.08)}}playDoorChime(){if(!this.ready)return;const e=this.ctx.currentTime;[480,720].forEach((t,n)=>{const i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(t,e+n*.07),o.gain.setValueAtTime(.12,e+n*.07),o.gain.exponentialRampToValueAtTime(.001,e+n*.07+.16),i.connect(o),o.connect(this.master),i.start(e+n*.07),i.stop(e+n*.07+.17)})}playHorn(){if(!this.ready)return;const e=this.ctx.currentTime;[311.13,392].forEach(t=>{const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(t,e),i.gain.setValueAtTime(.12,e),i.gain.exponentialRampToValueAtTime(.001,e+.35),n.connect(i),i.connect(this.master),n.start(e),n.stop(e+.36)})}}class oc extends P{constructor(){const e=oc.SkyShader,t=new Fs({name:e.name,uniforms:dm.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:$n,depthWrite:!1});super(new Y(1,1,1),t),this.isSky=!0}}oc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new E},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};const Im=new ca,Lm=new ha;Lm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Im.setDRACOLoader(Lm);function hp(s=!1){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle=s?"#060a14":"#151922",t.fillRect(0,0,512,512);for(let i=0;i<2400;i++){const o=s?14+i%14:26+i%18;t.fillStyle=`rgb(${o},${o+3},${o+7})`,t.fillRect(i*73%512,i*137%512,2,2)}t.fillStyle=s?"#00f0ff":"#ffffff",t.fillRect(10,0,10,512),t.fillRect(492,0,10,512),t.fillStyle=s?"#e879f9":"#fbbf24",t.fillRect(245,0,8,512),t.fillRect(259,0,8,512),t.fillStyle=s?"#38bdf8":"#f8fafc";for(let i=10;i<512;i+=64)t.fillRect(128,i,8,42),t.fillRect(376,i,8,42);const n=new Jt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,36),n.colorSpace=ft,n}function dp(s=!1){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle=s?"#070c18":"#1a202c",t.fillRect(0,0,256,256);for(let i=0;i<900;i++){const o=s?14+i%12:30+i%16;t.fillStyle=`rgb(${o},${o+2},${o+6})`,t.fillRect(i*53%256,i*97%256,2,2)}t.fillStyle=s?"#00f0ff":"#f1f5f9",t.fillRect(8,0,7,256),t.fillRect(241,0,7,256),t.fillStyle=s?"#e879f9":"#facc15";for(let i=8;i<256;i+=44)t.fillRect(124,i,8,28);const n=new Jt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,54),n.colorSpace=ft,n}function ob(){const s=document.createElement("canvas");s.width=512,s.height=256;const e=s.getContext("2d");e.fillStyle="#080c16",e.fillRect(0,0,512,256);for(let n=0;n<1600;n++){const i=14+n%14;e.fillStyle=`rgb(${i},${i+3},${i+8})`,e.fillRect(n*67%512,n*131%256,2,2)}for(let n=0;n<256;n+=32)e.fillStyle=n/32%2===0?"#00f0ff":"#f8fafc",e.fillRect(0,n,16,32),e.fillStyle=n/32%2===0?"#ff2a85":"#f8fafc",e.fillRect(496,n,16,32);e.fillStyle="rgba(226, 232, 240, 0.35)";for(let n=12;n<256;n+=48)e.fillRect(136,n,5,28),e.fillRect(253,n,6,28),e.fillRect(371,n,5,28);const t=new Jt(s);return t.wrapS=t.wrapT=un,t.repeat.set(1,76),t.colorSpace=ft,t}function up(s=!1){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle=s?"#0f172a":"#2b3340",t.fillRect(0,0,128,128),t.strokeStyle=s?"rgba(56, 189, 248, 0.22)":"rgba(15, 23, 42, 0.45)",t.lineWidth=1.5;for(let i=0;i<128;i+=16){t.beginPath(),t.moveTo(0,i),t.lineTo(128,i),t.stroke();const o=i/16%2===0?0:16;for(let r=o;r<128;r+=32)t.beginPath(),t.moveTo(r,i),t.lineTo(r,i+16),t.stroke()}t.fillStyle=s?"#00f0ff":"#cbd5e1",t.fillRect(4,0,4,128),t.fillRect(120,0,4,128);const n=new Jt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,6),n.colorSpace=ft,n}function rb(){const s=document.createElement("canvas");s.width=256,s.height=64;const e=s.getContext("2d");e.clearRect(0,0,256,64),e.fillStyle="rgba(255, 255, 255, 0.92)";for(let n=16;n<240;n+=28)e.fillRect(n,6,15,52);const t=new Jt(s);return t.colorSpace=ft,t}function Fr(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#1f2937",e.fillRect(0,0,256,256);for(let n=0;n<1200;n++){const i=28+n%16;e.fillStyle=`rgb(${i},${i+5},${i+12})`,e.fillRect(n*61%256,n*113%256,2,2)}e.strokeStyle="rgba(148, 163, 184, 0.16)",e.lineWidth=2,e.strokeRect(2,2,252,252),e.beginPath(),e.moveTo(128,0),e.lineTo(128,256),e.moveTo(0,128),e.lineTo(256,128),e.stroke();const t=new Jt(s);return t.wrapS=t.wrapT=un,t.repeat.set(9,9),t.colorSpace=ft,t}function bl(s,e){const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,128);for(let o=0;o<256;o+=16)n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(o,0,5,128),n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(o+5,0,3,128);n.fillStyle=e,n.fillRect(0,96,256,14),n.strokeStyle="#0f172a",n.lineWidth=6,n.strokeRect(3,3,250,122);const i=new Jt(t);return i.colorSpace=ft,i}function rc(s="#94a3b8",e="rgba(148, 163, 184, 0.14)"){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,128,128),n.strokeStyle=s,n.lineWidth=10,n.strokeRect(5,5,118,118);const i=new Jt(t);return i.colorSpace=ft,i}function ab(s="#00f0ff"){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,256),t.fillStyle="rgba(15, 23, 42, 0.45)";for(let i=0;i<256;i+=16)t.fillRect(0,i,256,5);t.fillStyle=s,t.fillRect(10,0,10,256),t.fillRect(236,0,10,256),t.strokeStyle="#facc15",t.lineWidth=18,t.lineCap="round",t.lineJoin="round",[92,200].forEach(i=>{t.beginPath(),t.moveTo(64,i+36),t.lineTo(128,i-26),t.lineTo(192,i+36),t.stroke()});const n=new Jt(e);return n.wrapS=n.wrapT=un,n.repeat.set(1,3),n.colorSpace=ft,n}function lb(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#0f172a",e.fillRect(0,0,128,128),e.fillStyle="#facc15";for(let n=-128;n<256;n+=32)e.beginPath(),e.moveTo(n,0),e.lineTo(n+16,0),e.lineTo(n-112,128),e.lineTo(n-128,128),e.closePath(),e.fill();const t=new Jt(s);return t.wrapS=t.wrapT=un,t.colorSpace=ft,t}function cb(){const s=document.createElement("canvas");s.width=256,s.height=32;const e=s.getContext("2d");for(let n=0;n<256;n+=32)e.fillStyle=n/32%2===0?"#ef4444":"#f8fafc",e.fillRect(n,0,32,32);const t=new Jt(s);return t.colorSpace=ft,t}function Nm(s){const e=document.createElement("canvas");e.width=256,e.height=128;const t=e.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,128),t.fillStyle="#0f172a";for(let i=8;i<256;i+=24)t.fillRect(i,12,12,104);t.fillStyle=s,t.fillRect(0,0,256,12),t.fillRect(0,118,256,10);const n=new Jt(e);return n.wrapS=n.wrapT=un,n.repeat.set(7,1),n.colorSpace=ft,n}function ws(s,e,t,n=0){const i=document.createElement("canvas");i.width=256,i.height=512;const o=i.getContext("2d");if(o.fillStyle=s,o.fillRect(0,0,256,512),n===1)for(let a=14;a<500;a+=26)o.fillStyle=Math.random()>.42?e:t,o.fillRect(6,a,244,14);else if(n===2)for(let a=12;a<244;a+=38){o.fillStyle="rgba(15, 23, 42, 0.55)",o.fillRect(a,0,24,512);for(let l=12;l<500;l+=18)o.fillStyle=Math.random()>.5?t:e,o.fillRect(a+4,l,16,10)}else for(let a=12;a<500;a+=20)for(let l=8;l<248;l+=32){const c=Math.random();o.fillStyle=c>.58?t:c>.25?e:"#0f172a",o.fillRect(l,a,20,10)}const r=new Jt(i);return r.wrapS=r.wrapT=un,r.colorSpace=ft,r}function Wr(s,e,t,n,i){const o=document.createElement("canvas");o.width=768,o.height=256;const r=o.getContext("2d"),a=r.createLinearGradient(0,0,768,256);a.addColorStop(0,t),a.addColorStop(1,n),r.fillStyle=a,r.fillRect(0,0,768,256),r.strokeStyle=i,r.lineWidth=10,r.strokeRect(10,10,748,236),r.textAlign="center";let l=52;for(r.font=`bold ${l}px sans-serif`;r.measureText(s).width>690&&l>24;)l-=2,r.font=`bold ${l}px sans-serif`;r.fillStyle="#ffffff",r.fillText(s,384,118);let c=28;for(r.font=`bold ${c}px monospace`;r.measureText(e).width>690&&c>16;)c-=2,r.font=`bold ${c}px monospace`;r.fillStyle=i,r.fillText(e,384,182);const h=new Jt(o);return h.colorSpace=ft,h}function zn(s,e,t,n,i,o,r){const a=new at,l=Wr(t,n,i,o,r),c=new he({map:l,side:gi}),h=new he({color:988970}),u=new P(new Y(s+.3,e+.3,.24),h),d=new P(new Ft(s,e),c);d.position.z=.14;const f=new P(new Ft(s,e),c);return f.position.z=-.14,f.rotation.y=Math.PI,a.add(u,d,f),a}function hb(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#0f172a",e.beginPath(),e.arc(128,128,124,0,Math.PI*2),e.fill(),e.strokeStyle="#ffbe0b",e.lineWidth=12,e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.stroke(),e.strokeStyle="#00f0ff",e.lineWidth=5,e.beginPath(),e.arc(128,128,94,0,Math.PI*2),e.stroke(),e.fillStyle="#f8fafc",e.fillRect(82,68,22,120),e.fillRect(152,68,22,120),e.fillRect(82,117,92,22);const t=new Jt(s);return t.colorSpace=ft,t}function db(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="rgba(34, 197, 94, 0.24)",e.fillRect(0,0,128,128),e.fillStyle="#22c55e",e.fillRect(4,0,12,128),e.fillRect(112,0,12,128),e.strokeStyle="#bef264",e.lineWidth=18,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(26,86),e.lineTo(64,36),e.lineTo(102,86),e.stroke();const t=new Jt(s);return t.wrapS=t.wrapT=un,t.colorSpace=ft,t}function ub(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(255, 255, 255, 0.9)"),t.addColorStop(.45,"rgba(255, 255, 255, 0.3)"),t.addColorStop(1,"rgba(255, 255, 255, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Jt(s)}function fb(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),t=["#fde68a","#f59e0b","#fcd34d","#d97706","#fef3c7","#b45309","#fde047","#ea580c"];for(let i=0;i<256;i+=8)e.fillStyle=t[i/8%t.length],e.fillRect(0,i,256,8);const n=new Jt(s);return n.colorSpace=ft,n}function pb(){const s=document.createElement("canvas");s.width=256,s.height=32;const e=s.getContext("2d");for(let n=0;n<256;n++){const i=n/256,r=i>.56&&i<.63||i>.82&&i<.86?.08:.45+.45*Math.sin(i*48);e.fillStyle=`rgba(254, 240, 138, ${r.toFixed(2)})`,e.fillRect(n,0,1,32)}const t=new Jt(s);return t.colorSpace=ft,t}function mb(){const s=document.createElement("canvas");s.width=256,s.height=32;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255, 255, 255, 0.98)"),t.addColorStop(.22,"rgba(253, 224, 71, 0.92)"),t.addColorStop(.55,"rgba(249, 115, 22, 0.72)"),t.addColorStop(.85,"rgba(225, 29, 72, 0.35)"),t.addColorStop(1,"rgba(56, 189, 248, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,32);const n=new Jt(s);return n.colorSpace=ft,n}function gb(){const e=new Float32Array(2700);for(let n=0;n<900;n++){const i=1e3+Math.random()*350,o=Math.random()*Math.PI*2,r=Math.acos(Math.random());e[n*3]=i*Math.sin(r)*Math.cos(o),e[n*3+1]=i*Math.cos(r)+40,e[n*3+2]=i*Math.sin(r)*Math.sin(o)}const t=new $t;return t.setAttribute("position",new En(e,3)),new Xd(t,new ec({color:14742270,size:4.5,fog:!1}))}function fp(s,e,t,n,i){const o=new Float32Array(s*3);for(let l=0;l<s;l++)o[l*3]=(Math.random()-.5)*n,o[l*3+1]=Math.random()*i,o[l*3+2]=(Math.random()-.5)*n;const r=new $t;r.setAttribute("position",new En(o,3));const a=new Xd(r,new ec({color:e,size:t,transparent:!0,opacity:.85}));return a.visible=!1,{pts:a,spread:n,height:i}}function pp(s,e,t,n=.08){const i=[],o=[],r=[],a=new E(0,1,0);for(let c=0;c<=t;c++){const h=c%t/t,u=s.getPointAt(h),d=s.getTangentAt(h).normalize(),f=new E().crossVectors(d,a).normalize(),p=u.clone().addScaledVector(f,-e/2),_=u.clone().addScaledVector(f,e/2);i.push(p.x,n,p.z),i.push(_.x,n,_.z);const m=c/t*44;if(o.push(0,m,1,m),c<t){const g=c*2,M=c*2+1,T=(c+1)*2,x=(c+1)*2+1;r.push(g,M,T,M,x,T)}}const l=new $t;return l.setAttribute("position",new Nt(i,3)),l.setAttribute("uv",new Nt(o,2)),l.setIndex(r),l.computeVertexNormals(),l}function mp(s,e,t,n,i=.14){const o=[],r=[],a=new E(0,1,0),l=.42;function c(u){const d=o.length/3;for(let f=0;f<=n;f++){const p=f/n,_=s.getPointAt(p),m=s.getTangentAt(p).normalize(),g=new E().crossVectors(m,a).normalize(),M=u*(e-l*.5),T=u*(e+l*.5),x=_.x+g.x*M,I=_.z+g.z*M,b=_.x+g.x*T,v=_.z+g.z*T;if(o.push(x,i,I,x,i+t,I,b,i+t,v,b,i,v),f<n){const y=d+f*4,L=d+(f+1)*4;r.push(y+0,y+1,L+0,y+1,L+1,L+0),r.push(y+1,y+2,L+1,y+2,L+2,L+1),r.push(y+2,y+3,L+2,y+3,L+3,L+2)}}}c(-1),c(1);const h=new $t;return h.setAttribute("position",new Nt(o,3)),h.setIndex(r),h.computeVertexNormals(),h}function Tl(s,e,t,n,i,o=.08,r=null){const a=[],l=[],c=new E(0,1,0),h=t/2;for(let d=0;d<=i;d++){const f=d%i/i,p=s.getPointAt(f),_=s.getTangentAt(f).normalize(),m=new E().crossVectors(_,c).normalize(),g=e-h,M=e+h,T=p.x+m.x*g,x=p.z+m.z*g,I=p.x+m.x*M,b=p.z+m.z*M;if(a.push(T,o,x,T,o+n,x,I,o+n,b,I,o,b),d<i){const v=p.x+m.x*e,y=p.z+m.z*e;if(r&&r(v,y,f))continue;const L=d*4,O=(d+1)*4;l.push(L+0,L+1,O+0,L+1,O+1,O+0),l.push(L+1,L+2,O+1,L+2,O+2,O+1),l.push(L+2,L+3,O+2,L+3,O+3,O+2)}}const u=new $t;return u.setAttribute("position",new Nt(a,3)),u.setIndex(l),u.computeVertexNormals(),u}const xb=new he({map:rc("#22c55e","rgba(34, 197, 94, 0.42)"),transparent:!0,side:gt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),_b=new he({map:rc("#10b981","rgba(16, 185, 129, 0.16)"),transparent:!0,side:gt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),vb=new he({map:rc("#00f0ff","rgba(0, 240, 255, 0.18)"),transparent:!0,side:gt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});function Oo(s,e=12.4,t=8.6,n=!0){const i=s===61695?vb:n?xb:_b,o=new P(new Ft(e,t),i);return o.rotation.x=-Math.PI/2,o}function Mb(){const s=[],e=[],t=[],n=[],i=[],o=[];let r=null,a=null,l=null,c=null;const h=[{name:"Quantum Eclipse",carType:"car5"},{name:"Nova Hyperion",carType:"car6"},{name:"Plasma Phantom",carType:"car4"},{name:"Cyber Volt X",carType:"hyper"},{name:"Lamborghini Aventador SVJ",carType:"lambo"},{name:"Apex Viper GT",carType:"car2"}],u=new vt().makeScale(0,0,0);return{parkedCars:s,addParkedCar(d,f,p,_,m,g){const M=s.length,T=h[M%h.length];s.push({x:d,y:f,z:p,rotY:_,colorHex:m,collider:g,name:T.name,carType:T.carType,idx:M,wheelBase:M*4,isStolen:!1})},stealParkedCar(d){if(!(!d||d.isStolen)&&(d.isStolen=!0,d.collider&&(d.collider.minX=d.collider.maxX=d.collider.minZ=d.collider.maxZ=99999),r&&(r.setMatrixAt(d.idx,u),r.instanceMatrix.needsUpdate=!0),a&&(a.setMatrixAt(d.idx,u),a.instanceMatrix.needsUpdate=!0),l&&(l.setMatrixAt(d.idx,u),l.instanceMatrix.needsUpdate=!0),c)){for(let f=0;f<4;f++)c.setMatrixAt(d.wheelBase+f,u);c.instanceMatrix.needsUpdate=!0}},addSlotPad:(d,f,p,_,m)=>e.push({x:d,y:f,z:p,w:_,d:m}),addPillar:(d,f,p)=>t.push({x:d,h:f,z:p}),addHazard:(d,f)=>n.push({x:d,z:f}),addLed:(d,f,p)=>i.push({x:d,y:f,z:p}),addGlowPool:(d,f,p)=>o.push({x:d,y:f,z:p}),flush(d,f){const p=new cn,_=new dt;if(s.length>0){const g=new Y(2.8160000000000003,.6656000000000001,6.144),M=new Y(1.55*1.28,.42*1.28,2*1.28),T=new Y(2.28*1.28,.09*1.28,.44*1.28),x=new et(.38*1.28,.38*1.28,.32*1.28,8);x.rotateZ(Math.PI/2);const I=new ve({color:16777215,roughness:.22,metalness:.72}),b=new ve({color:988970,roughness:.1,metalness:.9}),v=new ve({color:1120295,roughness:.45,metalness:.5}),y=new ve({color:724761,roughness:.8});r=new Gt(g,I,s.length),a=new Gt(M,b,s.length),l=new Gt(T,v,s.length),c=new Gt(x,y,s.length*4);const L=[[-1.08*1.28,.38*1.28,1.5*1.28],[1.08*1.28,.38*1.28,1.5*1.28],[-1.1*1.28,.38*1.28,-1.45*1.28],[1.1*1.28,.38*1.28,-1.45*1.28]];let O=0;s.forEach((B,H)=>{const J=Math.sin(B.rotY),k=Math.cos(B.rotY);p.scale.set(1,1,1),p.rotation.set(0,B.rotY,0),p.position.set(B.x,B.y+.56*1.28,B.z),p.updateMatrix(),r.setMatrixAt(H,p.matrix),r.setColorAt(H,_.setHex(B.colorHex)),p.position.set(B.x,B.y+.98*1.28,B.z),p.updateMatrix(),a.setMatrixAt(H,p.matrix);const ne=-2.18*1.28;p.position.set(B.x+ne*J,B.y+1.15*1.28,B.z+ne*k),p.updateMatrix(),l.setMatrixAt(H,p.matrix);for(const[re,j,we]of L)p.position.set(B.x+re*k+we*J,B.y+j,B.z-re*J+we*k),p.updateMatrix(),c.setMatrixAt(O++,p.matrix)}),r.instanceColor.needsUpdate=!0,[r,a,l,c].forEach(B=>{B.instanceMatrix.needsUpdate=!0,d.add(B)})}if(e.length>0){const m=new Ft(1,1);m.rotateX(-Math.PI/2);const g=new he({map:rc("#94a3b8","rgba(148, 163, 184, 0.12)"),transparent:!0,side:gt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),M=new Gt(m,g,e.length);e.forEach((T,x)=>{p.position.set(T.x,T.y,T.z),p.rotation.set(0,0,0),p.scale.set(T.w,1,T.d),p.updateMatrix(),M.setMatrixAt(x,p.matrix)}),M.instanceMatrix.needsUpdate=!0,d.add(M)}if(t.length>0){const m=new Gt(new Y(1.7,1,1.7),f.pillarMat,t.length);t.forEach((g,M)=>{p.position.set(g.x,g.h/2,g.z),p.rotation.set(0,0,0),p.scale.set(1,g.h,1),p.updateMatrix(),m.setMatrixAt(M,p.matrix)}),m.instanceMatrix.needsUpdate=!0,d.add(m)}if(n.length>0){const m=new Gt(new Y(1.9,2.4,1.9),f.hazardMat,n.length);n.forEach((g,M)=>{p.position.set(g.x,1.2,g.z),p.rotation.set(0,0,0),p.scale.set(1,1,1),p.updateMatrix(),m.setMatrixAt(M,p.matrix)}),m.instanceMatrix.needsUpdate=!0,d.add(m)}if(i.length>0){const m=new Gt(new Y(2.4,.35,11),f.ledHousingMat,i.length),g=new Gt(new Y(1.8,.16,10.4),f.ledStripMat,i.length);i.forEach((M,T)=>{p.rotation.set(0,0,0),p.scale.set(1,1,1),p.position.set(M.x,M.y-.85,M.z),p.updateMatrix(),m.setMatrixAt(T,p.matrix),p.position.set(M.x,M.y-1.05,M.z),p.updateMatrix(),g.setMatrixAt(T,p.matrix)}),m.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,d.add(m,g)}if(o.length>0){const m=new Ft(22,22);m.rotateX(-Math.PI/2);const g=new Gt(m,f.glowPoolMat,o.length);o.forEach((M,T)=>{p.position.set(M.x,M.y,M.z),p.rotation.set(0,0,0),p.scale.set(1,1,1),p.updateMatrix(),g.setMatrixAt(T,p.matrix)}),g.instanceMatrix.needsUpdate=!0,d.add(g)}}}}function Eh(s,e,t,n,i,o,r,a,l){const{cx:c,cz:h,floors:u,targetFloor:d,accentHexStr:f,trimColor:p,mapColor:_,mapLabel:m,openSide:g,bannerTitle:M,bannerSub:T}=r,x=84,I=84,b=12.5,v=1.6,y=x/2,L=I/2,O=x-v*2-.08,B=x-.48,{deckMat:H,hazardMat:J,barrierMat:k}=a,ne=new ve({map:Nm(f),roughness:.4,metalness:.45}),re=new he({color:p}),j=ab(f),we=new ve({map:j,roughness:.48,metalness:.25}),ce=[15680580,440020,16096779,11032055,16317180,2278750,15485081,3900150];i.push({minX:c-y-3,maxX:c+y+3,minZ:h-L-3,maxZ:h+L+3,floors:u,floorH:b});const fe=new P(new Ft(x-.2,I-.2),H);fe.rotation.x=-Math.PI/2,fe.position.set(c,.13,h),fe.receiveShadow=!0,s.add(fe);const ye=u*b;e.push({shape:"box",minX:c-y,maxX:c-y+v,minZ:h-L,maxZ:h+L,minY:0,maxY:ye+4}),e.push({shape:"box",minX:c+y-v,maxX:c+y,minZ:h-L,maxZ:h+L,minY:0,maxY:ye+4}),g!=="north"&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h-L,maxZ:h-L+v,minY:0,maxY:ye+4}),g!=="south"&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h+L-v,maxZ:h+L,minY:0,maxY:ye+4});const Ve=g==="north"?h-L+v/2:h+L-v/2;[{minX:c-23,maxX:c+7},{minX:c+27,maxX:c+y-v-.06}].forEach(W=>{const te=W.maxX-W.minX,F=(W.minX+W.maxX)/2,We=new P(new Y(te,2.6,v),ne);We.position.set(F,1.3,Ve);const ze=new P(new Y(te-.08,.38,.4),re);ze.position.set(F,2.8,g==="north"?h-L:h+L),s.add(We,ze),e.push({shape:"box",minX:W.minX,maxX:W.maxX,minZ:Ve-v/2,maxZ:Ve+v/2,minY:0,maxY:4.5})});const ue=c-32,Pe=c-16,Ue=13,Ge=g==="south"?h+22:h-22,Ee=g==="south"?h-22:h+22,it=Ee,zt=Ge,Ke=44,St=[];for(let W=-36;W<=36;W+=18)St.push([c-y+v+1.15,h+W]),St.push([c+y-v-1.15,h+W]);[-20,0,20].forEach(W=>{g!=="north"&&St.push([c+W,h-L+v+1.15]),g!=="south"&&St.push([c+W,h+L-v-1.15])}),St.forEach(([W,te])=>{l.addPillar(W,ye,te),l.addHazard(W,te)});for(let W=0;W<u;W++){const te=W*b,F=2.6,We=te+F/2,ze=new P(new Y(v,F,I),ne);ze.position.set(c-y+v/2,We,h);const st=new P(new Y(v,F,I),ne);if(st.position.set(c+y-v/2,We,h),s.add(ze,st),g!=="north"||W>0){const Ie=new P(new Y(O,F,v),ne);Ie.position.set(c,We,h-L+v/2),s.add(Ie),g==="north"&&W>0&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h-L,maxZ:h-L+v,minY:te-.5,maxY:te+4.5})}if(g!=="south"||W>0){const Ie=new P(new Y(O,F,v),ne);Ie.position.set(c,We,h+L-v/2),s.add(Ie),g==="south"&&W>0&&e.push({shape:"box",minX:c-y,maxX:c+y,minZ:h+L-v,maxZ:h+L,minY:te-.5,maxY:te+4.5})}const _e=te+F+.2,ot=new P(new Y(.4,.38,I+.4),re);ot.position.set(c-y,_e,h);const q=new P(new Y(.4,.38,I+.4),re);if(q.position.set(c+y,_e,h),s.add(ot,q),g!=="north"||W>0){const Ie=new P(new Y(B,.38,.4),re);Ie.position.set(c,_e,h-L),s.add(Ie)}if(g!=="south"||W>0){const Ie=new P(new Y(B,.38,.4),re);Ie.position.set(c,_e,h+L),s.add(Ie)}if([-24,0,24].forEach(Ie=>l.addGlowPool(c+17,te+.16,h+Ie)),W>0){const Ie=new P(new Y(48.2,.7,I-v*2-.12),H);Ie.position.set(c+16.2,te-.35,h),s.add(Ie),n.push({type:"deck",minX:c-8.5,maxX:c+y,minZ:h-L,maxZ:h+L,y:te});const D=new P(new Y(32.2,.7,18.2),H);D.position.set(c-24.1,te-.35,h-31.1),s.add(D),n.push({type:"deck",minX:c-y,maxX:c-7.5,minZ:h-L,maxZ:h-21.5,y:te});const w=new P(new Y(32.2,.7,18.2),H);w.position.set(c-24.1,te-.35,h+31.1),s.add(w),n.push({type:"deck",minX:c-y,maxX:c-7.5,minZ:h+21.5,maxZ:h+L,y:te});const Z=new P(new Y(.65,1.4,42.5),ne);Z.position.set(c-8.2,te+.7,h);const Se=new P(new Y(.72,.25,42.5),re);Se.position.set(c-8.2,te+1.5,h),s.add(Z,Se),e.push({shape:"box",minX:c-8.7,maxX:c-7.7,minZ:h-21.2,maxZ:h+21.2,minY:te-.5,maxY:te+3.2}),[-26,-8,10,28].forEach(le=>{l.addLed(c+6,te,h+le),l.addLed(c+26,te,h+le)})}}const It=new he({color:p,side:gt});if(u>=2){const W=g==="south"?h+32:h-32,te=Math.abs(c+17-ue),F=new P(new Ft(te,1.4),It);F.rotation.x=-Math.PI/2,F.position.set((c+17+ue)/2,.18,W),s.add(F);const We=zn(13,3,"UP TO LEVEL 2 ▲","WIDE DRIVE-UP RAMP","#090d16","#1e293b","#facc15");We.position.set(ue,6.2,Ge+(g==="south"?3.5:-3.5)),s.add(We)}if(u>=3){const W=g==="south"?h-32:h+32,te=new P(new Ft(Math.abs(Pe-ue)+4,1.4),It);te.rotation.x=-Math.PI/2,te.position.set((ue+Pe)/2,b+.14,W),s.add(te);const F=zn(13,3,"UP TO LEVEL 3 ▲","ROOFTOP VIP DECK","#090d16","#3b0764","#e879f9");F.position.set(Pe,b+6.2,it+(g==="south"?-3.5:3.5)),s.add(F)}function xt(W,te,F,We,ze){const st=ze-We,_e=Math.hypot(Ke,st),ot=F<te?1:-1,q=Math.atan2(st,Ke)*ot,Ie=new P(new Y(Ue,.55,_e),we);Ie.position.set(W,(We+ze)/2-.25,(te+F)/2),Ie.rotation.x=q,s.add(Ie);const D=Math.min(te,F),w=Math.max(te,F);[-Ue/2+.35,Ue/2-.35].forEach(Z=>{const Se=new P(new Y(.55,1.05,_e),re);Se.position.set(W+Z,(We+ze)/2+.42,(te+F)/2),Se.rotation.x=q,s.add(Se),e.push({shape:"box",minX:W+Z-.4,maxX:W+Z+.4,minZ:D+.8,maxZ:w-.8,minY:We-.5,maxY:ze+3})}),n.push({type:"ramp_z",minX:W-Ue/2-.6,maxX:W+Ue/2+.6,zStart:te,zEnd:F,yStart:We,yEnd:ze})}u>=2&&xt(ue,Ge,Ee,0,b),u>=3&&xt(Pe,it,zt,b,b*2);const kt=g==="south"?h+L-.8:h-L+.8;function sn(W,te,F,We){const ze=new P(new Y(1.1,2.2,1.1),J);ze.position.set(W,1.1,kt);const st=new he({color:15680580}),_e=new P(new In(.38,10,10),st);_e.position.set(W,2.5,kt),s.add(ze,_e);const ot=new at;ot.position.set(W,1.75,kt);const q=new P(new Y(te,.28,.22),k);q.position.x=te/2*F,ot.add(q),s.add(ot),o.push({triggerPos:new E(We,0,kt),armPivot:ot,statusMat:st,openDir:F,angle:0})}sn(c+7.6,17.8,1,c+17),sn(c-23.6,15.8,-1,c-32);const Wt=zn(38,6.8,M,`${d===1?"LEVEL 1":d===2?"LEVEL 2 (UP RAMP)":"LEVEL 3 ROOFTOP"} • ${T}`,"#090e1c","#1e293b","#ffbe0b");g==="south"?Wt.position.set(c+6,b+3.6,h+L+.6):Wt.position.set(c+6,b+3.6,h-L-.6),s.add(Wt);const Mn=[-30,-18,-6,6,18,30],Xt=[-24,-12,0,12,24];let _n=new E(c+32,(d-1)*b,h);for(let W=0;W<u;W++){const te=W+1,F=W*b;Mn.forEach((ze,st)=>{const _e=c+32,ot=h+ze;if(te===d&&st===2){const Ie=Oo(2278750,12.6,8.8,!0);Ie.position.set(_e,F+.17,ot),s.add(Ie),_n.set(_e,F,ot)}else{l.addSlotPad(_e,F+.17,ot,12.6,8.8);const Ie=ce[(W*5+st)%ce.length],D={shape:"box",minX:_e-3.2,maxX:_e+3.2,minZ:ot-1.7,maxZ:ot+1.7,minY:F-.5,maxY:F+4};e.push(D),l.addParkedCar(_e,F+.12,ot,-Math.PI/2,Ie,D)}}),Xt.forEach((ze,st)=>{const _e=c+2,ot=h+ze;l.addSlotPad(_e,F+.17,ot,11.6,8.2);const q=ce[(W*3+st+4)%ce.length],Ie={shape:"box",minX:_e-3.2,maxX:_e+3.2,minZ:ot-1.7,maxZ:ot+1.7,minY:F-.5,maxY:F+4};e.push(Ie),l.addParkedCar(_e,F+.12,ot,Math.PI/2,q,Ie)});const We=zn(20,4.2,`LEVEL ${te}`,te===d?"PARK CAR IN GREEN BAY ON EAST ROW":"FOLLOW GREEN TRAIL TO WEST RAMP ->","#090d16","#1e293b",te===d?"#22c55e":"#38bdf8");We.position.set(c+17,F+8.6,g==="north"?h+L-2.6:h-L+2.6),s.add(We)}return t.push({minX:c-y,maxX:c+y,minZ:h-L,maxZ:h+L,color:_,label:m}),{slotPos:_n,aisleX:c+17,ramp1X:ue,ramp1ZStart:Ge,ramp1ZEnd:Ee,ramp2X:Pe,ramp2ZStart:it,ramp2ZEnd:zt,floorH:b}}function yb(s,e,t={}){const n=!!t.isMobile,i=[],o=[],r=[],a=[],l=[],c=[],h=[],u=[],d=[],f=54,p=24,_=15,m=8.5,g=8,M=g*f,T=S=>S===0||Math.abs(S)===4||Math.abs(S)===8;function x(S){return S.updateMatrix(),S.matrixAutoUpdate=!1,S}const I=new at;s.add(I);const b=new oc;b.scale.setScalar(2200),I.add(b);const v=gb();I.add(v);const y=new he({color:16777215,fog:!1}),L=new P(new In(55,16,16),y);I.add(L);const O=new at;O.position.set(-640,560,-960),O.rotation.set(.32,.25,-.36);const B=new P(new In(155,22,16),new he({map:fb(),fog:!1}));O.add(B);const H=new Qn(195,345,44),J=H.attributes.position,k=H.attributes.uv;for(let S=0;S<J.count;S++){const C=Math.hypot(J.getX(S),J.getY(S));k.setXY(S,(C-195)/150,.5)}const ne=new P(H,new he({map:pb(),side:gt,transparent:!0,fog:!1}));ne.rotation.x=Math.PI/2.25,O.add(ne);const re=new P(new In(22,12,12),new he({color:3718648,fog:!1}));re.position.set(390,45,-80),O.add(re),O.visible=!1,I.add(O);const j=new at;j.position.set(620,540,-940),j.rotation.set(.24,-.3,.28);const we=new P(new In(120,22,16),new he({color:0,fog:!1}));j.add(we);const ce=new P(new Pn(125,4.5,10,44),new he({color:16710083,fog:!1}));j.add(ce);const fe=new P(new Pn(152,7.5,10,44),new he({color:16486972,transparent:!0,opacity:.75,fog:!1}));fe.rotation.x=.18,j.add(fe);const ye=new Qn(132,340,44),Ve=ye.attributes.position,lt=ye.attributes.uv;for(let S=0;S<Ve.count;S++){const C=Math.hypot(Ve.getX(S),Ve.getY(S));lt.setXY(S,(C-132)/208,.5)}const ue=new P(ye,new he({map:mb(),side:gt,transparent:!0,blending:Yr,depthWrite:!1,fog:!1}));ue.rotation.x=Math.PI/2.35,j.add(ue),j.visible=!1,I.add(j);const Pe=fp(n?350:800,16777215,.55,160,70),Ue=fp(n?450:900,9684477,.28,140,70);s.add(Pe.pts,Ue.pts);const Ge=new s_(14742270,9741240,1.35);s.add(Ge);const Ee=new xd(15792639,2.2);Ee.castShadow=!n,Ee.shadow.mapSize.set(1024,1024),Ee.shadow.camera.near=20,Ee.shadow.camera.far=900;const it=240;Ee.shadow.camera.left=-it,Ee.shadow.camera.right=it,Ee.shadow.camera.top=it,Ee.shadow.camera.bottom=-it,Ee.shadow.bias=-5e-4,s.add(Ee);const zt=new xd(12248829,.6);zt.position.set(-180,140,-160),s.add(zt);const Ke=new ve({color:805486,roughness:.9,metalness:.1}),St=new P(new Ft(3600,3600),Ke);St.rotation.x=-Math.PI/2,St.position.y=-.5,s.add(x(St));const It=new ve({color:13358561,roughness:.85,metalness:.1}),xt=new P(new Y(892,.4,962),It);xt.position.set(0,-.19,35),xt.receiveShadow=!n,s.add(x(xt));const kt=hp(!1),sn=hp(!0),fn=dp(!1),Wt=dp(!0),Mn=up(!1),Xt=up(!0),_n=e?Math.min(n?4:8,e.capabilities.getMaxAnisotropy()):4;[kt,sn,fn,Wt,Mn,Xt].forEach(S=>{S.anisotropy=_n,S.needsUpdate=!0});const W=new ve({map:fn,roughness:.62,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),te=new ve({map:kt,roughness:.62,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),F=new ve({map:Mn,roughness:.72,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),We=new he({map:rb(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),ze=M*2+p,st=[],_e=new Ft(p,ze),ot=new Ft(_,ze);for(let S=-g;S<=g;S++){const C=S*f,N=T(S),A=N?p:_,U=N?te:W,X=N?_e:ot,ae=new P(X,U);ae.rotation.x=-Math.PI/2,ae.position.set(C,N?.06:.03,0),ae.receiveShadow=!n,s.add(x(ae));const pe=new P(X,U);pe.rotation.x=-Math.PI/2,pe.rotation.z=Math.PI/2,pe.position.set(0,N?.08:.045,C),pe.receiveShadow=!n,s.add(x(pe)),st.push({axis:"z",coord:C,width:A,isBlvd:N}),st.push({axis:"x",coord:C,width:A,isBlvd:N})}const q=new cn,Ie=new Ft(p-2,4.5);Ie.rotateX(-Math.PI/2);const D=new Gt(Ie,We,50);let w=0;[-432,-216,0,216,432].forEach(S=>{[-432,-216,0,216,432].forEach(C=>{q.rotation.set(0,0,0),q.scale.set(1,1,1),q.position.set(S,.1,C-14.5),q.updateMatrix(),D.setMatrixAt(w++,q.matrix),q.position.set(S,.1,C+14.5),q.updateMatrix(),D.setMatrixAt(w++,q.matrix)})}),D.instanceMatrix.needsUpdate=!0,s.add(x(D));const Z=[],Se=[[-2,-2,"z"],[2,2,"z"],[-3,-1,"x"],[3,-1,"x"],[-3,1,"x"],[3,1,"x"],[-1,-2,"z"],[2,1,"x"],[-2,-1,"x"]],le=new Map,be=new Ft(m,f);be.rotateX(-Math.PI/2);const Me=new Gt(be,F,Se.length);Se.forEach(([S,C,N],A)=>{const U=(S+.5)*f,X=(C+.5)*f;q.position.set(U,.09,X),q.rotation.set(0,N==="x"?Math.PI/2:0,0),q.scale.set(1,1,1),q.updateMatrix(),Me.setMatrixAt(A,q.matrix),Z.push({cx:U,cz:X,axis:N,width:m}),le.set(`${S},${C}`,N)}),Me.instanceMatrix.needsUpdate=!0,s.add(x(Me));const ie=[ws("#1e3a5f","#38bdf8","#fde68a",0),ws("#312e81","#f472b6","#fef08a",1),ws("#134e4a","#34d399","#fde68a",2),ws("#4c1d95","#fb923c","#fef08a",1)],se=[ws("#0f172a","#1e3a8a","#00f0ff",0),ws("#0b1120","#4c1d95","#e879f9",1),ws("#090d16","#0c4a6e","#38bdf8",2),ws("#1e1b4b","#831843","#ff2a85",1)],me=ie.map(S=>new ve({map:S,roughness:.28,metalness:.48})),z=[new he({map:Wr("CYBER COLA","ZERO SUGAR • MAX NITRO","#0f172a","#0284c7","#00f0ff"),side:gt}),new he({map:Wr("NEON DRIFT","PRESS [M] FOR MISSIONS","#3b0764","#be185d","#f472b6"),side:gt}),new he({map:Wr("HQ DEALERSHIP","BUY CARS INSIDE HQ [B]","#18181b","#b45309","#facc15"),side:gt}),new he({map:Wr("NORTH AUTO DEPOT","PRESS [E] TO DELIVER","#0f172a","#047857","#10b981"),side:gt})],de=new Ft(14,7),ee=[new he({color:61695}),new he({color:15235577}),new he({color:16436245}),new he({color:2278750})],Ae=hb(),Te=new he({map:Ae,side:gt}),Ne=new he({color:61695,side:gt});function Je(S,C,N,A,U,X,ae=18,pe=18){const Ce=Math.min(7.2,Math.min(ae,pe)*.45),xe=new P(new Yl(Ce,24),Te);xe.rotation.x=-Math.PI/2,xe.position.set(C,N+.12,A),s.add(x(xe));const Oe=new P(new Qn(2.2,2.8,24),Ne);Oe.rotation.x=-Math.PI/2,Oe.position.set(U,.19,X),s.add(x(Oe)),r.push({type:"deck",minX:C-ae/2,maxX:C+ae/2,minZ:A-pe/2,maxZ:A+pe/2,y:N+.15}),c.push({name:S,roofPos:new E(C,N+.15,A),elevPos:new E(U,0,X)})}const Rt={minX:12,maxX:100,minZ:12,maxZ:100},Re=new E(56.5,.16,52),Qe=new E(31,.16,50),Et=new E(45,.16,42),Be=new ve({map:Fr(),color:1981023,roughness:.44,metalness:.34}),Yt=new P(new Y(86,.24,86),Be);Yt.position.set(56,.02,56),Yt.receiveShadow=!n,s.add(x(Yt)),r.push({type:"deck",minX:13,maxX:99,minZ:13,maxZ:99,y:.08});const vn=new P(new Ft(26,62),new ve({color:988970,roughness:.58}));vn.rotation.x=-Math.PI/2,vn.position.set(56.5,.155,44),s.add(x(vn));const ci=new P(new Qn(11.5,12.6,36),new he({color:61695,side:gt}));ci.rotation.x=-Math.PI/2,ci.position.set(56.5,.165,42),s.add(x(ci));const fs=new ve({color:1976635,roughness:.42,metalness:.58}),Hs=ee[0],xa=ee[1],Vs=ee[2];function ps(S,C,N,A){const U=new P(new Y(N,3.2,A),fs);U.position.set(S,1.7,C);const X=new P(new Y(N+.1,.34,A+.1),Hs);X.position.set(S,3.45,C);const ae=new P(new Y(N+.06,.18,A+.06),xa);ae.position.set(S,1.8,C),s.add(x(U),x(X),x(ae)),i.push({shape:"box",minX:S-N/2,maxX:S+N/2,minZ:C-A/2,maxZ:C+A/2,maxY:4.5})}ps(13.8,56,1.6,86),ps(98.2,56,1.6,86),ps(56,98.2,86,1.6),ps(27.5,13.8,28.6,1.6),ps(84.5,13.8,28.6,1.6),[[13.8,13.8],[98.2,13.8],[13.8,98.2],[98.2,98.2]].forEach(([S,C])=>{const N=new P(new Y(4.2,11.5,4.2),fs);N.position.set(S,5.8,C);const A=new P(new Y(4.6,.55,4.6),Vs);A.position.set(S,11.7,C),s.add(x(N),x(A))});const wi=new P(new Y(30.2,1.8,2.8),fs);wi.position.set(56,13.6,13.8);const co=new P(new Y(30.6,.36,3),Vs);co.position.set(56,14.6,13.8),s.add(x(wi),x(co)),[-14,14].forEach(S=>{const C=new P(new Y(2.4,13.5,2.4),fs);C.position.set(56+S,6.8,13.8);const N=new P(new Y(2.6,.55,2.6),Hs);N.position.set(56+S,13.5,13.8),s.add(x(C),x(N))});const ar=zn(26,4.8,"NEON VICE HQ ESTATE","CLOSED COMPOUND • DEALERSHIP [B] • HELIPAD","#090e1c","#0c4a6e","#00f0ff");ar.position.set(56,11.4,13.8),s.add(x(ar));const lr=new ve({map:ie[2],color:3718648,roughness:.2,metalness:.65}),Ws=new P(new Y(38,36,18),lr);Ws.position.set(56,18,83);const cr=new P(new Y(26,26,14),lr);cr.position.set(56,49,83);const ho=new P(new Pn(17,.48,8,28),Hs);ho.rotation.x=Math.PI/2,ho.position.set(56,36.2,83);const Wi=new P(new Pn(14,.45,8,28),xa);Wi.rotation.x=Math.PI/2,Wi.position.set(56,56,83);const _a=zn(24,5,"CITADEL HQ","ROOFTOP HELIPAD ELEVATOR [E]","#090e1c","#134e4a","#00f0ff");_a.position.set(56,11.5,73.7),s.add(x(Ws),x(cr),x(ho),x(Wi),x(_a)),Je("HQ CITADEL HELIPAD",56,62,83,56,70,24,14);const hr={shape:"box",minX:37,maxX:75,minZ:74,maxZ:92,maxY:61};i.push(hr),o.push({minX:13,maxX:99,minZ:13,maxZ:99,color:"rgba(0, 240, 255, 0.28)",label:""}),o.push({...hr,color:"#00f0ff",label:"HQ"});const dr=new P(new Y(15,13,28),new ve({color:14251782,roughness:.28,metalness:.65}));dr.position.set(22.5,6.6,69);const va=new P(new et(6.8,7.6,6.5,14),new ve({color:16707722,emissive:11817737,emissiveIntensity:.35,roughness:.2}));va.position.set(22.5,16.2,69);const Ma=new P(new Y(15.6,.75,28.6),Vs);Ma.position.set(22.5,13.3,69);const ya=new P(new Y(9.5,.45,16),fs);ya.position.set(31,6.2,50);const ur=new P(new Y(9.7,.22,16.2),Vs);ur.position.set(31,6.5,50);const R=zn(18,4.6,"HQ DEALERSHIP","STAND ON GOLD PAD & PRESS [B]","#18181b","#b45309","#facc15");R.position.set(30.4,9.6,69),R.rotation.y=Math.PI/2,s.add(x(dr),x(va),x(Ma),x(ya),x(ur),x(R));const G={shape:"box",minX:15,maxX:30,minZ:55,maxZ:83,maxY:20};i.push(G),o.push({...G,color:"#facc15",label:"GAR"});const oe=new P(new Qn(4.2,5.2,24),new he({color:16436245,side:gt}));oe.rotation.x=-Math.PI/2,oe.position.set(Qe.x,.17,Qe.z),s.add(x(oe)),[24,36,48,60,72].forEach(S=>{const C=Oo(61695,12.2,8.6,!1);C.position.set(88,.165,S),s.add(x(C))}),[24,36].forEach(S=>{const C=Oo(61695,12.2,8.6,!1);C.position.set(24,.165,S),s.add(x(C))}),[45,56.5,68].forEach(S=>{const C=Oo(61695,8.6,12.2,!1);C.position.set(S,.165,42),s.add(x(C))});const $=new E(0,0,-492),Q={minX:-210,maxX:210,minZ:-742,maxZ:-462},Le={gantryTrolleys:[],hoists:[],weldSparks:[],beacons:[]},qe=Fr();qe.repeat.set(28,18);const De=new P(new Y(420,.4,280),new ve({map:qe,color:3359061,roughness:.62,metalness:.18}));De.position.set(0,-.17,-602),De.receiveShadow=!n,s.add(x(De));const Fe=new ve({map:lb(),roughness:.5}),Xe=new ve({color:1976635,roughness:.38,metalness:.72}),ut=new ve({color:4674921,roughness:.42,metalness:.68}),Pt=new ve({color:6583435,roughness:.72,metalness:.15}),Ye=new he({color:1096065}),Ct=new he({color:440020}),mn=new he({color:959977,transparent:!0,opacity:.28,side:gt}),en=new ve({color:988970,roughness:.65}),Qt=new P(new Ft(116,48),en);Qt.rotation.x=-Math.PI/2,Qt.position.set(0,.065,-514);const Sn=new P(new Ft(360,18),en);Sn.rotation.x=-Math.PI/2,Sn.position.set(0,.055,-576),s.add(x(Qt),x(Sn));const Ze=new P(new Qn(5.5,6.8,28),new he({color:2278750,side:gt}));Ze.rotation.x=-Math.PI/2,Ze.position.set($.x,.095,$.z),s.add(x(Ze)),[-28,-14,0,14,28].forEach(S=>{const C=Oo(1096065,8.2,11.4,!1);C.position.set(S,.085,-522),s.add(x(C))});const Un=new P(new Y(78,.8,18),Xe);Un.position.set(0,12.2,-522);const Ht=new P(new Y(78.4,.45,.5),Ye);Ht.position.set(0,11.9,-513);const Ei=new P(new Y(78.4,.45,.5),Ct);Ei.position.set(0,11.9,-531);const An=zn(36,5.4,"NORTH AUTO-PARKING DEPOT","DELIVER 3 SUPERCAR ORDERS • PRESS [E]","#090e1c","#064e3b","#10b981");An.position.set(0,15.6,-512.7),s.add(x(Un),x(Ht),x(Ei),x(An)),[-38,-19,19,38].forEach(S=>{const C=new P(new Y(1.1,12.2,1.1),ut);C.position.set(S,6.1,-530.5),s.add(x(C))});{const pe=new P(new Y(98,.8,58),Pt);pe.position.set(0,.4,-660),s.add(x(pe));const Ce=new ve({map:Nm("#10b981"),roughness:.4,metalness:.45});for(let pn=1;pn<=3;pn++){const Fn=new P(new Y(92,.85,52),Pt);Fn.position.set(0,pn*10,-660);const po=new P(new Y(92,2.2,1),Ce);po.position.set(0,pn*10+1.1,-660+52/2-.5);const Ka=new P(new Y(92,2.2,1),Ce);if(Ka.position.set(0,pn*10+1.1,-660-52/2+.5),s.add(x(Fn),x(po),x(Ka)),pn===3){const mo=new P(new Ft(90,7.199999999999999),mn);mo.position.set(0,pn*10+10*.48,-660+52/2+.25),s.add(x(mo))}}const xe=new P(new Y(18,50,16),Xe);xe.position.set(0,50/2,-660),s.add(x(xe));const Oe=[];for(let pn=-42;pn<=42;pn+=14)Oe.push([0+pn,-683]),Oe.push([0+pn,-637]);const $e=new Gt(new Y(1.3,48,1.3),ut,Oe.length);Oe.forEach(([pn,Fn],po)=>{q.position.set(pn,48/2,Fn),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),$e.setMatrixAt(po,q.matrix)}),$e.instanceMatrix.needsUpdate=!0,s.add(x($e)),[-23,0,23].forEach(pn=>{const Fn=new P(new Y(94,1.3,1.3),ut);Fn.position.set(0,46,-660+pn),s.add(x(Fn))});const He=new P(new Y(1.5,46,1.5),ut);He.position.set(-20,46/2,-660+52/2+2.2),s.add(x(He));const ct=new at;ct.position.set(-20,8,-660+52/2+4.2);const mt=new P(new Y(7,.45,4),Xe),bt=new P(new Y(6.8,4.4,3.8),mn);bt.position.y=2.3;const qt=new P(new Y(7.2,.45,4.2),Ct);qt.position.y=4.6;const Tt=new P(new In(.45,8,8),Ye);Tt.position.set(0,5.2,0),ct.add(mt,bt,qt,Tt),s.add(ct),Le.hoists.push({mesh:ct,minY:2.5,maxY:40-3.5,speed:.44,phase:0});const je=new as(1.3,0),Mt=new he({color:12248829});[[-26,40+5.5,-637],[16,40+5.5,-637],[36,30+1.5,-637]].forEach(([pn,Fn,po],Ka)=>{const mo=new P(je,Mt);mo.position.set(pn,Fn,po),s.add(mo),Le.weldSparks.push({mesh:mo,phase:Ka*2.1})});const _s=zn(48,7,"PARKING EXPANSION TOWER","AUTOMATED MULTI-DECK CONSTRUCTION","#090e1c","#064e3b","#38bdf8");_s.position.set(12,16,-660+52/2+.8),s.add(x(_s)),i.push({shape:"box",minX:0-92/2-2,maxX:0+92/2+2,minZ:-660-52/2-2,maxZ:-660+52/2+5,maxY:52}),o.push({minX:0-92/2,maxX:0+92/2,minZ:-660-52/2,maxZ:-660+52/2,color:"#10b981",label:"CRG"})}const Xs=[{body:165063,band:3718648},{body:366185,band:3462041},{body:889992,band:3003583},{body:1920728,band:6333946}],hi=Xs.map(S=>new ve({color:S.body,roughness:.28,metalness:.65})),Ai=Xs.map(S=>new he({color:S.band}));[[114,-698,0],[144,-698,1],[174,-698,2],[114,-646,1],[144,-646,3],[174,-646,0]].forEach(([S,C,N],A)=>{const U=new P(new et(9.2,9.2,24,16),hi[N]);U.position.set(S,12,C);const X=new P(new In(9.2,16,8,0,Math.PI*2,0,Math.PI/2),hi[N]);X.position.set(S,24,C);const ae=new P(new et(9.4,9.4,1.4,16),Ai[N]);ae.position.set(S,19.5,C);const pe=new P(new et(9.4,9.4,.9,16),Xe);pe.position.set(S,6,C);const Ce=new P(new In(.75,8,8),A%2===0?Ct:Ye);Ce.position.set(S,33.4,C),s.add(x(U),x(X),x(ae),x(pe),Ce),Le.beacons.push({mesh:Ce,phase:A*1.1}),i.push({shape:"circle",cx:S,cz:C,r:9.8,minX:S-9.8,maxX:S+9.8,minZ:C-9.8,maxZ:C+9.8,maxY:32})}),[-698,-646].forEach(S=>{const C=new P(new et(.95,.95,62,10),ut);C.rotation.z=Math.PI/2,C.position.set(144,21.5,S),s.add(x(C))}),[114,144,174].forEach(S=>{const C=new P(new Y(2.6,.5,52),Xe);C.position.set(S,24.4,-672),s.add(x(C))});const bn=new et(5.2,5.2,26,14);bn.rotateZ(Math.PI/2);const Jn=new et(5.38,5.38,1.8,14);Jn.rotateZ(Math.PI/2),[[122,-536,0],[166,-536,1],[122,-504,2],[166,-504,3]].forEach(([S,C,N])=>{const A=new P(bn,hi[N]);A.position.set(S,6.8,C);const U=new P(Jn,Ai[N]);U.position.set(S,6.8,C);const X=new P(new Y(2.4,4.2,8.6),Pt);X.position.set(S-8.5,2.1,C);const ae=new P(new Y(2.4,4.2,8.6),Pt);ae.position.set(S+8.5,2.1,C),s.add(x(A),x(U),x(X),x(ae)),i.push({shape:"box",minX:S-13.8,maxX:S+13.8,minZ:C-5.8,maxZ:C+5.8,maxY:12.5})});const on=[new ve({map:bl("#0369a1","#38bdf8"),roughness:.45,metalness:.3}),new ve({map:bl("#047857","#34d399"),roughness:.45,metalness:.3}),new ve({map:bl("#0f766e","#2dd4bf"),roughness:.45,metalness:.3}),new ve({map:bl("#1e3a8a","#60a5fa"),roughness:.45,metalness:.3})];[{x:-168,z:-692,levels:2,mat:0},{x:-152,z:-692,levels:2,mat:1},{x:-116,z:-692,levels:2,mat:2},{x:-168,z:-640,levels:2,mat:3},{x:-152,z:-640,levels:1,mat:0},{x:-116,z:-640,levels:2,mat:1},{x:-168,z:-536,levels:2,mat:2},{x:-152,z:-536,levels:2,mat:0},{x:-116,z:-536,levels:2,mat:3},{x:-168,z:-502,levels:1,mat:1},{x:-116,z:-502,levels:2,mat:0}].forEach(S=>{for(let C=0;C<S.levels;C++){const N=new P(new Y(8.2,4.6,17.5),on[(S.mat+C)%on.length]);N.position.set(S.x,2.3+C*4.65,S.z),s.add(x(N))}i.push({shape:"box",minX:S.x-4.3,maxX:S.x+4.3,minZ:S.z-9,maxZ:S.z+9,maxY:S.levels*4.8})}),[-666,-520].forEach((S,C)=>{[[-76/2,-14],[76/2,-14],[-76/2,14],[76/2,14]].forEach(([He,ct])=>{const mt=new P(new Y(2,26,2),ut);mt.position.set(-142+He,26/2,S+ct),s.add(x(mt))});const X=new P(new Y(82,2.4,2.2),Xe);X.position.set(-142,27,S-14);const ae=new P(new Y(82,2.4,2.2),Xe);ae.position.set(-142,27,S+14);const pe=new P(new Y(82,.5,.5),C===0?Ct:Ye);pe.position.set(-142,26+2.3,S+15.2),s.add(x(X),x(ae),x(pe));const Ce=new at;Ce.position.set(-142,26-.2,S);const xe=new P(new Y(5,1.6,30),ut),Oe=new P(new Y(.4,8.5,9),Ct);Oe.position.y=-4.8;const $e=new P(new Y(8.2,4.4,17),on[C%2]);$e.position.y=-10.8,Ce.add(xe,Oe,$e),s.add(Ce),Le.gantryTrolleys.push({mesh:Ce,baseX:-142,range:26,speed:.55,phase:C*Math.PI})});const di=ub(),Xi={deckMat:new ve({map:Fr(),roughness:.58,metalness:.16}),pillarMat:new ve({color:3359061,roughness:.42,metalness:.45}),hazardMat:Fe,ledStripMat:new he({color:14742270}),ledHousingMat:new ve({color:988970,roughness:.4,metalness:.7}),barrierMat:new he({map:cb()}),glowPoolMat:new he({map:di,color:12248829,transparent:!0,opacity:.22,blending:Yr,depthWrite:!1})},su=new P(new Y(1.1,2.2,1.1),Xi.hazardMat);su.position.set(42.4,1.1,14.8);const ou=new he({color:15680580}),ru=new P(new In(.38,10,10),ou);ru.position.set(42.4,2.5,14.8);const Sa=new at;Sa.position.set(42.4,1.75,14.8);const au=new P(new Y(26.2,.28,.22),Xi.barrierMat);au.position.x=13.1,Sa.add(au),s.add(su,ru,Sa),l.push({triggerPos:new E(56,0,14.8),armPivot:Sa,statusMat:ou,openDir:1,angle:0});const uo=Mb(),ii=Eh(s,i,o,r,a,l,{cx:160,cz:-108,floors:2,targetFloor:1,accentHexStr:"#10b981",trimColor:1096065,mapColor:"#10b981",mapLabel:"P1",openSide:"south",bannerTitle:"EMERALD GRAND PARKING",bannerSub:"PARK CAR IN OPEN GREEN BAY"},Xi,uo),At=Eh(s,i,o,r,a,l,{cx:565,cz:95,floors:2,targetFloor:2,accentHexStr:"#14b8a6",trimColor:16436245,mapColor:"#14b8a6",mapLabel:"P2",openSide:"north",bannerTitle:"AIRPORT SKY-DECK",bannerSub:"DRIVE UP WEST RAMP"},Xi,uo),nt=Eh(s,i,o,r,a,l,{cx:-108,cz:160,floors:3,targetFloor:3,accentHexStr:"#d946ef",trimColor:15235577,mapColor:"#e879f9",mapLabel:"P3",openSide:"north",bannerTitle:"MAGENTA VIP TOWER",bannerSub:"CLIMB BOTH RAMPS TO ROOF"},Xi,uo);uo.flush(s,Xi);const lc=[{name:"EMERALD GRAND PARKING (LEVEL 1)",pos:ii.slotPos,color:2278750,fromCargoPath:[new E(0,.28,-514),new E(0,.28,-460),new E(0,.28,-54),new E(ii.aisleX,.28,-54),new E(ii.aisleX,.28,ii.slotPos.z),ii.slotPos.clone().add(new E(0,.28,0))],fixedPath:[new E(0,.28,-514),new E(0,.28,-54),new E(ii.aisleX,.28,-54),new E(ii.aisleX,.28,ii.slotPos.z),ii.slotPos.clone().add(new E(0,.28,0))]},{name:"AIRPORT SKY-DECK (LEVEL 2)",pos:At.slotPos,color:2278750,fromCargoPath:[new E(0,.28,-514),new E(0,.28,-460),new E(0,.28,0),new E(432,.28,0),new E(At.ramp1X,.28,0),new E(At.ramp1X,.3,At.ramp1ZStart),new E(At.ramp1X,At.floorH+.3,At.ramp1ZEnd),new E(At.ramp1X,At.floorH+.3,At.ramp1ZEnd+10),new E(At.aisleX,At.floorH+.3,At.ramp1ZEnd+10),new E(At.aisleX,At.floorH+.3,At.slotPos.z),At.slotPos.clone().add(new E(0,.3,0))],fixedPath:[ii.slotPos.clone().add(new E(0,.28,0)),new E(ii.aisleX,.28,ii.slotPos.z),new E(ii.aisleX,.28,-54),new E(432,.28,-54),new E(432,.28,0),new E(At.ramp1X,.28,0),new E(At.ramp1X,.3,At.ramp1ZStart),new E(At.ramp1X,At.floorH+.3,At.ramp1ZEnd),new E(At.ramp1X,At.floorH+.3,At.ramp1ZEnd+10),new E(At.aisleX,At.floorH+.3,At.ramp1ZEnd+10),new E(At.aisleX,At.floorH+.3,At.slotPos.z),At.slotPos.clone().add(new E(0,.3,0))]},{name:"MAGENTA VIP TOWER (LEVEL 3)",pos:nt.slotPos,color:2278750,fromCargoPath:[new E(0,.28,-514),new E(0,.28,-460),new E(0,.28,108),new E(nt.ramp1X,.28,108),new E(nt.ramp1X,.3,nt.ramp1ZStart),new E(nt.ramp1X,nt.floorH+.3,nt.ramp1ZEnd),new E(nt.ramp1X,nt.floorH+.3,nt.ramp1ZEnd+10),new E(nt.ramp2X,nt.floorH+.3,nt.ramp2ZStart+10),new E(nt.ramp2X,nt.floorH+.3,nt.ramp2ZStart),new E(nt.ramp2X,nt.floorH*2+.3,nt.ramp2ZEnd),new E(nt.ramp2X,nt.floorH*2+.3,nt.ramp2ZEnd-10),new E(nt.aisleX,nt.floorH*2+.3,nt.ramp2ZEnd-10),new E(nt.aisleX,nt.floorH*2+.3,nt.slotPos.z),nt.slotPos.clone().add(new E(0,.3,0))],fixedPath:[At.slotPos.clone().add(new E(0,.3,0)),new E(At.aisleX,At.floorH+.3,At.ramp1ZEnd+10),new E(At.ramp1X,At.floorH+.3,At.ramp1ZEnd),new E(At.ramp1X,.3,At.ramp1ZStart),new E(At.ramp1X,.28,0),new E(0,.28,0),new E(0,.28,108),new E(nt.ramp1X,.28,108),new E(nt.ramp1X,.3,nt.ramp1ZStart),new E(nt.ramp1X,nt.floorH+.3,nt.ramp1ZEnd),new E(nt.ramp1X,nt.floorH+.3,nt.ramp1ZEnd+10),new E(nt.ramp2X,nt.floorH+.3,nt.ramp2ZStart+10),new E(nt.ramp2X,nt.floorH+.3,nt.ramp2ZStart),new E(nt.ramp2X,nt.floorH*2+.3,nt.ramp2ZEnd),new E(nt.ramp2X,nt.floorH*2+.3,nt.ramp2ZEnd-10),new E(nt.aisleX,nt.floorH*2+.3,nt.ramp2ZEnd-10),new E(nt.aisleX,nt.floorH*2+.3,nt.slotPos.z),nt.slotPos.clone().add(new E(0,.3,0))]}],Ys=new at,ba=new P(new Qn(5.6,7.6,32),new he({color:2278750,side:gt,transparent:!0,opacity:.94,fog:!1}));ba.rotation.x=-Math.PI/2;const cc=new P(new Qn(3.2,4.4,24),new he({color:16777215,side:gt,transparent:!0,opacity:.85,fog:!1}));cc.rotation.x=-Math.PI/2,cc.position.y=.06;const hc=new P(new et(4.4,5.8,95,16,1,!0),new he({color:2278750,transparent:!0,opacity:.3,side:gt,depthWrite:!1,fog:!1}));hc.position.y=47.5;const fr=new P(new Pn(8.5,.9,8,28),new he({color:2278750,transparent:!0,opacity:.94,fog:!1}));fr.rotation.x=Math.PI/2,fr.position.y=38,Ys.add(ba,cc,hc,fr),Ys.visible=!1,s.add(Ys);const lu=db(),Jm=new he({map:lu,transparent:!0,opacity:.96,side:gt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5}),Ri=new P(new $t,Jm);Ri.frustumCulled=!1,Ri.renderOrder=4,Ri.visible=!1,s.add(Ri);const Qm=new he({color:4906624,transparent:!0,opacity:.95,side:gt,depthWrite:!1}),Ci=new P(new $t,Qm);Ci.frustumCulled=!1,Ci.renderOrder=5,Ci.visible=!1,s.add(Ci);let dc=[];function jm(S){if(dc=S,!S||S.length<2){Ri.visible=!1,Ci.visible=!1;return}const C=new xh(S,!1,"catmullrom",.25),N=Math.max(10,C.getLength()),A=Math.min(240,Math.max(48,Math.ceil(N/5.5))),U=2.7,X=[],ae=[],pe=[],Ce=new E(0,1,0);for(let Oe=0;Oe<=A;Oe++){const $e=Oe/A,He=C.getPointAt($e),ct=C.getTangentAt($e).normalize(),mt=new E().crossVectors(ct,Ce).normalize();X.push(He.x-mt.x*U,He.y,He.z-mt.z*U),X.push(He.x+mt.x*U,He.y,He.z+mt.z*U);const bt=$e*N/6.5;if(ae.push(0,bt,1,bt),Oe<A){const qt=Oe*2,Tt=Oe*2+1,je=(Oe+1)*2,Mt=(Oe+1)*2+1;pe.push(qt,Tt,je,Tt,Mt,je)}}Ri.geometry.dispose();const xe=new $t;xe.setAttribute("position",new Nt(X,3)),xe.setAttribute("uv",new Nt(ae,2)),xe.setIndex(pe),xe.computeBoundingSphere(),Ri.geometry=xe,Ri.visible=!0,Ci.geometry.dispose(),Ci.geometry=mp(C,U+.18,1.35,A,.14),Ci.visible=!0}function e0(S,C=!0){if(S<0||S>=lc.length){Ys.visible=!1,Ri.visible=!1,Ci.visible=!1,dc=[];return}const N=lc[S];Ys.position.set(N.pos.x,N.pos.y+.22,N.pos.z),ba.material.color.setHex(2278750),hc.material.color.setHex(2278750),fr.material.color.setHex(2278750),Ys.visible=!0,jm(C&&N.fromCargoPath?N.fromCargoPath:N.fixedPath)}const cu=new P(new Y(820,.4,960),new ve({color:593178,roughness:.85,metalness:.15}));cu.position.set(-892,-.19,0),s.add(x(cu));const Gn=new xh([new E(-595,0,160),new E(-595,0,-150),new E(-650,0,-355),new E(-820,0,-395),new E(-945,0,-270),new E(-1090,0,-375),new E(-1220,0,-230),new E(-1225,0,20),new E(-1075,0,130),new E(-1200,0,295),new E(-1020,0,395),new E(-835,0,310),new E(-675,0,390),new E(-595,0,290)],!0,"catmullrom",.48),Ta=44,fo=180,hu=ob();hu.anisotropy=_n;const t0=new P(pp(Gn,Ta,fo,.085),new ve({map:hu,roughness:.38,metalness:.25}));s.add(x(t0));const uc=(S,C)=>S>-582&&C>-24&&C<104,du=new ve({color:988970,roughness:.42,metalness:.72}),n0=new he({color:61695}),i0=new he({color:16722565}),ms=Ta/2+.9,s0=new P(Tl(Gn,-ms,1,.72,fo,.08),du),o0=new P(Tl(Gn,-ms,.56,.38,fo,.8),n0),r0=new P(Tl(Gn,ms,1,.72,fo,.08,uc),du),a0=new P(Tl(Gn,ms,.56,.38,fo,.8,uc),i0);s.add(x(s0),x(o0),x(r0),x(a0));const fc=[],pr=[],uu=new E(0,1,0),wa=150,pc=[],mc=[];for(let S=0;S<wa;S++){const C=S/wa,N=Gn.getPointAt(C),A=Gn.getTangentAt(C).normalize(),U=new E().crossVectors(A,uu).normalize();pr.push({x:N.x,z:N.z,rx:U.x,rz:U.z}),pc.push({x:N.x-U.x*ms,z:N.z-U.z*ms}),mc.push({x:N.x+U.x*ms,z:N.z+U.z*ms})}for(let S=0;S<wa;S++){const C=(S+1)%wa,N=pc[S],A=pc[C];fc.push({ax:N.x,az:N.z,bx:A.x,bz:A.z,minX:Math.min(N.x,A.x)-1,maxX:Math.max(N.x,A.x)+1,minZ:Math.min(N.z,A.z)-1,maxZ:Math.max(N.z,A.z)+1,halfThick:.75});const U=mc[S],X=mc[C],ae=(U.x+X.x)*.5,pe=(U.z+X.z)*.5;uc(ae,pe)||fc.push({ax:U.x,az:U.z,bx:X.x,bz:X.z,minX:Math.min(U.x,X.x)-1,maxX:Math.max(U.x,X.x)+1,minZ:Math.min(U.z,X.z)-1,maxZ:Math.max(U.z,X.z)+1,halfThick:.75})}i.trackWalls=fc;function l0(S,C){let N=0,A=1/0;for(let xe=0;xe<pr.length;xe++){const Oe=pr[xe],$e=S.x-Oe.x,He=S.z-Oe.z,ct=$e*$e+He*He;ct<A&&(A=ct,N=xe)}const U=pr[N],X=S.x-U.x,ae=S.z-U.z,pe=X*U.rx+ae*U.rz,Ce=Ta/2-2.3;if(Math.abs(pe)>Ce){const xe=pe-Math.sign(pe)*Ce;S.x-=U.rx*xe,S.z-=U.rz*xe,C&&Math.abs(C.speed)>12&&(C.speed*=.92)}}const c0=new P(pp(Gn,Ta+3.6,fo,.055),new he({color:61695,transparent:!0,opacity:.55}));s.add(x(c0));const Ea=Gn.getPointAt(0),fu=Gn.getTangentAt(0).normalize(),gc=Math.atan2(fu.x,fu.z),xc=new P(new Pn(24,1.05,8,32,Math.PI),new he({color:16722565}));xc.position.copy(Ea),xc.rotation.y=gc,s.add(x(xc));const _c=zn(34,7,"VICE GRAND PRIX STADIUM","GRAB CAR IN PADDOCK GARAGE • PRESS [E] AT ARCH","#090e1c","#be185d","#facc15");_c.position.set(Ea.x,22,Ea.z),_c.rotation.y=gc,s.add(x(_c));const pu=new he({color:3718648}),mu=new he({color:16347926}),gu=new he({color:16722565}),xu=new he({color:16436245}),h0=new Pn(24,.7,8,28,Math.PI);[{t:.14,mat:pu},{t:.25,mat:pu},{t:.37,mat:mu},{t:.49,mat:mu},{t:.62,mat:gu},{t:.73,mat:gu},{t:.85,mat:xu},{t:.93,mat:xu}].forEach(({t:S,mat:C})=>{const N=Gn.getPointAt(S),A=Gn.getTangentAt(S).normalize(),U=new P(h0,C);U.position.copy(N),U.rotation.y=Math.atan2(A.x,A.z),s.add(x(U))});const mr=new E(-516,.16,78),d0=-Math.PI/2;{const S=mr.x,C=mr.z,N=22,A=26,U=9.5,X=new ve({color:1976635,roughness:.4,metalness:.62}),ae=new ve({map:Fr(),roughness:.5,metalness:.25}),pe=new ve({color:988970,roughness:.35,metalness:.75}),Ce=ee[0],xe=ee[2],Oe=new P(new Y(N+10,.2,A+4),ae);Oe.position.set(S-4,.04,C);const $e=Oo(61695,12.6,8.6,!1);$e.position.set(S,.16,C),s.add(x(Oe),x($e));const He=new P(new Y(1.4,U,A),X);He.position.set(S+N/2,U/2,C);const ct=new P(new Y(N,U,1.4),X);ct.position.set(S,U/2,C-A/2);const mt=new P(new Y(N,U,1.4),X);mt.position.set(S,U/2,C+A/2);const bt=new P(new Y(N+2.4,1.1,A+2.4),pe);bt.position.set(S-.5,U+.55,C);const qt=new P(new Y(.6,.55,A+1.4),Ce);qt.position.set(S-N/2-.8,U+.3,C);const Tt=new P(new Y(.5,.4,A+2.4),xe);Tt.position.set(S-N/2-1.6,U+1.1,C);const je=zn(22,4.4,"PADDOCK CAR GARAGE","ENTER RACE CAR [F] • DRIVE TO START ARCH","#090e1c","#0c4a6e","#00f0ff");je.position.set(S-N/2-1.4,U+3.4,C),je.rotation.y=-Math.PI/2,s.add(x(He),x(ct),x(mt),x(bt),x(qt),x(Tt),x(je)),i.push({shape:"box",minX:S+N/2-.8,maxX:S+N/2+.8,minZ:C-A/2,maxZ:C+A/2,maxY:U+2}),i.push({shape:"box",minX:S-N/2,maxX:S+N/2,minZ:C-A/2-.8,maxZ:C-A/2+.8,maxY:U+2}),i.push({shape:"box",minX:S-N/2,maxX:S+N/2,minZ:C+A/2-.8,maxZ:C+A/2+.8,maxY:U+2}),o.push({minX:S-N/2,maxX:S+N/2,minZ:C-A/2,maxZ:C+A/2,color:"#00f0ff",label:"PIT"})}const vc=new ve({color:1976635,roughness:.55,metalness:.45}),u0=new ve({color:3359061,roughness:.72,metalness:.15}),_u=new ve({color:988970,roughness:.35,metalness:.75}),f0=ee[0];function gr({x:S,z:C,length:N,facing:A,accentHex:U,bannerTitle:X,bannerSub:ae}){const pe=new at;pe.position.set(S,0,C),A==="east"?pe.rotation.y=Math.PI/2:A==="west"?pe.rotation.y=-Math.PI/2:A==="north"&&(pe.rotation.y=Math.PI);const Ce=new he({color:U}),xe=new P(new Y(N,3.2,2),vc);xe.position.set(0,1.6,11.5);const Oe=new P(new Y(N,.5,.5),Ce);Oe.position.set(0,3.4,12.4),pe.add(xe,Oe),[{z:7.5,y:3,h:6,d:5.5,col:959977},{z:2,y:5.8,h:11.6,d:5.5,col:16722565},{z:-3.5,y:8.8,h:17.6,d:5.5,col:16436245},{z:-9,y:12,h:24,d:5.5,col:U}].forEach(Tt=>{const je=new P(new Y(N-1,Tt.h,Tt.d),u0);je.position.set(0,Tt.y,Tt.z);const Mt=new P(new Y(N-1,.42,.42),new he({color:Tt.col}));Mt.position.set(0,Tt.h+.25,Tt.z+Tt.d/2),pe.add(je,Mt)});const $e=new P(new Y(N+2,27,2.2),vc);$e.position.set(0,13.5,-12.6);const He=new P(new Y(N+3,1.4,26),_u);He.position.set(0,29.5,-.5),He.rotation.x=.08;const ct=new P(new Y(N+3,.75,.8),Ce);if(ct.position.set(0,28.4,12.6),pe.add($e,He,ct),X){const Tt=zn(Math.min(54,N*.42),6.2,X,ae,"#090e1c","#1e293b",`#${U.toString(16).padStart(6,"0")}`);Tt.position.set(0,33.4,11.8),pe.add(Tt)}s.add(x(pe));const mt=13.5,bt=N/2,qt=A==="north"||A==="south"?{shape:"box",minX:S-bt,maxX:S+bt,minZ:C-mt,maxZ:C+mt,maxY:32}:{shape:"box",minX:S-mt,maxX:S+mt,minZ:C-bt,maxZ:C+bt,maxY:32};i.push(qt),o.push({minX:qt.minX,maxX:qt.maxX,minZ:qt.minZ,maxZ:qt.maxZ,color:`#${U.toString(16).padStart(6,"0")}`,label:""})}gr({x:-1282,z:0,length:720,facing:"east",accentHex:16722565,bannerTitle:"NEON VICE GRAND PRIX ARENA",bannerSub:"WEST APEX STAND • VOLCANO & CRYSTAL SECTORS"}),gr({x:-892,z:-460,length:640,facing:"south",accentHex:3718648,bannerTitle:"NORTH GLACIER STAND",bannerSub:"CHICANE & VOLCANO OVERLOOK"}),gr({x:-892,z:460,length:640,facing:"north",accentHex:16436245,bannerTitle:"SOUTH OASIS PAVILION",bannerSub:"FINAL TURN GRANDSTAND"}),gr({x:-502,z:-235,length:340,facing:"west",accentHex:61695,bannerTitle:"EAST STRAIGHT STAND",bannerSub:"HIGH-SPEED MAIN STRAIGHT"}),gr({x:-502,z:265,length:290,facing:"west",accentHex:15235577,bannerTitle:"PIT LANE VIP STAND",bannerSub:"START / FINISH GRANDSTAND"});const Aa=[[-1282,-320,Math.PI/2],[-1282,0,Math.PI/2],[-1282,320,Math.PI/2],[-502,-340,-Math.PI/2],[-502,-100,-Math.PI/2],[-502,210,-Math.PI/2],[-502,370,-Math.PI/2],[-1120,-460,0],[-892,-460,0],[-660,-460,0],[-1080,460,Math.PI],[-720,460,Math.PI]],vu=new Gt(new et(.9,1.4,44,6),vc,Aa.length),Mu=new Gt(new Y(16,5.5,2.2),_u,Aa.length),yu=new Gt(new Y(14.5,4.2,.5),new he({color:16710083}),Aa.length);Aa.forEach(([S,C,N],A)=>{q.scale.set(1,1,1),q.rotation.set(0,N,0),q.position.set(S,22,C),q.updateMatrix(),vu.setMatrixAt(A,q.matrix);const U=Math.sin(N),X=Math.cos(N);q.rotation.set(.28,N,0),q.position.set(S+U*2.5,44.5,C+X*2.5),q.updateMatrix(),Mu.setMatrixAt(A,q.matrix),q.position.set(S+U*3.7,44.2,C+X*3.7),q.updateMatrix(),yu.setMatrixAt(A,q.matrix)}),[vu,Mu,yu].forEach(S=>{S.instanceMatrix.needsUpdate=!0,s.add(x(S))});const Mc=pr,p0=new E(0,1,0);function Ra(S,C,N){const A=Gn.getPointAt((S%1+1)%1),U=Gn.getTangentAt((S%1+1)%1).normalize(),X=new E().crossVectors(U,p0).normalize();return{x:A.x+X.x*C*N,z:A.z+X.z*C*N,yaw:Math.atan2(U.x,U.z)}}function Ca(S,C,N){if(S<-1258+N||S>-536-N||C<-436+N||C>436-N||S>-590&&C>-40-N&&C<110+N)return!1;const A=(25.5+N)*(25.5+N);for(let U=0;U<Mc.length;U++){const X=S-Mc[U].x,ae=C-Mc[U].z;if(X*X+ae*ae<A)return!1}return!0}const gs={embers:[],orbiters:[],auroraRings:[],windmills:[],palms:[],beams:[]},m0=new ve({color:14742270,roughness:.45,metalness:.15}),g0=new ve({color:8246268,roughness:.16,metalness:.55}),x0=new ve({color:1841431,roughness:.92,metalness:.2}),_0=new ve({color:2696484,roughness:.9,side:gt}),v0=new he({color:16347926}),M0=new as(1.35,0),y0=new he({color:16707722}),S0=new ve({color:1973067,roughness:.4,metalness:.65}),b0=new as(2.6,0),Su=new he({color:61695}),T0=new he({color:15235577}),w0=new he({color:16722565}),E0=new ve({color:16639626,roughness:.85}),A0=new ve({color:440020,roughness:.15,metalness:.6}),R0=new et(.32,.55,9,6),C0=new sa(3,1),P0=new ve({color:7877903,roughness:.9}),I0=new ve({color:2278750,roughness:.72});[{t:.1,side:-1,dist:50,scale:1,aurora:!0},{t:.19,side:-1,dist:52,scale:1.05,aurora:!1},{t:.24,side:1,dist:50,scale:1.05,aurora:!0}].forEach(({t:S,side:C,dist:N,scale:A,aurora:U})=>{const X=Ra(S,C,N),ae=18*A;if(!Ca(X.x,X.z,ae))return;const pe=new P(new et(16*A,22*A,3.6,12),m0);pe.position.set(X.x,1.8,X.z);const Ce=new P(new yn(6.5*A,26*A,6),g0);if(Ce.position.set(X.x,14.5*A,X.z),s.add(x(pe),x(Ce)),U){const xe=new P(new Pn(17*A,1,8,26),new he({color:3718648,transparent:!0,opacity:.78}));xe.position.set(X.x,22*A,X.z),xe.rotation.x=Math.PI/2.4,s.add(xe),gs.auroraRings.push({mesh:xe,baseY:22*A})}i.push({shape:"circle",cx:X.x,cz:X.z,r:ae,minX:X.x-ae,maxX:X.x+ae,minZ:X.z-ae,maxZ:X.z+ae,maxY:28})}),[{t:.34,side:1,dist:52,scale:1},{t:.42,side:1,dist:54,scale:1.05},{t:.5,side:-1,dist:54,scale:1.05}].forEach(({t:S,side:C,dist:N,scale:A})=>{const U=Ra(S,C,N),X=22*A;if(!Ca(U.x,U.z,X))return;const ae=new P(new et(17*A,24*A,6,12),x0);ae.position.set(U.x,3,U.z);const pe=new P(new yn(17*A,26*A,12,1,!0),_0);pe.position.set(U.x,18*A,U.z);const Ce=22*A,xe=new P(new et(7*A,7*A,1,12),v0);xe.position.set(U.x,Ce,U.z),s.add(x(ae),x(pe),x(xe));for(let Oe=0;Oe<3;Oe++){const $e=new P(M0,y0);$e.position.set(U.x+(Math.random()-.5)*9*A,Ce+1+Oe*5,U.z+(Math.random()-.5)*9*A),s.add($e),gs.embers.push({mesh:$e,baseX:U.x,baseZ:U.z,startY:Ce+.5,maxY:Ce+24*A,spread:9*A,speed:6.5+Oe*2.2})}i.push({shape:"circle",cx:U.x,cz:U.z,r:X,minX:U.x-X,maxX:U.x+X,minZ:U.z-X,maxZ:U.z+X,maxY:32})}),[{t:.58,side:-1,dist:50,scale:1.05},{t:.66,side:1,dist:52,scale:1.05},{t:.74,side:-1,dist:50,scale:1}].forEach(({t:S,side:C,dist:N,scale:A},U)=>{const X=Ra(S,C,N),ae=18*A;if(!Ca(X.x,X.z,ae))return;const pe=new P(new et(16*A,22*A,3.6,10),S0);pe.position.set(X.x,1.8,X.z),s.add(x(pe));const Ce=new P(new as(6.2*A,0),U%2===0?w0:Su);Ce.position.set(X.x,15.5*A,X.z),s.add(Ce),gs.orbiters.push({mesh:Ce,cx:X.x,cz:X.z,r:0,baseY:15.5*A,speed:1.1,phase:U});for(let xe=0;xe<2;xe++){const Oe=xe*Math.PI+U,$e=new P(b0,xe===0?Su:T0);$e.position.set(X.x+Math.cos(Oe)*17*A,13*A,X.z+Math.sin(Oe)*17*A),s.add($e),gs.orbiters.push({mesh:$e,cx:X.x,cz:X.z,r:17*A,baseY:13*A,speed:.85,phase:Oe})}i.push({shape:"circle",cx:X.x,cz:X.z,r:ae,minX:X.x-ae,maxX:X.x+ae,minZ:X.z-ae,maxZ:X.z+ae,maxY:26})}),[{t:.8,side:-1,dist:50,scale:1,windmill:!0},{t:.88,side:1,dist:50,scale:1,windmill:!1}].forEach(({t:S,side:C,dist:N,scale:A,windmill:U},X)=>{const ae=Ra(S,C,N),pe=18*A;if(!Ca(ae.x,ae.z,pe))return;const Ce=new P(new et(17*A,21*A,2.4,14),E0);Ce.position.set(ae.x,1.2,ae.z);const xe=new P(new Yl(10*A,16),A0);xe.rotation.x=-Math.PI/2,xe.position.set(ae.x,2.46,ae.z),s.add(x(Ce),x(xe));for(let Oe=0;Oe<3;Oe++){const $e=Oe/3*Math.PI*2+X,He=new at;He.position.set(ae.x+Math.cos($e)*13*A,2.3,ae.z+Math.sin($e)*13*A);const ct=new P(R0,P0);ct.position.y=4.5;const mt=new P(C0,I0);mt.position.y=9.2,He.add(ct,mt),s.add(He),gs.palms.push({grp:He,phase:$e})}if(U){const Oe=new P(new et(1.5,2.6,17,8),new ve({color:16708551,roughness:.55}));Oe.position.set(ae.x,10.5,ae.z);const $e=new at;$e.position.set(ae.x,17.5,ae.z+1.8);const He=new ve({color:16096779,roughness:.45});$e.add(new P(new Y(15,1.2,.22),He),new P(new Y(1.2,15,.22),He)),s.add(x(Oe),$e),gs.windmills.push($e)}i.push({shape:"circle",cx:ae.x,cz:ae.z,r:pe,minX:ae.x-pe,maxX:ae.x+pe,minZ:ae.z-pe,maxZ:ae.z+pe,maxY:26})});{const N=new P(new et(9,13,6,12),new ve({color:1976635,roughness:.4,metalness:.6}));N.position.set(-845,3,0);const A=new P(new et(3.2,5.2,34,12),new ve({color:16317180,roughness:.35}));A.position.set(-845,23,0);const U=new P(new et(4.1,4.6,7,12),f0);U.position.set(-845,23,0);const X=new at;X.position.set(-845,41,0);const ae=new he({color:6809849,transparent:!0,opacity:.25,side:gt,depthWrite:!1}),pe=new P(new yn(7,52,10,1,!0),ae);pe.rotation.z=-Math.PI/2,pe.position.x=26;const Ce=new P(new yn(7,52,10,1,!0),ae);Ce.rotation.z=Math.PI/2,Ce.position.x=-26,X.add(pe,Ce),s.add(x(N),x(A),x(U),X),gs.beams.push(X),i.push({shape:"circle",cx:-845,cz:0,r:13,minX:-858,maxX:-832,minZ:-13,maxZ:13,maxY:42})}const bu=[],yc=14;for(let S=1;S<=yc;S++){const C=S%yc/yc,N=Gn.getPointAt(C),A=Gn.getTangentAt(C).normalize();bu.push({pos:N,yaw:Math.atan2(A.x,A.z)})}const Pa=new at;Pa.add(new P(new Pn(22,.9,8,28,Math.PI),new he({color:16760331}))),Pa.visible=!1,s.add(Pa);const Ia={radar:null,windsock:null,beacons:[]};function L0(){const N=document.createElement("canvas");N.width=2048,N.height=2048;const A=N.getContext("2d"),U=xe=>(xe-482)/540*2048,X=xe=>(xe+380)/760*2048,ae=xe=>xe/540*2048,pe=xe=>xe/760*2048;A.fillStyle="#475569",A.fillRect(0,0,2048,2048),A.strokeStyle="rgba(15, 23, 42, 0.25)",A.lineWidth=2;for(let xe=0;xe<2048;xe+=64)A.beginPath(),A.moveTo(xe,0),A.lineTo(xe,2048),A.stroke();for(let xe=0;xe<2048;xe+=64)A.beginPath(),A.moveTo(0,xe),A.lineTo(2048,xe),A.stroke();A.lineCap="round",A.lineJoin="round",A.strokeStyle="#0b101b",A.lineWidth=pe(26),A.beginPath(),A.moveTo(U(482),X(0)),A.lineTo(U(706),X(0)),A.stroke(),A.lineWidth=ae(24),A.beginPath(),A.moveTo(U(565),X(0)),A.lineTo(U(565),X(58)),A.stroke(),A.lineWidth=ae(58),A.beginPath(),A.moveTo(U(548),X(-315)),A.quadraticCurveTo(U(706),X(-315),U(706),X(-230)),A.lineTo(U(706),X(250)),A.quadraticCurveTo(U(706),X(314),U(790),X(314)),A.lineTo(U(910),X(314)),A.stroke(),[-240,-165,-90].forEach(xe=>{A.lineWidth=ae(48),A.beginPath(),A.moveTo(U(548),X(xe)),A.quadraticCurveTo(U(706),X(xe),U(706),X(xe+70)),A.stroke()}),A.lineWidth=ae(48),A.beginPath(),A.moveTo(U(910),X(-314)),A.lineTo(U(790),X(-314)),A.quadraticCurveTo(U(706),X(-314),U(706),X(-240)),A.stroke(),A.fillStyle="#090d16",A.fillRect(U(883),X(-335),ae(54),pe(670)),A.fillStyle="#1e293b",A.fillRect(U(883),X(-368),ae(54),pe(33)),A.fillRect(U(883),X(335),ae(54),pe(33)),A.strokeStyle="#facc15",A.lineWidth=7,A.beginPath(),A.moveTo(U(548),X(-315)),A.quadraticCurveTo(U(706),X(-315),U(706),X(-230)),A.lineTo(U(706),X(250)),A.quadraticCurveTo(U(706),X(314),U(790),X(314)),A.lineTo(U(902),X(314)),A.stroke(),[-240,-165,-90].forEach(xe=>{A.beginPath(),A.moveTo(U(548),X(xe)),A.quadraticCurveTo(U(706),X(xe),U(706),X(xe+70)),A.stroke()}),A.lineWidth=4,A.beginPath(),A.moveTo(U(482),X(-1)),A.lineTo(U(674),X(-1)),A.stroke(),A.beginPath(),A.moveTo(U(482),X(1)),A.lineTo(U(674),X(1)),A.stroke(),A.strokeStyle="#00f0ff",A.lineWidth=5,A.strokeRect(U(882),X(-336),ae(56),pe(672)),A.strokeStyle="#f8fafc",A.lineWidth=5,A.beginPath(),A.moveTo(U(885),X(-332)),A.lineTo(U(885),X(332)),A.moveTo(U(935),X(-332)),A.lineTo(U(935),X(332)),A.stroke(),A.fillStyle="#f8fafc",[-324,306].forEach(xe=>{for(let Oe=-18;Oe<=18;Oe+=6)A.fillRect(U(910+Oe-1.2),X(xe),ae(2.4),pe(18))});for(let xe=-245;xe<=245;xe+=24)A.fillRect(U(909.2),X(xe-7),ae(1.6),pe(14));A.fillStyle="rgba(248, 250, 252, 0.92)",A.font="900 72px monospace",A.textAlign="center",A.textBaseline="middle",A.fillText("01",U(910),X(278)),A.save(),A.translate(U(910),X(-278)),A.rotate(Math.PI),A.fillText("19",0,0),A.restore(),A.fillStyle="#0b101b",A.beginPath(),A.arc(U(565),X(245),ae(28),0,Math.PI*2),A.fill(),A.strokeStyle="#ff2a85",A.lineWidth=10,A.beginPath(),A.arc(U(565),X(245),ae(16),0,Math.PI*2),A.stroke(),A.strokeStyle="#00f0ff",A.lineWidth=6,A.beginPath(),A.arc(U(565),X(245),ae(12),0,Math.PI*2),A.stroke(),A.fillStyle="#f8fafc",A.font="900 64px sans-serif",A.fillText("H",U(565),X(246));const Ce=new Jt(N);return Ce.anisotropy=_n,Ce.colorSpace=ft,Ce}const Sc=new P(new Y(540,.4,760),new ve({map:L0(),roughness:.62,metalness:.16}));Sc.position.set(752,-.19,0),Sc.receiveShadow=!n,s.add(x(Sc));const bc={x:565,z:245},La=910;function N0(S,C){return S>=La-36&&S<=La+36&&C>=-350&&C<=350}o.push({minX:La-27,maxX:La+27,minZ:-335,maxZ:335,color:"#22c55e",label:"RWY"}),new he({color:16317180});const Tc=new he({color:61695}),D0=new he({color:16436245}),O0=new he({color:15680580}),Tu=zn(24,4.4,"AIRPORT HELIPAD","NEON VICE CHOPPER • PRESS [F]","#090e1c","#831843","#00f0ff");Tu.position.set(bc.x,6.2,bc.z+32),s.add(x(Tu));function U0(){const S=document.createElement("canvas");S.width=256,S.height=256;const C=S.getContext("2d");C.fillStyle="rgba(14, 165, 233, 0.22)",C.fillRect(0,0,256,256),C.fillStyle="#00f0ff",C.fillRect(4,0,12,256),C.fillRect(240,0,12,256),C.fillStyle="#facc15",C.fillRect(20,0,6,256),C.fillRect(230,0,6,256),C.strokeStyle="#fef08a",C.lineWidth=22,C.lineCap="round",C.lineJoin="round",[96,224].forEach(A=>{C.beginPath(),C.moveTo(50,A+44),C.lineTo(128,A-32),C.lineTo(206,A+44),C.stroke()});const N=new Jt(S);return N.wrapS=N.wrapT=un,N.anisotropy=_n,N.colorSpace=ft,N}function F0(S){const C=document.createElement("canvas");C.width=256,C.height=256;const N=C.getContext("2d");N.fillStyle="#334155",N.fillRect(0,0,256,256);for(let U=0;U<256;U+=16)N.fillStyle="rgba(15, 23, 42, 0.35)",N.fillRect(U,0,5,256),N.fillStyle="rgba(226, 232, 240, 0.12)",N.fillRect(U+5,0,3,256);N.fillStyle="#0ea5e9",N.fillRect(0,36,256,30),N.fillStyle="#1e293b";for(let U=0;U<256;U+=32)N.fillRect(U,36,4,30);N.fillStyle=S,N.fillRect(0,74,256,12),N.fillStyle="#1e293b",N.fillRect(0,224,256,32);const A=new Jt(C);return A.wrapS=A.wrapT=un,A.repeat.set(3,1),A.colorSpace=ft,A}function B0(){const S=document.createElement("canvas");S.width=512,S.height=256;const C=S.getContext("2d"),N=C.createLinearGradient(0,0,0,256);N.addColorStop(0,"#0284c7"),N.addColorStop(.55,"#0c4a6e"),N.addColorStop(1,"#1e293b"),C.fillStyle=N,C.fillRect(0,0,512,256);for(let U=10;U<512;U+=32)C.fillStyle=U/32%3===0?"rgba(254, 240, 138, 0.32)":"rgba(186, 230, 253, 0.22)",C.fillRect(U,22,22,92),C.fillRect(U,134,22,96);C.fillStyle="#0f172a";for(let U=0;U<512;U+=32)C.fillRect(U,0,6,256);C.fillRect(0,0,512,16),C.fillRect(0,118,512,14),C.fillRect(0,238,512,18);const A=new Jt(S);return A.wrapS=A.wrapT=un,A.repeat.set(4,1),A.colorSpace=ft,A}function z0(){const S=document.createElement("canvas");S.width=128,S.height=128;const C=S.getContext("2d");C.clearRect(0,0,128,128),C.strokeStyle="rgba(203, 213, 225, 0.65)",C.lineWidth=3;for(let A=-128;A<256;A+=22)C.beginPath(),C.moveTo(A,0),C.lineTo(A+128,128),C.stroke(),C.beginPath(),C.moveTo(A+128,0),C.lineTo(A,128),C.stroke();C.fillStyle="#94a3b8",C.fillRect(0,0,128,8),C.fillRect(0,120,128,8);const N=new Jt(S);return N.wrapS=N.wrapT=un,N.repeat.set(20,1),N.colorSpace=ft,N}const Na=[{x:548,z:-315,yaw:Math.PI/2,label:"BAY 1: STARTER PROP"},{x:548,z:-240,yaw:Math.PI/2,label:"BAY 2: RAPTOR FIGHTER"},{x:548,z:-165,yaw:Math.PI/2,label:"BAY 3: VALKYRIE MK-II"},{x:548,z:-90,yaw:Math.PI/2,label:"BAY 4: APEX STEALTH"}],wu=[],wc=new ve({color:1976635,roughness:.35,metalness:.65}),xs=new ve({color:6583435,roughness:.35,metalness:.72}),k0=new ve({map:Fr(),color:4674921,roughness:.55}),G0=new he({color:14742270}),H0=[3718648,2278750,16436245,16722565],Eu=["#38bdf8","#22c55e","#facc15","#ff2a85"],Da=[];Na.forEach((S,C)=>{const X=new he({color:H0[C]}),ae=new ve({map:F0(Eu[C]),roughness:.42,metalness:.52});wu.push({minX:S.x-64/2,maxX:S.x+64/2+4,minZ:S.z-64/2,maxZ:S.z+64/2,height:26});const pe=new P(new Ft(68,62),k0);pe.rotation.x=-Math.PI/2,pe.position.set(S.x+1,.08,S.z);const Ce=new P(new Ft(58,1),D0);Ce.rotation.x=-Math.PI/2,Ce.position.set(S.x+2,.11,S.z),s.add(x(pe),x(Ce));const xe=new P(new Y(1.8,26,64),ae);xe.position.set(S.x-64/2,26/2,S.z);const Oe=new P(new Y(64,26,1.8),ae);Oe.position.set(S.x,26/2,S.z-64/2);const $e=new P(new Y(64,26,1.8),ae);$e.position.set(S.x,26/2,S.z+64/2);const He=new P(new Y(67,2,67),wc);He.position.set(S.x,27,S.z);const ct=new P(new Y(56,2.4,48),xs);ct.position.set(S.x,26+2.8,S.z);const mt=new P(new Y(1.2,1.2,67),X);mt.position.set(S.x+64/2+.8,26+.8,S.z);const bt=new P(new Y(2.4,26,2.4),Fe);bt.position.set(S.x+64/2,26/2,S.z-64/2+.6);const qt=new P(new Y(2.4,26,2.4),Fe);qt.position.set(S.x+64/2,26/2,S.z+64/2-.6);const Tt=zn(38,5.6,S.label,"BOARD [F] • TAXI TO RUNWAY 01","#090e1c","#1e293b",Eu[C]);Tt.position.set(S.x+64/2+1.4,26+5.2,S.z),Tt.rotation.y=Math.PI/2,s.add(x(xe),x(Oe),x($e),x(He),x(ct),x(mt),x(bt),x(qt),x(Tt)),[-16,16].forEach(je=>{Da.push([S.x-12,26-.5,S.z+je]),Da.push([S.x+12,26-.5,S.z+je])}),i.push({shape:"box",minX:S.x-64/2-1,maxX:S.x-64/2+1,minZ:S.z-64/2,maxZ:S.z+64/2,maxY:29}),i.push({shape:"box",minX:S.x-64/2,maxX:S.x+64/2,minZ:S.z-64/2-1,maxZ:S.z-64/2+1,maxY:29}),i.push({shape:"box",minX:S.x-64/2,maxX:S.x+64/2,minZ:S.z+64/2-1,maxZ:S.z+64/2+1,maxY:29})});const Ec=new Gt(new Y(16,.35,2),G0,Da.length);Da.forEach(([S,C,N],A)=>{q.position.set(S,C,N),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Ec.setMatrixAt(A,q.matrix)}),Ec.instanceMatrix.needsUpdate=!0,s.add(x(Ec));const Au=zn(34,5.6,"RUNWAY 01 TAKEOFF (670m)","TURN NORTH • [W]+[SHIFT] THEN [SPACE]","#090e1c","#064e3b","#22c55e");Au.position.set(812,7.8,352),s.add(x(Au));const Ru=U0(),V0=new he({map:Ru,transparent:!0,opacity:.94,side:gt,depthWrite:!1}),Yi=new P(new $t,V0);Yi.frustumCulled=!1,Yi.renderOrder=6,Yi.visible=!1,s.add(Yi);const W0=new he({color:61695,transparent:!0,opacity:.85,side:gt,depthWrite:!1}),qi=new P(new $t,W0);qi.frustumCulled=!1,qi.renderOrder=7,qi.visible=!1,s.add(qi);let Ac=[];function X0(S,C=3){if(!S){Yi.visible=!1,qi.visible=!1,Ac=[];return}const N=Na[C]||Na[3],A=C===3?[new E(556,.24,-90),new E(648,.24,-82),new E(706,.24,-35),new E(706,.24,120),new E(706,.24,255),new E(740,.24,305),new E(820,.24,316),new E(900,.24,310),new E(910,.24,275),new E(910,.24,160)]:[new E(556,.24,N.z),new E(644,.24,N.z+12),new E(706,.24,N.z+68),new E(706,.24,120),new E(706,.24,255),new E(740,.24,305),new E(820,.24,316),new E(900,.24,310),new E(910,.24,275),new E(910,.24,160)],U=new xh(A,!1,"catmullrom",.42),X=Math.max(10,U.getLength()),ae=Math.min(200,Math.max(40,Math.floor(X/4.5))),pe=5.5,Ce=[],xe=[],Oe=[],$e=[];for(let ct=0;ct<=ae;ct++){const mt=ct/ae,bt=U.getPointAt(mt),qt=U.getTangentAt(mt).normalize(),Tt=new E().crossVectors(qt,uu).normalize();Ce.push(bt.x-Tt.x*pe,.24,bt.z-Tt.z*pe),Ce.push(bt.x+Tt.x*pe,.24,bt.z+Tt.z*pe);const je=mt*X/8.5;if(xe.push(0,je,1,je),(ct%6===0||ct===ae)&&$e.push(bt.clone()),ct<ae){const Mt=ct*2,_s=ct*2+1,pn=(ct+1)*2,Fn=(ct+1)*2+1;Oe.push(Mt,_s,pn,_s,Fn,pn)}}Yi.geometry.dispose();const He=new $t;He.setAttribute("position",new Nt(Ce,3)),He.setAttribute("uv",new Nt(xe,2)),He.setIndex(Oe),He.computeBoundingSphere(),Yi.geometry=He,Yi.visible=!0,qi.geometry.dispose(),qi.geometry=mp(U,pe+.2,.48,ae,.22),qi.visible=!0,Ac=$e}const qs=new ve({color:14870768,roughness:.45,metalness:.25}),Y0=new ve({color:1013358,roughness:.35,metalness:.6}),Oa=new ve({map:B0(),roughness:.15,metalness:.72});{const N=new P(new Y(24,9,24),qs);N.position.set(808,4.5,-155);const A=new P(new et(5.5,7.5,42,8),Y0);A.position.set(808,27,-155);const U=new P(new et(12.5,9.5,3,10),qs);U.position.set(808,48.5,-155);const X=new P(new et(12.2,9.8,8.5,10),Oa);X.position.set(808,54,-155);const ae=new P(new et(14,13,1.8,10),wc);ae.position.set(808,59,-155);const pe=new P(new Pn(13.6,.35,8,24),Tc);pe.rotation.x=Math.PI/2,pe.position.set(808,58.2,-155),s.add(x(N),x(A),x(U),x(X),x(ae),x(pe));const Ce=new at;Ce.position.set(808,63,-155);const xe=new P(new et(1,1.4,5,8),xs),Oe=new P(new Y(11,2.2,.8),qs);Oe.position.y=3.2;const $e=new P(new In(.6,8,8),O0);$e.position.y=5,Ce.add(xe,Oe,$e),s.add(Ce),Ia.radar=Ce,Ia.beacons.push({mesh:$e,phase:0}),i.push({shape:"box",minX:795,maxX:821,minZ:-168,maxZ:-142,maxY:64})}{const N=new P(new Y(42,16,140),Oa);N.position.set(812,8,80);const A=new P(new Y(34,9,112),Oa);A.position.set(812,20.5,80);const U=new P(new Y(56,2.2,152),qs);U.position.set(812,26.2,80);const X=new P(new Y(56.6,.8,152.6),Tc);X.position.set(812,27.6,80);const ae=new P(new Y(18,2,124),new he({color:12248829}));ae.position.set(812,27.8,80);const pe=zn(46,6.4,"NEON VICE INTERNATIONAL TERMINAL","GATES A1-A3 • DEPARTURES & RUNWAY 01","#090e1c","#0c4a6e","#00f0ff");pe.position.set(788,31.5,80),pe.rotation.y=-Math.PI/2,s.add(x(N),x(A),x(U),x(X),x(ae),x(pe)),[32,80,128].forEach((Ce,xe)=>{const Oe=new P(new Y(28,4.2,5.2),qs);Oe.position.set(778,9.5,Ce);const $e=new P(new Y(26,1.8,5.4),Tc);$e.position.set(778,9.8,Ce);const He=new P(new et(3.4,3.4,11.5,10),xs);He.position.set(764,5.75,Ce);const ct=zn(10,2.8,`GATE A${xe+1}`,"BOARDING","#090e1c","#064e3b","#22c55e");ct.position.set(764,13.5,Ce),ct.rotation.y=-Math.PI/2,s.add(x(Oe),x($e),x(He),x(ct))}),i.push({shape:"box",minX:789,maxX:835,minZ:8,maxZ:152,maxY:28})}{const N=new P(new et(.25,.35,13,8),qs);N.position.set(858,6.5,248);const A=new at;A.position.set(858,12.6,248);const U=new he({color:16347926,side:gt}),X=new he({color:16317180,side:gt});for(let ae=0;ae<4;ae++){const pe=new P(new et(.75-ae*.12,.87-ae*.12,1.4,8,1,!0),ae%2===0?U:X);pe.rotation.z=Math.PI/2,pe.position.x=.9+ae*1.35,A.add(pe)}s.add(x(N),A),Ia.windsock=A}{const S=new ve({color:14870768,roughness:.25,metalness:.65}),C=new et(4.5,4.5,22,12);C.rotateZ(Math.PI/2),[540,582].forEach(A=>{const U=new P(C,S);U.position.set(A,5.8,344);const X=new P(new et(4.62,4.62,2.2,12),Fe);X.rotation.z=Math.PI/2,X.position.set(A,5.8,344);const ae=new P(new Y(2,3.2,7.4),xs);ae.position.set(A-7,1.6,344);const pe=new P(new Y(2,3.2,7.4),xs);pe.position.set(A+7,1.6,344),s.add(x(U),x(X),x(ae),x(pe)),i.push({shape:"box",minX:A-12,maxX:A+12,minZ:338,maxZ:350,maxY:11})});const N=zn(20,4,"JET-A1 FUEL DEPOT","NO SMOKING • AVIATION GRADE","#090e1c","#9a3412","#facc15");N.position.set(561,8.5,330),s.add(x(N))}const q0=new he({map:z0(),transparent:!0,side:gt,depthWrite:!1}),Z0=[{x:486,z:-198,len:360,rotY:Math.PI/2},{x:486,z:198,len:360,rotY:Math.PI/2},{x:1018,z:0,len:752,rotY:Math.PI/2},{x:752,z:-376,len:532,rotY:0},{x:752,z:376,len:532,rotY:0}],Rc=[];Z0.forEach(S=>{const C=new P(new Ft(S.len,5.2),q0);C.position.set(S.x,4.6,S.z),C.rotation.y=S.rotY;const N=new P(new Y(S.len,.25,.25),xs);N.position.set(S.x,7.25,S.z),N.rotation.y=S.rotY,s.add(x(C),x(N));const A=Math.floor(S.len/36);for(let U=0;U<=A;U++){const X=-S.len/2+U/A*S.len,ae=S.rotY===0?S.x+X:S.x,pe=S.rotY===0?S.z:S.z+X;Rc.push([ae,pe])}});const Cc=new Gt(new et(.22,.28,7.6,5),xs,Rc.length);Rc.forEach(([S,C],N)=>{q.position.set(S,3.8,C),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Cc.setMatrixAt(N,q.matrix)}),Cc.instanceMatrix.needsUpdate=!0,s.add(x(Cc)),[-17,17].forEach(S=>{const C=new P(new Y(7.5,4.8,5),qs);C.position.set(498,2.4,S);const N=new P(new Y(7.7,1.8,5.2),Oa);N.position.set(498,3.2,S);const A=new P(new Y(9,.6,6.4),wc);A.position.set(498,5.1,S),s.add(x(C),x(N),x(A)),i.push({shape:"box",minX:494,maxX:502,minZ:S-2.8,maxZ:S+2.8,maxY:6})});const Pc=[[594,-348],[594,-202],[594,-52],[762,-210],[762,-10],[762,180],[630,290]],Ic=new Gt(new et(.45,.75,28,6),xs,Pc.length),Lc=new Gt(new Y(5.5,2.2,1.4),new he({color:16710083}),Pc.length);Pc.forEach(([S,C],N)=>{q.scale.set(1,1,1),q.rotation.set(0,0,0),q.position.set(S,14,C),q.updateMatrix(),Ic.setMatrixAt(N,q.matrix),q.position.set(S,28.4,C),q.updateMatrix(),Lc.setMatrixAt(N,q.matrix)}),Ic.instanceMatrix.needsUpdate=!0,Lc.instanceMatrix.needsUpdate=!0,s.add(x(Ic),x(Lc));const Cu=new P(new Y(888,.4,72),new ve({color:1976635,roughness:.68}));Cu.position.set(0,-.15,480),s.add(x(Cu));const K0=[959977,15485081,1096065,16096779,9133302,440020];[-350,-225,-100,100,225,350].forEach((S,C)=>{const U=11+C%2*5,X=new P(new Y(54,U,28),me[C%me.length]);X.position.set(S,U/2,476);const ae=new P(new Y(57,.7,31),new he({color:K0[C]}));ae.position.set(S,U+.35,476),s.add(x(X),x(ae));const pe={shape:"box",minX:S-54/2,maxX:S+54/2,minZ:476-28/2,maxZ:476+28/2,maxY:U};i.push(pe),o.push({...pe,color:"#38bdf8",label:""})});const Pu=new P(new Y(28,.6,130),new ve({color:3359061,roughness:.5}));Pu.position.set(0,-.25,580),s.add(x(Pu)),o.push({minX:-14,maxX:14,minZ:515,maxZ:645,color:"#38bdf8",label:"PIER"});const Nc=[new E(910,54,-470),new E(760,88,-820),new E(220,116,-920),new E(-460,128,-740),new E(-1020,124,-220),new E(-960,114,380),new E(-340,102,760),new E(340,92,760),new E(910,72,520),new E(910,46,20)],$0=new Pn(32,1.8,8,28),Dc=Nc.map((S,C)=>{const N=new he({color:16760331,transparent:!0,opacity:.94}),A=new P($0,N);return A.position.copy(S),A.lookAt(Nc[(C+1)%Nc.length]),A.visible=!1,s.add(A),{pos:S,mesh:A,mat:N,passed:!1}});function J0(S){Dc.forEach(C=>{C.mesh.visible=S})}function Q0(){Dc.forEach(S=>{S.passed=!1,S.mat.color.setHex(16760331),S.mat.opacity=.94,S.mesh.visible=!0})}const xr=new ve({color:14870768,roughness:.85}),Ua=n?24:44,j0=new ve({color:6044193,roughness:.92}),eg=new et(.24,.44,3.6,6),Iu=new sa(1.95,1),Fa=new Gt(eg,j0,Ua),Ba=new Gt(Iu,new ve({color:2278750,roughness:.76}),Ua),za=new Gt(Iu,new ve({color:16020150,roughness:.65}),Ua);s.add(Fa,Ba,za);const ka=g*2*(g*2)*2,Lu=new ve({color:1976635,metalness:.75,roughness:.3}),_r=new he({color:16707722}),Zs=new he({map:di,color:16638023,transparent:!0,opacity:.65,blending:Yr,depthWrite:!1}),Ga=new Gt(new et(.11,.16,7.6,5),Lu,ka),Ha=new Gt(new Y(1.8,.16,.22),Lu,ka),Va=new Gt(new Y(.9,.2,.38),_r,ka),Nu=new Ft(14,14);Nu.rotateX(-Math.PI/2);const Wa=new Gt(Nu,Zs,ka);s.add(Ga,Ha,Va,Wa);const vr=[],Mr=[[],[],[],[]],yr=[[],[],[],[]],Sr=[[],[],[],[]],Ks=[[],[],[],[]],br=[[],[],[],[]],$s=[[],[],[],[]],Xa=new Y(1,1,1),tg=new et(.86,1,1,16);let Yn=0,Zi=0,Ya=0,Du=0,Ou=0;function Oc(S,C,N){if(Ya>=Ua)return;const A=.88+N*17%8*.05,U=N*37%628/100;q.position.set(S,1.8*A,C),q.rotation.set(0,U,0),q.scale.set(A,A,A),q.updateMatrix(),Fa.setMatrixAt(Ya,q.matrix),q.position.set(S,4.65*A,C),q.rotation.set(.15,U,-.1),q.scale.set(1.18*A,.92*A,1.18*A),q.updateMatrix(),N%2===0?Ba.setMatrixAt(Du++,q.matrix):za.setMatrixAt(Ou++,q.matrix),Ya++}function Uu(S,C,N){q.rotation.set(0,0,0),q.scale.set(1,1,1),q.position.set(S,3.8,C),q.updateMatrix(),Ga.setMatrixAt(Zi,q.matrix),q.position.set(S+N*.8,7.5,C),q.updateMatrix(),Ha.setMatrixAt(Zi,q.matrix),q.position.set(S+N*1.45,7.36,C),q.updateMatrix(),Va.setMatrixAt(Zi,q.matrix),q.position.set(S+N*2.4,.1,C),q.updateMatrix(),Wa.setMatrixAt(Zi,q.matrix),Zi++}function Tr(S,C,N,A,U,X,ae,pe=!0,Ce=null,xe=0,Oe=0){const $e=X%me.length,He=X%ee.length,ct=me[$e],mt=Ce?4:X%5,bt=[];let qt,Tt;if(mt===2&&ae&&N>=18&&A>=18){const je=Math.min(N,A)*.48;qt=new P(tg,ct),qt.scale.set(je,U,je),qt.position.set(S,U/2,C),bt.push({pool:"halo",c:He,i:br[He].length}),br[He].push({x:S,y:U*.78,z:C,r:je+.5}),bt.push({pool:"spire",c:He,i:Ks[He].length}),Ks[He].push({x:S,y:U+7,z:C,sx:1,sy:14,sz:1}),Tt={shape:"circle",cx:S,cz:C,r:je,minX:S-je,maxX:S+je,minZ:C-je,maxZ:C+je,maxY:U}}else{if(qt=new P(Xa,ct),qt.scale.set(N,U,A),qt.position.set(S,U/2,C),mt===0&&ae&&N>=16&&A>=16){const je=(X+1)%me.length;bt.push({pool:"boxDeco",c:je,i:yr[je].length}),yr[je].push({x:S,y:U+6,z:C,sx:N*.72,sy:12,sz:A*.72}),bt.push({pool:"spire",c:He,i:Ks[He].length}),Ks[He].push({x:S,y:U+18,z:C,sx:.6,sy:12,sz:.6})}else if(mt===1&&N>=14&&A>=14){const je=(X+2)%me.length,Mt=Math.min(N,A)*.68;bt.push({pool:"coneDeco",c:je,i:Sr[je].length}),Sr[je].push({x:S,y:U+5.5,z:C,r:Mt,sy:11})}bt.push({pool:"trim",c:He,i:Mr[He].length}),Mr[He].push({x:S,y:U+.25,z:C,sx:N+.35,sy:.55,sz:A+.35}),Tt={shape:"box",minX:S-N/2,maxX:S+N/2,minZ:C-A/2,maxZ:C+A/2,maxY:Ce?U-.5:U}}if(Ce&&Je(Ce,S,U+.52,C,xe,Oe,N,A),!n&&Math.hypot(S,C)<220&&(qt.castShadow=!0),qt.receiveShadow=!n,s.add(x(qt)),pe&&ae&&mt!==2&&N>=18&&A>=18){const je=X%z.length;X%3===0?(bt.push({pool:"billboard",c:je,i:$s[je].length}),$s[je].push({x:S,y:Math.min(U-6,18),z:C-A/2-.25,rotY:Math.PI})):X%3===1&&(bt.push({pool:"billboard",c:je,i:$s[je].length}),$s[je].push({x:S+N/2+.25,y:Math.min(U-6,18),z:C,rotY:Math.PI/2}))}i.push(Tt),h.push({mesh:qt,collider:Tt,hp:2,destroyed:!1,collapsing:!1,decoRefs:bt,decoCleared:!1})}const ng=new Set(["0,0","1,0","0,1","1,1","2,-3","3,-3","2,-2","3,-2","-3,2","-2,2","-3,3","-2,3"]),ig=new Map([["1,-1","COBALT SKYLINE HELIPAD"],["-3,-3","NORTH-WEST PLAZA HELIPAD"],["3,2","SOUTH-EAST TOWER HELIPAD"]]);for(let S=-g;S<g;S++)for(let C=-g;C<g;C++){if(ng.has(`${S},${C}`))continue;const N=(S+.5)*f,A=(C+.5)*f,U=(T(S)?p:_)/2,X=(T(S+1)?p:_)/2,ae=(T(C)?p:_)/2,pe=(T(C+1)?p:_)/2,Ce=S*f+U+.6,xe=(S+1)*f-X-.6,Oe=C*f+ae+.6,$e=(C+1)*f-pe-.6,He=xe-Ce,ct=$e-Oe,mt=(Ce+xe)/2,bt=(Oe+$e)/2;Uu(Ce+1,Oe+1.5,-1),Uu(xe-1,$e-1.5,1);const qt=le.get(`${S},${C}`),Tt=Math.hypot(N,A)<185,je=ig.get(`${S},${C}`)||null;if(qt==="z"&&!je){const Mt=(He-m)/2;vr.push({x:Ce+Mt/2,z:bt,w:Mt,d:ct},{x:xe-Mt/2,z:bt,w:Mt,d:ct}),Tr(Ce+Mt/2,bt,Math.max(9,Mt-3.2),Math.max(14,ct-4.5),22+Yn*13%36,Yn,Tt,!1),Tr(xe-Mt/2,bt,Math.max(9,Mt-3.2),Math.max(14,ct-4.5),26+Yn*17%42,Yn+1,Tt,!1)}else if(qt==="x"&&!je){const Mt=(ct-m)/2;vr.push({x:mt,z:Oe+Mt/2,w:He,d:Mt},{x:mt,z:$e-Mt/2,w:He,d:Mt}),Tr(mt,Oe+Mt/2,Math.max(14,He-4.5),Math.max(9,Mt-3.2),20+Yn*11%34,Yn,Tt,!1),Tr(mt,$e-Mt/2,Math.max(14,He-4.5),Math.max(9,Mt-3.2),28+Yn*19%40,Yn+1,Tt,!1)}else{vr.push({x:mt,z:bt,w:He,d:ct}),T(S)&&T(C)&&Oc(Ce+2.2,$e-2.2,Yn);const Mt=Math.min(He-4.5,20+Yn*7%8),_s=Math.min(ct-4.5,20+Yn*11%8),pn=je?56:Tt?46+Yn*19%78:18+Yn*13%42;Tr(mt,bt,Mt,_s,pn,Yn,Tt,!je,je,mt,$e-1.5)}Yn++}[[20,90],[92,90],[20,20],[92,20]].forEach(([S,C],N)=>Oc(S,C,N+1)),[-360,-180,-45,45,180,360].forEach((S,C)=>Oc(S,502,C+1));const Uc=new Gt(new Y(1,.16,1),xr,vr.length);vr.forEach((S,C)=>{q.position.set(S.x,.1,S.z),q.rotation.set(0,0,0),q.scale.set(S.w,1,S.d),q.updateMatrix(),Uc.setMatrixAt(C,q.matrix)}),Uc.instanceMatrix.needsUpdate=!0,s.add(x(Uc));const Js={trim:[],boxDeco:[],coneDeco:[],spire:[],halo:[],billboard:[]},sg=new yn(1,1,4),Fu=new Pn(1,.032,6,20);Fu.rotateX(Math.PI/2);for(let S=0;S<4;S++){if(Mr[S].length>0){const C=new Gt(Xa,ee[S],Mr[S].length);Mr[S].forEach((N,A)=>{q.position.set(N.x,N.y,N.z),q.rotation.set(0,0,0),q.scale.set(N.sx,N.sy,N.sz),q.updateMatrix(),C.setMatrixAt(A,q.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(x(C)),Js.trim[S]=C}if(yr[S].length>0){const C=new Gt(Xa,me[S],yr[S].length);yr[S].forEach((N,A)=>{q.position.set(N.x,N.y,N.z),q.rotation.set(0,0,0),q.scale.set(N.sx,N.sy,N.sz),q.updateMatrix(),C.setMatrixAt(A,q.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(x(C)),Js.boxDeco[S]=C}if(Sr[S].length>0){const C=new Gt(sg,me[S],Sr[S].length);Sr[S].forEach((N,A)=>{q.position.set(N.x,N.y,N.z),q.rotation.set(0,Math.PI/4,0),q.scale.set(N.r,N.sy,N.r),q.updateMatrix(),C.setMatrixAt(A,q.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(x(C)),Js.coneDeco[S]=C}if(Ks[S].length>0){const C=new Gt(Xa,ee[S],Ks[S].length);Ks[S].forEach((N,A)=>{q.position.set(N.x,N.y,N.z),q.rotation.set(0,0,0),q.scale.set(N.sx,N.sy,N.sz),q.updateMatrix(),C.setMatrixAt(A,q.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(x(C)),Js.spire[S]=C}if(br[S].length>0){const C=new Gt(Fu,ee[S],br[S].length);br[S].forEach((N,A)=>{q.position.set(N.x,N.y,N.z),q.rotation.set(0,0,0),q.scale.set(N.r,N.r,N.r),q.updateMatrix(),C.setMatrixAt(A,q.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(x(C)),Js.halo[S]=C}if($s[S].length>0){const C=new Gt(de,z[S],$s[S].length);$s[S].forEach((N,A)=>{q.position.set(N.x,N.y,N.z),q.rotation.set(0,N.rotY,0),q.scale.set(1,1,1),q.updateMatrix(),C.setMatrixAt(A,q.matrix)}),C.instanceMatrix.needsUpdate=!0,s.add(x(C)),Js.billboard[S]=C}}Fa.count=Ya,Ba.count=Du,za.count=Ou,Ga.count=Zi,Ha.count=Zi,Va.count=Zi,Wa.count=Zi,[Fa,Ba,za,Ga,Ha,Va,Wa].forEach(S=>{S.instanceMatrix.needsUpdate=!0,x(S)});const Bu=[1096065,16347926,3900150,15485081,15381256,9133302,1357990,15680580,2282478,8702998],qa=[{name:"Apex Viper GT",carType:"car2",url:"./models/car2.glb",rotY:0,size:6.4},{name:"Cyber Volt X",carType:"hyper",url:"./models/car3.glb",rotY:0,size:6.7},{name:"Plasma Phantom",carType:"car4",url:"./models/car4.glb",rotY:Math.PI,size:6.5},{name:"Quantum Eclipse",carType:"car5",url:"./models/car5.glb",rotY:0,size:6.5},{name:"Nova Hyperion",carType:"car6",url:"./models/car6.glb",rotY:Math.PI,size:6.8},{name:"Lamborghini Aventador SVJ",carType:"lambo",url:"./models/lambo.glb",rotY:0,size:6.4}],Fc=[-378,-324,-270,-216,-54,0,108,216,270,324,378],Bc={};qa.forEach(S=>{Bc[S.url]=[]});const og=n?10:16;for(let S=0;S<og;S++){const C=S%2===0?"x":"z",N=S%4<2?1:-1,A=Fc[S%Fc.length],U=N*3.8,X=-M+45+S*67%(M*2-90),ae=C==="x"?N>0?Math.PI/2:-Math.PI/2:N>0?0:Math.PI,pe=qa[S%qa.length],Ce=Bu[(S*3+1)%Bu.length],xe=new at;C==="x"?xe.position.set(X,.11,A+U):xe.position.set(A-U,.11,X),xe.rotation.y=ae,s.add(xe),Bc[pe.url].push({holder:xe,rotY:pe.rotY,paintHex:Ce});const Oe=15+S%6*3.2;u.push({mesh:xe,name:pe.name,carType:pe.carType,paintHex:Ce,axis:C,dir:N,roadCoord:A,laneOffset:U,homeRotY:ae,maxSpeed:Oe,currentSpeed:Oe,limit:M-12,isStolen:!1,isDestroyed:!1,returningToPath:!1})}function rg(S,C,N){let A="x",U=0,X=1/0;for(const pe of Fc){const Ce=Math.abs(C.z-pe);Ce<X&&(X=Ce,A="x",U=pe);const xe=Math.abs(C.x-pe);xe<X&&(X=xe,A="z",U=pe)}const ae=A==="x"?Math.sin(N)>=0?1:-1:Math.cos(N)>=0?1:-1;S.axis=A,S.dir=ae,S.roadCoord=U,S.laneOffset=ae*3.8,S.homeRotY=A==="x"?ae>0?Math.PI/2:-Math.PI/2:ae>0?0:Math.PI,S.mesh.position.set(C.x,.11,C.z),S.mesh.rotation.y=N,S.currentSpeed=4,S.returningToPath=!0,S.isStolen=!1}qa.forEach(({url:S,size:C})=>{Im.load(S,N=>{const A=N.scene;A.updateMatrixWorld(!0);const U=[];A.traverse(xe=>{if(!xe.isMesh)return;const Oe=xe.name.toLowerCase(),He=new Kt().setFromObject(xe).getSize(new E);if(He.y<Math.max(He.x,He.z)*.035&&(He.x>1.2||He.z>1.2)||Oe.includes("floor")||Oe.includes("ground")||Oe.includes("shadow")||Oe.includes("plane")||Oe.includes("base")){xe.visible=!1;return}xe.castShadow=!1,xe.receiveShadow=!n,U.push(xe)});const X=new Kt;U.forEach(xe=>X.expandByObject(xe));const ae=X.getSize(new E);A.scale.setScalar(C/(Math.max(ae.x,ae.y,ae.z)||1)),A.updateMatrixWorld(!0);const pe=new Kt;U.forEach(xe=>pe.expandByObject(xe));const Ce=pe.getCenter(new E);A.position.set(-Ce.x,-pe.min.y,-Ce.z),Bc[S].forEach(({holder:xe,rotY:Oe,paintHex:$e})=>{const He=A.clone(!0);He.traverse(mt=>{if(!mt.isMesh||!mt.material)return;const bt=(mt.name||"").toLowerCase(),Tt=(Array.isArray(mt.material)?mt.material:[mt.material]).map(je=>{const Mt=(je.name||"").toLowerCase();if(je.transparent||Mt.includes("glass")||Mt.includes("window")||Mt.includes("windshield")||Mt.includes("tire")||Mt.includes("tyre")||Mt.includes("rubber")||Mt.includes("wheel")||Mt.includes("rim")||Mt.includes("brake")||Mt.includes("light")||Mt.includes("lamp")||Mt.includes("exhaust")||Mt.includes("interior")||Mt.includes("seat")||bt.includes("wheel")||bt.includes("tire")||bt.includes("glass")||bt.includes("light")||!je.color)return je;if(je.color.r*.299+je.color.g*.587+je.color.b*.114>.14||je.map){const Fn=je.clone();return Fn.color.setHex($e),Fn.metalness!==void 0&&(Fn.metalness=.72),Fn.roughness!==void 0&&(Fn.roughness=.22),Fn}return je});mt.material=Array.isArray(mt.material)?Tt:Tt[0]});const ct=new at;ct.rotation.y=Oe,ct.add(He),xe.add(ct)})})});const zc={};if(e)try{const S=new aa(e),C=[["FROST DAYLIGHT",3718648,16777215,12248829],["NIGHT NEON",461594,61695,15235577],["SATURN HORIZON",959977,16707722,16096779],["GARGANTUA ECLIPSE",3359061,16710083,16347926]];for(const[N,A,U,X]of C){const ae=new tm;ae.background=new dt(A);const pe=new P(new Ft(60,18),new he({color:U,side:gt}));pe.position.set(0,18,-35),ae.add(pe);const Ce=new P(new Ft(60,18),new he({color:X,side:gt}));Ce.position.set(0,18,35),ae.add(Ce),zc[N]=S.fromScene(ae,.04).texture}S.dispose()}catch{}const wr=["FROST DAYLIGHT","NIGHT NEON","SATURN HORIZON","GARGANTUA ECLIPSE"],Ki=new kd(13362687,38e-5);s.fog=Ki;let Za=0;function kc(S){Za=(S%wr.length+wr.length)%wr.length;const C=wr[Za];if(O.visible=!1,j.visible=!1,C==="FROST DAYLIGHT"){b.visible=!0,v.visible=!1;const N=new E().setFromSphericalCoords(1,pt.degToRad(62),pt.degToRad(135));b.material.uniforms.turbidity.value=2,b.material.uniforms.rayleigh.value=1.6,b.material.uniforms.mieCoefficient.value=.002,b.material.uniforms.mieDirectionalG.value=.75,b.material.uniforms.sunPosition.value.copy(N),y.color.setHex(16777215),L.visible=!0,L.position.copy(N).multiplyScalar(1400),s.background=new dt(8176890),Ki.color.setHex(13362687),Ki.density=38e-5,Ge.color.setHex(14742270),Ge.groundColor.setHex(9741240),Ge.intensity=1.35,Ee.color.setHex(15792639),Ee.intensity=2.2,Ee.position.copy(N).multiplyScalar(260),zt.color.setHex(12248829),zt.intensity=.55,te.map=kt,W.map=fn,F.map=Mn,me.forEach((A,U)=>{A.map=ie[U],A.needsUpdate=!0}),It.color.setHex(13358561),xr.color.setHex(14870768),_r.color.setHex(14742270),Zs.opacity=.15}else if(C==="NIGHT NEON")b.visible=!1,v.visible=!0,y.color.setHex(15235577),L.visible=!0,L.position.set(700,620,-900),s.background=new dt(329750),Ki.color.setHex(593444),Ki.density=56e-5,Ge.color.setHex(3718648),Ge.groundColor.setHex(3868516),Ge.intensity=1.85,Ee.color.setHex(12248829),Ee.intensity=2.3,Ee.position.set(160,220,140),zt.color.setHex(15235577),zt.intensity=1.5,te.map=sn,W.map=Wt,F.map=Xt,me.forEach((N,A)=>{N.map=se[A],N.needsUpdate=!0}),It.color.setHex(593178),xr.color.setHex(1976635),_r.color.setHex(61695),Zs.color.setHex(3718648),Zs.opacity=.8;else if(C==="SATURN HORIZON"){b.visible=!0,v.visible=!0,O.visible=!0,L.visible=!1;const N=new E().setFromSphericalCoords(1,pt.degToRad(58),pt.degToRad(45));b.material.uniforms.turbidity.value=5.5,b.material.uniforms.rayleigh.value=2.3,b.material.uniforms.mieCoefficient.value=.004,b.material.uniforms.mieDirectionalG.value=.8,b.material.uniforms.sunPosition.value.copy(N),s.background=new dt(3718648),Ki.color.setHex(16708551),Ki.density=36e-5,Ge.color.setHex(16710083),Ge.groundColor.setHex(14251782),Ge.intensity=1.45,Ee.color.setHex(16707722),Ee.intensity=2.35,Ee.position.copy(N).multiplyScalar(260),zt.color.setHex(3718648),zt.intensity=.75,te.map=kt,W.map=fn,F.map=Mn,me.forEach((A,U)=>{A.map=ie[U],A.needsUpdate=!0}),It.color.setHex(16639626),xr.color.setHex(16708551),_r.color.setHex(16707722),Zs.opacity=.15}else b.visible=!1,v.visible=!0,j.visible=!0,L.visible=!1,s.background=new dt(1976635),Ki.color.setHex(3359061),Ki.density=4e-4,Ge.color.setHex(16708551),Ge.groundColor.setHex(6583435),Ge.intensity=1.75,Ee.color.setHex(16639626),Ee.intensity=2.45,Ee.position.set(220,210,-240),zt.color.setHex(16486972),zt.intensity=1.1,te.map=kt,W.map=fn,F.map=Mn,me.forEach((N,A)=>{N.map=ie[A],N.needsUpdate=!0}),It.color.setHex(9741240),xr.color.setHex(13358561),_r.color.setHex(16707722),Zs.color.setHex(16486972),Zs.opacity=.35;return zc[C]&&(s.environment=zc[C]),te.needsUpdate=!0,W.needsUpdate=!0,F.needsUpdate=!0,e&&e.shadowMap.enabled&&(e.shadowMap.needsUpdate=!0),C}kc(1);function zu(S,C,N=0){if(Er.getIslandSurfaceHeight){const U=Er.getIslandSurfaceHeight(S,C);if(U!==null)return{y:U,slopeZ:0}}if(Er.isWaterAt&&Er.isWaterAt(S,C))return{y:-2,slopeZ:0};for(const U of r)if(U.type==="ramp_z"&&S>=U.minX&&S<=U.maxX){const X=Math.min(U.zStart,U.zEnd),ae=Math.max(U.zStart,U.zEnd);if(C>=X&&C<=ae){const pe=pt.clamp((C-U.zStart)/(U.zEnd-U.zStart),0,1),Ce=pt.lerp(U.yStart,U.yEnd,pe);if(Math.abs(N-Ce)<4.8)return{y:Ce+.16,slopeZ:(U.yEnd-U.yStart)/(U.zEnd-U.zStart)}}}let A=.09;for(const U of r)U.type==="deck"&&S>=U.minX&&S<=U.maxX&&C>=U.minZ&&C<=U.maxZ&&N>=U.y-3.4&&U.y+.09>A&&(A=U.y+.09);return{y:A,slopeZ:0}}const Er={isMobile:n,decoPools:Js,hqZone:Rt,hqStartPos:Re,garagePos:Qe,garageSpawnPos:Et,northCargoZone:Q,parkingZones:a,parkedCars:uo.parkedCars,stealParkedCar:uo.stealParkedCar,colliders:i,mapStructures:o,rooftopHelipads:c,garageGates:l,roadNetwork:st,smallStreets:Z,buildings:h,trafficCars:u,boostPads:d,trackProps:gs,cargoProps:Le,airportProps:Ia,skyRig:I,snowWeather:Pe,rainWeather:Ue,saturnGroup:O,blackHoleGroup:j,trailTex:lu,trailMesh:Ri,deliveryTrailWallsMesh:Ci,airportTrailTex:Ru,airportTrailMesh:Yi,airportTrailWallsMesh:qi,deliveryTargetGroup:Ys,deliveryRing:ba,deliverySkyHalo:fr,planeRings:Dc,setPlaneRingsVisible:J0,resetPlaneRings:Q0,airportHangarBays:Na,airportHelipadPos:bc,isOnRunway:N0,setAirportTaxiTrail:X0,getAirportTaxiWaypoints:()=>Ac,getHangarZoneAt:(S,C)=>{for(const N of wu)if(S>=N.minX&&S<=N.maxX&&C>=N.minZ&&C<=N.maxZ)return N;return null},raceTrackCurve:Gn,raceStartPos:Ea,raceStartYaw:gc,raceGaragePos:mr,raceGarageYaw:d0,raceCheckpoints:bu,raceGate:Pa,constrainToRaceTrack:l0,returnTrafficCarToRoad:rg,northStartPos:$,deliveryStages:lc,setDeliveryStageMarker:e0,getSurfaceInfo:zu,getSurfaceHeight:(S,C,N=0)=>zu(S,C,N).y,getParkingZoneAt:(S,C)=>{for(const N of a)if(S>=N.minX&&S<=N.maxX&&C>=N.minZ&&C<=N.maxZ)return N;return null},getDeliveryWaypoints:()=>dc,cityHalf:1550,blockStep:f,landmarks:[{label:"HQ",x:56,z:52,color:"#00f0ff"},{label:"AIR",x:750,z:0,color:"#22c55e"},{label:"TRK",x:mr.x,z:mr.z,color:"#ff2a85"},{label:"CRG",x:$.x,z:$.z,color:"#10b981"},{label:"BAY",x:0,z:540,color:"#38bdf8"}],cycleTheme:()=>kc(Za+1),setThemeByIndex:S=>kc(S),toggleSnow:()=>(Pe.pts.visible=!Pe.pts.visible,Pe.pts.visible),toggleRain:()=>(Ue.pts.visible=!Ue.pts.visible,Ue.pts.visible),getThemeName:()=>wr[Za]};return Er}const Sb=new vt().makeScale(0,0,0);let Po=0,Io=0,wl=0,Br=0;function bb(s,e,t){const i=t.hqZone;if(i&&s>=i.minX-2.6&&s<=i.maxX+2.6&&e>=i.minZ-2.6&&e<=i.maxZ+2.6)return!0;const o=t.parkingZones||[];for(let r=0;r<o.length;r++){const a=o[r];if(s>=a.minX-2.6&&s<=a.maxX+2.6&&e>=a.minZ-2.6&&e<=a.maxZ+2.6)return!0}return!1}function Tb(s,e,t=null,n=0){var r;if(!e)return;if(Br+=s,t&&e.skyRig&&e.skyRig.position.set(t.x,0,t.z),e.saturnGroup&&e.saturnGroup.visible&&(e.saturnGroup.children[0].rotation.y+=s*.04),e.blackHoleGroup&&e.blackHoleGroup.visible&&(e.blackHoleGroup.children[3].rotation.z+=s*.18),e.trailTex&&(e.trailTex.offset.y-=s*2.4),e.airportTrailTex&&(e.airportTrailTex.offset.y-=s*2.6),e.deliveryTrailWallsMesh&&e.deliveryTrailWallsMesh.visible&&(e.deliveryTrailWallsMesh.scale.y=1,e.deliveryTrailWallsMesh.material.opacity=.72+Math.sin(Br*3.5)*.18),e.airportTrailWallsMesh&&e.airportTrailWallsMesh.visible&&(e.airportTrailWallsMesh.scale.y=1,e.airportTrailWallsMesh.material.opacity=.72+Math.sin(Br*3.5)*.18),e.deliveryTargetGroup&&e.deliveryTargetGroup.visible){const a=1+Math.sin(Br*4)*.12;e.deliveryRing&&e.deliveryRing.scale.set(a,a,1),e.deliverySkyHalo&&(e.deliverySkyHalo.rotation.z+=s*2,e.deliverySkyHalo.position.y=38+Math.sin(Br*2.5)*3.5)}if(t&&t.x>360&&e.airportProps){wl+=s;const a=e.airportProps;a.radar&&(a.radar.rotation.y+=s*1.1),a.windsock&&(a.windsock.rotation.y=Math.sin(wl*1.6)*.25,a.windsock.rotation.z=-.18+Math.sin(wl*4.2)*.08);for(const l of a.beacons)l.mesh.scale.setScalar(.75+Math.sin(wl*5+l.phase)*.35)}if(t&&t.z<-260&&e.cargoProps){Io+=s;const a=e.cargoProps;for(const l of a.gantryTrolleys)l.mesh.position.x=l.baseX+Math.sin(Io*l.speed+l.phase)*l.range;for(const l of a.hoists)l.mesh.position.y=pt.lerp(l.minY,l.maxY,.5+.5*Math.sin(Io*l.speed+l.phase));for(const l of a.weldSparks){const c=Math.sin(Io*26+l.phase)*Math.sin(Io*7.3+l.phase);l.mesh.visible=c>.28,l.mesh.visible&&(l.mesh.scale.setScalar(.65+c*1.35),l.mesh.rotation.y+=s*12)}for(const l of a.beacons)l.mesh.scale.setScalar(.75+Math.sin(Io*5+l.phase)*.35)}if(t&&t.x<-380&&e.trackProps){Po+=s;const a=e.trackProps;for(const l of a.embers)l.mesh.position.y+=l.speed*s,l.mesh.position.y>l.maxY&&l.mesh.position.set(l.baseX+(Math.random()-.5)*l.spread,l.startY,l.baseZ+(Math.random()-.5)*l.spread),l.mesh.rotation.y+=s*3;for(const l of a.orbiters){const c=Po*l.speed+l.phase;l.r>0?l.mesh.position.set(l.cx+Math.cos(c)*l.r,l.baseY+Math.sin(Po*2.3+l.phase)*2,l.cz+Math.sin(c)*l.r):l.mesh.position.y=l.baseY+Math.sin(Po*2)*1.4,l.mesh.rotation.y+=s*1.8}for(const l of a.auroraRings)l.mesh.rotation.z+=s*.85,l.mesh.position.y=l.baseY+Math.sin(Po*1.4)*1.6;for(const l of a.windmills)l.rotation.z-=s*1.7;for(const l of a.palms)l.grp.rotation.z=Math.sin(Po*1.8+l.phase)*.06;for(const l of a.beams)l.rotation.y+=s*.95}if(e.decoPools&&n%8===0){const a=e.buildings;for(let l=0;l<a.length;l++){const c=a[l];if(c.destroyed&&!c.decoCleared&&(c.decoCleared=!0,c.decoRefs))for(const h of c.decoRefs){const u=(r=e.decoPools[h.pool])==null?void 0:r[h.c];u&&(u.setMatrixAt(h.i,Sb),u.instanceMatrix.needsUpdate=!0)}}}if(t&&e.garageGates)for(const a of e.garageGates){const l=t.distanceTo(a.triggerPos)<26&&t.y<5;a.angle=pt.lerp(a.angle,l?Math.PI*.46*(a.openDir||1):0,Math.min(1,s*6)),a.armPivot.rotation.z=a.angle,a.statusMat.color.setHex(l?2278750:15680580)}if(t&&e.snowWeather&&e.snowWeather.pts.visible){const a=e.snowWeather;a.pts.position.set(t.x,0,t.z);const l=a.pts.geometry.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c)-8.5*s;h<0&&(h=a.height),l.setY(c,h)}l.needsUpdate=!0}if(t&&e.rainWeather&&e.rainWeather.pts.visible){const a=e.rainWeather;a.pts.position.set(t.x,0,t.z);const l=a.pts.geometry.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c)-48*s;h<0&&(h=a.height),l.setY(c,h)}l.needsUpdate=!0}const i=e.trafficCars||[],o=e.isMobile?21025:44100;for(let a=0;a<i.length;a++){const l=i[a];if(l.isStolen||l.isDestroyed)continue;if(t){const d=t.x-l.mesh.position.x,f=t.z-l.mesh.position.z;l.mesh.visible=d*d+f*f<o}if(l.returningToPath){const d=l.axis==="x"?l.roadCoord+l.laneOffset:l.roadCoord-l.laneOffset,f=l.axis==="x"?d-l.mesh.position.z:d-l.mesh.position.x,p=14*s;if(Math.abs(f)>.6){const _=l.axis==="x"?l.dir*p*.5:Math.sign(f)*Math.min(Math.abs(f),p),m=l.axis==="x"?Math.sign(f)*Math.min(Math.abs(f),p):l.dir*p*.5;l.mesh.position.x+=_,l.mesh.position.z+=m;const M=(Math.atan2(_,m)-l.mesh.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;l.mesh.rotation.y+=M*Math.min(1,s*6);continue}else{l.axis==="x"?l.mesh.position.z=d:l.mesh.position.x=d;const _=(l.homeRotY-l.mesh.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;l.mesh.rotation.y+=_*Math.min(1,s*8),Math.abs(_)<.08&&(l.mesh.rotation.y=l.homeRotY,l.returningToPath=!1);continue}}let c=!1;if(l.mesh.visible){const d=l.axis==="x"?l.dir:0,f=l.axis==="z"?l.dir:0;for(let p=0;p<i.length;p++){if(a===p||i[p].isStolen||i[p].isDestroyed||!i[p].mesh.visible)continue;const _=i[p],m=_.mesh.position.x-l.mesh.position.x,g=_.mesh.position.z-l.mesh.position.z,M=m*d+g*f,T=Math.abs(m*-f+g*d),x=_.axis===l.axis;if(x&&M>.5&&M<14&&T<4.2){c=!0;break}if(!x&&M>1.5&&M<13.5&&T<7.5&&a>p){c=!0;break}}if(!c&&t){const p=t.x-l.mesh.position.x,_=t.z-l.mesh.position.z,m=p*d+_*f,g=Math.abs(p*-f+_*d);m>.5&&m<13&&g<4.2&&(c=!0)}}l.currentSpeed=pt.lerp(l.currentSpeed,c?0:l.maxSpeed,Math.min(1,s*(c?10:4.5)));let h=l.mesh.position.x,u=l.mesh.position.z;l.axis==="x"?(h+=l.dir*l.currentSpeed*s,h>l.limit&&(h=-l.limit),h<-l.limit&&(h=l.limit)):(u+=l.dir*l.currentSpeed*s,u>l.limit&&(u=-l.limit),u<-l.limit&&(u=l.limit)),bb(h,u,e)?l.axis==="x"?l.mesh.position.x=-l.dir*l.limit:l.mesh.position.z=-l.dir*l.limit:(l.mesh.position.x=h,l.mesh.position.z=u)}}function ro(s,e,t){let n=!1;const i=s.y||0,o=e*e;if(t.trackWalls&&s.x<-470&&i<3){const r=t.trackWalls;for(let a=0;a<r.length;a++){const l=r[a];if(s.x+e<l.minX||s.x-e>l.maxX||s.z+e<l.minZ||s.z-e>l.maxZ)continue;const c=l.bx-l.ax,h=l.bz-l.az,u=c*c+h*h||1;let d=((s.x-l.ax)*c+(s.z-l.az)*h)/u;d<0?d=0:d>1&&(d=1);const f=l.ax+c*d,p=l.az+h*d,_=s.x-f,m=s.z-p,g=e+l.halfThick,M=_*_+m*m;if(M<g*g){const T=Math.sqrt(M)||.001;s.x+=_/T*(g-T),s.z+=m/T*(g-T),n=!0}}}for(let r=0;r<t.length;r++){const a=t[r];if(!(s.x+e<a.minX||s.x-e>a.maxX||s.z+e<a.minZ||s.z-e>a.maxZ)&&!(a.minY!==void 0&&i+1.5<a.minY)&&!(a.maxY!==void 0&&i>a.maxY))if(a.shape==="circle"){const l=s.x-a.cx,c=s.z-a.cz,h=a.r+e,u=l*l+c*c;if(u<h*h){const d=Math.sqrt(u)||.001;s.x+=l/d*(h-d),s.z+=c/d*(h-d),n=!0}}else{const l=Math.max(a.minX,Math.min(s.x,a.maxX)),c=Math.max(a.minZ,Math.min(s.z,a.maxZ)),h=s.x-l,u=s.z-c,d=h*h+u*u;if(d<o){const f=Math.sqrt(d)||.001;s.x+=h/f*(e-f),s.z+=u/f*(e-f),n=!0}}}return n}const Sd=new ca,Dm=new ha;Dm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Sd.setDRACOLoader(Dm);const wb="https://threejs.org/examples/models/gltf/Soldier.glb",Eb="./models/jetpack.glb";class Ab{constructor(e){this.root=new at,e.add(this.root),this.visualGroup=new at,this.root.add(this.visualGroup),this.yaw=0,this.isMoving=!1,this.isSprinting=!1,this.isJetpackAirborne=!1,this.vx=0,this.vy=0,this.vz=0,this.gravity=22,this.hoverTime=0,this.hasJetpack=!1,this.jetpackGroup=null,this.jetFlames=[],this.mixer=null,this.actions={},this.currentAction=null,this._buildJetpack(),this._loadSoldier()}_buildJetpack(){this.jetpackGroup=new at,this.jetpackGroup.visible=!1;const e=new he({color:16347926,transparent:!0,opacity:.92}),t=new he({color:3718648}),n=new yn(.13,.78,8);n.rotateX(Math.PI);const i=new yn(.065,.44,6);i.rotateX(Math.PI),[-.22,.22].forEach(o=>{const r=new at;r.position.set(o,.78,-.32);const a=new P(n,e);a.position.y=-.36;const l=new P(i,t);l.position.y=-.2,r.add(a,l),r.visible=!1,this.jetpackGroup.add(r),this.jetFlames.push(r)}),Sd.load(Eb,o=>{const r=o.scene;r.updateMatrixWorld(!0);const l=new Kt().setFromObject(r).getSize(new E),c=Math.max(l.x,l.y,l.z)||1;r.scale.setScalar(1.18/c),r.updateMatrixWorld(!0);const u=new Kt().setFromObject(r).getCenter(new E);r.position.set(-u.x,1.24-u.y,-.32-u.z),r.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.receiveShadow=!0)}),this.jetpackGroup.add(r)},void 0,()=>{const o=new ve({color:9741240,metalness:.85,roughness:.2});[-.2,.2].forEach(r=>{const a=new P(new et(.11,.11,.72,8),o);a.position.set(r,1.24,-.32),this.jetpackGroup.add(a)})}),this.visualGroup.add(this.jetpackGroup)}_loadSoldier(){Sd.load(wb,e=>{const t=e.scene;t.rotation.y=Math.PI,t.traverse(n=>{n.isMesh&&(n.castShadow=!1,n.receiveShadow=!0)}),this.visualGroup.add(t),this.mixer=new T_(t),e.animations.forEach(n=>{this.actions[n.name]=this.mixer.clipAction(n)}),this._fadeToAction("Idle",.01)},void 0,e=>{console.warn("Failed to load Soldier.glb:",e)})}_fadeToAction(e,t=.2){const n=this.actions[e];!n||this.currentAction===n||(n.reset().fadeIn(t).play(),this.currentAction&&this.currentAction.fadeOut(t),this.currentAction=n)}toggleJetpack(){return this.hasJetpack=!this.hasJetpack,this.jetpackGroup.visible=this.hasJetpack,this.hasJetpack||(this.jetFlames.forEach(e=>{e.visible=!1}),this.isJetpackAirborne=!1,this.vx=0,this.vz=0),this.hasJetpack}setVisible(e){this.root.visible=e}update(e,t,n,i,o=0){let r=0,a=0;(t.KeyW||t.ArrowUp)&&(r+=1),(t.KeyS||t.ArrowDown)&&(r-=1),(t.KeyA||t.ArrowLeft)&&(a-=1),(t.KeyD||t.ArrowRight)&&(a+=1),this.isMoving=r!==0||a!==0,this.isSprinting=this.isMoving&&!!(t.ShiftLeft||t.ShiftRight);const l=this.hasJetpack&&!!t.Space,c=this.root.position.y-o;l?this.vy=pt.lerp(this.vy,17.5,Math.min(1,e*6.5)):this.hasJetpack&&c>.04?this.vy=Math.max(-20,this.vy-this.gravity*.95*e):(t.Space&&c<=.08&&(this.vy=10.2),(c>.01||this.vy>0)&&(this.vy-=this.gravity*e)),this.root.position.y+=this.vy*e,this.root.position.y<=o?(this.root.position.y=o,this.vy=0):this.root.position.y>180&&(this.root.position.y=180,this.vy>0&&(this.vy=0));const h=this.root.position.y-o;this.isJetpackAirborne=this.hasJetpack&&(l||h>.4),this.jetFlames.forEach(p=>{if(p.visible=l,l){const _=1+Math.random()*.5;p.scale.set(1.1,_,1.1)}});let u=0,d=0;if(this.isJetpackAirborne){const p=(n-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=p*Math.min(1,e*10);const _=Math.sin(n),m=Math.cos(n),g=-Math.cos(n),M=Math.sin(n);let T=r,x=a;const I=Math.hypot(T,x);I>1&&(T/=I,x/=I);const b=this.isSprinting?34:24,v=T*b,y=x*(b*.9),L=_*v+g*y,O=m*v+M*y,B=this.isMoving?8:5.2;this.vx=pt.lerp(this.vx,L,Math.min(1,e*B)),this.vz=pt.lerp(this.vz,O,Math.min(1,e*B)),this.root.position.x+=this.vx*e,this.root.position.z+=this.vz*e,u=T*(this.isSprinting?.22:.15),d=-x*.16}else if(this.vx=0,this.vz=0,this.isMoving){const p=Math.atan2(-a,r),_=n+p,m=(_-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.yaw+=m*Math.min(1,e*12);const g=this.isSprinting?11.5:5.8;this.root.position.x+=Math.sin(_)*g*e,this.root.position.z+=Math.cos(_)*g*e}this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),this.root.position.y<40&&ro(this.root.position,.65,i.colliders),this.root.rotation.y=this.yaw,this.hoverTime+=e,this.visualGroup.rotation.x=pt.lerp(this.visualGroup.rotation.x,u,Math.min(1,e*7.5)),this.visualGroup.rotation.z=pt.lerp(this.visualGroup.rotation.z,d,Math.min(1,e*7.5));const f=l?Math.sin(this.hoverTime*4.5)*.05:0;this.visualGroup.position.y=pt.lerp(this.visualGroup.position.y,f,Math.min(1,e*8)),this.mixer&&(this.isJetpackAirborne?(this._fadeToAction("Idle",.14),this.mixer.timeScale=.25):(this.mixer.timeScale=1,this.isSprinting?this._fadeToAction("Run",.15):this.isMoving?this._fadeToAction("Walk",.15):this._fadeToAction("Idle",.2)),this.mixer.update(e))}}const Om=new ca,Um=new ha;Um.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Om.setDRACOLoader(Um);const Ah=new Map;function Kl(s,e,t){Ah.has(s)||Ah.set(s,new Promise((n,i)=>{Om.load(s,o=>{o.scene.updateMatrixWorld(!0),n(o.scene)},void 0,i)})),Ah.get(s).then(n=>{const i=Am(n);i.updateMatrixWorld(!0),e(i)}).catch(n=>{t&&t(n)})}function Rb(s){try{s.updateMatrixWorld(!0);const e=new vt().copy(s.matrixWorld).invert(),t=new Map;let n=0;if(s.traverse(o=>{if(!o.isMesh||!o.visible||o.isSkinnedMesh||!o.geometry||!o.material||o.morphTargetInfluences&&o.morphTargetInfluences.length>0)return;const r=o.geometry;if(!r.attributes.position)return;n++;const a=new vt().multiplyMatrices(e,o.matrixWorld),l=!!r.attributes.uv;if(Array.isArray(o.material)){if(r.groups&&r.groups.length>0){const c=r.index?r.toNonIndexed():r.clone();c.applyMatrix4(a),c.attributes.normal||c.computeVertexNormals();for(const f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&!(l&&f==="uv")&&c.deleteAttribute(f);const h=c.attributes.position.array,u=c.attributes.normal.array,d=l?c.attributes.uv.array:null;for(const f of r.groups){const p=o.material[f.materialIndex];if(!p)continue;const _=`${p.uuid}_${l?"uv":"nouv"}`;t.has(_)||t.set(_,{mat:p,geos:[]});const m=f.start,g=Math.min(f.count,h.length/3-m);if(g<=0)continue;const M=new $t;M.setAttribute("position",new En(h.slice(m*3,(m+g)*3),3)),M.setAttribute("normal",new En(u.slice(m*3,(m+g)*3),3)),d&&M.setAttribute("uv",new En(d.slice(m*2,(m+g)*2),2)),t.get(_).geos.push(M)}c.dispose()}}else{const c=o.material,h=getMaterialKey(c,l);t.has(h)||t.set(h,{mat:c,geos:[]});const u=r.index?r.toNonIndexed():r.clone();u.applyMatrix4(a),u.attributes.normal||u.computeVertexNormals();for(const d of Object.keys(u.attributes))d!=="position"&&d!=="normal"&&!(l&&d==="uv")&&u.deleteAttribute(d);t.get(h).geos.push(u)}}),n<=8){for(const o of t.values())o.geos.forEach(r=>r.dispose());return null}const i=new at;for(const{mat:o,geos:r}of t.values()){if(r.length===0)continue;const a=v1(r,!1);if(r.forEach(c=>c.dispose()),!a)continue;a.computeBoundingSphere();const l=new P(a,o);l.castShadow=!1,l.receiveShadow=!0,l.frustumCulled=!0,i.add(l)}return i.children.length>0?i:null}catch{return null}}class Lo{constructor(e,{x:t,z:n,yaw:i=0,bodyColor:o=16764928,accentColor:r=58879,name:a="Lamborghini",modelUrl:l=null,modelRotationY:c=0,modelYOffset:h=0,modelSize:u=6.4,wheelSpinAxis:d="x",wheelSpinSign:f=1,wheelSteerAxis:p="y",wheelSteerSign:_=1,maxSpeed:m=73,boostSpeed:g=92,accelPower:M=42,boostPower:T=70,soundProfile:x="v12",boostAudioUrl:I=null,sourceTraffic:b=null,isRaceStarter:v=!1,isDeliveryStarter:y=!1,animateWheels:L=!0}){this.name=a,this.soundProfile=x,this.boostAudioUrl=I,this.maxSpeed=m,this.boostSpeed=g,this.accelPower=M,this.boostPower=T,this.modelSize=u,this.wheelSpinAxis=d,this.wheelSpinSign=f,this.wheelSteerAxis=p,this.wheelSteerSign=_,this.sourceTraffic=b,this.isRaceStarter=v,this.isDeliveryStarter=y,this.animateWheels=L,this.abandonedTimer=0,this.needsGroundSnap=!0,this.root=new at,this.root.position.set(t,.09,n),this.root.rotation.y=i,e.add(this.root),this.yaw=i,this.speed=0,this.steerAngle=0,this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.wheels=[],this.frontWheelPivots=[],this.glbSpinWheels=[],this.glbSteerWheels=[],this.boostFlames=[],this.brakeMat=null,this._addBoostFlames(),l?this._loadGLBModel(l,c,Number(h)||0,o,r):this._buildFallbackSupercar(o,r)}_wrapInRootPivot(e){this.root.updateMatrixWorld(!0);const t=new Kt().setFromObject(e);if(t.isEmpty())return null;const n=t.getCenter(new E),i=this.root.worldToLocal(n.clone()),o=new at;return o.position.copy(i),this.root.add(o),o.updateMatrixWorld(!0),o.attach(e),o.updateMatrixWorld(!0),o}_loadGLBModel(e,t,n,i,o){const r=["bumper","body","chassis","frame","hood","bonnet","trunk","spoiler","wing","diffuser","splitter","skirt","fender","door","roof","glass","window","light","lamp","grill","exhaust","seat","interior","mirror","plate","badge","logo","caliper"];Kl(e,a=>{a.updateMatrixWorld(!0);let l=null,c=0;const h=[],u=[];if(a.traverse(b=>{if(b.name){const H=b.name.toLowerCase();!r.some(k=>H.includes(k))&&(H.includes("wheel")||H.includes("tire")||H.includes("tyre")||H.includes("rim")||H.includes("roda")||H.includes("pneu")||H.includes("llanta"))&&u.push(b)}if(!b.isMesh)return;const v=b.name.toLowerCase(),y=new Kt().setFromObject(b),L=y.getSize(new E);if(L.y<Math.max(L.x,L.z)*.035&&(L.x>1.2||L.z>1.2)||v.includes("floor")||v.includes("ground")||v.includes("shadow")||v.includes("backdrop")||v.includes("plane")||v.includes("base")||v.includes("stand")||v.includes("stage")||v.includes("podium")){b.visible=!1;return}const B=L.x*L.y*L.z;h.push({mesh:b,box:y,size:L}),B>c&&(c=B,l={mesh:b,box:y,size:L})}),l){const b=l.box.clone().expandByScalar(l.size.length()*.25);for(const v of h)b.containsPoint(v.box.getCenter(new E))||(v.mesh.visible=!1)}const d=new Kt;h.forEach(({mesh:b})=>{b.visible&&d.expandByObject(b)});const f=d.getSize(new E);a.scale.setScalar(this.modelSize/(Math.max(f.x,f.y,f.z)||1)),a.updateMatrixWorld(!0);const p=new Kt;h.forEach(({mesh:b})=>{b.visible&&p.expandByObject(b)});const _=p.getCenter(new E);a.position.x-=_.x,a.position.z-=_.z,a.position.y-=p.min.y,a.position.y+=n+.04;const m=new at;m.rotation.y=t,m.add(a),a.traverse(b=>{b.isMesh&&b.visible&&(b.castShadow=!1,b.receiveShadow=!0)}),m.updateMatrixWorld(!0);const g=new Kt().setFromObject(m),M=g.getCenter(new E),T=g.getSize(new E),x=b=>{const v=(b.name||"").toLowerCase();if(r.some(re=>v.includes(re)))return!1;const y=new Kt().setFromObject(b);if(y.isEmpty())return!1;const L=y.getSize(new E),O=y.getCenter(new E),B=Math.abs(O.x-M.x)>T.x*.28,H=O.y<g.min.y+T.y*.52,J=Math.max(L.y,L.z),k=J>.32&&J<1.35&&Math.abs(L.y-L.z)<J*.25,ne=L.x>.08&&L.x<J*.85;return B&&H&&k&&ne};let I=[];if(this.animateWheels&&(I=u.filter(b=>{if(!b.visible)return!1;let v=b.parent;for(;v;){if(u.includes(v))return!1;v=v.parent}return x(b)}),I.length<4)){const b=[];a.traverse(v=>{!v.isMesh||!v.visible||x(v)&&b.push(v)}),b.length>=4&&b.length<=16&&(I=b)}this.root.add(m),this.root.updateMatrixWorld(!0),!(!this.animateWheels||I.length===0)&&I.forEach(b=>{const y=new Kt().setFromObject(b).getCenter(new E),L=this.root.worldToLocal(y.clone()),O=this._wrapInRootPivot(b);if(!O)return;this.glbSpinWheels.push(O);const B=(b.name||"").toLowerCase();if(B.includes("front")||B.includes("fl")||B.includes("fr")||L.z>M.z+.35){const J=this._wrapInRootPivot(O);J&&this.glbSteerWheels.push(J)}})},()=>this._buildFallbackSupercar(i,o))}_addBoostFlames(){const e=new yn(.22,1.6,8);e.rotateX(-Math.PI/2);const t=new he({color:3718648,transparent:!0,opacity:.9}),n=-(this.modelSize*.52+.4);[-.5,.5].forEach(i=>{const o=new P(e,t);o.position.set(i,.52,n),o.visible=!1,this.root.add(o),this.boostFlames.push(o)})}_buildFallbackSupercar(e,t){const n=new li({color:e,metalness:.65,roughness:.16,clearcoat:1}),i=new ve({color:1120295,metalness:.5,roughness:.35}),o=new li({color:988970,metalness:.9,roughness:.06,clearcoat:1}),r=new he({color:t});this.brakeMat=new he({color:16719426});const a=new P(new Y(2.6,.65,5.8),n);a.position.y=.72,this.root.add(a);const l=new P(new Y(1.9,.5,2.4),o);l.position.set(0,1.25,0),this.root.add(l);const c=new P(new Y(2.7,.1,.48),i);c.position.set(0,1.45,-2.65),this.root.add(c);const h=new et(.5,.5,.42,14);h.rotateZ(Math.PI/2);const u=new ve({color:1118481,roughness:.75}),d=new Pn(.32,.035,8,14);d.rotateY(Math.PI/2),[[-1.32,.5,1.85,!0],[1.32,.5,1.85,!0],[-1.34,.5,-1.8,!1],[1.34,.5,-1.8,!1]].forEach(([f,p,_,m])=>{const g=new at;g.position.set(f,p,_);const M=new P(h,u),T=new P(d,r);T.position.x=f>0?.22:-.22,M.add(T),g.add(M),this.root.add(g),this.wheels.push(M),m&&this.frontWheelPivots.push(g)})}update(e,t,n,i,o=[]){this.needsGroundSnap=!1;let r=0,a=0,l=!1;n?((t.KeyW||t.ArrowUp)&&(r+=1),(t.KeyS||t.ArrowDown)&&(r-=1),(t.KeyA||t.ArrowLeft)&&(a+=1),(t.KeyD||t.ArrowRight)&&(a-=1),l=!!t.Space,this.isBoosting=!l&&!!(t.ShiftLeft||t.ShiftRight)&&r>0,this.nitro=100):(this.isBoosting=!1,this.nitro=100);const c=this.isBoosting?this.boostSpeed:this.maxSpeed,h=this.isBoosting?this.boostPower:this.accelPower;if(l){const p=145*e;Math.abs(this.speed)<=p?this.speed=0:this.speed-=Math.sign(this.speed)*p,this.speed*=Math.pow(.04,e)}else r>0?this.speed=this.speed<c?Math.min(c,this.speed+r*h*e):pt.lerp(this.speed,c,e*3):r<0?this.speed=Math.max(-22,this.speed+r*55*e):this.speed*=Math.pow(.35,e);const u=a*.5;this.steerAngle+=(u-this.steerAngle)*Math.min(1,e*10);const d=Math.min(1,Math.abs(this.speed)/10),f=this.speed>=0?1:-1;this.yaw+=this.steerAngle*2*d*f*e,this.driftIntensity=0,this.root.position.x+=Math.sin(this.yaw)*this.speed*e,this.root.position.z+=Math.cos(this.yaw)*this.speed*e,this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),ro(this.root.position,1.85,i.colliders)&&(this.speed*=-.45);for(const p of o){if(p===this||p.isAircraft||p.isWatercraft||Math.abs(this.root.position.y-p.root.position.y)>3.5)continue;const _=this.root.position.x-p.root.position.x,m=this.root.position.z-p.root.position.z,g=_*_+m*m,M=4.2;if(g<M*M){const T=Math.sqrt(g)||.001,x=M-T,I=_/T,b=m/T;this.root.position.x+=I*x*.6,this.root.position.z+=b*x*.6,p.root.position.x-=I*x*.4,p.root.position.z-=b*x*.4,this.speed*=-.35}}if(i.trafficCars)for(const p of i.trafficCars){if(p.isStolen||p.isDestroyed||Math.abs(this.root.position.y-p.mesh.position.y)>3.5)continue;const _=this.root.position.x-p.mesh.position.x,m=this.root.position.z-p.mesh.position.z,g=_*_+m*m,M=4.1;if(g<M*M){const T=Math.sqrt(g)||.001,x=M-T,I=_/T,b=m/T;this.root.position.x+=I*x*.75,this.root.position.z+=b*x*.75,p.mesh.position.x-=I*x*.25,p.mesh.position.z-=b*x*.25,p.currentSpeed=0,this.speed*=-.4}}if(this.root.rotation.y=this.yaw,this.root.rotation.z=pt.lerp(this.root.rotation.z,-this.steerAngle*d*.05,e*8),this.wheels.forEach(p=>{p.rotation.x+=this.speed*e*1.4}),this.frontWheelPivots.forEach(p=>{p.rotation.y=this.steerAngle}),this.animateWheels){const p=this.speed*e*1.4*this.wheelSpinSign;this.glbSpinWheels.forEach(m=>{m.rotation[this.wheelSpinAxis]+=p});const _=this.steerAngle*this.wheelSteerSign;this.glbSteerWheels.forEach(m=>{m.rotation[this.wheelSteerAxis]=_})}this.boostFlames.forEach(p=>{p.visible=this.isBoosting,this.isBoosting&&p.scale.set(1,1,.85+Math.random()*.55)}),this.brakeMat&&this.brakeMat.color.setHex(r<0||l?16726876:12131356)}getSpeedKMH(){return Math.min(800,Math.round(Math.abs(this.speed)*4.8))}}class Ps{constructor(e,{x:t,z:n,yaw:i=0,type:o="plane",name:r=null,modelUrl:a=null,modelSize:l=28,modelRotationY:c=0,exhaustSpread:h=null,exhaustHeightRatio:u=.34,soundProfile:d=null,boostProfile:f=null,useBasicModel:p=!1,bodyColor:_=14753096,accentColor:m=16436245,maxSpeed:g=null,boostSpeed:M=null}){this.type=o,this.isAircraft=!0,this.name=r||(o==="heli"?"Neon Vice Chopper":"Neon Vice Jet"),this.soundProfile=d||(o==="heli"?"heli":"jet"),this.boostProfile=f||(o==="heli"?"heli_boost":"jet_boost"),this.boostAudioUrl=null,this.modelSize=l,this.exhaustSpread=h,this.exhaustHeightRatio=u,this.root=new at,this.root.position.set(t,.09,n),this.root.rotation.y=i,e.add(this.root),this.bodyGroup=new at,this.root.add(this.bodyGroup),this.yaw=i,this.pitch=0,this.roll=0,this.speed=0,this.vy=0,this.maxSpeed=g||(o==="heli"?68:315),this.boostSpeed=M||(o==="heli"?92:380),this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.rotor=null,this.tailRotor=null,this.rotorSpeed=0,this.afterburners=[],p?this._buildMesh(_,m):o==="heli"?this._loadHeliGLB():a?this._loadPlaneGLB(a,l,c):this._buildMesh(_,m)}_addPlaneAfterburners(e,t,n){const i=new yn(.85,20,10);i.rotateX(-Math.PI/2),i.translate(0,0,-10);const o=new yn(.42,11.5,8);o.rotateX(-Math.PI/2),o.translate(0,0,-5.75);const r=new he({color:3718648,transparent:!0,opacity:.85,depthWrite:!1}),a=new he({color:16707722,transparent:!0,opacity:.96,depthWrite:!1});(n>.05?[-n,n]:[0]).forEach(c=>{const h=new at;h.position.set(c,t,e),h.add(new P(i,r),new P(o,a)),h.visible=!1,this.bodyGroup.add(h),this.afterburners.push(h)})}_loadPlaneGLB(e,t,n){Kl(e,i=>{i.updateMatrixWorld(!0);const o=[];if(i.traverse(T=>{if(!T.isMesh)return;const x=T.name.toLowerCase(),b=new Kt().setFromObject(T).getSize(new E);if(b.y<Math.max(b.x,b.z)*.02&&(b.x>3||b.z>3)||x.includes("floor")||x.includes("ground")||x.includes("shadow")||x.includes("base")||x.includes("backdrop")){T.visible=!1;return}T.castShadow=!1,T.receiveShadow=!0,T.frustumCulled=!0,o.push(T)}),o.length===0){this._buildMesh();return}const a=Rb(i)||i,l=new at;l.add(a),l.rotation.y=n,l.updateMatrixWorld(!0);const h=new Kt().setFromObject(l).getSize(new E),u=Math.max(h.x,h.y,h.z);if(!Number.isFinite(u)||u<=1e-4){this._buildMesh();return}const d=t/u;a.scale.setScalar(d),l.updateMatrixWorld(!0);const f=new Kt().setFromObject(l),p=f.getCenter(new E),_=f.getSize(new E);l.position.set(-p.x,-f.min.y+.05,-p.z),this.bodyGroup.add(l);const m=-(_.z*.47),g=Math.max(1.2,_.y*this.exhaustHeightRatio),M=this.exhaustSpread!==null?this.exhaustSpread:Math.max(.7,Math.min(1.5,_.x*.055));this._addPlaneAfterburners(m,g,M)},()=>this._buildMesh())}_loadHeliGLB(){Kl("./models/helicopter.glb",e=>{e.updateMatrixWorld(!0);const n=new Kt().setFromObject(e).getSize(new E),i=Math.max(n.x,n.y,n.z);if(!Number.isFinite(i)||i<=1e-4){this._buildMesh();return}e.scale.setScalar(11.5/i),e.updateMatrixWorld(!0);const o=new Kt().setFromObject(e),r=o.getCenter(new E);e.position.x-=r.x,e.position.z-=r.z,e.position.y-=o.min.y,e.traverse(g=>{g.isMesh&&(g.castShadow=!1,g.receiveShadow=!0,g.frustumCulled=!0)}),this.bodyGroup.add(e);const a=o.max.y-o.min.y;this.rotor=new at,this.rotor.position.set(0,a+.35,0);const l=new ve({color:988970,metalness:.85,roughness:.2}),c=new ve({color:1976635,metalness:.7,roughness:.25}),h=new he({color:61695}),u=new P(new et(.18,.24,.75,10),l);u.position.y=-.25;const d=new P(new et(.45,.45,.28,12),l),f=new P(new Y(13,.08,.48),c),p=new P(new Y(.48,.08,13),c),_=new P(new Y(13.2,.09,.16),h),m=new P(new Y(.16,.09,13.2),h);this.rotor.add(u,d,f,p,_,m),this.bodyGroup.add(this.rotor)},()=>this._buildMesh())}_buildMesh(e=14753096,t=16436245){const n=new ve({color:e,metalness:.72,roughness:.22}),i=new ve({color:988970,metalness:.82,roughness:.25}),o=new ve({color:3718648,metalness:.95,roughness:.08}),r=new he({color:t});if(this.type==="heli"){const a=new P(new Y(2.3,1.55,5.2),n);a.position.y=1.65,this.bodyGroup.add(a);const l=new P(new Y(2.38,.24,5.25),r);l.position.y=1.42,this.bodyGroup.add(l);const c=new P(new Y(2.05,1.1,2),o);c.position.set(0,1.75,2.15),c.rotation.x=.18,this.bodyGroup.add(c),[-1.05,1.05].forEach(f=>{const p=new P(new et(.09,.09,5.6,8),i);p.rotation.x=Math.PI/2,p.position.set(f,.14,.2);const _=new P(new Y(.12,.85,.14),i);_.position.set(f,.55,1.3);const m=new P(new Y(.12,.85,.14),i);m.position.set(f,.55,-1.1),this.bodyGroup.add(p,_,m)});const h=new P(new Y(.52,.52,5.2),n);h.position.set(0,1.85,-4.6);const u=new P(new Y(.18,1.6,.9),r);u.position.set(0,2.25,-7),this.bodyGroup.add(h,u),this.tailRotor=new at,this.tailRotor.position.set(.28,2.1,-7),this.tailRotor.add(new P(new Y(.08,1.9,.18),r),new P(new Y(.08,.18,1.9),r)),this.bodyGroup.add(this.tailRotor);const d=new P(new et(.16,.2,.65,8),i);d.position.set(0,2.6,0),this.bodyGroup.add(d),this.rotor=new at,this.rotor.position.set(0,2.95,0),this.rotor.add(new P(new Y(10.8,.08,.36),i),new P(new Y(.36,.08,10.8),i),new P(new Y(11,.09,.14),r),new P(new Y(.14,.09,11),r)),this.bodyGroup.add(this.rotor)}else{const a=new P(new Y(2.8,1.6,16),i);a.position.y=2,this.bodyGroup.add(a);const l=new P(new yn(1.5,5.5,4),n);l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/4,l.position.set(0,2,10.6),this.bodyGroup.add(l);const c=new P(new Y(21,.25,4.6),n);c.position.set(0,1.9,-.6),this.bodyGroup.add(c);const h=new P(new Y(21.2,.28,.22),r);h.position.set(0,1.9,1.7),this.bodyGroup.add(h);const u=new P(new Y(1.8,1,4.2),o);u.position.set(0,3,2.6),this.bodyGroup.add(u),this._addPlaneAfterburners(-8,1.9,.9)}}update(e,t,n,i){let o=0,r=0,a=0;if(n?((t.KeyW||t.ArrowUp)&&(o+=1),(t.KeyS||t.ArrowDown)&&(o-=1),(t.KeyA||t.ArrowLeft)&&(r+=1),(t.KeyD||t.ArrowRight)&&(r-=1),t.Space&&(a+=1),t.KeyC&&(a-=1),this.isBoosting=!!(t.ShiftLeft||t.ShiftRight)&&o>0):this.isBoosting=!1,this.type==="heli"){const l=n?26:this.root.position.y>.3?12:2.5;this.rotorSpeed=pt.lerp(this.rotorSpeed,l,e*3),this.rotor&&(this.rotor.rotation.y+=e*this.rotorSpeed),this.tailRotor&&(this.tailRotor.rotation.x+=e*this.rotorSpeed*1.4);const c=this.isBoosting?this.boostSpeed:this.maxSpeed;o>0?this.speed=Math.min(c,this.speed+42*e):o<0?this.speed=Math.max(-25,this.speed-38*e):this.speed*=Math.pow(.25,e),this.yaw+=r*2*e,n?a>0?this.vy=Math.min(26,this.vy+38*e):a<0?this.vy=Math.max(-22,this.vy-38*e):this.vy*=Math.pow(.08,e):this.root.position.y>0&&(this.vy=Math.max(-14,this.vy-18*e)),this.pitch=pt.lerp(this.pitch,this.speed/this.maxSpeed*.26,e*5),this.roll=pt.lerp(this.roll,-r*.34,e*5)}else{const l=this.root.position.y>.45,c=l?this.isBoosting?this.boostSpeed:this.maxSpeed:this.isBoosting?187.5:145,h=l?this.isBoosting?185:122:this.isBoosting?125:78;o>0?this.speed=this.speed<c?Math.min(c,this.speed+h*e):pt.lerp(this.speed,c,e*3):o<0?this.speed=l?Math.max(45,this.speed-110*e):Math.max(-22,this.speed-75*e):this.speed*=Math.pow(l?.72:.32,e);const u=36;if(Math.abs(this.speed)>.6){const p=this.speed>=0?1:-1;this.yaw+=r*(l?1.45:1.35)*p*e}const d=l||this.speed>=u;if(n&&o>0&&d)a>0?this.vy=Math.min(46,this.vy+58*e):a<0&&l?this.vy=Math.max(-44,this.vy-58*e):this.vy=pt.lerp(this.vy,0,e*4);else if(l){const p=this.speed<u?36:18;this.vy=Math.max(-46,this.vy-p*e)}else this.vy=0;const f=l?pt.clamp(-this.vy*.018,-.5,.55):o>0&&d&&a>0?-.2:0;this.pitch=pt.lerp(this.pitch,f,e*6),this.roll=pt.lerp(this.roll,l?-r*.62:-r*.05,e*6),this.afterburners.forEach(p=>{if(p.visible=n&&this.isBoosting,p.visible){const _=1.35+Math.random()*.65,m=.95+Math.random()*.2;p.scale.set(m,m,_)}})}this.root.position.x+=Math.sin(this.yaw)*this.speed*e,this.root.position.z+=Math.cos(this.yaw)*this.speed*e,this.root.position.y=Math.max(.09,Math.min(320,this.root.position.y+this.vy*e)),this.root.position.y<=.09&&this.vy<0&&(this.vy=0),this.root.position.y<14&&this.type==="plane"&&(i!=null&&i.colliders)&&ro(this.root.position,3.2,i.colliders)&&(this.speed*=-.25),this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),this.root.rotation.y=this.yaw,this.bodyGroup.rotation.x=this.pitch,this.bodyGroup.rotation.z=this.roll}getSpeedKMH(){return Math.round(Math.abs(this.speed)*4.8)}}class Cb{constructor(e,{x:t,z:n,yaw:i=0}){this.isTank=!0,this.name="Beast Tank",this.soundProfile="tank",this.boostAudioUrl=null,this.scene=e,this.needsGroundSnap=!0,this.root=new at,this.root.position.set(t,.09,n),this.root.rotation.y=i,e.add(this.root),this.hullGroup=new at,this.root.add(this.hullGroup),this.barrelGroup=new at,this.barrelGroup.position.set(0,2.05,.8),this.hullGroup.add(this.barrelGroup),this.muzzleFlash=new P(new In(1.1,10,10),new he({color:16707722,transparent:!0,opacity:.95})),this.muzzleFlash.position.set(0,0,4.4),this.muzzleFlash.visible=!1,this.barrelGroup.add(this.muzzleFlash),this.yaw=i,this.turretYaw=0,this.speed=0,this.maxSpeed=28,this.boostSpeed=28,this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.fireCooldown=0,this.recoilAmount=0,this.hullKick=0,this.muzzleFlashTimer=0,this.projectiles=[],this.explosions=[],this.fires=[],this._loadTankGLB()}_loadTankGLB(){Kl("./models/tank.glb",e=>{e.updateMatrixWorld(!0);const n=new Kt().setFromObject(e).getSize(new E),i=Math.max(n.x,n.y,n.z);if(!Number.isFinite(i)||i<=1e-4){this._buildFallbackTank();return}e.scale.setScalar(8.5/i),e.updateMatrixWorld(!0);const o=new Kt().setFromObject(e),r=o.getCenter(new E);e.position.x-=r.x,e.position.z-=r.z,e.position.y-=o.min.y,e.traverse(a=>{a.isMesh&&(a.castShadow=!1,a.receiveShadow=!0,a.frustumCulled=!0)}),this.hullGroup.add(e)},()=>this._buildFallbackTank())}_buildFallbackTank(){const e=new ve({color:1976635,metalness:.75,roughness:.35}),t=new ve({color:988970,roughness:.9}),n=new he({color:16722565}),i=new he({color:61695}),o=new P(new Y(3.4,1.15,5.8),e);o.position.y=1.05,this.hullGroup.add(o),[-1.75,1.75].forEach(c=>{const h=new P(new Y(.75,.95,6.2),t);h.position.set(c,.52,0),this.hullGroup.add(h);const u=new P(new Y(.1,.14,5.6),n);u.position.set(c+(c>0?.38:-.38),.75,0),this.hullGroup.add(u)});const r=new P(new Y(2.3,.85,2.8),e);r.position.set(0,2,-.2),this.hullGroup.add(r);const a=new P(new et(.18,.24,4.4,10),e);a.rotation.x=Math.PI/2,a.position.set(0,0,2),this.barrelGroup.add(a);const l=new P(new et(.28,.28,.4,10),i);l.rotation.x=Math.PI/2,l.position.set(0,0,4.2),this.barrelGroup.add(l)}_spawnExplosion(e,t){const n=t?1.8:1,i=new P(new In(2.2*n,12,12),new he({color:16347926,transparent:!0,opacity:.95}));i.position.copy(e),this.scene.add(i);const o=new P(new Qn(1,2.4*n,20),new he({color:16707722,side:gt,transparent:!0,opacity:.9}));o.rotation.x=-Math.PI/2,o.position.set(e.x,Math.max(.25,e.y),e.z),this.scene.add(o);const r=[],a=t?14:8,l=new he({color:16096779});for(let c=0;c<a;c++){const h=new P(new Y(.55*n,.55*n,.55*n),l);h.position.copy(e),this.scene.add(h),r.push({mesh:h,vx:(Math.random()-.5)*32*n,vy:(8+Math.random()*20)*n,vz:(Math.random()-.5)*32*n})}this.explosions.push({fireball:i,ring:o,debris:r,age:0,maxAge:t?1.1:.75,scale:n})}_spawnFire(e,t=9,n=1,i=null){const o=new at;o.position.copy(e);const r=new he({color:16347926,transparent:!0,opacity:.9}),a=new he({color:16707722,transparent:!0,opacity:.85}),l=[];for(let c=0;c<4;c++){const h=new P(new yn(1.1*n,3.2*n,7),c%2===0?r:a);h.position.set((Math.random()-.5)*2.2*n,1.4*n,(Math.random()-.5)*2.2*n),o.add(h),l.push(h)}this.scene.add(o),this.fires.push({group:o,cones:l,life:t,linkedMesh:i})}fire(e,t){if(this.fireCooldown>0)return;this.fireCooldown=e?1.4:.55,this.recoilAmount=e?1.35:.75,this.hullKick=e?-.14:-.07,this.speed-=e?7.5:3,this.muzzleFlashTimer=e?.14:.08,this.muzzleFlash.visible=!0,this.muzzleFlash.scale.setScalar(e?1.7:1);const n=new at,i=new P(new Yd(e?.55:.22,e?1.8:.9,6,10),new he({color:e?16722565:16707722}));i.rotation.x=Math.PI/2,n.add(i);const o=new P(new yn(e?.5:.2,e?3.5:1.8,8),new he({color:16347926,transparent:!0,opacity:.85}));o.rotation.x=-Math.PI/2,o.position.z=e?-2.2:-1.2,n.add(o);const r=Math.sin(this.yaw),a=Math.cos(this.yaw);n.position.set(this.root.position.x+r*5.8,this.root.position.y+2.3,this.root.position.z+a*5.8),n.rotation.y=this.yaw,this.scene.add(n);const l=e?115:150;this.projectiles.push({mesh:n,vx:r*l,vy:1.5,vz:a*l,isBig:e,life:2.8}),t&&t.playCannonFire(e)}update(e,t,n,i,o=[],r=null){this.needsGroundSnap=!1,this.fireCooldown>0&&(this.fireCooldown-=e),this.recoilAmount=pt.lerp(this.recoilAmount,0,Math.min(1,e*8)),this.hullKick=pt.lerp(this.hullKick,0,Math.min(1,e*7)),this.barrelGroup.position.z=.8-this.recoilAmount,this.hullGroup.rotation.x=this.hullKick,this.muzzleFlashTimer>0&&(this.muzzleFlashTimer-=e,this.muzzleFlashTimer<=0&&(this.muzzleFlash.visible=!1));let a=0,l=0;n&&((t.KeyW||t.ArrowUp)&&(a+=1),(t.KeyS||t.ArrowDown)&&(a-=1),(t.KeyA||t.ArrowLeft)&&(l+=1),(t.KeyD||t.ArrowRight)&&(l-=1),t.Space&&this.fire(!!(t.ShiftLeft||t.ShiftRight),r)),a>0?this.speed=Math.min(this.maxSpeed,this.speed+24*e):a<0?this.speed=Math.max(-14,this.speed-24*e):this.speed*=Math.pow(.15,e),this.yaw+=l*1.4*e,this.turretYaw=0,this.root.position.x+=Math.sin(this.yaw)*this.speed*e,this.root.position.z+=Math.cos(this.yaw)*this.speed*e,this.root.position.x=pt.clamp(this.root.position.x,-i.cityHalf,i.cityHalf),this.root.position.z=pt.clamp(this.root.position.z,-i.cityHalf,i.cityHalf),ro(this.root.position,3.2,i.colliders)&&(this.speed*=-.4),this.root.rotation.y=this.yaw;for(let c=this.projectiles.length-1;c>=0;c--){const h=this.projectiles[c];h.life-=e,h.vy-=9.8*e,h.mesh.position.x+=h.vx*e,h.mesh.position.y+=h.vy*e,h.mesh.position.z+=h.vz*e;let u=h.life<=0||h.mesh.position.y<=.3;if(!u&&i.buildings)for(const d of i.buildings){if(d.destroyed)continue;const f=d.collider;if(h.mesh.position.x>=f.minX-1&&h.mesh.position.x<=f.maxX+1&&h.mesh.position.z>=f.minZ-1&&h.mesh.position.z<=f.maxZ+1){u=!0,d.hp-=h.isBig?2:1,this._spawnFire(new E(h.mesh.position.x,1.5,h.mesh.position.z),12,h.isBig?2.4:1.5),d.hp<=0&&(d.destroyed=!0,d.collapsing=!0,f.minX=f.maxX=f.minZ=f.maxZ=99999,this._spawnFire(new E(d.mesh.position.x,.5,d.mesh.position.z),16,3.2));break}}if(!u&&i.trafficCars){const d=h.isBig?12:6;for(const f of i.trafficCars)f.isStolen||f.isDestroyed||f.mesh.position.distanceTo(h.mesh.position)<d&&(u=!0,f.isDestroyed=!0,f.currentSpeed=0,f.mesh.position.x+=(h.vx>0?1:-1)*(h.isBig?10:4),f.mesh.rotation.z=(Math.random()-.5)*1.4,f.mesh.traverse(p=>{p.isMesh&&p.material&&(p.material=Array.isArray(p.material)?p.material.map(_=>{const m=_.clone();return m.color&&m.color.setHex(1118481),m}):(()=>{const _=p.material.clone();return _.color&&_.color.setHex(1118481),_})())}),this._spawnFire(f.mesh.position.clone(),10,1.35,f.mesh))}u&&(this._spawnExplosion(h.mesh.position.clone(),h.isBig),this.scene.remove(h.mesh),this.projectiles.splice(c,1))}if(i.buildings)for(const c of i.buildings)c.collapsing&&(c.mesh.position.y-=28*e,c.mesh.rotation.z+=.35*e,c.mesh.position.y<-60&&(c.mesh.visible=!1,c.collapsing=!1));for(let c=this.explosions.length-1;c>=0;c--){const h=this.explosions[c];h.age+=e;const u=h.age/h.maxAge;if(u>=1){this.scene.remove(h.fireball,h.ring),h.debris.forEach(d=>this.scene.remove(d.mesh)),this.explosions.splice(c,1);continue}h.fireball.scale.setScalar(1+u*4.5),h.fireball.material.opacity=1-u,h.ring.scale.setScalar(1+u*8),h.ring.material.opacity=1-u;for(const d of h.debris)d.vy-=30*e,d.mesh.position.x+=d.vx*e,d.mesh.position.y=Math.max(.2,d.mesh.position.y+d.vy*e),d.mesh.position.z+=d.vz*e,d.mesh.rotation.x+=5*e,d.mesh.rotation.y+=4*e}for(let c=this.fires.length-1;c>=0;c--){const h=this.fires[c];if(h.life-=e,h.life<=0){this.scene.remove(h.group),h.linkedMesh&&this.scene.remove(h.linkedMesh),this.fires.splice(c,1);continue}h.cones.forEach(u=>{u.scale.y=.7+Math.random()*.75,u.rotation.y+=e*4})}}getSpeedKMH(){return Math.round(Math.abs(this.speed)*4.8)}}const Fm=new ca,Bm=new ha;Bm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Fm.setDRACOLoader(Bm);function Pb(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#024d78"),t.addColorStop(.5,"#0369a1"),t.addColorStop(1,"#02598a"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let i=0;i<220;i++){const o=i*53%256,r=i*97%256,a=16+i%30;e.fillStyle=i%2===0?"rgba(14, 165, 233, 0.25)":"rgba(7, 89, 133, 0.35)",e.fillRect(o,r,a,4)}const n=new Jt(s);return n.wrapS=n.wrapT=un,n.repeat.set(38,38),n.colorSpace=ft,n}function Ib(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);for(let n=0;n<140;n++){const i=n*71%256,o=n*113%256,r=14+n%24;e.fillStyle=n%3===0?"rgba(224, 242, 254, 0.22)":"rgba(56, 189, 248, 0.16)",e.fillRect(i,o,r,2)}const t=new Jt(s);return t.wrapS=t.wrapT=un,t.repeat.set(46,46),t.colorSpace=ft,t}function zm(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#78350f",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=32){e.fillStyle=n/32%2===0?"#92400e":"#854d0e",e.fillRect(0,n+2,256,28),e.fillStyle="#451a03",e.fillRect(0,n,256,3);for(let i=24;i<256;i+=64)e.fillStyle="#29150a",e.fillRect(i,n+10,4,4),e.fillRect(i,n+20,4,4)}const t=new Jt(s);return t.wrapS=t.wrapT=un,t.repeat.set(3,2),t.colorSpace=ft,t}function Lb(s="#00f0ff",e=6){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.fillStyle="#141923",n.fillRect(0,0,512,512);for(let o=0;o<1800;o++){const r=24+o%16;n.fillStyle=`rgb(${r},${r+3},${r+7})`,n.fillRect(o*73%512,o*137%512,2,2)}n.fillStyle=s,n.fillRect(4,0,6,512),n.fillRect(502,0,6,512),n.fillStyle="#f8fafc",n.fillRect(14,0,9,512),n.fillRect(489,0,9,512),n.fillStyle="#fbbf24",n.fillRect(245,0,8,512),n.fillRect(259,0,8,512),n.fillStyle="rgba(248, 250, 252, 0.85)";for(let o=16;o<512;o+=64)n.fillRect(130,o,7,36),n.fillRect(375,o,7,36);const i=new Jt(t);return i.wrapS=i.wrapT=un,i.repeat.set(1,e),i.anisotropy=8,i.colorSpace=ft,i}function Nb(s,e,t){const n=document.createElement("canvas");n.width=768,n.height=192;const i=n.getContext("2d");i.fillStyle="#090e1c",i.fillRect(0,0,768,192),i.strokeStyle=t,i.lineWidth=10,i.strokeRect(8,8,752,176),i.textAlign="center",i.fillStyle="#ffffff",i.font="bold 44px sans-serif",i.fillText(s,384,86),i.fillStyle=t,i.font="bold 26px monospace",i.fillText(e,384,144);const o=new Jt(n);return o.colorSpace=ft,o}function No(s,e,t){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,128,128);for(let r=0;r<600;r++)i.fillStyle=r%2===0?e:t,i.fillRect(r*41%128,r*79%128,3,3);const o=new Jt(n);return o.wrapS=o.wrapT=un,o.repeat.set(4,4),o.colorSpace=ft,o}function Db(s,e,t){const n=document.createElement("canvas");n.width=512,n.height=192;const i=n.getContext("2d");i.fillStyle="#090e1c",i.fillRect(0,0,512,192),i.strokeStyle=t,i.lineWidth=10,i.strokeRect(8,8,496,176),i.fillStyle="#ffffff",i.font="bold 36px sans-serif",i.textAlign="center",i.fillText(s,256,84),i.fillStyle=t,i.font="bold 23px monospace",i.fillText(e,256,140);const o=new Jt(n);return o.colorSpace=ft,o}class km{constructor(e,{x:t,z:n,yaw:i=0,type:o="steamer"}){this.type=o,this.isWatercraft=!0,this.isAircraft=!1,this.isTank=!1,this.name=o==="ship"?"Neon Vice Mega Ship":"Neon Vice Steamer",this.soundProfile=o==="ship"?"tank":"quantum",this.boostAudioUrl=null,this.scene=e,this.root=new at,this.root.position.set(t,.15,n),this.root.rotation.y=i,e.add(this.root),this.bodyGroup=new at,this.root.add(this.bodyGroup),this.yaw=i,this.speed=0,this.maxSpeed=o==="ship"?32:68,this.boostSpeed=o==="ship"?42:98,this.nitro=100,this.isBoosting=!1,this.driftIntensity=0,this.bobPhase=Math.random()*Math.PI*2,this.splashTimer=0,this.splashCursor=0;const r=new In(o==="ship"?.9:.42,6,6),a=new he({color:14742270,transparent:!0,opacity:.84});this.splashPool=[];for(let l=0;l<24;l++){const c=new P(r,a);c.visible=!1,e.add(c),this.splashPool.push({mesh:c,vx:0,vy:0,vz:0,age:1,maxAge:.4,active:!1})}o==="steamer"?this._loadSteamerGLB():this._buildMesh()}_addSteamerMarineDetails(){const e=new P(new In(.16,8,8),new he({color:15680580}));e.position.set(-1.75,1.55,1.8);const t=new P(new In(.16,8,8),new he({color:2278750}));t.position.set(1.75,1.55,1.8);const n=new P(new In(.18,8,8),new he({color:16710083}));n.position.set(0,3.65,-.4);const i=new he({color:14742270,transparent:!0,opacity:.35,side:gt,depthWrite:!1});this.wakeMesh=new P(new Ft(3.4,7.5),i),this.wakeMesh.rotation.x=-Math.PI/2,this.wakeMesh.position.set(0,.04,-7.8),this.wakeMesh.visible=!1,this.bodyGroup.add(e,t,n,this.wakeMesh)}_loadSteamerGLB(){Fm.load("./models/streamer.glb",e=>{const t=e.scene,i=new Kt().setFromObject(t).getSize(new E);t.scale.setScalar(11.2/(Math.max(i.x,i.y,i.z)||1)),t.updateMatrixWorld(!0);const o=new Kt().setFromObject(t),r=o.getCenter(new E);t.position.x-=r.x,t.position.z-=r.z,t.position.y-=o.min.y,t.traverse(a=>{a.isMesh&&(a.castShadow=!1,a.receiveShadow=!0)}),this.bodyGroup.add(t),this._addSteamerMarineDetails()},void 0,()=>this._buildMesh())}_buildMesh(){const e=new ve({color:16317180,roughness:.22,metalness:.35}),t=new ve({color:988970,roughness:.35,metalness:.65}),n=new ve({map:zm(),roughness:.72}),i=new ve({color:14870768,roughness:.15,metalness:.92}),o=new ve({color:959977,roughness:.08,metalness:.92}),r=new he({color:61695}),a=new he({color:16722565}),l=new ve({color:16096779,roughness:.4,metalness:.3});if(this.type==="ship"){const c=new P(new Y(14,5.5,48),t);c.position.y=2.2,this.bodyGroup.add(c);const h=new P(new yn(9.8,14,4),t);h.rotation.x=Math.PI/2,h.rotation.y=Math.PI/4,h.position.set(0,2.2,31),this.bodyGroup.add(h);const u=new P(new Y(12.6,3.8,36),e);u.position.set(0,6.8,-2);const d=new P(new Y(10.4,3.4,24),e);d.position.set(0,10.4,-4);const f=new P(new Y(11.6,2.8,6.5),o);f.position.set(0,13.4,5),this.bodyGroup.add(u,d,f),[-6,-14].forEach(p=>{const _=new P(new et(1.4,1.8,7.5,12),t);_.position.set(0,15.2,p);const m=new P(new et(1.55,1.55,.9,12),a);m.position.set(0,17.5,p),this.bodyGroup.add(_,m)}),[-7.1,7.1].forEach(p=>{const _=new P(new Y(.18,.55,46),r);_.position.set(p,4.4,0),this.bodyGroup.add(_)})}else{const c=new P(new Y(3.4,.85,8.2),t);c.position.set(0,.48,-.4);const h=new P(new Y(3.55,.52,8.4),e);h.position.set(0,1.05,-.35);const u=new P(new yn(2.45,3.6,4),e);u.rotation.x=Math.PI/2,u.rotation.y=Math.PI/4,u.scale.set(1,1,.46),u.position.set(0,.88,5.45);const d=new P(new Y(3,.14,7.6),n);d.position.set(0,1.35,-.3);const f=new P(new Y(2.45,1.05,3.1),e);f.position.set(0,1.85,.6);const p=new P(new Y(2.3,.82,1.25),o);p.position.set(0,1.92,2.25),p.rotation.x=-.38;const _=new P(new Y(2.52,.52,2.4),o);_.position.set(0,1.96,.55);const m=new P(new Pn(1.32,.11,8,18,Math.PI),i);m.position.set(0,2.38,-.6);const g=new P(new et(.42,.45,.22,12),e);g.position.set(0,3.72,-.6),[-.72,.72].forEach(T=>{const x=new P(new Y(.45,1.15,.65),t);x.position.set(T,.92,-4.65);const I=new P(new Y(.08,.42,6.4),i);I.position.set(T>0?1.56:-1.56,1.55,.2);const b=new P(new Y(.08,.12,8.2),r);b.position.set(T>0?1.79:-1.79,.92,-.35),this.bodyGroup.add(x,I,b)});const M=new P(new Y(1.45,.82,1.45),l);M.position.set(0,1.78,-2.55),this.bodyGroup.add(c,h,u,d,f,p,_,m,g,M),this._addSteamerMarineDetails()}}_spawnSplash(e){const t=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.type==="ship"?24:5.2,o=this.type==="ship"?5.5:1.7,r=e?3:1;for(let a=0;a<r;a++){const l=this.splashPool[this.splashCursor];this.splashCursor=(this.splashCursor+1)%this.splashPool.length;const c=(Math.random()-.5)*2*o;l.mesh.position.set(this.root.position.x-t*i+n*c,.25,this.root.position.z-n*i-t*c),l.mesh.scale.setScalar(1),l.mesh.visible=!0,l.vx=-t*(e?10:2)+n*c*(e?2.4:.6),l.vy=e?3.5+Math.random()*4.5:.4,l.vz=-n*(e?10:2)-t*c*(e?2.4:.6),l.age=0,l.maxAge=e?.52:.32,l.active=!0}}update(e,t,n,i){let o=0,r=0;n?((t.KeyW||t.ArrowUp)&&(o+=1),(t.KeyS||t.ArrowDown)&&(o-=1),(t.KeyA||t.ArrowLeft)&&(r+=1),(t.KeyD||t.ArrowRight)&&(r-=1),this.isBoosting=!!(t.ShiftLeft||t.ShiftRight)&&o>0):this.isBoosting=!1;const a=this.isBoosting?this.boostSpeed:this.maxSpeed,l=this.type==="ship"?14:this.isBoosting?58:38;o>0?this.speed=Math.min(a,this.speed+l*e):o<0?this.speed=Math.max(-18,this.speed-28*e):this.speed*=Math.pow(.32,e);const c=this.type==="ship"?.65:1.75;Math.abs(this.speed)>1.2&&(this.yaw+=r*c*(this.speed>=0?1:-1)*e);const h=this.root.position.x+Math.sin(this.yaw)*this.speed*e,u=this.root.position.z+Math.cos(this.yaw)*this.speed*e,d=!(i!=null&&i.isWaterAt)||i.isWaterAt(this.root.position.x,this.root.position.z);if(!(i!=null&&i.isWaterAt)||i.isWaterAt(h,u)||!d?(this.root.position.x=pt.clamp(h,-1500,1500),this.root.position.z=pt.clamp(u,-900,900)):this.speed*=-.3,this.bobPhase+=e*(this.type==="ship"?1.4:2.6),this.root.position.y=.15+Math.sin(this.bobPhase)*(this.type==="ship"?.18:.12),this.root.rotation.y=this.yaw,this.bodyGroup.rotation.z=pt.lerp(this.bodyGroup.rotation.z,-r*(this.type==="ship"?.04:.18),e*5),this.bodyGroup.rotation.x=pt.lerp(this.bodyGroup.rotation.x,-(this.speed/this.maxSpeed)*.08,e*5),this.wakeMesh&&(this.wakeMesh.visible=Math.abs(this.speed)>4,this.wakeMesh.visible)){const p=.6+Math.abs(this.speed)/this.maxSpeed*1.1;this.wakeMesh.scale.set(1,p,1)}Math.abs(this.speed)>8&&(this.splashTimer-=e,this.splashTimer<=0&&(this._spawnSplash(this.isBoosting),this.splashTimer=this.isBoosting?.04:.16));for(let p=0;p<this.splashPool.length;p++){const _=this.splashPool[p];if(!_.active)continue;_.age+=e;const m=_.age/_.maxAge;if(m>=1){_.active=!1,_.mesh.visible=!1;continue}_.vy-=14*e,_.mesh.position.x+=_.vx*e,_.mesh.position.y=Math.max(.05,_.mesh.position.y+_.vy*e),_.mesh.position.z+=_.vz*e,_.mesh.scale.setScalar(1-m*.65)}}getSpeedKMH(){return Math.round(Math.abs(this.speed)*3.6)}}function Ob(s,e){const t=Pb(),n=Ib(),i=zm(),o=new P(new Ft(4200,3e3),new ve({map:t,color:959977,roughness:.12,metalness:.72}));o.rotation.x=-Math.PI/2,o.position.set(0,-.18,0),s.add(o);const r=new P(new Ft(4200,3e3),new he({map:n,transparent:!0,opacity:.5,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(0,-.14,0),s.add(r);const a=new ve({color:3359061,roughness:.58,metalness:.38}),l=new ve({color:1976635,roughness:.75,metalness:.2}),c=new ve({color:4674921,roughness:.5,metalness:.35}),h=new ve({color:988970,roughness:.35,metalness:.7}),u=new he({color:16722565}),d=new he({color:61695}),f=new he({color:2278750}),p=new he({color:16347926}),_=new he({color:16436245});function m(W,te,F,We,ze,st=2){const _e=new P(new Y(F,st,We),a);_e.position.set(W,st/2-.1,te);const ot=new P(new Y(F+.14,.28,We+.14),ze);ot.position.set(W,st-.05,te),s.add(_e,ot),e.colliders&&e.colliders.push({shape:"box",minX:W-F/2,maxX:W+F/2,minZ:te-We/2,maxZ:te+We/2,maxY:st+.9})}m(-230,-446,432,2.4,d),m(230,-446,432,2.4,d),m(-230,516,432,2.4,d),m(230,516,432,2.4,d),m(446,-230,2.4,432,d),m(446,265,2.4,502,d),m(-446,-230,2.4,432,d),m(-446,265,2.4,502,d),m(-482,-247,2.4,466,u),m(-482,247,2.4,466,u),m(-892,-480,822,2.6,u),m(-892,480,822,2.6,u),m(-1302,0,2.6,962,d),m(482,-197.5,2.6,365,f),m(482,197.5,2.6,365,f),m(752,-380,542,2.6,f),m(752,380,542,2.6,f),m(1022,0,2.6,762,d),m(-112,-462,196,2.6,_),m(112,-462,196,2.6,_),m(-210,-602,2.6,282,p),m(210,-602,2.6,282,p),m(0,-742,422,2.6,_);function g({axis:W,start:te,end:F,gantryPos:We,title:ze,sub:st,accentHex:_e,trimMat:ot,guardEnd:q}){const Ie=Math.abs(F-te),D=(te+F)/2,w=Lb(_e,Math.max(2,Math.round(Ie/22))),Z=new ve({map:w,roughness:.58,metalness:.14,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Se=Nb(ze,st,_e),le=new he({map:Se,side:gi});if(W==="x"){const be=new P(new Y(Ie,.45,29.5),l);be.position.set(D,-.185,0),s.add(be);const Me=new P(new Ft(24,Ie),Z);Me.rotation.x=-Math.PI/2,Me.rotation.z=Math.PI/2,Me.position.set(D,.08,0),Me.receiveShadow=!0,s.add(Me);const ie=Math.abs(q-te),se=(te+q)/2;[-14,14].forEach(Ae=>{m(se,Ae,ie,1.8,ot,1.5);const Te=new P(new Y(Ie,.28,1.4),c);Te.position.set(D,.14,Ae>0?12.6:-12.6),s.add(Te)}),[-13.5,13.5].forEach(Ae=>{const Te=new P(new Y(1.8,13.5,1.8),h);Te.position.set(We,6.75,Ae),s.add(Te)});const me=new P(new Y(1.6,1.2,29),h);me.position.set(We,13.2,0);const z=new P(new Y(.5,5.4,24.4),h);z.position.set(We,11.4,0);const de=new P(new Ft(24,5.2),le);de.position.set(We+.3,11.4,0),de.rotation.y=Math.PI/2;const ee=new P(new Ft(24,5.2),le);ee.position.set(We-.3,11.4,0),ee.rotation.y=-Math.PI/2,s.add(me,z,de,ee)}else{const be=new P(new Y(29.5,.45,Ie),l);be.position.set(0,-.185,D),s.add(be);const Me=new P(new Ft(24,Ie),Z);Me.rotation.x=-Math.PI/2,Me.position.set(0,.08,D),Me.receiveShadow=!0,s.add(Me);const ie=Math.abs(q-te),se=(te+q)/2;[-14,14].forEach(Ae=>{m(Ae,se,1.8,ie,ot,1.5);const Te=new P(new Y(1.4,.28,Ie),c);Te.position.set(Ae>0?12.6:-12.6,.14,D),s.add(Te)}),[-13.5,13.5].forEach(Ae=>{const Te=new P(new Y(1.8,13.5,1.8),h);Te.position.set(Ae,6.75,We),s.add(Te)});const me=new P(new Y(29,1.2,1.6),h);me.position.set(0,13.2,We);const z=new P(new Y(24.4,5.4,.5),h);z.position.set(0,11.4,We);const de=new P(new Ft(24,5.2),le);de.position.set(0,11.4,We+.3);const ee=new P(new Ft(24,5.2),le);ee.position.set(0,11.4,We-.3),ee.rotation.y=Math.PI,s.add(me,z,de,ee)}}g({axis:"x",start:-444,end:-564,guardEnd:-492,gantryPos:-464,title:"VICE GRAND PRIX",sub:"WEST RACETRACK ARRIVAL LANE",accentHex:"#ff2a85",trimMat:u}),g({axis:"x",start:444,end:492,guardEnd:484,gantryPos:464,title:"NEON VICE AIRPORT",sub:"HANGARS • RUNWAY • SKY-DECK PARKING",accentHex:"#22c55e",trimMat:f}),g({axis:"z",start:-444,end:-512,guardEnd:-466,gantryPos:-454,title:"NORTH AUTO DEPOT",sub:"3-CAR CARGO DELIVERY [E]",accentHex:"#10b981",trimMat:f}),g({axis:"z",start:444,end:642,guardEnd:516,gantryPos:516,title:"NEON BAY HARBOR",sub:"STEAMER DOCK & 5 ISLANDS",accentHex:"#00f0ff",trimMat:d}),m(-14,580,1.4,128,d,1.1),m(14,559,1.4,86,d,1.1),m(14,632,1.4,24,d,1.1),m(0,644,29.4,1.4,d,1.1);const M=new ve({map:i,roughness:.78}),T=new ve({color:4528643,roughness:.9}),x=new P(new Y(22,.55,16),M);x.position.set(24,-.08,610),s.add(x);const I=new et(.32,.38,2.8,8),b=new In(.24,8,8),v=new he({color:16707722});[[15,603],[24,603],[34,603],[15,617],[24,617],[34,617]].forEach(([W,te],F)=>{const We=new P(I,T);if(We.position.set(W,.25,te),s.add(We),F===2||F===5){const ze=new P(b,v);ze.position.set(W,1.78,te),s.add(ze)}});const y=new P(new Pn(.42,.14,8,16),new he({color:16347926}));y.rotation.x=Math.PI/2,y.position.set(17,.34,615),s.add(y);const L=No("#f6d58e","rgba(217,119,6,0.18)","rgba(255,251,235,0.35)"),O=No("#fef3c7","rgba(253,230,138,0.4)","rgba(255,255,255,0.5)"),B=No("#15803d","#16a34a","#14532d"),H=No("#1e293b","#0f172a","#334155"),J=No("#1e1b4b","#312e81","#0f172a"),k=No("#e0f2fe","#ffffff","#bae6fd"),ne=new ve({color:7877903,roughness:.9}),re=new ve({color:2278750,roughness:.72}),j=new he({color:14742270,transparent:!0,opacity:.55,side:gt,depthWrite:!1}),we=new et(.32,.55,8.5,6),ce=new sa(3,1),fe=new Y(14,1,22),ye=new Ft(16,6),Ve=[{name:"AIRPORT ATOLL",theme:"lighthouse",x:1190,z:-120,r:52,accent:"#00f0ff",hex:61695,beachMat:new ve({map:L,roughness:.9}),hillMat:new ve({map:B,roughness:.85})},{name:"VOLCANO REEF",theme:"volcano",x:380,z:690,r:54,accent:"#f97316",hex:16347926,beachMat:new ve({map:H,roughness:.85,metalness:.25}),hillMat:new ve({color:2696484,roughness:.9})},{name:"PALM COVE BAY",theme:"tropical",x:-360,z:690,r:54,accent:"#facc15",hex:16436245,beachMat:new ve({map:O,roughness:.88}),hillMat:new ve({map:B,roughness:.82})},{name:"CYBER CRYSTAL ATOLL",theme:"crystal",x:-980,z:580,r:54,accent:"#ff2a85",hex:16722565,beachMat:new ve({map:J,roughness:.45,metalness:.55}),hillMat:new ve({color:3868516,roughness:.35,metalness:.65})},{name:"FROST GLACIER LAGOON",theme:"frost",x:540,z:-560,r:52,accent:"#38bdf8",hex:3718648,beachMat:new ve({map:k,roughness:.55,metalness:.15}),hillMat:new ve({color:12248829,roughness:.25,metalness:.4})}],lt=[],ue=[],Pe=[],Ue=[],Ge=[],Ee=[],it=[],zt=[];Ve.forEach(W=>{const te=new P(new et(W.r*.86,W.r,3.2,20),W.beachMat);te.position.set(W.x,1.3,W.z);const F=new P(new et(W.r*.42,W.r*.7,4.4,16),W.hillMat);F.position.set(W.x,4,W.z),s.add(te,F);const We=new P(new Qn(W.r*.96,W.r*1.12,24),j);if(We.rotation.x=-Math.PI/2,We.position.set(W.x,.04,W.z),s.add(We),Pe.push({mesh:We,phase:Math.random()*Math.PI*2}),W.theme==="lighthouse"){const le=new P(new et(2,3.2,18,10),new ve({color:16317180,roughness:.35}));le.position.set(W.x,13,W.z);const be=new P(new et(2.55,2.75,4.5,10),new he({color:61695}));be.position.set(W.x,13,W.z);const Me=new at;Me.position.set(W.x,22.5,W.z);const ie=new he({color:6809849,transparent:!0,opacity:.35,side:gt,depthWrite:!1}),se=new P(new yn(4.5,28,10,1,!0),ie);se.rotation.z=-Math.PI/2,se.position.x=14;const me=new P(new yn(4.5,28,10,1,!0),ie);me.rotation.z=Math.PI/2,me.position.x=-14,Me.add(se,me),s.add(le,be,Me),Ue.push(Me);for(let z=0;z<5;z++){const de=z/5*Math.PI*2,ee=new at;ee.position.set(W.x+Math.cos(de)*(W.r*.6),2.8,W.z+Math.sin(de)*(W.r*.6));const Ae=new P(we,ne);Ae.position.y=4.25;const Te=new P(ce,re);Te.position.y=8.8,ee.add(Ae,Te),s.add(ee),ue.push({grp:ee,phase:de})}}else if(W.theme==="volcano"){const le=new P(new yn(W.r*.44,16,12,1,!0),new ve({color:1841431,roughness:.92,side:gt}));le.position.set(W.x,13,W.z);const be=new P(new et(8.5,8.5,.8,14),new he({color:16347926}));be.position.set(W.x,15.2,W.z),s.add(le,be);const Me=new as(.95,0),ie=new he({color:16707722});for(let se=0;se<8;se++){const me=new P(Me,ie);me.position.set(W.x+(Math.random()-.5)*9,16+se*2.2,W.z+(Math.random()-.5)*9),s.add(me),Ge.push({mesh:me,baseX:W.x,baseZ:W.z,speed:5+se%4*2.2,phase:se*1.1})}}else if(W.theme==="tropical"){const le=new P(new et(1.4,2.5,16,8),new ve({color:16708551,roughness:.6}));le.position.set(W.x,13,W.z);const be=new at;be.position.set(W.x,19.5,W.z+1.8);const Me=new ve({color:16096779,roughness:.5});be.add(new P(new Y(14,1.1,.2),Me),new P(new Y(1.1,14,.2),Me)),s.add(le,be),Ee.push(be);for(let ie=0;ie<6;ie++){const se=ie/6*Math.PI*2,me=new at;me.position.set(W.x+Math.cos(se)*(W.r*.62),2.8,W.z+Math.sin(se)*(W.r*.62));const z=new P(we,ne);z.position.y=4.25;const de=new P(ce,re);de.position.y=8.8,me.add(z,de),s.add(me),ue.push({grp:me,phase:se})}}else if(W.theme==="crystal"){const le=new P(new as(5.5,0),new he({color:16722565}));le.position.set(W.x,14,W.z),s.add(le),it.push({mesh:le,cx:W.x,cz:W.z,r:0,baseY:14,speed:1.2,phase:0});const be=new as(2.4,0),Me=new he({color:61695});for(let ie=0;ie<6;ie++){const se=ie/6*Math.PI*2,me=new P(be,ie%2===0?Me:u);me.position.set(W.x+Math.cos(se)*22,12,W.z+Math.sin(se)*22),s.add(me),it.push({mesh:me,cx:W.x,cz:W.z,r:22,baseY:12,speed:.75,phase:se})}}else if(W.theme==="frost"){const le=new ve({color:8246268,roughness:.15,metalness:.5});for(let Me=0;Me<5;Me++){const ie=Me/5*Math.PI*2,se=new P(new yn(2.6,12+Me%2*5,5),le);se.position.set(W.x+Math.cos(ie)*18,9,W.z+Math.sin(ie)*18),s.add(se)}const be=new P(new Pn(20,1.1,8,28),new he({color:3718648,transparent:!0,opacity:.72}));be.position.set(W.x,18,W.z),be.rotation.x=Math.PI/2.4,s.add(be),zt.push(be)}const ze=Math.atan2(-W.x,-W.z),st=W.r+8,_e=W.x+Math.sin(ze)*st,ot=W.z+Math.cos(ze)*st,q=new P(fe,M);q.position.set(_e,.6,ot),q.rotation.y=ze,s.add(q);const Ie=Db(W.name,"STOP HERE TO DROP PACKAGE (5s)",W.accent),D=new P(ye,new he({map:Ie,side:gi})),w=W.x+Math.sin(ze)*(W.r-4),Z=W.z+Math.cos(ze)*(W.r-4);D.position.set(w,8.8,Z),D.rotation.y=ze;const Se=new P(ye,new he({map:Ie,side:gi}));Se.position.set(w,8.8,Z),Se.rotation.y=ze+Math.PI,s.add(D,Se),lt.push({name:W.name,center:new E(W.x,0,W.z),radius:W.r,dockCenter:new E(_e,1.15,ot),dockAngle:ze,dockPos:new E(_e+Math.sin(ze)*10,.2,ot+Math.cos(ze)*10),color:W.hex})});const Ke=new at,St=new P(new Qn(18,23,36),new he({color:61695,side:gt,transparent:!0,opacity:.9,fog:!1}));St.rotation.x=-Math.PI/2;const It=new P(new Qn(9,13,32),new he({color:16777215,side:gt,transparent:!0,opacity:.75,fog:!1}));It.rotation.x=-Math.PI/2,It.position.y=.08;const xt=new P(new et(8.5,11.5,160,18,1,!0),new he({color:61695,transparent:!0,opacity:.3,side:gt,depthWrite:!1,fog:!1}));xt.position.y=80;const kt=new P(new Pn(17,1.6,8,32),new he({color:61695,transparent:!0,opacity:.92,fog:!1}));kt.rotation.x=Math.PI/2,kt.position.y=54,Ke.add(St,It,xt,kt),Ke.visible=!1,s.add(Ke);function sn(W){if(W<0||W>=lt.length){Ke.visible=!1;return}const te=lt[W];Ke.position.set(te.dockPos.x,.25,te.dockPos.z),St.material.color.setHex(te.color),xt.material.color.setHex(te.color),kt.material.color.setHex(te.color),Ke.visible=!0}function fn(W,te,F){const We=W-F.dockCenter.x,ze=te-F.dockCenter.z,st=Math.cos(-F.dockAngle),_e=Math.sin(-F.dockAngle),ot=We*st-ze*_e,q=We*_e+ze*st;return Math.abs(ot)<=7.5&&Math.abs(q)<=12}function Wt(W,te){if(W>=13&&W<=35&&te>=602&&te<=618)return .22;for(const F of lt){const We=Math.hypot(W-F.center.x,te-F.center.z),ze=F.radius;if(We<=ze*1.04)return We<=ze*.42?6.22:We<=ze*.7?pt.lerp(6.22,2.92,(We-ze*.42)/(ze*.28)):We<=ze*.88?2.92:pt.lerp(2.92,1.15,(We-ze*.88)/(ze*.16));if(fn(W,te,F))return 1.15}return null}e.getIslandSurfaceHeight=Wt;function Mn(W,te){if(W>=-446&&W<=446&&te>=-446&&te<=516||W>=-15&&W<=15&&te>=512&&te<=646||W>=13&&W<=35&&te>=602&&te<=618||W>=444&&W<=500&&te>=-15&&te<=15||W>=482&&W<=1022&&te>=-380&&te<=380||W>=-564&&W<=-444&&te>=-15&&te<=15||W>=-1302&&W<=-482&&te>=-480&&te<=480||W>=-15&&W<=15&&te>=-512&&te<=-444||W>=-210&&W<=210&&te>=-742&&te<=-462)return!1;for(const F of lt)if(Math.hypot(W-F.center.x,te-F.center.z)<=F.radius*1.04||fn(W,te,F))return!1;return!0}e.isWaterAt=Mn;let Xt=0;function _n(W){if(Xt+=W,t.offset.x+=W*.03,t.offset.y+=W*.02,n.offset.x-=W*.05,n.offset.y+=W*.04,Ke.visible){const te=1+Math.sin(Xt*3.5)*.14;St.scale.set(te,te,1),kt.rotation.z+=W*1.8,kt.position.y=54+Math.sin(Xt*2.4)*5}for(const te of ue)te.grp.rotation.z=Math.sin(Xt*1.8+te.phase)*.06;for(const te of Pe){const F=1+Math.sin(Xt*2.2+te.phase)*.035;te.mesh.scale.set(F,F,1)}for(const te of Ue)te.rotation.y+=W*1.1;for(const te of Ge)te.mesh.position.y+=te.speed*W,te.mesh.position.y>32&&te.mesh.position.set(te.baseX+(Math.random()-.5)*9,15.5,te.baseZ+(Math.random()-.5)*9),te.mesh.rotation.y+=W*3;for(const te of Ee)te.rotation.z-=W*1.6;for(const te of it){const F=Xt*te.speed+te.phase;te.r>0?te.mesh.position.set(te.cx+Math.cos(F)*te.r,te.baseY+Math.sin(Xt*2.5+te.phase)*2.2,te.cz+Math.sin(F)*te.r):te.mesh.position.y=te.baseY+Math.sin(Xt*2)*1.4,te.mesh.rotation.y+=W*1.8}for(const te of zt)te.rotation.z+=W*.9,te.position.y=18+Math.sin(Xt*1.5)*1.5}return{islands:lt,setIslandTarget:sn,isWaterAt:Mn,getIslandSurfaceHeight:Wt,updateSouth:_n}}const ks=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||"ontouchstart"in window&&window.innerWidth<1024,Gm=new ca,Hm=new ha;Hm.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");Gm.setDRACOLoader(Hm);const Yo=document.getElementById("game-canvas"),ni=new _1({canvas:Yo,antialias:!ks,logarithmicDepthBuffer:!1,powerPreference:"high-performance"});ni.setPixelRatio(ks?Math.min(window.devicePixelRatio,1.15):Math.min(window.devicePixelRatio,1.5));ni.setSize(window.innerWidth,window.innerHeight);ni.shadowMap.enabled=!ks;ni.shadowMap.type=Ap;ni.shadowMap.autoUpdate=!1;ni.shadowMap.needsUpdate=!0;ni.toneMapping=Ad;ni.toneMappingExposure=.94;const ln=new tm,is=new jn(60,window.innerWidth/window.innerHeight,1.6,ks?1150:1750);window.addEventListener("resize",()=>{is.aspect=window.innerWidth/window.innerHeight,is.updateProjectionMatrix(),ni.setSize(window.innerWidth,window.innerHeight)});const an=new sb,ge=yb(ln,ni,{isMobile:ks}),wn=Ob(ln,ge),ht=new Ab(ln);ht.root.position.set(ge.hqStartPos.x,.16,ge.hqStartPos.z);ht.yaw=Math.PI;let gp=!1;const dn=[];function jd(s,e){e!=null&&s.traverse(t=>{if(!t.isMesh||!t.material||t.userData._customPaintHex===e)return;const n=(t.name||"").toLowerCase(),o=(Array.isArray(t.material)?t.material:[t.material]).map(r=>{const a=(r.name||"").toLowerCase();if(r.transparent||a.includes("glass")||a.includes("window")||a.includes("windshield")||a.includes("tire")||a.includes("tyre")||a.includes("rubber")||a.includes("wheel")||a.includes("rim")||a.includes("brake")||a.includes("light")||a.includes("lamp")||a.includes("flame")||a.includes("exhaust")||a.includes("interior")||a.includes("seat")||n.includes("wheel")||n.includes("tire")||n.includes("glass")||n.includes("light")||n.includes("flame")||!r.color)return r;if(r.color.r*.299+r.color.g*.587+r.color.b*.114>.14||r.map){const h=r.clone();return h.color.setHex(e),h.metalness!==void 0&&(h.metalness=.72),h.roughness!==void 0&&(h.roughness=.22),h.needsUpdate=!0,h}return r});t.material=Array.isArray(t.material)?o:o[0],t.userData._customPaintHex=e})}function Hn(s,e,t,n=Math.PI,i={}){const{customPaintHex:o,...r}=i;let a;return s==="lambo"?a=new Lo(ln,{x:e,z:t,yaw:n,bodyColor:o||16764928,accentColor:58879,name:"Lamborghini Aventador SVJ",modelUrl:"./models/lambo.glb",modelRotationY:0,modelYOffset:0,modelSize:6.4,maxSpeed:73,boostSpeed:92,soundProfile:"v12",boostAudioUrl:"./audio/terzo.mp3",...r}):s==="hyper"?a=new Lo(ln,{x:e,z:t,yaw:n,bodyColor:o||959977,accentColor:3718648,name:"Cyber Volt X",modelUrl:"./models/car3.glb",modelRotationY:0,modelYOffset:-.06,modelSize:6.7,wheelSpinAxis:"x",wheelSpinSign:-1,wheelSteerAxis:"y",wheelSteerSign:1,maxSpeed:125,boostSpeed:125,accelPower:68,boostPower:110,soundProfile:"volt",boostAudioUrl:null,...r}):s==="car4"?a=new Lo(ln,{x:e,z:t,yaw:n,bodyColor:o||440020,accentColor:61695,name:"Plasma Phantom",modelUrl:"./models/car4.glb",modelRotationY:Math.PI,modelYOffset:0,modelSize:6.5,maxSpeed:105,boostSpeed:132,accelPower:60,boostPower:98,soundProfile:"plasma",boostAudioUrl:null,...r}):s==="car5"?a=new Lo(ln,{x:e,z:t,yaw:n,bodyColor:o||11032055,accentColor:15235577,name:"Quantum Eclipse",modelUrl:"./models/car5.glb",modelRotationY:0,modelYOffset:0,modelSize:6.5,maxSpeed:118,boostSpeed:148,accelPower:66,boostPower:112,soundProfile:"quantum",boostAudioUrl:null,...r}):s==="car6"?a=new Lo(ln,{x:e,z:t,yaw:n,bodyColor:o||16007006,accentColor:16436245,name:"Nova Hyperion",modelUrl:"./models/car6.glb",modelRotationY:Math.PI,modelYOffset:0,modelSize:6.8,maxSpeed:135,boostSpeed:165,accelPower:74,boostPower:125,soundProfile:"hyperion",boostAudioUrl:null,animateWheels:!1,...r}):s==="tank"?a=new Cb(ln,{x:e,z:t,yaw:n}):a=new Lo(ln,{x:e,z:t,yaw:n,bodyColor:o||14753096,accentColor:16760331,name:"Apex Viper GT",modelUrl:"./models/car2.glb",modelRotationY:0,modelYOffset:0,modelSize:6.4,maxSpeed:82,boostSpeed:102,soundProfile:"viper",boostAudioUrl:null,...r}),a.root.rotation.order="YXZ",o!=null&&(a.customPaintHex=o,jd(a.root,o)),ro(a.root.position,a.isTank?3.5:2.1,ge.colliders),dn.push(a),a}Hn("car2",56.5,42,Math.PI,{name:"Apex Viper GT"});const xp=ge.raceGaragePos||new E(-516,.16,78),Ub=ge.raceGarageYaw!==void 0?ge.raceGarageYaw:-Math.PI/2;Hn("car2",xp.x,xp.z,Ub,{name:"Apex Viper GT (Grand Prix)",isRaceStarter:!0});Hn("car2",-28,-522,0,{name:"Apex Viper GT",isDeliveryStarter:!0});Hn("hyper",-14,-522,0,{name:"Cyber Volt X",isDeliveryStarter:!0});Hn("lambo",0,-522,0,{name:"Lamborghini Aventador SVJ",isDeliveryStarter:!0});Hn("car5",14,-522,0,{name:"Quantum Eclipse",isDeliveryStarter:!0});Hn("car6",28,-522,0,{name:"Nova Hyperion",isDeliveryStarter:!0});const _p=ge.airportHangarBays||[{x:548,z:-315,yaw:Math.PI/2},{x:548,z:-240,yaw:Math.PI/2},{x:548,z:-165,yaw:Math.PI/2},{x:548,z:-90,yaw:Math.PI/2}],Fb=[{name:"Starter Prop Plane",modelUrl:"./models/starterplane.glb",modelSize:23,modelRotationY:Math.PI,exhaustSpread:.9,exhaustHeightRatio:.34,soundProfile:"prop_plane",maxSpeed:315,boostSpeed:380},{name:"Raptor Fighter Jet",modelUrl:"./models/fighterjet.glb",modelSize:28,modelRotationY:0,exhaustSpread:1.05,exhaustHeightRatio:.34,soundProfile:"jet",maxSpeed:345,boostSpeed:415},{name:"Valkyrie Jet Mk-II",modelUrl:"./models/fighterjet2.glb",modelSize:30,modelRotationY:Math.PI,exhaustSpread:1,exhaustHeightRatio:.34,soundProfile:"valkyrie_jet",maxSpeed:375,boostSpeed:445},{name:"Apex Stealth Jet",modelUrl:"./models/fighterjet3.glb",modelSize:32,modelRotationY:Math.PI/2,exhaustSpread:1.15,exhaustHeightRatio:.32,soundProfile:"stealth_jet",maxSpeed:410,boostSpeed:480}];Fb.forEach((s,e)=>{const t=_p[e]||_p[0],n=new Ps(ln,{x:t.x,z:t.z,yaw:t.yaw,type:"plane",name:s.name,modelUrl:s.modelUrl,modelSize:s.modelSize,modelRotationY:s.modelRotationY,exhaustSpread:s.exhaustSpread,exhaustHeightRatio:s.exhaustHeightRatio,soundProfile:s.soundProfile,maxSpeed:s.maxSpeed,boostSpeed:s.boostSpeed});n.hangarBayIndex=e,dn.push(n)});const vp=ge.airportHelipadPos||{x:565,z:245};dn.push(new Ps(ln,{x:vp.x,z:vp.z,yaw:Math.PI/2,type:"heli",name:"Neon Vice Chopper"}),new km(ln,{x:24,z:621.5,yaw:Math.PI/2,type:"steamer"}));ge.rooftopHelipads&&ge.rooftopHelipads.forEach((s,e)=>{const t=new Ps(ln,{x:s.roofPos.x,z:s.roofPos.z,yaw:e*Math.PI/2,type:"heli"});t.root.position.y=s.roofPos.y,t.homeRoofY=s.roofPos.y,dn.push(t)});function Bb({modelUrl:s,modelRotationY:e=0,modelSize:t=6.6,paintHex:n}){const i=new at;return Gm.load(s,o=>{const r=o.scene;r.updateMatrixWorld(!0);const a=[];r.traverse(f=>{if(!f.isMesh)return;const p=f.name.toLowerCase(),m=new Kt().setFromObject(f).getSize(new E);if(m.y<Math.max(m.x,m.z)*.035&&(m.x>1.2||m.z>1.2)||p.includes("floor")||p.includes("ground")||p.includes("shadow")||p.includes("plane")||p.includes("base")){f.visible=!1;return}f.castShadow=!1,f.receiveShadow=!ks,a.push(f)});const l=new Kt;a.forEach(f=>l.expandByObject(f));const c=l.getSize(new E);r.scale.setScalar(t/(Math.max(c.x,c.y,c.z)||1)),r.updateMatrixWorld(!0);const h=new Kt;a.forEach(f=>h.expandByObject(f));const u=h.getCenter(new E);r.position.set(-u.x,-h.min.y,-u.z),jd(r,n);const d=new at;d.rotation.y=e,d.add(r),i.add(d)}),i}let V=null,ac=!1,so=0,ei=!1,ss=0,Uo=0,qo=[];const zb=ge.raceTrackCurve.getLength(),Vm=new E(0,1,0);let us=!1,zo=0,Mp=!1,kn=!1,gn=0,Bi="drive",os=0;const Zo=new Set;let zi=!1,pi=0,Rs=0;const Ns={raceDone:!1,planeDone:!1,deliveryDone:!1,islandDone:!1},or=document.getElementById("top-right"),da=document.createElement("div");da.className="hud-chip";da.style.cssText="border-color:rgba(148,163,184,0.45);color:#cbd5e1;font-size:11px;";da.textContent="FPS: -- | DC: --";or.appendChild(da);const ua=document.createElement("div");ua.className="hud-chip";ua.style.cssText="border-color:#22c55e;color:#22c55e;font-weight:bold;";ua.textContent="CASH: $0";or.appendChild(ua);function ko(s){so+=s,ua.textContent=`CASH: $${so.toLocaleString()}`}const fa=document.createElement("button");fa.className="hud-chip";fa.style.cssText="cursor:pointer;pointer-events:auto;border-color:#ffbe0b;color:#ffbe0b;background:rgba(15,23,42,0.85);font-weight:bold;";fa.textContent="MISSIONS [M]";or.appendChild(fa);const rr=document.createElement("div");rr.className="hud-chip";rr.style.borderColor="rgba(56, 189, 248, 0.5)";rr.style.color="#38bdf8";rr.textContent=`WORLD: ${ge.getThemeName()} [L]`;or.appendChild(rr);const pa=document.createElement("button");pa.className="hud-chip";pa.style.cssText="cursor:pointer;pointer-events:auto;border-color:#e879f9;color:#e879f9;background:rgba(15,23,42,0.85);font-weight:bold;";pa.textContent="HELP / CHEATS [H]";or.appendChild(pa);const rn=document.createElement("div");rn.className="hud-chip";rn.style.cssText="display:none;border-color:#22c55e;color:#22c55e;font-weight:bold;";or.appendChild(rn);const Go=document.createElement("div");Go.style.cssText="display:none;position:fixed;top:140px;left:50%;transform:translateX(-50%);padding:12px 26px;border-radius:12px;background:rgba(15,23,42,0.92);border:2px solid #22c55e;color:#f8fafc;font:bold 15px/1.4 monospace;text-align:center;box-shadow:0 0 24px rgba(34,197,94,0.45);pointer-events:none;z-index:1001;max-width:90vw;";document.body.appendChild(Go);function Cn(s,e="",t="#22c55e"){Go.style.display=s?"block":"none",s&&(Go.style.borderColor=t,Go.style.boxShadow=`0 0 22px ${t}66`,Go.innerHTML=e)}const rs=document.createElement("div");rs.style.cssText="display:none;position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);font:900 76px monospace;color:#ffbe0b;text-shadow:0 0 28px #ff2a85;pointer-events:none;z-index:1002;";document.body.appendChild(rs);const Gs=document.createElement("div");Gs.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:480px;max-width:92vw;max-height:88vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #ffbe0b;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;";document.body.appendChild(Gs);function kb(){const s=Ns.raceDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>':ei?'<span style="color:#ff2a85;font-weight:bold;">RACING...</span>':'<span style="color:#ffbe0b;font-weight:bold;">READY</span>',e=Ns.planeDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>':us?`<span style="color:#00f0ff;font-weight:bold;">IN PROGRESS (${zo}/10)</span>`:'<span style="color:#ffbe0b;font-weight:bold;">READY</span>',t=Ns.deliveryDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$6,000)</span>':kn?`<span style="color:#22c55e;font-weight:bold;">CAR ${gn+1}/3</span>`:'<span style="color:#ffbe0b;font-weight:bold;">READY</span>',n=Ns.islandDone?'<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$7,500)</span>':zi?`<span style="color:#38bdf8;font-weight:bold;">ISLAND ${pi+1}/5</span>`:'<span style="color:#ffbe0b;font-weight:bold;">READY</span>';Gs.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:#ffbe0b;font-size:17px;font-weight:bold;">
      <span>CITY MISSIONS • CASH: $${so.toLocaleString()}</span>
      <button id="close-missions" style="background:none;border:1px solid #ffbe0b;color:#ffbe0b;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #ff2a85;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#ff2a85;">MISSION 1: GRAND PRIX STADIUM</b>${s}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Grab the Race Car inside the Paddock Garage (or drive to the Start Arch & press <b>[E]</b>) to race custom GLB supercars!</div>
      <button id="start-m1-btn" style="background:#ff2a85;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${ei?"STOP RACE":"TELEPORT TO PADDOCK GARAGE"}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #00f0ff;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#00f0ff;">MISSION 2: SKY RING MASTER (AIRPORT)</b>${e}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Pick any 1500+ KM/H jet inside the 4-Bay Airport Hangars, taxi onto Runway 01, and fly through all 10 sky loops!</div>
      <button id="go-airport-btn" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">TELEPORT TO AIRPORT HANGARS</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #22c55e;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#22c55e;">MISSION 3: 3-CAR AUTO DEPOT DELIVERY</b>${t}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Deliver 3 supercars from North Auto Depot: <b>Car 1 → Emerald Parking</b>, <b>Car 2 → Airport Sky-Deck</b>, <b>Car 3 → Magenta VIP Tower</b>!</div>
      <button id="go-north-btn" style="background:#22c55e;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${kn?"STOP DELIVERY":"TELEPORT TO NORTH AUTO DEPOT"}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #38bdf8;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#38bdf8;">MISSION 4: 5-ISLAND PARCEL DELIVERY</b>${n}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Board the Steamer at South Pier and <b>STOP</b> inside the glowing island drop zone for 5 seconds at each island!</div>
      <button id="go-south-btn" style="background:#38bdf8;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${zi?"STOP ISLAND DELIVERY":"TELEPORT TO SOUTH PIER"}</button>
    </div>
    <div style="margin-top:12px;color:#94a3b8;text-align:center;">Press [M] or [ESC] to close</div>
  `,document.getElementById("close-missions").addEventListener("click",Kn),document.getElementById("start-m1-btn").addEventListener("click",()=>{if(Kn(),ei)er("RACE STOPPED");else{const i=V?V.root.position:ht.root.position,o=ge.raceGaragePos||new E(-516,.16,78);i.set(o.x-16,.09,o.z),rt("AT PADDOCK GARAGE! ENTER RACE CAR [F] OR DRIVE TO ARCH [E]")}}),document.getElementById("go-airport-btn").addEventListener("click",()=>{(V?V.root.position:ht.root.position).set(604,.09,-165),Kn(),rt("AT AIRPORT HANGARS! BOARD ANY PLANE [F]")}),document.getElementById("go-north-btn").addEventListener("click",()=>{Kn(),kn?ma("CARGO DELIVERY CANCELLED"):((V?V.root.position:ht.root.position).set(ge.northStartPos.x,.09,ge.northStartPos.z-12),rt("AT NORTH AUTO DEPOT! ENTER ANY CAR [F] OR PRESS [E] TO START"))}),document.getElementById("go-south-btn").addEventListener("click",()=>{Kn(),zi?ga("ISLAND DELIVERY CANCELLED"):((V?V.root.position:ht.root.position).set(22,.25,610),rt("AT SOUTH PIER! PRESS [F] TO BOARD STEAMER & START MISSION 4"))})}const Bs=document.createElement("div");Bs.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:440px;max-width:92vw;max-height:86vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #facc15;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;";document.body.appendChild(Bs);function Gb(){Bs.innerHTML=`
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
  `,document.getElementById("close-garage").addEventListener("click",Kn),Bs.querySelectorAll(".buy-btn").forEach(s=>{s.addEventListener("click",()=>{const e=Number(s.dataset.cost),t=s.dataset.car;if(so<e){rt(`NEED $${e.toLocaleString()} (YOU HAVE $${so.toLocaleString()}) — COMPLETE MISSIONS!`);return}ko(-e);const n=ge.garageSpawnPos;Hn(t,n.x,n.z,Math.PI),an.playDoorChime(),Kn(),rt("PURCHASED! DELIVERED TO HQ COURTYARD")})})}const lo=document.createElement("div");lo.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:480px;max-width:92vw;max-height:86vh;overflow-y:auto;padding:22px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #00f0ff;color:#f8fafc;font:13px/1.55 monospace;z-index:1000;pointer-events:auto;";lo.innerHTML=`
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:#00f0ff;font-size:16px;font-weight:bold;">
    <span>CHEAT CODES (TYPE WHILE OPEN)</span>
    <button id="close-cheats" style="background:none;border:1px solid #00f0ff;color:#00f0ff;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
  </div>
  <div><b>SHIP</b> — Spawn Giant Neon Vice Ship in South Ocean</div>
  <div><b>BEAST</b> — Spawn Beast Tank (Space=Shell, Shift+Space=Big Bullet)</div>
  <div><b>LAMBO</b> — Spawn Lamborghini Aventador SVJ</div>
  <div><b>APEX VIPER GT</b> — Spawn Apex Viper GT</div>
  <div><b>CYBER VOLT X</b> — Spawn Cyber Volt X</div>
  <div><b>PLASMA PHANTOM</b> — Spawn Plasma Phantom</div>
  <div><b>QUANTUM ECLIPSE</b> — Spawn Quantum Eclipse</div>
  <div><b>NOVA HYPERION</b> — Spawn Nova Hyperion</div>
  <div><b>STARTERPLANE</b> / <b>FIGHTERJET</b> / <b>FIGHTERJET2</b> / <b>FIGHTERJET3</b> — Spawn 1500+ KM/H Planes</div>
  <div><b>HELI</b> — Spawn Chopper • <b>TRACK</b> / <b>AIRPORT</b> / <b>CARGO</b> / <b>BAY</b> / <b>HQ</b></div>
  <div><b>GARAGE</b> — Open HQ Car Dealership Shop</div>
  <div><b>ROCKET</b> — Toggle Player Jetpack (Hold Space on foot)</div>
  <div><b>TURBO</b> — 800 KM/H Overdrive on cars only</div>
  <div><b>MONEY</b> — Add +$10,000 Cash</div>
  <div><b>MOON</b> — Low Gravity • <b>GIANT</b>/<b>TINY</b> — Car Size</div>
  <div><b>SNOW</b> / <b>RAIN</b> — Toggle Weather • <b>FLIP</b> / <b>CLEAR</b> — Utility</div>
  <div id="cheat-typing" style="margin-top:10px;padding:6px 10px;border-radius:8px;background:rgba(0,240,255,0.12);color:#00f0ff;font-weight:bold;">TYPING: _</div>
  <div style="margin-top:6px;color:#94a3b8;">[ESC] Close • [SPACE] Force Brake • [M] Missions • [B] HQ Garage • [L] World</div>
`;document.body.appendChild(lo);const Ol=document.getElementById("cheat-typing"),ai={};let Ut="";function Wm(){return lo.style.display==="block"}function Xm(){return lo.style.display==="block"||Gs.style.display==="block"||Bs.style.display==="block"}function Kn(){lo.style.display="none",Gs.style.display="none",Bs.style.display="none",Ut="",Ol.textContent="TYPING: _"}function Ym(){Kn(),lo.style.display="block";for(const s in ai)ai[s]=!1;document.pointerLockElement&&document.exitPointerLock()}function qm(){Kn(),kb(),Gs.style.display="block";for(const s in ai)ai[s]=!1;document.pointerLockElement&&document.exitPointerLock()}function yp(){Kn(),Gb(),Bs.style.display="block";for(const s in ai)ai[s]=!1;document.pointerLockElement&&document.exitPointerLock()}pa.addEventListener("click",()=>Wm()?Kn():Ym());document.getElementById("close-cheats").addEventListener("click",Kn);fa.addEventListener("click",()=>Gs.style.display==="block"?Kn():qm());const Kr=document.createElement("div");Kr.style.cssText="position:fixed;top:90px;left:50%;transform:translateX(-50%);padding:10px 22px;border-radius:999px;background:rgba(15,23,42,0.92);border:1px solid #00f0ff;color:#00f0ff;font:bold 14px monospace;opacity:0;transition:opacity 0.25s;pointer-events:none;z-index:1001;";document.body.appendChild(Kr);let Sp=null;function rt(s){Kr.textContent=s,Kr.style.opacity="1",clearTimeout(Sp),Sp=setTimeout(()=>{Kr.style.opacity="0"},3e3)}function cs(s,e){return!!(e&&s.x>=e.minX&&s.x<=e.maxX&&s.z>=e.minZ&&s.z<=e.maxZ)}function Hb(){if(!V||V.isAircraft||V.isTank||V.isWatercraft){rt("ENTER A CAR FIRST TO START THE RACE!");return}ma(),ga(),ei=!0,ss=3.2,Uo=0,ge.raceGate.visible=!0,ge.raceGate.position.copy(ge.raceCheckpoints[0].pos),ge.raceGate.rotation.y=ge.raceCheckpoints[0].yaw;const s=ge.raceTrackCurve.getTangentAt(0).normalize(),e=new E().crossVectors(s,Vm).normalize();V.root.position.copy(ge.raceStartPos).addScaledVector(e,12),V.yaw=ge.raceStartYaw,V.speed=0,hn=ge.raceStartYaw,qo.forEach(n=>ln.remove(n.mesh)),qo=[],[{name:"Cyber Volt X",modelUrl:"./models/car3.glb",modelRotationY:0,modelSize:6.7,paintHex:61695,lane:-12,speed:78},{name:"Quantum Eclipse",modelUrl:"./models/car5.glb",modelRotationY:0,modelSize:6.5,paintHex:11032055,lane:-4,speed:85},{name:"Nova Hyperion",modelUrl:"./models/car6.glb",modelRotationY:Math.PI,modelSize:6.8,paintHex:16722565,lane:4,speed:82}].forEach(n=>{const i=Bb(n),o=ge.raceTrackCurve.getPointAt(0);i.position.copy(o).addScaledVector(e,n.lane),i.position.y=.09,i.rotation.y=ge.raceStartYaw,ln.add(i),qo.push({mesh:i,t:0,lane:n.lane,speed:n.speed})}),rn.style.display="block",rn.textContent=`RACE CP: 0 / ${ge.raceCheckpoints.length}`,an.playDoorChime()}function er(s){ei=!1,ss=0,rs.style.display="none",ge.raceGate.visible=!1,qo.forEach(e=>ln.remove(e.mesh)),qo=[],!us&&!kn&&!zi&&(rn.style.display="none"),s&&rt(s)}function Vb(s=null){er(),ma(),ga(),us=!0,zo=0,ge.resetPlaneRings(),ge.setAirportTaxiTrail&&ge.setAirportTaxiTrail(!0,s??3),rn.style.display="block",rn.textContent="SKY RINGS: 0 / 10"}function Zm(){if(!V||V.isAircraft||V.isTank||V.isWatercraft){const s=dn.find(e=>e.isDeliveryStarter&&!Zo.has(e)&&e.name.includes("Lamborghini"))||dn.find(e=>e.isDeliveryStarter&&!Zo.has(e));if(s&&cs(ht.root.position,ge.northCargoZone))Ul(s,!1);else{rt("ENTER A CAR AT NORTH AUTO DEPOT TO START DELIVERY!");return}}er(),ga(),Zo.clear(),kn=!0,gn=0,Bi="drive",os=0,ge.setDeliveryStageMarker(0,!0),rn.style.display="block",rn.textContent="CAR 1/3: PARK AT EMERALD LEVEL 1",an.playDoorChime(),rt("FOLLOW THE TRAIL & PARK THE CAR IN EMERALD GRAND PARKING (LEVEL 1)!")}function ma(s){kn=!1,gn=0,Bi="drive",os=0,Zo.clear(),ge.setDeliveryStageMarker(-1),Cn(!1),!ei&&!us&&!zi&&(rn.style.display="none"),s&&rt(s)}function Wb(){er(),ma(),zi=!0,pi=0,Rs=0,wn.setIslandTarget(0),rn.style.display="block",rn.textContent=`ISLAND 1/5: ${wn.islands[0].name}`,an.playDoorChime(),rt("MISSION 4 STARTED! FOLLOW THE MAP & STOP AT EACH ISLAND TO DROP PACKAGE!")}function ga(s){zi=!1,pi=0,Rs=0,wn.setIslandTarget(-1),Cn(!1),!ei&&!us&&!kn&&(rn.style.display="none"),s&&rt(s)}let hn=Math.PI,Is=.2,zr=10,bd=0;const El=new E,ns=new E;let bp=!1;const io=new E,Tp=new E;window.addEventListener("keydown",s=>{if(ac){if(Gs.style.display==="block"||Bs.style.display==="block"){(s.code==="Escape"||s.code==="KeyM"||s.code==="KeyB")&&Kn();return}if(Wm()){if(s.code==="Escape"){Kn();return}if(s.code==="Space"){s.preventDefault();return}if(s.code==="Backspace"){Ut=Ut.slice(0,-1),Ol.textContent=`TYPING: ${Ut||"_"}`;return}if(s.key&&/^[a-zA-Z0-9]$/.test(s.key)&&!s.repeat){Ut=(Ut+s.key.toUpperCase()).slice(-24),Ol.textContent=`TYPING: ${Ut}`;const e=V?V.root.position:ht.root.position,t=e.x+Math.sin(hn)*14,n=e.z+Math.cos(hn)*14;let i=!0;if(Ut.endsWith("SHIP")){const o=e.z>540?e.x+18:0,r=e.z>540?e.z:690;dn.push(new km(ln,{x:o,z:r,yaw:0,type:"ship"})),rt("CHEAT: GIANT MEGA SHIP SPAWNED IN SOUTH OCEAN!")}else if(Ut.endsWith("BEAST"))Hn("tank",t,n,hn),rt("CHEAT: BEAST TANK SPAWNED IN FRONT OF YOU!");else if(Ut.endsWith("LAMBO"))Hn("lambo",t,n,hn),rt("CHEAT: LAMBORGHINI AVENTADOR SVJ SPAWNED!");else if(Ut.endsWith("APEXVIPERGT"))Hn("car2",t,n,hn),rt("CHEAT: APEX VIPER GT SPAWNED!");else if(Ut.endsWith("CYBERVOLTX"))Hn("hyper",t,n,hn),rt("CHEAT: CYBER VOLT X SPAWNED!");else if(Ut.endsWith("PLASMAPHANTOM"))Hn("car4",t,n,hn),rt("CHEAT: PLASMA PHANTOM SPAWNED!");else if(Ut.endsWith("QUANTUMECLIPSE"))Hn("car5",t,n,hn),rt("CHEAT: QUANTUM ECLIPSE SPAWNED!");else if(Ut.endsWith("NOVAHYPERION"))Hn("car6",t,n,hn),rt("CHEAT: NOVA HYPERION SPAWNED!");else if(Ut.endsWith("STARTERPLANE"))dn.push(new Ps(ln,{x:t,z:n,yaw:hn,type:"plane",name:"Starter Prop Plane",modelUrl:"./models/starterplane.glb",modelSize:23,modelRotationY:0,exhaustSpread:.9,exhaustHeightRatio:.34,soundProfile:"prop_plane",maxSpeed:315,boostSpeed:380})),rt("CHEAT: STARTER PROP PLANE SPAWNED (1500+ KM/H)!");else if(Ut.endsWith("FIGHTERJET3"))dn.push(new Ps(ln,{x:t,z:n,yaw:hn,type:"plane",name:"Apex Stealth Jet",modelUrl:"./models/fighterjet3.glb",modelSize:32,modelRotationY:Math.PI/2,exhaustSpread:1.15,exhaustHeightRatio:.32,soundProfile:"stealth_jet",maxSpeed:410,boostSpeed:480})),rt("CHEAT: APEX STEALTH JET SPAWNED (1960+ KM/H)!");else if(Ut.endsWith("FIGHTERJET2"))dn.push(new Ps(ln,{x:t,z:n,yaw:hn,type:"plane",name:"Valkyrie Jet Mk-II",modelUrl:"./models/fighterjet2.glb",modelSize:30,modelRotationY:Math.PI,exhaustSpread:1,exhaustHeightRatio:.34,soundProfile:"valkyrie_jet",maxSpeed:375,boostSpeed:445})),rt("CHEAT: VALKYRIE JET MK-II SPAWNED (1800+ KM/H)!");else if(Ut.endsWith("FIGHTERJET")||Ut.endsWith("PLANE"))dn.push(new Ps(ln,{x:t,z:n,yaw:hn,type:"plane",name:"Raptor Fighter Jet",modelUrl:"./models/fighterjet.glb",modelSize:28,modelRotationY:0,exhaustSpread:1.05,exhaustHeightRatio:.34,soundProfile:"jet",maxSpeed:345,boostSpeed:415})),rt("CHEAT: RAPTOR FIGHTER JET SPAWNED (1650+ KM/H)!");else if(Ut.endsWith("TRACK")){const o=ge.raceGaragePos||new E(-516,.16,78);e.set(o.x-16,.09,o.z),rt("AT GRAND PRIX PADDOCK GARAGE! ENTER RACE CAR [F]")}else if(Ut.endsWith("CARGO"))e.set(ge.northStartPos.x,.09,ge.northStartPos.z-12),rt("AT NORTH AUTO DEPOT! ENTER A CAR [F] OR PRESS [E] TO START");else if(Ut.endsWith("BAY"))e.set(22,.25,610),rt("AT SOUTH PIER! BOARD STEAMER [F] OR TYPE SHIP");else if(Ut.endsWith("GARAGE"))yp();else if(Ut.endsWith("AIRPORT"))e.set(604,.09,-165),rt("AT AIRPORT HANGARS! BOARD ANY PLANE [F]");else if(Ut.endsWith("HELI"))dn.push(new Ps(ln,{x:t,z:n,yaw:hn,type:"heli"})),rt("CHEAT: NEON VICE CHOPPER SPAWNED! PRESS [F] TO FLY");else if(Ut.endsWith("ROCKET"))gp=!!ht.toggleJetpack(),ht.root.traverse(o=>{o.isLight&&(o.visible=!1),o.isMesh&&(o.castShadow=!1)}),rt(gp?"CHEAT: ROCKET JETPACK ON (HOLD SPACE)":"CHEAT: ROCKET JETPACK OFF");else if(Ut.endsWith("TURBO")&&V)V.isAircraft||V.isTank||V.isWatercraft?rt("TURBO CHEAT ONLY APPLIES TO CARS!"):(V.maxSpeed=165,V.boostSpeed=165,rt("CHEAT: 800 KM/H TURBO OVERDRIVE!"));else if(Ut.endsWith("MONEY"))ko(1e4),rt(`CHEAT: +$10,000 (TOTAL: $${so.toLocaleString()})`);else if(Ut.endsWith("MOON"))ht.gravity=ht.gravity<15?22:9,rt(ht.gravity<15?"CHEAT: MOON GRAVITY ON":"CHEAT: NORMAL GRAVITY");else if(Ut.endsWith("GIANT")&&V)V.root.scale.setScalar(1.8),rt("CHEAT: GIANT CAR MODE!");else if(Ut.endsWith("TINY")&&V)V.root.scale.setScalar(.55),rt("CHEAT: TINY CAR MODE!");else if(Ut.endsWith("SNOW")){const o=ge.toggleSnow();rt(o?"CHEAT: SNOWFALL ON":"CHEAT: SNOWFALL OFF")}else if(Ut.endsWith("RAIN")){const o=ge.toggleRain();rt(o?"CHEAT: RAINSTORM ON":"CHEAT: RAINSTORM OFF")}else Ut.endsWith("FLIP")&&V?(V.root.rotation.set(0,V.yaw,0),V.root.position.y=Math.max(.2,ge.getSurfaceHeight(V.root.position.x,V.root.position.z,V.root.position.y)),rt("CHEAT: VEHICLE FLIPPED UPRIGHT")):Ut.endsWith("HQ")?(e.set(ge.hqStartPos.x,.16,ge.hqStartPos.z),rt("CHEAT: TELEPORTED TO GRAND HQ COURTYARD")):Ut.endsWith("CLEAR")?(ge.trafficCars.forEach(o=>{o.mesh.position.distanceTo(e)<80&&(o.axis==="x"?o.mesh.position.x=-o.limit:o.mesh.position.z=-o.limit)}),rt("CHEAT: NEARBY TRAFFIC CLEARED")):i=!1;i&&(an.playDoorChime(),Ut="",Ol.textContent="TYPING: _")}return}if(ai[s.code]=!0,s.code==="KeyM"&&!s.repeat){qm();return}if(s.code==="KeyH"&&!s.repeat){Ym();return}if(s.code==="KeyB"&&!s.repeat){!V&&ht.root.position.distanceTo(ge.garagePos)<11?yp():rt("WALK ONTO THE GOLD HQ DEALERSHIP PAD [HQ] TO BUY CARS");return}if(s.code==="KeyE"&&!s.repeat){const e=V?V.root.position:ht.root.position;if(kn&&Bi==="pickup"&&!cs(e,ge.northCargoZone)){V&&Td(),ht.root.position.set(0,.16,-504),ht.yaw=Math.PI,hn=Math.PI,an.playDoorChime(),rt(`PICK A FRESH CAR [F] AT NORTH AUTO DEPOT & DELIVER TO ${gn===1?"AIRPORT SKY-DECK (LEVEL 2)":"MAGENTA VIP TOWER (LEVEL 3)"}!`);return}if(!V&&ge.rooftopHelipads){for(const t of ge.rooftopHelipads)if(ht.root.position.distanceTo(t.elevPos)<5.5){ht.root.position.set(t.roofPos.x+4,t.roofPos.y,t.roofPos.z+3),ht.vy=0,an.playDoorChime(),rt(`ROOFTOP HELIPAD: ${t.name} — PRESS [F] TO STEAL CHOPPER`);return}}if(!kn&&cs(e,ge.northCargoZone)){Zm();return}if(V&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&!ei&&V.root.position.distanceTo(ge.raceStartPos)<46){Hb();return}}if((s.code==="KeyL"||s.key.toLowerCase()==="l")&&!s.repeat){ht.root.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),rr.textContent=`WORLD: ${ge.cycleTheme()} [L]`,ni.shadowMap.enabled&&(ni.shadowMap.needsUpdate=!0);return}if(s.code==="KeyF"&&!s.repeat&&Td(),s.code==="KeyG"&&V&&an.playHorn(),s.code==="KeyR"&&!s.repeat){const e=an.toggleRadio();document.getElementById("radio-badge").textContent=e?"RADIO: NEON FM [R]":"RADIO: OFF [R]"}s.code==="BracketLeft"&&an.adjustRadioVolume(-.1),s.code==="BracketRight"&&an.adjustRadioVolume(.1)}});window.addEventListener("keyup",s=>{ai[s.code]=!1});window.addEventListener("blur",()=>{for(const s in ai)ai[s]=!1});window.addEventListener("mousemove",s=>{document.pointerLockElement===Yo&&(hn-=s.movementX*.0026,Is=pt.clamp(Is+s.movementY*.002,.06,.48),bd=0)});Yo.addEventListener("click",()=>{ac&&!ks&&!Xm()&&document.pointerLockElement!==Yo&&Yo.requestPointerLock()});const Zt={startScreen:document.getElementById("start-screen"),hud:document.getElementById("hud"),modeBadge:document.getElementById("mode-badge"),prompt:document.getElementById("interact-prompt"),speedo:document.getElementById("speedo"),speedNum:document.getElementById("speed-num"),nitroFill:document.getElementById("nitro-fill"),minimap:document.getElementById("minimap")},K=Zt.minimap.getContext("2d");document.getElementById("btn-start").addEventListener("click",()=>{an.init(),dn.forEach(s=>an.preloadBoostSample(s.boostAudioUrl)),ac=!0,Zt.startScreen.classList.add("hidden"),Zt.hud.classList.remove("hidden"),ks||Yo.requestPointerLock()});function Km(){let s=null,e=1/0;for(const t of dn){const n=t.isWatercraft&&t.type==="ship"?28:t.isWatercraft?18:t.isAircraft&&t.type==="plane"?22:8.5,i=ht.root.position.distanceTo(t.root.position);i<n&&i<e&&(e=i,s={type:"fleet",target:t,name:t.name})}if(ge.trafficCars)for(const t of ge.trafficCars){if(t.isStolen||t.isDestroyed)continue;const n=ht.root.position.distanceTo(t.mesh.position);n<8.5&&n<e&&(e=n,s={type:"traffic",target:t,name:t.name})}if(ge.parkedCars)for(const t of ge.parkedCars){if(t.isStolen||Math.abs(ht.root.position.y-t.y)>3.5)continue;const n=Math.hypot(ht.root.position.x-t.x,ht.root.position.z-t.z);n<7.5&&n<e&&(e=n,s={type:"parked",target:t,name:t.name})}return s}function Ul(s,e=!0){V=s,V.abandonedTimer=0,ht.setVisible(!1),an.setInCar(!0),an.playDoorChime(),hn=V.yaw,Is=.2;const t=V.isAircraft?"FLYING":V.isWatercraft?"SAILING":"DRIVING";if(Zt.modeBadge.textContent=`${t}: ${V.name.toUpperCase()}`,Zt.speedo.classList.remove("hidden"),Zt.prompt.classList.add("hidden"),kn&&Bi==="pickup"&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&!Zo.has(V)){Bi="drive",os=0;const n=cs(V.root.position,ge.northCargoZone);ge.setDeliveryStageMarker(gn,n);const i=ge.deliveryStages[gn].name;rt(`CAR ${gn+1}/3 READY! FOLLOW TRAIL & PARK AT ${i}!`);return}e&&(V.isAircraft&&V.type==="plane"?Vb(V.hangarBayIndex):V.isRaceStarter&&!ei?rt("DRIVE OUT TO THE START ARCH & PRESS [E] TO RACE!"):V.isDeliveryStarter&&!kn?Zm():V.isWatercraft&&!zi&&Wb())}function Td(){if(V){const s=V.isWatercraft&&V.type==="ship"?12:V.isAircraft&&V.type==="plane"?12.5:3.6,e=Math.max(.09,V.root.position.y),t=new E(V.root.position.x+Math.cos(V.yaw)*s,e,V.root.position.z-Math.sin(V.yaw)*s);if(V.isWatercraft){let n=!1;if(Math.hypot(V.root.position.x-24,V.root.position.z-610)<22)t.set(24,.24,613),n=!0;else if(wn.islands)for(const i of wn.islands){if(V.root.position.distanceTo(i.dockCenter)<24||V.root.position.distanceTo(i.dockPos)<22){t.set(i.dockCenter.x,1.18,i.dockCenter.z),n=!0;break}if(Math.hypot(V.root.position.x-i.center.x,V.root.position.z-i.center.z)<i.radius+14){const o=Math.atan2(V.root.position.x-i.center.x,V.root.position.z-i.center.z),r=i.center.x+Math.sin(o)*(i.radius*.85),a=i.center.z+Math.cos(o)*(i.radius*.85);t.set(r,wn.getIslandSurfaceHeight(r,a)||2.95,a),n=!0;break}}if(!n&&wn.getIslandSurfaceHeight){const i=wn.getIslandSurfaceHeight(t.x,t.z);i!==null&&(t.y=i)}}else(ro(t.clone(),.9,ge.colliders)||wn.isWaterAt(t.x,t.z))&&(t.set(V.root.position.x-Math.cos(V.yaw)*s,e,V.root.position.z+Math.sin(V.yaw)*s),ro(t,.9,ge.colliders));V.sourceTraffic&&cs(V.root.position,ge.hqZone)&&(V.savedInHQ||(V.savedInHQ=!0,rt(`${V.name.toUpperCase()} SAVED IN HQ GARAGE!`))),ht.root.position.copy(t),ht.vy=0,ht.setVisible(!0),V.abandonedTimer=0,V.isAircraft&&V.type==="plane"&&(us=!1,ge.setPlaneRingsVisible(!1),ge.setAirportTaxiTrail&&ge.setAirportTaxiTrail(!1),rn.style.display="none",Cn(!1)),V=null,an.setInCar(!1),an.playDoorChime(),Zt.modeBadge.textContent="ON FOOT",Zt.speedo.classList.add("hidden")}else{const s=Km();if(!s)return;if(s.type==="traffic"){const e=s.target;e.isStolen=!0,e.returningToPath=!1,ln.remove(e.mesh);const t=Hn(e.carType||"car4",e.mesh.position.x,e.mesh.position.z,e.mesh.rotation.y,{name:e.name,sourceTraffic:e,customPaintHex:e.paintHex});Ul(t,!1)}else if(s.type==="parked"){const e=s.target;ge.stealParkedCar(e);const t=Hn(e.carType||"car5",e.x,e.z,e.rotY,{name:e.name,customPaintHex:e.colorHex});t.root.position.y=e.y+.09,Ul(t,!1),rt(`STOLE PARKED ${e.name.toUpperCase()}!`)}else Ul(s.target,!0)}}function Xb(s,e,t){var I,b;const n=Zt.minimap.width,i=Zt.minimap.height,o=Math.min(n,i)/2-4,r=.21,a=e-Math.PI,l=Math.cos(a),c=Math.sin(a);K.clearRect(0,0,n,i),K.save(),K.beginPath(),K.arc(n/2,i/2,o,0,Math.PI*2),K.clip();const h=K.createRadialGradient(n/2,i/2,10,n/2,i/2,o);h.addColorStop(0,"#0a2540"),h.addColorStop(1,"#051526"),K.fillStyle=h,K.fillRect(0,0,n,i),K.translate(n/2,i/2),K.save(),K.rotate(a);const u=[[-446,-446,892,962,"#162033"],[-1302,-480,820,960,"#141c2e"],[482,-380,540,760,"#142230"],[-210,-742,420,280,"#182438"],[-14,512,28,134,"#1b283c"],[-484,-14,42,28,"#1b283c"],[444,-14,50,28,"#1b283c"],[-14,-464,28,22,"#1b283c"]];for(const[v,y,L,O,B]of u)K.fillStyle=B,K.fillRect((v-s.x)*r,(y-s.z)*r,L*r,O*r),K.strokeStyle="rgba(56, 189, 248, 0.25)",K.lineWidth=1,K.strokeRect((v-s.x)*r,(y-s.z)*r,L*r,O*r);if(wn.islands)for(const v of wn.islands){const y=(v.center.x-s.x)*r,L=(v.center.z-s.z)*r;Math.hypot(y,L)>o+24||(K.fillStyle="#334155",K.beginPath(),K.arc(y,L,v.radius*r,0,Math.PI*2),K.fill(),K.strokeStyle="rgba(148, 163, 184, 0.45)",K.lineWidth=1,K.stroke())}const d=8*ge.blockStep;if(ge.roadNetwork)for(const v of ge.roadNetwork){if(K.strokeStyle=v.isBlvd?"rgba(226, 232, 240, 0.50)":"rgba(148, 163, 184, 0.18)",K.lineWidth=v.isBlvd?Math.max(2.6,v.width*r):Math.max(1.2,v.width*r*.75),K.beginPath(),v.axis==="z"){const y=(v.coord-s.x)*r;if(Math.abs(y)>o+40)continue;K.moveTo(y,(-d-s.z)*r),K.lineTo(y,(d-s.z)*r)}else{const y=(v.coord-s.z)*r;if(Math.abs(y)>o+40)continue;K.moveTo((-d-s.x)*r,y),K.lineTo((d-s.x)*r,y)}K.stroke()}if(K.strokeStyle="rgba(226, 232, 240, 0.55)",K.lineWidth=22*r,K.beginPath(),K.moveTo((444-s.x)*r,(0-s.z)*r),K.lineTo((675-s.x)*r,(0-s.z)*r),K.moveTo((-444-s.x)*r,(0-s.z)*r),K.lineTo((-564-s.x)*r,(0-s.z)*r),K.moveTo((0-s.x)*r,(-444-s.z)*r),K.lineTo((0-s.x)*r,(-524-s.z)*r),K.moveTo((0-s.x)*r,(444-s.z)*r),K.lineTo((0-s.x)*r,(642-s.z)*r),K.stroke(),K.fillStyle="rgba(250, 204, 21, 0.35)",K.fillRect((675-s.x)*r,(-335-s.z)*r,64*r,670*r),K.fillStyle="rgba(34, 197, 94, 0.42)",K.fillRect((883-s.x)*r,(-335-s.z)*r,54*r,670*r),V&&V.isAircraft&&V.type==="plane"&&V.root.position.y<2.5&&ge.getAirportTaxiWaypoints){const v=ge.getAirportTaxiWaypoints();v&&v.length>=2&&(K.strokeStyle="#facc15",K.lineWidth=3.2,K.beginPath(),v.forEach((y,L)=>{const O=(y.x-s.x)*r,B=(y.z-s.z)*r;L===0?K.moveTo(O,B):K.lineTo(O,B)}),K.stroke())}if(ge.raceTrackCurve){K.strokeStyle="rgba(255, 42, 133, 0.72)",K.lineWidth=3.2,K.beginPath();for(let v=0;v<=48;v++){const y=ge.raceTrackCurve.getPointAt(v%48/48),L=(y.x-s.x)*r,O=(y.z-s.z)*r;v===0?K.moveTo(L,O):K.lineTo(L,O)}K.closePath(),K.stroke()}const f=(13-s.x)*r,p=(13-s.z)*r,_=86*r;if(K.fillStyle="rgba(0, 240, 255, 0.24)",K.fillRect(f,p,_,_),K.strokeStyle="#00f0ff",K.lineWidth=1.6,K.strokeRect(f,p,_,_),kn&&Bi==="drive"){const v=ge.getDeliveryWaypoints();v&&v.length>=2&&(K.strokeStyle="#22c55e",K.lineWidth=2.8,K.beginPath(),v.forEach((y,L)=>{const O=(y.x-s.x)*r,B=(y.z-s.z)*r;L===0?K.moveTo(O,B):K.lineTo(O,B)}),K.stroke())}K.restore();function m(v,y,L=o-14){const O=(v-s.x)*r,B=(y-s.z)*r;let H=O*l-B*c,J=O*c+B*l;const k=Math.hypot(H,J);return k>L&&(H=H/k*L,J=J/k*L),[H,J]}K.strokeStyle="rgba(148, 163, 184, 0.14)",K.lineWidth=1,K.beginPath(),K.arc(0,0,o*.56,0,Math.PI*2),K.stroke();{const[v,y]=m(56,56,o-15);K.fillStyle="#0f172a",K.beginPath(),K.arc(v,y,8.5,0,Math.PI*2),K.fill(),K.strokeStyle="#00f0ff",K.lineWidth=1.8,K.stroke(),K.fillStyle="#00f0ff",K.font="bold 8px monospace",K.textAlign="center",K.fillText("HQ",v,y+3)}const g=[{label:"CRG",x:0,z:-560,color:"#f97316"},{label:"AIR",x:750,z:0,color:"#22c55e"},{label:"TRK",x:-595,z:160,color:"#ff2a85"},{label:"BAY",x:0,z:580,color:"#38bdf8"}];K.font="bold 7.5px monospace",K.textAlign="center";for(const v of g){const[y,L]=m(v.x,v.z,o-15);K.fillStyle=v.color,K.beginPath(),K.arc(y,L,3,0,Math.PI*2),K.fill(),K.fillText(v.label,y,L-5)}const M=7+Math.sin(t*6)*3;if(kn){const v=Bi==="pickup",y=v?{x:0,z:-522}:(I=ge.deliveryStages[gn])==null?void 0:I.pos;if(y){const[L,O]=m(y.x,y.z,o-14),B=v?"#f97316":"#22c55e";K.save(),K.setLineDash([4,4]),K.strokeStyle=B,K.lineWidth=1.6,K.beginPath(),K.moveTo(0,0),K.lineTo(L,O),K.stroke(),K.restore(),K.strokeStyle=B,K.lineWidth=2,K.beginPath(),K.arc(L,O,M,0,Math.PI*2),K.stroke(),K.fillStyle=B,K.beginPath(),K.arc(L,O,4.8,0,Math.PI*2),K.fill(),K.strokeStyle="#ffffff",K.lineWidth=1.3,K.stroke(),K.fillStyle="#ffffff",K.font="bold 8px monospace",K.textAlign="center",K.fillText(v?"CAR":"PARK",L,O-8)}}if(zi){const v=(b=wn.islands[pi])==null?void 0:b.dockPos;if(v){const[y,L]=m(v.x,v.z,o-14);K.save(),K.setLineDash([4,4]),K.strokeStyle="rgba(250, 204, 21, 0.85)",K.lineWidth=1.8,K.beginPath(),K.moveTo(0,0),K.lineTo(y,L),K.stroke(),K.restore(),K.strokeStyle="#facc15",K.lineWidth=2.2,K.beginPath(),K.arc(y,L,M,0,Math.PI*2),K.stroke(),K.fillStyle="#facc15",K.beginPath(),K.arc(y,L,5,0,Math.PI*2),K.fill(),K.strokeStyle="#ffffff",K.lineWidth=1.4,K.stroke(),K.fillStyle="#fef08a",K.font="bold 8px monospace",K.textAlign="center",K.fillText("DROP",y,L-8)}}if(us&&V&&V.type==="plane")for(const v of ge.planeRings){if(v.passed)continue;const[y,L]=m(v.pos.x,v.pos.z,o-12);K.fillStyle="#ffbe0b",K.beginPath(),K.arc(y,L,3.8,0,Math.PI*2),K.fill()}const T=c*(o-9),x=-l*(o-9);K.fillStyle="#ef4444",K.beginPath(),K.arc(T,x,6.5,0,Math.PI*2),K.fill(),K.fillStyle="#ffffff",K.font="bold 8.5px monospace",K.textAlign="center",K.fillText("N",T,x+3),K.fillStyle="#ffffff",K.strokeStyle="#00f0ff",K.lineWidth=1.6,K.beginPath(),K.moveTo(0,-7.5),K.lineTo(5.5,6),K.lineTo(0,3),K.lineTo(-5.5,6),K.closePath(),K.fill(),K.stroke(),K.restore(),K.strokeStyle="rgba(56, 189, 248, 0.75)",K.lineWidth=2.2,K.beginPath(),K.arc(n/2,i/2,o,0,Math.PI*2),K.stroke()}function wp(s){return!!(s===V||s.isAircraft||s.isWatercraft||s.needsGroundSnap||Math.abs(s.speed)>.05||s.isTank&&(s.projectiles.length||s.explosions.length||s.fires.length))}function Ep(s,e,t){const n=ge.getSurfaceInfo?ge.getSurfaceInfo(s.root.position.x,s.root.position.z,e):{y:ge.getSurfaceHeight(s.root.position.x,s.root.position.z,e),slopeZ:0},i=n.y;if(s.isAircraft)s.root.position.y<i&&(s.root.position.y=i,s.vy<0&&(s.vy=0));else{s.root.position.y=i>=e?i:Math.max(i,e-20*t),s.root.rotation.order="YXZ";const o=Math.cos(s.yaw)*n.slopeZ,r=-Math.sin(s.yaw)*n.slopeZ,a=-Math.atan(o),l=Math.atan(r);s.root.rotation.x=pt.lerp(s.root.rotation.x,a,Math.min(1,t*11)),s.root.rotation.z=pt.lerp(s.root.rotation.z,l,Math.min(1,t*11))}}let Al=0,wd=performance.now(),Rh=0,Ch=performance.now();document.addEventListener("visibilitychange",()=>{document.hidden||(wd=performance.now())});function $m(s){if(requestAnimationFrame($m),document.hidden)return;const e=Math.min(.05,(s-wd)/1e3);if(wd=s,ac){bd+=e;const t=V?V.root.position:ht.root.position;if(Tb(e,ge,t,Al),wn.updateSouth(e),Al%6===0)for(let p=0;p<dn.length;p++){const _=dn[p];_.isAircraft&&_.type==="plane"&&_!==V?_.root.visible=t.distanceToSquared(_.root.position)<19600:_.isAircraft&&_===V&&(_.root.visible=!0)}if(Al%12===0)for(let p=0;p<dn.length;p++){const _=dn[p];_.customPaintHex!==void 0&&jd(_.root,_.customPaintHex)}for(let p=dn.length-1;p>=0;p--){const _=dn[p];if(_.sourceTraffic&&_!==V){if(_.savedInHQ||cs(_.root.position,ge.hqZone)){_.savedInHQ||(_.savedInHQ=!0,rt(`${_.name.toUpperCase()} SAVED IN HQ GARAGE!`)),_.abandonedTimer=0;continue}if(_.abandonedTimer+=e,_.abandonedTimer>=10){const m=_.sourceTraffic;ge.returnTrafficCarToRoad?ge.returnTrafficCarToRoad(m,_.root.position,_.yaw):(m.mesh.position.set(_.root.position.x,.11,_.root.position.z),m.mesh.rotation.y=_.yaw,m.isStolen=!1),ln.add(m.mesh),ln.remove(_.root),dn.splice(p,1)}}}if(ei)if(ss>0)ss-=e,rs.style.display="block",ss>2?rs.textContent="3":ss>1?rs.textContent="2":ss>0?rs.textContent="1":(rs.textContent="GO!",an.playHorn(),setTimeout(()=>{rs.style.display="none"},900));else for(const p of qo){if(p.t+=p.speed/zb*e,p.t>=1){er("AI RIVAL FINISHED 1ST! TRY AGAIN");break}const _=ge.raceTrackCurve.getPointAt(p.t),m=ge.raceTrackCurve.getTangentAt(p.t).normalize(),g=new E().crossVectors(m,Vm).normalize();p.mesh.position.copy(_).addScaledVector(g,p.lane),p.mesh.position.y=.09,p.mesh.rotation.y=Math.atan2(m.x,m.z)}if(V){const p=ei&&ss>0?{}:ai;for(const _ of dn){if(!wp(_))continue;const m=_.root.position.y;_.update(e,p,_===V,ge,dn,an),_.isWatercraft||Ep(_,m,e)}if(ei&&!V.isAircraft&&!V.isWatercraft&&ge.constrainToRaceTrack&&ge.constrainToRaceTrack(V.root.position,V),ht.root.position.copy(V.root.position),!V.isAircraft&&!V.isWatercraft&&wn.isWaterAt(V.root.position.x,V.root.position.z)&&(V.speed*=.85,V.root.position.y-=4.5*e,V.root.position.y<-1.6)){rt("VEHICLE SANK IN WATER! RETURNING TO HQ");const _=V;Td(),ht.root.position.y=-.88,_.root.position.set(56.5,.16,42)}if(V){const _=Math.min(1,Math.abs(V.speed)/V.maxSpeed);if(an.updateVehicleAudio(!0,_,V.isBoosting,V.driftIntensity,V.soundProfile,V.boostAudioUrl),Zt.speedNum.textContent=V.getSpeedKMH(),Zt.nitroFill.style.width=`${V.nitro}%`,V.isAircraft&&V.type==="plane"&&(V.root.position.y>6?(Mp=!0,ge.setAirportTaxiTrail&&ge.setAirportTaxiTrail(!1),Cn(!1)):V.root.position.y<2.2?Mp?Cn(!1):ge.isOnRunway&&ge.isOnRunway(V.root.position.x,V.root.position.z)?Cn(!0,'ON RUNWAY 01! HOLD <span style="color:#22c55e;">[W]</span> (+ <span style="color:#00f0ff;">[SHIFT]</span> BOOST) & <span style="color:#00f0ff;">[SPACE]</span> TO LIFT OFF!',"#22c55e"):Cn(!0,'FOLLOW THE <span style="color:#facc15;">GLOWING RUNWAY TRAIL</span> TO TAKE OFF • OR HOLD <span style="color:#00f0ff;">[W + SPACE]</span> ANYWHERE',"#facc15"):(ge.setAirportTaxiTrail&&ge.setAirportTaxiTrail(!1),Cn(!1))),!ei&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&V.root.position.distanceTo(ge.raceStartPos)<46?(Zt.prompt.innerHTML="VICE GRAND PRIX — Press <b>[E]</b> to Start Race",Zt.prompt.classList.remove("hidden")):!kn&&!V.isAircraft&&!V.isTank&&!V.isWatercraft&&cs(V.root.position,ge.northCargoZone)?(Zt.prompt.innerHTML="NORTH AUTO DEPOT — Press <b>[E]</b> to Start 3-Car Parking Delivery",Zt.prompt.classList.remove("hidden")):Zt.prompt.classList.add("hidden"),ei&&ss<=0){const m=ge.raceCheckpoints[Uo];if(V.root.position.distanceTo(m.pos)<30)if(an.playDoorChime(),Uo++,Uo>=ge.raceCheckpoints.length)Ns.raceDone=!0,ko(5e3),er("MISSION 1 COMPLETE! 1ST PLACE! +$5,000");else{const g=ge.raceCheckpoints[Uo];ge.raceGate.position.copy(g.pos),ge.raceGate.rotation.y=g.yaw,rn.textContent=`RACE CP: ${Uo} / ${ge.raceCheckpoints.length}`}}if(us&&V.isAircraft&&V.type==="plane")for(const m of ge.planeRings)m.passed||V.root.position.distanceTo(m.pos)<45&&(m.passed=!0,m.mat.color.setHex(2278750),m.mat.opacity=.25,zo++,an.playDoorChime(),rn.textContent=`SKY RINGS: ${zo} / 10`,zo>=ge.planeRings.length?(us=!1,Ns.planeDone=!0,ko(5e3),rt("MISSION 2 COMPLETE! +$5,000 REWARD!"),setTimeout(()=>{ge.setPlaneRingsVisible(!1),rn.style.display="none"},2e3)):rt(`SKY RING ${zo} / 10 CLEARED!`));if(kn&&!V.isAircraft&&!V.isTank&&!V.isWatercraft)if(Bi==="pickup"){const m=gn===1?"AIRPORT SKY-DECK (LEVEL 2)":"MAGENTA VIP TOWER (LEVEL 3)";rn.textContent=`GET CAR ${gn+1}/3 FROM AUTO DEPOT`,Cn(!0,`<span style="color:#f97316;">GET CAR ${gn+1} FROM NORTH AUTO DEPOT TO DELIVER TO ${m}</span><br><span style="font-size:12px;color:#cbd5e1;">Press <b>[E]</b> to jump back to North Auto Depot</span>`,"#f97316")}else{const m=ge.deliveryStages[gn],g=V.root.position.distanceTo(m.pos),M=Math.abs(V.root.position.y-m.pos.y)<2.8;if(g<9&&M)if(Math.abs(V.speed)<3.5){os+=e;const T=Math.min(100,Math.round(os*100));if(rn.textContent=`PARKING CAR ${gn+1}/3: ${T}%`,Cn(!0,`HOLD STILL — PARKING THE CAR... <span style="color:#22c55e;">${T}%</span>`,"#22c55e"),os>=1)if(os=0,Zo.add(V),gn++,an.playDoorChime(),gn>=ge.deliveryStages.length)Ns.deliveryDone=!0,ko(6e3),ma("MISSION 3 COMPLETE! ALL 3 CARS PARKED! +$6,000");else{Bi="pickup",ge.setDeliveryStageMarker(-1);const x=gn===1?"AIRPORT SKY-DECK":"MAGENTA VIP TOWER";rt(`CAR ${gn} PARKED! GET CAR ${gn+1} FROM NORTH AUTO DEPOT FOR ${x}!`)}}else os=0,rn.textContent=`STOP TO PARK CAR ${gn+1}/3!`,Cn(!0,'<span style="color:#22c55e;">STOP INSIDE THE GREEN BAY TO PARK THE CAR!</span>',"#22c55e");else{os=0;const T=M?"":" (CLIMB WEST RAMP!)";rn.textContent=`CAR ${gn+1}/3 • ${m.name}`,g<64?Cn(!0,`DRIVE INTO GREEN HIGHLIGHTED BAY & <span style="color:#22c55e;">PARK THE CAR</span>${T}`,"#22c55e"):Cn(!1)}}}}else{const p=wn.isWaterAt(ht.root.position.x,ht.root.position.z),_=p?-.88:ge.getSurfaceHeight(ht.root.position.x,ht.root.position.z,ht.root.position.y+1.2);ht.update(e,ai,hn,ge,_),ht.isJetpackAirborne?Zt.modeBadge.textContent="JETPACK":p&&ht.root.position.y<=.15?(ht.root.position.y=-.88,ht.vy=0,Zt.modeBadge.textContent="IN WATER"):(Zt.modeBadge.textContent==="IN WATER"||Zt.modeBadge.textContent==="JETPACK")&&(Zt.modeBadge.textContent="ON FOOT");for(const x of dn){if(!wp(x))continue;const I=x.root.position.y;x.update(e,ai,!1,ge,dn,an),x.isWatercraft||Ep(x,I,e)}if(an.updateVehicleAudio(!1,0,!1,0),an.updateFootsteps(e,!p&&!ht.isJetpackAirborne&&ht.isMoving&&ht.root.position.y<=6.5,ht.isSprinting),kn&&Bi==="pickup"){const x=gn===1?"AIRPORT SKY-DECK (LEVEL 2)":"MAGENTA VIP TOWER (LEVEL 3)";rn.textContent=`GET CAR ${gn+1}/3 FROM AUTO DEPOT`;const I=cs(ht.root.position,ge.northCargoZone);Cn(!0,I?`<span style="color:#22c55e;">ENTER A FRESH CAR [F] TO DELIVER TO ${x}</span>`:`<span style="color:#f97316;">GET CAR ${gn+1} FROM NORTH AUTO DEPOT FOR ${x}</span><br><span style="font-size:12px;color:#cbd5e1;">Press <b>[E]</b> to jump to North Auto Depot</span>`,I?"#22c55e":"#f97316")}const m=ht.root.position.distanceTo(ge.garagePos)<11,g=!kn&&cs(ht.root.position,ge.northCargoZone),M=Km();let T=null;if(ge.rooftopHelipads){for(const x of ge.rooftopHelipads)if(ht.root.position.distanceTo(x.elevPos)<5.5){T=x;break}}if(m)Zt.prompt.innerHTML="Press <b>[B]</b> to Open HQ Car Dealership",Zt.prompt.classList.remove("hidden");else if(T)Zt.prompt.innerHTML=`Press <b>[E]</b> for ${T.name} Elevator`,Zt.prompt.classList.remove("hidden");else if(g&&M)Zt.prompt.innerHTML=`Press <b>[F]</b> to Enter ${M.name} • Press <b>[E]</b> to Start 3-Car Parking Delivery`,Zt.prompt.classList.remove("hidden");else if(g)Zt.prompt.innerHTML="NORTH AUTO DEPOT — Press <b>[E]</b> to Start 3-Car Delivery Mission",Zt.prompt.classList.remove("hidden");else if(M){const x=M.type==="traffic"||M.type==="parked"?"Steal":M.target.isWatercraft?"Board":"Enter";Zt.prompt.innerHTML=`Press <b>[F]</b> to ${x} ${M.name}`,Zt.prompt.classList.remove("hidden")}else Zt.prompt.classList.add("hidden")}if(zi){const p=wn.islands[pi],_=V?V.root.position:ht.root.position,m=_.distanceTo(p.dockPos),g=Math.hypot(_.x-p.center.x,_.z-p.center.z),M=V&&V.type==="ship"?44:32,T=!V||Math.abs(V.speed)<6;if(m<M||g<p.radius+16)if(T){Rs+=e;const x=Math.max(0,5-Rs);rn.textContent=`DROPPING AT ${p.name}: ${x.toFixed(1)}s`,Cn(!0,`STOPPED AT <b>${p.name}</b> — DROPPING PACKAGE IN <span style="color:#22c55e;">${x.toFixed(1)}s</span>`,"#22c55e"),Rs>=5&&(Rs=0,pi++,an.playDoorChime(),pi>=wn.islands.length?(Ns.islandDone=!0,ko(7500),ga("MISSION 4 COMPLETE! ALL 5 ISLAND PACKAGES DELIVERED! +$7,500")):(wn.setIslandTarget(pi),rn.textContent=`ISLAND ${pi+1}/5: ${wn.islands[pi].name}`,rt(`PACKAGE DELIVERED! NEXT: ${wn.islands[pi].name}`)))}else Rs=0,rn.textContent=`STOP AT ${p.name} TO DROP PACKAGE!`,Cn(!0,'<span style="color:#facc15;">STOP IN THIS LOCATION TO DROP THE PACKAGE!</span><br><span style="font-size:12px;color:#cbd5e1;">Hold still inside the glowing zone for 5 seconds</span>',"#facc15");else Rs=0,rn.textContent=`ISLAND ${pi+1}/5: ${p.name}`,m<180?Cn(!0,`APPROACHING <b>${p.name}</b> — <span style="color:#38bdf8;">STOP IN GLOWING ZONE TO DROP PACKAGE</span>`,"#38bdf8"):Cn(!1)}else!kn&&!(V&&V.isAircraft&&V.type==="plane")&&Cn(!1);const n=V?V.yaw:ht.yaw;if(++Al%6===0&&!Xm()&&Xb(t,n,s*.001),V&&bd>1.2&&(Is=pt.lerp(Is,.2,Math.min(1,e*3)),Math.abs(V.speed)>1.5)){const p=(V.yaw-hn+Math.PI*3)%(Math.PI*2)-Math.PI;hn+=p*Math.min(1,e*3.5)}const i=V&&!V.isAircraft&&!V.isWatercraft?ge.getParkingZoneAt(t.x,t.z):null,o=i&&t.y<(i.floors-1)*i.floorH-.5,r=V&&V.isAircraft&&V.type==="plane"&&ge.getHangarZoneAt?ge.getHangarZoneAt(t.x,t.z):null,a=!V&&ht.isJetpackAirborne,l=V?V.isWatercraft?V.type==="ship"?44:15:V.isAircraft&&V.type==="plane"?r?21:V.isBoosting?38:32:V.isAircraft?16:V.isTank?12.5:o?8.2:V.isBoosting?11.4:10:a?7.4:5.4;zr=pt.lerp(zr,l,Math.min(1,e*5));const c=V?V.isWatercraft&&V.type==="ship"?10:V.isAircraft&&V.type==="plane"?5.6:V.isAircraft?2.4:V.isTank?2.6:1.9:a?1.8:1.6;El.set(t.x,t.y+c,t.z),bp?a?ns.lerp(El,Math.min(1,e*11)):ns.lerp(El,Math.min(1,e*16)):(ns.copy(El),bp=!0);const h=V&&!V.isAircraft&&!V.isWatercraft?t.y:0,u=o?h+i.floorH-2.2:r?r.height-2.6:1/0,d=ns.y+Math.sin(Is)*zr;io.set(ns.x-Math.sin(hn)*Math.cos(Is)*zr,pt.clamp(d,h+1.2,u),ns.z-Math.cos(hn)*Math.cos(Is)*zr),r&&(io.x=Math.max(r.minX+3,io.x),io.z=pt.clamp(io.z,r.minZ+3,r.maxZ-3)),a?is.position.copy(io):is.position.lerp(io,Math.min(1,e*12)),Tp.set(ns.x+Math.sin(hn)*(V?6:2.5),ns.y+(a?.15:.3),ns.z+Math.cos(hn)*(V?6:2.5)),is.lookAt(Tp);const f=V&&V.isBoosting?76:V?62:a?61:58;is.fov=pt.lerp(is.fov,f,e*5),is.updateProjectionMatrix()}if(ni.render(ln,is),Rh++,s-Ch>=500){const t=Math.round(Rh*1e3/(s-Ch));da.textContent=`FPS: ${t} | DC: ${ni.info.render.calls}`,Rh=0,Ch=s}}requestAnimationFrame($m);
